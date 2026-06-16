import React, { useState } from 'react';
import { Plus, Minus, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { items, addItem, updateQty } = useCart();
  const inCart = items.find((i) => i.id === product.id);
  const [liked, setLiked] = useState(false);

  return (
    <div className="ic-card bg-white rounded-2xl p-3 relative ic-fade flex flex-col">
      <button
        aria-label="favorite"
        onClick={() => setLiked((v) => !v)}
        className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-sm"
      >
        <Heart className={`w-4 h-4 ${liked ? 'fill-red-500 text-red-500' : 'text-gray-700'}`} />
      </button>

      <div className="relative bg-gray-50 rounded-xl aspect-square overflow-hidden mb-3">
        <img src={product.img} alt={product.name} className="w-full h-full object-cover" loading="lazy" />
        {product.badge && (
          <span className="absolute top-2 left-2 bg-emerald-50 text-emerald-700 text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wide">{product.badge}</span>
        )}
        {product.oldPrice && (
          <span className="absolute bottom-2 left-2 bg-[#FF7009] text-white text-[10px] font-bold px-2 py-1 rounded-full">SALE</span>
        )}

        {/* Add button overlay */}
        <div className="absolute bottom-2 right-2">
          {!inCart ? (
            <button
              onClick={() => addItem(product)}
              className="w-9 h-9 rounded-full bg-white border-2 border-[var(--ic-green)] text-[var(--ic-green)] flex items-center justify-center font-bold shadow-md hover:bg-[var(--ic-green)] hover:text-white transition-colors"
              aria-label="add"
            >
              <Plus className="w-5 h-5" />
            </button>
          ) : (
            <div className="flex items-center bg-white border-2 border-[var(--ic-green)] rounded-full shadow-md overflow-hidden">
              <button onClick={() => updateQty(product.id, inCart.qty - 1)} className="w-8 h-8 flex items-center justify-center text-[var(--ic-green)] hover:bg-green-50">
                <Minus className="w-4 h-4" />
              </button>
              <span className="min-w-[24px] text-center text-sm font-bold text-[var(--ic-green)]">{inCart.qty}</span>
              <button onClick={() => updateQty(product.id, inCart.qty + 1)} className="w-8 h-8 flex items-center justify-center text-[var(--ic-green)] hover:bg-green-50">
                <Plus className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="flex-1 px-1">
        <div className="flex items-baseline gap-2">
          <span className="font-bold text-[15px]">${product.price.toFixed(2)}</span>
          {product.oldPrice && <span className="text-xs text-gray-500 line-through">${product.oldPrice.toFixed(2)}</span>}
        </div>
        <p className="text-sm leading-tight mt-1 line-clamp-2">{product.name}</p>
        <p className="text-xs text-gray-500 mt-0.5">{product.unit}</p>
      </div>
    </div>
  );
};

export default ProductCard;
