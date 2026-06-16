import React from 'react';
import { MapPin } from 'lucide-react';

const AddressBlock = () => (
  <div className="border border-[var(--ic-border)] rounded-2xl p-5">
    <div className="flex items-start gap-3">
      <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center">
        <MapPin className="w-5 h-5 text-[#F96302]" />
      </div>
      <div className="flex-1">
        <p className="font-bold">Job-site delivery address</p>
        <p className="text-sm text-gray-600">123 Construction Way</p>
        <p className="text-sm text-gray-600">San Francisco, CA 94103</p>
      </div>
      <button className="text-sm font-semibold ic-link">Change</button>
    </div>
  </div>
);

export default AddressBlock;
