import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useUser } from '../contexts/UserContext';
import BottomNav from '../components/BottomNav';

export default function HomeScreen({ onNavigate }) {
  const { userProfile } = useUser();

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#10b981', '#3b82f6']}
        style={styles.header}
      >
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.greeting}>
              Hi, {userProfile?.displayName?.split(' ')[0] || 'User'}! 👋
            </Text>
            <Text style={styles.subGreeting}>Ready for today's journey?</Text>
          </View>
          <TouchableOpacity
            style={styles.profileButton}
            onPress={() => onNavigate('profile')}
          >
            <Text style={styles.profileIcon}>👤</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.progressCard}>
          <Text style={styles.progressLabel}>Your Progress</Text>
          <View style={styles.progressContent}>
            <View>
              <Text style={styles.progressValue}>
                {userProfile?.progress?.currentWeight || 0} kg
              </Text>
              <Text style={styles.progressTarget}>
                Target: {userProfile?.progress?.targetWeight || 0} kg
              </Text>
            </View>
            <View style={styles.progressIcon}>
              <Text style={{ fontSize: 32 }}>📈</Text>
            </View>
          </View>
        </View>
      </LinearGradient>

      <ScrollView style={styles.content}>
        <TouchableOpacity
          style={styles.voiceButton}
          onPress={() => onNavigate('voice')}
        >
          <View style={styles.voiceContent}>
            <View style={styles.voiceIconContainer}>
              <Text style={styles.voiceIcon}>🎤</Text>
            </View>
            <View style={styles.voiceText}>
              <Text style={styles.voiceTitle}>Talk to NURY</Text>
              <Text style={styles.voiceSubtitle}>Your AI health coach</Text>
            </View>
          </View>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>

        <View style={styles.grid}>
          <TouchableOpacity
            style={styles.card}
            onPress={() => onNavigate('meals')}
          >
            <View style={[styles.cardIcon, { backgroundColor: '#fed7aa' }]}>
              <Text style={{ fontSize: 28 }}>🍎</Text>
            </View>
            <Text style={styles.cardTitle}>Meal Plans</Text>
            <Text style={styles.cardSubtitle}>Personalized recipes</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.card}
            onPress={() => onNavigate('workouts')}
          >
            <View style={[styles.cardIcon, { backgroundColor: '#bfdbfe' }]}>
              <Text style={{ fontSize: 28 }}>💪</Text>
            </View>
            <Text style={styles.cardTitle}>Workouts</Text>
            <Text style={styles.cardSubtitle}>Custom routines</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.card}
            onPress={() => onNavigate('community')}
          >
            <View style={[styles.cardIcon, { backgroundColor: '#ddd6fe' }]}>
              <Text style={{ fontSize: 28 }}>👥</Text>
            </View>
            <Text style={styles.cardTitle}>Community</Text>
            <Text style={styles.cardSubtitle}>Events & challenges</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.card}
            onPress={() => onNavigate('goals')}
          >
            <View style={[styles.cardIcon, { backgroundColor: '#bbf7d0' }]}>
              <Text style={{ fontSize: 28 }}>🎯</Text>
            </View>
            <Text style={styles.cardTitle}>Goals</Text>
            <Text style={styles.cardSubtitle}>Track progress</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <BottomNav current="home" onNavigate={onNavigate} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  header: {
    padding: 24,
    paddingTop: 60,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 24,
  },
  greeting: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  subGreeting: {
    fontSize: 16,
    color: '#d1fae5',
    marginTop: 4,
  },
  profileButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileIcon: {
    fontSize: 24,
  },
  progressCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 16,
    padding: 16,
  },
  progressLabel: {
    fontSize: 14,
    color: '#fff',
    marginBottom: 8,
  },
  progressContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  progressTarget: {
    fontSize: 14,
    color: '#d1fae5',
    marginTop: 4,
  },
  progressIcon: {
    backgroundColor: '#fff',
    borderRadius: 50,
    width: 56,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  voiceButton: {
    backgroundColor: '#10b981',
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  voiceContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  voiceIconContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  voiceIcon: {
    fontSize: 28,
  },
  voiceText: {
    flex: 1,
  },
  voiceTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  voiceSubtitle: {
    fontSize: 14,
    color: '#d1fae5',
    marginTop: 2,
  },
  arrow: {
    fontSize: 32,
    color: '#fff',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    width: '47%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  cardIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: 12,
    color: '#6b7280',
  },
});