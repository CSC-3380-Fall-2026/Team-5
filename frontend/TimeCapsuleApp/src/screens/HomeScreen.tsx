
import React, { useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {ScrollView,Text,StyleSheet,View,TouchableOpacity,Image,} from 'react-native';
import {MapPin,Users,MessageCircle,Clapperboard,CircleUserRound,} from 'lucide-react-native';
import CapsuleCard from '../components/CapsuleCard';
import { useCapsules } from '../context/CapsuleContext';
import DataState from '../components/DataState';

// Home screen with new updated layout and style
function HomeScreen({ navigation }: any) {
  const { capsules, loading, error, reload } = useCapsules();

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

          <TouchableOpacity
            style={styles.profileButton}
            onPress={() => navigation.navigate('Profile')}
            accessibilityRole="button"
            accessibilityLabel="Open profile"
          >
            <CircleUserRound size={25} color="#735641" strokeWidth={2} />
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
          <TouchableOpacity
            style={styles.quickLinkCard}
            activeOpacity={0.8}
            onPress={() => navigation.navigate('Friends')}
          >
          <Users size={29} color="#735641" strokeWidth={2} />            
          <Text style={styles.quickLinkText}>Friends</Text>
          </TouchableOpacity>

          {/* DM button */}
          <TouchableOpacity
            style={styles.quickLinkCard}
            activeOpacity={0.8}
            onPress={() => navigation.navigate('DMs')}
          >
            <MessageCircle size={29} color="#735641" strokeWidth={2} />
            <Text style={styles.quickLinkText}>DMs</Text>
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
});

export default HomeScreen;
