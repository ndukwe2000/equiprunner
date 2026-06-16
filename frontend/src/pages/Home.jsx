import React from 'react';
import { Link } from 'react-router-dom';
import StoreCard from '../components/StoreCard';
import ProductCard from '../components/ProductCard';
import HeroSection from '../components/home/HeroSection';
import HowItWorks from '../components/home/HowItWorks';
import PromoBanner from '../components/home/PromoBanner';
import { ChevronRight, Loader2 } from 'lucide-react';
import { useCategories, useStores, useProducts } from '../hooks/useCatalog';

const ACTION_STORES = { to: '/stores', label: 'View all' };
const ACTION_DEALS = { to: '/store/homedepot', label: 'See all deals' };
const ACTION_SHOP = { to: '/store/homedepot', label: 'Shop store' };

const Section = ({ title, children, action }) => (
  <section className="max-w-[1400px] mx-auto px-4 lg:px-8 mt-10">
    <div className="flex items-baseline justify-between mb-4">
      <h2 className="text-2xl md:text-[28px] font-extrabold tracking-tight">{title}</h2>
      {action && (
        <Link to={action.to} className="text-sm font-semibold ic-link inline-flex items-center gap-1">
          {action.label} <ChevronRight className="w-4 h-4" />
        </Link>
      )}
    </div>
    {children}
  </section>
);

const CategoryStrip = ({ categories }) => (
  <Section title="Shop by department">
    {categories.length === 0 ? (
      <div className="flex gap-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="w-32 md:w-36 h-44 bg-gray-100 rounded-2xl animate-pulse" />
        ))}
      </div>
    ) : (
      <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2 -mx-1 px-1">
        {categories.map((c) => (
          <Link key={c.id} to={`/store/homedepot?cat=${c.id}`} className="shrink-0 group">
            <div className="w-32 md:w-36 ic-card bg-[#F6F7F8] rounded-2xl p-3 text-center">
              <div className="aspect-square rounded-xl overflow-hidden bg-white mb-2">
                <img src={c.img} alt={c.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
              </div>
              <p className="text-sm font-semibold leading-tight">{c.name}</p>
            </div>
          </Link>
        ))}
      </div>
    )}
  </Section>
);

const Home = () => {
  const { data: categories } = useCategories();
  const { data: stores } = useStores();
  const { data: deals } = useProducts({ deals: true, limit: 12 });
  const { data: trending } = useProducts({ storeId: 'homedepot', limit: 12 });

  const popularStores = stores.slice(0, 10);

  return (
    <div>
      <HeroSection />
      <CategoryStrip categories={categories} />

      <Section title="Popular hardware stores near you" action={ACTION_STORES}>
        {popularStores.length === 0 ? (
          <div className="flex justify-center py-10"><Loader2 className="w-6 h-6 animate-spin text-[#F96302]" /></div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {popularStores.map((s) => <StoreCard key={s.id} store={s} />)}
          </div>
        )}
      </Section>

      <Section title="Best Home Depot deals this week" action={ACTION_DEALS}>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {deals.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </Section>

      <Section title="Top sellers at The Home Depot" action={ACTION_SHOP}>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {trending.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </Section>

      <PromoBanner />
      <Section title="How EquipRunner works"><HowItWorks /></Section>
    </div>
  );
};

export default Home;
