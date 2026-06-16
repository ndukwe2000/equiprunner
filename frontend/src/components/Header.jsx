import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingCart, MapPin, ChevronDown, Menu, User } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Header = () => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const { summary, setIsOpen } = useCart();

  const onSearch = (e) => {
    e.preventDefault();
    if (query.trim()) navigate(`/store/wholefoods?q=${encodeURIComponent(query)}`);
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-[var(--ic-border)]">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-3">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <svg width="28" height="28" viewBox="0 0 32 32" aria-label="Instacart">
            <circle cx="16" cy="16" r="16" fill="#0AAD0A" />
            <path d="M10 20 C 12 12, 20 12, 22 8 L 19 18 C 16 22, 12 22, 10 20 Z" fill="#FF7009" />
            <path d="M18 9 C 21 9, 23 11, 23 11 L 20 14" stroke="#0AAD0A" strokeWidth="2" fill="none" strokeLinecap="round" />
          </svg>
          <span className="text-2xl font-extrabold tracking-tight" style={{color:'#2C2E2F'}}>Instacart</span>
        </Link>

        {/* Address */}
        <button className="hidden md:flex items-center gap-1.5 ml-2 px-3 py-2 rounded-full hover:bg-gray-100 text-sm font-medium">
          <MapPin className="w-4 h-4" />
          <span>10 min</span>
          <span className="text-gray-500">· 123 Main St</span>
          <ChevronDown className="w-4 h-4" />
        </button>

        {/* Search */}
        <form onSubmit={onSearch} className="flex-1 max-w-2xl mx-auto">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Costco, Wegmans, Sprouts, etc."
              className="w-full bg-[#F6F7F8] hover:bg-[#EDEFF1] focus:bg-white focus:ring-2 focus:ring-[var(--ic-green)] outline-none border border-transparent focus:border-[var(--ic-green)] rounded-full pl-12 pr-4 py-3 text-[15px]"
            />
          </div>
        </form>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-1">
          <button className="px-4 py-2 rounded-full hover:bg-gray-100 text-sm font-semibold">Log in</button>
          <button className="px-4 py-2 rounded-full bg-black text-white text-sm font-semibold hover:bg-gray-800">Sign up</button>
        </div>

        {/* Cart */}
        <button onClick={() => setIsOpen(true)} className="flex items-center gap-2 ic-btn-primary px-4 py-2.5 ic-press">
          <ShoppingCart className="w-5 h-5" />
          <span className="hidden sm:inline">Cart</span>
          {summary.count > 0 && (
            <span className="bg-white text-[var(--ic-green)] rounded-full text-xs font-bold px-2 py-0.5 min-w-[22px]">{summary.count}</span>
          )}
        </button>

        <button className="md:hidden p-2" aria-label="menu"><Menu /></button>
      </div>
    </header>
  );
};

export default Header;
