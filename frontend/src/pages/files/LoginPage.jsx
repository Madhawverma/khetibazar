import { useState, useEffect, useRef } from 'react';
import '../style/LoginPage.css';

export default function LoginPage({ onBack, onSuccess }) {
  const [lang, setLang] = useState('en');
  const [tab, setTab] = useState('login');
  const [method, setMethod] = useState('otp');
  const [phone, setPhone] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [timer, setTimer] = useState(30);
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [regName, setRegName] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regTerms, setRegTerms] = useState(false);
  const [forgotOpen, setForgotOpen] = useState(false);
  const [forgotInput, setForgotInput] = useState('');
  const [successOpen, setSuccessOpen] = useState(false);
  const [toast, setToast] = useState('');
  const timerRef = useRef(null);

  useEffect(() => () => clearInterval(timerRef.current), []);

  const showToast = (msg) => {
    setToast(msg);
    window.clearTimeout(window.__kbLoginToast);
    window.__kbLoginToast = window.setTimeout(() => setToast(''), 2800);
  };

  const toggleLanguage = () => {
    const next = lang === 'en' ? 'hi' : 'en';
    setLang(next);
    showToast(next === 'hi' ? 'भाषा हिन्दी में बदली गई' : 'Language switched to English');
  };

  const sendOTP = () => {
    const digits = phone.replace(/\D/g, '');
    if (digits.length !== 10) {
      showToast('Enter a valid 10-digit mobile number');
      return;
    }
    setOtpSent(true);
    setTimer(30);
    showToast(`OTP sent to +91 ${digits}!`);
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setTimer((t) => {
        if (t <= 1) {
          clearInterval(timerRef.current);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (tab === 'login' && method === 'otp') {
      const entered = otp.join('');
      if (entered !== '123456') {
        showToast('Please enter demo OTP: 123456');
        return;
      }
    }
    setSuccessOpen(true);
  };

  const handleContinue = () => {
    setSuccessOpen(false);
    if (onSuccess) onSuccess({ name: regName || 'Madhaw', initials: (regName || 'MV').slice(0, 2).toUpperCase() });
    else if (onBack) onBack();
  };

  return (
    <div className="kb-login-root">
      {/* Toast */}
      {toast && (
        <div
          style={{
            position: 'fixed',
            top: 20,
            left: '50%',
            transform: 'translateX(-50%)',
            background: '#122e22',
            color: '#fff',
            padding: '10px 18px',
            borderRadius: 14,
            fontSize: 12.5,
            fontWeight: 600,
            zIndex: 100,
            boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
          }}
        >
          {toast}
        </div>
      )}

      {/* Left Hero Panel */}
      <aside className="kb-login-hero">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 44, height: 44, borderRadius: 16, background: 'linear-gradient(135deg, #f4d58d, #d97706)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 18px rgba(0,0,0,0.2)' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#122e22" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 20h10" /><path d="M10 20c5.5-2.5.8-6.4 3-10" />
                <path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z" />
                <path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z" />
              </svg>
            </div>
            <div>
              <div style={{ fontSize: 22, fontWeight: 800, lineHeight: 1 }}>
                Kheti <span style={{ color: '#f4d58d' }}>Bazaar</span>
              </div>
              <div style={{ fontSize: 11, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'rgba(216,243,220,0.8)', marginTop: 3 }}>
                खेती बाज़ार • India
              </div>
            </div>
          </div>
          {onBack && (
            <button type="button" onClick={onBack} style={{ background: 'rgba(255,255,255,0.14)', border: '1px solid rgba(255,255,255,0.25)', color: '#fff', borderRadius: 999, padding: '6px 14px', fontSize: 12, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }}>
              ← Back
            </button>
          )}
        </div>

        <div style={{ margin: '28px 0' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 14px', borderRadius: 999, background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)', fontSize: 12, fontWeight: 600, color: '#f4d58d', marginBottom: 18 }}>
            <span style={{ width: 8, height: 8, borderRadius: 999, background: '#f4d58d' }} />
            India&apos;s Trusted Direct Farm Marketplace
          </div>
          <h1 style={{ fontSize: 'clamp(28px, 3.4vw, 44px)', fontWeight: 800, lineHeight: 1.15, margin: 0 }}>
            Fresh from the Farm <br />
            <span style={{ color: '#f4d58d' }}>to Your Table.</span>
          </h1>
          <p style={{ marginTop: 14, fontSize: 14.5, color: 'rgba(216,243,220,0.88)', maxWidth: 440, lineHeight: 1.6 }}>
            Empowering Indian farmers and wholesale buyers to connect directly with transparent mandi rates, zero middlemen, and instant digital payments.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginTop: 22 }}>
            {['✓ 100% Direct Farm Trade', '₹0 Zero Middlemen', '⚡ Instant Payments'].map((item) => (
              <div key={item} style={{ padding: '10px 12px', borderRadius: 14, background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)', fontSize: 11.5, fontWeight: 700 }}>
                {item}
              </div>
            ))}
          </div>

          <div style={{ marginTop: 24, background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 16, padding: 16, maxWidth: 420 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, fontWeight: 700, color: '#f4d58d', marginBottom: 10 }}>
              <span>● LIVE MANDI RATES • TODAY</span>
              <span style={{ color: 'rgba(216,243,220,0.75)' }}>Indore Mandi</span>
            </div>
            {[
              { name: 'Sharbati Wheat (Grade A)', sub: '142 active lots • Direct pickup', price: '₹2,940/q', trend: '+4.2% ↑' },
              { name: 'Yellow Soybean', sub: '98 active lots • Verified quality', price: '₹4,680/q', trend: '+1.8% ↑' },
              { name: 'Red Onion (Nasik)', sub: '64 active lots • Ready to dispatch', price: '₹1,850/q', trend: '+3.1% ↑' },
            ].map((row) => (
              <div key={row.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.06)', borderRadius: 12, padding: '8px 12px', border: '1px solid rgba(255,255,255,0.1)', marginTop: 8 }}>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 700 }}>{row.name}</div>
                  <div style={{ fontSize: 10, color: 'rgba(216,243,220,0.75)' }}>{row.sub}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 12, fontWeight: 800, color: '#f4d58d' }}>{row.price}</div>
                  <div style={{ fontSize: 10, fontWeight: 600, color: '#6ee7b7' }}>{row.trend}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', gap: 24, paddingTop: 18, borderTop: '1px solid rgba(255,255,255,0.15)', fontSize: 12, color: 'rgba(216,243,220,0.85)' }}>
          <div><strong style={{ fontSize: 18, color: '#fff', display: 'block' }}>50,000+</strong>Verified Farmers</div>
          <div><strong style={{ fontSize: 18, color: '#fff', display: 'block' }}>12,400+</strong>Active Buyers</div>
          <div><strong style={{ fontSize: 18, color: '#fff', display: 'block' }}>₹0</strong>Brokerage Fee</div>
        </div>
      </aside>

      {/* Right Panel */}
      <main className="kb-login-main">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <span style={{ fontSize: 12, fontWeight: 500, color: '#64748b' }}>256-bit Secure Agricultural Trade Portal</span>
          <button type="button" onClick={toggleLanguage} style={{ padding: '7px 14px', borderRadius: 999, background: '#fff', border: '1px solid #e2e8f0', color: '#1b4332', fontSize: 12, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }}>
            {lang === 'en' ? 'हिन्दी' : 'English'}
          </button>
        </div>

        <div className="kb-login-card">
          <div className="kb-login-tabs">
            <div className="kb-login-tab-pill" style={{ transform: tab === 'login' ? 'translateX(0%)' : 'translateX(calc(100% + 6px))' }} />
            <button type="button" className="kb-login-tab-btn" style={{ color: tab === 'login' ? '#122e22' : '#64748b' }} onClick={() => setTab('login')}>
              Login
            </button>
            <button type="button" className="kb-login-tab-btn" style={{ color: tab === 'register' ? '#122e22' : '#64748b' }} onClick={() => setTab('register')}>
              Register
            </button>
          </div>

          <h2 style={{ fontSize: 24, fontWeight: 800, color: '#122e22', margin: '0 0 4px' }}>
            {tab === 'login' ? 'Welcome back!' : 'Join Kheti Bazaar'}
          </h2>
          <p style={{ fontSize: 13, color: '#64748b', margin: '0 0 18px' }}>
            {tab === 'login' ? 'Sign in directly with your phone or email.' : 'Create your free farmer or buyer account.'}
          </p>

          {tab === 'login' ? (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ display: 'flex', gap: 6, padding: 4, borderRadius: 12, background: '#f2f9f4', border: '1px solid #d8f3dc' }}>
                <button type="button" onClick={() => setMethod('otp')} style={{ flex: 1, padding: 8, borderRadius: 8, border: 'none', background: method === 'otp' ? '#fff' : 'transparent', color: method === 'otp' ? '#1b4332' : '#64748b', fontSize: 12, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }}>
                  📱 Phone + OTP
                </button>
                <button type="button" onClick={() => setMethod('email')} style={{ flex: 1, padding: 8, borderRadius: 8, border: 'none', background: method === 'email' ? '#fff' : 'transparent', color: method === 'email' ? '#1b4332' : '#64748b', fontSize: 12, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }}>
                  ✉️ Email + Password
                </button>
              </div>

              {method === 'otp' ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div style={{ display: 'flex', borderRadius: 12, border: '1px solid #e2e8f0', background: '#f8fafc', overflow: 'hidden' }}>
                    <span style={{ padding: '12px 14px', fontSize: 13.5, fontWeight: 700, color: '#122e22', background: '#f1f5f9', borderRight: '1px solid #e2e8f0' }}>+91</span>
                    <input value={phone} onChange={(e) => setPhone(e.target.value)} maxLength={10} placeholder="98765 43210" style={{ flex: 1, padding: '12px 14px', border: 'none', background: 'transparent', fontSize: 14, outline: 'none', fontFamily: 'inherit' }} />
                    <button type="button" onClick={sendOTP} style={{ padding: '0 14px', border: 'none', borderLeft: '1px solid #e2e8f0', background: 'transparent', color: '#2d6a4f', fontSize: 12, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }}>
                      Send OTP
                    </button>
                  </div>
                  {otpSent && (
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 8 }}>
                        <strong>Enter 6-digit OTP (Demo: 123456)</strong>
                        <span style={{ color: '#64748b' }}>Resend in <strong style={{ color: '#2d6a4f' }}>{timer}s</strong></span>
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 8 }}>
                        {otp.map((v, i) => (
                          <input
                            key={i}
                            className="kb-otp-input"
                            maxLength={1}
                            value={v}
                            onChange={(e) => {
                              const next = [...otp];
                              next[i] = e.target.value;
                              setOtp(next);
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <input className="kb-login-input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
                  <input className="kb-login-input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
                  <button type="button" onClick={() => setForgotOpen(true)} style={{ alignSelf: 'flex-end', background: 'none', border: 'none', color: '#2d6a4f', fontSize: 12, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }}>
                    Forgot Password?
                  </button>
                </div>
              )}

              <button type="submit" className="kb-login-submit">Sign In to Kheti Bazaar →</button>
            </form>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <input className="kb-login-input" value={regName} onChange={(e) => setRegName(e.target.value)} placeholder="Full Name (e.g. Mahesh Nagar)" />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <input className="kb-login-input" maxLength={10} value={regPhone} onChange={(e) => setRegPhone(e.target.value)} placeholder="9876543210" />
                <input className="kb-login-input" type="email" value={regEmail} onChange={(e) => setRegEmail(e.target.value)} placeholder="Email Address" />
              </div>
              <input className="kb-login-input" type="password" value={regPassword} onChange={(e) => setRegPassword(e.target.value)} placeholder="Create a strong password" />
              <label style={{ display: 'flex', gap: 8, fontSize: 12, color: '#475569', alignItems: 'center' }}>
                <input type="checkbox" checked={regTerms} onChange={(e) => setRegTerms(e.target.checked)} />
                <span>I agree to Kheti Bazaar&apos;s Terms of Trade &amp; Privacy Policy.</span>
              </label>
              <button type="submit" className="kb-login-submit">Create Free Account →</button>
            </form>
          )}

          <div style={{ display: 'flex', alignItems: 'center', margin: '18px 0', gap: 10, fontSize: 11, color: '#94a3b8', fontWeight: 700, textTransform: 'uppercase' }}>
            <div style={{ flex: 1, height: 1, background: '#e2e8f0' }} />
            <span>or continue with</span>
            <div style={{ flex: 1, height: 1, background: '#e2e8f0' }} />
          </div>

          <button
            type="button"
            onClick={() => {
              const g = window.google?.accounts?.oauth2;
              if (!g) {
                showToast('Google Sign-In लोड हो रहा है, कृपया 1 सेकंड बाद पुनः प्रयास करें');
                return;
              }
              const client = g.initTokenClient({
                client_id: '97201258125-m5mgck1e0g83gbuhrhireb17t080cnpd.apps.googleusercontent.com',
                scope: 'openid email profile',
                callback: async (resp) => {
                  if (!resp?.access_token) return;
                  try {
                    const info = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
                      headers: { Authorization: `Bearer ${resp.access_token}` },
                    }).then((r) => r.json());
                    const userObj = {
                      name: info.name || 'Kisan',
                      email: info.email || '',
                      picture: info.picture || '',
                      phone: info.sub ? `g-${info.sub.slice(-10)}` : '',
                      initials: (info.name || 'KB').split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase(),
                    };
                    localStorage.setItem('kb_user', JSON.stringify(userObj));
                    try {
                      const prevProfile = JSON.parse(localStorage.getItem('kb_profile') || '{}');
                      localStorage.setItem('kb_profile', JSON.stringify({ ...prevProfile, ...userObj }));
                    } catch {}
                    const apiBase = (import.meta.env.VITE_API_URL || 'https://khetibazar.onrender.com').replace(/\/api\/?$/, '');
                    fetch(`${apiBase}/api/profile`, {
                      method: 'PUT',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({ phone: userObj.phone || userObj.email, name: userObj.name, email: userObj.email }),
                    }).catch(() => {});
                    onLoginSuccess?.(userObj);
                    setSuccessOpen(true);
                  } catch {
                    showToast('Google लॉगिन में समस्या आई');
                  }
                },
              });
              client.requestAccessToken();
            }}
            style={{ width: '100%', padding: 12, borderRadius: 12, border: '1px solid #e2e8f0', background: '#fff', color: '#334155', fontWeight: 700, fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, cursor: 'pointer', fontFamily: 'inherit' }}
          >
            Continue with Google
          </button>
        </div>

        <p style={{ textAlign: 'center', fontSize: 11, color: '#94a3b8', marginTop: 20 }}>
          © 2026 Kheti Bazaar AgriTech Pvt. Ltd. • Made with pride for Indian Agriculture
        </p>
      </main>

      {/* Forgot Password Modal */}
      {forgotOpen && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(18,46,34,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16, zIndex: 90 }}>
          <div style={{ background: '#fff', borderRadius: 24, padding: 28, maxWidth: 420, width: '100%' }}>
            <h3 style={{ margin: '0 0 8px', fontSize: 20, fontWeight: 800, color: '#122e22' }}>Reset your password</h3>
            <p style={{ fontSize: 13, color: '#64748b', margin: '0 0 16px' }}>Enter your registered mobile number or email.</p>
            <input className="kb-login-input" value={forgotInput} onChange={(e) => setForgotInput(e.target.value)} placeholder="e.g. mahesh@example.com or 9876543210" />
            <div style={{ display: 'flex', gap: 10, marginTop: 14 }}>
              <button type="button" className="kb-login-submit" onClick={() => { setForgotOpen(false); showToast('Password reset link sent!'); }}>Send Reset Link</button>
              <button type="button" onClick={() => setForgotOpen(false)} style={{ padding: '0 16px', borderRadius: 12, border: '1px solid #e2e8f0', background: '#fff', cursor: 'pointer', fontWeight: 700 }}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Success Modal */}
      {successOpen && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(18,46,34,0.55)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16, zIndex: 90 }}>
          <div style={{ background: '#fff', borderRadius: 24, padding: 28, maxWidth: 420, width: '100%', textAlign: 'center' }}>
            <div style={{ width: 56, height: 56, borderRadius: 999, background: '#d8f3dc', color: '#2d6a4f', fontSize: 28, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>✓</div>
            <h3 style={{ margin: '0 0 8px', fontSize: 22, fontWeight: 800, color: '#122e22' }}>
              {tab === 'login' ? 'Welcome back to Kheti Bazaar!' : 'Account Created Successfully!'}
            </h3>
            <p style={{ fontSize: 13.5, color: '#64748b', margin: '0 0 20px' }}>You are signed in and ready to trade fresh produce directly with zero middlemen.</p>
            <button type="button" className="kb-login-submit" onClick={handleContinue}>Explore Marketplace →</button>
          </div>
        </div>
      )}
    </div>
  );
}
