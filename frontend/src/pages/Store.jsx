import React, { useMemo, useState, useEffect, useCallback } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { getStoreById, getStoreProducts, categories } from '../mock';
import ProductCard from '../components/ProductCard';
import StoreHeader from '../components/store/StoreHeader';
import CategorySidebar from '../components/store/CategorySidebar';
import CategoryChips from '../components/store/CategoryChips';
import { Search } from 'lucide-react';

const Store = () => {
  const { storeId } = useParams();
  const [params, setParams] = useSearchParams();
  const [activeCat, setActiveCat] = useState(() => params.get('cat') || 'all');
  const [q, setQ] = useState(() => params.get('q') || '');

  const store = getStoreById(storeId);
  const all = useMemo(() => getStoreProducts(storeId), [storeId]);

  // Sync URL with state
  useEffect(() => {
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (activeCat === 'all') next.delete('cat'); else next.set('cat', activeCat);
        if (q) next.set('q', q); else next.delete('q');
        return next;
      },
      { replace: true }
    );
  }, [activeCat, q, setParams]);

  const onSelectCat = useCallback((id) => setActiveCat(id), []);
  const onSearch = useCallback((e) => setQ(e.target.value), []);

  if (!store) {
    return <div className="p-10 text-center">Store not found. <Link to="/" className="ic-link">Back home</Link></div>;
  }

  const filtered = all.filter(
    (p) => (activeCat === 'all' || p.categoryId === activeCat) && (!q || p.name.toLowerCase().includes(q.toLowerCase()))
  );

  return (
    <div>
      <StoreHeader store={store} />
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-6 flex gap-6">
        <CategorySidebar activeCat={activeCat} onSelect={onSelectCat} />
        <div className="flex-1 min-w-0">
          <div className="flex flex-col gap-3 mb-5">
            <div className="relative max-w-xl">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                value={q}
                onChange={onSearch}
                placeholder={`Search ${store.name}`}
                className="w-full bg-[#F6F7F8] focus:bg-white border border-transparent focus:border-[var(--ic-green)] focus:ring-2 focus:ring-[var(--ic-green)] outline-none rounded-full pl-11 pr-4 py-2.5 text-sm"
              />
            </div>
            <CategoryChips activeCat={activeCat} onSelect={onSelectCat} />
          </div>

          <ProductResults activeCat={activeCat} q={q} filtered={filtered} onSelectCat={onSelectCat} />
        </div>
      </div>
    </div>
  );
};

const ProductResults = ({ activeCat, q, filtered, onSelectCat }) => {
  if (activeCat === 'all' && !q) {
    const grouped = categories
      .map((c) => ({ cat: c, items: filtered.filter((p) => p.categoryId === c.id) }))
      .filter((g) => g.items.length);
    return (
      <div className="space-y-10">
        {grouped.map(({ cat, items }) => (
          <div key={cat.id}>
            <div className="flex items-baseline justify-between mb-3">
              <h2 className="text-xl font-extrabold">{cat.name}</h2>
              <button onClick={() => onSelectCat(cat.id)} className="text-sm font-semibold ic-link">See all</button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {items.slice(0, 5).map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        ))}
      </div>
    );
  }

  const heading = q ? `Results for “${q}”` : categories.find((c) => c.id === activeCat)?.name;
  return (
    <div>
      <h2 className="text-xl font-extrabold mb-3">
        {heading} <span className="text-gray-500 font-normal text-sm">({filtered.length})</span>
      </h2>
      {filtered.length === 0 ? (
        <div className="text-center py-16 text-gray-500">No products found.</div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
};

export default Store;
