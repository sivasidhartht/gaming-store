import { X } from 'lucide-react';
import { formatPrice } from '../data/products';

export default function CartDrawer({ items, onClose, onQuantity, onCheckout }) {
  const count = items.reduce((total, item) => total + item.qty, 0);
  const subtotal = items.reduce((total, item) => total + item.price * item.qty, 0);

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <aside className="cart-drawer" role="dialog" aria-modal="true" aria-label="Shopping bag"
        onClick={event => event.stopPropagation()}>
        <div className="drawer-heading">
          <div><span className="eyebrow muted">YOUR BAG</span><h2>Your bag <span>({count})</span></h2></div>
          <button className="icon-button" onClick={onClose} aria-label="Close bag"><X size={20} /></button>
        </div>
        {items.length ? (
          <>
            <div className="cart-items">
              {items.map(item => (
                <div className="cart-item" key={item.id}>
                  <div className="cart-thumb"><img src={item.image} alt="" /></div>
                  <div className="cart-item-copy">
                    <b>{item.name}</b><span>{item.platform}</span>
                    <div className="quantity">
                      <button onClick={() => onQuantity(item.id, -1)} aria-label="Decrease quantity">−</button>
                      <span>{item.qty}</span>
                      <button onClick={() => onQuantity(item.id, 1)} aria-label="Increase quantity">+</button>
                    </div>
                  </div>
                  <strong>{formatPrice(item.price * item.qty)}</strong>
                </div>
              ))}
            </div>
            <div className="drawer-bottom">
              <div className="subtotal"><span>Subtotal</span><b>{formatPrice(subtotal)}</b></div>
              <p>Shipping and taxes calculated at checkout.</p>
              <button className="button button-primary checkout" onClick={onCheckout}>Continue to checkout</button>
              <small>Demo checkout</small>
            </div>
          </>
        ) : (
          <div className="cart-empty">
            <div>🛍️</div><h3>Your bag is empty</h3>
            <button className="button button-primary" onClick={onClose}>Start exploring</button>
          </div>
        )}
      </aside>
    </div>
  );
}
