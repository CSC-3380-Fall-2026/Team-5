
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
import { requestPasswordReset } from '../services/api';
import PasswordModal from '../components/PasswordModal';

export default function ForgotPasswordScreen({ navigation }: any) {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [modalVisible, setModalVisible] = useState(false);
    const [verificationCode, setVerificationCode] = useState('');
    const [resetEmail, setResetEmail] = useState('');

    const handleForgotPassword = async () => {
    setError('');

    if (!email.trim()) {
        return setError('Please enter your email address.');
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        return setError('Please enter a valid email address.');
    }

    setLoading(true);

    try {
        const data = await requestPasswordReset(email.trim());

    if (!data.code) {
        return setError(
            'No verification code generated. Check your email or try again later.',
        );
    }

    setVerificationCode(String(data.code));
    setResetEmail(email.trim());
    setModalVisible(true);
    
    } catch (err: any) {
        setError(err.message || 'Unable to request password reset.');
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
            <Text style={styles.title}>Forgot Password?</Text>

            <Text style={styles.description}>
            Enter the email address associated with your
            Time Capsule account to request a verification code.
            </Text>

            <Text style={styles.label}>EMAIL ADDRESS</Text>

        <TextInput
            style={styles.input}
            placeholder="Enter your email"
            placeholderTextColor="#9A8672"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            value={email}
            onChangeText={setEmail}
            editable={!loading}
        />

        {error ? (
            <Text style={styles.errorText}>{error}</Text>
        ) : null}

        <TouchableOpacity
            style={[
                styles.button,
                loading && styles.buttonDisabled,
            ]}
            onPress={handleForgotPassword}
            disabled={loading}
        >
            {loading ? (
                <ActivityIndicator color="#FFFFFF" />
            ) : (
                <Text style={styles.buttonText}>
                REQUEST CODE
                </Text>
            )}
            </TouchableOpacity>

        <TouchableOpacity
            style={styles.loginRow}
            onPress={() => navigation.goBack()}
        >
            <Text style={styles.loginLink}>
                Back to Login
            </Text>
        </TouchableOpacity>

        <Text style={styles.footer}>
            Your memories. Your story. Your time.
        </Text>
        </View>
    </ScrollView>
    <PasswordModal
        visible={modalVisible}
        title="Verification Code"
        message="Your verification code is:"
        code={verificationCode}
        buttonText="CONTINUE"
        onClose={() => {
            setModalVisible(false);
            setVerificationCode('');

        navigation.navigate('ResetPassword', {
        email: resetEmail,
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
    marginBottom: 26,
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
