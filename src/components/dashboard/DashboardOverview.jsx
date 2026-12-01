import React, { useState } from 'react';
import { useFleet } from '../../context/FleetContext';
import { CorridorMap } from './CorridorMap';
import { FyleHeroSection } from '../common/FyleHeroSection';
import {
  TrendingUp,
  CreditCard,
  Truck,
  Fuel,
  Layers,
  Receipt,
  ArrowUpRight,
  ArrowDownRight,
  ArrowDownToLine,
  Plus,
  ShieldCheck,
  Clock,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  ChevronRight
} from 'lucide-react';

export const DashboardOverview = () => {
  const {
    company,
    cards,
    vehicles,
    transactions,
    driverExpenses,
    fastagData,
    setActiveTab,
    setIsIssueCardModalOpen,
    setIsLoadFundsModalOpen,
    setTargetCardForTopUp,
    setSelectedCardId,
    totalFleetSpend,
    totalFuelSpend,
    totalTollSpend,
    activeCardsCount,
    frozenCardsCount,
    pendingApprovalsCount,
    inTransitVehiclesCount,
  } = useFleet();

  const [selectedSpendView, setSelectedSpendView] = useState('category'); // 'category' | 'trend'

  // Spend by Category calculation
  const spendCategories = [
    {
      name: 'Fuel & DEF (HSD/CNG)',
      amount: totalFuelSpend,
      color: 'bg-rose-600',
      percent: Math.round((totalFuelSpend / (totalFleetSpend || 1)) * 100),
    },
    {
      name: 'FASTag Highway Tolls',
      amount: totalTollSpend,
      color: 'bg-rose-400',
      percent: Math.round((totalTollSpend / (totalFleetSpend || 1)) * 100),
    },
    {
      name: 'Driver Allowances (Batta)',
      amount: 148500,
      color: 'bg-amber-500',
      percent: 18,
    },
    {
      name: 'Maintenance & Spares',
      amount: 86400,
      color: 'bg-slate-600',
      percent: 11,
    },
  ];

  return (
    <div className="space-y-6 pb-12 text-left">
      {/* Clean Minimal Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-1 border-b border-slate-100">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Dashboard
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Real-time spend governance and operations summary for <span className="font-semibold text-slate-700">{company.name}</span>
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => {
              setTargetCardForTopUp('fastag-pool');
              setIsLoadFundsModalOpen(true);
            }}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition-colors shadow-sm"
          >
            <ArrowDownToLine strokeWidth={1.75} className="w-4 h-4 text-slate-500" />
            <span>Top Up FASTag</span>
          </button>

          <button
            onClick={() => setIsIssueCardModalOpen(true)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold shadow-sm transition-colors"
          >
            <Plus strokeWidth={2} className="w-4 h-4" />
            <span>Issue Card</span>
          </button>
        </div>
      </div>

      {/* Clean 4-Metric Executive Strip — Clutter-free & Minimal */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1: Total Fleet Spend */}
        <div className="p-5 rounded-xl border border-slate-200 bg-white shadow-sm hover:border-slate-300 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">
              Month-to-Date Spend
            </span>
            <span className="text-[11px] text-emerald-700 font-semibold flex items-center px-1.5 py-0.5 rounded bg-emerald-50 border border-emerald-200/60 tabular-nums">
              <ArrowUpRight className="w-3 h-3 mr-0.5" />
              +4.2%
            </span>
          </div>
          <div className="mt-3 text-2xl font-bold text-slate-900 tracking-tight tabular-nums">
            ₹{(company.currentMonthSpend).toLocaleString('en-IN')}
          </div>
          <div className="mt-1.5 text-[11px] text-slate-400 tabular-nums">
            Budget cap: ₹{(company.totalMonthlyBudget / 100000).toFixed(1)}L
          </div>
        </div>

        {/* Metric 2: Active Cards */}
        <div
          onClick={() => setActiveTab('cards')}
          className="p-5 rounded-xl border border-slate-200 bg-white hover:border-slate-300 cursor-pointer transition-colors shadow-sm"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">
              Commercial Cards
            </span>
            <CreditCard strokeWidth={1.75} className="w-4 h-4 text-slate-400" />
          </div>
          <div className="mt-3 text-2xl font-bold text-slate-900 tracking-tight tabular-nums">
            {activeCardsCount} <span className="text-sm font-normal text-slate-500">Active</span>
          </div>
          <div className="mt-1.5 text-[11px] text-slate-400">
            {cards.length} corporate cards issued
          </div>
        </div>

        {/* Metric 3: FASTag Pool */}
        <div
          onClick={() => setActiveTab('fastag')}
          className="p-5 rounded-xl border border-slate-200 bg-white hover:border-slate-300 cursor-pointer transition-colors shadow-sm"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">
              FASTag Toll Pool
            </span>
            <Layers strokeWidth={1.75} className="w-4 h-4 text-slate-400" />
          </div>
          <div className="mt-3 text-2xl font-bold text-slate-900 tracking-tight tabular-nums">
            ₹{fastagData.totalPooledBalance.toLocaleString('en-IN')}
          </div>
          <div className="mt-1.5 text-[11px] text-emerald-700 font-medium flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span>All {fastagData.totalActiveTags} highway tags active</span>
          </div>
        </div>

        {/* Metric 4: Vehicles in Transit */}
        <div
          onClick={() => setActiveTab('vehicles')}
          className="p-5 rounded-xl border border-slate-200 bg-white hover:border-slate-300 cursor-pointer transition-colors shadow-sm"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">
              Freight Fleet
            </span>
            <Truck strokeWidth={1.75} className="w-4 h-4 text-slate-400" />
          </div>
          <div className="mt-3 text-2xl font-bold text-slate-900 tracking-tight tabular-nums">
            {inTransitVehiclesCount} <span className="text-sm font-normal text-slate-500">En Route</span>
          </div>
          <div className="mt-1.5 text-[11px] text-slate-400">
            {vehicles.length} total commercial trucks
          </div>
        </div>
      </div>

      {/* Main Analytics Row: Spend Breakdown & 30-Day Trajectory */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Spend Breakdown by Category (7 Cols) */}
        <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm sm:text-base font-bold text-slate-900 tracking-tight">
                  Operating Spend by Category
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Consolidated breakdown across fuel, highway tolls, batta, and maintenance.
                </p>
              </div>
              <span className="text-xs text-slate-700 font-semibold bg-slate-100 px-2.5 py-1 rounded-md tabular-nums">
                ₹{(totalFleetSpend || company.currentMonthSpend).toLocaleString('en-IN')} Total
              </span>
            </div>

            {/* Visual Stacked Progress Bar */}
            <div className="w-full h-2 rounded-full bg-slate-100 flex overflow-hidden mt-5">
              <div style={{ width: '52%' }} className="h-full bg-rose-600" title="Fuel (52%)" />
              <div style={{ width: '22%' }} className="h-full bg-rose-400" title="FASTag Tolls (22%)" />
              <div style={{ width: '15%' }} className="h-full bg-amber-400" title="Driver Batta (15%)" />
              <div style={{ width: '11%' }} className="h-full bg-slate-400" title="Maintenance (11%)" />
            </div>

            {/* Clean Minimal Category List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-4">
              {spendCategories.map((cat, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-lg border border-slate-100 bg-slate-50/60 flex items-center justify-between"
                >
                  <div className="flex items-center gap-2.5">
                    <span className={`w-2.5 h-2.5 rounded-full ${cat.color}`} />
                    <div>
                      <span className="text-xs font-semibold text-slate-800 block">
                        {cat.name}
                      </span>
                      <span className="text-[11px] text-slate-400 tabular-nums">
                        {cat.percent}% of budget
                      </span>
                    </div>
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-slate-900 tabular-nums">
                    ₹{cat.amount.toLocaleString('en-IN')}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Partner Program Rebates */}
          <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-2 h-2 rounded-full bg-rose-600 flex-shrink-0" />
              <div className="text-left">
                <span className="text-xs font-semibold text-slate-800 block">
                  HPCL & IOCL Partner Discount Applied
                </span>
                <span className="text-[11px] text-slate-500">
                  ₹51,210 cash rebate credited to Zaggle corporate settlement account.
                </span>
              </div>
            </div>
            <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200/60 tabular-nums">
              1.8% Net Credited
            </span>
          </div>
        </div>

        {/* 30-Day Spend Trend (5 Cols) */}
        <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between">
              <h3 className="text-sm sm:text-base font-bold text-slate-900 tracking-tight">
                30-Day Financial Trajectory
              </h3>
              <span className="text-xs text-slate-500 tabular-nums">Daily Avg: ₹94,850</span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Daily automated reconciliation across POS card swipes and toll lanes.
            </p>

            {/* Enterprise Clean SVG Trendline */}
            <div className="h-44 w-full mt-3 flex items-end">
              <svg viewBox="0 0 400 160" className="w-full h-full overflow-visible">
                <defs>
                  <linearGradient id="spendGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#E11D48" stopOpacity="0.12" />
                    <stop offset="100%" stopColor="#E11D48" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                {/* Horizontal Guide lines */}
                <line x1="0" y1="30" x2="400" y2="30" stroke="#f1f5f9" strokeDasharray="3 3" />
                <line x1="0" y1="80" x2="400" y2="80" stroke="#f1f5f9" strokeDasharray="3 3" />
                <line x1="0" y1="130" x2="400" y2="130" stroke="#f1f5f9" strokeDasharray="3 3" />

                {/* Area fill */}
                <path
                  d="M 0 130 Q 50 110 100 85 T 200 70 T 300 95 T 400 45 L 400 155 L 0 155 Z"
                  fill="url(#spendGrad)"
                />
                {/* Line with animated draw effect */}
                <path
                  d="M 0 130 Q 50 110 100 85 T 200 70 T 300 95 T 400 45"
                  fill="none"
                  stroke="#E11D48"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                {/* Peak point marker */}
                <circle cx="400" cy="45" r="3.5" fill="#E11D48" />
              </svg>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100">
            <div className="p-3 rounded-lg bg-slate-50/70 border border-slate-100">
              <span className="text-[10px] text-slate-500 uppercase font-semibold block">
                GST Input Tax Credit
              </span>
              <span className="text-base font-bold text-slate-900 mt-0.5 block tabular-nums">
                ₹3,14,200
              </span>
              <span className="text-[10px] text-emerald-700 font-medium">100% Invoices Matched</span>
            </div>

            <div className="p-3 rounded-lg bg-slate-50/70 border border-slate-100">
              <span className="text-[10px] text-slate-500 uppercase font-semibold block">
                Average Fleet Fuel Economy
              </span>
              <span className="text-base font-bold text-slate-900 mt-0.5 block tabular-nums">
                3.92 km/L
              </span>
              <span className="text-[10px] text-slate-500 font-medium">Target Band: 3.8 - 4.1</span>
            </div>
          </div>
        </div>
      </div>

      {/* GIS Freight Corridor Logistics Tracker */}
      <CorridorMap />

      {/* Recent Swipes & Real-Time Transaction Feed */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2 tracking-tight">
              <Clock strokeWidth={1.75} className="w-4 h-4 text-slate-500" />
              Live Commercial Settlement Feed
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Instant reconciliation across fuel POS terminals, FASTag electronic toll lanes, and driver batta.
            </p>
          </div>

          <button
            onClick={() => setActiveTab('transactions')}
            className="text-xs text-rose-600 hover:text-rose-700 font-semibold flex items-center gap-1 group"
          >
            <span>View Full Ledger</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        {/* Transactions Table with rock-solid tabular alignment */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50/80 border-b border-slate-200/80 text-slate-500 uppercase font-semibold text-[10px] tracking-wider">
              <tr>
                <th className="px-4 py-2.5">Timestamp</th>
                <th className="px-4 py-2.5">Merchant / Plaza</th>
                <th className="px-4 py-2.5">Driver & Vehicle</th>
                <th className="px-4 py-2.5">Category</th>
                <th className="px-4 py-2.5 text-right">Amount</th>
                <th className="px-4 py-2.5">Status</th>
                <th className="px-4 py-2.5 text-right">GST Tag</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {transactions.slice(0, 5).map((txn) => (
                <tr
                  key={txn.id}
                  className="hover:bg-slate-50/70 transition-colors"
                >
                  <td className="px-4 py-3 text-slate-400 text-[11px] font-mono tabular-nums">
                    {txn.timestamp}
                  </td>
                  <td className="px-4 py-3">
                    <span className="font-semibold text-slate-900 block">{txn.merchantName}</span>
                    <span className="text-[10px] text-slate-500">{txn.location}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-slate-800 block font-medium">{txn.driverName}</span>
                    <span className="text-[10px] font-mono font-medium text-slate-600 bg-slate-100 px-1.5 py-0.2 rounded inline-block mt-0.5">
                      {txn.vehiclePlate}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-xs text-slate-600">{txn.subCategory}</span>
                  </td>
                  <td className="px-4 py-3 font-semibold text-slate-900 text-right tabular-nums">
                    ₹{txn.amount.toLocaleString('en-IN')}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium ${
                        txn.status === 'SUCCESS'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/60'
                          : 'bg-rose-50 text-rose-700 border border-rose-200/60'
                      }`}
                    >
                      {txn.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    {txn.itcEligible ? (
                      <span className="text-[10px] font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200/60">
                        ITC 18% Verified
                      </span>
                    ) : (
                      <span className="text-[10px] text-slate-400 font-medium">Exempt</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {/* Fyle-style Card Showcase Section */}
      <FyleHeroSection />
    </div>
  );
};
