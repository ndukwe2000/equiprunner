import React from 'react';

const TIP_VALUES = [2, 3, 5, 7, 10];

const TipPicker = ({ value, onChange }) => (
  <div className="border border-[var(--ic-border)] rounded-2xl p-5">
    <p className="font-bold mb-1">Runner tip</p>
    <p className="text-sm text-gray-600 mb-3">100% of your tip goes directly to your delivery runner.</p>
    <div className="flex flex-wrap gap-2">
      {TIP_VALUES.map((t) => (
        <button key={t} onClick={() => onChange(t)} className={`ic-chip ${value === t ? 'active' : ''}`}>${t}</button>
      ))}
      <button onClick={() => onChange(0)} className={`ic-chip ${value === 0 ? 'active' : ''}`}>None</button>
    </div>
  </div>
);

export default TipPicker;
