import React from 'react';
import { Search } from 'lucide-react';

const SearchBar = ({ value, onChange, onSubmit }) => (
  <form onSubmit={onSubmit} className="flex-1 max-w-2xl mx-auto">
    <div className="relative">
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search tools, hardware, lumber, paint, plumbing..."
        className="w-full bg-[#F6F7F8] hover:bg-[#EDEFF1] focus:bg-white focus:ring-2 focus:ring-[var(--ic-green)] outline-none border border-transparent focus:border-[var(--ic-green)] rounded-full pl-12 pr-4 py-3 text-[15px]"
      />
    </div>
  </form>
);

export default SearchBar;
