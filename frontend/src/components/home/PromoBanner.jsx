import React from 'react';

const PROMO_IMG = 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=700';

const PromoBanner = () => (
  <section className="max-w-[1400px] mx-auto px-4 lg:px-8 mt-14">
    <div className="rounded-3xl overflow-hidden relative" style={{ background: 'linear-gradient(135deg,#F96302 0%,#D85400 100%)' }}>
      <div className="grid md:grid-cols-2 items-center">
        <div className="p-8 md:p-12 text-white">
          <span className="inline-block bg-white/20 backdrop-blur text-xs font-bold px-3 py-1.5 rounded-full mb-4">EquipRunner+ Pro</span>
          <h3 className="text-3xl md:text-4xl font-extrabold leading-tight">Save more with $0 delivery fees on orders over $45</h3>
          <p className="mt-3 text-white/90">Built for contractors. Free trial for 14 days — cancel anytime.</p>
          <button className="mt-5 bg-white text-[#F96302] font-semibold px-6 py-3 rounded-full hover:bg-gray-50">Start free trial</button>
        </div>
        <div className="hidden md:block p-6">
          <img src={PROMO_IMG} className="rounded-2xl w-full aspect-[4/3] object-cover" alt="" />
        </div>
      </div>
    </div>
  </section>
);

export default PromoBanner;
