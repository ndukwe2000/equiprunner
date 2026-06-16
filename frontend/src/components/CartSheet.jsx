import React, { useCallback } from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from './ui/sheet';
import { useCart } from '../context/CartContext';
import { ShoppingBag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import CartLineItem from './cart/CartLineItem';
import CartTotals from './cart/CartTotals';

const EmptyState = ({ onClose }) => (
  <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
    <ShoppingBag className="w-12 h-12 text-gray-300 mb-3" />
    <p className="font-semibold">Your cart is empty</p>
    <p className="text-sm text-gray-500 mt-1">Add tools and hardware from any store to get started</p>
    <button onClick={onClose} className="ic-btn-primary px-5 py-2 mt-5">Start shopping</button>
  </div>
);

const CartSheet = () => {
  const { items, isOpen, setIsOpen, updateQty, removeItem, summary } = useCart();
  const navigate = useNavigate();

  const close = useCallback(() => setIsOpen(false), [setIsOpen]);
  const goCheckout = useCallback(() => {
    setIsOpen(false);
    navigate('/checkout');
  }, [setIsOpen, navigate]);

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetContent side="right" className="w-full sm:max-w-md p-0 flex flex-col">
        <SheetHeader className="p-5 border-b">
          <SheetTitle className="text-lg">Your cart ({summary.count})</SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <EmptyState onClose={close} />
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
              {items.map((it) => (
                <CartLineItem key={it.id} item={it} onUpdateQty={updateQty} onRemove={removeItem} />
              ))}
            </div>
            <CartTotals summary={summary} onCheckout={goCheckout} />
          </>
        )}
      </SheetContent>
    </Sheet>
  );
};

export default CartSheet;
