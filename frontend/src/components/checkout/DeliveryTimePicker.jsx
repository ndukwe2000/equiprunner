import React from 'react';
import { Clock } from 'lucide-react';

const OPTIONS = [
  { id: 'priority', label: 'Priority', sub: '60 min', extra: 4.99 },
  { id: 'standard', label: 'Standard', sub: '90 min', extra: 0 },
  { id: 'schedule', label: 'Schedule', sub: 'Pick time', extra: 0 },
];

const DeliveryTimePicker = ({ value, onChange }) => (
  <div className="border border-[var(--ic-border)] rounded-2xl p-5">
    <div className="flex items-start gap-3">
      <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center">
        <Clock className="w-5 h-5 text-[#F96302]" />
      </div>
      <div className="flex-1">
        <p className="font-bold mb-3">Delivery time</p>
        <div className="grid grid-cols-3 gap-2">
          {OPTIONS.map((o) => (
            <button
              key={o.id}
              onClick={() => onChange(o.id)}
              className={`text-left p-3 rounded-xl border-2 transition-colors ${value === o.id ? 'border-[#F96302] bg-[#FFF4E8]' : 'border-[var(--ic-border)] hover:border-gray-300'}`}
            >
              <p className="font-bold text-sm">{o.label}</p>
              <p className="text-xs text-gray-600">{o.sub}</p>
              <p className="text-xs mt-1 font-semibold">{o.extra ? `+$${o.extra.toFixed(2)}` : 'Free'}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default DeliveryTimePicker;
