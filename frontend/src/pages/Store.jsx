import React, { useMemo, useState, useEffect, useCallback } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import StoreHeader from '../components/store/StoreHeader';
import CategorySidebar from '../components/store/CategorySidebar';
import CategoryChips from '../components/store/CategoryChips';
import { Search, Loader2 } from 'lucide-react';
import { useStore, useProducts, useCategories } from '../hooks/useCatalog';

const Store = () => {
  const { storeId } = useParams();
  const [params, setParams] = useSearchParams();
  const [activeCat, setActiveCat] = useState(() => params.get('cat') || 'all');
  const [q, setQ] = useState(() => params.get('q') || '');

  const { data: store, loading: storeLoading, error } = useStore(storeId);
  const { data: categories } = useCategories();
  const { data: products, loading: productsLoading } = useProducts({ storeId });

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

  const filtered = useMemo(() => products.filter(
    (p) => (activeCat === 'all' || p.categoryId === activeCat) && (!q || p.name.toLowerCase().includes(q.toLowerCase()))
  ), [products, activeCat, q]);

  if (storeLoading) {
    return <div className="flex justify-center py-20"><Loader2 className="w-8 h-8 animate-spin text-[#F96302]" /></div>;
  }
  if (error || !store) {
    return <div className="p-10 text-center">Store not found. <Link to="/" className="ic-link">Back home</Link></div>;
  }

  return (
    <div>
      <StoreHeader store={store} />
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-6 flex gap-6">
        <CategorySidebar categories={categories} activeCat={activeCat} onSelect={onSelectCat} />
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
            <CategoryChips categories={categories} activeCat={activeCat} onSelect={onSelectCat} />
          </div>

          {productsLoading ? (
            <div className="flex justify-center py-20"><Loader2 className="w-8 h-8 animate-spin text-[#F96302]" /></div>
          ) : (
            <ProductResults activeCat={activeCat} q={q} filtered={filtered} categories={categories} onSelectCat={onSelectCat} />
          )}
        </div>
      </div>
    </div>
  );
};

const ProductResults = ({ activeCat, q, filtered, categories, onSelectCat }) => {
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
