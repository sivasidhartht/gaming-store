import { Gamepad2 } from 'lucide-react';
import './OpeningAnimation.css';

export default function OpeningAnimation() {
  return (
    <div className="opening-screen" aria-hidden="true">
      <div className="opening-content">
        <Gamepad2 className="opening-icon" size={70} />
        <h1>Gaming Store</h1>
        <p>LEVEL UP YOUR SETUP</p>
        <div className="opening-loader" />
      </div>
    </div>
  );
}