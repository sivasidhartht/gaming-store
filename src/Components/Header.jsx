import { useState } from 'react';
import { Gamepad2, Menu, Search, ShoppingBag, X, Zap } from 'lucide-react';
import { UserRound } from 'lucide-react';

export default function Header({ count, onNavigate, onOpenCart }) {
  const [menuOpen, setMenuOpen] = useState(false);

  function navigate(category) {
    onNavigate(category);
    setMenuOpen(false);
  }

  function openSearch() {
    navigate('Everything');
    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
    document.getElementById('product-search')?.focus({ preventScroll: true });
  }

  return (
    <>
      <div className="announcement"><Zap size={13} /> LEVEL UP YOUR SETUP</div>
      <header className="topbar wrap">
        <a className="brand" href="#top">
          <span className="brand-mark"><Gamepad2 size={20} /></span>
          Gaming Store<span className="brand-dot">.</span>
        </a>
        <nav className={'nav-links' + (menuOpen ? ' menu-open' : '')}>
          {[
            ['Shop all', 'Everything'], ['Games', 'Games'],
            ['Consoles', 'Consoles'], ['Accessories', 'Accessories'], ['Saved', 'Saved']
          ].map(([label, category]) => (
            <a key={category} href="#shop" onClick={() => navigate(category)}>{label}</a>
          ))}
        </nav>
        <div className="header-actions">
          <a
          href="#account"
          className="icon-button"
          title="My Account"
          aria-label="My Account"
>
  <UserRound size={20} />
</a>
          <button className="icon-button search-toggle" onClick={openSearch} aria-label="Search">
            <Search size={18} />
          </button>
          <button className="cart-button" onClick={onOpenCart}>
            <ShoppingBag size={17} /><span>Bag</span><b>{count}</b>
          </button>
          <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu" aria-expanded={menuOpen}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>
    </>
  );
}
