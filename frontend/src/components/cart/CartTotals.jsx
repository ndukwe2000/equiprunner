import React from 'react';

const CartTotals = ({ summary, onCheckout }) => (
  <div className="border-t p-5 space-y-2 bg-[#FAFAFA]">
    <div className="flex justify-between text-sm"><span>Subtotal</span><span>${summary.subtotal.toFixed(2)}</span></div>
    <div className="flex justify-between text-sm"><span>Delivery</span><span>{summary.deliveryFee === 0 ? 'FREE' : `$${summary.deliveryFee.toFixed(2)}`}</span></div>
    <div className="flex justify-between text-sm"><span>Service fee</span><span>${summary.serviceFee.toFixed(2)}</span></div>
    <div className="flex justify-between text-sm"><span>Est. tax</span><span>${summary.tax.toFixed(2)}</span></div>
    <div className="flex justify-between font-bold text-base pt-2 border-t"><span>Total</span><span>${summary.total.toFixed(2)}</span></div>
    <button onClick={onCheckout} className="w-full ic-btn-primary py-3 mt-2">Go to checkout</button>
  </div>
);

export default CartTotals;
