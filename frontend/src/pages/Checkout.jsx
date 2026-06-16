import React, { useState, useCallback, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { ChevronLeft, CheckCircle2, ShoppingBag, Loader2 } from 'lucide-react';
import AddressBlock from '../components/checkout/AddressBlock';
import DeliveryTimePicker from '../components/checkout/DeliveryTimePicker';
import TipPicker from '../components/checkout/TipPicker';
import PaymentBlock from '../components/checkout/PaymentBlock';
import OrderSummary from '../components/checkout/OrderSummary';
import { placeOrder } from '../api';

const OrderPlaced = ({ order }) => (
  <div className="max-w-2xl mx-auto px-4 py-20 text-center">
    <CheckCircle2 className="w-20 h-20 text-[#F96302] mx-auto mb-6" />
    <h1 className="text-3xl font-extrabold">Order placed!</h1>
    <p className="text-gray-600 mt-2">Your tools and hardware will arrive in about 90 minutes.</p>
    <div className="mt-8 bg-[#F6F7F8] rounded-2xl p-6 text-left">
      <p className="text-sm text-gray-500">Order number</p>
      <p className="font-bold text-lg">#{order.id}</p>
      <p className="text-sm text-gray-500 mt-3">Total charged</p>
      <p className="font-bold text-lg">${order.total.toFixed(2)}</p>
      <p className="text-sm text-gray-500 mt-3">Delivery to</p>
      <p className="font-bold text-sm">{order.address.line1}, {order.address.city} {order.address.state}</p>
    </div>
    <div className="mt-8 flex gap-3 justify-center">
      <Link to="/orders" className="px-6 py-3 rounded-full border border-[var(--ic-border)] font-semibold hover:bg-gray-50">View orders</Link>
      <Link to="/" className="ic-btn-primary px-8 py-3">Back to home</Link>
    </div>
  </div>
);

const EmptyCart = () => (
  <div className="max-w-xl mx-auto px-4 py-20 text-center">
    <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
    <h1 className="text-2xl font-extrabold">Your cart is empty</h1>
    <p className="text-gray-600 mt-2">Add some items to start checkout.</p>
    <Link to="/" className="inline-block mt-6 ic-btn-primary px-6 py-3">Start shopping</Link>
  </div>
);

const Checkout = () => {
  const { items, summary, clearCart } = useCart();
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [tip, setTip] = useState(5);
  const [delivery, setDelivery] = useState('standard');
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState('');

  // Require login to checkout
  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/login', { state: { from: '/checkout' }, replace: true });
    }
  }, [authLoading, user, navigate]);

  const place = useCallback(async () => {
    setError('');
    setPlacing(true);
    try {
      const placed = await placeOrder({ tip, deliveryOption: delivery });
      setOrder(placed);
      await clearCart();
    } catch (err) {
      setError(err?.response?.data?.detail || 'Could not place order');
    } finally {
      setPlacing(false);
    }
  }, [tip, delivery, clearCart]);

  const goBack = useCallback(() => navigate(-1), [navigate]);
  const finalTotal = +(summary.total + tip).toFixed(2);

  if (authLoading || !user) {
    return <div className="flex justify-center py-20"><Loader2 className="w-8 h-8 animate-spin text-[#F96302]" /></div>;
  }
  if (order) return <OrderPlaced order={order} />;
  if (items.length === 0) return <EmptyCart />;

  return (
    <div className="max-w-[1200px] mx-auto px-4 lg:px-8 py-8">
      <button onClick={goBack} className="inline-flex items-center gap-1 text-sm font-semibold mb-4 hover:underline">
        <ChevronLeft className="w-4 h-4" /> Back
      </button>
      <h1 className="text-3xl font-extrabold mb-6">Checkout</h1>

      {error && (
        <div className="mb-4 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg p-3">{error}</div>
      )}

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <AddressBlock />
          <DeliveryTimePicker value={delivery} onChange={setDelivery} />
          <TipPicker value={tip} onChange={setTip} />
          <PaymentBlock />
        </div>
        <OrderSummary items={items} summary={summary} tip={tip} total={finalTotal} onPlace={place} placing={placing} />
      </div>
    </div>
  );
};

export default Checkout;
