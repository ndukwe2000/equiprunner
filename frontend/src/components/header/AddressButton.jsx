import React from 'react';
import { MapPin, ChevronDown } from 'lucide-react';

const AddressButton = () => (
  <button className="hidden md:flex items-center gap-1.5 ml-2 px-3 py-2 rounded-full hover:bg-gray-100 text-sm font-medium">
    <MapPin className="w-4 h-4" />
    <span>90 min</span>
    <span className="text-gray-500">· 123 Job Site Rd</span>
    <ChevronDown className="w-4 h-4" />
  </button>
);

export default AddressButton;
