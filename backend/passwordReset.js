
const crypto = require("node:crypto");
const bcrypt = require("bcryptjs");

const PASSWORD_RESET_SCHEMA = `
CREATE TABLE IF NOT EXISTS password_reset_tokens (
    user_id BIGINT NOT NULL,
    email VARCHAR(255) NOT NULL,
    code_hash CHAR(64) NOT NULL,
    attempts INT NOT NULL DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP NOT NULL,

    PRIMARY KEY (user_id),

    FOREIGN KEY (user_id)
    REFERENCES app_users(id)
    ON DELETE CASCADE
)
`;

function hashCode(code, user) {
return crypto
    .createHmac("sha256", process.env.JWT_SECRET)
    .update(JSON.stringify([
        String(user.id),
        user.email,
        user.password_hash,
        code,
    ]))
    .digest("hex");
}

async function invalidateResetCode(pool, userId) {
await pool.execute(
    `DELETE FROM password_reset_tokens WHERE user_id = ?`,
    [userId]
    );
}

function registerPasswordResetRoutes(app, getPool) {
function developmentOnly(req, res, next) {
    if (
        process.env.NODE_ENV === "production" ||
        process.env.ENABLE_DEV_PASSWORD_RESET !== "true"
    ) {
        return res.status(403).json({
        error: "Development password recovery is disabled.",
        });
    }

    next();
}

  // Generates a password reset code.
app.post(
    "/api/auth/forgot-password",
    developmentOnly,
    async (req, res) => {
        let connection;

    try {
        const { email } = req.body ?? {};

        if (
            typeof email !== "string" ||
            !email.trim() ||
            email.trim().length > 255 ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
        ) {
            return res.status(400).json({
            error: "Please enter a valid email address.",
            });
        }

        const cleanEmail = email.trim().toLowerCase();

        connection = await getPool().getConnection();
        await connection.beginTransaction();

        const [users] = await connection.execute(
            `SELECT id, email, password_hash
            FROM app_users
            WHERE email = ?
            LIMIT 1 FOR UPDATE`,
        [cleanEmail]
        );

        const user = users[0];

        const message =
        "If the account exists, a reset code has been generated.";

        if (!user || !user.password_hash) {
            await connection.rollback();
            return res.json({ message });
        }

        const [existing] = await connection.execute(
            `SELECT user_id
            FROM password_reset_tokens
            WHERE user_id = ?
            AND created_at > DATE_SUB(NOW(), INTERVAL 1 MINUTE)`,
        [user.id]
        );

        if (existing.length > 0) {
            await connection.rollback();
            return res.json({ message });
        }

        const code = crypto.randomInt(100000, 1000000)
        .toString();

        const codeHash = hashCode(code, user);

        await connection.execute(
            `INSERT INTO password_reset_tokens
            (user_id, email, code_hash, attempts,
            created_at, expires_at)
            VALUES (?, ?, ?, 0, NOW(),
                    DATE_ADD(NOW(), INTERVAL 10 MINUTE))
            ON DUPLICATE KEY UPDATE
                email = VALUES(email),
                code_hash = VALUES(code_hash),
                attempts = 0,
                created_at = NOW(),
                expires_at = DATE_ADD(NOW(), INTERVAL 10 MINUTE)`,
            [user.id, user.email, codeHash]
        );

        await connection.commit();

        console.log("\n--- TIME CAPSULE PASSWORD RESET ---");
        console.log(`Email: ${user.email}`);
        console.log(`Verification code: ${code}`);
        console.log("Expires in 10 minutes.");
        console.log("-----------------------------------\n");

        return res.json({
            message: "Verification code generated.",
            code: code
            });
    } catch (error) {
        if (connection) await connection.rollback();

        console.error("Password reset request failed:", error);

        return res.status(500).json({
            error: "Unable to request password reset.",
        });
    } finally {
        if (connection) connection.release();
        }
        }
    );

  // Verifies the code and updates the password.
app.post(
    "/api/auth/reset-password",
    developmentOnly,
    async (req, res) => {
        let connection;

    try {
        const { email, code, newPassword } = req.body ?? {};

        if (
            typeof email !== "string" ||
            typeof code !== "string" ||
            typeof newPassword !== "string" ||
            !email.trim() ||
            !/^\d{6}$/.test(code.trim())
        ) {
            return res.status(400).json({
            error: "Email, verification code, and new password are required.",
            });
        }

        if (
            newPassword.length < 8 ||
            Buffer.byteLength(newPassword, "utf8") > 72
        ) {
            return res.status(400).json({
            error: "Password must be at least 8 characters and no more than 72 bytes.",
            });
        }

        const cleanEmail = email.trim().toLowerCase();

        connection = await getPool().getConnection();
        await connection.beginTransaction();

        const [users] = await connection.execute(
            `SELECT id, email, password_hash
            FROM app_users
            WHERE email = ?
            LIMIT 1 FOR UPDATE`,
        [cleanEmail]
        );

        const user = users[0];

        if (!user) {
            await connection.rollback();

            return res.status(400).json({
            error: "Invalid or expired verification code.",
            });
        }

        const [tokens] = await connection.execute(
            `SELECT code_hash, attempts
            FROM password_reset_tokens
            WHERE user_id = ?
            AND email = ?
            AND expires_at > NOW()
            FOR UPDATE`,
        [user.id, user.email]
        );

        const token = tokens[0];

        if (!token || token.attempts >= 5) {
            await connection.rollback();

            return res.status(400).json({
            error: "Invalid or expired verification code.",
            });
        }

        const submittedHash = hashCode(code.trim(), user);

        if (submittedHash !== token.code_hash) {
            await connection.execute(
                `UPDATE password_reset_tokens
                SET attempts = attempts + 1
                WHERE user_id = ?`,
            [user.id]
            );

            await connection.commit();

            return res.status(400).json({
            error: "Incorrect verification code.",
            });
        }

        if (await bcrypt.compare(newPassword, user.password_hash)) {
            await connection.rollback();

            return res.status(400).json({
            error: "New password must be different from the current one.",
            });
        }

        const newHash = await bcrypt.hash(newPassword, 12);

        await connection.execute(
            `UPDATE app_users
            SET password_hash = ?
            WHERE id = ?`,
        [newHash, user.id]
        );

        await invalidateResetCode(connection, user.id);

        await connection.commit();

        return res.json({
            message: "Password reset successfully.",
        });

        } catch (error) {
        if (connection) await connection.rollback();

        console.error("Password reset failed:", error);

        return res.status(500).json({
            error: "Unable to reset password.",
        });
        } finally {
        if (connection) connection.release();
        }
    }
    );
}

module.exports = {
    PASSWORD_RESET_SCHEMA,
    registerPasswordResetRoutes,
    invalidateResetCode,
};
