import React from 'react';
import { Plus, Minus, Trash2 } from 'lucide-react';

const CartLineItem = ({ item, onUpdateQty, onRemove }) => (
  <div className="flex gap-3">
    <div className="w-16 h-16 bg-gray-50 rounded-xl overflow-hidden shrink-0">
      <img src={item.img} alt={item.name} className="w-full h-full object-cover" />
    </div>
    <div className="flex-1">
      <p className="text-sm font-medium leading-tight line-clamp-2">{item.name}</p>
      <p className="text-xs text-gray-500">{item.unit}</p>
      <div className="flex items-center justify-between mt-2">
        <div className="flex items-center border border-[var(--ic-border)] rounded-full">
          <button onClick={() => onUpdateQty(item.id, item.qty - 1)} className="w-7 h-7 flex items-center justify-center"><Minus className="w-3.5 h-3.5" /></button>
          <span className="px-2 text-sm font-semibold min-w-[24px] text-center">{item.qty}</span>
          <button onClick={() => onUpdateQty(item.id, item.qty + 1)} className="w-7 h-7 flex items-center justify-center"><Plus className="w-3.5 h-3.5" /></button>
        </div>
        <span className="font-bold text-sm">${(item.price * item.qty).toFixed(2)}</span>
      </div>
    </div>
    <button onClick={() => onRemove(item.id)} aria-label="remove" className="text-gray-400 hover:text-red-500">
      <Trash2 className="w-4 h-4" />
    </button>
  </div>
);

export default CartLineItem;
