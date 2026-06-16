import React from 'react';
import { categories } from '../../mock';

const CategoryChips = ({ activeCat, onSelect }) => (
  <div className="flex gap-2 overflow-x-auto no-scrollbar lg:hidden">
    <button onClick={() => onSelect('all')} className={`ic-chip ${activeCat === 'all' ? 'active' : ''}`}>All</button>
    {categories.map((c) => (
      <button key={c.id} onClick={() => onSelect(c.id)} className={`ic-chip ${activeCat === c.id ? 'active' : ''}`}>
        {c.name}
      </button>
    ))}
  </div>
);

export default CategoryChips;
