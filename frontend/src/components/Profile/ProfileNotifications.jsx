import { useState } from 'react';

export default function ProfileNotifications({ isHi }) {
  const [items, setItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('kb_notifications') || '[]');
    } catch {
      return [];
    }
  });

  const clearAll = () => {
    setItems([]);
    try {
      localStorage.removeItem('kb_notifications');
    } catch {}
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, flexWrap: 'wrap', gap: 10 }}>
        <h2 style={{ margin: 0, fontSize: 20, fontWeight: 900 }}>{isHi ? 'सूचनाएं' : 'Notifications'}</h2>
        {items.length > 0 && (
          <button
            type="button"
            onClick={clearAll}
            style={{ background: '#fff1f0', color: '#c92a2a', border: '1px solid #ffc9c9', padding: '6px 12px', borderRadius: 999, fontSize: 12, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }}
          >
            {isHi ? 'सभी साफ़ करें' : 'Clear All'}
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <p style={{ color: '#5b534b', fontSize: 14, background: '#faf8f5', padding: 18, borderRadius: 14, border: '1px solid #ebe3da' }}>
          {isHi ? 'अभी कोई नई सूचना नहीं है। जब कोई आपकी पोस्ट लाइक, सेव या उस पर प्रतिक्रिया देगा तो यहाँ दिखेगा।' : 'No notifications yet. Likes, saves, and reactions on your posts will appear here.'}
        </p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {items.map((n, idx) => (
            <div key={n.id || idx} style={{ padding: '12px 16px', borderRadius: 12, border: '1px solid #ebe3da', background: '#faf8f5', display: 'flex', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
              <div>
                <strong style={{ fontSize: 14.5 }}>{n.title}</strong>
                <div style={{ fontSize: 13, color: '#556457' }}>{n.desc}</div>
              </div>
              <span style={{ fontSize: 12, color: '#7a7066', fontWeight: 600 }}>{n.time}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
