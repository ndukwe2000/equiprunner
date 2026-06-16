import React from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from './ui/sheet';
import { useCart } from '../context/CartContext';
import { Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CartSheet = () => {
  const { items, isOpen, setIsOpen, updateQty, removeItem, summary } = useCart();
  const navigate = useNavigate();

  const goCheckout = () => {
    setIsOpen(false);
    navigate('/checkout');
  };

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetContent side="right" className="w-full sm:max-w-md p-0 flex flex-col">
        <SheetHeader className="p-5 border-b">
          <SheetTitle className="text-lg">Your cart ({summary.count})</SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
            <ShoppingBag className="w-12 h-12 text-gray-300 mb-3" />
            <p className="font-semibold">Your cart is empty</p>
            <p className="text-sm text-gray-500 mt-1">Add tools and hardware from any store to get started</p>
            <button onClick={() => setIsOpen(false)} className="ic-btn-primary px-5 py-2 mt-5">Start shopping</button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
              {items.map((it) => (
                <div key={it.id} className="flex gap-3">
                  <div className="w-16 h-16 bg-gray-50 rounded-xl overflow-hidden shrink-0">
                    <img src={it.img} alt={it.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium leading-tight line-clamp-2">{it.name}</p>
                    <p className="text-xs text-gray-500">{it.unit}</p>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center border border-[var(--ic-border)] rounded-full">
                        <button onClick={() => updateQty(it.id, it.qty - 1)} className="w-7 h-7 flex items-center justify-center"><Minus className="w-3.5 h-3.5" /></button>
                        <span className="px-2 text-sm font-semibold min-w-[24px] text-center">{it.qty}</span>
                        <button onClick={() => updateQty(it.id, it.qty + 1)} className="w-7 h-7 flex items-center justify-center"><Plus className="w-3.5 h-3.5" /></button>
                      </div>
                      <span className="font-bold text-sm">${(it.price * it.qty).toFixed(2)}</span>
                    </div>
                  </div>
                  <button onClick={() => removeItem(it.id)} aria-label="remove" className="text-gray-400 hover:text-red-500"><Trash2 className="w-4 h-4" /></button>
                </div>
              ))}
            </div>

            <div className="border-t p-5 space-y-2 bg-[#FAFAFA]">
              <div className="flex justify-between text-sm"><span>Subtotal</span><span>${summary.subtotal.toFixed(2)}</span></div>
              <div className="flex justify-between text-sm"><span>Delivery</span><span>{summary.deliveryFee === 0 ? 'FREE' : `$${summary.deliveryFee.toFixed(2)}`}</span></div>
              <div className="flex justify-between text-sm"><span>Service fee</span><span>${summary.serviceFee.toFixed(2)}</span></div>
              <div className="flex justify-between text-sm"><span>Est. tax</span><span>${summary.tax.toFixed(2)}</span></div>
              <div className="flex justify-between font-bold text-base pt-2 border-t"><span>Total</span><span>${summary.total.toFixed(2)}</span></div>
              <button onClick={goCheckout} className="w-full ic-btn-primary py-3 mt-2">Go to checkout</button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
};

export default CartSheet;
