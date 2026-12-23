export default function HeroSection({
  t,
  ex,
  heroFarmer,
  features,
  KhetiLogo,
  openDropdown,
  setOpenDropdown,
  navDropdowns,
  mobileMenuOpen,
  setMobileMenuOpen,
  searchQuery,
  setSearchQuery,
  handleSearch,
  lang,
  languages,
  onLangChange,
  currentUser,
  setCurrentUser,
  userMenuOpen,
  setUserMenuOpen,
  setShowAuth,
  setShowAbout,
  setShowCreatePost,
  setShowProfile,
  notify,
}) {
  return (
    <>
      <section className="kb-hero" id="home">
        <img
          className="kb-hero-bg-img"
          src={heroFarmer}
          alt="Smiling Indian farmer holding fresh green wheat with tractor in farm field"
        />
        <div className="kb-hero-gradient" aria-hidden="true" />

        <header className="kb-navbar" onClick={(e) => e.stopPropagation()}>
          <div className="kb-nav-inner">
            <a href="#home" className="kb-brand" onClick={() => notify(t.navHome)}>
              <KhetiLogo size={40} />
              <span className="kb-brand-name">
                <span className="kb-brand-green">खेती</span> बाज़ार
              </span>
            </a>

            <ul className="kb-nav-links">
              <li className="kb-nav-item">
                <a href="#home" className="kb-nav-link active">{t.navHome}</a>
              </li>
              {Object.keys(navDropdowns).map((menu) => (
                <li key={menu} className="kb-nav-item">
                  <button
                    type="button"
                    className="kb-nav-link"
                    onClick={() => setOpenDropdown(openDropdown === menu ? null : menu)}
                    aria-expanded={openDropdown === menu}
                  >
                    {menu} ▾
                  </button>
                  {openDropdown === menu && (
                    <div className="kb-dropdown" role="menu">
                      {navDropdowns[menu].map((sub) => (
                        <button
                          key={sub}
                          type="button"
                          onClick={() => {
                            setOpenDropdown(null);
                            notify(sub);
                          }}
                        >
                          {sub}
                        </button>
                      ))}
                    </div>
                  )}
                </li>
              ))}
              <li className="kb-nav-item">
                <button type="button" className="kb-nav-link" onClick={() => setShowCreatePost(true)}>
                  {t.navCreatePost}
                </button>
              </li>
              <li className="kb-nav-item">
                <button type="button" className="kb-nav-link" onClick={() => setShowAbout(true)}>
                  {t.navAbout}
                </button>
              </li>
              <li className="kb-nav-item">
                <button type="button" className="kb-nav-link" onClick={() => notify(t.navContact)}>
                  {t.navContact}
                </button>
              </li>
            </ul>

            <div className="kb-nav-actions">
              <form className="kb-search" onSubmit={handleSearch}>
                <svg className="kb-search-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  aria-label="Search products or machinery"
                />
                <button className="kb-search-btn" type="submit" aria-label="Search">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                </button>
              </form>

              <select
                value={lang}
                onChange={(e) => onLangChange(e.target.value)}
                aria-label="Select language"
                style={{
                  background: 'rgba(255,255,255,0.18)',
                  color: '#ffffff',
                  border: '1px solid rgba(255,255,255,0.4)',
                  borderRadius: 999,
                  padding: '7px 12px',
                  fontSize: 13,
                  fontWeight: 700,
                  cursor: 'pointer',
                  outline: 'none',
                }}
              >
                {languages.map((l) => (
                  <option key={l.code} value={l.code} style={{ color: '#141d15', background: '#ffffff' }}>
                    🌐 {l.label}
                  </option>
                ))}
              </select>

              {currentUser ? (
                <div style={{ position: 'relative' }}>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setUserMenuOpen((v) => !v);
                    }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      background: '#ffffff',
                      color: '#141d15',
                      border: '1.5px solid #d5e2d5',
                      borderRadius: 999,
                      padding: '4px 12px 4px 5px',
                      fontSize: 13.5,
                      fontWeight: 700,
                      cursor: 'pointer',
                      fontFamily: 'inherit',
                    }}
                  >
                    <span
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: 999,
                        background: '#f7e5d8',
                        color: '#2c1e16',
                        fontSize: 11.5,
                        fontWeight: 800,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {currentUser.initials}
                    </span>
                    <span>{currentUser.name}</span>
                    <span style={{ fontSize: 11, color: '#4d5d4f' }}>⌄</span>
                  </button>

                  {userMenuOpen && (
                    <div
                      onClick={(e) => e.stopPropagation()}
                      style={{
                        position: 'absolute',
                        top: 'calc(100% + 8px)',
                        right: 0,
                        width: 220,
                        background: '#ffffff',
                        borderRadius: 16,
                        border: '1px solid #e1e8e0',
                        boxShadow: '0 14px 36px rgba(12, 34, 16, 0.16)',
                        padding: '8px 6px',
                        zIndex: 1000,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 2,
                      }}
                    >
                      {[
                        { icon: '👤', label: lang === 'hi' ? 'प्रोफ़ाइल' : 'Profile', action: () => setShowProfile(true) },
                        { icon: '📋', label: lang === 'hi' ? 'मेरी पोस्ट' : 'My Posts', action: () => setShowProfile(true) },
                        { icon: '♡', label: lang === 'hi' ? 'सेव की हुई पोस्ट' : 'Saved Posts', action: () => setShowProfile(true) },
                        { icon: '✨', label: lang === 'hi' ? 'मेरे विज्ञापन' : 'My Ads', action: () => setShowProfile(true) },
                        { icon: '🔔', label: lang === 'hi' ? 'सूचनाएं' : 'Notifications', action: () => setShowProfile(true) },
                        { icon: '❓', label: lang === 'hi' ? 'मदद' : 'Help', action: () => setShowProfile(true) },
                        {
                          icon: '↪',
                          label: lang === 'hi' ? 'लॉग आउट' : 'Logout',
                          action: () => {
                            setCurrentUser(null);
                            notify(lang === 'hi' ? 'लॉग आउट हो गया' : 'Logged out');
                          },
                        },
                      ].map((item) => (
                        <button
                          key={item.label}
                          type="button"
                          onClick={() => {
                            setUserMenuOpen(false);
                            item.action();
                          }}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 12,
                            width: '100%',
                            padding: '10px 14px',
                            borderRadius: 10,
                            border: 'none',
                            background: 'transparent',
                            color: '#1b241c',
                            fontSize: 14,
                            fontWeight: 600,
                            cursor: 'pointer',
                            textAlign: 'left',
                            fontFamily: 'inherit',
                          }}
                        >
                          <span style={{ width: 20, textAlign: 'center', fontSize: 15 }}>{item.icon}</span>
                          <span>{item.label}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <button className="kb-login-btn" type="button" onClick={() => setShowAuth(true)}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 12c2.7 0 5-2.3 5-5s-2.3-5-5-5-5 2.3-5 5 2.3 5 5 5zm0 2c-3.3 0-10 1.7-10 5v2h20v-2c0-3.3-6.7-5-10-5z" />
                  </svg>
                  <span>{t.loginBtn}</span>
                </button>
              )}

              <button
                type="button"
                className="kb-hamburger"
                aria-label="Toggle menu"
                onClick={() => setMobileMenuOpen((v) => !v)}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
              </button>
            </div>
          </div>

          {mobileMenuOpen && (
            <div className="kb-mobile-menu">
              <a href="#home" onClick={() => setMobileMenuOpen(false)}>{t.navHome}</a>
              <a href="#categories" onClick={() => setMobileMenuOpen(false)}>{lang === 'hi' ? 'उत्पाद' : 'Products'}</a>
              <a href="#machinery" onClick={() => setMobileMenuOpen(false)}>{lang === 'hi' ? 'मशीनरी' : 'Machinery'}</a>
              <button type="button" onClick={() => { setMobileMenuOpen(false); setShowCreatePost(true); }}>{t.navCreatePost}</button>
              <button type="button" onClick={() => { setMobileMenuOpen(false); setShowAbout(true); }}>{t.navAbout}</button>
              <button type="button" onClick={() => { setMobileMenuOpen(false); notify(t.navContact); }}>{t.navContact}</button>
              <button type="button" onClick={() => { setMobileMenuOpen(false); setShowAuth(true); }}>{t.loginBtn}</button>
            </div>
          )}
        </header>

        <div className="kb-hero-content">
          <h1 className="kb-hero-title">
            {t.heroTitle1}
            <span>{t.heroTitle2}</span>
          </h1>
          <p className="kb-hero-tags">{t.heroTags}</p>
          <p className="kb-hero-desc">{t.heroDesc}</p>
          <div className="kb-hero-btns">
            <button
              className="kb-btn-primary"
              type="button"
              onClick={() => document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' })}
            >
              {t.heroBtnExplore} <span>&rarr;</span>
            </button>
            <button
              className="kb-btn-secondary"
              type="button"
              onClick={() => document.getElementById('download-app')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
                <line x1="12" y1="18" x2="12.01" y2="18" />
              </svg>
              {t.heroBtnApp}
            </button>
          </div>
        </div>
      </section>

      <section className="kb-features-wrap">
        <div className="kb-features-bar">
          {features.map((item, idx) => {
            const label = ex.features[idx] || [item.title, item.subtitle];
            return (
              <button
                key={item.title}
                type="button"
                className="kb-feature-item"
                onClick={() => notify(label[0])}
              >
                <span className="kb-feature-icon">{item.icon}</span>
                <span>
                  <span className="kb-feature-title">{label[0]}</span>
                  <br />
                  <span className="kb-feature-sub">{label[1]}</span>
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </>
  );
}

