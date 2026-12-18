import { ArrowRight } from 'lucide-react';
import ps5Image from '../images/PS5slim.jpg';

export default function Hero() {
  return (
    <section className="hero wrap">
      <div className="hero-copy">
        <div className="eyebrow"><span className="live-dot" /> THE PLAYER'S MARKETPLACE</div>
        <h1>Your next level<br />starts <span>here.</span></h1>
        <p>Explore trending games, consoles, and accessories for your next session.</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#shop">Shop what's trending <ArrowRight size={17} /></a>
          <span className="hero-caption">GAMES AND GEAR</span>
        </div>
      </div>
      <div className="hero-showcase">
        <div className="showcase-glow" />
        <div className="showcase-disc disc-one" /><div className="showcase-disc disc-two" />
        <div className="showcase-product">
          <span className="showcase-label">FEATURED <i>● LIVE</i></span>
          <div className="showcase-console"><img src={ps5Image} alt="PlayStation 5 Slim" /></div>
          <div className="showcase-copy">
            <div><small>CONSOLE</small><h3>PlayStation 5 Slim</h3></div>
            <strong>$499<span>.99</span></strong>
          </div>
        </div>
      </div>
    </section>
  );
}
