import React from 'react';
import { useFleet } from '../../context/FleetContext';
import {
  LayoutDashboard,
  CreditCard,
  Truck,
  Receipt,
  Layers,
  History,
  ShieldCheck,
  Fuel,
  LifeBuoy
} from 'lucide-react';

export const Sidebar = () => {
  const {
    activeTab,
    setActiveTab,
    cards,
    vehicles,
    pendingApprovalsCount,
    inTransitVehiclesCount,
    company,
  } = useFleet();

  const sections = [
    {
      title: 'Financial Operations',
      items: [
        {
          id: 'dashboard',
          label: 'Fleet Dashboard',
          icon: LayoutDashboard,
          badge: null,
        },
        {
          id: 'cards',
          label: 'Zaggle Fleet Cards',
          icon: CreditCard,
          badge: `${cards.length}`,
        },
        {
          id: 'expenses',
          label: 'Driver Batta & Claims',
          icon: Receipt,
          badge: pendingApprovalsCount > 0 ? `${pendingApprovalsCount}` : null,
          badgeColor: 'bg-amber-50 text-amber-700 border border-amber-200/80',
        },
        {
          id: 'transactions',
          label: 'Transactions & GST',
          icon: History,
          badge: null,
        },
      ],
    },
    {
      title: 'Fleet & Toll Infrastructure',
      items: [
        {
          id: 'vehicles',
          label: 'Vehicle Directory',
          icon: Truck,
          badge: `${inTransitVehiclesCount} Live`,
          badgeColor: 'bg-emerald-50 text-emerald-700 border border-emerald-200/80',
        },
        {
          id: 'fastag',
          label: 'FASTag Highway Tolls',
          icon: Layers,
          badge: null,
        },
        {
          id: 'policies',
          label: 'Spend Policy & Rules',
          icon: ShieldCheck,
          badge: null,
        },
      ],
    },
  ];

  const percentSpend = Math.min(
    100,
    Math.round((company.currentMonthSpend / company.totalMonthlyBudget) * 100)
  );

  return (
    <aside className="w-64 flex-shrink-0 border-r border-slate-200/80 bg-white flex flex-col justify-between p-4 min-h-[calc(100vh-4rem)] select-none">
      <div className="space-y-6">
        {sections.map((section, sIdx) => (
          <div key={sIdx}>
            <span className="px-3 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              {section.title}
            </span>
            <nav className="mt-1.5 space-y-0.5">
              {section.items.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs transition-colors group text-left ${
                      isActive
                        ? 'bg-rose-50/80 text-rose-700 font-semibold border-l-2 border-rose-600 pl-2.5'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 font-medium'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Icon
                        strokeWidth={1.75}
                        className={`w-4 h-4 flex-shrink-0 transition-colors ${
                          isActive
                            ? 'text-rose-600'
                            : 'text-slate-400 group-hover:text-slate-600'
                        }`}
                      />
                      <span className="truncate">{item.label}</span>
                    </div>

                    {item.badge && (
                      <span
                        className={`text-[10px] px-1.5 py-0.5 rounded font-medium tabular-nums ${
                          item.badgeColor
                            ? item.badgeColor
                            : isActive
                            ? 'bg-rose-100/70 text-rose-800'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>
        ))}

        {/* Commercial Partner Rebates Card */}
        <div className="p-3 rounded-xl border border-slate-200/80 bg-slate-50/70 text-left">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-800 flex items-center gap-1.5">
              <Fuel strokeWidth={1.75} className="w-3.5 h-3.5 text-rose-600" />
              Fuel Rebates
            </span>
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 font-medium border border-emerald-200/60 tabular-nums">
              1.8% Net
            </span>
          </div>
          <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
            Zaggle commercial cards with HPCL & IOCL automatically credit fuel rebates.
          </p>
          <div className="mt-2.5 flex items-center justify-between text-[11px] text-slate-600 pt-2 border-t border-slate-200/60">
            <span className="text-slate-500">Credited (MTD)</span>
            <span className="text-emerald-700 font-semibold tabular-nums">₹51,210</span>
          </div>
        </div>
      </div>

      {/* Monthly Spend Budget Meter & Support */}
      <div className="pt-4 border-t border-slate-200/80 space-y-3">
        <div className="px-1 text-left">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="text-slate-500 font-medium">Monthly Spend Cap</span>
            <span className="text-slate-900 font-semibold tabular-nums">{percentSpend}%</span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                percentSpend > 85 ? 'bg-amber-500' : 'bg-rose-600'
              }`}
              style={{ width: `${percentSpend}%` }}
            />
          </div>
          <div className="flex justify-between text-[11px] text-slate-500 mt-1.5 font-medium tabular-nums">
            <span>₹{(company.currentMonthSpend / 100000).toFixed(1)}L spent</span>
            <span className="text-slate-400">₹{(company.totalMonthlyBudget / 100000).toFixed(1)}L limit</span>
          </div>
        </div>

        <div className="flex items-center justify-between px-1 pt-2 text-xs text-slate-500 border-t border-slate-100">
          <span className="flex items-center gap-1.5 font-medium text-slate-600">
            <LifeBuoy strokeWidth={1.75} className="w-3.5 h-3.5 text-slate-400" />
            Priority Support
          </span>
          <span className="text-[11px] text-slate-700 font-semibold tracking-tight">1800-ZAGGLE</span>
        </div>
      </div>
    </aside>
  );
};
