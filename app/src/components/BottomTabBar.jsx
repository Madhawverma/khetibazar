import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function BottomTabBar({ active = 'home', onSelect }) {
  const tabs = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'categories', label: 'Categories', icon: '⊞' },
    { id: 'post', label: 'Post', icon: '+', isCenter: true },
    { id: 'trending', label: 'Trending', icon: '↗' },
    { id: 'profile', label: 'Profile', icon: '👤' },
  ];

  return (
    <View style={styles.container}>
      {tabs.map((tab) => {
        const isActive = active === tab.id;
        if (tab.isCenter) {
          return (
            <TouchableOpacity key={tab.id} style={styles.centerWrap} onPress={() => onSelect?.(tab.id)}>
              <View style={styles.centerBtn}>
                <Text style={styles.centerPlus}>+</Text>
              </View>
              <Text style={styles.label}>{tab.label}</Text>
            </TouchableOpacity>
          );
        }
        return (
          <TouchableOpacity key={tab.id} style={styles.tab} onPress={() => onSelect?.(tab.id)}>
            <Text style={[styles.icon, isActive && styles.activeText]}>{tab.icon}</Text>
            <Text style={[styles.label, isActive && styles.activeText]}>{tab.label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-around',
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e5ece5',
    paddingVertical: 8,
    paddingHorizontal: 6,
  },
  tab: { alignItems: 'center', justifyContent: 'center', flex: 1 },
  icon: { fontSize: 19, color: '#6b7b6d', marginBottom: 2 },
  label: { fontSize: 11, fontWeight: '600', color: '#5f6f61' },
  activeText: { color: '#0f7a38', fontWeight: '800' },
  centerWrap: { alignItems: 'center', flex: 1, marginTop: -26 },
  centerBtn: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#1b7a3d',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 8,
    shadowColor: '#1b7a3d',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    marginBottom: 3,
    borderWidth: 4,
    borderColor: '#f3f7f3',
  },
  centerPlus: { color: '#ffffff', fontSize: 30, fontWeight: '700', lineHeight: 32 },
});

