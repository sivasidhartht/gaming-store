import { useEffect, useState } from 'react';
import Header from './Components/Header';
import Hero from './Components/Hero';
import FeaturedBanner from './Components/FeaturedBanner';
import Shop from './Components/Shop';
import CartDrawer from './Components/CartDrawer';
import Footer from './Components/Footer';
import Toast from './Components/Toast';
import OpeningAnimation from './Components/OpeningAnimation';
import StorePages from './Components/StorePages';

export default function App() {
  const [category, setCategory] = useState('Everything');
  const [query, setQuery] = useState('');
  const [cart, setCart] = useState([]);
  const [saved, setSaved] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    if (!notice) return;

    const timer = setTimeout(() => setNotice(''), 2500);

    return () => clearTimeout(timer);
  }, [notice]);

  function navigate(nextCategory) {
    setCategory(nextCategory);
    setQuery('');
  }

  function addToCart(product) {
    setCart(items => {
      const existing = items.find(item => item.id === product.id);

      if (existing) {
        return items.map(item =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      }

      return [...items, { ...product, qty: 1 }];
    });

    setNotice(product.name + ' added to your bag');
  }

  function changeQuantity(id, change) {
    setCart(items =>
      items
        .map(item =>
          item.id === id
            ? { ...item, qty: item.qty + change }
            : item
        )
        .filter(item => item.qty > 0)
    );
  }

  function toggleSaved(id) {
    setSaved(items =>
      items.includes(id)
        ? items.filter(item => item !== id)
        : [...items, id]
    );
  }

  const count = cart.reduce((total, item) => total + item.qty, 0);

  return (
    <main className="store-shell" id="top">
      <OpeningAnimation />
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="grain" />

      <Header
        count={count}
        onNavigate={navigate}
        onOpenCart={() => setCartOpen(true)}
      />

      <Hero />

      <FeaturedBanner onNavigate={navigate} />

      <Shop
        category={category}
        onCategory={setCategory}
        query={query}
        onQuery={setQuery}
        saved={saved}
        onSave={toggleSaved}
        onAdd={addToCart}
      />

      <Footer />

      {cartOpen && (
        <CartDrawer
          items={cart}
          onClose={() => setCartOpen(false)}
          onQuantity={changeQuantity}
          onCheckout={() => {
            setCartOpen(false);
            setNotice('Demo checkout');
          }}
        />
      )}

      {notice && <Toast message={notice} />}
    </main>
  );
}