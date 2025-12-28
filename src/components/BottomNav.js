import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function BottomNav({ current, onNavigate }) {
  const navItems = [
    { id: 'home', icon: '🏠', label: 'Home' },
    { id: 'community', icon: '👥', label: 'Community' },
    { id: 'goals', icon: '🎯', label: 'Goals' },
    { id: 'profile', icon: '👤', label: 'Profile' },
  ];

  return (
    <View style={styles.container}>
      {navItems.map((item) => (
        <TouchableOpacity
          key={item.id}
          style={styles.navItem}
          onPress={() => onNavigate(item.id)}
        >
          <Text
            style={[
              styles.icon,
              current === item.id && styles.activeIcon,
            ]}
          >
            {item.icon}
          </Text>
          <Text
            style={[
              styles.label,
              current === item.id && styles.activeLabel,
            ]}
          >
            {item.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    paddingVertical: 8,
    paddingBottom: 20,
    justifyContent: 'space-around',
  },
  navItem: {
    alignItems: 'center',
    padding: 8,
  },
  icon: {
    fontSize: 24,
    marginBottom: 4,
    opacity: 0.5,
  },
  activeIcon: {
    opacity: 1,
  },
  label: {
    fontSize: 12,
    color: '#6b7280',
  },
  activeLabel: {
    color: '#10b981',
    fontWeight: '600',
  },
});