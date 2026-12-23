import { useState } from 'react';
import { LANGUAGES, PROFILE_TEXT } from '../../i18n.js';
import Footer from './Footer.jsx';
import ProfileInfo from '../../components/Profile/ProfileInfo.jsx';
import '../style/ProfilePage.css';

const DEFAULT_USER = {
  name: 'Madhaw Verma',
  initials: 'MV',
  phone: '+91 87701 52422',
  email: 'madhaw@khetibazar.in',
  location: 'सीहोर, मध्य प्रदेश',
  role: 'सत्यापित किसान',
  joined: 'जनवरी 2026',
  points: 50,
};

const getStoredList = (key) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

export default function ProfilePage({ user = DEFAULT_USER, lang = 'hi', onLangChange, onBack, onLogout, onCreatePost }) {
  const [active, setActive] = useState('profile');
  const [editing, setEditing] = useState(false);
  const [myPosts] = useState(() => getStoredList('kb_my_posts'));
  const [savedPosts] = useState(() => getStoredList('kb_saved_posts'));
  const [blockedUsers, setBlockedUsers] = useState(() => getStoredList('kb_blocked_users'));
  const [privacySettings, setPrivacySettings] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('kb_privacy_settings') || 'null') || {
        showPhone: true,
        allowWhatsapp: true,
        mandiAlerts: true,
      };
    } catch {
      return { showPhone: true, allowWhatsapp: true, mandiAlerts: true };
    }
  });
  const [tickets, setTickets] = useState(() => getStoredList('kb_support_tickets'));
  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketMsg, setTicketMsg] = useState('');
  const [activeTicketId, setActiveTicketId] = useState(null);
  const [chatReply, setChatReply] = useState('');
  const [deleteStep, setDeleteStep] = useState('reason');
  const [deleteReason, setDeleteReason] = useState('');
  const [deleteOtherReason, setDeleteOtherReason] = useState('');
  const [deletePassword, setDeletePassword] = useState('');
  const [deleteError, setDeleteError] = useState('');
  const [profile, setProfile] = useState(() => {
    try {
      const saved = localStorage.getItem('kb_profile');
      return saved ? { ...DEFAULT_USER, ...user, ...JSON.parse(saved) } : { ...DEFAULT_USER, ...user };
    } catch {
      return { ...DEFAULT_USER, ...user };
    }
  });
  const [toast, setToast] = useState('');

  const isHi = lang === 'hi';

  const notify = (msg) => {
    setToast(msg);
    window.clearTimeout(window.__kbProfToast);
    window.__kbProfToast = window.setTimeout(() => setToast(''), 2400);
  };

  const navItemStyle = (id, danger = false) => {
    const isAct = active === id;
    return {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      width: '100%',
      padding: '10px 14px',
      borderRadius: 12,
      border: 'none',
      borderLeft: isAct ? '3.5px solid #8a4319' : '3.5px solid transparent',
      background: isAct ? '#f7e5d8' : 'transparent',
      color: danger ? '#c92a2a' : isAct ? '#4a2109' : '#242924',
      fontSize: 14,
      fontWeight: isAct ? 800 : 600,
      cursor: 'pointer',
      textAlign: 'left',
      fontFamily: 'inherit',
    };
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f8f5f1', color: '#141d15', fontFamily: "'Noto Sans Devanagari', 'Inter', sans-serif" }}>
      {/* Top Bar */}
      <header
        style={{
          background: '#ffffff',
          borderBottom: '1px solid #ebe3da',
          padding: '12px 5%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          position: 'sticky',
          top: 0,
          zIndex: 20,
        }}
      >
        <button
          type="button"
          onClick={onBack}
          style={{
            background: '#eaf5e9',
            border: '1px solid #c9e3c6',
            color: '#087d28',
            fontWeight: 800,
            fontSize: 13.5,
            padding: '7px 16px',
            borderRadius: 999,
            cursor: 'pointer',
            fontFamily: 'inherit',
          }}
        >
          &larr; {isHi ? 'होम पर वापस' : 'Back to Home'}
        </button>
        <strong style={{ fontSize: 15 }}>{isHi ? 'मेरी प्रोफ़ाइल' : 'My Profile'}</strong>
        <button
          type="button"
          onClick={onCreatePost}
          style={{
            background: '#087d28',
            border: 'none',
            color: '#ffffff',
            fontWeight: 800,
            fontSize: 13,
            padding: '7px 14px',
            borderRadius: 999,
            cursor: 'pointer',
            fontFamily: 'inherit',
          }}
        >
          + {isHi ? 'पोस्ट बनाएं' : 'Create Post'}
        </button>
      </header>

      {/* Main 2-Column Layout */}
      <main
        style={{
          maxWidth: 1120,
          margin: '24px auto',
          padding: '0 20px',
          display: 'grid',
          gridTemplateColumns: 'minmax(260px, 300px) 1fr',
          gap: 24,
          alignItems: 'start',
        }}
      >
        {/* Left Sidebar (exact match to screenshot) */}
        <aside
          style={{
            background: '#ffffff',
            border: '1px solid #e7ddd1',
            borderRadius: 20,
            padding: '18px 14px',
            boxShadow: '0 6px 22px rgba(45,25,10,0.04)',
          }}
        >
          {/* User Header */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '4px 6px 16px', borderBottom: '1px solid #efe7de' }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 999,
                background: '#f7e5d8',
                color: '#2c1e16',
                fontSize: 17,
                fontWeight: 900,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              {profile.initials || 'MV'}
            </div>
            <div>
              <strong style={{ display: 'block', fontSize: 15.5, color: '#141d15' }}>{profile.name}</strong>
              <span style={{ fontSize: 12.5, color: '#5c534a' }}>{profile.phone}</span>
            </div>
          </div>

          {/* Section 1: आपकी गतिविधि */}
          <div style={{ padding: '14px 0 8px', borderBottom: '1px solid #efe7de' }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#6b6055', padding: '0 14px 8px' }}>
              {(PROFILE_TEXT[lang] || PROFILE_TEXT.en).yourActivity}
            </div>
            {[
              { id: 'posts', icon: '📋', label: (PROFILE_TEXT[lang] || PROFILE_TEXT.en).myPosts },
              { id: 'drafts', icon: '📝', label: isHi ? 'ड्राफ़्ट पोस्ट' : 'Draft Posts' },
              { id: 'saved', icon: '♡', label: (PROFILE_TEXT[lang] || PROFILE_TEXT.en).savedPosts },
              { id: 'ads', icon: '✨', label: (PROFILE_TEXT[lang] || PROFILE_TEXT.en).myAds },
              { id: 'notifications', icon: '🔔', label: (PROFILE_TEXT[lang] || PROFILE_TEXT.en).notifications },
            ].map((item) => (
              <button key={item.id} type="button" onClick={() => setActive(item.id)} style={navItemStyle(item.id)}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ width: 20, textAlign: 'center' }}>{item.icon}</span>
                  <span>{item.label}</span>
                </span>
                {item.badge && <span style={{ fontSize: 12.5, fontWeight: 800, color: '#1b241c' }}>{item.badge}</span>}
              </button>
            ))}
          </div>

          {/* Section 2: सेटिंग */}
          <div style={{ padding: '14px 0 8px', borderBottom: '1px solid #efe7de' }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#6b6055', padding: '0 14px 8px' }}>
              {(PROFILE_TEXT[lang] || PROFILE_TEXT.en).settings}
            </div>
            {[
              { id: 'profile', icon: '👤', label: (PROFILE_TEXT[lang] || PROFILE_TEXT.en).profileInfo },
              { id: 'language', icon: '文A', label: (PROFILE_TEXT[lang] || PROFILE_TEXT.en).selectLanguage },
              { id: 'blocked', icon: '⊘', label: isHi ? 'ब्लॉक किए गए लोग' : 'Blocked Users' },
              { id: 'privacy', icon: '🔒', label: isHi ? 'गोपनीयता और विज्ञापन' : 'Privacy & Ads' },
              { id: 'delete', icon: '🗑️', label: isHi ? 'खाता हटाएं' : 'Delete Account' },
            ].map((item) => (
              <button key={item.id} type="button" onClick={() => setActive(item.id)} style={navItemStyle(item.id)}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ width: 20, textAlign: 'center', fontSize: item.id === 'language' ? 12 : 15 }}>{item.icon}</span>
                  <span>{item.label}</span>
                </span>
              </button>
            ))}
          </div>

          {/* Section 3: मदद */}
          <div style={{ padding: '14px 0 8px', borderBottom: '1px solid #efe7de' }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#6b6055', padding: '0 14px 8px' }}>
              {isHi ? 'मदद' : 'Help'}
            </div>
            <button type="button" onClick={() => setActive('help')} style={navItemStyle('help')}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ width: 20, textAlign: 'center' }}>❓</span>
                <span>{isHi ? 'मदद' : 'Help'}</span>
              </span>
            </button>
            <button type="button" onClick={() => notify(isHi ? 'सहमति वापस लेने का अनुरोध दर्ज' : 'Consent withdrawal requested')} style={navItemStyle('consent')}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ width: 20, textAlign: 'center' }}>🛡️</span>
                <span>{isHi ? 'सहमति वापस लें' : 'Withdraw Consent'}</span>
              </span>
            </button>
            <button type="button" onClick={() => notify(isHi ? 'खाता हटाने के लिए support@khetibazar.in पर संपर्क करें' : 'Contact support@khetibazar.in to delete account')} style={navItemStyle('delete', true)}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ width: 20, textAlign: 'center' }}>🗑️</span>
                <span>{isHi ? 'खाता हटाएँ' : 'Delete Account'}</span>
              </span>
            </button>
          </div>

          {/* Logout */}
          <div style={{ paddingTop: 8 }}>
            <button type="button" onClick={() => onLogout?.()} style={navItemStyle('logout')}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ width: 20, textAlign: 'center' }}>↪</span>
                <span>{isHi ? 'लॉग आउट' : 'Logout'}</span>
              </span>
            </button>
          </div>
        </aside>

        {/* Right Content Area */}
        <section
          style={{
            background: '#ffffff',
            border: '1px solid #e7ddd1',
            borderRadius: 20,
            padding: 24,
            minHeight: 420,
            boxShadow: '0 6px 22px rgba(45,25,10,0.04)',
          }}
        >
          {active === 'profile' && (
            <ProfileInfo
              profile={profile}
              setProfile={setProfile}
              editing={editing}
              setEditing={setEditing}
              isHi={isHi}
              notify={notify}
            />
          )}

          {active === 'posts' && (
            <div>
              <h2 style={{ margin: '0 0 16px', fontSize: 20, fontWeight: 900 }}>{isHi ? 'मेरी पोस्ट' : 'My Posts'}</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {myPosts.length === 0 ? (
                  <p style={{ color: '#5b534b', fontSize: 14, background: '#faf8f5', padding: 18, borderRadius: 14, border: '1px solid #ebe3da' }}>
                    {isHi ? 'अभी आपने कोई पोस्ट नहीं बनाई है।' : 'You have not created any posts yet.'}
                  </p>
                ) : (
                  myPosts.map((p) => (
                    <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 16px', borderRadius: 14, border: '1px solid #ebe3da', background: '#faf8f5', gap: 12 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        {p.image && <img src={p.image} alt={p.title} style={{ width: 56, height: 56, borderRadius: 10, objectFit: 'cover' }} />}
                        <div>
                          <strong style={{ fontSize: 15 }}>{p.title}</strong>
                          <div style={{ fontSize: 13, color: '#087d28', fontWeight: 700 }}>{p.price}</div>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: 12, alignItems: 'center', fontSize: 12.5 }}>
                        <span>👁 {p.views || 0}</span>
                        <span style={{ background: '#eaf5e9', color: '#087d28', padding: '4px 10px', borderRadius: 999, fontWeight: 700 }}>{p.status || 'सक्रिय'}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {active === 'drafts' && (
            <div>
              <h2 style={{ margin: '0 0 14px', fontSize: 20, fontWeight: 900 }}>{isHi ? 'ड्राफ़्ट पोस्ट' : 'Draft Posts'}</h2>
              {(() => {
                let draft = null;
                try {
                  draft = JSON.parse(localStorage.getItem('kb_post_draft') || 'null');
                } catch {}
                if (!draft || (!draft.title && !draft.category && !draft.description)) {
                  return (
                    <p style={{ color: '#5b534b', fontSize: 14, background: '#faf8f5', padding: 18, borderRadius: 14, border: '1px solid #ebe3da' }}>
                      {isHi ? 'अभी कोई ड्राफ़्ट पोस्ट सेव नहीं है।' : 'No draft posts saved yet.'}
                    </p>
                  );
                }
                return (
                  <div style={{ padding: 16, borderRadius: 14, border: '1px solid #ebe3da', background: '#faf8f5', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                    <div>
                      <strong style={{ fontSize: 15, color: '#1b241c' }}>{draft.title || (isHi ? 'बिना नाम का ड्राफ़्ट' : 'Untitled Draft')}</strong>
                      <div style={{ fontSize: 12.5, color: '#6b6055', marginTop: 4 }}>
                        {draft.category ? `${draft.category} • ` : ''}{draft.description ? draft.description.slice(0, 60) : ''}
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button
                        type="button"
                        onClick={() => onCreatePost?.()}
                        style={{ background: '#087d28', color: '#fff', border: 'none', padding: '8px 14px', borderRadius: 10, fontWeight: 800, fontSize: 13, cursor: 'pointer', fontFamily: 'inherit' }}
                      >
                        {isHi ? 'पूरा करें →' : 'Resume →'}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          localStorage.removeItem('kb_post_draft');
                          notify(isHi ? 'ड्राफ़्ट हटाया गया' : 'Draft deleted');
                          setActive('posts');
                        }}
                        style={{ background: '#fff', color: '#b42318', border: '1px solid #fecdca', padding: '8px 14px', borderRadius: 10, fontWeight: 700, fontSize: 13, cursor: 'pointer', fontFamily: 'inherit' }}
                      >
                        {isHi ? 'हटाएं' : 'Delete'}
                      </button>
                    </div>
                  </div>
                );
              })()}
            </div>
          )}

          {active === 'saved' && (
            <div>
              <h2 style={{ margin: '0 0 16px', fontSize: 20, fontWeight: 900 }}>{isHi ? 'सेव की हुई पोस्ट' : 'Saved Posts'}</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {savedPosts.length === 0 ? (
                  <p style={{ color: '#5b534b', fontSize: 14, background: '#faf8f5', padding: 18, borderRadius: 14, border: '1px solid #ebe3da' }}>
                    {isHi ? 'अभी कोई सेव की गई पोस्ट नहीं है।' : 'No saved posts yet.'}
                  </p>
                ) : (
                  savedPosts.map((p) => (
                    <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 16px', borderRadius: 14, border: '1px solid #ebe3da', background: '#faf8f5', gap: 12 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        {p.image && <img src={p.image} alt={p.title} style={{ width: 56, height: 56, borderRadius: 10, objectFit: 'cover' }} />}
                        <div>
                          <strong style={{ fontSize: 15 }}>{p.title}</strong>
                          <div style={{ fontSize: 12.5, color: '#556457' }}>📍 {p.location}</div>
                        </div>
                      </div>
                      <strong style={{ color: '#087d28', fontSize: 14 }}>{p.price}</strong>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {active === 'language' && (
            <div>
              <h2 style={{ margin: '0 0 16px', fontSize: 20, fontWeight: 900 }}>{(PROFILE_TEXT[lang] || PROFILE_TEXT.en).selectLanguage}</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 12 }}>
                {LANGUAGES.map((l) => (
                  <button
                    key={l.code}
                    type="button"
                    onClick={() => {
                      onLangChange?.(l.code);
                      localStorage.setItem('kb_lang', l.code);
                      if (profile?.phone) {
                        fetch(`${(import.meta.env.VITE_API_URL || 'https://khetibazar.onrender.com').replace(/\/api\/?$/, '')}/api/profile`, {
                          method: 'PUT',
                          headers: { 'Content-Type': 'application/json' },
                          body: JSON.stringify({ phone: profile.phone, language: l.code }),
                        }).catch(() => {});
                      }
                      notify(`🌐 ${l.label}`);
                    }}
                    style={{
                      padding: '12px 16px',
                      borderRadius: 12,
                      border: lang === l.code ? '2px solid #087d28' : '1px solid #d9d0c6',
                      background: lang === l.code ? '#eaf5e9' : '#ffffff',
                      fontWeight: 800,
                      cursor: 'pointer',
                      fontFamily: 'inherit',
                    }}
                  >
                    🌐 {l.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {active === 'ads' && (
            <div>
              <h2 style={{ margin: '0 0 14px', fontSize: 20, fontWeight: 900 }}>{(PROFILE_TEXT[lang] || PROFILE_TEXT.en).myAds}</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
                {[
                  { title: isHi ? 'बेसिक बूस्ट (7 दिन)' : 'Basic Boost (7 Days)', price: '₹99', desc: isHi ? 'आपकी पोस्ट को 3x ज़्यादा किसान देखेंगे' : 'Get 3x more views from farmers' },
                  { title: isHi ? 'प्रीमियम टॉप लिस्टिंग (30 दिन)' : 'Premium Top Listing (30 Days)', price: '₹299', desc: isHi ? 'कैटेगरी में सबसे ऊपर दिखेगी' : 'Appear at the top of your category' },
                ].map((plan) => (
                  <div key={plan.title} style={{ padding: 18, borderRadius: 16, border: '1px solid #e7ddd1', background: '#faf8f5' }}>
                    <strong style={{ fontSize: 15.5 }}>{plan.title}</strong>
                    <div style={{ fontSize: 24, fontWeight: 900, color: '#087d28', margin: '8px 0' }}>{plan.price}</div>
                    <p style={{ margin: '0 0 12px', fontSize: 13, color: '#556457' }}>{plan.desc}</p>
                    <button
                      type="button"
                      onClick={() => notify(isHi ? 'विज्ञापन अनुरोध भेजा गया!' : 'Ad request sent!')}
                      style={{ background: '#087d28', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: 10, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }}
                    >
                      {isHi ? 'चुनें' : 'Select'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {active === 'notifications' && (
            <div>
              <h2 style={{ margin: '0 0 14px', fontSize: 20, fontWeight: 900 }}>{isHi ? 'सूचनाएं' : 'Notifications'}</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {[
                  { title: isHi ? 'आपकी पोस्ट मंजूर हुई' : 'Your post is live', desc: isHi ? 'शरबती गेहूं (ग्रेड A) अब सभी को दिख रही है।' : 'Sharbati Wheat (Grade A) is now visible to buyers.', time: isHi ? '2 घंटे पहले' : '2h ago' },
                  { title: isHi ? 'नया मंडी भाव अलर्ट' : 'New Mandi Rate Alert', desc: isHi ? 'इंदौर मंडी में गेहूं +2.4% बढ़ा है।' : 'Wheat rose +2.4% in Indore mandi today.', time: isHi ? 'आज सुबह' : 'Today' },
                ].map((n) => (
                  <div key={n.title} style={{ padding: '12px 16px', borderRadius: 12, border: '1px solid #ebe3da', background: '#faf8f5', display: 'flex', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
                    <div>
                      <strong style={{ fontSize: 14.5 }}>{n.title}</strong>
                      <div style={{ fontSize: 13, color: '#556457' }}>{n.desc}</div>
                    </div>
                    <span style={{ fontSize: 12, color: '#7a7066', fontWeight: 600 }}>{n.time}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {active === 'blocked' && (
            <div>
              <h2 style={{ margin: '0 0 14px', fontSize: 20, fontWeight: 900 }}>{isHi ? 'ब्लॉक किए गए लोग' : 'Blocked Users'}</h2>
              {blockedUsers.length === 0 ? (
                <p style={{ color: '#5b534b', fontSize: 14, background: '#faf8f5', padding: 18, borderRadius: 14, border: '1px solid #ebe3da' }}>
                  {isHi ? 'अभी आपने किसी भी उपयोगकर्ता को ब्लॉक नहीं किया है।' : 'You have not blocked any users yet.'}
                </p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {blockedUsers.map((u) => (
                    <div key={u.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px', borderRadius: 12, border: '1px solid #ebe3da', background: '#faf8f5', gap: 12, flexWrap: 'wrap' }}>
                      <div>
                        <strong style={{ fontSize: 15, color: '#1b241c' }}>{u.name}</strong>
                        <div style={{ fontSize: 12.5, color: '#6b6055', marginTop: 2 }}>
                          {u.location ? `${u.location} • ` : ''}{u.blockedAt || ''}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          const updated = blockedUsers.filter((item) => item.name !== u.name);
                          setBlockedUsers(updated);
                          localStorage.setItem('kb_blocked_users', JSON.stringify(updated));
                          notify(isHi ? `${u.name} को अनब्लॉक किया गया` : `${u.name} unblocked`);
                        }}
                        style={{
                          padding: '7px 14px',
                          borderRadius: 10,
                          border: '1px solid #d9d0c6',
                          background: '#ffffff',
                          color: '#087d28',
                          fontWeight: 800,
                          fontSize: 13,
                          cursor: 'pointer',
                          fontFamily: 'inherit',
                        }}
                      >
                        {isHi ? 'अनब्लॉक करें' : 'Unblock'}
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {active === 'privacy' && (
            <div>
              <h2 style={{ margin: '0 0 14px', fontSize: 20, fontWeight: 900 }}>{isHi ? 'गोपनीयता और विज्ञापन' : 'Privacy & Ads'}</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {[
                  { key: 'showPhone', label: isHi ? 'खरीदारों को फ़ोन नंबर दिखाएं' : 'Show phone number to buyers' },
                  { key: 'allowWhatsapp', label: isHi ? 'WhatsApp संपर्क की अनुमति दें' : 'Allow WhatsApp contact' },
                  { key: 'mandiAlerts', label: isHi ? 'मंडी भाव व ऑफ़र अलर्ट' : 'Mandi rate & offer alerts' },
                ].map((item) => (
                  <label key={item.key} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px', borderRadius: 12, border: '1px solid #ebe3da', background: '#faf8f5', fontWeight: 700, fontSize: 14, cursor: 'pointer' }}>
                    <span>{item.label}</span>
                    <input
                      type="checkbox"
                      checked={Boolean(privacySettings[item.key])}
                      onChange={(e) => {
                        const updated = { ...privacySettings, [item.key]: e.target.checked };
                        setPrivacySettings(updated);
                        localStorage.setItem('kb_privacy_settings', JSON.stringify(updated));
                        if (profile?.phone) {
                          fetch(`${(import.meta.env.VITE_API_URL || 'https://khetibazar.onrender.com').replace(/\/api\/?$/, '')}/api/profile`, {
                            method: 'PUT',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({ phone: profile.phone, privacySettings: updated }),
                          }).catch(() => {});
                        }
                        notify(isHi ? 'गोपनीयता सेटिंग सेव हो गई' : 'Privacy setting saved');
                      }}
                      style={{ width: 18, height: 18, accentColor: '#087d28' }}
                    />
                  </label>
                ))}
              </div>
            </div>
          )}

          {active === 'delete' && (
            <div>
              <h2 style={{ margin: '0 0 14px', fontSize: 20, fontWeight: 900, color: '#b42318' }}>
                {isHi ? 'खाता हटाएं' : 'Delete Account'}
              </h2>

              {deleteStep === 'reason' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <p style={{ margin: '0 0 6px', fontSize: 14, color: '#4d5d4f', fontWeight: 600 }}>
                    {isHi ? 'कृपया खाता हटाने का कारण चुनें:' : 'Please select a reason for deleting your account:'}
                  </p>
                  {[
                    isHi ? 'मुझे अब इस ऐप की ज़रूरत नहीं है' : 'I no longer need this app',
                    isHi ? 'बहुत ज़्यादा नोटिफिकेशन आ रहे हैं' : 'Too many notifications',
                    isHi ? 'गोपनीयता की चिंता' : 'Privacy concerns',
                    isHi ? 'दूसरा खाता बना लिया है' : 'Created another account',
                    isHi ? 'खरीदार/विक्रेता से सही अनुभव नहीं मिला' : 'Bad buyer/seller experience',
                    isHi ? 'ऐप में तकनीकी समस्या आ रही है' : 'Facing technical issues',
                    isHi ? 'सही दाम या डील नहीं मिल रही' : 'Not getting good deals',
                    'OTHER',
                  ].map((r) => (
                    <label
                      key={r}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        padding: '11px 14px',
                        borderRadius: 10,
                        border: deleteReason === r ? '2px solid #b42318' : '1px solid #ebe3da',
                        background: deleteReason === r ? '#fef3f2' : '#faf8f5',
                        cursor: 'pointer',
                        fontSize: 14,
                        fontWeight: 600,
                      }}
                    >
                      <input
                        type="radio"
                        name="deleteReason"
                        checked={deleteReason === r}
                        onChange={() => {
                          setDeleteReason(r);
                          setDeleteError('');
                        }}
                        style={{ accentColor: '#b42318' }}
                      />
                      <span>{r === 'OTHER' ? (isHi ? 'अन्य (Other)' : 'Other') : r}</span>
                    </label>
                  ))}

                  {deleteReason === 'OTHER' && (
                    <textarea
                      rows={3}
                      value={deleteOtherReason}
                      onChange={(e) => {
                        setDeleteOtherReason(e.target.value);
                        setDeleteError('');
                      }}
                      placeholder={isHi ? 'कृपया अपना कारण लिखें...' : 'Please enter your reason...'}
                      style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid #d9d0c6', fontSize: 14, fontFamily: 'inherit' }}
                    />
                  )}

                  {deleteError && <div style={{ color: '#b42318', fontSize: 13, fontWeight: 700 }}>{deleteError}</div>}

                  <button
                    type="button"
                    onClick={() => {
                      if (!deleteReason) {
                        setDeleteError(isHi ? 'कृपया एक कारण चुनें' : 'Please select a reason');
                        return;
                      }
                      if (deleteReason === 'OTHER' && !deleteOtherReason.trim()) {
                        setDeleteError(isHi ? 'कृपया अन्य कारण लिखें' : 'Please enter your reason');
                        return;
                      }
                      setDeleteError('');
                      setDeleteStep('password');
                    }}
                    style={{ alignSelf: 'flex-start', marginTop: 6, background: '#b42318', color: '#fff', border: 'none', padding: '10px 22px', borderRadius: 10, fontWeight: 800, fontSize: 14, cursor: 'pointer', fontFamily: 'inherit' }}
                  >
                    {isHi ? 'आगे बढ़ें →' : 'Next →'}
                  </button>
                </div>
              )}

              {deleteStep === 'password' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12, background: '#faf8f5', padding: 18, borderRadius: 14, border: '1px solid #ebe3da' }}>
                  <p style={{ margin: 0, fontSize: 14, fontWeight: 700 }}>
                    {isHi ? 'पुष्टि करने के लिए अपना पासवर्ड दर्ज करें:' : 'Enter your password to confirm:'}
                  </p>
                  <input
                    type="password"
                    value={deletePassword}
                    onChange={(e) => {
                      setDeletePassword(e.target.value);
                      setDeleteError('');
                    }}
                    placeholder={isHi ? 'पासवर्ड दर्ज करें...' : 'Enter password...'}
                    style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid #d9d0c6', fontSize: 14, fontFamily: 'inherit' }}
                  />
                  {deleteError && <div style={{ color: '#b42318', fontSize: 13, fontWeight: 700 }}>{deleteError}</div>}
                  <div style={{ display: 'flex', gap: 10 }}>
                    <button
                      type="button"
                      onClick={() => {
                        setDeleteStep('reason');
                        setDeleteError('');
                      }}
                      style={{ background: '#fff', color: '#1b241c', border: '1px solid #d9d0c6', padding: '10px 18px', borderRadius: 10, fontWeight: 700, fontSize: 14, cursor: 'pointer', fontFamily: 'inherit' }}
                    >
                      {isHi ? '← वापस' : '← Back'}
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        if (!deletePassword.trim() || deletePassword.trim().length < 4) {
                          setDeleteError(isHi ? 'कृपया सही पासवर्ड दर्ज करें (कम से कम 4 अक्षर)' : 'Please enter a valid password (min 4 chars)');
                          return;
                        }
                        const finalReason = deleteReason === 'OTHER' ? deleteOtherReason.trim() : deleteReason;
                        try {
                          await fetch(`${(import.meta.env.VITE_API_URL || 'https://khetibazar.onrender.com').replace(/\/api\/?$/, '')}/api/profile/delete-request`, {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({ phone: profile.phone, reason: finalReason, password: deletePassword }),
                          });
                        } catch {}
                        setDeleteStep('done');
                      }}
                      style={{ background: '#b42318', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: 10, fontWeight: 800, fontSize: 14, cursor: 'pointer', fontFamily: 'inherit' }}
                    >
                      {isHi ? 'खाता हटाने की पुष्टि करें' : 'Confirm Delete Account'}
                    </button>
                  </div>
                </div>
              )}

              {deleteStep === 'done' && (
                <div style={{ background: '#fef3f2', border: '1px solid #fecdca', borderRadius: 14, padding: 20 }}>
                  <strong style={{ display: 'block', fontSize: 16, color: '#b42318', marginBottom: 8 }}>
                    {isHi ? 'खाता हटाने का अनुरोध दर्ज हो गया' : 'Account Deletion Scheduled'}
                  </strong>
                  <p style={{ margin: 0, fontSize: 14, color: '#4d5d4f', lineHeight: 1.6 }}>
                    {isHi
                      ? 'आपका खाता अगले 30 दिनों में हटा दिया जाएगा। यदि आप अगले 30 दिनों के भीतर दोबारा लॉगिन करते हैं, तो आपका खाता और सभी विवरण सुरक्षित रहेंगे।'
                      : 'Your account will be deleted in the next 30 days. However, if you log in within the next 30 days, your account and all details will remain intact.'}
                  </p>
                </div>
              )}
            </div>
          )}

          {active === 'help' && (
            <div>
              <h2 style={{ margin: '0 0 14px', fontSize: 20, fontWeight: 900 }}>{isHi ? 'मदद केंद्र' : 'Help Center'}</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 18 }}>
                {[
                  { q: isHi ? 'नई पोस्ट कैसे डालें?' : 'How to create a post?', a: isHi ? 'ऊपर "+ पोस्ट बनाएं" बटन पर क्लिक करके फोटो, दाम और स्थान भरें।' : 'Click "+ Create Post" at the top and add photos, price, and location.' },
                  { q: isHi ? 'सुरक्षित सौदा कैसे करें?' : 'How to trade safely?', a: isHi ? 'पैसे देने से पहले माल या मशीनरी की अच्छी तरह जांच जरूर करें।' : 'Always inspect produce or machinery before making any payment.' },
                ].map((faq) => (
                  <div key={faq.q} style={{ padding: '14px 16px', borderRadius: 12, border: '1px solid #ebe3da', background: '#faf8f5' }}>
                    <strong style={{ display: 'block', fontSize: 14.5, marginBottom: 4 }}>{faq.q}</strong>
                    <span style={{ fontSize: 13.5, color: '#4d5d4f' }}>{faq.a}</span>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 20 }}>
                <a href="tel:+919307679353" style={{ background: '#087d28', color: '#fff', padding: '10px 18px', borderRadius: 10, textDecoration: 'none', fontWeight: 800, fontSize: 13.5 }}>📞 +91 93076 79353</a>
                <a href="mailto:support@khetibazar.in" style={{ background: '#f5efe6', color: '#1b241c', padding: '10px 18px', borderRadius: 10, textDecoration: 'none', fontWeight: 800, fontSize: 13.5, border: '1px solid #d9d0c6' }}>✉️ support@khetibazar.in</a>
              </div>

              {/* Ticket Raise & Support Chat */}
              <div style={{ borderTop: '1px solid #ebe3da', paddingTop: 18 }}>
                <h3 style={{ margin: '0 0 12px', fontSize: 16.5, fontWeight: 900 }}>
                  🎫 {isHi ? 'सपोर्ट टिकट और चैट' : 'Support Ticket & Chat'}
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, background: '#faf8f5', padding: 14, borderRadius: 12, border: '1px solid #ebe3da', marginBottom: 16 }}>
                  <input
                    type="text"
                    value={ticketSubject}
                    onChange={(e) => setTicketSubject(e.target.value)}
                    placeholder={isHi ? 'समस्या का विषय लिखें...' : 'Enter ticket subject...'}
                    style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid #d9d0c6', fontSize: 13.5, fontFamily: 'inherit' }}
                  />
                  <textarea
                    rows={2}
                    value={ticketMsg}
                    onChange={(e) => setTicketMsg(e.target.value)}
                    placeholder={isHi ? 'अपनी समस्या विस्तार से लिखें...' : 'Describe your issue...'}
                    style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid #d9d0c6', fontSize: 13.5, fontFamily: 'inherit', resize: 'vertical' }}
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (!ticketSubject.trim() || !ticketMsg.trim()) return;
                      const newTicket = {
                        id: `TKT-${Date.now().toString().slice(-5)}`,
                        subject: ticketSubject.trim(),
                        status: isHi ? 'एडमिन समीक्षा में' : 'Pending Admin',
                        createdAt: new Date().toLocaleDateString(),
                        messages: [
                          { sender: 'user', text: ticketMsg.trim(), time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) },
                        ],
                      };
                      const updated = [newTicket, ...tickets];
                      setTickets(updated);
                      localStorage.setItem('kb_support_tickets', JSON.stringify(updated));
                      setTicketSubject('');
                      setTicketMsg('');
                      setActiveTicketId(newTicket.id);
                      notify(isHi ? `टिकट ${newTicket.id} दर्ज हो गया` : `Ticket ${newTicket.id} raised`);
                    }}
                    style={{ alignSelf: 'flex-start', background: '#087d28', color: '#fff', border: 'none', padding: '9px 18px', borderRadius: 10, fontWeight: 800, fontSize: 13.5, cursor: 'pointer', fontFamily: 'inherit' }}
                  >
                    {isHi ? '+ नया टिकट बनाएं' : '+ Raise Ticket'}
                  </button>
                </div>

                {tickets.length > 0 && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {tickets.map((t) => (
                      <div key={t.id} style={{ border: '1px solid #ebe3da', borderRadius: 12, padding: 14, background: '#ffffff' }}>
                        <div
                          onClick={() => setActiveTicketId(activeTicketId === t.id ? null : t.id)}
                          style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', gap: 8, flexWrap: 'wrap' }}
                        >
                          <div>
                            <strong style={{ fontSize: 14 }}>{t.id}: {t.subject}</strong>
                            <div style={{ fontSize: 12, color: '#6b6055' }}>{t.createdAt}</div>
                          </div>
                          <span style={{ fontSize: 12, fontWeight: 800, padding: '4px 10px', borderRadius: 999, background: '#eaf5e9', color: '#087d28' }}>
                            {t.status}
                          </span>
                        </div>

                        {activeTicketId === t.id && (
                          <div style={{ marginTop: 12, borderTop: '1px solid #efe7de', paddingTop: 10 }}>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxHeight: 180, overflowY: 'auto', marginBottom: 10 }}>
                              {(t.messages || []).map((m, idx) => (
                                <div key={idx} style={{ alignSelf: m.sender === 'user' ? 'flex-end' : 'flex-start', background: m.sender === 'user' ? '#eaf5e9' : '#f5efe6', padding: '8px 12px', borderRadius: 10, maxWidth: '80%', fontSize: 13 }}>
                                  <div>{m.text}</div>
                                  <div style={{ fontSize: 10.5, color: '#6b6055', marginTop: 2, textAlign: 'right' }}>{m.time}</div>
                                </div>
                              ))}
                            </div>
                            <div style={{ display: 'flex', gap: 8 }}>
                              <input
                                type="text"
                                value={chatReply}
                                onChange={(e) => setChatReply(e.target.value)}
                                placeholder={isHi ? 'संदेश लिखें...' : 'Type a message...'}
                                style={{ flex: 1, padding: '8px 12px', borderRadius: 10, border: '1px solid #d9d0c6', fontSize: 13, fontFamily: 'inherit' }}
                              />
                              <button
                                type="button"
                                onClick={() => {
                                  if (!chatReply.trim()) return;
                                  const updated = tickets.map((item) =>
                                    item.id === t.id
                                      ? { ...item, messages: [...(item.messages || []), { sender: 'user', text: chatReply.trim(), time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }] }
                                      : item
                                  );
                                  setTickets(updated);
                                  localStorage.setItem('kb_support_tickets', JSON.stringify(updated));
                                  setChatReply('');
                                }}
                                style={{ background: '#087d28', color: '#fff', border: 'none', padding: '8px 14px', borderRadius: 10, fontWeight: 800, fontSize: 13, cursor: 'pointer', fontFamily: 'inherit' }}
                              >
                                {isHi ? 'भेजें' : 'Send'}
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </section>
      </main>

      <Footer lang={lang} onCreatePost={onCreatePost} onNotify={notify} />

      {toast && (
        <div
          style={{
            position: 'fixed',
            bottom: 24,
            left: '50%',
            transform: 'translateX(-50%)',
            background: '#141d15',
            color: '#fff',
            padding: '10px 20px',
            borderRadius: 999,
            fontWeight: 700,
            fontSize: 13.5,
            zIndex: 1400,
          }}
        >
          {toast}
        </div>
      )}
    </div>
  );
}
