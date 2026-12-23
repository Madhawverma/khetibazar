import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Platform,
  Alert,
} from 'react-native';
import BottomTabBar from '../components/BottomTabBar';
import { ALL_UNITS } from '../data/homeData';

const POST_TYPES = [
  { id: 'sale', label: '🏷️ बिक्री (Sell)' },
  { id: 'rent', label: '🚜 किराया (Rent)' },
  { id: 'buy', label: '🛒 खरीदना (Buy)' },
];

const CATEGORIES = [
  { title: 'कृषि मशीनरी व उपकरण', subs: ['ट्रैक्टर', 'कंबाइन हार्वेस्टर', 'रोटावेटर', 'सीड ड्रिल', 'थ्रेशर', 'पावर टिलर', 'स्प्रेयर पंप', 'ट्रैक्टर ट्रॉली'] },
  { title: 'अनाज व दालें', subs: ['गेहूं', 'चावल / धान', 'मक्का', 'चना', 'सोयाबीन', 'सरसों'] },
  { title: 'सब्ज़ियां व फल', subs: ['टमाटर', 'प्याज़', 'आलू', 'हरी मिर्च', 'आम', 'केला'] },
  { title: 'बीज व उर्वरक', subs: ['गेहूं बीज', 'धान बीज', 'जैविक खाद', 'यूरिया / डीएपी', 'वर्मीकम्पोस्ट'] },
  { title: 'डेयरी व पशुधन', subs: ['गाय', 'भैंस', 'बकरी', 'ताज़ा दूध', 'देसी घी'] },
];

const UNITS = ALL_UNITS;

export default function PostScreen({ user, onSelectTab, onPostCreated }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    listingType: 'rent',
    category: 'कृषि मशीनरी व उपकरण',
    subcategory: 'ट्रैक्टर',
    title: '',
    price: '',
    unit: '/ घंटा',
    description: '',
    location: 'इंदौर, मध्य प्रदेश',
    seller: user?.name || 'Madhaw Verma',
    phone: user?.phone || '8770152422',
  });

  const currentCat = CATEGORIES.find((c) => c.title === form.category) || CATEGORIES[0];

  const handlePublish = () => {
    if (!form.title.trim() || !form.price.trim()) {
      Alert.alert('अधूरी जानकारी', 'कृपया शीर्षक और दाम भरें।');
      setStep(2);
      return;
    }
    const newPost = {
      id: String(Date.now()),
      author: form.seller || 'Kisan',
      location: form.location || 'Indore, MP',
      time: 'अभी-अभी',
      role:
        form.listingType === 'rent'
          ? 'किराए के लिए / For Rent'
          : form.listingType === 'buy'
          ? 'खरीदना है / Wanted'
          : 'बिक्री के लिए / For Sale',
      text: `${form.title} — ₹${form.price} ${form.unit}${form.description ? `\n${form.description}` : ''}`,
      image: 'https://images.unsplash.com/photo-1605000797499-95a51c5269ae?auto=format&fit=crop&w=800&q=80',
      likes: 0,
      comments: 0,
      trending: true,
    };
    Alert.alert('सफल!', 'आपकी पोस्ट खेती बाज़ार पर लाइव हो गई है।');
    onPostCreated?.(newPost);
  };

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>+ नई पोस्ट बनाएं</Text>
        <Text style={styles.stepBadge}>Step {step}/4</Text>
      </View>

      {/* Step Pills */}
      <View style={styles.stepBar}>
        {[1, 2, 3, 4].map((n) => (
          <TouchableOpacity
            key={n}
            style={[styles.stepPill, step === n && styles.stepPillActive, step > n && styles.stepPillDone]}
            onPress={() => setStep(n)}
          >
            <Text style={[styles.stepPillText, (step === n || step > n) && styles.stepPillTextActive]}>
              {n}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Step 1: Type & Category */}
        {step === 1 && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>1. प्रकार और श्रेणी चुनें</Text>
            <View style={styles.typeRow}>
              {POST_TYPES.map((t) => (
                <TouchableOpacity
                  key={t.id}
                  style={[styles.typeBtn, form.listingType === t.id && styles.typeBtnActive]}
                  onPress={() => setForm((f) => ({ ...f, listingType: t.id }))}
                >
                  <Text style={[styles.typeBtnText, form.listingType === t.id && styles.typeBtnTextActive]}>
                    {t.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.label}>श्रेणी</Text>
            <View style={styles.chipWrap}>
              {CATEGORIES.map((c) => (
                <TouchableOpacity
                  key={c.title}
                  style={[styles.chip, form.category === c.title && styles.chipActive]}
                  onPress={() => setForm((f) => ({ ...f, category: c.title, subcategory: c.subs[0] }))}
                >
                  <Text style={[styles.chipText, form.category === c.title && styles.chipTextActive]}>
                    {c.title}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.label}>उप-श्रेणी</Text>
            <View style={styles.chipWrap}>
              {currentCat.subs.map((sub) => (
                <TouchableOpacity
                  key={sub}
                  style={[styles.chip, form.subcategory === sub && styles.chipActive]}
                  onPress={() => setForm((f) => ({ ...f, subcategory: sub }))}
                >
                  <Text style={[styles.chipText, form.subcategory === sub && styles.chipTextActive]}>
                    {sub}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {/* Step 2: Details */}
        {step === 2 && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>2. उत्पाद / मशीनरी की जानकारी</Text>
            <Text style={styles.label}>शीर्षक (Title)</Text>
            <TextInput
              style={styles.input}
              value={form.title}
              onChangeText={(v) => setForm((f) => ({ ...f, title: v }))}
              placeholder="जैसे: महिंद्रा 575 DI ट्रैक्टर (45 HP)"
              placeholderTextColor="#7b8a7d"
            />

            <Text style={styles.label}>दाम (₹ में)</Text>
            <TextInput
              style={styles.input}
              value={form.price}
              onChangeText={(v) => setForm((f) => ({ ...f, price: v.replace(/[^0-9]/g, '') }))}
              keyboardType="number-pad"
              placeholder="जैसे: 800"
              placeholderTextColor="#7b8a7d"
            />

            <Text style={styles.label}>इकाई (Unit)</Text>
            <View style={styles.chipWrap}>
              {UNITS.map((u) => (
                <TouchableOpacity
                  key={u}
                  style={[styles.chip, form.unit === u && styles.chipActive]}
                  onPress={() => setForm((f) => ({ ...f, unit: u }))}
                >
                  <Text style={[styles.chipText, form.unit === u && styles.chipTextActive]}>{u}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.label}>विवरण (Description)</Text>
            <TextInput
              style={[styles.input, { height: 92, textAlignVertical: 'top' }]}
              value={form.description}
              onChangeText={(v) => setForm((f) => ({ ...f, description: v }))}
              multiline
              placeholder="मशीन की स्थिति, मॉडल या उपज की गुणवत्ता लिखें..."
              placeholderTextColor="#7b8a7d"
            />
          </View>
        )}

        {/* Step 3: Photos */}
        {step === 3 && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>3. फ़ोटो जोड़ें</Text>
            <TouchableOpacity
              style={styles.uploadBox}
              onPress={() => Alert.alert('फ़ोटो', 'डेमो मोड में डिफ़ॉल्ट कृषि मशीनरी फ़ोटो जोड़ी जाएगी।')}
            >
              <Text style={styles.uploadIcon}>📷</Text>
              <Text style={styles.uploadTitle}>फ़ोटो चुनने के लिए टैप करें</Text>
              <Text style={styles.uploadSub}>साफ़ फ़ोटो लगाने से ज़्यादा कॉल आते हैं</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Step 4: Location & Contact */}
        {step === 4 && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>4. स्थान और संपर्क</Text>
            <Text style={styles.label}>शहर / जिला, राज्य</Text>
            <TextInput
              style={styles.input}
              value={form.location}
              onChangeText={(v) => setForm((f) => ({ ...f, location: v }))}
              placeholder="जैसे: इंदौर, मध्य प्रदेश"
              placeholderTextColor="#7b8a7d"
            />

            <Text style={styles.label}>आपका नाम</Text>
            <TextInput
              style={styles.input}
              value={form.seller}
              onChangeText={(v) => setForm((f) => ({ ...f, seller: v }))}
              placeholder="आपका पूरा नाम"
              placeholderTextColor="#7b8a7d"
            />

            <Text style={styles.label}>मोबाइल नंबर</Text>
            <TextInput
              style={styles.input}
              value={form.phone}
              onChangeText={(v) => setForm((f) => ({ ...f, phone: v.replace(/\D/g, '') }))}
              keyboardType="number-pad"
              maxLength={10}
              placeholder="9876543210"
              placeholderTextColor="#7b8a7d"
            />
          </View>
        )}

        {/* Live Preview Card */}
        <View style={styles.previewCard}>
          <Text style={styles.previewBadge}>👁 लाइव प्रीव्यू</Text>
          <Text style={styles.previewTitle}>{form.title || `${form.subcategory} — ${form.category}`}</Text>
          <Text style={styles.previewPrice}>
            ₹{form.price || '—'} <Text style={styles.previewUnit}>{form.unit}</Text>
          </Text>
          <Text style={styles.previewMeta}>
            📍 {form.location} • {form.listingType === 'rent' ? 'किराए के लिए' : form.listingType === 'buy' ? 'खरीदना है' : 'बिक्री के लिए'}
          </Text>
        </View>

        {/* Nav Buttons */}
        <View style={styles.navRow}>
          {step > 1 && (
            <TouchableOpacity style={styles.prevBtn} onPress={() => setStep((s) => s - 1)}>
              <Text style={styles.prevBtnText}>← पीछे</Text>
            </TouchableOpacity>
          )}
          {step < 4 ? (
            <TouchableOpacity style={styles.nextBtn} onPress={() => setStep((s) => s + 1)}>
              <Text style={styles.nextBtnText}>आगे बढ़ें →</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity style={styles.nextBtn} onPress={handlePublish}>
              <Text style={styles.nextBtnText}>पोस्ट लाइव करें ✓</Text>
            </TouchableOpacity>
          )}
        </View>
      </ScrollView>

      <BottomTabBar active="post" onSelect={onSelectTab} />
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
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#e0ebe0',
  },
  headerTitle: { fontSize: 18, fontWeight: '800', color: '#115429' },
  stepBadge: {
    fontSize: 12.5,
    fontWeight: '800',
    color: '#1b7a3d',
    backgroundColor: '#eaf5e9',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  stepBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 28,
    paddingVertical: 12,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e6efe6',
  },
  stepPill: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#e8eee8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepPillActive: { backgroundColor: '#1b7a3d' },
  stepPillDone: { backgroundColor: '#67b87e' },
  stepPillText: { fontWeight: '800', color: '#455747' },
  stepPillTextActive: { color: '#ffffff' },
  content: { padding: 16, paddingBottom: 28 },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#dfeade',
    marginBottom: 14,
  },
  cardTitle: { fontSize: 16.5, fontWeight: '800', color: '#132016', marginBottom: 12 },
  label: { fontSize: 13, fontWeight: '700', color: '#3b4e3e', marginTop: 10, marginBottom: 6 },
  typeRow: { flexDirection: 'row', gap: 8, marginBottom: 6 },
  typeBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#d0ded1',
    alignItems: 'center',
    backgroundColor: '#f8fbf8',
  },
  typeBtnActive: { backgroundColor: '#eaf5e9', borderColor: '#1b7a3d', borderWidth: 1.5 },
  typeBtnText: { fontSize: 12, fontWeight: '700', color: '#334536' },
  typeBtnTextActive: { color: '#115429', fontWeight: '800' },
  chipWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#d0ded1',
    backgroundColor: '#ffffff',
  },
  chipActive: { backgroundColor: '#1b7a3d', borderColor: '#1b7a3d' },
  chipText: { fontSize: 12.5, fontWeight: '600', color: '#2b3d2e' },
  chipTextActive: { color: '#ffffff', fontWeight: '700' },
  input: {
    borderWidth: 1,
    borderColor: '#cdd9ce',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14.5,
    color: '#132016',
    backgroundColor: '#fafcfa',
  },
  uploadBox: {
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: '#86c196',
    borderRadius: 16,
    paddingVertical: 32,
    alignItems: 'center',
    backgroundColor: '#f4faf5',
  },
  uploadIcon: { fontSize: 36, marginBottom: 8 },
  uploadTitle: { fontSize: 15, fontWeight: '800', color: '#115429' },
  uploadSub: { fontSize: 12.5, color: '#56705a', marginTop: 4 },
  previewCard: {
    backgroundColor: '#eaf5e9',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#c3e0c2',
    marginBottom: 14,
  },
  previewBadge: { fontSize: 11.5, fontWeight: '800', color: '#115429', marginBottom: 4 },
  previewTitle: { fontSize: 16, fontWeight: '800', color: '#132016' },
  previewPrice: { fontSize: 18, fontWeight: '900', color: '#1b7a3d', marginTop: 2 },
  previewUnit: { fontSize: 12.5, fontWeight: '600', color: '#455747' },
  previewMeta: { fontSize: 12.5, color: '#3b4e3e', marginTop: 4 },
  navRow: { flexDirection: 'row', gap: 10 },
  prevBtn: {
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cdd9ce',
  },
  prevBtnText: { fontSize: 14.5, fontWeight: '700', color: '#2b3d2e' },
  nextBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: '#1b7a3d',
    alignItems: 'center',
  },
  nextBtnText: { fontSize: 15, fontWeight: '800', color: '#ffffff' },
});
