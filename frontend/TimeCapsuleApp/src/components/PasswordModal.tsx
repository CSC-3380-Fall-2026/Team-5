
import React from 'react';
import {
    Modal,
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
} from 'react-native';

type Props = {
    visible: boolean;
    title: string;
    message: string;
    code?: string;
    buttonText: string;
    onClose: () => void;
};

export default function PasswordModal({
    visible,
    title,
    message,
    code,
    buttonText,
    onClose,
}: Props) {
    return (
    <Modal
        visible={visible}
        transparent
        animationType="fade"
        onRequestClose={onClose}
    >
        <View style={styles.overlay}>
            <View style={styles.card}>
            <Text style={styles.title}>{title}</Text>

            <Text style={styles.message}>{message}</Text>

        {code ? (
            <View style={styles.codeContainer}>
            <Text style={styles.code}>{code}</Text>
            </View>
        ) : null}

        {code ? (
            <Text style={styles.expiration}>
                This code expires in 10 minutes.
            </Text>
        ) : null}

        <TouchableOpacity
            style={styles.button}
            onPress={onClose}
        >
            <Text style={styles.buttonText}>
                {buttonText}
            </Text>
            </TouchableOpacity>
        </View>
        </View>
    </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.65)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    },

    card: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: '#B89A82',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#D8B4B6',
    padding: 26,
    elevation: 8,
    },

    title: {
    color: '#3D2B23',
    fontSize: 24,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 16,
    },

    message: {
    color: '#50382B',
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center',
    marginBottom: 18,
    },

    codeContainer: {
    backgroundColor: '#EADAC5',
    borderRadius: 10,
    padding: 18,
    marginBottom: 14,
    },

    code: {
    color: '#50382B',
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: 6,
    textAlign: 'center',
    },

    expiration: {
    color: '#50382B',
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 18,
    },

    button: {
    backgroundColor: '#D8B4B6',
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 8,
    },

    buttonText: {
    color: '#3D2B23',
    fontWeight: '800',
    fontSize: 14,
    letterSpacing: 1,
    },
});
