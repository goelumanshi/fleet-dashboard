import React, { useState, useRef, useEffect } from 'react';
import { useFleet } from '../../context/FleetContext';
import { useAuth } from '../../context/AuthContext';
import {
  CreditCard,
  Plus,
  ArrowDownToLine,
  Bell,
  Search,
  Truck,
  ShieldCheck,
  ChevronDown,
  Building2,
  AlertCircle,
  CheckCircle,
  ExternalLink,
  LogOut,
  User,
  Sparkles,
} from 'lucide-react';

export const Navbar = () => {
  const {
    company,
    fastagData,
    setIsIssueCardModalOpen,
    setIsLoadFundsModalOpen,
    setTargetCardForTopUp,
    globalSearch,
    setGlobalSearch,
    setActiveTab,
    pendingApprovalsCount,
    cards,
    setSelectedCardId,
    triggerTelemetryBoot,
  } = useFleet();

  const { user, signOut } = useAuth();

  const [showNotifications, setShowNotifications] = useState(false);
  const [showCompanyMenu, setShowCompanyMenu] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const notifications = [
    {
      id: 1,
      type: 'warning',
      title: 'MCC Policy Violation Blocked',
      desc: 'Card ending in 2018 attempted unauthorized swipe at Electronics store in Ambala.',
      time: '18 mins ago',
    },
    {
      id: 2,
      type: 'info',
      title: 'FASTag Toll Deduction',
      desc: 'Vehicle MH 12 RN 4022 passed Khed-Shivapur Plaza (₹185 deducted).',
      time: '32 mins ago',
    },
    {
      id: 3,
      type: 'success',
      title: 'Auto-Recharge Triggered',
      desc: '₹75,000 corporate net-banking credit synced to FASTag Master Pool.',
      time: '2 hours ago',
    },
    {
      id: 4,
      type: 'alert',
      title: `${pendingApprovalsCount} Driver Expense Slips Pending`,
      desc: 'New fuel topup & weighbridge receipts await manager approval.',
      time: '3 hours ago',
    },
  ];

  const handleOpenTopUp = () => {
    setTargetCardForTopUp(cards[0]?.id || 'fastag-pool');
    setIsLoadFundsModalOpen(true);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/90 bg-white/95 backdrop-blur-xl shadow-sm">
      <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Brand & Organization */}
        <div className="flex items-center gap-6">
          <div
            onClick={() => setActiveTab('dashboard')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-8 h-8 rounded-lg bg-[#E11D48] flex items-center justify-center text-white shadow-xs">
              <Truck className="w-4 h-4 text-white" strokeWidth={2} />
            </div>
            <div>
              <div className="flex items-center gap-1.5 leading-none">
                <span className="font-bold tracking-tight text-base text-slate-900">
                  Zaggle
                </span>
                <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-red-50 text-red-700 border border-red-200 uppercase tracking-wide">
                  Fleet
                </span>
              </div>
              <p className="text-[10px] text-slate-400 font-medium mt-1">
                Commercial Spend & Cards
              </p>
            </div>
          </div>

          <div className="hidden md:block h-5 w-px bg-slate-200" />

          {/* Company Switcher */}
          <div className="relative hidden md:block">
            <button
              onClick={() => setShowCompanyMenu(!showCompanyMenu)}
              className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-medium transition-all shadow-2xs"
            >
              <Building2 className="w-3.5 h-3.5 text-slate-500" strokeWidth={1.75} />
              <span className="font-semibold text-slate-800">{company.name}</span>
              <span className="text-[10px] bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded font-mono font-medium">
                {company.fleetCode}
              </span>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </button>

            {showCompanyMenu && (
              <div className="absolute left-0 mt-2 w-72 rounded-xl border border-slate-200 bg-white shadow-2xl p-2 z-50 animate-in fade-in slide-in-from-top-2">
                <div className="px-3 py-2 border-b border-slate-100">
                  <p className="text-xs text-slate-500">Enterprise Account</p>
                  <p className="text-sm font-bold text-slate-900 mt-0.5">{company.name}</p>
                  <p className="text-[11px] text-emerald-600 font-medium flex items-center gap-1 mt-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block animate-pulse"></span>
                    Verified Commercial Fleet
                  </p>
                </div>
                <div className="p-2 text-xs text-slate-600 space-y-1.5">
                  <div className="flex justify-between">
                    <span>HQ Location:</span>
                    <span className="text-slate-900 font-medium">{company.hq}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Fleet Size:</span>
                    <span className="text-slate-900 font-medium">{company.totalFleetSize} Vehicles</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Active In Transit:</span>
                    <span className="text-red-600 font-semibold">{company.activeInTransit} en route</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Center: Search Bar with ⌘K */}
        <div className="hidden lg:flex flex-1 max-w-md mx-6">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" strokeWidth={1.75} />
            <input
              type="text"
              placeholder="Search vehicles, cards, drivers, or transactions..."
              value={globalSearch}
              onChange={(e) => setGlobalSearch(e.target.value)}
              className="w-full bg-slate-50 hover:bg-slate-100/60 focus:bg-white border border-slate-200 focus:border-red-500 rounded-lg pl-9 pr-12 py-1.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-red-500 transition-all font-medium"
            />
            <div className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center gap-1 pointer-events-none">
              <span className="text-[10px] font-mono text-slate-400 bg-white px-1.5 py-0.5 rounded border border-slate-200 shadow-2xs">
                ⌘K
              </span>
            </div>
            {globalSearch && (
              <button
                onClick={() => setGlobalSearch('')}
                className="absolute right-10 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-700"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Right: Balance, Quick Actions, Profile */}
        <div className="flex items-center gap-2.5">
          {/* FASTag Reserve pill */}
          <div
            onClick={() => setActiveTab('fastag')}
            className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 cursor-pointer transition-all"
          >
            <div className="w-2 h-2 rounded-full bg-emerald-500" />
            <div className="text-left">
              <span className="text-[10px] text-slate-400 font-medium block leading-none">
                FASTag Balance
              </span>
              <span className="text-xs font-semibold text-slate-900 tabular-nums leading-tight">
                ₹{fastagData.totalPooledBalance.toLocaleString('en-IN')}
              </span>
            </div>
          </div>

          {/* Quick Action: Load Funds */}
          <button
            onClick={handleOpenTopUp}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-medium transition-all shadow-sm btn-tactile"
          >
            <ArrowDownToLine className="w-3.5 h-3.5 text-slate-500" strokeWidth={1.75} />
            <span className="hidden sm:inline">Load Funds</span>
          </button>

          {/* Quick Action: Issue Card */}
          <button
            onClick={() => setIsIssueCardModalOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#E11D48] hover:bg-[#BE123C] text-white text-xs font-semibold shadow-sm transition-all btn-tactile"
          >
            <Plus className="w-3.5 h-3.5" strokeWidth={2} />
            <span>Issue Card</span>
          </button>

          {/* Notifications Center */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 hover:text-slate-900 transition-colors shadow-sm btn-tactile"
            >
              <Bell className="w-4 h-4 text-slate-600" strokeWidth={1.75} />
              {pendingApprovalsCount > 0 && (
                <span className="absolute top-1.5 right-1.5 flex h-2 w-2 rounded-full bg-[#E11D48]" />
              )}
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 rounded-xl border border-slate-200 bg-white shadow-2xl p-3 z-50 animate-in fade-in slide-in-from-top-2">
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100">
                  <div className="flex items-center gap-1.5">
                    <Bell className="w-3.5 h-3.5 text-red-600" />
                    <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                      Fleet Alerts
                    </span>
                  </div>
                  <span className="text-[10px] bg-red-50 text-red-600 px-2 py-0.5 rounded-full font-bold">4 Unread</span>
                </div>

                <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      className="p-2.5 rounded-lg bg-slate-50 hover:bg-red-50/50 border border-slate-100 hover:border-red-100 transition-all text-left"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-slate-800">{n.title}</span>
                        <span className="text-[9px] text-slate-400">{n.time}</span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                        {n.desc}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-2 pt-2 border-t border-slate-100 text-center">
                  <button
                    onClick={() => {
                      setShowNotifications(false);
                      setActiveTab('expenses');
                    }}
                    className="text-[11px] text-red-600 hover:text-red-700 font-bold flex items-center justify-center gap-1 w-full"
                  >
                    Review Pending Approvals ({pendingApprovalsCount}) &rarr;
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* User Profile with Dropdown */}
          <div className="relative flex items-center gap-2 pl-2 border-l border-slate-200">
            <button
              onClick={() => setShowUserMenu(v => !v)}
              className="flex items-center gap-2 hover:bg-slate-100 rounded-xl px-2 py-1.5 transition-colors"
            >
              {user?.photoURL ? (
                <img src={user.photoURL} alt={user?.name} className="w-8 h-8 rounded-lg object-cover shadow-sm border border-slate-200" />
              ) : (
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-red-600 to-rose-600 flex items-center justify-center text-white text-xs font-bold shadow-sm">
                  {user?.avatar || 'U'}
                </div>
              )}
              <div className="hidden xl:block text-left">
                <span className="text-xs font-bold text-slate-900 block leading-none">{user?.name || 'User'}</span>
                <span className="text-[10px] text-slate-500 leading-none">{user?.role || ''}</span>
              </div>
              <ChevronDown className="w-3 h-3 text-slate-400 hidden xl:block" />
            </button>

            {/* Dropdown */}
            {showUserMenu && (
              <div className="absolute right-0 top-full mt-2 w-64 bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden z-50 animate-in fade-in slide-in-from-top-2">
                {/* User info */}
                <div className="px-4 py-4 border-b border-slate-100 bg-slate-50/50">
                  <div className="flex items-center gap-3">
                    {user?.photoURL ? (
                      <img src={user.photoURL} alt={user?.name} className="w-10 h-10 rounded-xl object-cover shadow-sm border border-slate-200" />
                    ) : (
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-600 to-rose-600 flex items-center justify-center text-white font-bold shadow-sm">
                        {user?.avatar || 'U'}
                      </div>
                    )}
                    <div>
                      <div className="text-sm font-bold text-slate-900">{user?.name}</div>
                      <div className="text-xs text-slate-500 truncate max-w-[150px]">{user?.email}</div>
                    </div>
                  </div>
                  <div className="mt-2.5 px-2.5 py-1 bg-red-50 border border-red-100 rounded-lg">
                    <span className="text-xs text-red-700 font-semibold">{user?.company}</span>
                  </div>
                </div>

                {/* Menu items */}
                <div className="p-2">
                  <button className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-slate-700 hover:bg-slate-100 transition-colors text-left">
                    <User className="w-4 h-4 text-slate-500" />
                    Profile & Fleet Permissions
                  </button>
                  <button
                    onClick={() => { setShowUserMenu(false); signOut(); }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-bold text-red-600 hover:bg-red-50 transition-colors text-left mt-1"
                  >
                    <LogOut className="w-4 h-4 text-red-600" />
                    Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
