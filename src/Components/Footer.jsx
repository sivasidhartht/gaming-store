import { Gamepad2 } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer wrap">
      <a className="brand" href="#top"><span className="brand-mark"><Gamepad2 size={18} /></span>Gaming Store<span className="brand-dot">.</span></a>
      <span>Made for the love of the game.</span>
      <span>© {new Date().getFullYear()} Gaming Store · Demo</span>
    </footer>
  );
}
