import React, { useState } from 'react';
import { useFleet } from '../../context/FleetContext';
import { X, ArrowDownToLine, CreditCard, Building2, CheckCircle2, Layers } from 'lucide-react';

export const LoadFundsModal = () => {
  const {
    isLoadFundsModalOpen,
    setIsLoadFundsModalOpen,
    cards,
    targetCardForTopUp,
    setTargetCardForTopUp,
    loadFunds,
    fastagData,
  } = useFleet();

  const [amount, setAmount] = useState('25000');
  const [paymentMethod, setPaymentMethod] = useState('Corporate Net Banking (HDFC)');
  const [notes, setNotes] = useState('Trip Advance replenishment');

  if (!isLoadFundsModalOpen) return null;

  const currentSelectedCardId = targetCardForTopUp || cards[0]?.id || 'fastag-pool';

  const quickPills = [5000, 15000, 25000, 50000, 100000];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!amount || Number(amount) <= 0) return;
    loadFunds(currentSelectedCardId, amount, paymentMethod);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in">
      <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white shadow-2xl overflow-hidden animate-in zoom-in-95 text-left">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/70">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-red-600 via-rose-600 to-red-700 flex items-center justify-center text-white shadow-md shadow-red-500/25">
              <ArrowDownToLine className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">Load Funds / Instant Top-Up</h3>
              <p className="text-xs text-slate-500">Credit balance to fleet cards or master toll pool</p>
            </div>
          </div>
          <button
            onClick={() => setIsLoadFundsModalOpen(false)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Destination Selector */}
          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1.5">
              Select Destination Account
            </label>
            <select
              value={currentSelectedCardId}
              onChange={(e) => setTargetCardForTopUp(e.target.value)}
              className="w-full rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs px-3 py-2.5 focus:border-red-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500/15"
            >
              <optgroup label="Central Wallets">
                <option value="fastag-pool">
                  FASTag Master Toll Pool (Current Balance: ₹{fastagData.totalPooledBalance.toLocaleString('en-IN')})
                </option>
              </optgroup>
              <optgroup label="Individual Fleet Cards">
                {cards.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.cardHolder} — {c.vehiclePlate} ({c.maskedNumber}) [Bal: ₹{c.balance.toLocaleString('en-IN')}]
                  </option>
                ))}
              </optgroup>
            </select>
          </div>

          {/* Amount and Quick Select Pills */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-bold text-slate-700">
                Top-Up Amount (₹ INR)
              </label>
              <span className="text-[11px] text-slate-500">Zero surcharge on fuel/toll credits</span>
            </div>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-base font-black text-red-600 font-mono">
                ₹
              </span>
              <input
                type="number"
                required
                min="100"
                step="100"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-base font-mono font-black pl-8 pr-4 py-2.5 focus:border-red-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500/15"
              />
            </div>

            {/* Quick Pills */}
            <div className="flex flex-wrap gap-2 mt-2.5">
              {quickPills.map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setAmount(String(val))}
                  className={`text-xs px-2.5 py-1 rounded-lg border font-mono transition-all font-semibold ${
                    Number(amount) === val
                      ? 'border-red-500 bg-red-50 text-red-700 font-bold'
                      : 'border-slate-200 bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  +₹{val.toLocaleString('en-IN')}
                </button>
              ))}
            </div>
          </div>

          {/* Payment Method */}
          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1.5">
              Source of Funds
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {[
                { id: 'Corporate Net Banking (HDFC)', title: 'HDFC Corporate Bank', desc: 'Pre-approved direct mandate' },
                { id: 'Zaggle Credit Line (Revolving)', title: 'Zaggle Credit Line', desc: '30-day interest-free credit' },
                { id: 'ICICI Virtual Account RTGS', title: 'ICICI CMS Pool', desc: 'Instant 24/7 RTGS sweep' },
                { id: 'Corporate UPI Auto-Debit', title: 'Corporate UPI AutoPay', desc: 'Instant UPI 2.0 mandate' },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setPaymentMethod(m.id)}
                  className={`p-2.5 rounded-xl border text-left transition-all ${
                    paymentMethod === m.id
                      ? 'border-red-500 bg-red-50/70 text-slate-900 shadow-sm'
                      : 'border-slate-200 bg-white text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <span className="text-xs font-bold block">{m.title}</span>
                  <span className="text-[10px] text-slate-500 block mt-0.5 font-medium">{m.desc}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setIsLoadFundsModalOpen(false)}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-red-600 via-rose-600 to-red-700 hover:from-red-500 hover:to-rose-500 text-white text-xs font-bold shadow-md shadow-red-500/25 transition-all flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Confirm & Credit ₹{Number(amount || 0).toLocaleString('en-IN')}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
