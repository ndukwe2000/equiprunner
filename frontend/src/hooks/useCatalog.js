import { useEffect, useState } from 'react';
import { fetchCategories, fetchStores, fetchStore, fetchProducts } from '../api';

// Simple module-level cache for catalog (rarely changes)
const cache = {
  categories: null,
  stores: null,
  storeById: new Map(),
};

export function useCategories() {
  const [data, setData] = useState(cache.categories || []);
  const [loading, setLoading] = useState(!cache.categories);
  useEffect(() => {
    if (cache.categories) return;
    let active = true;
    fetchCategories()
      .then((d) => { if (active) { cache.categories = d; setData(d); } })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);
  return { data, loading };
}

export function useStores() {
  const [data, setData] = useState(cache.stores || []);
  const [loading, setLoading] = useState(!cache.stores);
  useEffect(() => {
    if (cache.stores) return;
    let active = true;
    fetchStores()
      .then((d) => { if (active) { cache.stores = d; setData(d); } })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);
  return { data, loading };
}

export function useStore(storeId) {
  const cached = storeId ? cache.storeById.get(storeId) : null;
  const [data, setData] = useState(cached || null);
  const [loading, setLoading] = useState(!cached);
  const [error, setError] = useState(null);
  useEffect(() => {
    if (!storeId) return;
    if (cache.storeById.has(storeId)) {
      setData(cache.storeById.get(storeId));
      setLoading(false);
      return;
    }
    let active = true;
    setLoading(true);
    fetchStore(storeId)
      .then((d) => { if (active) { cache.storeById.set(storeId, d); setData(d); } })
      .catch((e) => { if (active) setError(e); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [storeId]);
  return { data, loading, error };
}

export function useProducts(params) {
  const key = JSON.stringify(params || {});
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let active = true;
    setLoading(true);
    fetchProducts(params || {})
      .then((d) => { if (active) setData(d); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
     
  }, [key]);
  return { data, loading };
}
