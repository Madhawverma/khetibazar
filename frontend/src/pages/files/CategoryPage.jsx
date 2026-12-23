import { useState, useEffect } from 'react';
import '../style/CategoryPage.css';
import ProductDetailPage from './ProductDetailPage.jsx';

const PRODUCTS = [];

const SUB_ICONS = {
  Wheat: '🌾',
  Rice: '🌾',
  Paddy: '🌾',
  Maize: '🌽',
  Millet: '🌾',
  Sorghum: '🌾',
  Chana: '🫘',
  Moong: '🫘',
  Urad: '🫘',
  Masoor: '🫘',
  Tur: '🫘',
  Soybean: '🫘',
  Mustard: '🌼',
  Sugarcane: '🎋',
  Cotton: '☁️',
  Groundnut: '🥜',
  Tomato: '🍅',
  Onion: '🧅',
  Potato: '🥔',
  Chili: '🌶️',
  Capsicum: '🫑',
  Carrots: '🥕',
  Peas: '🫛',
  Mango: '🥭',
  Banana: '🍌',
  Apple: '🍎',
  Orange: '🍊',
  Grapes: '🍇',
  Papaya: '🍈',
  Pomegranate: '🍎',
  Seeds: '🌱',
  Compost: '🌿',
  Urea: '🧪',
  Bio: '🦠',
  Vermicompost: '🪱',
  Neem: '🍃',
  NPK: '🧪',
  Insecticides: '🛡️',
  Fungicides: '💧',
  Herbicides: '🌿',
  Trichoderma: '🔬',
  Tractor: '🚜',
  Harvester: '🚜',
  Rotavator: '⚙️',
  Drill: '🛠️',
  Thresher: '⚙️',
  Tiller: '🚜',
  Tool: '🔧',
  Drip: '💧',
  Sprinkler: '🚿',
  Solar: '☀️',
  Pump: '⚡',
  Pipe: '🚰',
  Milk: '🥛',
  Ghee: '🫙',
  Paneer: '🧀',
  Egg: '🥚',
  Livestock: '🐄',
  Land: '🏞️',
  Farm: '🌾',
  Orchard: '🌳',
  Polyhouse: '🏡',
};

const getSubIcon = (label) => {
  const HI_ICONS = [
    ['मिनी ट्रैक्टर', '🚜'],
    ['ट्रैक्टर ट्रॉली', '🚛'],
    ['हाइड्रोलिक टिपर', '🚚'],
    ['ट्रैक्टर माउंटेड', '💦'],
    ['ट्रैक्टर', '🚜'],
    ['कंबाइन हार्वेस्टर', '🌾'],
    ['हार्वेस्टर', '🌾'],
    ['रोटावेटर', '⚙️'],
    ['कल्टीवेटर', '🛠️'],
    ['हैरो', '⚙️'],
    ['प्लाऊ', '⛏️'],
    ['हल', '⛏️'],
    ['हैप्पी सीडर', '🌱'],
    ['सुपर सीडर', '🌱'],
    ['जीरो टिल', '🌱'],
    ['सीड ड्रिल', '🌾'],
    ['प्लांटर', '🌾'],
    ['सीड ग्रेडिंग', '⚖️'],
    ['धान थ्रेशर', '🌾'],
    ['गेहूं थ्रेशर', '🌾'],
    ['मक्का थ्रेशर', '🌽'],
    ['थ्रेशर', '⚙️'],
    ['पावर टिलर', '🚜'],
    ['पावर वीडर', '🌿'],
    ['ब्रश कटर', '✂️'],
    ['चाफ कटर', '🗡️'],
    ['स्ट्रॉ रीपर', '🌾'],
    ['रीपर', '🌾'],
    ['लेज़र लैंड', '📐'],
    ['बेलर', '📦'],
    ['मल्चर', '♻️'],
    ['गड्ढा मशीन', '🕳️'],
    ['पोस्ट होल', '🕳️'],
    ['आलू बोने', '🥔'],
    ['आलू खुदाई', '🥔'],
    ['गन्ना कटर', '🎋'],
    ['बैटरी स्प्रेयर', '🔋'],
    ['पावर स्प्रेयर', '💦'],
    ['हैंड स्प्रेयर', '🧴'],
    ['स्प्रेयर', '💦'],
    ['सोलर वाटर पंप', '☀️'],
    ['सबमर्सिबल पंप', '⚡'],
    ['वाटर पंप', '⛽'],
    ['डीजल इंजन', '⛽'],
    ['ड्रिप सिंचाई', '💧'],
    ['स्प्रिंकलर', '🚿'],
    ['आटा चक्की', '🪨'],
    ['दाल मिल', '🫘'],
    ['ऑयल एक्सपेलर', '🛢️'],
    ['खुरपी', '🔪'],
    ['फावड़ा', '⛏️'],
    ['कुदाल', '⛏️'],
    ['दरांती', '🌙'],
    ['हंसिया', '🌙'],
    ['कुल्हाड़ी', '🪓'],
    ['प्रूनिंग कैंची', '✂️'],
    ['गार्डन रेक', '🧹'],
    ['पंजा', '🧹'],
  ];
  const hiMatch = HI_ICONS.find(([k]) => label.includes(k));
  if (hiMatch) return hiMatch[1];
  const key = Object.keys(SUB_ICONS).find((k) => label.toLowerCase().includes(k.toLowerCase()));
  return key ? SUB_ICONS[key] : '🛠️';
};

function CategoryPage({ categoryTitle = 'Vegetables & Fruits', subcategoryTitle = '', categories = [], onBack, lang = 'hi' }) {
  const isHi = lang === 'hi';
  const [activeCatTitle, setActiveCatTitle] = useState(categoryTitle);

  useEffect(() => {
    if (selectedProduct) {
      const target = `/product/${encodeURIComponent(selectedProduct.id || selectedProduct.name || 'item')}`;
      if (window.location.pathname !== target) {
        window.history.pushState({}, '', target);
      }
      return;
    }
    if (activeCatTitle) {
      const target = activeSubcat
        ? `/category/${encodeURIComponent(activeCatTitle)}/${encodeURIComponent(activeSubcat)}`
        : `/category/${encodeURIComponent(activeCatTitle)}`;
      if (window.location.pathname !== target) {
        window.history.pushState({}, '', target);
      }
    }
  }, [activeCatTitle, activeSubcat, selectedProduct]);
  const [activeSubcat, setActiveSubcat] = useState(subcategoryTitle);
  const [activeType, setActiveType] = useState('');
  const [priceRange, setPriceRange] = useState('all');
  const [minRating, setMinRating] = useState('all');
  const [listingType, setListingType] = useState('all');
  const [selectedTypes, setSelectedTypes] = useState(['Vegetables', 'Fruits']);
  const [sortBy, setSortBy] = useState('popular');
  const [wishlist, setWishlist] = useState({});
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [email, setEmail] = useState('');

  if (selectedProduct) {
    return (
      <ProductDetailPage
        product={selectedProduct}
        categoryTitle={activeCatTitle}
        lang={lang}
        onBack={() => setSelectedProduct(null)}
      />
    );
  }

  const currentCategory = categories.find((c) => c.title === activeCatTitle) || categories[0];

  const toggleType = (type) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };


  const handleHorizontalWheel = (e) => {
    if (e.deltaY !== 0) {
      e.preventDefault();
      e.currentTarget.scrollLeft += e.deltaY;
    }
  };

  return (
    <div className="kb-catpage">
      <div className="kb-catpage-header">
        <div className="kb-cp-breadcrumb">
          <button type="button" onClick={onBack}>होम</button>
          <span>&gt;</span>
          <span>श्रेणियां</span>
          <span>&gt;</span>
          <span>{activeCatTitle}</span>
          {activeSubcat && (
            <>
              <span>&gt;</span>
              <strong>{activeSubcat}</strong>
            </>
          )}
        </div>
        {onBack && (
          <button type="button" className="kb-filter-apply" style={{ width: 'auto', padding: '8px 16px' }} onClick={onBack}>
            &larr; होम पर वापस जाएं
          </button>
        )}
      </div>

      {categories.length > 0 && (
        <div className="kb-cp-cats-bar">
          <div className="kb-cp-cat-tabs" onWheel={handleHorizontalWheel}>
            <button
              type="button"
              className={`kb-cp-cat-tab ${activeCatTitle === 'All Categories' ? 'active' : ''}`}
              onClick={() => {
                setActiveCatTitle('All Categories');
                setActiveSubcat('');
              }}
            >
              All Categories
            </button>
            {categories.map((cat) => (
              <button
                key={cat.title}
                type="button"
                className={`kb-cp-cat-tab ${activeCatTitle === cat.title ? 'active' : ''}`}
                onClick={() => {
                  setActiveCatTitle(cat.title);
                  setActiveSubcat('');
                }}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>
      )}

      {currentCategory?.subcategories?.length > 0 && (
        <div className="kb-cp-subcat-wrap">
          <div className="kb-cp-subcat-row" onWheel={handleHorizontalWheel}>
            <button
              type="button"
              className={`kb-cp-sub-pill ${activeSubcat === '' ? 'active' : ''}`}
              onClick={() => setActiveSubcat('')}
            >
              <span>✨</span> All {activeCatTitle}
            </button>
            {currentCategory.subcategories.map((sub) => (
              <button
                key={sub}
                type="button"
                className={`kb-cp-sub-pill ${activeSubcat === sub ? 'active' : ''}`}
                onClick={() => setActiveSubcat(sub)}
              >
                <span>{getSubIcon(sub)}</span> {sub}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="kb-cp-layout">
        {/* Filters Sidebar */}
        <aside className="kb-filters-card">
          <div className="kb-filters-head">Filters</div>
          <div className="kb-filters-body">
            {(activeCatTitle.includes('मशीनरी') || activeCatTitle.includes('ज़मीन')) && (
              <div className="kb-filter-group">
                <h4>Listing Type</h4>
                {[
                  { id: 'all', label: 'सभी (बेचने व किराए पर)' },
                  { id: 'buy', label: 'बेचने के लिए (For Sale)' },
                  { id: 'rent', label: 'किराए पर (On Rent)' },
                ].map((opt) => (
                  <label key={opt.id} className="kb-filter-opt">
                    <input
                      type="radio"
                      name="listingType"
                      checked={listingType === opt.id}
                      onChange={() => setListingType(opt.id)}
                    />
                    {opt.label}
                  </label>
                ))}
              </div>
            )}

            <div className="kb-filter-group">
              <h4>Price Range (₹ / quintal)</h4>
              {[
                { id: 'all', label: 'All Prices' },
                { id: 'under1500', label: 'Under ₹1,500' },
                { id: '1500to3000', label: '₹1,500 – ₹3,000' },
                { id: '3000plus', label: '₹3,000+' },
              ].map((opt) => (
                <label key={opt.id} className="kb-filter-opt">
                  <input
                    type="radio"
                    name="price"
                    checked={priceRange === opt.id}
                    onChange={() => setPriceRange(opt.id)}
                  />
                  {opt.label}
                </label>
              ))}
            </div>

            <div className="kb-filter-group">
              <h4>Seller Rating</h4>
              {[
                { id: 'all', label: 'All Ratings' },
                { id: '4.5', label: '★ 4.5 & above' },
                { id: '4.0', label: '★ 4.0 & above' },
                { id: '3.5', label: '★ 3.5 & above' },
              ].map((opt) => (
                <label key={opt.id} className="kb-filter-opt">
                  <input
                    type="radio"
                    name="rating"
                    checked={minRating === opt.id}
                    onChange={() => setMinRating(opt.id)}
                  />
                  {opt.label}
                </label>
              ))}
            </div>

            {activeSubcat && currentCategory?.nestedSubcategories?.[activeSubcat]?.length > 0 && (
              <div className="kb-filter-group">
                <h4>{activeSubcat} Type</h4>
                <label className="kb-filter-opt">
                  <input
                    type="radio"
                    name="nestedType"
                    checked={activeType === ''}
                    onChange={() => setActiveType('')}
                  />
                  All Types
                </label>
                {currentCategory.nestedSubcategories[activeSubcat].map((item) => (
                  <label key={item} className="kb-filter-opt">
                    <input
                      type="radio"
                      name="nestedType"
                      checked={activeType === item}
                      onChange={() => setActiveType(item)}
                    />
                    {item}
                  </label>
                ))}
              </div>
            )}

            <button
              type="button"
              className="kb-filter-apply"
              onClick={() => {
                setPriceRange('all');
                setMinRating('all');
                setListingType('all');
                setSelectedTypes(['Vegetables', 'Fruits']);
                setActiveSubcat('');
              }}
            >
              Reset Filters
            </button>
          </div>
        </aside>

        {/* Product Grid */}
        <main>
          <div className="kb-cp-toolbar" style={{ justifyContent: 'flex-end' }}>
            <div className="kb-cp-sort-row">
              <label htmlFor="kb-sort" style={{ fontSize: 13, fontWeight: 700 }}>Sort By:</label>
              <select id="kb-sort" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="popular">Popular First</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
                <option value="sell">For Sale (Sell)</option>
                <option value="rent">For Rent (Rent)</option>
              </select>
            </div>
          </div>

          <div className="kb-cp-grid">
            {[].map((item) => (
              <article
                key={item.id}
                className="kb-prod-card"
                onClick={() => setSelectedProduct(item)}
                style={{ cursor: 'pointer' }}
              >
                <div>
                  <div className="kb-prod-top">
                    <span className="kb-discount-tag">✓ {item.badge || 'सत्यापित पोस्ट'}</span>
                    <button
                      type="button"
                      className={`kb-wish-btn ${wishlist[item.id] ? 'liked' : ''}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        setWishlist((w) => ({ ...w, [item.id]: !w[item.id] }));
                      }}
                      aria-label="Save listing"
                    >
                      {wishlist[item.id] ? '♥' : '♡'}
                    </button>
                  </div>
                  <img src={item.image} alt={item.name} className="kb-prod-img" />
                  <h3>{item.name}</h3>
                  <div className="kb-prod-rating">
                    {item.minOrder} &bull; {item.location}
                  </div>
                  <div className="kb-prod-price">
                    <strong>{item.price}</strong>
                    <span style={{ fontSize: 12, color: '#556457', fontWeight: 600 }}>{item.unit}</span>
                  </div>
                </div>
                <button type="button" className="kb-add-cart-btn">
                  {item.badge === 'किराये पर' || listingType === 'rent' ? 'मालिक से संपर्क करें' : 'विक्रेता से संपर्क करें'}
                </button>
              </article>
            ))}
          </div>
        </main>
      </div>

      {/* Newsletter Strip */}
      <section className="kb-newsletter">
        <div>
          <h3>Subscribe to Our <span>Newsletter</span></h3>
          <p>Get the latest updates, offers and farming tips directly in your inbox.</p>
        </div>
        <form
          className="kb-newsletter-form"
          onSubmit={(e) => {
            e.preventDefault();
            setEmail('');
          }}
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            required
          />
          <button type="submit">Subscribe</button>
        </form>
      </section>
    </div>
  );
}

export default CategoryPage;

