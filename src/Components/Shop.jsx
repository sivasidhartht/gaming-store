import { Search, X } from 'lucide-react';
import { categories, products } from '../data/products';
import ProductCard from './ProductCard';

export default function Shop({ category, onCategory, query, onQuery, saved, onSave, onAdd }) {
  const accessories = ['Mice', 'Keyboards', 'Headsets'];
  const filtered = products.filter(product => {
    const matchesCategory = category === 'Everything'
      || (category === 'Saved' && saved.includes(product.id))
      || (category === 'Accessories' && accessories.includes(product.category))
      || product.category === category;
    return matchesCategory && product.name.toLowerCase().includes(query.trim().toLowerCase());
  });

  return (
    <section className="shop wrap" id="shop">
      <div className="section-heading">
        <div><div className="eyebrow muted">PLAYER FAVORITES</div><h2>Trending <span>right now.</span></h2></div>
      </div>
      <div className="shop-toolbar">
        <div className="categories">
          {categories.map(item => (
            <button key={item} className={'category-chip' + (category === item ? ' selected' : '')}
              onClick={() => onCategory(item)} aria-pressed={category === item}>{item}</button>
          ))}
        </div>
        <label className="search-box">
          <Search size={16} />
          <input id="product-search" value={query} onChange={event => onQuery(event.target.value)}
            placeholder="Search games & gear" aria-label="Search products" />
          {query && <button onClick={() => onQuery('')} aria-label="Clear search"><X size={14} /></button>}
        </label>
      </div>
      <div className="result-line">SHOWING <b>{filtered.length}</b> PRODUCTS</div>
      {filtered.length ? (
        <div className="product-grid">
          {filtered.map(product => (
            <ProductCard key={product.id} product={product} saved={saved.includes(product.id)}
              onSave={() => onSave(product.id)} onAdd={() => onAdd(product)} />
          ))}
        </div>
      ) : <div className="empty-state">No products found. Try another category or search.</div>}
      <div className="shipping-banner">
        <div className="shipping-icon">📦</div>
        <div><b>Ready for your next session?</b><span>Explore games and gaming gear.</span></div>
      </div>
    </section>
  );
}
