export default function CategoryProductGrid({
  items,
  sortBy,
  setSortBy,
  wishlist,
  onToggleWish,
  onSelectProduct,
  listingType,
}) {
  return (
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
        {items.map((item) => (
          <article
            key={item.id}
            className="kb-prod-card"
            onClick={() => onSelectProduct(item)}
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
                    onToggleWish(item.id);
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
  );
}

