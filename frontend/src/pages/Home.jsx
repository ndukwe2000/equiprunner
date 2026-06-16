import React from 'react';
import { Link } from 'react-router-dom';
import { categories, stores, popularStoresOrder, allStoreProducts } from '../mock';
import StoreCard from '../components/StoreCard';
import ProductCard from '../components/ProductCard';
import { ChevronRight, Clock, BadgePercent, ShieldCheck, Truck } from 'lucide-react';

const Section = ({ title, children, action }) => (
  <section className="max-w-[1400px] mx-auto px-4 lg:px-8 mt-10">
    <div className="flex items-baseline justify-between mb-4">
      <h2 className="text-2xl md:text-[28px] font-extrabold tracking-tight">{title}</h2>
      {action && <Link to={action.to} className="text-sm font-semibold ic-link inline-flex items-center gap-1">{action.label} <ChevronRight className="w-4 h-4" /></Link>}
    </div>
    {children}
  </section>
);

const Home = () => {
  const popularStores = popularStoresOrder.map((id) => stores.find((s) => s.id === id)).filter(Boolean);
  const deals = allStoreProducts.filter((p) => p.oldPrice).slice(0, 12);
  const trending = allStoreProducts.filter((p) => p.storeId === 'homedepot').slice(0, 12);

  return (
    <div>
      {/* Hero */}
      <section className="ic-hero">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-12 md:py-20 grid md:grid-cols-2 gap-10 items-center">
          <div className="ic-fade">
            <span className="inline-block bg-white/70 backdrop-blur text-xs font-bold px-3 py-1.5 rounded-full text-[#F96302] mb-4">⚡ NEW: Same-day tool delivery to your job site</span>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-[1.05]" style={{color:'#2C2E2F'}}>
              Get tools & hardware delivered <span className="text-[#F96302]">in as fast as 90 min</span>
            </h1>
            <p className="mt-5 text-lg text-gray-700 max-w-md">Home Depot, Lowe's, Ace Hardware & more. Pro pricing. Same-day delivery to job sites and home shops.</p>

            <form className="mt-6 flex items-center gap-2 bg-white rounded-full p-1.5 shadow-md max-w-md">
              <div className="flex items-center gap-2 pl-4 flex-1">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6B6E72" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 1 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                <input className="flex-1 outline-none py-2 text-sm" placeholder="Enter your ZIP code" defaultValue="94103" />
              </div>
              <button className="ic-btn-primary px-6 py-3 text-sm ic-press">Find tools</button>
            </form>

            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-700">
              <div className="inline-flex items-center gap-1.5"><Truck className="w-4 h-4 text-[#F96302]" /> Free delivery on $45+</div>
              <div className="inline-flex items-center gap-1.5"><BadgePercent className="w-4 h-4 text-[#F96302]" /> Pro Xtra savings</div>
              <div className="inline-flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-[#F96302]" /> Right-tool guarantee</div>
            </div>
          </div>
          <div className="relative ic-fade hidden md:block">
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-[#FFCB05] rounded-full opacity-20" />
            <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-[#F96302] rounded-full opacity-15" />
            <img
              src="https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=900"
              alt="Power tools and hardware"
              className="relative rounded-3xl shadow-xl w-full aspect-[4/3] object-cover"
            />
            <div className="absolute bottom-4 left-4 bg-white rounded-2xl shadow-lg px-4 py-3 flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center"><Clock className="w-5 h-5 text-[#F96302]" /></div>
              <div>
                <p className="text-xs text-gray-500">Delivery time</p>
                <p className="font-bold text-sm">45–90 min</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories carousel */}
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

      {/* Popular near you */}
      <Section title="Popular hardware stores near you" action={{ to: '/stores', label: 'View all' }}>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {popularStores.slice(0, 10).map((s) => <StoreCard key={s.id} store={s} />)}
        </div>
      </Section>

      {/* Deals */}
      <Section title="Best Home Depot deals this week" action={{ to: '/store/homedepot', label: 'See all deals' }}>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {deals.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </Section>

      {/* Trending */}
      <Section title="Top sellers at The Home Depot" action={{ to: '/store/homedepot', label: 'Shop store' }}>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {trending.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </Section>

      {/* Banner */}
      <section className="max-w-[1400px] mx-auto px-4 lg:px-8 mt-14">
        <div className="rounded-3xl overflow-hidden relative" style={{background:'linear-gradient(135deg,#F96302 0%,#D85400 100%)'}}>
          <div className="grid md:grid-cols-2 items-center">
            <div className="p-8 md:p-12 text-white">
              <span className="inline-block bg-white/20 backdrop-blur text-xs font-bold px-3 py-1.5 rounded-full mb-4">EquipRunner+ Pro</span>
              <h3 className="text-3xl md:text-4xl font-extrabold leading-tight">Save more with $0 delivery fees on orders over $45</h3>
              <p className="mt-3 text-white/90">Built for contractors. Free trial for 14 days — cancel anytime.</p>
              <button className="mt-5 bg-white text-[#F96302] font-semibold px-6 py-3 rounded-full hover:bg-gray-50">Start free trial</button>
            </div>
            <div className="hidden md:block p-6">
              <img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=700" className="rounded-2xl w-full aspect-[4/3] object-cover" alt="" />
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <Section title="How EquipRunner works">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { n: '01', t: 'Shop your favorite hardware stores', d: 'Browse The Home Depot, Lowe’s, Ace, Harbor Freight, and more.', img:'https://images.unsplash.com/photo-1581244277943-fe4a9c777189?w=600' },
            { n: '02', t: 'A runner picks up your order', d: 'Verified runners locate every SKU and double-check the receipt.', img:'https://images.unsplash.com/photo-1581094288338-2244873d4f6f?w=600' },
            { n: '03', t: 'Delivered to your job site', d: 'Heavy lumber, paint, and power tools — right where you need them.', img:'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=600' },
          ].map((s) => (
            <div key={s.n} className="rounded-2xl bg-white border border-[var(--ic-border)] overflow-hidden ic-card">
              <div className="aspect-[16/10] overflow-hidden"><img src={s.img} alt="" className="w-full h-full object-cover" /></div>
              <div className="p-5">
                <span className="text-xs font-bold text-[#F96302]">STEP {s.n}</span>
                <h4 className="font-bold text-lg mt-1">{s.t}</h4>
                <p className="text-sm text-gray-600 mt-1">{s.d}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
};

export default Home;
