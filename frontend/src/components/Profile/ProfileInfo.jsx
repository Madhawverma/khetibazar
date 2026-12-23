import { useState } from 'react';

export default function ProfileInfo({ profile, setProfile, editing, setEditing, isHi, notify }) {
  const [pincode, setPincode] = useState(profile.pincode || '');
  const [detecting, setDetecting] = useState(false);

  const handlePincodeLookup = async (pin) => {
    const clean = pin.replace(/\D/g, '').slice(0, 6);
    setPincode(clean);
    if (clean.length !== 6) return;
    setDetecting(true);
    try {
      const res = await fetch(`https://api.postalpincode.in/pincode/${clean}`);
      const data = await res.json();
      const po = data?.[0]?.PostOffice?.[0];
      if (po) {
        const loc = `${po.District}, ${po.State} (${clean})`;
        setProfile((p) => ({ ...p, location: loc, pincode: clean }));
        notify?.(isHi ? `स्थान मिला: ${loc}` : `Location found: ${loc}`);
      } else {
        notify?.(isHi ? 'पिनकोड नहीं मिला' : 'Pincode not found');
      }
    } catch {
      notify?.(isHi ? 'पिनकोड खोजने में त्रुटि' : 'Failed to lookup pincode');
    } finally {
      setDetecting(false);
    }
  };

  const handleGeoDetect = () => {
    if (!navigator.geolocation) {
      notify?.(isHi ? 'ब्राउज़र लोकेशन सपोर्ट नहीं करता' : 'Geolocation not supported');
      return;
    }
    setDetecting(true);
    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${coords.latitude}&lon=${coords.longitude}`
          );
          const data = await res.json();
          const addr = data?.address || {};
          const city = addr.city || addr.town || addr.village || addr.county || addr.state_district || '';
          const state = addr.state || '';
          const pin = addr.postcode || '';
          const loc = [city, state].filter(Boolean).join(', ') + (pin ? ` (${pin})` : '');
          setProfile((p) => ({ ...p, location: loc || p.location, pincode: pin || p.pincode }));
          if (pin) setPincode(pin);
          notify?.(isHi ? `लोकेशन मिली: ${loc}` : `Detected: ${loc}`);
        } catch {
          notify?.(isHi ? 'लोकेशन नाम नहीं मिला' : 'Could not resolve location');
        } finally {
          setDetecting(false);
        }
      },
      () => {
        setDetecting(false);
        notify?.(isHi ? 'लोकेशन अनुमति अस्वीकार की गई' : 'Location permission denied');
      }
    );
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18, flexWrap: 'wrap', gap: 10 }}>
        <h2 style={{ margin: 0, fontSize: 20, fontWeight: 900 }}>{isHi ? 'प्रोफ़ाइल जानकारी' : 'Profile Details'}</h2>
        <button
          type="button"
          onClick={() => setEditing((v) => !v)}
          style={{ background: '#eaf5e9', color: '#115429', border: '1px solid #c5dfc2', padding: '8px 16px', borderRadius: 10, fontWeight: 800, cursor: 'pointer', fontFamily: 'inherit' }}
        >
          {editing ? (isHi ? 'बंद करें' : 'Close') : isHi ? '✏️ एडिट करें' : '✏️ Edit'}
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
        {[
          { key: 'name', label: isHi ? 'नाम' : 'Full Name' },
          { key: 'phone', label: isHi ? 'फ़ोन नंबर' : 'Phone' },
          { key: 'email', label: isHi ? 'ईमेल' : 'Email' },
          { key: 'location', label: isHi ? 'शहर / राज्य' : 'City / State' },
        ].map((field) => (
          <label key={field.key} style={{ display: 'flex', flexDirection: 'column', gap: 5, fontSize: 13, fontWeight: 700, color: '#4d463e' }}>
            {field.label}
            {editing ? (
              <input
                value={profile[field.key] || ''}
                onChange={(e) => setProfile((p) => ({ ...p, [field.key]: e.target.value }))}
                style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid #cddacd', fontFamily: 'inherit', fontSize: 14 }}
              />
            ) : (
              <div style={{ padding: '10px 12px', borderRadius: 10, background: '#f5faf4', fontSize: 14.5, color: '#141d15' }}>
                {profile[field.key] || '—'}
              </div>
            )}
          </label>
        ))}

        {editing && (
          <label style={{ display: 'flex', flexDirection: 'column', gap: 5, fontSize: 13, fontWeight: 700, color: '#4d463e' }}>
            {isHi ? 'पिनकोड से ऑटो-डिटेक्ट करें' : 'Auto-detect via Pincode'}
            <input
              value={pincode}
              maxLength={6}
              inputMode="numeric"
              onChange={(e) => handlePincodeLookup(e.target.value)}
              placeholder={isHi ? '6 अंकों का पिनकोड (जैसे 452001)' : '6-digit pincode (e.g. 452001)'}
              style={{ padding: '10px 12px', borderRadius: 10, border: '1px solid #cddacd', fontFamily: 'inherit', fontSize: 14 }}
            />
          </label>
        )}
      </div>

      {editing && (
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 16 }}>
          <button
            type="button"
            disabled={detecting}
            onClick={handleGeoDetect}
            style={{ background: '#eaf5e9', color: '#087d28', border: '1px solid #b8dbb5', padding: '10px 18px', borderRadius: 10, fontWeight: 800, cursor: 'pointer', fontFamily: 'inherit' }}
          >
            {detecting
              ? isHi ? 'खोज रहा है...' : 'Detecting...'
              : isHi ? '📍 GPS से स्थान खोजें' : '📍 Detect via GPS'}
          </button>

          <button
            type="button"
            onClick={() => {
              setEditing(false);
              try {
                localStorage.setItem('kb_profile', JSON.stringify(profile));
              } catch {}
              notify(isHi ? 'प्रोफ़ाइल सेव हो गई!' : 'Profile saved!');
            }}
            style={{ background: '#087d28', color: '#fff', border: 'none', padding: '10px 22px', borderRadius: 10, fontWeight: 800, cursor: 'pointer', fontFamily: 'inherit' }}
          >
            {isHi ? 'बदलाव सेव करें' : 'Save Changes'}
          </button>
        </div>
      )}
    </div>
  );
}
