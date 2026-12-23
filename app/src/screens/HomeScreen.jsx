import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
  StatusBar,
  Platform,
  Dimensions,
  BackHandler,
} from 'react-native';
import { CATEGORIES, FEED_POSTS } from '../data/homeData';
import BottomTabBar from '../components/BottomTabBar';
import ProfileScreen from './ProfileScreen';
import PostScreen from './PostScreen';
import CategoriesScreen from './CategoriesScreen';

const BANNER_WIDTH = Dimensions.get('window').width - 32;

const HERO_BANNERS = [
  {
    id: 'b1',
    title: 'भारत का भरोसेमंद\nकृषि बाज़ार',
    sub: 'खरीदें • बेचें • किराए पर लें • आगे बढ़ें',
    btn: 'अभी देखें',
    bg: '#1b7a3d',
    img: require('../assets/hero-farmer.jpg'),
  },
  {
    id: 'b2',
    title: 'किसानों को सशक्त\nबनाना, मज़बूत भारत',
    sub: 'ट्रैक्टर, हार्वेस्टर व रोटावेटर सबसे सही दरों पर',
    btn: 'अभी किराए पर लें',
    bg: '#155e32',
    img: require('../assets/empowering-farmers.jpg'),
  },
  {
    id: 'b3',
    title: '60 सेकंड में बेचें\nया किराए पर दें',
    sub: 'बिना किसी बिचौलिए के सीधे खरीदारों तक पहुंचें',
    btn: 'मुफ़्त पोस्ट करें',
    bg: '#124a28',
    img: require('../assets/grains.jpg'),
  },
];

export default function HomeScreen({ user, onLogout }) {
  const [search, setSearch] = useState('');
  const [feedTab, setFeedTab] = useState('latest');
  const [activeTab, setActiveTab] = useState('home');
  const [bannerIdx, setBannerIdx] = useState(0);
  const [liked, setLiked] = useState({});
  const [feedPosts, setFeedPosts] = useState(FEED_POSTS);

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (activeTab !== 'home') {
        setActiveTab('home');
        return true;
      }
      return false;
    });
    return () => sub.remove();
  }, [activeTab]);

  const posts = (feedTab === 'trending' ? feedPosts.filter((p) => p.trending) : feedPosts).filter(
    (p) => !search.trim() || `${p.author} ${p.text} ${p.location}`.toLowerCase().includes(search.toLowerCase())
  );

  if (activeTab === 'post') {
    return (
      <PostScreen
        user={user}
        onSelectTab={(tab) => setActiveTab(tab)}
        onPostCreated={(newPost) => {
          setFeedPosts((prev) => [newPost, ...prev]);
          setFeedTab('latest');
          setActiveTab('home');
        }}
      />
    );
  }

  if (activeTab === 'categories') {
    return (
      <CategoriesScreen
        onSelectTab={(tab) => setActiveTab(tab)}
        onSelectCategory={() => setActiveTab('home')}
      />
    );
  }

  if (activeTab === 'profile') {
    return (
      <ProfileScreen
        user={user}
        onBack={() => setActiveTab('home')}
        onSelectTab={(tab) => setActiveTab(tab)}
        onLogout={onLogout}
      />
    );
  }

  return (
    <View style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />

      {/* Top Header */}
      <View style={styles.header}>
        <View style={styles.brandRow}>
          <Text style={styles.logoIcon}>🌱</Text>
          <Text style={styles.brandText}>KhetiBazar</Text>
        </View>
        <View style={styles.headerRight}>
          <Text style={styles.location}>📍 Indore, MP</Text>
          <TouchableOpacity style={styles.bellBtn}>
            <Text style={styles.bellIcon}>🔔</Text>
            <View style={styles.badgeDot} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Search Bar */}
        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search seeds, mandi bhav, tractors, posts..."
            placeholderTextColor="#7a887c"
            style={styles.searchInput}
          />
        </View>

        {/* 3-Banner Hero Carousel */}
        <ScrollView
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          snapToInterval={BANNER_WIDTH}
          decelerationRate="fast"
          onMomentumScrollEnd={(e) => {
            const i = Math.round(e.nativeEvent.contentOffset.x / BANNER_WIDTH);
            setBannerIdx(i);
          }}
        >
          {HERO_BANNERS.map((b) => (
            <View key={b.id} style={[styles.banner, { width: BANNER_WIDTH, backgroundColor: b.bg }]}>
              <Image source={b.img} style={styles.bannerFullImg} resizeMode="cover" />
              <View style={styles.bannerOverlay} />
              <View style={styles.bannerLeft}>
                <Text style={styles.bannerTitle}>{b.title}</Text>
                <Text style={styles.bannerSub}>{b.sub}</Text>
                <TouchableOpacity
                  style={styles.bannerBtn}
                  onPress={() => {
                    if (b.id === 'b3') setActiveTab('post');
                  }}
                >
                  <Text style={styles.bannerBtnText}>{b.btn}</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </ScrollView>

        {/* Carousel Dots */}
        <View style={styles.dotsRow}>
          {HERO_BANNERS.map((b, i) => (
            <View key={b.id} style={[styles.dot, bannerIdx === i && styles.dotActive]} />
          ))}
        </View>

        {/* Categories */}
        <View style={styles.sectionHead}>
          <Text style={styles.sectionTitle}>Categories / श्रेणियाँ</Text>
          <TouchableOpacity style={styles.seeAllBtn} onPress={() => setActiveTab('categories')}>
            <Text style={styles.seeAllText}>See All</Text>
          </TouchableOpacity>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.catScroll}>
          {CATEGORIES.map((cat) => (
            <TouchableOpacity
              key={cat.id}
              style={[styles.catCard, { backgroundColor: cat.bg }]}
              onPress={() => setActiveTab('categories')}
            >
              <Text style={styles.catIcon}>{cat.icon}</Text>
              <Text style={[styles.catTitle, { color: cat.color }]}>{cat.title}</Text>
              <Text style={styles.catHi}>{cat.hi}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Feed Toggle */}
        <View style={styles.toggleWrap}>
          <TouchableOpacity
            style={[styles.toggleBtn, feedTab === 'latest' && styles.toggleActive]}
            onPress={() => setFeedTab('latest')}
          >
            <Text style={[styles.toggleText, feedTab === 'latest' && styles.toggleTextActive]}>Latest Feed</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.toggleBtn, feedTab === 'trending' && styles.toggleActive]}
            onPress={() => setFeedTab('trending')}
          >
            <Text style={[styles.toggleText, feedTab === 'trending' && styles.toggleTextActive]}>🔥 Trending / ट्रेंडिंग</Text>
          </TouchableOpacity>
        </View>

        {/* Feed Posts */}
        {posts.map((post) => {
          const isLiked = !!liked[post.id];
          if (activeTab === 'categories') {
    return (
      <CategoriesScreen
        onSelectTab={(tab) => setActiveTab(tab)}
        onSelectCategory={() => setActiveTab('home')}
      />
    );
  }

  if (activeTab === 'profile') {
    return (
      <ProfileScreen
        user={user}
        onBack={() => setActiveTab('home')}
        onSelectTab={(tab) => setActiveTab(tab)}
        onLogout={onLogout}
      />
    );
  }

  return (
            <View key={post.id} style={styles.postCard}>
              <View style={styles.postHead}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>{post.author[0]}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.authorLine}>
                    <Text style={styles.authorName}>{post.author}</Text> • {post.location} ({post.time})
                  </Text>
                  <Text style={styles.roleText}>{post.role}</Text>
                </View>
                <Text style={styles.moreDots}>•••</Text>
              </View>

              {post.compact ? (
                <View style={styles.compactRow}>
                  <Image source={{ uri: post.image }} style={styles.compactImg} />
                  <Text style={styles.compactText}>{post.text}</Text>
                </View>
              ) : (
                <>
                  <Text style={styles.postText}>{post.text}</Text>
                  <Image source={{ uri: post.image }} style={styles.postImg} />
                </>
              )}

              <View style={styles.postActions}>
                <TouchableOpacity onPress={() => setLiked((l) => ({ ...l, [post.id]: !l[post.id] }))}>
                  <Text style={[styles.actionText, isLiked && { color: '#dc2626' }]}>
                    {isLiked ? '❤️' : '♡'} {post.likes + (isLiked ? 1 : 0)} Likes
                  </Text>
                </TouchableOpacity>
                <Text style={styles.actionText}>💬 {post.comments} Comments</Text>
                <Text style={styles.actionText}>↗ Share</Text>
              </View>
            </View>
          );
        })}
      </ScrollView>

      <BottomTabBar active={activeTab} onSelect={setActiveTab} />
    </View>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#ffffff',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight || 28 : 44,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#ffffff',
  },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  logoIcon: { fontSize: 22 },
  brandText: { fontSize: 21, fontWeight: '800', color: '#1b5e20' },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  location: { fontSize: 13, fontWeight: '600', color: '#263829' },
  bellBtn: { position: 'relative', padding: 4 },
  bellIcon: { fontSize: 19 },
  badgeDot: {
    position: 'absolute',
    top: 3,
    right: 3,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#dc2626',
  },
  scroll: { flex: 1, backgroundColor: '#f7faf7' },
  scrollContent: { padding: 16, paddingBottom: 24 },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f1f5f1',
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 44,
    marginBottom: 16,
  },
  searchIcon: { fontSize: 15, marginRight: 8 },
  searchInput: { flex: 1, fontSize: 14, color: '#1a281c' },
  banner: {
    borderRadius: 16,
    overflow: 'hidden',
    height: 168,
    position: 'relative',
    justifyContent: 'center',
  },
  bannerFullImg: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
  },
  bannerOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(13, 56, 26, 0.56)',
  },
  bannerLeft: { padding: 16, zIndex: 2, maxWidth: '82%' },
  bannerTitle: { color: '#ffffff', fontSize: 16, fontWeight: '800', lineHeight: 21 },
  bannerSub: { color: '#dcfce7', fontSize: 11.5, marginTop: 6 },
  bannerBtn: {
    backgroundColor: '#ffffff',
    alignSelf: 'flex-start',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 8,
    marginTop: 10,
  },
  bannerBtnText: { color: '#14532d', fontWeight: '800', fontSize: 12 },
  bannerImg: { width: 115, height: 132, resizeMode: 'cover' },
  dotsRow: { flexDirection: 'row', justifyContent: 'center', gap: 6, marginVertical: 12 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#cbd5cb' },
  dotActive: { width: 18, backgroundColor: '#1b7a3d' },
  sectionHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  sectionTitle: { fontSize: 16, fontWeight: '800', color: '#152217' },
  seeAllBtn: {
    borderWidth: 1,
    borderColor: '#cde0ce',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: '#ffffff',
  },
  seeAllText: { fontSize: 12, fontWeight: '700', color: '#1b7a3d' },
  catScroll: { gap: 10, paddingRight: 8, marginBottom: 16 },
  catCard: {
    width: 96,
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 6,
    alignItems: 'center',
  },
  catIcon: { fontSize: 26, marginBottom: 4 },
  catTitle: { fontSize: 12, fontWeight: '800' },
  catHi: { fontSize: 11, color: '#455747', marginTop: 1 },
  toggleWrap: {
    flexDirection: 'row',
    backgroundColor: '#e8eee8',
    borderRadius: 999,
    padding: 3,
    marginBottom: 14,
  },
  toggleBtn: { flex: 1, paddingVertical: 8, borderRadius: 999, alignItems: 'center' },
  toggleActive: { backgroundColor: '#1b7a3d' },
  toggleText: { fontSize: 13, fontWeight: '700', color: '#3b4e3e' },
  toggleTextActive: { color: '#ffffff' },
  postCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 14,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#e6eee6',
  },
  postHead: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 10 },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#d8f3dc',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontWeight: '800', color: '#1b5e20' },
  authorLine: { fontSize: 12.5, color: '#4a5a4c' },
  authorName: { fontWeight: '800', color: '#152217' },
  roleText: { fontSize: 11.5, color: '#6b7b6d' },
  moreDots: { color: '#7a887c', fontSize: 16 },
  postText: { fontSize: 14, color: '#1b2b1d', marginBottom: 10, lineHeight: 20 },
  postImg: { width: '100%', height: 150, borderRadius: 12, marginBottom: 10 },
  compactRow: { flexDirection: 'row', gap: 12, alignItems: 'center', marginBottom: 10 },
  compactImg: { width: 100, height: 74, borderRadius: 10 },
  compactText: { flex: 1, fontSize: 13.5, color: '#1b2b1d', lineHeight: 19 },
  postActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#edf2ed',
    paddingTop: 10,
  },
  actionText: { fontSize: 12.5, fontWeight: '600', color: '#4a5a4c' },
});
