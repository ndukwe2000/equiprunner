import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { fetchOrders } from '../api';
import { Loader2, Package, ChevronRight } from 'lucide-react';

const statusBadge = {
  placed: { label: 'Placed', cls: 'bg-blue-50 text-blue-700' },
  delivered: { label: 'Delivered', cls: 'bg-green-50 text-green-700' },
};

const Orders = () => {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/login', { state: { from: '/orders' }, replace: true });
    }
  }, [authLoading, user, navigate]);

  useEffect(() => {
    if (!user) return undefined;
    let active = true;
    setLoading(true);
    fetchOrders()
      .then((d) => { if (active) setOrders(d); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [user]);

  if (authLoading || !user) {
    return <div className="flex justify-center py-20"><Loader2 className="w-8 h-8 animate-spin text-[#F96302]" /></div>;
  }

  return (
    <div className="max-w-[1000px] mx-auto px-4 lg:px-8 py-8">
      <h1 className="text-3xl font-extrabold mb-6">Your orders</h1>

      {loading ? (
        <div className="flex justify-center py-20"><Loader2 className="w-8 h-8 animate-spin text-[#F96302]" /></div>
      ) : orders.length === 0 ? (
        <div className="text-center py-16">
          <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="font-semibold">No orders yet</p>
          <p className="text-sm text-gray-500 mt-1">Place your first order to see it here.</p>
          <Link to="/" className="inline-block mt-5 ic-btn-primary px-6 py-3">Start shopping</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((o) => {
            const badge = statusBadge[o.status] || statusBadge.placed;
            return (
              <div key={o.id} className="border border-[var(--ic-border)] rounded-2xl p-5 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-bold">#{o.id}</span>
                      <span className={`text-[11px] font-bold uppercase px-2 py-0.5 rounded-full ${badge.cls}`}>{badge.label}</span>
                    </div>
                    <p className="text-sm text-gray-600">{new Date(o.createdAt).toLocaleString()}</p>
                    <p className="text-sm text-gray-600 mt-1">{o.items.length} item{o.items.length !== 1 ? 's' : ''} · ${o.total.toFixed(2)}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-2xl font-extrabold">${o.total.toFixed(2)}</p>
                    <p className="text-xs text-gray-500">{o.deliveryOption}</p>
                  </div>
                </div>
                <div className="mt-4 flex gap-2 overflow-x-auto no-scrollbar">
                  {o.items.slice(0, 8).map((it) => (
                    <img key={it.productId} src={it.img} alt={it.name} className="w-12 h-12 rounded-lg object-cover bg-gray-100 shrink-0" />
                  ))}
                  {o.items.length > 8 && (
                    <div className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-600 shrink-0">+{o.items.length - 8}</div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Orders;
