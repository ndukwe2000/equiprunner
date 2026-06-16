import React from 'react';
import { Clock, Star, Heart, Info } from 'lucide-react';

const StoreHeader = ({ store }) => (
  <div className="border-b border-[var(--ic-border)]" style={{ background: store.color + '10' }}>
    <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-6 flex items-center gap-4">
      <div className="w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-white shadow-sm flex items-center justify-center overflow-hidden shrink-0">
        <span className="font-extrabold text-xl md:text-2xl tracking-tight text-center px-2 leading-tight" style={{ color: store.color }}>
          {store.name.split(' ').slice(0, 2).join(' ')}
        </span>
      </div>
      <div className="flex-1">
        <div className="flex items-center gap-2 text-xs font-semibold text-gray-600 mb-1">
          {store.tags.map((t) => <span key={t} className="uppercase tracking-wide">{t}</span>)}
        </div>
        <h1 className="text-2xl md:text-3xl font-extrabold">{store.name}</h1>
        <div className="flex flex-wrap items-center gap-3 mt-2 text-sm">
          <span className="inline-flex items-center gap-1"><Star className="w-4 h-4 fill-amber-500 text-amber-500" /> {store.rating} ({store.reviews} reviews)</span>
          <span className="inline-flex items-center gap-1 text-gray-600"><Clock className="w-4 h-4" /> Delivery in {store.deliveryTime}</span>
          <span className="text-gray-600">· ${store.deliveryFee === 0 ? '0' : store.deliveryFee.toFixed(2)} delivery fee</span>
          <span className="inline-flex items-center gap-1 text-gray-600"><Info className="w-4 h-4" /> ${store.minOrder} minimum</span>
        </div>
      </div>
      <button className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--ic-border)] hover:bg-white text-sm font-semibold">
        <Heart className="w-4 h-4" /> Save
      </button>
    </div>
  </div>
);

export default StoreHeader;
