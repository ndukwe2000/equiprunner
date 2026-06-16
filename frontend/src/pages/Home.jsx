import React from 'react';
import { Link } from 'react-router-dom';
import { categories, stores, popularStoresOrder, allStoreProducts } from '../mock';
import StoreCard from '../components/StoreCard';
import ProductCard from '../components/ProductCard';
import HeroSection from '../components/home/HeroSection';
import HowItWorks from '../components/home/HowItWorks';
import PromoBanner from '../components/home/PromoBanner';
import { ChevronRight } from 'lucide-react';

// Stable action objects (defined outside component to avoid new refs on every render)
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

const CategoryStrip = () => (
  <Section title="Shop by department">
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
  </Section>
);

const Home = () => {
  const popularStores = popularStoresOrder.map((id) => stores.find((s) => s.id === id)).filter(Boolean);
  const deals = allStoreProducts.filter((p) => p.oldPrice).slice(0, 12);
  const trending = allStoreProducts.filter((p) => p.storeId === 'homedepot').slice(0, 12);

  return (
    <div>
      <HeroSection />
      <CategoryStrip />

      <Section title="Popular hardware stores near you" action={ACTION_STORES}>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {popularStores.slice(0, 10).map((s) => <StoreCard key={s.id} store={s} />)}
        </div>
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
