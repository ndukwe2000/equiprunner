import React from 'react';
import StoreCard from '../components/StoreCard';
import { useStores } from '../hooks/useCatalog';
import { Loader2 } from 'lucide-react';

const Stores = () => {
  const { data: stores, loading } = useStores();
  return (
    <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-8">
      <h1 className="text-3xl font-extrabold mb-2">Hardware stores near you</h1>
      <p className="text-gray-600 mb-6">Showing {stores.length} stores delivering to 94103</p>
      {loading ? (
        <div className="flex justify-center py-20"><Loader2 className="w-8 h-8 animate-spin text-[#F96302]" /></div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {stores.map((s) => <StoreCard key={s.id} store={s} />)}
        </div>
      )}
    </div>
  );
};

export default Stores;
