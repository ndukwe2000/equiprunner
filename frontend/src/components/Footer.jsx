import React from 'react';
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

const cols = [
  { title: 'Get to know us', items: ['About', 'Newsroom', 'Careers', 'Sustainability', 'Affiliates', 'Investor relations'] },
  { title: 'Help', items: ['Help Center', 'Safety', 'Promotions & Discounts', 'Contact us', 'Accessibility', 'Bonuses & rebates'] },
  { title: 'Become an Instacart user', items: ['Instacart+', 'Gift Cards', 'EBT SNAP', 'Senior Support Service', 'Refer a friend', 'Connected Stores'] },
  { title: 'Become a partner', items: ['Drive & Deliver', 'Publish on Instacart', 'Connect with shoppers', 'Sell on Instacart', 'Become a shopper'] },
];

const Footer = () => (
  <footer className="bg-[#F6F7F8] mt-16 pt-12 pb-6 border-t border-[var(--ic-border)]">
    <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {cols.map((c) => (
          <div key={c.title}>
            <h4 className="font-bold mb-3 text-sm">{c.title}</h4>
            <ul className="space-y-2 text-sm text-gray-700">
              {c.items.map((it) => (
                <li key={it}><a href="#" className="hover:underline">{it}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-t border-[var(--ic-border)] pt-6">
        <div className="flex items-center gap-2">
          <svg width="24" height="24" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#0AAD0A" /></svg>
          <span className="font-bold text-lg">Instacart</span>
          <span className="text-gray-500 text-sm ml-3">© 2024 Maplebear Inc. (a clone for demo)</span>
        </div>
        <div className="flex items-center gap-4 text-gray-600">
          <Facebook className="w-5 h-5 cursor-pointer hover:text-black" />
          <Instagram className="w-5 h-5 cursor-pointer hover:text-black" />
          <Twitter className="w-5 h-5 cursor-pointer hover:text-black" />
          <Youtube className="w-5 h-5 cursor-pointer hover:text-black" />
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
