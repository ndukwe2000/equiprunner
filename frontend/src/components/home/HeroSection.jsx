import React from 'react';
import { Clock, BadgePercent, ShieldCheck, Truck } from 'lucide-react';

const HERO_IMG = 'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=900';

const HeroSection = () => (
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
        <img src={HERO_IMG} alt="Power tools and hardware" className="relative rounded-3xl shadow-xl w-full aspect-[4/3] object-cover" />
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
);

export default HeroSection;
