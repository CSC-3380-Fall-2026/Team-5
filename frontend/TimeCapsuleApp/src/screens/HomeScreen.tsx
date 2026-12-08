
import React, { useCallback, useState  } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {ScrollView,Text,StyleSheet,View,TouchableOpacity,Image,} from 'react-native';
import {MapPin,Users,MessageCircle,Clapperboard,CircleUserRound,Bell,CalendarDays,} from 'lucide-react-native';
import CapsuleCard from '../components/CapsuleCard';
import { useCapsules } from '../context/CapsuleContext';
import DataState from '../components/DataState';
import { getAuthToken } from '../services/authStorage';
import { API_BASE_URL, getProfile } from '../services/api';

// Home screen with new updated layout and style
function HomeScreen({ navigation }: any) {
  const { capsules, loading, error, reload } = useCapsules();


  // Number of pending friend requests
  const [friendRequestCount, setFriendRequestCount] = useState(0);
  // Number of unread direct messages
  const [unreadDMCount, setUnreadDMCount] = useState(0);
  // Number of unread capsule notifications
const [notificationCount, setNotificationCount] = useState(0);

const [profilePicture, setProfilePicture] = useState<string | null>(null);

// Refresh the profile picture whenever Home becomes active.
useFocusEffect(
  useCallback(() => {
    let active = true;

    const loadProfilePicture = async () => {
      try {
        const user = await getProfile();

        if (active) {
          setProfilePicture(user.profilePicture ?? null);
        }
      } catch (error) {
        if (active) {
          setProfilePicture(null);
        }

        console.error('Profile picture error:', error);
      }
    };

    void loadProfilePicture();

    return () => {
      active = false;
    };
  }, []),
);
    // Load incoming friend requests whenever Home is opened
    useFocusEffect(
      useCallback(() => {
        let active = true;

        const loadFriendRequestCount = async () => {
          try {
            const token = await getAuthToken();

            if (!token) {
              if (active) setFriendRequestCount(0);
              return;
            }

            // Retrieve friendship statuses from the backend
            const response = await fetch(
              `${API_BASE_URL}/api/friends/users`,
              {
                headers: {
                  Authorization: `Bearer ${token}`,
                  Accept: 'application/json',
                },
              },
            );

            if (!response.ok) {
              throw new Error('Unable to load friend requests.');
            }

            const data = await response.json();

            // Count only requests sent to the current user
            const count = Array.isArray(data.users)
              ? data.users.filter(
                  (person: { relationship: string }) =>
                    person.relationship === 'incoming',
                ).length
              : 0;

            // Update the badge if Home is still active
            if (active) {
              setFriendRequestCount(count);
            }
          } catch (error) {
            if (active) {
              setFriendRequestCount(0);
            }

            console.error('Friend request count error:', error);
          }
        };

        void loadFriendRequestCount();

        // Prevent updates after navigating away
        return () => {
          active = false;
        };
      }, []),
    );


  // Refresh the unread DM count whenever Home becomes active
  useFocusEffect(
    useCallback(() => {
      let active = true;

      const loadUnreadDMs = async () => {
        try {
          const token = await getAuthToken();

          if (!token) {
            if (active) setUnreadDMCount(0);
            return;
          }

          // Get the unread count from the backend
          const response = await fetch(
            `${API_BASE_URL}/api/dms/unread-count`,
            {
              headers: {
                Authorization: `Bearer ${token}`,
                Accept: 'application/json',
              },
            },
          );

          if (!response.ok) {
            throw new Error('Unable to load unread messages.');
          }

          const data = await response.json();

          // Update the badge if Home is still active
          if (active) {
            setUnreadDMCount(
              Number.isFinite(Number(data.unreadCount))
                ? Math.max(0, Number(data.unreadCount))
                : 0,
            );
          }
        } catch (error) {
          if (active) {
            setUnreadDMCount(0);
          }
          console.error('Unread DM count error:', error);
        }
      };

      void loadUnreadDMs();

      return () => {
        active = false;
      };
    }, []),
  );


  // Refresh the capsule notification count when Home is opened
  useFocusEffect(
    useCallback(() => {
      let active = true;

      const loadNotificationCount = async () => {
        try {
          const token = await getAuthToken();

          if (!token) {
            if (active) setNotificationCount(0);
            return;
          }

          // Fetch notifications from the backend
          const response = await fetch(
            `${API_BASE_URL}/api/notifications`,
            {
              headers: {
                Authorization: `Bearer ${token}`,
                Accept: 'application/json',
              },
            },
          );

          if (!response.ok) {
            throw new Error('Unable to load notifications.');
          }

          const data = await response.json();

          // Update the badge only while Home is active
          if (active) {
            setNotificationCount(
              Number.isFinite(Number(data.unreadCount))
                ? Math.max(0, Number(data.unreadCount))
                : 0,
            );
          }
        } catch (error) {
          if (active) {
            setNotificationCount(0);
          }

          console.error('Notification count error:', error);
        }
      };

      void loadNotificationCount();

      return () => {
        active = false;
      };
    }, []),
  );



  // Refresh capsules when returning to the Home screen
  useFocusEffect(
    useCallback(() => {
      void reload();
    }, [reload]),
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
      >

        {/* Header with the app logo and profile shortcut */}
        <View style={styles.header}>
          <Image
            source={require('../assets/logos/time_capsule_logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />

        {/* Notification bell in the top-left corner */}
        <TouchableOpacity
          style={styles.notificationButton}
          onPress={() => navigation.navigate('Notifications')}
          accessibilityRole="button"
          accessibilityLabel={
            notificationCount > 0
              ? `Notifications, ${notificationCount} unread`
              : 'Notifications'
          }
        >
          <Bell
            size={25}
            color="#735641"
            strokeWidth={2}
          />

          {/* Show the unread notification badge */}
          {notificationCount > 0 && (
            <View style={styles.notificationBadge}>
              <Text style={styles.notificationBadgeText}>
                {notificationCount > 99 ? '99+' : notificationCount}
              </Text>
            </View>
          )}
        </TouchableOpacity>

          
      {/* Calendar shortcut next to notification bell */}
      <TouchableOpacity
        style={styles.calendarButton}
        onPress={() => navigation.navigate('Calendar')}
        accessibilityRole="button"
        accessibilityLabel="Open memory calendar"
      >
        <CalendarDays
          size={25}
          color="#735641"
          strokeWidth={2}
        />
      </TouchableOpacity>

          <TouchableOpacity
            style={styles.profileButton}
            onPress={() => navigation.navigate('Profile')}
            accessibilityRole="button"
            accessibilityLabel="Open profile"
          >
        {profilePicture ? (
          <Image
            source={{ uri: profilePicture }}
            style={styles.profilePhoto}
            resizeMode="cover"
          />
      ) : (
          <CircleUserRound
            size={25}
            color="#735641"
            strokeWidth={2}
          />
        )}          
          </TouchableOpacity>
        </View>

        <Text style={styles.subtitle}>
          Your memories, all in one place.
        </Text>



        {/* Featured card for the app's main feature */}
        <TouchableOpacity
          style={styles.featuredCard}
          activeOpacity={0.8}
          onPress={() => navigation.navigate('MyCapsules')}
          accessibilityRole="button"
        >
          <View style={styles.featuredText}>
            <Text style={styles.cardLabel}>
              YOUR MEMORIES
            </Text>

            <Text style={styles.featuredTitle}>
              My Capsules
            </Text>

          </View>

          <View style={styles.arrowButton}>
            <Text style={styles.arrowText}>→</Text>
          </View>
        </TouchableOpacity>

        {/* navigation shortcuts */}
        <View style={styles.quickLinks}>

          {/* Memory Map */}
          <TouchableOpacity
            style={styles.quickLinkCard}
            activeOpacity={0.8}
            onPress={() => navigation.navigate('MemoryMap')}
          >
          <MapPin size={29} color="#735641" strokeWidth={2} />            
          <Text style={styles.quickLinkText}>Memory Map</Text>
          </TouchableOpacity>

          {/* Friends button */}
          
{/* Friends shortcut with incoming request notification */}
<TouchableOpacity
  style={styles.quickLinkCard}
  activeOpacity={0.8}
  onPress={() => navigation.navigate('Friends')}
  accessibilityRole="button"
  accessibilityLabel={
    friendRequestCount > 0
      ? `Friends, ${friendRequestCount} pending requests`
      : 'Friends'
  }
>
      {/* Icon and notification count */}
      <View style={styles.friendsIconWrapper}>
        <Users
          size={29}
          color="#735641"
          strokeWidth={2}
        />

      {/* Only display badge when requests are pending */}
      {friendRequestCount > 0 && (
        <View style={styles.friendBadge}>
          <Text style={styles.friendBadgeText}>
            {friendRequestCount > 99 ? '99+' : friendRequestCount}
          </Text>
        </View>
      )}
    </View>

    <Text style={styles.quickLinkText}>
      Friends
    </Text>
  </TouchableOpacity>


          {/* DM button with notification */}
          <TouchableOpacity
            style={styles.quickLinkCard}
            activeOpacity={0.8}
            onPress={() => navigation.navigate('DMs')}
            accessibilityRole="button"
            accessibilityLabel={
              unreadDMCount > 0
                ? `DMs, ${unreadDMCount} unread messages`
                : 'DMs'
            }
          >
            <View style={styles.friendsIconWrapper}>
              <MessageCircle
                size={29}
                color="#735641"
                strokeWidth={2}
              />

              {/* Only show a badge when there are unread DMs */}
              {unreadDMCount > 0 && (
                <View style={styles.friendBadge}>
                  <Text style={styles.friendBadgeText}>
                    {unreadDMCount > 99 ? '99+' : unreadDMCount}
                  </Text>
                </View>
              )}
            </View>

            <Text style={styles.quickLinkText}>
              DMs
            </Text>
          </TouchableOpacity>


          {/* Video temp button */}
          <TouchableOpacity
            style={styles.quickLinkCard}
            activeOpacity={0.8}
            onPress={() => navigation.navigate('VideoTemplates')}
          >
  <Clapperboard size={29} color="#735641" strokeWidth={2} />            <Text style={styles.quickLinkText}>
              Video Templates
            </Text>
          </TouchableOpacity>
        </View>

        {/*display capsules */}
        <View style={styles.feedHeader}>
          <Text style={styles.feedTitle}>Capsule Feed</Text>

          <TouchableOpacity
            onPress={() => navigation.navigate('MyCapsules')}
          >
            <Text style={styles.seeAllText}>SEE ALL →</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.feedCard}>
          <DataState
            loading={loading}
            error={error}
            isEmpty={capsules.length === 0}
            emptyTitle="No capsules to display yet"
            emptyMessage="Create a capsule from My Capsules to see it here."
            onRetry={reload}
          >
            {capsules.map(capsule => (
              <CapsuleCard
                key={capsule.id}
                capsule={capsule}
                onPress={() =>
                  navigation.navigate('CapsuleDetails', {
                    capsule,
                  })
                }
              />
            ))}
          </DataState>
        </View>

      </ScrollView>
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
    backgroundColor: '#E8D8BE',
  },

  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },

  // Header places the logo and profile button side by side
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    marginTop: 4,
  },

  logo: {
    width: 150,
    height: 105,
  },

  // Circular shortcut to the Profile screen
  profileButton: {
    position: 'absolute',
    right: 0,
    top: 12,
    width: 42,
    height: 42,
    backgroundColor: '#F8F0E3',
    borderWidth: 1,
    borderColor: '#BFA88D',
    borderRadius: 21,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  
  profilePhoto: {
  width: '100%',
  height: '100%',
  },

  profileIcon: {
    color: '#735641',
    fontSize: 25,
  },

  subtitle: {
    fontSize: 14,
    color: '#806A58',
    fontStyle: 'italic',
    textAlign: 'center',
    marginTop: -5,
    marginBottom: 24,
  },

  // Large featured card for My Capsules
  featuredCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F8F0E3',
    borderWidth: 1,
    borderColor: '#BFA88D',
    borderRadius: 14,
    padding: 20,
    marginBottom: 16,
    elevation: 2,
  },

  featuredText: {
    flex: 1,
    paddingRight: 10,
  },

  cardLabel: {
    color: '#806A58',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.5,
    marginBottom: 7,
  },

  featuredTitle: {
    color: '#50382B',
    fontSize: 23,
    fontWeight: '800',
    marginBottom: 5,
  },

  featuredDescription: {
    color: '#806A58',
    fontSize: 13,
  },

  arrowButton: {
    backgroundColor: '#735641',
    width: 44,
    height: 44,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },

  arrowText: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: '700',
  },

  // Grid holding the four shortcut cards
  quickLinks: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 12,
    marginBottom: 26,
  },

  // Each shortcut occupies slightly less than half the width
  quickLinkCard: {
    width: '48%',
    backgroundColor: '#F8F0E3',
    borderWidth: 1,
    borderColor: '#BFA88D',
    borderRadius: 12,
    minHeight: 105,
    padding: 12,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 1,
  },

  quickLinkIcon: {
    fontSize: 27,
    marginBottom: 9,
  },

quickLinkText: {
  color: '#50382B',
  fontSize: 13,
  fontWeight: '700',
  textAlign: 'center',
  marginTop: 12,
},

  feedHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },

  feedTitle: {
    color: '#50382B',
    fontSize: 21,
    fontWeight: '800',
  },

  seeAllText: {
    color: '#735641',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.5,
  },

  // Container for the existing capsule cards
  feedCard: {
    backgroundColor: '#F8F0E3',
    borderWidth: 1,
    borderColor: '#BFA88D',
    borderRadius: 14,
    padding: 16,
    paddingBottom: 22,
    marginBottom: 20,
  },
friendsIconWrapper: {
  width: 44,
  height: 32,
  alignItems: 'center',
  justifyContent: 'center',
},
friendBadge: {
  position: 'absolute',
  top: -6,
  right: -5,
  backgroundColor: '#735641',
  borderRadius: 12,
  minWidth: 20,
  height: 20,
  paddingHorizontal: 4,
  alignItems: 'center',
  justifyContent: 'center',
  borderWidth: 2,
  borderColor: '#F8F0E3',
},
friendBadgeText: {
  color: '#FFFFFF',
  fontSize: 9,
  fontWeight: '800',
},
notificationButton: {
  position: 'absolute',
  left: 0,
  top: 12,
  width: 42,
  height: 42,
  backgroundColor: '#F8F0E3',
  borderWidth: 1,
  borderColor: '#BFA88D',
  borderRadius: 21,
  justifyContent: 'center',
  alignItems: 'center',
  zIndex: 2,
},
notificationBadge: {
  position: 'absolute',
  top: -5,
  right: -7,
  backgroundColor: '#735641',
  borderRadius: 12,
  minWidth: 21,
  height: 21,
  paddingHorizontal: 4,
  justifyContent: 'center',
  alignItems: 'center',
  borderWidth: 2,
  borderColor: '#E8D8BE',
},
notificationBadgeText: {
  color: '#FFFFFF',
  fontSize: 10,
  fontWeight: '800',
},

calendarButton: {
  position: 'absolute',
  left: 50,
  top: 12,
  width: 42,
  height: 42,
  backgroundColor: '#F8F0E3',
  borderWidth: 1,
  borderColor: '#BFA88D',
  borderRadius: 21,
  justifyContent: 'center',
  alignItems: 'center',
  zIndex: 2,
},

});

export default HomeScreen;
