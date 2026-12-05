
const NOTIFICATIONS_SCHEMA = `
  CREATE TABLE IF NOT EXISTS notifications (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    actor_id BIGINT NULL,
    capsule_id BIGINT NULL,
    type VARCHAR(40) NOT NULL,
    message VARCHAR(255) NOT NULL,
    is_read BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    INDEX notifications_user (
      user_id,
      is_read,
      created_at
    )
  )
`;

// Register notification API endpoints
function registerNotificationRoutes(app, getPool, authenticateUser) {

  // Get notifications belonging to the logged-in user
  app.get('/api/notifications', authenticateUser, async (req, res) => {
    try {
      const [rows] = await getPool().execute(
        `SELECT id, actor_id, capsule_id, type, message,
                is_read, created_at
         FROM notifications
         WHERE user_id = ?
         ORDER BY created_at DESC, id DESC
         LIMIT 100`,
        [req.userId]
      );

      // Count all unread notifications
      const [counts] = await getPool().execute(
        `SELECT COUNT(*) AS unread_count
         FROM notifications
         WHERE user_id = ?
           AND is_read = FALSE`,
        [req.userId]
      );

      res.json({
        notifications: rows.map(notification => ({
          id: String(notification.id),
          actorId: notification.actor_id == null
            ? null
            : String(notification.actor_id),
          capsuleId: notification.capsule_id == null
            ? null
            : String(notification.capsule_id),
          type: notification.type,
          message: notification.message,
          isRead: Boolean(notification.is_read),
          createdAt: notification.created_at,
        })),
        unreadCount: Number(counts[0].unread_count),
      });
    } catch (error) {
      console.error('Loading notifications failed:', error);
      res.status(500).json({
        error: 'Unable to load notifications.',
      });
    }
  });



  // Mark all notifications as read for the logged-in user
  app.patch(
    '/api/notifications/read-all',
    authenticateUser,
    async (req, res) => {
      try {
        // Only update notifications belonging to this user
        const [result] = await getPool().execute(
          `UPDATE notifications
           SET is_read = TRUE
           WHERE user_id = ?
             AND is_read = FALSE`,
          [req.userId]
        );

        res.json({
          success: true,
          updatedCount: result.affectedRows,
        });
      } catch (error) {
        console.error('Mark all notifications as read failed:', error);

        res.status(500).json({
          error: 'Unable to mark notifications as read.',
        });
      }
    }
  );

  // Mark an individual notification as read
  app.patch(
    '/api/notifications/:id/read',
    authenticateUser,
    async (req, res) => {
      try {
        // Validate the notification ID
        if (!/^[1-9]\d*$/.test(req.params.id)) {
          return res.status(400).json({
            error: 'Invalid notification ID.',
          });
        }

        // Only the owner can update their notification
        const [result] = await getPool().execute(
          `UPDATE notifications
           SET is_read = TRUE
           WHERE id = ?
             AND user_id = ?`,
          [req.params.id, req.userId]
        );

        if (result.affectedRows === 0) {
          return res.status(404).json({
            error: 'Notification not found.',
          });
        }

        res.json({ success: true });
      } catch (error) {
        console.error('Mark notification as read failed:', error);
        res.status(500).json({
          error: 'Unable to update notification.',
        });
      }
    }
  );
}

// Export BOTH the database schema and the API routes
module.exports = {
  NOTIFICATIONS_SCHEMA,
  registerNotificationRoutes,
};
