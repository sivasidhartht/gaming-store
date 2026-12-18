
import { useMemo, useState, useEffect } from 'react';

import {
  ArrowRight,
  Check,
  Gamepad2,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  X,
  Zap,
  ChevronDown
} from 'lucide-react';


// 1. PRODUCT DATA

const products = [

  {
    id: 1,
    name: 'Elden Ring: Shadow of the Erdtree',
    type: 'Game',
    category: 'Games',
    platform: 'PS5 · Action RPG',
    price: 59.99,
    rating: '4.9',
    badge: 'BEST SELLER',
    emoji: '🗡️',
    color: 'art-elden'
  },

  {
    id: 2,
    name: 'PlayStation 5 Slim',
    type: 'Console',
    category: 'Consoles',
    platform: '1TB · Disc Edition',
    price: 499.99,
    rating: '4.8',
    badge: 'TRENDING',
    emoji: '🎮',
    image: 'PS5slim.jpg',
    color: 'art-ps'
  },

  {
    id: 3,
    name: 'Logitech G Pro X Superlight 2',
    type: 'Mouse',
    category: 'Mice',
    platform: 'Wireless · 60g',
    price: 159.99,
    rating: '4.8',
    badge: 'PRO PICK',
    emoji: '🖱️',
    color: 'art-mouse'
  },

  {
    id: 4,
    name: 'Cyberpunk 2077: Ultimate Edition',
    type: 'Game',
    category: 'Games',
    platform: 'PC · Open World',
    price: 59.99,
    rating: '4.7',
    badge: 'HOT RIGHT NOW',
    emoji: '🌆',
    color: 'art-cyber'
  },

  {
    id: 5,
    name: 'SteelSeries Apex Pro TKL',
    type: 'Keyboard',
    category: 'Keyboards',
    platform: 'Mechanical · RGB',
    price: 189.99,
    rating: '4.8',
    badge: 'TOP RATED',
    emoji: '⌨️',
    color: 'art-keyboard'
  },

  {
    id: 6,
    name: 'Xbox Wireless Controller',
    type: 'Controller',
    category: 'Controllers',
    platform: 'Carbon Black · Wireless',
    price: 59.99,
    rating: '4.7',
    badge: '',
    emoji: '🕹️',
    color: 'art-controller'
  },

  {
    id: 7,
    name: 'The Legend of Zelda: Tears of the Kingdom',
    type: 'Game',
    category: 'Games',
    platform: 'Switch · Adventure',
    price: 69.99,
    rating: '4.9',
    badge: 'FAN FAVORITE',
    emoji: '🛡️',
    color: 'art-zelda'
  },

  {
    id: 8,
    name: 'HyperX Cloud III Wireless',
    type: 'Headset',
    category: 'Headsets',
    platform: 'Wireless · 120 hr battery',
    price: 149.99,
    rating: '4.6',
    badge: '',
    emoji: '🎧',
    color: 'art-headset'
  }

];


// ==========================================
// 2. CATEGORY DATA
// ==========================================

const categories = [
  'Everything',
  'Games',
  'Consoles',
  'Mice',
  'Keyboards',
  'Controllers',
  'Headsets'
];


// ==========================================
// 3. PRICE FORMATTER
// ==========================================

const money = (amount) => {
  return `$${amount.toFixed(2)}`;
};


// ==========================================
// 4. MAIN APPLICATION
// ==========================================

export default function App() {


  // ----------------------------------------
  // STATE MANAGEMENT
  // ----------------------------------------

  const [category, setCategory] = useState('Everything');

  const [query, setQuery] = useState('');

  const [cart, setCart] = useState([]);

  const [cartOpen, setCartOpen] = useState(false);

  const [notice, setNotice] = useState('');


  // ----------------------------------------
  // TOAST NOTIFICATION
  // ----------------------------------------

  useEffect(() => {

    if (!notice) return;

    const timer = setTimeout(() => {
      setNotice('');
    }, 2500);

    return () => clearTimeout(timer);

  }, [notice]);


  // ----------------------------------------
  // PRODUCT FILTERING
  // ----------------------------------------

  const filtered = useMemo(() => {

    return products.filter((product) => {

      const categoryMatch =
        category === 'Everything' ||
        product.category === category;

      const searchMatch =
        product.name
          .toLowerCase()
          .includes(query.toLowerCase());

      return categoryMatch && searchMatch;

    });

  }, [category, query]);


  // ----------------------------------------
  // ADD TO CART
  // ----------------------------------------

  const addToCart = (product) => {

    setCart((items) => {

      const existing = items.find(
        (item) => item.id === product.id
      );

      if (existing) {

        return items.map((item) =>

          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item

        );

      }

      return [
        ...items,
        { ...product, qty: 1 }
      ];

    });

    setNotice(`${product.name} added to your bag`);

  };


  // ----------------------------------------
  // INCREASE QUANTITY
  // ----------------------------------------

  const increaseQty = (id) => {

    setCart((items) =>

      items.map((item) =>

        item.id === id
          ? { ...item, qty: item.qty + 1 }
          : item

      )

    );

  };


  // ----------------------------------------
  // DECREASE QUANTITY
  // ----------------------------------------

  const decreaseQty = (id) => {

    setCart((items) =>

      items.flatMap((item) =>

        item.id !== id
          ? [item]
          : item.qty > 1
            ? [{ ...item, qty: item.qty - 1 }]
            : []

      )

    );

  };


  // ----------------------------------------
  // CART CALCULATIONS
  // ----------------------------------------

  const count = cart.reduce(
    (total, item) => total + item.qty,
    0
  );

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.qty,
    0
  );


  // ==========================================
  // 5. APPLICATION UI
  // ==========================================

  return (

    <main className="store-shell" id="top">


      {/* BACKGROUND EFFECTS */}

      <div className="ambient ambient-one" />

      <div className="ambient ambient-two" />

      <div className="grain" />


      {/* ================================== */}
      {/* ANNOUNCEMENT BAR */}
      {/* ================================== */}

      <div className="announcement">

        <Zap size={13} />

        LEVEL UP YOUR SETUP

        <span>·</span>

        FREE SHIPPING ON ORDERS OVER $100

      </div>


      {/* ================================== */}
      {/* HEADER */}
      {/* ================================== */}

      <header className="topbar wrap">


        {/* LOGO */}

        <a className="brand" href="#top">

          <span className="brand-mark">

            <Gamepad2 size={20} />

          </span>

          playdeck

          <span className="brand-dot">.</span>

        </a>


        {/* NAVIGATION */}

        <nav className="nav-links">

          <a
            href="#shop"
            onClick={() => setCategory('Everything')}
          >
            Shop all
          </a>

          <a
            href="#shop"
            onClick={() => setCategory('Games')}
          >
            Games
          </a>

          <a
            href="#shop"
            onClick={() => setCategory('Consoles')}
          >
            Consoles
          </a>

          <a
            href="#shop"
            onClick={() => setCategory('Mice')}
          >
            Accessories
          </a>

        </nav>


        {/* HEADER ACTIONS */}

        <div className="header-actions">


          <button
            className="icon-button search-toggle"
            aria-label="Focus search"
            onClick={() =>
              document
                .getElementById('product-search')
                ?.focus()
            }
          >

            <Search size={18} />

          </button>


          <button
            className="cart-button"
            onClick={() => setCartOpen(true)}
          >

            <ShoppingBag size={17} />

            <span>Bag</span>

            <b>{count}</b>

          </button>


          <button
            className="mobile-menu"
            aria-label="Open menu"
            onClick={() => setNotice('Mobile navigation is not implemented yet')}
          >

            <Menu size={20} />

          </button>

        </div>

      </header>


      {/* ================================== */}
      {/* HERO SECTION */}
      {/* ================================== */}

      <section className="hero wrap">


        {/* HERO TEXT */}

        <div className="hero-copy">


          <div className="eyebrow">

            <span className="live-dot" />

            THE PLAYER'S MARKETPLACE

          </div>


          <h1>

            Your next level

            <br />

            starts <span>here.</span>

          </h1>


          <p>

            Trending games. Gear that feels just right.

            Everything you need for your next great session.

          </p>


          <div className="hero-actions">

            <a
              className="button button-primary"
              href="#shop"
            >

              Shop what's trending

              <ArrowRight size={17} />

            </a>


            <span className="hero-caption">

              GOOD GAMES. GREAT GEAR.

            </span>

          </div>


          <div className="hero-trust">

            <span className="trust-stars">
              ★★★★★
            </span>

            <b>4.9/5</b>

            <span>
              from 2,400+ players
            </span>

          </div>

        </div>


        {/* HERO FEATURED PRODUCT */}

        <div className="hero-showcase">

          <div className="showcase-glow" />

          <div className="showcase-disc disc-one" />

          <div className="showcase-disc disc-two" />


          <div className="showcase-product">


            <span className="showcase-label">

              FEATURED DROP

              <i>● LIVE</i>

            </span>


            <div className="showcase-console">
              <img src="/images/featured-console.png" alt="Featured console" /></div>


            <div className="showcase-copy">

              <div>

                <small>JUST LANDED</small>

                <h3>PlayStation 5 Slim</h3>

              </div>


              <strong>
                $499<span>.99</span>
              </strong>

            </div>

          </div>


          <div className="floating-chip chip-top">

            ✦ &nbsp; LEVEL UP

          </div>


          <div className="floating-chip chip-bottom">

            FREE SHIPPING ↗

          </div>


          <span className="hero-spark spark-one">
            ✳
          </span>

          <span className="hero-spark spark-two">
            ✦
          </span>

        </div>

      </section>


      {/* ================================== */}
      {/* SHOP SECTION */}
      {/* ================================== */}

      <section className="shop wrap" id="shop">


        {/* SECTION HEADING */}

        <div className="section-heading">

          <div>

            <div className="eyebrow muted">

              THE CURRENT PLAYER FAVORITES

            </div>


            <h2>

              Trending <span>right now.</span>

            </h2>

          </div>


          <a className="see-all" href="#shop">

            Shop all gear

            <ArrowRight size={16} />

          </a>

        </div>


        {/* ================================== */}
        {/* SHOP TOOLBAR */}
        {/* ================================== */}

        <div className="shop-toolbar">


          {/* CATEGORY FILTER */}

          <div className="categories">

            {categories.map((item) => (

              <button
                key={item}
                className={`category-chip ${
                  category === item ? 'selected' : ''
                }`}
                onClick={() => setCategory(item)}
              >

                {item}

              </button>

            ))}

          </div>


          {/* SEARCH BOX */}

          <label className="search-box">

            <Search size={16} />


            <input
              id="product-search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search games & gear"
              aria-label="Search products"
            />


            {query && (

              <button
                onClick={() => setQuery('')}
                aria-label="Clear search"
              >

                <X size={14} />

              </button>

            )}

          </label>


          {/* RESET FILTER */}

          <button
            className="sort-button"
            onClick={() => {
              setCategory('Everything');
              setQuery('');
            }}
          >

            <SlidersHorizontal size={15} />

            <span>Filters</span>

            <ChevronDown size={14} />

          </button>

        </div>


        {/* ================================== */}
        {/* PRODUCT COUNT */}
        {/* ================================== */}

        <div className="result-line">

          SHOWING

          <b>{filtered.length}</b>

          PRODUCTS

          <span>·</span>

          CURATED FOR PLAYERS

        </div>


        {/* ================================== */}
        {/* PRODUCT GRID */}
        {/* ================================== */}

        {filtered.length > 0 ? (

          <div className="product-grid">

            {filtered.map((product) => (

              <article
                className="product-card"
                key={product.id}
              >


                {/* PRODUCT ART */}

                <div className={`product-art ${product.color}`}>


                  <span className="product-badge">

                    {product.badge || 'PLAYER PICK'}

                  </span>


                  <button
                    className="favorite"
                    aria-label={`Save ${product.name}`}
                    onClick={() => setNotice(
                      `${product.name} wishlist feature coming soon`
                    )}
                  >

                    <Heart size={16} />

                  </button>


                  {product.image ? (<img className="product-photo" src={product.image} alt={product.name} />) :
                   (<span className="product-emoji">{product.emoji}</span>)}


                  <span className="art-orbit" />

                </div>


                {/* PRODUCT DETAILS */}

                <div className="product-details">


                  <div className="product-type">

                    {product.type.toUpperCase()}

                    <span>·</span>

                    ★ {product.rating}

                  </div>


                  <h3>{product.name}</h3>


                  <p>{product.platform}</p>


                  <div className="product-buy">

                    <strong>
                      {money(product.price)}
                    </strong>


                    <button
                      onClick={() => addToCart(product)}
                    >

                      <ShoppingBag size={15} />

                      <span>Add</span>

                    </button>

                  </div>

                </div>

              </article>

            ))}

          </div>

        ) : (

          <div className="empty-state">

            No products found.

            Try a different search or category.

          </div>

        )}


        {/* ================================== */}
        {/* SHIPPING BANNER */}
        {/* ================================== */}

        <div className="shipping-banner">


          <div className="shipping-icon">
            📦
          </div>


          <div>

            <b>Ready for your next session?</b>

            <span>
              Free shipping on orders over $100 ·
              Easy 30-day returns
            </span>

          </div>


          <a href="#shop">

            Keep browsing

            <ArrowRight size={15} />

          </a>

        </div>

      </section>


      {/* ================================== */}
      {/* FOOTER */}
      {/* ================================== */}

      <footer className="footer wrap">


        <a className="brand" href="#top">

          <span className="brand-mark">

            <Gamepad2 size={18} />

          </span>

          playdeck

          <span className="brand-dot">.</span>

        </a>


        <span>
          Made for the love of the game.
        </span>


        <span>
          © 2025 PlayDeck · Demo storefront
        </span>

      </footer>


      {/* ================================== */}
      {/* TOAST NOTIFICATION */}
      {/* ================================== */}

      {notice && (

        <div className="toast">

          <span>
            <Check size={15} />
          </span>

          {notice}


          <button onClick={() => {
            setCartOpen(true);
            setNotice('');
          }}>
            View bag
          </button>

        </div>

      )}


      {/* ================================== */}
      {/* CART DRAWER */}
      {/* ================================== */}

      {cartOpen && (

        <div
          className="drawer-backdrop"
          onClick={() => setCartOpen(false)}
        >


          <aside
            className="cart-drawer"
            onClick={(e) => e.stopPropagation()}
          >


            {/* DRAWER HEADER */}

            <div className="drawer-heading">


              <div>

                <span className="eyebrow muted">

                  YOUR CHECKOUT STARTS HERE

                </span>


                <h2>

                  Your bag <span>({count})</span>

                </h2>

              </div>


              <button
                className="icon-button"
                onClick={() => setCartOpen(false)}
                aria-label="Close bag"
              >

                <X size={20} />

              </button>

            </div>


            {/* CART ITEMS */}

            {cart.length > 0 ? (

              <>


                <div className="cart-items">

                  {cart.map((item) => (

                    <div
                      className="cart-item"
                      key={item.id}
                    >


                      <div className={`cart-thumb ${item.color}`}>

                        {item.emoji}

                      </div>


                      <div className="cart-item-copy">


                        <b>{item.name}</b>


                        <span>{item.platform}</span>


                        {/* QUANTITY CONTROLS */}

                        <div className="quantity">


                          <button
                            onClick={() => decreaseQty(item.id)}
                            aria-label="Decrease quantity"
                          >
                            −
                          </button>


                          <span>{item.qty}</span>


                          <button
                            onClick={() => increaseQty(item.id)}
                            aria-label="Increase quantity"
                          >
                            +
                          </button>

                        </div>

                      </div>


                      <strong>

                        {money(item.price * item.qty)}

                      </strong>

                    </div>

                  ))}

                </div>


                {/* CART TOTAL */}

                <div className="drawer-bottom">


                  <div className="subtotal">

                    <span>Subtotal</span>

                    <b>{money(subtotal)}</b>

                  </div>


                  <p>
                    Shipping and taxes calculated at checkout.
                  </p>


                  <button
                    className="button button-primary checkout"
                    onClick={() => {
                      setCartOpen(false);
                      setNotice(
                        'Demo checkout — connect a payment provider to accept orders'
                      );
                    }}
                  >

                    Continue to checkout

                    <ArrowRight size={17} />

                  </button>


                  <small>
                    Secure checkout · 30-day returns
                  </small>

                </div>

              </>

            ) : (


              /* EMPTY CART */

              <div className="cart-empty">


                <div>🛍️</div>


                <h3>Your bag is waiting</h3>


                <p>
                  Find a game or piece of gear to get started.
                </p>


                <button
                  className="button button-primary"
                  onClick={() => setCartOpen(false)}
                >

                  Start exploring

                  <ArrowRight size={16} />

                </button>

              </div>

            )}

          </aside>

        </div>

      )}

    </main>

  );

}
