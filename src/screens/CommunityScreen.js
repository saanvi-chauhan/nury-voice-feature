import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Share } from 'react-native';
import { collection, query, getDocs, addDoc } from 'firebase/firestore';
import { db } from '../../firebase.config';
import { useUser } from '../contexts/UserContext';
import BottomNav from '../components/BottomNav';
import { LinearGradient } from 'expo-linear-gradient';

export default function CommunityScreen({ onNavigate }) {
  const { userProfile } = useUser();
  const [events, setEvents] = useState([]);

  useEffect(() => {
    loadCommunityEvents();
  }, []);

  const loadCommunityEvents = async () => {
    try {
      // Load from Firestore
      const q = query(collection(db, 'events'));
      const snapshot = await getDocs(q);
      const eventsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setEvents(eventsData);
    } catch (error) {
      console.error('Error loading events:', error);
      // Fallback to mock data
      setEvents(getMockEvents());
    }
  };

  const getMockEvents = () => [
    {
      id: '1',
      title: '30-Day Fitness Challenge',
      description: 'Join 127 members in daily workouts',
      type: 'challenge',
      members: 127,
      icon: '🏆',
      color: '#ddd6fe',
    },
    {
      id: '2',
      title: 'Healthy Indian Cooking',
      description: 'Weekly meal prep sessions - 89 members',
      type: 'event',
      members: 89,
      icon: '🍎',
      color: '#fed7aa',
    },
    {
      id: '3',
      title: 'Morning Yoga Circle',
      description: 'Daily 6 AM yoga sessions - 56 members',
      type: 'event',
      members: 56,
      icon: '🧘',
      color: '#bbf7d0',
    },
  ];

  const shareApp = async (eventTitle) => {
    try {
      const result = await Share.share({
        message: `Join me on NURY for "${eventTitle}"! 🏃‍♀️🥗 Get the app and start your health journey today!`,
        title: 'Join NURY',
      });

      if (result.action === Share.sharedAction) {
        if (result.activityType) {
          console.log('Shared with activity type:', result.activityType);
        } else {
          console.log('Shared successfully');
        }
      }
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  const shareReferral = async () => {
    try {
      await Share.share({
        message: `Check out NURY - your AI-powered nutrition and fitness coach! 🏃‍♀️🥗\n\nGet personalized meal plans, workout routines, and voice coaching.\n\nDownload now and start your health journey!`,
        title: 'Join NURY',
      });
    } catch (error) {
      console.error('Error sharing referral:', error);
    }
  };

  const joinEvent = async (eventId) => {
    try {
      // In production, add user to event in Firestore
      await addDoc(collection(db, 'eventParticipants'), {
        eventId,
        userId: userProfile?.uid,
        joinedAt: new Date().toISOString(),
      });
      alert('Successfully joined the event!');
    } catch (error) {
      console.error('Error joining event:', error);
      alert('Joined! (Demo mode)');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Community</Text>
        <TouchableOpacity
          style={styles.createButton}
          onPress={() => alert('Create event feature coming soon!')}
        >
          <Text style={styles.createButtonText}>+ Create</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        {events.map((event) => (
          <View key={event.id} style={styles.eventCard}>
            <View style={styles.eventContent}>
              <View style={[styles.eventIcon, { backgroundColor: event.color }]}>
                <Text style={styles.eventIconText}>{event.icon}</Text>
              </View>
              <View style={styles.eventInfo}>
                <Text style={styles.eventTitle}>{event.title}</Text>
                <Text style={styles.eventDescription}>{event.description}</Text>
                <View style={styles.eventActions}>
                  <TouchableOpacity
                    style={styles.joinButton}
                    onPress={() => joinEvent(event.id)}
                  >
                    <Text style={styles.joinButtonText}>
                      {event.type === 'challenge' ? 'Join Challenge' : 'Join Event'}
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.shareButton}
                    onPress={() => shareApp(event.title)}
                  >
                    <Text style={styles.shareIcon}>↗</Text>
                    <Text style={styles.shareButtonText}>Share</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>
        ))}

        <LinearGradient
          colors={['#10b981', '#3b82f6']}
          style={styles.referralCard}
        >
          <Text style={styles.referralTitle}>Refer a Friend</Text>
          <Text style={styles.referralDescription}>
            Share NURY and help others on their health journey
          </Text>
          <View style={styles.referralButtons}>
            <TouchableOpacity
              style={styles.referralButton}
              onPress={shareReferral}
            >
              <Text style={styles.referralButtonText}>📱 Share App</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>
      </ScrollView>

      <BottomNav current="community" onNavigate={onNavigate} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  header: {
    backgroundColor: '#fff',
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  createButton: {
    backgroundColor: '#10b981',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  createButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  eventCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  eventContent: {
    flexDirection: 'row',
    gap: 16,
  },
  eventIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  eventIconText: {
    fontSize: 28,
  },
  eventInfo: {
    flex: 1,
  },
  eventTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 4,
  },
  eventDescription: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 12,
  },
  eventActions: {
    flexDirection: 'row',
    gap: 8,
  },
  joinButton: {
    backgroundColor: '#10b981',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
  },
  joinButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  shareButton: {
    backgroundColor: '#f3f4f6',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  shareIcon: {
    fontSize: 14,
  },
  shareButtonText: {
    color: '#374151',
    fontWeight: '600',
    fontSize: 14,
  },
  referralCard: {
    borderRadius: 16,
    padding: 24,
    marginTop: 8,
    marginBottom: 20,
  },
  referralTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  referralDescription: {
    fontSize: 16,
    color: '#d1fae5',
    marginBottom: 20,
  },
  referralButtons: {
    gap: 8,
  },
  referralButton: {
    backgroundColor: '#fff',
    paddingVertical: 14,
    borderRadius: 24,
    alignItems: 'center',
  },
  referralButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
  },
});