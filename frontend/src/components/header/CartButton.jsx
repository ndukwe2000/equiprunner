import React from 'react';
import { ShoppingCart } from 'lucide-react';

const CartButton = ({ count, onClick }) => (
  <button onClick={onClick} className="flex items-center gap-2 ic-btn-primary px-4 py-2.5 ic-press">
    <ShoppingCart className="w-5 h-5" />
    <span className="hidden sm:inline">Cart</span>
    {count > 0 && (
      <span className="bg-white text-[var(--ic-green)] rounded-full text-xs font-bold px-2 py-0.5 min-w-[22px]">{count}</span>
    )}
  </button>
);

export default CartButton;
