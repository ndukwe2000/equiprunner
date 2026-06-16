import React from 'react';

const STEPS = [
  { n: '01', t: 'Shop your favorite hardware stores', d: 'Browse The Home Depot, Lowe’s, Ace, Harbor Freight, and more.', img: 'https://images.unsplash.com/photo-1581244277943-fe4a9c777189?w=600' },
  { n: '02', t: 'A runner picks up your order', d: 'Verified runners locate every SKU and double-check the receipt.', img: 'https://images.unsplash.com/photo-1581094288338-2244873d4f6f?w=600' },
  { n: '03', t: 'Delivered to your job site', d: 'Heavy lumber, paint, and power tools — right where you need them.', img: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=600' },
];

const HowItWorks = () => (
  <div className="grid md:grid-cols-3 gap-6">
    {STEPS.map((s) => (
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
);

export default HowItWorks;
