import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Star } from 'lucide-react';

// Pleasant pastel background per brand color
const bgFor = (hex) => hex + '18';

const StoreCard = ({ store }) => {
  return (
    <Link to={`/store/${store.id}`} className="ic-card block rounded-2xl bg-white p-3 ic-fade">
      <div className="relative aspect-[4/3] rounded-xl overflow-hidden mb-3 flex items-center justify-center" style={{ background: bgFor(store.color) }}>
        <span
          className="font-extrabold text-2xl md:text-3xl tracking-tight text-center px-3 leading-tight"
          style={{ color: store.color }}
        >
          {store.name}
        </span>
        {store.badge && (
          <span className="absolute top-2 left-2 bg-white/95 backdrop-blur text-[11px] font-semibold px-2 py-1 rounded-full shadow-sm">{store.badge}</span>
        )}
        {store.deliveryFee === 0 && (
          <span className="absolute top-2 right-2 bg-[var(--ic-green)] text-white text-[11px] font-bold px-2 py-1 rounded-full">FREE</span>
        )}
      </div>
      <div className="px-1">
        <h3 className="font-bold text-[15px] leading-tight">{store.name}</h3>
        <div className="flex items-center gap-2 text-xs text-gray-600 mt-1">
          <span className="inline-flex items-center gap-1"><Clock className="w-3 h-3" />{store.deliveryTime}</span>
          <span>·</span>
          <span className="inline-flex items-center gap-1"><Star className="w-3 h-3 fill-current text-amber-500" />{store.rating} ({store.reviews})</span>
        </div>
        <div className="flex flex-wrap gap-1 mt-2">
          {store.tags.map((t) => (
            <span key={t} className="text-[10px] uppercase tracking-wide bg-gray-100 px-2 py-0.5 rounded-full text-gray-600">{t}</span>
          ))}
        </div>
      </div>
    </Link>
  );
};

export default StoreCard;
