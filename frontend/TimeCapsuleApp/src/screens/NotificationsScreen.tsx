
import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import {
  Bell,
  MailPlus,
  ImagePlus,
  ChevronRight,
} from 'lucide-react-native';
import { getAuthToken } from '../services/authStorage';
import { API_BASE_URL } from '../services/api';

// Structure of a notification returned by the backend
type CapsuleNotification = {
  id: string;
  actorId: string | null;
  capsuleId: string | null;
  type: 'capsule_added' | 'memory_added';
  message: string;
  isRead: boolean;
  createdAt: string;
};

export default function NotificationsScreen({ navigation }: any) {
  const [notifications, setNotifications] = useState<
    CapsuleNotification[]
  >([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');
  const [busyId, setBusyId] = useState<string | null>(null);

  // Retrieve notifications for the logged-in user
  const loadNotifications = useCallback(async () => {
    try {
      setError('');

      const token = await getAuthToken();

      if (!token) {
        throw new Error('Please log in again.');
      }

      const response = await fetch(
        `${API_BASE_URL}/api/notifications`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: 'application/json',
          },
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || 'Unable to load notifications.',
        );
      }

      setNotifications(
        Array.isArray(data.notifications)
          ? data.notifications
          : [],
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to load notifications.',
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  // Reload when the screen is opened
  useFocusEffect(
    useCallback(() => {
      void loadNotifications();
    }, [loadNotifications]),
  );

  // Pull down to refresh the notification list
  const onRefresh = () => {
    setRefreshing(true);
    void loadNotifications();
  };

  // Mark a notification as read when the user taps it

  // Mark a notification as read and open its related capsule
  const openNotification = async (
    notification: CapsuleNotification,
  ) => {
    if (busyId) return;

    setBusyId(notification.id);
    setError('');

    try {
      const token = await getAuthToken();

      if (!token) {
        throw new Error('Please log in again.');
      }

      // Mark the selected notification as read
      if (!notification.isRead) {
        const readResponse = await fetch(
          `${API_BASE_URL}/api/notifications/${notification.id}/read`,
          {
            method: 'PATCH',
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        if (!readResponse.ok) {
          throw new Error('Unable to mark notification as read.');
        }

        setNotifications(current =>
          current.map(item =>
            item.id === notification.id
              ? { ...item, isRead: true }
              : item,
          ),
        );
      }

      // Stop if the notification has no associated capsule
      if (!notification.capsuleId) {
        return;
      }

      // Load the latest capsules so we can open the correct one
      const response = await fetch(
        `${API_BASE_URL}/api/capsules`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: 'application/json',
          },
        },
      );

      if (!response.ok) {
        throw new Error('Unable to load your capsules.');
      }

      const data = await response.json();

      // Find the capsule associated with this notification
      const capsuleData = data.capsules?.find(
        (item: { id: string }) =>
          String(item.id) === String(notification.capsuleId),
      );

      // The capsule may have been deleted
      if (!capsuleData) {
        Alert.alert(
          'Capsule Unavailable',
          'This capsule may have been deleted or is no longer available.',
        );
        return;
      }

      // Convert the backend capsule into the format
      // expected by CapsuleDetailsScreen
      const unlockDate = new Date(capsuleData.opensAt);

      const capsule = {
        id: String(capsuleData.id),
        name: capsuleData.title,
        unlockDate: `${
          unlockDate.getMonth() + 1
        }/${unlockDate.getDate()}/${unlockDate.getFullYear()}`,
        friends: (capsuleData.members ?? [])
          .filter(
            (member: { id: string; name: string }) =>
              String(member.id) !== String(capsuleData.createdBy),
          )
          .map(
            (member: { id: string; name: string }) =>
              member.name,
          ),
        memories: [],
        memoryCount: capsuleData.memoryCount ?? 0,
      };

      // Open the corresponding Capsule Details screen
      navigation.navigate('CapsuleDetails', {
        capsule,
      });

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to open this notification.',
      );
    } finally {
      setBusyId(null);
    }
  };


  // Display the date underneath each notification
  const formatDate = (date: string) => {
    const parsed = new Date(date);

    return Number.isNaN(parsed.getTime())
      ? ''
      : parsed.toLocaleDateString([], {
          month: 'short',
          day: 'numeric',
          hour: 'numeric',
          minute: '2-digit',
        });
  };

  const unreadCount = notifications.filter(
    item => !item.isRead,
  ).length;


  // Mark every notification as read
  const markAllAsRead = async () => {
    if (busyId) return;

    setBusyId('all');
    setError('');

    try {
      const token = await getAuthToken();

      if (!token) {
        throw new Error('Please log in again.');
      }

      const response = await fetch(
        `${API_BASE_URL}/api/notifications/read-all`,
        {
          method: 'PATCH',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (!response.ok) {
        throw new Error('Unable to mark all notifications as read.');
      }

      // Remove all unread indicators after success
      setNotifications(current =>
        current.map(item => ({
          ...item,
          isRead: true,
        })),
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to update notifications.',
      );
    } finally {
      setBusyId(null);
    }
  };


  // Display each notification using the existing app colors
  const renderNotification = ({
    item,
  }: {
    item: CapsuleNotification;
  }) => (
    <TouchableOpacity
      style={[
        styles.notificationCard,
        !item.isRead && styles.unreadCard,
      ]}
      onPress={() => void openNotification(item)}
      disabled={busyId === item.id}
      activeOpacity={0.8}
      accessibilityRole="button"
      accessibilityLabel={item.message}
    >
      {/* Different icon for each notification type */}
      <View style={styles.iconContainer}>
        {item.type === 'capsule_added' ? (
          <MailPlus size={23} color="#735641" strokeWidth={2} />
        ) : (
          <ImagePlus size={23} color="#735641" strokeWidth={2} />
        )}
      </View>

      {/* Notification title, description, and timestamp */}
      <View style={styles.notificationInfo}>
        <Text style={styles.notificationTitle}>
          {item.type === 'capsule_added'
            ? 'Added to a Capsule!'
            : 'New Memory Added!'}
        </Text>

        <Text style={styles.notificationMessage}>
          {item.message}
        </Text>

        <Text style={styles.notificationDate}>
          {formatDate(item.createdAt)}
        </Text>
      </View>

      {/* Unread indicator, or arrow for an already-read item */}
      {!item.isRead ? (
        <View style={styles.unreadDot} />
      ) : (
        <ChevronRight size={18} color="#806A58" />
      )}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>

        {/* Back button matching the other app screens */}
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
          accessibilityLabel="Back to Home"
        >
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>

        {/* Screen heading */}
        <View style={styles.header}>
          <Text style={styles.title}>Notifications</Text>

          <Text style={styles.subtitle}>
            Stay up to date with your shared memories.
          </Text>
        </View>

        
            {/* Recent activity heading and unread controls */}
            <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
                Recent Activity
            </Text>

            {unreadCount > 0 && (
                <TouchableOpacity
                onPress={() => void markAllAsRead()}
                disabled={busyId !== null}
                accessibilityRole="button"
                accessibilityLabel="Mark all notifications as read"
                >
                <Text style={styles.markAllText}>
                    Mark All Read
                </Text>
                </TouchableOpacity>
            )}
            </View>


        {/* Loading indicator */}
        {loading ? (
          <ActivityIndicator
            size="large"
            color="#735641"
            style={styles.loader}
          />
        ) : (
          <FlatList
            data={notifications}
            keyExtractor={item => item.id}
            renderItem={renderNotification}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={onRefresh}
                colors={['#735641']}
              />
            }
            ListEmptyComponent={
              <View style={styles.emptyState}>
                <Bell size={42} color="#806A58" />

                <Text style={styles.emptyTitle}>
                  All caught up!
                </Text>

                <Text style={styles.emptyText}>
                  When friends add you to capsules or contribute
                  memories, you'll see it here.
                </Text>
              </View>
            }
          />
        )}

        {/* Error message with retry */}
        {!!error && (
          <TouchableOpacity
            style={styles.errorBox}
            onPress={() => void loadNotifications()}
          >
            <Text style={styles.errorText}>
              {error}
            </Text>
            <Text style={styles.retryText}>Tap to retry</Text>
          </TouchableOpacity>
        )}

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#E8D8BE',
  },

  container: {
    flex: 1,
    paddingHorizontal: 20,
  },

  backButton: {
    marginTop: 12,
    marginBottom: 20,
    alignSelf: 'flex-start',
  },

  backText: {
    color: '#735641',
    fontSize: 15,
    fontWeight: '700',
  },

  header: {
    marginBottom: 28,
  },

  title: {
    fontSize: 36,
    fontWeight: '800',
    color: '#50382B',
    marginBottom: 6,
  },

  subtitle: {
    color: '#806A58',
    fontSize: 14,
    lineHeight: 21,
  },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },

  sectionTitle: {
    color: '#50382B',
    fontSize: 20,
    fontWeight: '800',
  },

  countBadge: {
    backgroundColor: '#735641',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },

  countText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },

  listContent: {
    paddingBottom: 40,
    flexGrow: 1,
  },

  notificationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F0E3',
    borderWidth: 1,
    borderColor: '#BFA88D',
    borderRadius: 14,
    padding: 15,
    marginBottom: 12,
  },

  unreadCard: {
    borderColor: '#735641',
    borderWidth: 1.5,
  },

  iconContainer: {
    width: 46,
    height: 46,
    borderRadius: 12,
    backgroundColor: '#EADAC5',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 13,
  },

  notificationInfo: {
    flex: 1,
  },

  notificationTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#50382B',
    marginBottom: 5,
  },

  notificationMessage: {
    fontSize: 12,
    color: '#806A58',
    lineHeight: 18,
    marginBottom: 7,
  },

  notificationDate: {
    fontSize: 11,
    color: '#806A58',
  },

  unreadDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: '#735641',
    marginLeft: 8,
  },

  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 30,
  },

  emptyTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#50382B',
    marginTop: 18,
    marginBottom: 8,
  },

  emptyText: {
    color: '#806A58',
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 20,
  },

  loader: {
    marginTop: 50,
  },

  errorBox: {
    backgroundColor: '#F8F0E3',
    borderColor: '#BFA88D',
    borderWidth: 1,
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
  },

  errorText: {
    color: '#50382B',
    fontSize: 13,
  },

  retryText: {
    color: '#735641',
    fontSize: 12,
    fontWeight: '700',
    marginTop: 6,
  },
markAllText: {
  color: '#735641',
  fontSize: 12,
  fontWeight: '800',
  textDecorationLine: 'underline',
},
});
