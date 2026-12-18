import { Heart, ShoppingBag } from 'lucide-react';
import { formatPrice } from '../data/products';

export default function ProductCard({ product, saved, onSave, onAdd }) {
  return (
    <article className="product-card">
      <div className={'product-art ' + product.color}>
        <span className="product-badge">{product.badge || 'PLAYER PICK'}</span>
        <button className={'favorite' + (saved ? ' is-saved' : '')} onClick={onSave}
          aria-label={saved ? 'Remove from saved' : 'Save product'} aria-pressed={saved}>
          <Heart size={16} fill={saved ? 'currentColor' : 'none'} />
        </button>
        <img className="product-photo" src={product.image} alt={product.name} />
      </div>
      <div className="product-details">
        <div className="product-type">{product.type.toUpperCase()} <span>·</span> ★ {product.rating}</div>
        <h3>{product.name}</h3>
        <p>{product.platform}</p>
        <div className="product-buy">
          <strong>{formatPrice(product.price)}</strong>
          <button onClick={onAdd}><ShoppingBag size={15} /> Add</button>
        </div>
      </div>
    </article>
  );
}
