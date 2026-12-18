import { Check } from 'lucide-react';

export default function Toast({ message }) {
  return <div className="toast" role="status"><span><Check size={15} /></span>{message}</div>;
}
