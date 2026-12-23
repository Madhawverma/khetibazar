export default function ProfileSidebar({ profile, active, setActive, isHi, onLogout, notify }) {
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
    <aside className="kb-profile-sidebar">
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '4px 6px 16px', borderBottom: '1px solid #efe7de' }}>
        <div style={{ width: 48, height: 48, borderRadius: 999, background: '#f7e5d8', color: '#2c1e16', fontSize: 17, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          {profile.initials || 'MV'}
        </div>
        <div>
          <strong style={{ display: 'block', fontSize: 15.5, color: '#141d15' }}>{profile.name}</strong>
          <span style={{ fontSize: 12.5, color: '#5c534a' }}>{profile.phone}</span>
        </div>
      </div>

      <div style={{ padding: '14px 0 8px', borderBottom: '1px solid #efe7de' }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: '#6b6055', padding: '0 14px 8px' }}>
          {isHi ? 'आपकी गतिविधि' : 'Your Activity'}
        </div>
        {[
          { id: 'posts', icon: '📋', label: isHi ? 'मेरी पोस्ट' : 'My Posts' },
          { id: 'saved', icon: '♡', label: isHi ? 'सेव की हुई पोस्ट' : 'Saved Posts' },
          { id: 'ads', icon: '✨', label: isHi ? 'मेरे विज्ञापन' : 'My Ads' },
          { id: 'notifications', icon: '🔔', label: isHi ? 'सूचनाएं' : 'Notifications' },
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

      <div style={{ padding: '14px 0 8px', borderBottom: '1px solid #efe7de' }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: '#6b6055', padding: '0 14px 8px' }}>
          {isHi ? 'सेटिंग' : 'Settings'}
        </div>
        {[
          { id: 'profile', icon: '👤', label: isHi ? 'प्रोफ़ाइल' : 'Profile' },
          { id: 'language', icon: '文A', label: isHi ? 'भाषा' : 'Language' },
          { id: 'blocked', icon: '⊘', label: isHi ? 'ब्लॉक किए गए लोग' : 'Blocked Users' },
          { id: 'privacy', icon: '🔒', label: isHi ? 'गोपनीयता और विज्ञापन' : 'Privacy & Ads' },
        ].map((item) => (
          <button key={item.id} type="button" onClick={() => setActive(item.id)} style={navItemStyle(item.id)}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ width: 20, textAlign: 'center', fontSize: item.id === 'language' ? 12 : 15 }}>{item.icon}</span>
              <span>{item.label}</span>
            </span>
          </button>
        ))}
      </div>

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
        <button type="button" onClick={() => notify?.(isHi ? 'सहमति वापस लेने का अनुरोध दर्ज' : 'Consent withdrawal requested')} style={navItemStyle('consent')}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ width: 20, textAlign: 'center' }}>🛡️</span>
            <span>{isHi ? 'सहमति वापस लें' : 'Withdraw Consent'}</span>
          </span>
        </button>
        <button type="button" onClick={() => notify?.(isHi ? 'खाता हटाने के लिए support@khetibazar.in पर संपर्क करें' : 'Contact support@khetibazar.in')} style={navItemStyle('delete', true)}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ width: 20, textAlign: 'center' }}>🗑️</span>
            <span>{isHi ? 'खाता हटाएँ' : 'Delete Account'}</span>
          </span>
        </button>
      </div>

      <div style={{ paddingTop: 8 }}>
        <button type="button" onClick={() => onLogout?.()} style={navItemStyle('logout')}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ width: 20, textAlign: 'center' }}>↪</span>
            <span>{isHi ? 'लॉग आउट' : 'Logout'}</span>
          </span>
        </button>
      </div>
    </aside>
  );
}

