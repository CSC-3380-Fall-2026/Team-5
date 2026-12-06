import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  ActivityIndicator,
  Modal as ReactNativeModal,

} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  changePassword,
  updateEmail,
  logoutUser,
  getProfile,
  updateProfile,
} from '../services/api';
// Reusable popup that matches the Time Capsule theme
import Modal from '../components/Modal';
import { launchImageLibrary } from 'react-native-image-picker';

function SettingsScreen({ navigation }: any) {
  const [successVisible, setSuccessVisible] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [logoutVisible, setLogoutVisible] = useState(false);
  const [name, setName] = useState('');
  const [bio, setBio] = useState('');
  const [profilePicture, setProfilePicture] = useState<string | null>(null);
  const [profileLoading, setProfileLoading] = useState(true);
  const [profileSaving, setProfileSaving] = useState(false);
  const [profileError, setProfileError] = useState<string | null>(null);

  // Pre-fill the form with the current name and bio.
  useEffect(() => {
    getProfile()
      .then((user) => {
        setName(user.name);
        setBio(user.bio ?? '');
        setProfilePicture(user.profilePicture ?? null);
      })
      .catch((error: any) => setProfileError(error.message))
      .finally(() => setProfileLoading(false));
  }, []);

  // Opens the phone's photo library to select a profile picture.
async function chooseProfilePicture() {
  setProfileError(null);

  try {
    const result = await launchImageLibrary({
      mediaType: 'photo',
      includeBase64: true,
      maxWidth: 500,
      maxHeight: 500,
      quality: 0.7,
    });

    if (result.didCancel) {
      return;
    }

    if (result.errorCode) {
      throw new Error('Unable to open photo library.');
    }

    const selectedPhoto = result.assets?.[0];

    if (!selectedPhoto?.base64) {
      throw new Error('Please choose another photo.');
    }

    const imageType = selectedPhoto.type ?? 'image/jpeg';

    const photoData =
      `data:${imageType};base64,${selectedPhoto.base64}`;

    if (
      !/^data:image\/(jpeg|png|webp);base64,/.test(photoData) ||
      photoData.length > 2_000_000
    ) {
      throw new Error('Please select a smaller JPEG, PNG, or WebP image.');
    }

    setProfilePicture(photoData);
  } catch (error) {
    setProfileError(
      error instanceof Error
        ? error.message
        : 'Unable to select profile picture.',
    );
  }
}
  
  const handleUpdateProfile = async () => {
    setProfileError(null);

    if (!name.trim()) {
      return setProfileError('Name cannot be empty.');
    }
    if (name.trim().length > 100) {
      return setProfileError('Name must be 100 characters or fewer.');
    }
    if (bio.length > 500) {
      return setProfileError('Bio must be 500 characters or fewer.');
    }

    setProfileSaving(true);
    try {
      await updateProfile(name.trim(), bio.trim(), profilePicture);
    // Show the themed success popup after saving the profile
    setSuccessMessage('Your profile was updated.');
    setSuccessVisible(true);    } catch (error: any) {
      setProfileError(error.message || 'Unable to update profile.');
    } finally {
      setProfileSaving(false);
    }
  };
  // Change password form
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordSaving, setPasswordSaving] = useState(false);
  const [passwordError, setPasswordError] = useState<string | null>(null);

  // Update email form
  const [newEmail, setNewEmail] = useState('');
  const [emailPassword, setEmailPassword] = useState('');
  const [emailSaving, setEmailSaving] = useState(false);
  const [emailError, setEmailError] = useState<string | null>(null);

  const handleChangePassword = async () => {
    setPasswordError(null);

    if (!currentPassword || !newPassword || !confirmPassword) {
      return setPasswordError('Please fill in all fields.');
    }
    if (newPassword.length < 8 || newPassword.length > 72) {
      return setPasswordError('New password must be 8 to 72 characters.');
    }
    if (newPassword !== confirmPassword) {
      return setPasswordError('New passwords do not match.');
    }

    setPasswordSaving(true);
    try {
      await changePassword(currentPassword, newPassword);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      // Show the themed success popup after changing the password
      setSuccessMessage('Your password was updated.');
      setSuccessVisible(true);    } catch (error: any) {
      setPasswordError(error.message || 'Unable to change password.');
    } finally {
      setPasswordSaving(false);
    }
  };

  const handleUpdateEmail = async () => {
    setEmailError(null);

    if (!newEmail.trim() || !emailPassword) {
      return setEmailError('Enter your new email and current password.');
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newEmail.trim())) {
      return setEmailError('Please enter a valid email address.');
    }

    setEmailSaving(true);
    try {
      await updateEmail(newEmail.trim(), emailPassword);
      setNewEmail('');
      setEmailPassword('');
      // Show the themed success popup after updating the email
      setSuccessMessage('Your email was updated.');
      setSuccessVisible(true);    } catch (error: any) {
      setEmailError(error.message || 'Unable to update email.');
    } finally {
      setEmailSaving(false);
    }
  };

// Logs the user out and returns to the login screen
const handleLogout = async () => {
  await logoutUser();
  navigation.reset({
    index: 0,
    routes: [{ name: 'Login' }],
  });
};

// Opens the themed logout confirmation popup
const confirmLogout = () => {
  setLogoutVisible(true);
};

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.navigate('Profile')}
        >
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>

        <Text style={styles.title}>SETTINGS</Text>
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Edit Profile</Text>
          {profileLoading ? (
            <ActivityIndicator color="#735641" />
          ) : (
            <>
            {/* Profile picture selection */}
<View style={styles.pictureSection}>
  <View style={styles.picturePreview}>
    {profilePicture ? (
      <Image
        source={{ uri: profilePicture }}
        style={styles.pictureImage}
        resizeMode="cover"
      />
    ) : (
      <Text style={styles.pictureInitials}>
        {name
          .trim()
          .split(/\s+/)
          .slice(0, 2)
          .map(part => part.charAt(0).toUpperCase())
          .join('')}
      </Text>
    )}
  </View>

  <TouchableOpacity
    style={styles.pictureButton}
    onPress={chooseProfilePicture}
    disabled={profileSaving}
  >
    <Text style={styles.pictureButtonText}>
      {profilePicture
        ? 'CHANGE PROFILE PICTURE'
        : 'CHOOSE PROFILE PICTURE'}
    </Text>
  </TouchableOpacity>

  {profilePicture ? (
    <TouchableOpacity
      onPress={() => setProfilePicture(null)}
      disabled={profileSaving}
    >
      <Text style={styles.removePictureText}>
        Remove picture
      </Text>
    </TouchableOpacity>
  ) : null}
</View>
              <TextInput
                style={styles.input}
                placeholder="Name"
                placeholderTextColor="#9A8672"
                maxLength={100}
                value={name}
                onChangeText={setName}
              />
              <TextInput
                style={[styles.input, styles.bioInput]}
                placeholder="Bio"
                placeholderTextColor="#9A8672"
                multiline
                maxLength={500}
                value={bio}
                onChangeText={setBio}
              />
              <Text style={styles.counterText}>{bio.length}/500</Text>
              {profileError && (
                <Text style={styles.errorText}>{profileError}</Text>
              )}
              <TouchableOpacity
                style={[styles.button, profileSaving && styles.buttonDisabled]}
                onPress={handleUpdateProfile}
                disabled={profileSaving}
              >
                {profileSaving ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <Text style={styles.buttonText}>SAVE PROFILE</Text>
                )}
              </TouchableOpacity>
            </>
          )}
        </View>
        {/* Change password */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Change Password</Text>
          <TextInput
            style={styles.input}
            placeholder="Current password"
            placeholderTextColor="#9A8672"
            secureTextEntry
            value={currentPassword}
            onChangeText={setCurrentPassword}
          />
          <TextInput
            style={styles.input}
            placeholder="New password"
            placeholderTextColor="#9A8672"
            secureTextEntry
            value={newPassword}
            onChangeText={setNewPassword}
          />
          <TextInput
            style={styles.input}
            placeholder="Confirm new password"
            placeholderTextColor="#9A8672"
            secureTextEntry
            value={confirmPassword}
            onChangeText={setConfirmPassword}
          />
          {passwordError && <Text style={styles.errorText}>{passwordError}</Text>}
          <TouchableOpacity
            style={[styles.button, passwordSaving && styles.buttonDisabled]}
            onPress={handleChangePassword}
            disabled={passwordSaving}
          >
            {passwordSaving ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.buttonText}>UPDATE PASSWORD</Text>
            )}
          </TouchableOpacity>
        </View>

        {/* Update email */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Update Email</Text>
          <TextInput
            style={styles.input}
            placeholder="New email"
            placeholderTextColor="#9A8672"
            autoCapitalize="none"
            keyboardType="email-address"
            value={newEmail}
            onChangeText={setNewEmail}
          />
          <TextInput
            style={styles.input}
            placeholder="Current password"
            placeholderTextColor="#9A8672"
            secureTextEntry
            value={emailPassword}
            onChangeText={setEmailPassword}
          />
          {emailError && <Text style={styles.errorText}>{emailError}</Text>}
          <TouchableOpacity
            style={[styles.button, emailSaving && styles.buttonDisabled]}
            onPress={handleUpdateEmail}
            disabled={emailSaving}
          >
            {emailSaving ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.buttonText}>UPDATE EMAIL</Text>
            )}
          </TouchableOpacity>
        </View>

        {/* Log out */}
        <TouchableOpacity style={styles.logoutButton} onPress={confirmLogout}>
          <Text style={styles.logoutText}>LOG OUT</Text>
        </TouchableOpacity>
      </ScrollView>

    {/* Themed success popup  */}
    <Modal
      visible={successVisible}
      title="Success!"
      onClose={() => setSuccessVisible(false)}
    >
      <Text style={styles.successMessage}>
        {successMessage}
      </Text>
    </Modal>

{/* Themed confirmation popup shown before logging out */}
<ReactNativeModal
  visible={logoutVisible}
  transparent={true}
  animationType="fade"
  onRequestClose={() => setLogoutVisible(false)}
>
  <View style={styles.logoutOverlay}>

    <View style={styles.logoutModal}>

      <Text style={styles.logoutModalTitle}>
        Log Out?
      </Text>

      <Text style={styles.logoutModalMessage}>
        Are you sure you want to log out?
      </Text>

      {/* Cancel button: closes the popup without logging out */}
      <TouchableOpacity
        style={styles.cancelButton}
        onPress={() => setLogoutVisible(false)}
      >
        <Text style={styles.cancelButtonText}>
          CANCEL
        </Text>
      </TouchableOpacity>

{/* Confirm button: logs the user out */}
<TouchableOpacity
  style={styles.confirmLogoutButton}
  onPress={async () => {
    // Close the popup and log out
    setLogoutVisible(false);
    await handleLogout();
  }}
>
  <Text style={styles.confirmLogoutText}>
    LOG OUT
  </Text>
</TouchableOpacity>
    </View>
  </View>
</ReactNativeModal>


    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#E8D8BE',
  },
  container: {
    padding: 20,
    paddingBottom: 40,
  },
  backButton: {
    alignSelf: 'flex-start',
    marginTop: 8,
    marginBottom: 18,
  },
  backButtonText: {
    color: '#735641',
    fontSize: 16,
    fontWeight: '700',
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#50382B',
    letterSpacing: 2,
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#F8F0E3',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#C9B08F',
    padding: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#50382B',
    marginBottom: 12,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#C9B08F',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 10,
    color: '#50382B',
  },
  errorText: {
    color: '#B3261E',
    marginBottom: 10,
  },
  button: {
    backgroundColor: '#735641',
    borderRadius: 8,
    paddingVertical: 12,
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
  logoutButton: {
    borderWidth: 1,
    borderColor: '#B3261E',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  logoutText: {
    color: '#B3261E',
    fontWeight: '700',
    letterSpacing: 1,
  },
  bioInput: {
    minHeight: 90,
    textAlignVertical: 'top',
  },
  counterText: {
    color: '#9A8672',
    fontSize: 12,
    textAlign: 'right',
    marginBottom: 10,
  },
successMessage: {
  color: '#806A58',
  fontSize: 15,
  lineHeight: 22,
},
pictureSection: {
  alignItems: 'center',
  marginBottom: 20,
},
picturePreview: {
  width: 110,
  height: 110,
  borderRadius: 55,
  backgroundColor: '#735641',
  borderWidth: 2,
  borderColor: '#5B4435',
  alignItems: 'center',
  justifyContent: 'center',
  overflow: 'hidden',
  marginBottom: 14,
},
pictureImage: {
  width: '100%',
  height: '100%',
},
pictureInitials: {
  fontSize: 32,
  fontWeight: '700',
  color: '#FFF5E8',
},
pictureButton: {
  backgroundColor: '#F8F0E3',
  borderWidth: 1,
  borderColor: '#BFA88D',
  borderRadius: 8,
  paddingVertical: 12,
  paddingHorizontal: 16,
  alignItems: 'center',
},
pictureButtonText: {
  color: '#50382B',
  fontSize: 12,
  fontWeight: '800',
  letterSpacing: 1,
},
removePictureText: {
  color: '#B3261E',
  fontSize: 13,
  marginTop: 12,
  fontWeight: '600',
},

// Dark overlay behind the logout confirmation popup
logoutOverlay: {
  flex: 1,
  justifyContent: 'center',
  alignItems: 'center',
  backgroundColor: 'rgba(61, 48, 40, 0.45)',
  padding: 24,
},

// Cream popup container matching the app theme
logoutModal: {
  width: '100%',
  maxWidth: 360,
  backgroundColor: '#F8F0E3',
  borderRadius: 16,
  borderWidth: 1,
  borderColor: '#BFA88D',
  padding: 24,
},

// Heading displayed at the top of the popup
logoutModalTitle: {
  fontSize: 22,
  fontWeight: '800',
  color: '#50382B',
  marginBottom: 12,
},

// Confirmation message
logoutModalMessage: {
  fontSize: 15,
  color: '#806A58',
  lineHeight: 22,
  marginBottom: 24,
},

// Light-colored button for canceling logout
cancelButton: {
  borderWidth: 1,
  borderColor: '#BFA88D',
  borderRadius: 8,
  paddingVertical: 13,
  alignItems: 'center',
  marginBottom: 10,
},

cancelButtonText: {
  color: '#735641',
  fontSize: 14,
  fontWeight: '700',
  letterSpacing: 1,
},

// Brown button for confirming logout
confirmLogoutButton: {
  backgroundColor: '#735641',
  borderRadius: 8,
  paddingVertical: 13,
  alignItems: 'center',
},

confirmLogoutText: {
  color: '#FFFFFF',
  fontSize: 14,
  fontWeight: '800',
  letterSpacing: 1,
},

});

export default SettingsScreen;