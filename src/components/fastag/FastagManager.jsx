import React, { useState } from 'react';
import { useFleet } from '../../context/FleetContext';
import {
  Layers,
  ArrowDownToLine,
  Sliders,
  CheckCircle2,
  ShieldCheck,
  Building2,
  MapPin,
  Clock,
  Zap,
  RotateCw
} from 'lucide-react';

export const FastagManager = () => {
  const { fastagData, setIsLoadFundsModalOpen, setTargetCardForTopUp, addToast } = useFleet();

  const [autoRecharge, setAutoRecharge] = useState(fastagData.autoRechargeEnabled);
  const [minThreshold, setMinThreshold] = useState(fastagData.minimumThreshold);
  const [rechargeAmt, setRechargeAmt] = useState(fastagData.autoRechargeAmount);

  const handleSaveSettings = (e) => {
    e.preventDefault();
    addToast(
      'FASTag Auto-Recharge Updated',
      `Auto top-up set to ₹${Number(rechargeAmt).toLocaleString('en-IN')} when balance drops below ₹${Number(minThreshold).toLocaleString('en-IN')}.`,
      'success'
    );
  };

  const handleOpenTopUp = () => {
    setTargetCardForTopUp('fastag-pool');
    setIsLoadFundsModalOpen(true);
  };

  return (
    <div className="space-y-6 pb-12 text-left">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              FASTag & National Toll Management
            </h1>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-red-50 text-red-700 font-bold border border-red-200 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse" />
              NETC Fleet Integration
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Pooled commercial FASTag wallet with automated NHAI toll plaza reconciliation and zero plaza delays.
          </p>
        </div>

        <button
          onClick={handleOpenTopUp}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-red-600 via-rose-600 to-red-700 hover:from-red-500 hover:to-rose-500 text-white text-xs font-bold shadow-md shadow-red-500/25 transition-all self-start md:self-auto"
        >
          <ArrowDownToLine className="w-4 h-4" />
          <span>Top Up FASTag Reserve</span>
        </button>
      </div>

      {/* Wallet Cards Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Master Pooled Wallet Card (7 Cols) - Red Gradient Card */}
        <div className="lg:col-span-7 p-7 rounded-3xl border border-red-700/50 bg-gradient-to-br from-red-600 via-rose-700 to-red-950 text-white shadow-xl relative overflow-hidden flex flex-col justify-between">
          <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none" />

          <div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center text-white shadow-inner">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold text-red-100 uppercase tracking-wider block">
                    Central Toll Reserve
                  </span>
                  <span className="text-sm font-bold text-white font-mono">
                    {fastagData.accountNumber}
                  </span>
                </div>
              </div>

              <span className="text-xs font-mono font-bold text-white bg-white/20 px-3 py-1 rounded-full border border-white/30 backdrop-blur-sm">
                {fastagData.linkedBank}
              </span>
            </div>

            <div className="mt-8">
              <span className="text-xs text-red-100 font-medium block">
                Total Available Master Pool
              </span>
              <div className="flex items-baseline gap-3 mt-1">
                <span className="text-3xl sm:text-4xl font-black text-white font-mono">
                  ₹{fastagData.totalPooledBalance.toLocaleString('en-IN')}
                </span>
                <span className="text-xs text-emerald-300 font-bold flex items-center gap-1 bg-black/20 px-2 py-0.5 rounded-full">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Sufficient for ~14 days
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 pt-6 mt-6 border-t border-white/20 text-xs">
            <div>
              <span className="text-red-200 block text-[11px]">Active Linked Tags</span>
              <span className="text-white font-black font-mono text-base mt-0.5 block">
                {fastagData.totalActiveTags} Tags
              </span>
            </div>

            <div>
              <span className="text-red-200 block text-[11px]">Monthly Toll Spend</span>
              <span className="text-white font-black font-mono text-base mt-0.5 block">
                ₹{fastagData.monthlyTollSpend.toLocaleString('en-IN')}
              </span>
            </div>

            <div>
              <span className="text-red-200 block text-[11px]">Auto-Sweep Status</span>
              <span className="text-emerald-300 font-bold text-sm mt-0.5 block flex items-center gap-1">
                <Zap className="w-3.5 h-3.5" /> Active
              </span>
            </div>
          </div>
        </div>

        {/* Right: Auto-Recharge Policy Config (5 Cols) */}
        <div className="lg:col-span-5 p-6 rounded-3xl border border-slate-200 bg-white shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Sliders className="w-4 h-4 text-red-600" />
                Auto-Recharge Triggers
              </h3>
              <span
                className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                  autoRecharge
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                    : 'bg-slate-100 text-slate-500'
                }`}
              >
                {autoRecharge ? 'Enabled' : 'Disabled'}
              </span>
            </div>

            <form onSubmit={handleSaveSettings} className="mt-4 space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Minimum Balance Threshold (₹)
                </label>
                <input
                  type="number"
                  value={minThreshold}
                  onChange={(e) => setMinThreshold(Number(e.target.value))}
                  className="w-full rounded-xl bg-slate-50 border border-slate-200 text-slate-900 font-mono px-3 py-2 text-xs focus:border-red-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500/15"
                />
                <span className="text-[10px] text-slate-500 mt-1 block">
                  Recharge triggers automatically when pool balance falls below this.
                </span>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Recharge Top-Up Amount (₹)
                </label>
                <input
                  type="number"
                  value={rechargeAmt}
                  onChange={(e) => setRechargeAmt(Number(e.target.value))}
                  className="w-full rounded-xl bg-slate-50 border border-slate-200 text-slate-900 font-mono px-3 py-2 text-xs focus:border-red-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500/15"
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <label className="text-xs text-slate-700 flex items-center gap-2 cursor-pointer font-medium">
                  <input
                    type="checkbox"
                    checked={autoRecharge}
                    onChange={(e) => setAutoRecharge(e.target.checked)}
                    className="rounded border-slate-300 text-red-600 focus:ring-red-500 w-4 h-4"
                  />
                  <span>Enable 24/7 Auto-Debit</span>
                </label>

                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-bold text-xs transition-all shadow-md shadow-red-500/25"
                >
                  Save Settings
                </button>
              </div>
            </form>
          </div>

          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-600 mt-4 font-medium">
            Zero blacklisting guarantee: Prevents toll plaza double penalties and gate delays.
          </div>
        </div>
      </div>

      {/* Recent Toll Plazas History */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Clock className="w-4 h-4 text-red-600" />
              Live Highway Toll Plaza Deductions
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Electronic Toll Collection (ETC) audit logs on national corridors.
            </p>
          </div>

          <button
            onClick={() => addToast('NETC Refreshed', 'Synced with NHAI central toll gateway.', 'info')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold shadow-sm"
          >
            <RotateCw className="w-3 h-3 text-red-600" />
            <span>Refresh Gateway</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-bold text-[10px] tracking-wider">
              <tr>
                <th className="px-4 py-3">Toll Plaza Name</th>
                <th className="px-4 py-3">National Highway</th>
                <th className="px-4 py-3">Vehicle Plate</th>
                <th className="px-4 py-3">ETC Lane</th>
                <th className="px-4 py-3">Deduction (₹)</th>
                <th className="px-4 py-3">Timestamp</th>
                <th className="px-4 py-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {fastagData.recentTollPlazas.map((plaza) => (
                <tr key={plaza.id} className="hover:bg-red-50/30 transition-colors">
                  <td className="px-4 py-3.5">
                    <span className="font-bold text-slate-900 block">{plaza.name}</span>
                    <span className="text-[10px] text-slate-500">{plaza.direction}</span>
                  </td>

                  <td className="px-4 py-3.5 font-mono text-red-600 font-bold">
                    {plaza.highway}
                  </td>

                  <td className="px-4 py-3.5">
                    <span className="font-mono text-xs font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                      {plaza.vehiclePlate}
                    </span>
                  </td>

                  <td className="px-4 py-3.5 text-slate-600 text-xs">
                    {plaza.lane}
                  </td>

                  <td className="px-4 py-3.5 font-mono font-black text-slate-900 text-sm">
                    ₹{plaza.amount}
                  </td>

                  <td className="px-4 py-3.5 text-slate-500 font-mono text-[11px]">
                    {plaza.timestamp}
                  </td>

                  <td className="px-4 py-3.5 text-right">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase bg-emerald-50 text-emerald-800 border border-emerald-200">
                      <CheckCircle2 className="w-3 h-3" />
                      Paid
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
