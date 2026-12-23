import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Platform,
  Alert,
} from 'react-native';

import BottomTabBar from '../components/BottomTabBar';

export default function ProfileScreen({ user, onBack, onLogout, onSelectTab }) {
  const [selectedLang, setSelectedLang] = useState('हिंदी');
  const phone = user?.phone ? `+91 ${user.phone}` : '+91 87701 52422';

  const sections = [
    {
      title: 'आपकी गतिविधि',
      items: [
        { icon: '📋', label: 'मेरी पोस्ट' },
        { icon: '♡', label: 'सेव की हुई पोस्ट' },
        { icon: '✨', label: 'मेरे विज्ञापन' },
        { icon: '👛', label: 'वॉलेट', badge: '50 पॉइंट' },
        { icon: '🔔', label: 'सूचनाएं' },
      ],
    },
    {
      title: 'सेटिंग',
      items: [
        { icon: '👤', label: 'प्रोफ़ाइल', active: true },
        { icon: '🌐', label: 'भाषा', badge: selectedLang, onPress: () => setSelectedLang((l) => (l === 'हिंदी' ? 'English' : 'हिंदी')) },
        { icon: '⊘', label: 'ब्लॉक किए गए लोग' },
        { icon: '🔒', label: 'गोपनीयता और विज्ञापन' },
      ],
    },
    {
      title: 'मदद',
      items: [
        { icon: '❓', label: 'मदद' },
        { icon: '🛡️', label: 'सहमति वापस लें' },
        { icon: '🗑️', label: 'खाता हटाएँ', danger: true },
      ],
    },
  ];

  const handleItemPress = (item) => {
    if (item.onPress) {
      item.onPress();
      return;
    }
    Alert.alert(item.label, `${item.label} जल्द ही उपलब्ध होगा।`);
  };

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backBtn}>
          <Text style={styles.backText}>← होम</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>मेरी प्रोफ़ाइल</Text>
        <View style={{ width: 64 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* User Card */}
        <View style={styles.userCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>MV</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.userName}>Madhaw Verma</Text>
            <Text style={styles.userPhone}>{phone}</Text>
            <Text style={styles.verified}>✓ सत्यापित किसान</Text>
          </View>
        </View>

        {/* Sections */}
        {sections.map((section) => (
          <View key={section.title} style={styles.card}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            {section.items.map((item, idx) => (
              <TouchableOpacity
                key={item.label}
                style={[
                  styles.row,
                  item.active && styles.rowActive,
                  idx < section.items.length - 1 && styles.rowBorder,
                ]}
                onPress={() => handleItemPress(item)}
              >
                <View style={styles.rowLeft}>
                  <Text style={styles.rowIcon}>{item.icon}</Text>
                  <Text
                    style={[
                      styles.rowLabel,
                      item.active && styles.rowLabelActive,
                      item.danger && styles.rowLabelDanger,
                    ]}
                  >
                    {item.label}
                  </Text>
                </View>
                {item.badge ? (
                  <Text style={styles.badge}>{item.badge}</Text>
                ) : (
                  <Text style={styles.chevron}>›</Text>
                )}
              </TouchableOpacity>
            ))}
          </View>
        ))}

        {/* Logout */}
        <TouchableOpacity style={styles.logoutBtn} onPress={onLogout}>
          <Text style={styles.logoutText}>↪  लॉग आउट</Text>
        </TouchableOpacity>
      </ScrollView>

      <BottomTabBar active="profile" onSelect={(tab) => (onSelectTab ? onSelectTab(tab) : onBack?.())} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#f3f7f3',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight || 28 : 44,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#ffffff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e0ebe0',
  },
  backBtn: {
    backgroundColor: '#eaf5e9',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  backText: { color: '#087d28', fontWeight: '800', fontSize: 13 },
  headerTitle: { fontSize: 16, fontWeight: '800', color: '#141d15' },
  content: { padding: 16, paddingBottom: 32 },
  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: '#1b7a3d',
    borderRadius: 18,
    padding: 16,
    marginBottom: 14,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(255,255,255,0.22)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontSize: 20, fontWeight: '900', color: '#ffffff' },
  userName: { fontSize: 17, fontWeight: '800', color: '#ffffff' },
  userPhone: { fontSize: 13, color: '#dcfce7', marginTop: 1 },
  verified: { fontSize: 12, fontWeight: '700', color: '#bbf7d0', marginTop: 2 },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#dfeade',
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#4e6b52',
    paddingHorizontal: 8,
    paddingBottom: 6,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 12,
  },
  rowActive: {
    backgroundColor: '#eaf5e9',
    borderLeftWidth: 3.5,
    borderLeftColor: '#1b7a3d',
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#edf3ed',
  },
  rowLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  rowIcon: { fontSize: 17, width: 22, textAlign: 'center' },
  rowLabel: { fontSize: 14.5, fontWeight: '600', color: '#243025' },
  rowLabelActive: { color: '#115429', fontWeight: '800' },
  rowLabelDanger: { color: '#c92a2a' },
  badge: { fontSize: 12.5, fontWeight: '800', color: '#1b241c' },
  chevron: { fontSize: 18, color: '#8f8479' },
  logoutBtn: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#ffc9c9',
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 4,
  },
  logoutText: { color: '#c92a2a', fontWeight: '800', fontSize: 15 },
});

