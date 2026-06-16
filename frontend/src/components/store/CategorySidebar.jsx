import React from 'react';
import { categories } from '../../mock';

const CategorySidebar = ({ activeCat, onSelect }) => (
  <aside className="hidden lg:block w-60 shrink-0 sticky top-24 self-start">
    <h3 className="font-bold text-base mb-3">Categories</h3>
    <ul className="space-y-1">
      <li>
        <button
          onClick={() => onSelect('all')}
          className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium ${activeCat === 'all' ? 'bg-[#FFF4E8] text-[#F96302]' : 'hover:bg-gray-100'}`}
        >
          All categories
        </button>
      </li>
      {categories.map((c) => (
        <li key={c.id}>
          <button
            onClick={() => onSelect(c.id)}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium ${activeCat === c.id ? 'bg-[#FFF4E8] text-[#F96302]' : 'hover:bg-gray-100'}`}
          >
            {c.name}
          </button>
        </li>
      ))}
    </ul>
  </aside>
);

export default CategorySidebar;
