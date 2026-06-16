import React from 'react';
import { CreditCard } from 'lucide-react';

const PaymentBlock = () => (
  <div className="border border-[var(--ic-border)] rounded-2xl p-5">
    <div className="flex items-start gap-3">
      <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center">
        <CreditCard className="w-5 h-5 text-[#F96302]" />
      </div>
      <div className="flex-1">
        <p className="font-bold">Payment</p>
        <p className="text-sm text-gray-600">Visa ending in •4242</p>
      </div>
      <button className="text-sm font-semibold ic-link">Change</button>
    </div>
  </div>
);

export default PaymentBlock;
