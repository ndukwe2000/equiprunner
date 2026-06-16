import React, { useState, useCallback, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, Wrench, User, LogOut, Package, ChevronDown } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import AddressButton from './header/AddressButton';
import SearchBar from './header/SearchBar';
import CartButton from './header/CartButton';

const UserMenu = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const onClick = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const onLogout = () => {
    logout();
    setOpen(false);
    navigate('/');
  };

  return (
    <div className="relative" ref={ref}>
      <button onClick={() => setOpen((v) => !v)} className="flex items-center gap-1.5 px-3 py-2 rounded-full hover:bg-gray-100 text-sm font-semibold">
        <div className="w-7 h-7 rounded-full bg-[#F96302] text-white flex items-center justify-center text-xs font-bold">
          {(user?.name || 'U').slice(0, 1).toUpperCase()}
        </div>
        <span className="hidden md:inline">{user?.name?.split(' ')[0]}</span>
        <ChevronDown className="w-4 h-4 hidden md:inline" />
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl border border-[var(--ic-border)] shadow-lg overflow-hidden z-50">
          <div className="px-4 py-3 border-b border-[var(--ic-border)]">
            <p className="text-sm font-semibold leading-tight">{user?.name}</p>
            <p className="text-xs text-gray-500 truncate">{user?.email}</p>
          </div>
          <button onClick={() => { setOpen(false); navigate('/orders'); }} className="w-full text-left px-4 py-2.5 text-sm hover:bg-gray-50 flex items-center gap-2">
            <Package className="w-4 h-4" /> Your orders
          </button>
          <button onClick={onLogout} className="w-full text-left px-4 py-2.5 text-sm hover:bg-gray-50 flex items-center gap-2 text-red-600">
            <LogOut className="w-4 h-4" /> Log out
          </button>
        </div>
      )}
    </div>
  );
};

const Header = () => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const { summary, setIsOpen } = useCart();
  const { user, loading } = useAuth();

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
          {!loading && (user ? (
            <UserMenu />
          ) : (
            <>
              <Link to="/login" className="px-4 py-2 rounded-full hover:bg-gray-100 text-sm font-semibold">Log in</Link>
              <Link to="/register" className="px-4 py-2 rounded-full bg-black text-white text-sm font-semibold hover:bg-gray-800">Sign up</Link>
            </>
          ))}
        </div>

        <CartButton count={summary.count} onClick={openCart} />

        <button className="md:hidden p-2" aria-label="menu"><Menu /></button>
      </div>
    </header>
  );
};

export default Header;
