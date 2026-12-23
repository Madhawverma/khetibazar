import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
  StatusBar,
  Platform,
} from 'react-native';
import { CATEGORIES, PRODUCTS_DATA, RENTALS_DATA } from '../data/homeData';
import BottomTabBar from '../components/BottomTabBar';

const SUBCATEGORIES_BY_ID = {
  machinery: [
    { name: 'ट्रैक्टर', icon: '🚜' },
    { name: 'कंबाइन हार्वेस्टर', icon: '🌾' },
    { name: 'रोटावेटर', icon: '⚙️' },
    { name: 'सीड ड्रिल', icon: '🛠️' },
    { name: 'थ्रेशर', icon: '⚙️' },
    { name: 'पावर टिलर', icon: '🚜' },
    { name: 'स्प्रेयर पंप', icon: '💦' },
    { name: 'ट्रैक्टर ट्रॉली', icon: '🚛' },
    { name: 'खुरपी / फावड़ा', icon: '⛏️' },
  ],
  grains: [
    { name: 'गेहूं', icon: '🌾' },
    { name: 'चावल / धान', icon: '🌾' },
    { name: 'मक्का', icon: '🌽' },
    { name: 'बाजरा', icon: '🌾' },
    { name: 'ज्वार', icon: '🌾' },
  ],
  pulses: [
    { name: 'चना', icon: '🫘' },
    { name: 'मूंग दाल', icon: '🫘' },
    { name: 'उड़द दाल', icon: '🫘' },
    { name: 'मसूर दाल', icon: '🫘' },
    { name: 'तुअर दाल', icon: '🫘' },
  ],
  vegetables: [
    { name: 'टमाटर', icon: '🍅' },
    { name: 'प्याज़', icon: '🧅' },
    { name: 'आलू', icon: '🥔' },
    { name: 'हरी मिर्च', icon: '🌶️' },
    { name: 'गाजर', icon: '🥕' },
  ],
  fruits: [
    { name: 'आम', icon: '🥭' },
    { name: 'केला', icon: '🍌' },
    { name: 'सेब', icon: '🍎' },
    { name: 'संतरा', icon: '🍊' },
    { name: 'अंगूर', icon: '🍇' },
  ],
};

export default function CategoriesScreen({ onSelectTab }) {
  const [selectedCat, setSelectedCat] = useState(null);
  const [selectedSub, setSelectedSub] = useState('');

  if (selectedCat) {
    const subs = SUBCATEGORIES_BY_ID[selectedCat.id] || [
      { name: 'सभी', icon: selectedCat.icon },
      { name: 'लोकप्रिय', icon: '🔥' },
      { name: 'थोक सौदे', icon: '📦' },
    ];
    const items = selectedCat.id === 'machinery' ? RENTALS_DATA : [...PRODUCTS_DATA, ...RENTALS_DATA];

    return (
      <View style={styles.root}>
        <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />

        <View style={styles.headerRow}>
          <TouchableOpacity onPress={() => { setSelectedCat(null); setSelectedSub(''); }} style={styles.backBtn}>
            <Text style={styles.backText}>← वापस</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{selectedCat.hi}</Text>
          <View style={{ width: 60 }} />
        </View>

        <ScrollView contentContainerStyle={styles.detailScroll} showsVerticalScrollIndicator={false}>
          {/* Horizontal Subcategory Pills with Icons */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.subScroll}>
            <TouchableOpacity
              style={[styles.subPill, selectedSub === '' && styles.subPillActive]}
              onPress={() => setSelectedSub('')}
            >
              <Text style={[styles.subText, selectedSub === '' && styles.subTextActive]}>
                {selectedCat.icon} सभी
              </Text>
            </TouchableOpacity>
            {subs.map((sub) => (
              <TouchableOpacity
                key={sub.name}
                style={[styles.subPill, selectedSub === sub.name && styles.subPillActive]}
                onPress={() => setSelectedSub(sub.name)}
              >
                <Text style={[styles.subText, selectedSub === sub.name && styles.subTextActive]}>
                  {sub.icon} {sub.name}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* 2-Column Product / Machinery Grid */}
          <View style={styles.prodGrid}>
            {items.map((item) => (
              <View key={item.id} style={styles.prodCard}>
                <Image source={{ uri: item.image }} style={styles.prodImg} />
                <View style={styles.prodBody}>
                  <Text style={styles.badge}>{item.badge}</Text>
                  <Text style={styles.prodTitle} numberOfLines={2}>
                    {selectedSub ? `${selectedSub} — ${item.title}` : item.title}
                  </Text>
                  <Text style={styles.prodPrice}>{item.price}</Text>
                  <Text style={styles.prodLoc} numberOfLines={1}>📍 {item.location}</Text>
                </View>
              </View>
            ))}
          </View>
        </ScrollView>

        <BottomTabBar active="categories" onSelect={onSelectTab} />
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>सभी श्रेणियाँ / All Categories</Text>
      </View>

      <ScrollView contentContainerStyle={styles.grid} showsVerticalScrollIndicator={false}>
        {CATEGORIES.map((cat) => (
          <TouchableOpacity
            key={cat.id}
            style={[styles.card, { backgroundColor: cat.bg }]}
            onPress={() => {
              setSelectedCat(cat);
              setSelectedSub('');
            }}
          >
            <Text style={styles.icon}>{cat.icon}</Text>
            <Text style={[styles.title, { color: cat.color }]}>{cat.title}</Text>
            <Text style={styles.hi}>{cat.hi}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <BottomTabBar active="categories" onSelect={onSelectTab} />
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
    backgroundColor: '#ffffff',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#e0ebe0',
  },
  headerRow: {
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
  backText: { color: '#1b7a3d', fontWeight: '800', fontSize: 13 },
  headerTitle: { fontSize: 17, fontWeight: '800', color: '#115429' },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    padding: 16,
    paddingBottom: 28,
    gap: 12,
  },
  card: {
    width: '47%',
    borderRadius: 16,
    paddingVertical: 20,
    paddingHorizontal: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.04)',
  },
  icon: { fontSize: 34, marginBottom: 8 },
  title: { fontSize: 14.5, fontWeight: '800' },
  hi: { fontSize: 13, color: '#3b4e3e', marginTop: 2, fontWeight: '600' },
  detailScroll: { paddingBottom: 28 },
  subScroll: { paddingHorizontal: 14, paddingVertical: 12, gap: 8 },
  subPill: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cfe0ce',
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  subPillActive: { backgroundColor: '#1b7a3d', borderColor: '#1b7a3d' },
  subText: { fontSize: 13, fontWeight: '700', color: '#243527' },
  subTextActive: { color: '#ffffff' },
  prodGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    gap: 12,
  },
  prodCard: {
    width: '48%',
    backgroundColor: '#ffffff',
    borderRadius: 14,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#e0ebe0',
  },
  prodImg: { width: '100%', height: 118, resizeMode: 'cover' },
  prodBody: { padding: 10 },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#eaf5e9',
    color: '#1b7a3d',
    fontSize: 10.5,
    fontWeight: '800',
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 999,
    marginBottom: 4,
  },
  prodTitle: { fontSize: 13, fontWeight: '800', color: '#141d15', minHeight: 34 },
  prodPrice: { fontSize: 14, fontWeight: '900', color: '#1b7a3d', marginTop: 4 },
  prodLoc: { fontSize: 11, color: '#5b6c5d', marginTop: 2 },
});
