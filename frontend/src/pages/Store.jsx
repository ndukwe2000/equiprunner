import React, { useMemo, useState, useEffect } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { getStoreById, getStoreProducts, categories } from '../mock';
import ProductCard from '../components/ProductCard';
import { Clock, Star, Heart, Info, Search } from 'lucide-react';

const Store = () => {
  const { storeId } = useParams();
  const [params, setParams] = useSearchParams();
  const initialCat = params.get('cat') || 'all';
  const initialQ = params.get('q') || '';
  const [activeCat, setActiveCat] = useState(initialCat);
  const [q, setQ] = useState(initialQ);

  const store = getStoreById(storeId);
  const all = useMemo(() => getStoreProducts(storeId), [storeId]);

  useEffect(() => {
    const next = new URLSearchParams(params);
    if (activeCat === 'all') next.delete('cat'); else next.set('cat', activeCat);
    if (q) next.set('q', q); else next.delete('q');
    setParams(next, { replace: true });
     
  }, [activeCat, q]);

  if (!store) return <div className="p-10 text-center">Store not found. <Link to="/" className="ic-link">Back home</Link></div>;

  const filtered = all.filter((p) => (activeCat === 'all' || p.categoryId === activeCat) && (!q || p.name.toLowerCase().includes(q.toLowerCase())));

  // group by category for "all" view
  const grouped = categories.map((c) => ({ cat: c, items: filtered.filter((p) => p.categoryId === c.id) })).filter((g) => g.items.length);

  return (
    <div>
      {/* Banner */}
      <div className="border-b border-[var(--ic-border)]" style={{background: store.color + '10'}}>
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-6 flex items-center gap-4">
          <div className="w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-white shadow-sm flex items-center justify-center overflow-hidden shrink-0">
            <span className="font-extrabold text-xl md:text-2xl tracking-tight text-center px-2 leading-tight" style={{ color: store.color }}>
              {store.name.split(' ').slice(0, 2).join(' ')}
            </span>
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-gray-600 mb-1">
              {store.tags.map((t) => <span key={t} className="uppercase tracking-wide">{t}</span>)}
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold">{store.name}</h1>
            <div className="flex flex-wrap items-center gap-3 mt-2 text-sm">
              <span className="inline-flex items-center gap-1"><Star className="w-4 h-4 fill-amber-500 text-amber-500" /> {store.rating} ({store.reviews} reviews)</span>
              <span className="inline-flex items-center gap-1 text-gray-600"><Clock className="w-4 h-4" /> Delivery in {store.deliveryTime}</span>
              <span className="text-gray-600">· ${store.deliveryFee === 0 ? '0' : store.deliveryFee.toFixed(2)} delivery fee</span>
              <span className="inline-flex items-center gap-1 text-gray-600"><Info className="w-4 h-4" /> ${store.minOrder} minimum</span>
            </div>
          </div>
          <button className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--ic-border)] hover:bg-white text-sm font-semibold">
            <Heart className="w-4 h-4" /> Save
          </button>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-6 flex gap-6">
        {/* Sidebar */}
        <aside className="hidden lg:block w-60 shrink-0 sticky top-24 self-start">
          <h3 className="font-bold text-base mb-3">Categories</h3>
          <ul className="space-y-1">
            <li>
              <button onClick={() => setActiveCat('all')} className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium ${activeCat === 'all' ? 'bg-[#F0FAF0] text-[#0AAD0A]' : 'hover:bg-gray-100'}`}>All categories</button>
            </li>
            {categories.map((c) => (
              <li key={c.id}>
                <button onClick={() => setActiveCat(c.id)} className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium ${activeCat === c.id ? 'bg-[#F0FAF0] text-[#0AAD0A]' : 'hover:bg-gray-100'}`}>{c.name}</button>
              </li>
            ))}
          </ul>
        </aside>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {/* Search & chip tabs */}
          <div className="flex flex-col gap-3 mb-5">
            <div className="relative max-w-xl">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={`Search ${store.name}`} className="w-full bg-[#F6F7F8] focus:bg-white border border-transparent focus:border-[var(--ic-green)] focus:ring-2 focus:ring-[var(--ic-green)] outline-none rounded-full pl-11 pr-4 py-2.5 text-sm" />
            </div>
            <div className="flex gap-2 overflow-x-auto no-scrollbar lg:hidden">
              <button onClick={() => setActiveCat('all')} className={`ic-chip ${activeCat === 'all' ? 'active' : ''}`}>All</button>
              {categories.map((c) => (
                <button key={c.id} onClick={() => setActiveCat(c.id)} className={`ic-chip ${activeCat === c.id ? 'active' : ''}`}>{c.name}</button>
              ))}
            </div>
          </div>

          {activeCat === 'all' && !q ? (
            <div className="space-y-10">
              {grouped.map(({ cat, items }) => (
                <div key={cat.id}>
                  <div className="flex items-baseline justify-between mb-3">
                    <h2 className="text-xl font-extrabold">{cat.name}</h2>
                    <button onClick={() => setActiveCat(cat.id)} className="text-sm font-semibold ic-link">See all</button>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                    {items.slice(0, 5).map((p) => <ProductCard key={p.id} product={p} />)}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div>
              <h2 className="text-xl font-extrabold mb-3">{q ? `Results for “${q}”` : categories.find((c) => c.id === activeCat)?.name} <span className="text-gray-500 font-normal text-sm">({filtered.length})</span></h2>
              {filtered.length === 0 ? (
                <div className="text-center py-16 text-gray-500">No products found.</div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                  {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Store;
