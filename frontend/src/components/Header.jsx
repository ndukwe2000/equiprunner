import React, { useState, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, Wrench } from 'lucide-react';
import { useCart } from '../context/CartContext';
import AddressButton from './header/AddressButton';
import SearchBar from './header/SearchBar';
import CartButton from './header/CartButton';

const Header = () => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const { summary, setIsOpen } = useCart();

  const onSubmit = useCallback((e) => {
    e.preventDefault();
    if (query.trim()) navigate(`/store/homedepot?q=${encodeURIComponent(query)}`);
  }, [query, navigate]);

  const openCart = useCallback(() => setIsOpen(true), [setIsOpen]);

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-[var(--ic-border)]">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-3 flex items-center gap-3">
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <div className="w-9 h-9 rounded-lg bg-[#F96302] flex items-center justify-center">
            <Wrench className="w-5 h-5 text-white" strokeWidth={2.5} />
          </div>
          <span className="text-2xl font-extrabold tracking-tight" style={{ color: '#2C2E2F' }}>
            Equip<span className="text-[#F96302]">Runner</span>
          </span>
        </Link>

        <AddressButton />
        <SearchBar value={query} onChange={setQuery} onSubmit={onSubmit} />

        <div className="hidden md:flex items-center gap-1">
          <button className="px-4 py-2 rounded-full hover:bg-gray-100 text-sm font-semibold">Log in</button>
          <button className="px-4 py-2 rounded-full bg-black text-white text-sm font-semibold hover:bg-gray-800">Sign up</button>
        </div>

        <CartButton count={summary.count} onClick={openCart} />

        <button className="md:hidden p-2" aria-label="menu"><Menu /></button>
      </div>
    </header>
  );
};

export default Header;
