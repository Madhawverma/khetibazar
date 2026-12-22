import { useState } from 'react';
import '../style/CategoryPage.css';
import ProductDetailPage from './ProductDetailPage.jsx';
import machineryChart from '../../assets/machinery-chart.jpg';

const PRODUCTS = [
  {
    id: 1,
    name: 'Fresh Tomatoes (Bulk Lot)',
    price: '₹1,850',
    unit: '/ quintal',
    minOrder: 'Min: 5 Quintal',
    location: 'Nashik, MH',
    type: 'Vegetables',
    image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 2,
    name: 'Premium Potatoes (Grade A)',
    price: '₹1,240',
    unit: '/ quintal',
    minOrder: 'Min: 10 Quintal',
    location: 'Agra, UP',
    type: 'Vegetables',
    image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 3,
    name: 'Red Onion (Direct Farm)',
    price: '₹1,650',
    unit: '/ quintal',
    minOrder: 'Min: 10 Quintal',
    location: 'Lasalgaon, MH',
    type: 'Vegetables',
    image: 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 4,
    name: 'Fresh Carrots (Wholesale)',
    price: '₹1,500',
    unit: '/ quintal',
    minOrder: 'Min: 5 Quintal',
    location: 'Indore, MP',
    type: 'Vegetables',
    image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 5,
    name: 'Capsicum (Shimla Mirch)',
    price: '₹2,600',
    unit: '/ quintal',
    minOrder: 'Min: 3 Quintal',
    location: 'Pune, MH',
    type: 'Vegetables',
    image: 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 6,
    name: 'Fresh Bananas (Bulk Bunch)',
    price: '₹1,400',
    unit: '/ quintal',
    minOrder: 'Min: 8 Quintal',
    location: 'Jalgaon, MH',
    type: 'Fruits',
    image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 7,
    name: 'Kinnaur Farm Apples',
    price: '₹6,800',
    unit: '/ quintal',
    minOrder: 'Min: 2 Quintal',
    location: 'Shimla, HP',
    type: 'Fruits',
    image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 8,
    name: 'Green Peas (Matar)',
    price: '₹3,200',
    unit: '/ quintal',
    minOrder: 'Min: 4 Quintal',
    location: 'Jabalpur, MP',
    type: 'Vegetables',
    image: 'https://images.unsplash.com/photo-1587735243615-c03f25aaff15?auto=format&fit=crop&w=500&q=80',
  },
];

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

  const MACHINERY_POSTS = [
    {
      id: 'mach-1',
      name: 'महिंद्रा 575 DI ट्रैक्टर (45 HP)',
      price: '₹800',
      unit: '/ घंटा',
      minOrder: 'न्यूनतम: 2 घंटे',
      location: 'लुधियाना, पंजाब',
      type: 'ट्रैक्टर',
      badge: 'किराये पर',
      image: 'https://images.unsplash.com/photo-1605000797499-95a51c5269ae?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 'mach-2',
      name: 'कंबाइन हार्वेस्टर (मल्टी-क्रॉप)',
      price: '₹2,200',
      unit: '/ एकड़',
      minOrder: 'न्यूनतम: 1 एकड़',
      location: 'हिसार, हरियाणा',
      type: 'कंबाइन हार्वेस्टर',
      badge: 'किराये पर',
      image: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 'mach-3',
      name: 'हैवी ड्यूटी रोटावेटर (7 फीट)',
      price: '₹550',
      unit: '/ घंटा',
      minOrder: 'न्यूनतम: 2 घंटे',
      location: 'जयपुर, राजस्थान',
      type: 'रोटावेटर',
      badge: 'किराये पर',
      image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 'mach-4',
      name: 'सीड ड्रिल व मल्टी-क्रॉप प्लांटर',
      price: '₹650',
      unit: '/ घंटा',
      minOrder: 'न्यूनतम: 3 घंटे',
      location: 'सीहोर, मध्य प्रदेश',
      type: 'सीड ड्रिल',
      badge: 'किराये पर',
      image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 'mach-5',
      name: 'गेहूं व धान थ्रेशर मशीन',
      price: '₹900',
      unit: '/ घंटा',
      minOrder: 'न्यूनतम: 2 घंटे',
      location: 'करनाल, हरियाणा',
      type: 'थ्रेशर',
      badge: 'किराये पर',
      image: 'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 'mach-6',
      name: 'पावर टिलर / पावर वीडर',
      price: '₹400',
      unit: '/ घंटा',
      minOrder: 'न्यूनतम: 2 घंटे',
      location: 'नासिक, महाराष्ट्र',
      type: 'पावर टिलर',
      badge: 'किराये पर',
      image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 'mach-7',
      name: 'बैटरी व पावर स्प्रेयर पंप',
      price: '₹250',
      unit: '/ दिन',
      minOrder: 'न्यूनतम: 1 दिन',
      location: 'इंदौर, मध्य प्रदेश',
      type: 'स्प्रेयर मशीन',
      badge: 'किराये पर',
      image: 'https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 'mach-8',
      name: 'हाइड्रोलिक ट्रैक्टर ट्रॉली / टिपर',
      price: '₹1,200',
      unit: '/ दिन',
      minOrder: 'न्यूनतम: 1 दिन',
      location: 'बठिंडा, पंजाब',
      type: 'ट्रैक्टर ट्रॉली',
      badge: 'किराये पर',
      image: 'https://images.unsplash.com/photo-1560493676-04071c5f467b?auto=format&fit=crop&w=600&q=80',
    },
  ];

  const categoryPosts =
    activeCatTitle === 'सभी श्रेणियां' || activeCatTitle === 'All Categories'
      ? PRODUCTS
      : activeCatTitle.includes('मशीनरी')
      ? MACHINERY_POSTS.map((m) =>
          activeSubcat ? { ...m, name: `${activeSubcat} — ${m.name}` } : m
        )
      : PRODUCTS.map((p, idx) => ({
          ...p,
          id: `${activeCatTitle}-${idx}`,
          name: `${activeSubcat || activeCatTitle} — पोस्ट #${idx + 1}`,
          type: activeCatTitle,
          badge:
            activeCatTitle.includes('सिंचाई') || activeCatTitle.includes('ज़मीन')
              ? 'किराये पर'
              : 'बिक्री के लिए',
          image: currentCategory?.image || p.image,
        }));

  const filtered = categoryPosts.filter((p) => {
    if (listingType === 'rent' && p.badge !== 'किराये पर') return false;
    if (listingType === 'buy' && p.badge === 'किराये पर') return false;
    return true;
  });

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
            <div className="kb-filter-group">
              <h4>Listing Type</h4>
              {[
                { id: 'all', label: 'All (Buy & Rent)' },
                { id: 'buy', label: 'Buy (Bulk / Own)' },
                { id: 'rent', label: 'Rent (Hourly / Lease)' },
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
              </select>
            </div>
          </div>

          {activeCatTitle.includes('मशीनरी') && (
            <div
              style={{
                background: '#ffffff',
                borderRadius: 18,
                border: '1px solid #dfe8dd',
                padding: 12,
                marginBottom: 18,
                boxShadow: '0 6px 20px rgba(15,55,22,0.06)',
              }}
            >
              <img
                src={machineryChart}
                alt="आधुनिक कृषि उपकरण — 52 मशीनें और औज़ार"
                style={{ width: '100%', height: 'auto', borderRadius: 12, display: 'block' }}
              />
            </div>
          )}

          <div className="kb-cp-grid">
            {filtered.map((item) => (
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

