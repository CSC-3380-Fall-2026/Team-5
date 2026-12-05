
import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { resetPassword } from '../services/api';
import PasswordModal from '../components/PasswordModal';

export default function ResetPasswordScreen({ navigation, route }: any) {
    const email = route.params?.email ?? '';

    const [code, setCode] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [modalVisible, setModalVisible] = useState(false);

    const handleResetPassword = async () => {
    setError('');

    if (!email || !code.trim() || !newPassword || !confirmPassword) {
        return setError('Please fill in all fields.');
    }

    if (!/^\d{6}$/.test(code.trim())) {
        return setError('Please enter a valid six-digit code.');
    }

    if (newPassword.length < 8 || newPassword.length > 72) {
        return setError('New password must be 8 to 72 characters.');
    }

    if (newPassword !== confirmPassword) {
        return setError('New passwords do not match.');
    }

    setLoading(true);

    try {
        await resetPassword(email, code.trim(), newPassword);

        setCode('');
        setNewPassword('');
        setConfirmPassword('');

        setModalVisible(true);
    } catch (err: any) {
        setError(err.message || 'Unable to reset password.');
    } finally {
        setLoading(false);
    }
};

    return (
    <SafeAreaView style={styles.safeArea}>
        <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
    >
        <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
        >
            <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>

        <View style={styles.card}>
            <Text style={styles.title}>Reset Password</Text>

            <Text style={styles.description}>
            Enter your verification code and create a new password.
            </Text>

            <Text style={styles.email}>{email}</Text>

            <Text style={styles.notice}>
                Enter the verification code displayed in the previous
                popup. Your code expires in 10 minutes.
            </Text>

            <Text style={styles.label}>VERIFICATION CODE</Text>

        <TextInput
            style={styles.input}
            placeholder="Enter six-digit code"
            placeholderTextColor="#9A8672"
            keyboardType="number-pad"
            maxLength={6}
            value={code}
            onChangeText={setCode}
            editable={!loading}
        />

            <Text style={styles.label}>NEW PASSWORD</Text>

        <TextInput
            style={styles.input}
            placeholder="Enter new password"
            placeholderTextColor="#9A8672"
            secureTextEntry={!showPassword}
            autoCapitalize="none"
            autoCorrect={false}
            value={newPassword}
            onChangeText={setNewPassword}
            editable={!loading}
        />

            <Text style={styles.label}>CONFIRM PASSWORD</Text>

        <TextInput
            style={styles.input}
            placeholder="Confirm new password"
            placeholderTextColor="#9A8672"
            secureTextEntry={!showPassword}
            autoCapitalize="none"
            autoCorrect={false}
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            editable={!loading}
        />

        <TouchableOpacity
            style={styles.visibilityRow}
            onPress={() => setShowPassword(!showPassword)}
        >
            <Text style={styles.visibilityText}>
                {showPassword ? 'Hide Passwords' : 'Show Passwords'}
            </Text>
        </TouchableOpacity>

        {error ? (
            <Text style={styles.errorText}>{error}</Text>
        ) : null}

        <TouchableOpacity
            style={[
                styles.button,
                loading && styles.buttonDisabled,
            ]}
            onPress={handleResetPassword}
            disabled={loading}
        >
            {loading ? (
                <ActivityIndicator color="#FFFFFF" />
            ) : (
                <Text style={styles.buttonText}>
                RESET PASSWORD
                </Text>
            )}
            </TouchableOpacity>

        <TouchableOpacity
            style={styles.loginRow}
            onPress={() => navigation.goBack()}
            disabled={loading}
        >
            <Text style={styles.loginLink}>
            Request Another Code
            </Text>
        </TouchableOpacity>

        <Text style={styles.footer}>
            Your memories. Your story. Your time.
        </Text>
        </View>
    </ScrollView>
    <PasswordModal
        visible={modalVisible}
        title="Success!"
        message="Your password was reset successfully."
        buttonText="BACK TO LOGIN"
        onClose={() => {
    setModalVisible(false);

    navigation.reset({
        index: 0,
        routes: [{ name: 'Login' }],
    });
    }}
/>
    </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
    flex: 1,
    backgroundColor: '#E8D8BE',
    },

    container: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
    },

    backButton: {
    alignSelf: 'flex-start',
    marginBottom: 18,
    },

    backButtonText: {
    color: '#735641',
    fontSize: 16,
    fontWeight: '700',
    },

    card: {
    backgroundColor: '#F8F0E3',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#735641',
    padding: 24,
    },

    title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#50382B',
    textAlign: 'center',
    marginBottom: 12,
    },

    description: {
    fontSize: 14,
    color: '#806A58',
    textAlign: 'center',
    lineHeight: 21,
    marginBottom: 12,
    },

    email: {
    fontSize: 14,
    fontWeight: '700',
    color: '#735641',
    textAlign: 'center',
    marginBottom: 16,
    },

    notice: {
    fontSize: 12,
    color: '#806A58',
    backgroundColor: '#EADAC5',
    padding: 12,
    borderRadius: 8,
    lineHeight: 18,
    marginBottom: 20,
    },

    label: {
    fontSize: 12,
    fontWeight: '700',
    color: '#5B4435',
    letterSpacing: 1,
    marginBottom: 8,
    },

    input: {
    backgroundColor: '#FFFDF8',
    borderWidth: 1,
    borderColor: '#BFA88D',
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: '#50382B',
    fontSize: 15,
    marginBottom: 16,
    },

    visibilityRow: {
    alignSelf: 'flex-end',
    marginBottom: 18,
    },

    visibilityText: {
    color: '#735641',
    fontSize: 13,
    fontWeight: '700',
    },

    button: {
    backgroundColor: '#735641',
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    },

    buttonDisabled: {
    opacity: 0.6,
    },

    buttonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    letterSpacing: 1,
    },

    errorText: {
    color: '#B3261E',
    marginBottom: 12,
    },

    loginRow: {
    alignItems: 'center',
    marginTop: 20,
    },

    loginLink: {
    color: '#735641',
    fontWeight: '700',
    textDecorationLine: 'underline',
    },

    footer: {
    color: '#8D7763',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 24,
    },
});
