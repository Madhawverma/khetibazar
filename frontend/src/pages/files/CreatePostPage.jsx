import { useState, useRef, useEffect } from 'react';

const STEPS = [
  { id: 1, label: 'आप क्या पोस्ट कर रहे हैं?' },
  { id: 2, label: 'फोटो और जानकारी' },
  { id: 3, label: 'किराया और तारीख़ें' },
  { id: 4, label: 'जगह और प्लान' },
];

const POST_TYPES = [
  { id: 'बेचें', badge: 'बिक्री के लिए', desc: 'मेरे पास बेचने के लिए उपज है', icon: '🏷️' },
  { id: 'खरीदें', badge: 'खरीदना है', desc: 'मुझे उपज खरीदनी है', icon: '🛒' },
  { id: 'किराए पर दें', badge: 'किराये पर', desc: 'मैं अपनी मशीन किराए पर देना चाहता/चाहती हूँ', icon: '🚜' },
];

const HI_SUB_ICONS = {
  गेहूं: '🌾', चावल: '🌾', धान: '🌾', मक्का: '🌽', बाजरा: '🌾', ज्वार: '🌾',
  चना: '🫘', मूंग: '🫘', उड़द: '🫘', मसूर: '🫘', तुअर: '🫘', अरहर: '🫘',
  सोयाबीन: '🫘', सरसों: '🌼', गन्ना: '🎋', कपास: '☁️', मूंगफली: '🥜',
  टमाटर: '🍅', प्याज़: '🧅', आलू: '🥔', मिर्च: '🌶️', शिमला: '🫑', गाजर: '🥕', मटर: '🫛',
  आम: '🥭', केला: '🍌', सेब: '🍎', संतरा: '🍊', अंगूर: '🍇', पपीता: '🍈', अनार: '🍎',
  बीज: '🌱', खाद: '🌿', यूरिया: '🧪', बायो: '🦠', वर्मी: '🪱', नीम: '🍃', एनपीके: '🧪',
  कीटनाशक: '🛡️', फफूंद: '💧', खरपतवार: '🌿', ट्राइकोडर्मा: '🔬',
  ट्रैक्टर: '🚜', हार्वेस्टर: '🚜', रोटावेटर: '⚙️', ड्रिल: '🛠️', थ्रेशर: '⚙️', टिलर: '🚜', उपकरण: '🔧',
  ड्रिप: '💧', स्प्रिंकलर: '🚿', सोलर: '☀️', पंप: '⚡', पाइप: '🚰',
  दूध: '🥛', घी: '🫙', पनीर: '🧀', दही: '🥣', अंडे: '🥚', पशुधन: '🐄',
  भूमि: '🏞️', खेत: '🌾', बाग: '🌳', पॉलीहाउस: '🏡',
};

const getSubIcon = (label) => {
  const key = Object.keys(HI_SUB_ICONS).find((k) => label.includes(k));
  return key ? HI_SUB_ICONS[key] : '🌱';
};

export default function CreatePostPage({ categories = [], lang = 'hi', onBack }) {
  const [step, setStep] = useState(1);
  const [postType, setPostType] = useState('');
  const [category, setCategory] = useState('');
  const [subcategory, setSubcategory] = useState('');
  const [variety, setVariety] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [titleHi, setTitleHi] = useState('');
  const [descHi, setDescHi] = useState('');

  // Auto-save & restore draft in localStorage
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('kb_post_draft') || 'null');
      if (saved) {
        if (saved.category) setCategory(saved.category);
        if (saved.title) setTitle(saved.title);
        if (saved.description) setDescription(saved.description);
      }
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('kb_post_draft', JSON.stringify({ category, title, description }));
    } catch {}
  }, [category, title, description]);

  useEffect(() => {
    if (!/[a-zA-Z]/.test(title)) { setTitleHi(''); return; }
    const timer = setTimeout(() => {
      fetch(`https://inputtools.google.com/request?text=${encodeURIComponent(title)}&itc=hi-t-i0-und&num=1`)
        .then((r) => r.json())
        .then((d) => setTitleHi(d?.[0] === 'SUCCESS' ? (d?.[1]?.[0]?.[1]?.[0] || '') : ''))
        .catch(() => {});
    }, 350);
    return () => clearTimeout(timer);
  }, [title]);

  useEffect(() => {
    if (!/[a-zA-Z]/.test(description)) { setDescHi(''); return; }
    const timer = setTimeout(() => {
      fetch(`https://inputtools.google.com/request?text=${encodeURIComponent(description)}&itc=hi-t-i0-und&num=1`)
        .then((r) => r.json())
        .then((d) => setDescHi(d?.[0] === 'SUCCESS' ? (d?.[1]?.[0]?.[1]?.[0] || '') : ''))
        .catch(() => {});
    }, 350);
    return () => clearTimeout(timer);
  }, [description]);
  const [contactWho, setContactWho] = useState('मुझसे');
  const [callTime, setCallTime] = useState('कभी भी');
  const [negotiable, setNegotiable] = useState(true);
  const [whatsappAllowed, setWhatsappAllowed] = useState(true);
  const [photoPreview, setPhotoPreview] = useState('');
  const [price, setPrice] = useState('');
  const [unit, setUnit] = useState('क्विंटल');
  const [totalQty, setTotalQty] = useState('');
  const [priceTiers, setPriceTiers] = useState([{ qty: '', rate: '' }]);
  const [whenNeeded, setWhenNeeded] = useState('आज');
  const [availableDate, setAvailableDate] = useState('');
  const [city, setCity] = useState('इन्दौर, मध्य प्रदेश');
  const [editingCity, setEditingCity] = useState(false);
  const [locLoading, setLocLoading] = useState(false);
  const [locSearch, setLocSearch] = useState('');
  const [duration, setDuration] = useState(30);

  const handleUseMyLocation = () => {
    if (!navigator.geolocation) {
      alert('आपके ब्राउज़र में लोकेशन सपोर्ट उपलब्ध नहीं है।');
      return;
    }
    setLocLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const { latitude, longitude } = pos.coords;
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&accept-language=hi`
          );
          const data = await res.json();
          const addr = data?.address || {};
          const place =
            addr.village ||
            addr.town ||
            addr.city ||
            addr.county ||
            addr.state_district ||
            '';
          const state = addr.state || '';
          const full = [place, state].filter(Boolean).join(', ');
          if (full) {
            setCity(full);
            setEditingCity(false);
          }
        } catch {
          alert('लोकेशन का नाम लाने में समस्या आई। कृपया हाथ से लिखें।');
        } finally {
          setLocLoading(false);
        }
      },
      () => {
        setLocLoading(false);
        alert('कृपया ब्राउज़र में लोकेशन परमिशन Allow करें।');
      }
    );
  };
  const [phone, setPhone] = useState('');
  const [plan, setPlan] = useState('मुफ़्त प्लान (₹0)');
  const [submitted, setSubmitted] = useState(false);
  const catRowRef = useRef(null);

  useEffect(() => {
    const el = catRowRef.current;
    if (!el) return;
    const onWheel = (e) => {
      if (e.deltaY !== 0) {
        e.preventDefault();
        el.scrollLeft += e.deltaY;
      }
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [step, postType]);

  const activeTypeObj = POST_TYPES.find((t) => t.id === postType) || POST_TYPES[0];
  const visibleCategories =
    postType === 'किराए पर दें'
      ? categories.filter(
        (c) =>
          c.title.includes('मशीनरी') ||
          c.title.includes('सिंचाई') ||
          c.title.includes('ज़मीन')
      )
      : categories;
  const activeCatObj = category
    ? visibleCategories.find((c) => c.title === category) || null
    : null;

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (file) setPhotoPreview(URL.createObjectURL(file));
  };

  if (submitted) {
    return (
      <div
        style={{
          minHeight: '100vh',
          background: '#f5f7f3',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 20,
          fontFamily: "'Noto Sans Devanagari', 'Inter', sans-serif",
          color: '#151515',
        }}
      >
        <div style={{ maxWidth: 520, width: '100%', textAlign: 'center' }}>
          <div
            style={{
              width: 68,
              height: 68,
              borderRadius: 999,
              background: '#dff2df',
              color: '#087d28',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 30,
              fontWeight: 900,
              margin: '0 auto 14px',
            }}
          >
            ✓
          </div>
          <h2 style={{ fontSize: 24, fontWeight: 900, color: '#0e3814', marginBottom: 8 }}>
            धन्यवाद! आपकी पोस्ट जांच के लिए भेज दी गई है
          </h2>
          <p style={{ fontSize: 13.5, color: '#4b5e4e', lineHeight: 1.5, marginBottom: 18 }}>
            हमारी टीम हर पोस्ट की जांच करती है, ताकि खरीदार और विक्रेता भरोसे से सौदा कर सकें।
          </p>

          <div
            style={{
              background: '#ffffff',
              borderRadius: 16,
              border: '1px solid #d5e0d4',
              padding: 18,
              textAlign: 'left',
              marginBottom: 16,
              boxShadow: '0 8px 24px rgba(15,45,20,0.05)',
            }}
          >
            <div style={{ fontSize: 13.5, fontWeight: 800, marginBottom: 14 }}>जांच की स्थिति</div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, paddingBottom: 14, borderBottom: '1px solid #e4eae2' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                <span style={{ width: 22, height: 22, borderRadius: 999, background: '#087d28', color: '#fff', fontSize: 12, fontWeight: 800, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>✓</span>
                <div>
                  <strong style={{ fontSize: 13.5 }}>भेज दी गई</strong>
                  <div style={{ fontSize: 12, color: '#647467' }}>आज</div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 10 }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                  <span style={{ width: 22, height: 22, borderRadius: 999, border: '2px solid #d97706', background: '#fef3c7', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }} />
                  <div>
                    <strong style={{ fontSize: 13.5 }}>जांच चल रही है</strong>
                    <div style={{ fontSize: 12, color: '#647467' }}>आमतौर पर 1–2 दिन लगते हैं।</div>
                  </div>
                </div>
                <span style={{ background: '#fef3c7', color: '#92400e', fontSize: 11, fontWeight: 800, padding: '2px 8px', borderRadius: 6 }}>अभी</span>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                <span style={{ width: 22, height: 22, borderRadius: 999, border: '1.5px solid #9aa89b', background: '#ffffff', flexShrink: 0 }} />
                <div>
                  <strong style={{ fontSize: 13.5 }}>सबको दिखेगी</strong>
                  <div style={{ fontSize: 12, color: '#647467' }}>पोस्ट दिखते ही हम आपको बता देंगे।</div>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, padding: '10px 0 6px' }}>
              <span style={{ color: '#647467' }}>प्लान</span>
              <strong>मुफ़्त · {duration} दिन</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
              <span style={{ color: '#647467' }}>पोस्ट नं.</span>
              <strong>KB-000022</strong>
            </div>
          </div>

          <div style={{ fontSize: 12.5, color: '#4b5e4e', display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 16 }}>
            <span>🔔 पोस्ट मंजूर होते ही आपको सूचना मिलेगी।</span>
            <span>📞 अगर किसी जानकारी की ज़रूरत हुई, तो हमारी टीम आपको {phone || '+91 87701 52422'} पर कॉल करेगी।</span>
            <strong style={{ color: '#087d28', marginTop: 2 }}>खेती बाज़ार चुनने के लिए दिल से धन्यवाद।</strong>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 12 }}>
            <button
              type="button"
              onClick={onBack}
              style={{ padding: 12, borderRadius: 10, border: '1.5px solid #087d28', background: '#ffffff', color: '#087d28', fontWeight: 800, fontSize: 14, cursor: 'pointer', fontFamily: 'inherit' }}
            >
              🏠 होम पर जाएं
            </button>
            <button
              type="button"
              onClick={onBack}
              style={{ padding: 12, borderRadius: 10, border: 'none', background: '#087d28', color: '#ffffff', fontWeight: 800, fontSize: 14, cursor: 'pointer', fontFamily: 'inherit' }}
            >
              📋 मेरी पोस्ट देखें
            </button>
          </div>

          <button
            type="button"
            onClick={onBack}
            style={{ background: 'transparent', border: 'none', color: '#087d28', fontWeight: 700, fontSize: 13, cursor: 'pointer', fontFamily: 'inherit' }}
          >
            ? मदद चाहिए? संपर्क करें
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#f5f7f3',
        fontFamily: "'Noto Sans Devanagari', 'Inter', sans-serif",
        color: '#151515',
        padding: '16px 4% 40px',
        overflowX: 'hidden',
      }}
    >
      <div style={{ maxWidth: 1240, margin: '0 auto' }}>
        {/* Top Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 14,
            gap: 12,
            flexWrap: 'wrap',
          }}
        >
          <div>
            <h1 style={{ fontSize: 24, fontWeight: 900, margin: 0, color: '#151515' }}>
              पोस्ट बनाएं
            </h1>
            <span style={{ fontSize: 12.5, color: '#087d28', fontWeight: 700 }}>
              ✓ ड्राफ़्ट सेव हो गया
            </span>
          </div>
          <button
            type="button"
            onClick={onBack}
            style={{
              padding: '9px 18px',
              borderRadius: 10,
              border: '1.5px solid #087d28',
              background: '#ffffff',
              color: '#087d28',
              fontWeight: 700,
              fontSize: 13.5,
              cursor: 'pointer',
              fontFamily: 'inherit',
            }}
          >
            ✕ सेव करें और बंद करें
          </button>
        </div>

        {/* Step Indicator Bar */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: 10,
            marginBottom: 18,
          }}
        >
          {STEPS.map((s) => {
            const active = step === s.id;
            const done = step > s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  if (s.id <= step) setStep(s.id);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '10px 14px',
                  borderRadius: 12,
                  border: active ? '1.5px solid #087d28' : '1px solid #d5e0d4',
                  background: active ? '#eaf5e9' : '#ffffff',
                  cursor: 'pointer',
                  textAlign: 'left',
                  fontFamily: 'inherit',
                }}
              >
                <span
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 999,
                    background: active || done ? '#087d28' : '#e5eae3',
                    color: active || done ? '#ffffff' : '#333333',
                    fontWeight: 800,
                    fontSize: 13,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  {done ? '✓' : s.id}
                </span>
                <span
                  style={{
                    fontSize: 13.5,
                    fontWeight: 700,
                    color: active ? '#075b20' : '#1f2920',
                  }}
                >
                  {s.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Main 2-Column Layout: Form + Live Preview (NO OVERLAP) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.5fr) minmax(300px, 0.85fr)',
            gap: 20,
            alignItems: 'start',
          }}
        >
          {/* Left Form Card */}
          <div
            style={{
              minWidth: 0,
              background: '#ffffff',
              borderRadius: 18,
              border: '1px solid #d5e0d4',
              padding: 24,
              boxShadow: '0 6px 20px rgba(15,45,20,0.05)',
              overflow: 'hidden',
            }}
          >
            {step === 1 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 18, minWidth: 0 }}>
                <div>
                  <h2 style={{ fontSize: 22, fontWeight: 900, margin: '0 0 4px' }}>
                    आप क्या पोस्ट कर रहे हैं?
                  </h2>
                  <p style={{ fontSize: 13.5, fontWeight: 600, color: '#4c5c4e', margin: 0 }}>
                    बेचना, खरीदना या किराये पर देना?
                  </p>
                </div>

                {/* 3 Post Type Cards */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 10 }}>
                  {POST_TYPES.map((t) => {
                    const selected = postType === t.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => {
                          setPostType(t.id);
                          setSubcategory('');
                        }}
                        style={{
                          padding: 14,
                          borderRadius: 14,
                          border: selected ? '2px solid #087d28' : '1px solid #d5e0d4',
                          background: selected ? '#eaf5e9' : '#ffffff',
                          textAlign: 'left',
                          cursor: 'pointer',
                          fontFamily: 'inherit',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: 8,
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span
                            style={{
                              width: 34,
                              height: 34,
                              borderRadius: 9,
                              background: selected ? '#087d28' : '#eff3ee',
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontSize: 16,
                            }}
                          >
                            {t.icon}
                          </span>
                          <span
                            style={{
                              width: 20,
                              height: 20,
                              borderRadius: 999,
                              border: selected ? 'none' : '1.5px solid #9aa89b',
                              background: selected ? '#087d28' : 'transparent',
                              color: '#ffffff',
                              fontSize: 12,
                              fontWeight: 800,
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          >
                            {selected ? '✓' : ''}
                          </span>
                        </div>
                        <strong style={{ fontSize: 14.5, color: '#151515' }}>{t.id}</strong>
                        <span style={{ fontSize: 12, color: '#556457', lineHeight: 1.35 }}>
                          {t.desc}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Category Row (Cleanly contained horizontal scroll) */}
                <div style={{ minWidth: 0 }}>
                  <label style={{ display: 'block', fontSize: 13.5, fontWeight: 800, marginBottom: 8 }}>
                    श्रेणी {postType === 'किराए पर दें' ? '(केवल मशीनरी / किराया)' : ''}
                  </label>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, maxWidth: '100%' }}>
                    <button
                      type="button"
                      aria-label="बाएं स्क्रॉल करें"
                      onClick={() => catRowRef.current?.scrollBy({ left: -240, behavior: 'smooth' })}
                      style={{
                        width: 34,
                        height: 34,
                        borderRadius: 999,
                        border: 'none',
                        background: '#087d28',
                        color: '#ffffff',
                        fontSize: 18,
                        fontWeight: 800,
                        cursor: 'pointer',
                        flexShrink: 0,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      ‹
                    </button>
                    <div
                      ref={catRowRef}
                      style={{
                        display: 'flex',
                        flexWrap: 'nowrap',
                        gap: 10,
                        overflowX: 'auto',
                        scrollbarWidth: 'none',
                        paddingBottom: 4,
                        flex: 1,
                        minWidth: 0,
                      }}
                    >
                      {visibleCategories.map((c) => {
                        const isActive = activeCatObj?.title === c.title;
                        return (
                          <button
                            key={c.title}
                            type="button"
                            onClick={() => {
                              setCategory(c.title);
                              setSubcategory('');
                            }}
                            style={{
                              flex: '0 0 112px',
                              borderRadius: 12,
                              border: isActive ? '2px solid #087d28' : '1px solid #d5e0d4',
                              background: isActive ? '#eaf5e9' : '#ffffff',
                              padding: 6,
                              cursor: 'pointer',
                              textAlign: 'center',
                              fontFamily: 'inherit',
                              position: 'relative',
                            }}
                          >
                            <img
                              src={c.image}
                              alt={c.title}
                              style={{
                                width: '100%',
                                height: 68,
                                objectFit: 'cover',
                                borderRadius: 8,
                                marginBottom: 6,
                                display: 'block',
                              }}
                            />
                            <div style={{ fontSize: 11.5, fontWeight: 800, color: '#151515', lineHeight: 1.2 }}>
                              {lang === 'hi' ? c.title : (c.titleEn || c.title)}
                            </div>
                            {isActive && (
                              <span
                                style={{
                                  position: 'absolute',
                                  top: 8,
                                  right: 8,
                                  width: 18,
                                  height: 18,
                                  borderRadius: 999,
                                  background: '#087d28',
                                  color: '#fff',
                                  fontSize: 10,
                                  fontWeight: 800,
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                }}
                              >
                                ✓
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                    <button
                      type="button"
                      aria-label="दाएं स्क्रॉल करें"
                      onClick={() => catRowRef.current?.scrollBy({ left: 240, behavior: 'smooth' })}
                      style={{
                        width: 34,
                        height: 34,
                        borderRadius: 999,
                        border: 'none',
                        background: '#087d28',
                        color: '#ffffff',
                        fontSize: 18,
                        fontWeight: 800,
                        cursor: 'pointer',
                        flexShrink: 0,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      ›
                    </button>
                  </div>
                </div>

                {/* Single Subcategory Row */}
                {activeCatObj?.subcategories?.length > 0 && (
                  <div>
                    <label style={{ display: 'block', fontSize: 13.5, fontWeight: 800, marginBottom: 8 }}>
                      उप-श्रेणी
                    </label>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                      {activeCatObj.subcategories.map((sub) => {
                        const isSubActive = subcategory === sub;
                        return (
                          <button
                            key={sub}
                            type="button"
                            onClick={() => setSubcategory(sub)}
                            style={{
                              padding: '6px 14px',
                              borderRadius: 999,
                              border: isSubActive ? '1.5px solid #087d28' : '1px solid #d5e0d4',
                              background: isSubActive ? '#eaf5e9' : '#ffffff',
                              color: isSubActive ? '#075b20' : '#222222',
                              fontSize: 12.5,
                              fontWeight: 700,
                              cursor: 'pointer',
                              fontFamily: 'inherit',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: 6,
                            }}
                          >
                            <span>{getSubIcon(sub)}</span> {sub}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Optional Variety Input (only after selecting a subcategory for Buy / Sell) */}
                {postType !== 'किराए पर दें' && subcategory && (
                  <div>
                    <label style={{ display: 'block', fontSize: 13.5, fontWeight: 800, marginBottom: 6 }}>
                      किस्म / प्रकार <span style={{ fontWeight: 500, color: '#647467' }}>चाहें तो</span>
                    </label>
                    <input
                      type="text"
                      value={variety}
                      onChange={(e) => setVariety(e.target.value)}
                      placeholder="जैसे: हाइब्रिड"
                      style={{
                        width: '100%',
                        boxSizing: 'border-box',
                        padding: '11px 14px',
                        borderRadius: 12,
                        border: '1px solid #b7c8b6',
                        fontSize: 14,
                        fontFamily: 'inherit',
                        outline: 'none',
                      }}
                    />
                  </div>
                )}
              </div>
            )}

            {step === 2 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <h2 style={{ fontSize: 20, fontWeight: 900, margin: 0 }}>फोटो और जानकारी</h2>

                <div>
                  <label style={{ display: 'block', fontSize: 13.5, fontWeight: 800, marginBottom: 6 }}>
                    पोस्ट का नाम
                  </label>
                  <input
                    type="text"
                    maxLength={80}
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="जैसे: शरबती गेहूं (ग्रेड A) या महिंद्रा ट्रैक्टर"
                    style={{ width: '100%', boxSizing: 'border-box', padding: '11px 14px', borderRadius: 12, border: '1px solid #b7c8b6', fontSize: 14, fontFamily: 'inherit', outline: 'none' }}
                  />
                  <div style={{ textAlign: 'right', fontSize: 11.5, color: '#647467', marginTop: 4 }}>
                    {title.length}/80
                  </div>
                  {/[a-zA-Z]/.test(title) && (
                    <div style={{ marginTop: 6, fontSize: 12.5, color: '#087d28', background: '#eaf5e9', padding: '6px 10px', borderRadius: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                      <span>हिंदी: <strong>{titleHi || '...'}</strong></span>
                      {titleHi && (
                        <button type="button" onClick={() => setTitle(titleHi)} style={{ background: '#087d28', color: '#fff', border: 'none', borderRadius: 6, padding: '3px 8px', fontSize: 11, fontWeight: 700, cursor: 'pointer' }}>
                          उपयोग करें
                        </button>
                      )}
                    </div>
                  )}
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: 13.5, fontWeight: 800, marginBottom: 6 }}>
                    जानकारी <span style={{ fontWeight: 500, color: '#647467' }}>चाहें तो</span>
                  </label>
                  <textarea
                    rows={3}
                    maxLength={1000}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="गुणवत्ता, मात्रा या अन्य जानकारी लिखें..."
                    style={{ width: '100%', boxSizing: 'border-box', padding: '11px 14px', borderRadius: 12, border: '1px solid #b7c8b6', fontSize: 14, fontFamily: 'inherit', outline: 'none' }}
                  />
                  <div style={{ textAlign: 'right', fontSize: 11.5, color: '#647467', marginTop: 4 }}>
                    {description.length}/1000
                  </div>
                  {/[a-zA-Z]/.test(description) && (
                    <div style={{ marginTop: 6, fontSize: 12.5, color: '#087d28', background: '#eaf5e9', padding: '6px 10px', borderRadius: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                      <span>हिंदी: <strong>{descHi || '...'}</strong></span>
                      {descHi && (
                        <button type="button" onClick={() => setDescription(descHi)} style={{ background: '#087d28', color: '#fff', border: 'none', borderRadius: 6, padding: '3px 8px', fontSize: 11, fontWeight: 700, cursor: 'pointer' }}>
                          उपयोग करें
                        </button>
                      )}
                    </div>
                  )}
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: 13.5, fontWeight: 800, marginBottom: 6 }}>
                    फोटो अपलोड करें
                  </label>
                  <input type="file" accept="image/*" onChange={handlePhotoChange} />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: 13.5, fontWeight: 800, marginBottom: 8 }}>
                    लोग किससे संपर्क करें?
                  </label>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, background: '#eff3ee', padding: 5, borderRadius: 12 }}>
                    {['मुझसे', 'किसी और से'].map((who) => (
                      <button
                        key={who}
                        type="button"
                        onClick={() => setContactWho(who)}
                        style={{
                          padding: '9px 12px',
                          borderRadius: 9,
                          border: 'none',
                          background: contactWho === who ? '#ffffff' : 'transparent',
                          color: contactWho === who ? '#075b20' : '#4b5a4d',
                          fontWeight: 800,
                          fontSize: 13.5,
                          cursor: 'pointer',
                          fontFamily: 'inherit',
                          boxShadow: contactWho === who ? '0 2px 6px rgba(0,0,0,0.08)' : 'none',
                        }}
                      >
                        {who === 'मुझसे' ? '👤 मुझसे' : '👥 किसी और से'}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: 13.5, fontWeight: 800, marginBottom: 8 }}>
                    फ़ोन करने का सही समय
                  </label>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {['सुबह', 'दोपहर', 'शाम', 'कभी भी'].map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setCallTime(slot)}
                        style={{
                          padding: '7px 16px',
                          borderRadius: 999,
                          border: callTime === slot ? '1.5px solid #087d28' : '1px solid #d5e0d4',
                          background: callTime === slot ? '#eaf5e9' : '#ffffff',
                          color: callTime === slot ? '#075b20' : '#222222',
                          fontWeight: 700,
                          fontSize: 13,
                          cursor: 'pointer',
                          fontFamily: 'inherit',
                        }}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 12, paddingTop: 6 }}>
                  <div style={{ fontSize: 13.5, fontWeight: 800 }}>और विकल्प</div>

                  <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer', gap: 12 }}>
                    <div>
                      <div style={{ fontSize: 13.5, fontWeight: 700 }}>भाव में मोलभाव हो सकता है</div>
                      <div style={{ fontSize: 12, color: '#647467' }}>विक्रेता अलग भाव दे सकते हैं</div>
                    </div>
                    <input
                      type="checkbox"
                      checked={negotiable}
                      onChange={(e) => setNegotiable(e.target.checked)}
                      style={{ width: 20, height: 20, accentColor: '#087d28', cursor: 'pointer' }}
                    />
                  </label>

                  <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer', gap: 12 }}>
                    <div style={{ fontSize: 13.5, fontWeight: 700 }}>WhatsApp पर संपर्क कर सकते हैं</div>
                    <input
                      type="checkbox"
                      checked={whatsappAllowed}
                      onChange={(e) => setWhatsappAllowed(e.target.checked)}
                      style={{ width: 20, height: 20, accentColor: '#087d28', cursor: 'pointer' }}
                    />
                  </label>
                </div>
              </div>
            )}

            {step === 3 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <h2 style={{ fontSize: 20, fontWeight: 900, margin: 0 }}>
                  {postType === 'किराए पर दें' ? 'किराया और तारीख़ें' : 'मात्रा और भाव'}
                </h2>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <div>
                    <label style={{ display: 'block', fontSize: 13.5, fontWeight: 800, marginBottom: 6 }}>
                      {postType === 'खरीदें' ? 'आपको कितनी उपज चाहिए?' : 'उपलब्ध मात्रा'}{' '}
                      <span style={{ fontWeight: 500, color: '#647467' }}>चाहें तो</span>
                    </label>
                    <input
                      type="number"
                      value={totalQty}
                      onChange={(e) => setTotalQty(e.target.value)}
                      placeholder="जैसे: 10"
                      style={{ width: '100%', boxSizing: 'border-box', padding: '10px 12px', borderRadius: 10, border: '1px solid #b7c8b6', fontSize: 14, fontFamily: 'inherit', outline: 'none' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: 13.5, fontWeight: 800, marginBottom: 6 }}>
                      माप
                    </label>
                    <select
                      value={unit}
                      onChange={(e) => setUnit(e.target.value)}
                      style={{ width: '100%', padding: '10px 12px', borderRadius: 10, border: '1px solid #b7c8b6', fontSize: 14, fontFamily: 'inherit', background: '#ffffff' }}
                    >
                      <option value="किलो">किलो</option>
                      <option value="क्विंटल">क्विंटल</option>
                      <option value="क्रेट">क्रेट</option>
                      <option value="नग">नग</option>
                      <option value="टन">टन</option>
                      <option value="लीटर">लीटर</option>
                      <option value="बोरी">बोरी</option>
                      <option value="दर्जन">दर्जन</option>
                      <option value="एकड़">एकड़</option>
                      <option value="गुंठा">गुंठा</option>
                      <option value="ग्राम">ग्राम</option>
                      <option value="ट्रे">ट्रे</option>
                      <option value="गट्ठर">गट्ठर</option>
                      <option value="पेटी">पेटी</option>
                      <option value="घंटा">घंटा</option>
                      <option value="दिन">दिन</option>
                    </select>
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: 13.5, fontWeight: 800, marginBottom: 2 }}>
                    हर मात्रा का भाव <span style={{ fontWeight: 500, color: '#647467' }}>चाहें तो</span>
                  </div>
                  <div style={{ fontSize: 12, color: '#556457', marginBottom: 10 }}>
                    हर मात्रा के लिए भाव लिखें। 3 मात्राओं तक जोड़ें।
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {priceTiers.map((tier, idx) => (
                      <div key={idx} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                        <div>
                          <label style={{ display: 'block', fontSize: 12, fontWeight: 700, marginBottom: 4 }}>
                            मात्रा {idx + 1}
                          </label>
                          <input
                            type="number"
                            value={tier.qty}
                            onChange={(e) => {
                              const next = [...priceTiers];
                              next[idx] = { ...next[idx], qty: e.target.value };
                              setPriceTiers(next);
                            }}
                            placeholder="जैसे: 10"
                            style={{ width: '100%', boxSizing: 'border-box', padding: '10px 12px', borderRadius: 10, border: '1px solid #b7c8b6', fontSize: 14, fontFamily: 'inherit' }}
                          />
                        </div>
                        <div>
                          <label style={{ display: 'block', fontSize: 12, fontWeight: 700, marginBottom: 4 }}>
                            भाव {idx + 1} (₹)
                          </label>
                          <input
                            type="number"
                            value={tier.rate}
                            onChange={(e) => {
                              const next = [...priceTiers];
                              next[idx] = { ...next[idx], rate: e.target.value };
                              setPriceTiers(next);
                              if (idx === 0) setPrice(e.target.value);
                            }}
                            placeholder="₹ 1000"
                            style={{ width: '100%', boxSizing: 'border-box', padding: '10px 12px', borderRadius: 10, border: '1px solid #b7c8b6', fontSize: 14, fontFamily: 'inherit' }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  {priceTiers.length < 3 && (
                    <button
                      type="button"
                      onClick={() => setPriceTiers((p) => [...p, { qty: '', rate: '' }])}
                      style={{
                        marginTop: 10,
                        padding: '8px 14px',
                        borderRadius: 10,
                        border: '1.5px solid #087d28',
                        background: '#ffffff',
                        color: '#087d28',
                        fontWeight: 800,
                        fontSize: 12.5,
                        cursor: 'pointer',
                        fontFamily: 'inherit',
                      }}
                    >
                      + एक और भाव जोड़ें
                    </button>
                  )}
                </div>

                {totalQty && (
                  <div style={{ background: '#eaf5e9', borderRadius: 10, padding: '10px 14px', fontSize: 13, fontWeight: 700, color: '#075b20' }}>
                    सबसे छोटा ऑर्डर: {totalQty} {unit}
                  </div>
                )}

                <div>
                  <label style={{ display: 'block', fontSize: 13.5, fontWeight: 800, marginBottom: 8 }}>
                    कब तक चाहिए
                  </label>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 10 }}>
                    {['आज', 'कल', 'तारीख चुनें'].map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setWhenNeeded(opt)}
                        style={{
                          padding: '7px 16px',
                          borderRadius: 999,
                          border: whenNeeded === opt ? '1.5px solid #087d28' : '1px solid #d5e0d4',
                          background: whenNeeded === opt ? '#eaf5e9' : '#ffffff',
                          color: whenNeeded === opt ? '#075b20' : '#222222',
                          fontWeight: 700,
                          fontSize: 13,
                          cursor: 'pointer',
                          fontFamily: 'inherit',
                        }}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                  {whenNeeded === 'तारीख चुनें' && (
                    <input
                      type="date"
                      value={availableDate}
                      onChange={(e) => setAvailableDate(e.target.value)}
                      style={{ width: '100%', boxSizing: 'border-box', padding: '10px 12px', borderRadius: 10, border: '1px solid #b7c8b6', fontSize: 14, fontFamily: 'inherit' }}
                    />
                  )}
                </div>
              </div>
            )}

            {step === 4 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <h2 style={{ fontSize: 20, fontWeight: 900, margin: 0 }}>जगह और प्लान</h2>

                <div>
                  <label style={{ display: 'block', fontSize: 13.5, fontWeight: 800, marginBottom: 6 }}>
                    {postType === 'खरीदें' ? 'डिलीवरी की जगह' : 'आपकी जगह'}
                  </label>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, padding: '12px 14px', borderRadius: 12, border: '1px solid #b7c8b6', background: '#ffffff' }}>
                    <strong style={{ fontSize: 14, color: '#151515' }}>📍 {city || 'अपना शहर चुनें'}</strong>
                    <button
                      type="button"
                      onClick={() => setEditingCity(true)}
                      style={{ background: 'transparent', border: 'none', color: '#087d28', fontWeight: 800, fontSize: 13, cursor: 'pointer', fontFamily: 'inherit' }}
                    >
                      बदलें
                    </button>
                  </div>
                  <div style={{ fontSize: 12, color: '#647467', marginTop: 6 }}>
                    लोगों को सिर्फ़ गांव और दूरी दिखती है। आपका पूरा पता कभी नहीं दिखाया जाता।
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: 13.5, fontWeight: 800, marginBottom: 6 }}>
                    मोबाइल नंबर
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    style={{ width: '100%', boxSizing: 'border-box', padding: '10px 12px', borderRadius: 10, border: '1px solid #b7c8b6', fontSize: 14, fontFamily: 'inherit' }}
                  />
                </div>

                <div>
                  <div style={{ fontSize: 13.5, fontWeight: 800, marginBottom: 8 }}>प्लान चुनें</div>
                  <div style={{ padding: 14, borderRadius: 12, border: '2px solid #087d28', background: '#eaf5e9' }}>
                    <strong style={{ fontSize: 14.5, color: '#075b20' }}>मुफ़्त</strong>
                    <div style={{ fontSize: 12.5, color: '#3b543e', margin: '2px 0 6px' }}>सामान्य नतीजों में दिखेगी।</div>
                    <strong style={{ fontSize: 15, color: '#151515' }}>मुफ़्त</strong>
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: 13.5, fontWeight: 800, marginBottom: 8 }}>आपकी पोस्ट कितने दिन दिखे?</div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: 10 }}>
                    {[3, 7, 15, 30].map((d) => {
                      const active = duration === d;
                      return (
                        <button
                          key={d}
                          type="button"
                          onClick={() => setDuration(d)}
                          style={{
                            padding: 12,
                            borderRadius: 12,
                            border: active ? '2px solid #087d28' : '1px solid #d5e0d4',
                            background: active ? '#eaf5e9' : '#ffffff',
                            textAlign: 'left',
                            cursor: 'pointer',
                            fontFamily: 'inherit',
                          }}
                        >
                          <div style={{ fontSize: 14, fontWeight: 800, color: '#151515' }}>{d} दिन</div>
                          <div style={{ fontSize: 11.5, color: '#647467', margin: '2px 0 6px' }}>सीधे {d} दिन तक</div>
                          <strong style={{ fontSize: 13, color: '#075b20' }}>मुफ़्त</strong>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div style={{ background: '#eff3ee', borderRadius: 12, padding: 14, fontSize: 13 }}>
                  <div style={{ fontWeight: 700, color: '#1f2e21', paddingBottom: 8, marginBottom: 8, borderBottom: '1px solid #d5e0d4' }}>
                    सीधे {duration} दिन तक आपकी पोस्ट दिखेगी
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, color: '#151515' }}>
                    <span>कुल</span>
                    <span style={{ color: '#087d28' }}>मुफ़्त</span>
                  </div>
                  <div style={{ fontSize: 11.5, color: '#647467', marginTop: 4 }}>
                    ख़त्म होने पर हम बताएँगे, ताकि आप उसे फिर से चालू कर सकें।
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div
              style={{
                display: 'flex',
                justifyContent: step === 1 ? 'flex-end' : 'space-between',
                marginTop: 22,
                paddingTop: 14,
                borderTop: '1px solid #e4eae2',
              }}
            >
              {step > 1 && (
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.max(1, s - 1))}
                  style={{
                    padding: '10px 20px',
                    borderRadius: 10,
                    border: '1px solid #d5e0d4',
                    background: '#ffffff',
                    color: '#222222',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  &larr; पिछला
                </button>
              )}
              {step < 4 ? (
                <button
                  type="button"
                  onClick={() => {
                    if (step === 1) {
                      if (!postType) {
                        alert('कृपया चुनें कि आप क्या पोस्ट कर रहे हैं');
                        return;
                      }
                      if (!category) {
                        alert('कृपया एक श्रेणी चुनें');
                        return;
                      }
                      if (activeCatObj?.subcategories?.length > 0 && !subcategory) {
                        alert('कृपया एक उपश्रेणी चुनें');
                        return;
                      }
                    }
                    if (step === 2) {
                      if (!title?.trim()) {
                        alert('कृपया शीर्षक / नाम दर्ज करें');
                        return;
                      }
                    }
                    if (step === 3) {
                      if (!location?.trim()) {
                        alert('कृपया स्थान (शहर / राज्य) दर्ज करें');
                        return;
                      }
                    }
                    setStep((s) => Math.min(4, s + 1));
                  }}
                  style={{
                    padding: '10px 24px',
                    borderRadius: 10,
                    border: 'none',
                    background: '#087d28',
                    color: '#ffffff',
                    fontWeight: 800,
                    cursor: 'pointer',
                  }}
                >
                  आगे &rarr;
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setSubmitted(true)}
                  style={{
                    padding: '10px 24px',
                    borderRadius: 10,
                    border: 'none',
                    background: '#087d28',
                    color: '#ffffff',
                    fontWeight: 800,
                    cursor: 'pointer',
                  }}
                >
                  मुफ़्त पोस्ट करें ✓
                </button>
              )}
            </div>
          </div>

          {/* Right Live Preview Card */}
          <div
            style={{
              minWidth: 0,
              position: 'sticky',
              top: 16,
              border: '1.5px dashed #b9d4b7',
              borderRadius: 18,
              padding: 16,
              background: '#f2f7f1',
            }}
          >
            <div
              style={{
                fontSize: 13.5,
                fontWeight: 800,
                color: '#1b381f',
                marginBottom: 12,
                display: 'flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <span>👁️</span> दूसरों को आपकी पोस्ट ऐसी दिखेगी
            </div>

            <div
              style={{
                background: '#ffffff',
                borderRadius: 14,
                overflow: 'hidden',
                border: '1px solid #d5e0d4',
                boxShadow: '0 6px 18px rgba(15,45,20,0.06)',
              }}
            >
              <div
                style={{
                  position: 'relative',
                  height: 220,
                  background: '#eaf5e9',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {photoPreview ? (
                  <img
                    src={photoPreview}
                    alt="प्रीव्यू"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                ) : (
                  <span style={{ fontSize: 52 }}>{activeTypeObj.icon}</span>
                )}
                <span
                  style={{
                    position: 'absolute',
                    bottom: 10,
                    left: 10,
                    background: '#087d28',
                    color: '#ffffff',
                    fontSize: 11.5,
                    fontWeight: 800,
                    padding: '4px 10px',
                    borderRadius: 6,
                  }}
                >
                  {activeTypeObj.badge}
                </span>
                <span
                  style={{
                    position: 'absolute',
                    top: 10,
                    right: 10,
                    width: 32,
                    height: 32,
                    borderRadius: 999,
                    background: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 16,
                  }}
                >
                  ♡
                </span>
              </div>

              <div style={{ padding: 14 }}>
                <div style={{ fontSize: 11.5, fontWeight: 700, color: '#087d28', marginBottom: 4 }}>
                  {category}
                  {subcategory ? ` • ${subcategory}` : ''}
                  {variety ? ` • ${variety}` : ''}
                </div>
                <div style={{ fontSize: 15, fontWeight: 800, color: '#151515', marginBottom: 4 }}>
                  {title || 'आपका शीर्षक यहां दिखेगा'}
                </div>
                <div style={{ fontSize: 14, fontWeight: 700, color: '#087d28', marginBottom: 4 }}>
                  {price ? `₹${price} / ${unit}` : 'भाव फ़ोन पर पूछें'}
                </div>
                {description && (
                  <div style={{ fontSize: 12, color: '#4c5c4e', marginBottom: 6, lineHeight: 1.4 }}>
                    {description}
                  </div>
                )}
                <div style={{ fontSize: 12.5, color: '#556457', marginBottom: 14 }}>
                  📍 {city || 'अपना स्थान चुनें'}
                  {availableDate ? ` • 📅 ${availableDate}` : ''}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr auto', gap: 8 }}>
                  <button
                    type="button"
                    style={{
                      padding: '9px 10px',
                      borderRadius: 8,
                      border: 'none',
                      background: '#087d28',
                      color: '#ffffff',
                      fontWeight: 800,
                      fontSize: 13,
                      cursor: 'pointer',
                    }}
                  >
                    कॉल
                  </button>
                  <button
                    type="button"
                    style={{
                      padding: '9px 10px',
                      borderRadius: 8,
                      border: 'none',
                      background: '#0f7a3d',
                      color: '#ffffff',
                      fontWeight: 800,
                      fontSize: 13,
                      cursor: 'pointer',
                    }}
                  >
                    WhatsApp
                  </button>
                  <button
                    type="button"
                    style={{
                      padding: '9px 11px',
                      borderRadius: 8,
                      border: '1px solid #d5e0d4',
                      background: '#ffffff',
                      cursor: 'pointer',
                    }}
                  >
                    ↗
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* स्थान बदलें Modal (with live GPS location) */}
      {editingCity && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1200,
            background: 'rgba(0,0,0,0.45)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 16,
          }}
        >
          <div
            style={{
              width: '100%',
              maxWidth: 440,
              background: '#ffffff',
              borderRadius: 18,
              padding: 20,
              boxShadow: '0 20px 50px rgba(0,0,0,0.2)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
              <strong style={{ fontSize: 18, color: '#151515' }}>स्थान बदलें</strong>
              <button
                type="button"
                onClick={() => setEditingCity(false)}
                style={{ background: 'transparent', border: 'none', fontSize: 18, cursor: 'pointer', color: '#444' }}
              >
                ✕
              </button>
            </div>

            <div style={{ background: '#eaf5e9', border: '1px solid #087d28', borderRadius: 12, padding: '12px 14px', marginBottom: 12 }}>
              <div style={{ fontSize: 12, color: '#3b5a3e', marginBottom: 2 }}>📍 आपका अभी का स्थान</div>
              <strong style={{ fontSize: 15, color: '#0e3814' }}>{city}</strong>
            </div>

            <button
              type="button"
              onClick={handleUseMyLocation}
              disabled={locLoading}
              style={{
                width: '100%',
                padding: '12px 14px',
                borderRadius: 12,
                border: '1.5px solid #087d28',
                background: '#ffffff',
                color: '#087d28',
                fontWeight: 800,
                fontSize: 14,
                cursor: locLoading ? 'wait' : 'pointer',
                marginBottom: 14,
                fontFamily: 'inherit',
              }}
            >
              {locLoading ? '⏳ लोकेशन खोजी जा रही है...' : '🎯 मेरा स्थान इस्तेमाल करें'}
            </button>

            <label style={{ display: 'block', fontSize: 13, fontWeight: 800, marginBottom: 6 }}>
              अपना गांव या शहर खोजें
            </label>
            <div style={{ display: 'flex', gap: 8 }}>
              <input
                type="text"
                value={locSearch}
                onChange={(e) => setLocSearch(e.target.value)}
                placeholder="गांव या शहर"
                style={{
                  flex: 1,
                  padding: '10px 12px',
                  borderRadius: 10,
                  border: '1px solid #b7c8b6',
                  fontSize: 14,
                  fontFamily: 'inherit',
                  outline: 'none',
                }}
              />
              <button
                type="button"
                onClick={() => {
                  if (locSearch.trim()) {
                    setCity(locSearch.trim());
                    setLocSearch('');
                  }
                  setEditingCity(false);
                }}
                style={{
                  padding: '10px 16px',
                  borderRadius: 10,
                  border: 'none',
                  background: '#087d28',
                  color: '#ffffff',
                  fontWeight: 800,
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                }}
              >
                सेव
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
