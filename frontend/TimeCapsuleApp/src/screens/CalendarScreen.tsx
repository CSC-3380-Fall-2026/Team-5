import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Image,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { ChevronLeft, ChevronRight } from 'lucide-react-native';
import { useCapsules } from '../context/CapsuleContext';
import {isCapsuleLocked,parseUnlockDate,} from '../utils/capsuleLock';
import { getAuthToken } from '../services/authStorage';
import { API_BASE_URL } from '../services/api';

// Information displayed for each saved memory
type CalendarMemory = {
  id: string;
  capsuleId: string;
  capsuleName: string;
  content: string;
  photoData: string | null;
  createdAt: string;
};

// Convert a date into YYYY-MM-DD
function dateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

function CalendarScreen({ navigation }: any) {
  const today = new Date();

  const [visibleMonth, setVisibleMonth] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1),
  );
  const [selectedDate, setSelectedDate] = useState(dateKey(today));
  const [memories, setMemories] = useState<CalendarMemory[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { capsules, reload } = useCapsules();

  // Refresh saved capsules when opening this screen
  useFocusEffect(
    useCallback(() => {
      void reload();
    }, [reload]),
  );

  // Only retrieve memories from unlocked capsules
  const unlockedCapsules = useMemo(
    () => capsules.filter(c => !isCapsuleLocked(c.unlockDate)),
    [capsules],
  );

  useEffect(() => {
    let active = true;

    async function loadMemories() {
      setLoading(true);
      setError('');

      try {
        const token = await getAuthToken();

        if (!token) {
          throw new Error('Please log in to view your calendar.');
        }

        const results = await Promise.all(
          unlockedCapsules.map(async capsule => {
            const response = await fetch(
              `${API_BASE_URL}/api/capsules/${capsule.id}/memories`,
              {
                headers: {
                  Authorization: `Bearer ${token}`,
                },
              },
            );

            const data = await response.json();

            if (!response.ok) {
              throw new Error(
                data.error || `Unable to load ${capsule.name}.`,
              );
            }

            return (data.memories ?? []).map((memory: any) => ({
              id: String(memory.id),
              capsuleId: capsule.id,
              capsuleName: capsule.name,
              content: memory.content,
              photoData: memory.photoData ?? null,
              createdAt: memory.createdAt,
            }));
          }),
        );

        if (active) {
          setMemories(results.flat());
        }
      } catch (err) {
        if (active) {
          setMemories([]);
          setError(
            err instanceof Error
              ? err.message
              : 'Unable to load calendar memories.',
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void loadMemories();

    return () => {
      active = false;
    };
  }, [unlockedCapsules]);

  // Generate all cells for the displayed month
  const calendarDays = useMemo(() => {
    const year = visibleMonth.getFullYear();
    const month = visibleMonth.getMonth();

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const days: (Date | null)[] = [];

    // Empty cells before the first day of the month
    for (let i = 0; i < firstDay; i++) {
      days.push(null);
    }

    // Actual dates in the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day));
    }

    return days;
  }, [visibleMonth]);

  // Group saved memories by upload date
  const memoriesByDate = useMemo(() => {
    const grouped: Record<string, CalendarMemory[]> = {};

    memories.forEach(memory => {
      const date = new Date(memory.createdAt);

      if (Number.isNaN(date.getTime())) {
        return;
      }

      const key = dateKey(date);

      if (!grouped[key]) {
        grouped[key] = [];
      }

      grouped[key].push(memory);
    });

    return grouped;
  }, [memories]);


  // Group capsules by their scheduled opening date
  const openingCapsulesByDate = useMemo(() => {
    const grouped: Record<string, typeof capsules> = {};

    capsules.forEach(capsule => {
      const openingDate = parseUnlockDate(capsule.unlockDate);

      if (Number.isNaN(openingDate.getTime())) {
        return;
      }

      const key = dateKey(openingDate);

      if (!grouped[key]) {
        grouped[key] = [];
      }

      grouped[key].push(capsule);
    });

    return grouped;
  }, [capsules]);

  // Capsules opening on the currently selected date
  const selectedOpeningCapsules =
    openingCapsulesByDate[selectedDate] ?? [];

  const selectedMemories = memoriesByDate[selectedDate] ?? [];

  // Switch to the previous or next month
  function changeMonth(amount: number) {
    const newMonth = new Date(
      visibleMonth.getFullYear(),
      visibleMonth.getMonth() + amount,
      1,
    );

    setVisibleMonth(newMonth);
    setSelectedDate(dateKey(newMonth));
  }

  const monthTitle = visibleMonth.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  const selectedTitle = new Date(
    `${selectedDate}T12:00:00`,
  ).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>

        {/* Back button */}
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>

        {/* Calendar heading */}
        <Text style={styles.title}>MEMORY CALENDAR</Text>

        {/* Calendar card */}
        <View style={styles.calendarCard}>

          {/* Month navigation */}
          <View style={styles.monthHeader}>
            <TouchableOpacity
              onPress={() => changeMonth(-1)}
              accessibilityRole="button"
              accessibilityLabel="Previous month"
            >
              <ChevronLeft size={26} color="#735641" />
            </TouchableOpacity>

            <Text style={styles.monthTitle}>{monthTitle}</Text>

            <TouchableOpacity
              onPress={() => changeMonth(1)}
              accessibilityRole="button"
              accessibilityLabel="Next month"
            >
              <ChevronRight size={26} color="#735641" />
            </TouchableOpacity>
          </View>

          {/* Day-of-week labels */}
          <View style={styles.weekRow}>
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(
              (day, index) => (
                <View key={index} style={styles.dayCell}>
                  <Text style={styles.weekdayText}>{day}</Text>
                </View>
              ),
            )}
          </View>

          {/* Calendar dates */}
          <View style={styles.daysGrid}>
            {calendarDays.map((date, index) => {
              if (!date) {
                return <View key={`empty-${index}`} style={styles.dayCell} />;
              }

              const key = dateKey(date);
              const selected = key === selectedDate;
              const isToday = key === dateKey(today);
              const hasMemories = (memoriesByDate[key]?.length ?? 0) > 0;
              const hasOpening =
                (openingCapsulesByDate[key]?.length ?? 0) > 0;

              return (
                <TouchableOpacity
                  key={key}
                  style={styles.dayCell}
                  onPress={() => setSelectedDate(key)}
                  accessibilityRole="button"
                  accessibilityLabel={`${date.toDateString()}${hasMemories ? ', has memories' : ''}`}
                >
                  <View
                    style={[
                      styles.dateCircle,
                      isToday && styles.todayCircle,
                      selected && styles.selectedCircle,
                    ]}
                  >
                    <Text
                      style={[
                        styles.dateText,
                        selected && styles.selectedDateText,
                      ]}
                    >
                      {date.getDate()}
                    </Text>
                  </View>                 
                <View style={styles.markersRow}>
                {hasMemories && <View style={styles.memoryDot} />}
                {hasOpening && <View style={styles.openingDot} />}
                </View>

                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Memories selected by date */}
        <Text style={styles.sectionTitle}>{selectedTitle}</Text>

        {/* Capsules scheduled to open on the selected date */}
        {selectedOpeningCapsules.map(capsule => (
        <View key={capsule.id} style={styles.openingCard}>
            <Text style={styles.openingTitle}>
            CAPSULE OPENING!
            </Text>

            <Text style={styles.openingName}>
            {capsule.name}
            </Text>

            <Text style={styles.openingDescription}>
            {isCapsuleLocked(capsule.unlockDate)
                ? 'This capsule is scheduled to unlock on this date.'
                : 'This capsule has unlocked!'}
            </Text>

            {!isCapsuleLocked(capsule.unlockDate) && (
            <TouchableOpacity
                onPress={() =>
                navigation.navigate('CapsuleDetails', { capsule })
                }
            >
                <Text style={styles.openingLink}>
                VIEW CAPSULE →
                </Text>
            </TouchableOpacity>
            )}
        </View>
        ))}



        {loading ? (
          <ActivityIndicator size="large" color="#735641" />
        ) : error ? (
          <Text style={styles.emptyText}>{error}</Text>
        ) : selectedMemories.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyText}>
              No memories were uploaded on this day.
            </Text>
          </View>
        ) : (
          selectedMemories.map(memory => (
            <View key={`${memory.capsuleId}-${memory.id}`} style={styles.memoryCard}>
              <Text style={styles.capsuleName}>
                {memory.capsuleName}
              </Text>

              {memory.photoData ? (
                <Image
                  source={{ uri: memory.photoData }}
                  style={styles.memoryPhoto}
                  resizeMode="cover"
                />
              ) : null}

              <Text style={styles.memoryText}>
                {memory.content}
              </Text>
            </View>
          ))
        )}

        <Text style={styles.footerText}>
          Memories from locked capsules will appear once they unlock.
        </Text>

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
    padding: 20,
    paddingBottom: 40,
  },
  backButton: {
    alignSelf: 'flex-start',
    marginBottom: 20,
  },
  backText: {
    color: '#735641',
    fontSize: 16,
    fontWeight: '700',
  },
  title: {
    fontSize: 25,
    fontWeight: '800',
    color: '#50382B',
    textAlign: 'center',
    letterSpacing: 2,
    marginBottom: 25,
  },
  subtitle: {
    fontSize: 14,
    color: '#806A58',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 25,
  },
  calendarCard: {
    backgroundColor: '#F8F0E3',
    borderWidth: 1,
    borderColor: '#BFA88D',
    borderRadius: 14,
    padding: 14,
    marginBottom: 26,
  },
  monthHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingHorizontal: 8,
  },
  monthTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#50382B',
  },
  weekRow: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  weekdayText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#806A58',
  },
  daysGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  dayCell: {
    width: '14.2857%',
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dateCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  todayCircle: {
    borderWidth: 1,
    borderColor: '#735641',
  },
  selectedCircle: {
    backgroundColor: '#735641',
  },
  dateText: {
    fontSize: 14,
    color: '#50382B',
    fontWeight: '600',
  },
  selectedDateText: {
    color: '#FFFFFF',
  },
  memoryDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: '#735641',
    position: 'absolute',
    bottom: 1,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: '#50382B',
    marginBottom: 14,
  },
  emptyCard: {
    backgroundColor: '#F8F0E3',
    borderRadius: 12,
    padding: 22,
    marginBottom: 18,
  },
  emptyText: {
    color: '#806A58',
    fontSize: 14,
    textAlign: 'center',
  },
  memoryCard: {
    backgroundColor: '#F8F0E3',
    borderWidth: 1,
    borderColor: '#BFA88D',
    borderRadius: 12,
    padding: 15,
    marginBottom: 14,
  },
  capsuleName: {
    color: '#735641',
    fontWeight: '800',
    fontSize: 15,
    marginBottom: 10,
  },
  memoryPhoto: {
    width: '100%',
    height: 180,
    borderRadius: 8,
    marginBottom: 12,
  },
  memoryText: {
    color: '#50382B',
    fontSize: 14,
    lineHeight: 21,
  },
  footerText: {
    color: '#806A58',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 16,
  },

  markersRow: {
    position: 'absolute',
    bottom: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },

  openingDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#C49543',
  },

  openingCard: {
    backgroundColor: '#F8F0E3',
    borderWidth: 1,
    borderColor: '#C49543',
    borderRadius: 12,
    padding: 18,
    marginBottom: 14,
  },

  openingTitle: {
    color: '#A67829',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 7,
  },

  openingName: {
    color: '#50382B',
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 8,
  },

  openingDescription: {
    color: '#806A58',
    fontSize: 13,
  },

  openingLink: {
    color: '#735641',
    fontSize: 13,
    fontWeight: '800',
    marginTop: 12,
  },

});

export default CalendarScreen;
