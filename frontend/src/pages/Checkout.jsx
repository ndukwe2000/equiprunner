import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate, Link } from 'react-router-dom';
import { ChevronLeft, MapPin, CreditCard, Clock, CheckCircle2, ShoppingBag } from 'lucide-react';

const Checkout = () => {
  const { items, summary, clearCart } = useCart();
  const navigate = useNavigate();
  const [placed, setPlaced] = useState(false);
  const [tip, setTip] = useState(5);
  const [delivery, setDelivery] = useState('priority');

  const place = () => {
    setPlaced(true);
    setTimeout(() => clearCart(), 200);
  };

  if (placed) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <CheckCircle2 className="w-20 h-20 text-[#0AAD0A] mx-auto mb-6" />
        <h1 className="text-3xl font-extrabold">Order placed!</h1>
        <p className="text-gray-600 mt-2">Your tools and hardware will arrive in about 90 minutes.</p>
        <div className="mt-8 bg-[#F6F7F8] rounded-2xl p-6 text-left">
          <p className="text-sm text-gray-500">Order number</p>
          <p className="font-bold text-lg">#ER-{Math.floor(Math.random() * 9000000 + 1000000)}</p>
          <p className="text-sm text-gray-500 mt-3">Total charged</p>
          <p className="font-bold text-lg">${(summary.total + tip).toFixed(2)}</p>
        </div>
        <Link to="/" className="inline-block mt-8 ic-btn-primary px-8 py-3">Back to home</Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h1 className="text-2xl font-extrabold">Your cart is empty</h1>
        <p className="text-gray-600 mt-2">Add some items to start checkout.</p>
        <Link to="/" className="inline-block mt-6 ic-btn-primary px-6 py-3">Start shopping</Link>
      </div>
    );
  }

  const finalTotal = +(summary.total + tip).toFixed(2);

  return (
    <div className="max-w-[1200px] mx-auto px-4 lg:px-8 py-8">
      <button onClick={() => navigate(-1)} className="inline-flex items-center gap-1 text-sm font-semibold mb-4 hover:underline"><ChevronLeft className="w-4 h-4" /> Back</button>
      <h1 className="text-3xl font-extrabold mb-6">Checkout</h1>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {/* Address */}
          <div className="border border-[var(--ic-border)] rounded-2xl p-5">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center"><MapPin className="w-5 h-5 text-[#0AAD0A]" /></div>
              <div className="flex-1">
                <p className="font-bold">Job-site delivery address</p>
                <p className="text-sm text-gray-600">123 Construction Way</p>
                <p className="text-sm text-gray-600">San Francisco, CA 94103</p>
              </div>
              <button className="text-sm font-semibold ic-link">Change</button>
            </div>
          </div>

          {/* Delivery time */}
          <div className="border border-[var(--ic-border)] rounded-2xl p-5">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center"><Clock className="w-5 h-5 text-[#0AAD0A]" /></div>
              <div className="flex-1">
                <p className="font-bold mb-3">Delivery time</p>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'priority', label: 'Priority', sub: '60 min', extra: 4.99 },
                    { id: 'standard', label: 'Standard', sub: '90 min', extra: 0 },
                    { id: 'schedule', label: 'Schedule', sub: 'Pick time', extra: 0 },
                  ].map((o) => (
                    <button key={o.id} onClick={() => setDelivery(o.id)} className={`text-left p-3 rounded-xl border-2 transition-colors ${delivery === o.id ? 'border-[#0AAD0A] bg-[#F0FAF0]' : 'border-[var(--ic-border)] hover:border-gray-300'}`}>
                      <p className="font-bold text-sm">{o.label}</p>
                      <p className="text-xs text-gray-600">{o.sub}</p>
                      <p className="text-xs mt-1 font-semibold">{o.extra ? `+$${o.extra.toFixed(2)}` : 'Free'}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Tip */}
          <div className="border border-[var(--ic-border)] rounded-2xl p-5">
            <p className="font-bold mb-1">Runner tip</p>
            <p className="text-sm text-gray-600 mb-3">100% of your tip goes directly to your delivery runner.</p>
            <div className="flex flex-wrap gap-2">
              {[2, 3, 5, 7, 10].map((t) => (
                <button key={t} onClick={() => setTip(t)} className={`ic-chip ${tip === t ? 'active' : ''}`}>${t}</button>
              ))}
              <button onClick={() => setTip(0)} className={`ic-chip ${tip === 0 ? 'active' : ''}`}>None</button>
            </div>
          </div>

          {/* Payment */}
          <div className="border border-[var(--ic-border)] rounded-2xl p-5">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center"><CreditCard className="w-5 h-5 text-[#0AAD0A]" /></div>
              <div className="flex-1">
                <p className="font-bold">Payment</p>
                <p className="text-sm text-gray-600">Visa ending in •4242</p>
              </div>
              <button className="text-sm font-semibold ic-link">Change</button>
            </div>
          </div>
        </div>

        {/* Summary */}
        <aside className="lg:sticky lg:top-24 self-start border border-[var(--ic-border)] rounded-2xl p-5 h-fit">
          <h3 className="font-bold mb-4">Order summary</h3>
          <div className="max-h-56 overflow-y-auto space-y-3 mb-4 pr-1">
            {items.map((it) => (
              <div key={it.id} className="flex gap-3 items-center">
                <img src={it.img} alt="" className="w-10 h-10 rounded-lg object-cover bg-gray-100" />
                <div className="flex-1 text-sm"><p className="line-clamp-1">{it.name}</p><p className="text-xs text-gray-500">Qty {it.qty}</p></div>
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
            <div className="flex justify-between font-bold text-base border-t pt-2 mt-2"><span>Total</span><span>${finalTotal.toFixed(2)}</span></div>
          </div>
          <button onClick={place} className="w-full ic-btn-primary py-3 mt-5">Place order · ${finalTotal.toFixed(2)}</button>
          <p className="text-xs text-gray-500 mt-3 text-center">By placing your order, you agree to the EquipRunner Terms.</p>
        </aside>
      </div>
    </div>
  );
};

export default Checkout;
