import { useState } from 'react';
import Footer from './Footer.jsx';

export default function ProductDetailPage({ product, categoryTitle, onBack, lang = 'hi' }) {
  const postId = product?.id || product?.title || product?.name || '';
  const [saved, setSaved] = useState(() => {
    try {
      const list = JSON.parse(localStorage.getItem('kb_saved_posts') || '[]');
      return list.some((p) => p.id === postId);
    } catch {
      return false;
    }
  });
  const [fullScreen, setFullScreen] = useState(false);
  const [toast, setToast] = useState('');

  if (!product) return null;

  const isHi = lang === 'hi';
  const isRent = product.badge === 'किराये पर' || product.badge === 'किराए के लिए' || product.badgeType === 'rent';
  const title = product.name || product.title || (isHi ? 'खेती बाज़ार पोस्ट' : 'Kheti Bazar Listing');
  const location = product.location || (isHi ? 'सीहोर, मध्य प्रदेश' : 'Sehore, Madhya Pradesh');
  const priceText = product.price || (isHi ? 'भाव फ़ोन पर पूछें' : 'Price on call');
  const unitText = product.unit || '';
  const minOrder = product.minOrder || (isHi ? '5 क्विंटल' : '5 Quintal');
  const sellerName = product.seller || (isHi ? 'महेश नागर' : 'Mahesh Nagar');
  const sellerPhone = product.phone || '+91 98765 43210';
  const sellerInitials = sellerName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const description =
    product.description ||
    (isRent
      ? isHi
        ? 'यह कृषि मशीनरी पूरी तरह चालू और अच्छी स्थिति में है। समय पर खेत तक पहुंचाई जाती है। अनुभवी ड्राइवर उपलब्ध है। अधिक जानकारी या बुकिंग के लिए सीधे कॉल या WhatsApp करें।'
        : 'This farm machinery is in excellent working condition and delivered to your farm on time. Experienced operator available. Call or WhatsApp directly for booking.'
      : isHi
      ? 'सीधे खेत से तैयार, ताज़ी और ग्रेड-A गुणवत्ता की उपज। बिना किसी बिचौलिए के उचित दाम पर उपलब्ध। थोक और नियमित खरीदारों का स्वागत है। माल देखकर ही सौदा पक्का करें।'
      : 'Fresh, Grade-A quality produce directly from the farm. Available at fair prices with no middlemen. Bulk and regular buyers welcome. Inspect the quality before finalizing the deal.');

  const showToast = (msg) => {
    setToast(msg);
    window.clearTimeout(window.__kbDetailToast);
    window.__kbDetailToast = window.setTimeout(() => setToast(''), 2500);
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard?.writeText(window.location.href);
    } catch {
      // ignore clipboard errors in restricted contexts
    }
    showToast(isHi ? 'लिंक कॉपी हो गया!' : 'Link copied!');
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#f3f7f2',
        color: '#141d15',
        fontFamily: "'Noto Sans Devanagari', 'Inter', sans-serif",
        paddingBottom: 48,
      }}
    >
      {/* Top Bar */}
      <div
        style={{
          background: '#ffffff',
          borderBottom: '1px solid #e1eae0',
          padding: '12px 4%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          position: 'sticky',
          top: 0,
          zIndex: 20,
          marginBottom: 20,
        }}
      >
        <button
          type="button"
          onClick={onBack}
          style={{
            background: '#eaf5e9',
            border: '1px solid #c9e3c6',
            color: '#087d28',
            fontSize: 13.5,
            fontWeight: 800,
            cursor: 'pointer',
            padding: '7px 16px',
            borderRadius: 999,
            fontFamily: 'inherit',
          }}
        >
          &larr; {isHi ? 'वापस जाएं' : 'Back'}
        </button>
        <span style={{ fontSize: 13, fontWeight: 700, color: '#556457' }}>
          {isHi ? 'खेती बाज़ार • पोस्ट विवरण' : 'Kheti Bazar • Post Details'}
        </span>
      </div>

      {/* Main Content Card */}
      <div style={{ maxWidth: 1140, margin: '0 auto', padding: '0 20px' }}>
        <div
          style={{
            background: '#ffffff',
            borderRadius: 22,
            border: '1px solid #dfe8dd',
            padding: 24,
            boxShadow: '0 12px 34px rgba(15, 55, 22, 0.06)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: 28,
            alignItems: 'start',
          }}
        >
          {/* Left Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div
              style={{
                position: 'relative',
                borderRadius: 18,
                overflow: 'hidden',
                background: '#eaf5e9',
                border: '1px solid #e2ebe1',
              }}
            >
              <img
                src={product.image}
                alt={title}
                style={{ width: '100%', height: 370, objectFit: 'cover', display: 'block' }}
              />
              <button
                type="button"
                onClick={() => setFullScreen(true)}
                style={{
                  position: 'absolute',
                  top: 12,
                  right: 12,
                  background: 'rgba(255,255,255,0.94)',
                  border: '1px solid #d5e0d4',
                  borderRadius: 999,
                  padding: '6px 12px',
                  fontSize: 12,
                  fontWeight: 700,
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                }}
              >
                ⛶ {isHi ? 'पूरी स्क्रीन पर खोलें' : 'Fullscreen'}
              </button>
              <span
                style={{
                  position: 'absolute',
                  bottom: 12,
                  left: 12,
                  background: isRent ? '#1d4ed8' : '#087d28',
                  color: '#ffffff',
                  fontSize: 12.5,
                  fontWeight: 800,
                  padding: '6px 13px',
                  borderRadius: 999,
                  boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
                }}
              >
                {isRent
                  ? isHi ? '🚜 किराये पर' : '🚜 For Rent'
                  : isHi ? '🏷️ बिक्री के लिए' : '🏷️ For Sale'}
              </span>
            </div>

            {/* Description Card */}
            <div
              style={{
                background: '#f7faf6',
                border: '1px solid #e1eae0',
                borderRadius: 16,
                padding: '14px 16px',
              }}
            >
              <h2 style={{ fontSize: 15, fontWeight: 800, margin: '0 0 8px', color: '#152417' }}>
                📝 {isHi ? 'पोस्ट का विवरण' : 'Description'}
              </h2>
              <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.65, color: '#334536' }}>
                {description}
              </p>
            </div>

            {/* Info Grid */}
            <div>
              <h2 style={{ fontSize: 15.5, fontWeight: 800, margin: '0 0 10px', color: '#152417' }}>
                📄 {isHi ? 'जानकारी देखें' : 'Details'}
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(145px, 1fr))', gap: 10 }}>
                {[
                  { label: isHi ? 'उपलब्ध' : 'Available', value: minOrder },
                  { label: isHi ? 'कब से तैयार' : 'Ready From', value: isHi ? 'आज से उपलब्ध' : 'Available Today' },
                  { label: isHi ? 'जगह' : 'Location', value: location },
                  { label: isHi ? 'श्रेणी' : 'Category', value: categoryTitle || product.type || (isHi ? 'अनाज' : 'Grains') },
                  { label: isHi ? 'उप-श्रेणी' : 'Sub-category', value: product.type || (isHi ? 'ग्रेड A' : 'Grade A') },
                  { label: isHi ? 'फ़ोन करने का समय' : 'Call Time', value: isHi ? 'कभी भी' : 'Anytime' },
                ].map((info) => (
                  <div
                    key={info.label}
                    style={{
                      background: '#f7faf6',
                      border: '1px solid #e1eae0',
                      borderRadius: 12,
                      padding: '10px 12px',
                    }}
                  >
                    <div style={{ fontSize: 11.5, color: '#617163', marginBottom: 2 }}>{info.label}</div>
                    <strong style={{ fontSize: 13.5, color: '#141d15' }}>{info.value}</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div>
              <div style={{ fontSize: 12, fontWeight: 800, color: '#087d28', marginBottom: 4 }}>
                {categoryTitle || product.type || (isHi ? 'खेती बाज़ार' : 'Kheti Bazar')}
              </div>
              <h1 style={{ fontSize: 27, fontWeight: 900, color: '#111b12', margin: '0 0 8px', lineHeight: 1.25 }}>
                {title}
              </h1>
              <div style={{ fontSize: 13.5, color: '#475949', marginBottom: 6 }}>
                📍 {location} &bull; {isHi ? 'आपसे 12 km • पोस्ट किया आज' : '12 km away • Posted Today'}
              </div>
              <div style={{ display: 'flex', gap: 14, fontSize: 12.5, color: '#5c6e5e', fontWeight: 600 }}>
                <span>👁 {isHi ? '34 व्यू' : '34 Views'}</span>
                <span>📞 {isHi ? '1 कॉल' : '1 Call'}</span>
                <span>💬 {isHi ? '0 संदेश' : '0 Messages'}</span>
              </div>
            </div>

            {/* Price Card */}
            <div
              style={{
                background: 'linear-gradient(135deg, #f1faf0 0%, #e5f4e4 100%)',
                border: '1px solid #c5e1c3',
                borderRadius: 16,
                padding: '14px 16px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <strong style={{ fontSize: 13.5, color: '#1a381d' }}>🏷️ {isHi ? 'भाव' : 'Price'}</strong>
                <span
                  style={{
                    background: '#ffffff',
                    color: '#087d28',
                    fontSize: 11.5,
                    fontWeight: 800,
                    padding: '3px 10px',
                    borderRadius: 999,
                    border: '1px solid #b8dbb5',
                  }}
                >
                  ✓ {isHi ? 'मोलभाव हो सकता है' : 'Negotiable'}
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8, flexWrap: 'wrap' }}>
                <span style={{ fontSize: 13, fontWeight: 700, color: '#3b573e' }}>{isHi ? `न्यूनतम: ${minOrder}` : `Min: ${minOrder}`}</span>
                <strong style={{ fontSize: 26, fontWeight: 900, color: '#075b20' }}>
                  {priceText}{' '}
                  <span style={{ fontSize: 13, fontWeight: 600, color: '#445e47' }}>{unitText}</span>
                </strong>
              </div>
              {Array.isArray(product.priceTiers) && product.priceTiers.length > 0 && (
                <div style={{ marginTop: 12, paddingTop: 10, borderTop: '1px solid #d5e0d4', display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <div style={{ fontSize: 12, fontWeight: 800, color: '#2f5d34' }}>
                    {isHi ? 'मात्रा के अनुसार भाव:' : 'Quantity-wise Pricing:'}
                  </div>
                  {product.priceTiers.slice(0, 3).map((tier, idx) => (
                    <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, background: '#f5faf4', padding: '6px 10px', borderRadius: 8 }}>
                      <span style={{ fontWeight: 700, color: '#1b241c' }}>{tier.qty || tier.quantity}</span>
                      <strong style={{ color: '#087d28' }}>₹{tier.price}</strong>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Seller Card */}
            <div
              style={{
                background: '#ffffff',
                border: '1px solid #dce6db',
                borderRadius: 16,
                padding: 16,
                boxShadow: '0 4px 14px rgba(15,45,20,0.04)',
              }}
            >
              <div style={{ fontSize: 13.5, fontWeight: 800, color: '#1d2e20', marginBottom: 12 }}>
                {isRent
                  ? isHi ? 'मालिक से संपर्क करें' : 'Contact Owner'
                  : isHi ? 'बेचने वाले से संपर्क करें' : 'Contact Seller'}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginBottom: 12, flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 999,
                      background: 'linear-gradient(135deg, #087d28, #075b20)',
                      color: '#ffffff',
                      fontWeight: 900,
                      fontSize: 15,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {sellerInitials}
                  </div>
                  <div>
                    <strong style={{ display: 'block', fontSize: 15, color: '#151515' }}>{sellerName}</strong>
                    <span style={{ fontSize: 12, color: '#087d28', fontWeight: 700 }}>
                      ✓ {isHi ? 'सत्यापित सदस्य' : 'Verified Member'}
                    </span>
                  </div>
                </div>
                <span style={{ fontSize: 12.5, fontWeight: 800, color: '#152417', background: '#f2f6f1', padding: '6px 10px', borderRadius: 8 }}>
                  {sellerPhone}
                </span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <a
                  href={`tel:${sellerPhone.replace(/\s+/g, '')}`}
                  onClick={() => showToast(isHi ? 'कॉल शुरू हो रही है...' : 'Calling seller...')}
                  style={{
                    height: 44,
                    borderRadius: 12,
                    border: 'none',
                    background: '#087d28',
                    color: '#ffffff',
                    fontWeight: 800,
                    fontSize: 14,
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textDecoration: 'none',
                  }}
                >
                  📞 {isHi ? 'कॉल करें' : 'Call'}
                </a>
                <a
                  href={`https://wa.me/${sellerPhone.replace(/[^\d]/g, '')}?text=${encodeURIComponent(
                    isHi ? `नमस्ते, मुझे "${title}" के बारे में जानकारी चाहिए।` : `Hi, I am interested in "${title}".`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    height: 44,
                    borderRadius: 12,
                    border: 'none',
                    background: '#0f7a3d',
                    color: '#ffffff',
                    fontWeight: 800,
                    fontSize: 14,
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textDecoration: 'none',
                  }}
                >
                  💬 WhatsApp
                </a>
              </div>
            </div>

            {/* Save & Share */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <button
                type="button"
                onClick={() => {
                  const next = !saved;
                  setSaved(next);
                  try {
                    const list = JSON.parse(localStorage.getItem('kb_saved_posts') || '[]');
                    const updated = next
                      ? [{ id: postId, title, price: `${priceText} ${unitText}`.trim(), location, image: product.image }, ...list.filter((p) => p.id !== postId)]
                      : list.filter((p) => p.id !== postId);
                    localStorage.setItem('kb_saved_posts', JSON.stringify(updated));
                    if (next) {
                      const notifs = JSON.parse(localStorage.getItem('kb_notifications') || '[]');
                      notifs.unshift({
                        id: String(Date.now()),
                        title: isHi ? '♥ पोस्ट सेव की गई' : '♥ Post Saved',
                        desc: isHi ? `आपने "${title}" को सेव किया।` : `You saved "${title}".`,
                        time: isHi ? 'अभी-अभी' : 'Just now',
                      });
                      localStorage.setItem('kb_notifications', JSON.stringify(notifs.slice(0, 50)));
                    }
                  } catch {}
                  showToast(
                    next
                      ? isHi ? 'पोस्ट सेव हो गई! प्रोफ़ाइल में देखें।' : 'Post saved! View in Profile.'
                      : isHi ? 'सेव से हटा दिया गया' : 'Removed from saved'
                  );
                }}
                style={{
                  padding: '10px 14px',
                  borderRadius: 12,
                  border: '1px solid #c5dfc2',
                  background: saved ? '#eaf5e9' : '#ffffff',
                  color: '#087d28',
                  fontWeight: 800,
                  fontSize: 13.5,
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                }}
              >
                {saved
                  ? isHi ? '♥ सेव हो गया' : '♥ Saved'
                  : isHi ? '♡ सेव करें' : '♡ Save'}
              </button>
              <button
                type="button"
                onClick={handleShare}
                style={{
                  padding: '10px 14px',
                  borderRadius: 12,
                  border: '1px solid #d5e0d4',
                  background: '#ffffff',
                  color: '#222222',
                  fontWeight: 700,
                  fontSize: 13.5,
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                }}
              >
                ↗ {isHi ? 'शेयर करें' : 'Share'}
              </button>
            </div>

            {/* Safety Notice */}
            <div
              style={{
                background: '#eef5fc',
                border: '1px solid #d1e2f4',
                borderRadius: 12,
                padding: '11px 14px',
                fontSize: 12.5,
                color: '#1b3550',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 10,
              }}
            >
              <span>
                <strong>
                  🛡️ {isHi ? 'पैसे देने से पहले माल जांचें।' : 'Inspect goods before paying.'}
                </strong>
              </span>
              <span style={{ fontWeight: 700, color: '#087d28', whiteSpace: 'nowrap' }}>
                {isHi ? 'नियम पढ़ें' : 'Safety Tips'} &rsaquo;
              </span>
            </div>

            {/* Report & Block */}
            <div style={{ display: 'flex', gap: 16, fontSize: 12, color: '#617163' }}>
              <button
                type="button"
                onClick={() => showToast(isHi ? 'शिकायत दर्ज की गई' : 'Report submitted')}
                style={{ background: 'none', border: 'none', color: '#617163', cursor: 'pointer', fontFamily: 'inherit' }}
              >
                🚩 {isHi ? 'शिकायत करें' : 'Report'}
              </button>
              <button
                type="button"
                onClick={() => {
                  const sellerName = product.seller || product.author || (isHi ? 'किसान विक्रेता' : 'Kisan Seller');
                  const blocked = JSON.parse(localStorage.getItem('kb_blocked_users') || '[]');
                  if (!blocked.some((u) => u.name === sellerName)) {
                    blocked.unshift({
                      name: sellerName,
                      location: product.location || '',
                      phone: product.phone || '',
                      blockedAt: new Date().toLocaleDateString(),
                    });
                    localStorage.setItem('kb_blocked_users', JSON.stringify(blocked));
                  }
                  showToast(isHi ? `${sellerName} को ब्लॉक किया गया` : `${sellerName} blocked`);
                }}
                style={{ background: 'none', border: 'none', color: '#617163', cursor: 'pointer', fontFamily: 'inherit' }}
              >
                ⊘ {isHi ? 'ब्लॉक करें' : 'Block'}
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer lang={lang} onNotify={showToast} />

      {/* Toast */}
      {toast && (
        <div
          style={{
            position: 'fixed',
            bottom: 24,
            left: '50%',
            transform: 'translateX(-50%)',
            background: '#141d15',
            color: '#ffffff',
            padding: '10px 20px',
            borderRadius: 999,
            fontSize: 13.5,
            fontWeight: 700,
            boxShadow: '0 8px 24px rgba(0,0,0,0.22)',
            zIndex: 1400,
          }}
        >
          {toast}
        </div>
      )}

      {/* Fullscreen Photo Modal */}
      {fullScreen && (
        <div
          onClick={() => setFullScreen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1300,
            background: 'rgba(0,0,0,0.9)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
            cursor: 'zoom-out',
          }}
        >
          <img src={product.image} alt={title} style={{ maxWidth: '100%', maxHeight: '90vh', borderRadius: 14 }} />
        </div>
      )}
    </div>
  );
}
