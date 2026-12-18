import eldenRing from '../images/elden-ring.jpg';
import ps5 from '../images/PS5slim.jpg';
import xbox from '../images/xbox-series-x.jpg';
import mouse from '../images/gaming-mouse.jpg';
import keyboard from '../images/gaming-keyboard.jpg';
import headset from '../images/gaming-headset.jpg';

export const products = [
  { id: 1, name: 'Elden Ring', type: 'Game', category: 'Games', platform: 'PS5 · Action RPG', price: 59.99, rating: '4.9', badge: 'BEST SELLER', image: eldenRing, color: 'art-elden' },
  { id: 2, name: 'PlayStation 5 Slim', type: 'Console', category: 'Consoles', platform: 'Disc Edition', price: 499.99, rating: '4.8', badge: 'TRENDING', image: ps5, color: 'art-ps' },
  { id: 3, name: 'Xbox Series X', type: 'Console', category: 'Consoles', platform: 'Console and controller', price: 499.99, rating: '4.8', badge: 'PLAYER PICK', image: xbox, color: 'art-controller' },
  { id: 4, name: 'Gaming Mouse', type: 'Mouse', category: 'Mice', platform: 'RGB gaming mouse', price: 39.99, rating: '4.7', badge: '', image: mouse, color: 'art-mouse' },
  { id: 5, name: 'Gaming Keyboard', type: 'Keyboard', category: 'Keyboards', platform: 'RGB keyboard', price: 89.99, rating: '4.8', badge: 'TOP RATED', image: keyboard, color: 'art-keyboard' },
  { id: 6, name: 'Gaming Headset', type: 'Headset', category: 'Headsets', platform: 'Headset with microphone', price: 49.99, rating: '4.6', badge: '', image: headset, color: 'art-headset' }
];

export const categories = ['Everything', 'Games', 'Consoles', 'Accessories', 'Mice', 'Keyboards', 'Headsets', 'Saved'];
export const formatPrice = amount => '$' + amount.toFixed(2);
