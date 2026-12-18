import { ArrowRight } from 'lucide-react';
import bannerImage from '../images/wukong-banner.jpg';

export default function FeaturedBanner({ onNavigate }) {
  return (
    <section className="game-banner wrap" style={{
      backgroundImage: 'linear-gradient(90deg, rgba(9,11,24,.88), rgba(9,11,24,.08)), url(' + bannerImage + ')'
    }}>
      <div>
        <div className="eyebrow">FEATURED GAME</div>
        <h2>Black Myth: Wukong</h2>
        <a className="button button-primary" href="#shop" onClick={() => onNavigate('Games')}>
          Browse games <ArrowRight size={16} />
        </a>
      </div>
    </section>
  );
}
