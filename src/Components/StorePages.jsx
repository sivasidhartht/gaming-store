import LoginPage from './LoginPage';
import AccountPage from './AccountPage';
import Hero from './Hero';
import FeaturedBanner from './FeaturedBanner';
import Shop from './Shop';

export default function StorePages({
  page, category, setCategory, query, setQuery,
  saved, toggleSaved, addToCart, navigate
}) {
  if (page === '#login') return <LoginPage />;
  if (page === '#account') return <AccountPage />;

  return (
    <>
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
    </>
  );
}