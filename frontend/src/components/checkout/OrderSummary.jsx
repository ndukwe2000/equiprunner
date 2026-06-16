import React from 'react';
import { Loader2 } from 'lucide-react';

const OrderSummary = ({ items, summary, tip, total, onPlace, placing }) => (
  <aside className="lg:sticky lg:top-24 self-start border border-[var(--ic-border)] rounded-2xl p-5 h-fit">
    <h3 className="font-bold mb-4">Order summary</h3>
    <div className="max-h-56 overflow-y-auto space-y-3 mb-4 pr-1">
      {items.map((it) => (
        <div key={it.id} className="flex gap-3 items-center">
          <img src={it.img} alt="" className="w-10 h-10 rounded-lg object-cover bg-gray-100" />
          <div className="flex-1 text-sm">
            <p className="line-clamp-1">{it.name}</p>
            <p className="text-xs text-gray-500">Qty {it.qty}</p>
          </div>
          <span className="text-sm font-semibold">${(it.price * it.qty).toFixed(2)}</span>
        </div>
      ))}
    </div>
    <div className="space-y-1.5 text-sm border-t pt-3">
      <div className="flex justify-between"><span>Subtotal</span><span>${summary.subtotal.toFixed(2)}</span></div>
      <div className="flex justify-between"><span>Delivery</span><span>{summary.deliveryFee === 0 ? 'FREE' : `$${summary.deliveryFee.toFixed(2)}`}</span></div>
      <div className="flex justify-between"><span>Service fee</span><span>${summary.serviceFee.toFixed(2)}</span></div>
      <div className="flex justify-between"><span>Tax</span><span>${summary.tax.toFixed(2)}</span></div>
      <div className="flex justify-between"><span>Runner tip</span><span>${tip.toFixed(2)}</span></div>
      <div className="flex justify-between font-bold text-base border-t pt-2 mt-2"><span>Total</span><span>${total.toFixed(2)}</span></div>
    </div>
    <button
      onClick={onPlace}
      disabled={placing}
      className="w-full ic-btn-primary py-3 mt-5 disabled:opacity-60 flex items-center justify-center gap-2"
    >
      {placing && <Loader2 className="w-4 h-4 animate-spin" />}
      {placing ? 'Placing order...' : `Place order · $${total.toFixed(2)}`}
    </button>
    <p className="text-xs text-gray-500 mt-3 text-center">By placing your order, you agree to the EquipRunner Terms.</p>
  </aside>
);

export default OrderSummary;
