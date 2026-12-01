import React, { useState } from 'react';
import { useFleet } from '../../context/FleetContext';
import { HeroCard3D } from './HeroCard3D';
import { PinResetModal } from './PinResetModal';
import {
  CreditCard,
  Plus,
  ArrowDownToLine,
  Sliders,
  Shield,
  ShieldCheck,
  Fuel,
  Layers,
  Receipt,
  Wrench,
  Search,
  Filter,
  CheckCircle2,
  Lock,
  Unlock,
  KeyRound,
  MapPin,
  Store,
  Eye,
  AlertTriangle
} from 'lucide-react';

export const CardsManagement = () => {
  const {
    cards,
    selectedCardId,
    setSelectedCardId,
    selectedCard,
    toggleFreezeCard,
    updateCardLimits,
    updateCategoryPermission,
    toggleGeofence,
    toggleMccLock,
    setIsIssueCardModalOpen,
    setIsLoadFundsModalOpen,
    setTargetCardForTopUp,
    activeCardsCount,
    frozenCardsCount,
  } = useFleet();

  const [activeFilterTab, setActiveFilterTab] = useState('ALL');
  const [cardSearch, setCardSearch] = useState('');
  const [isPinModalOpen, setIsPinModalOpen] = useState(false);

  // Local limit slider states synced with selected card
  const [tempDailyLimit, setTempDailyLimit] = useState(selectedCard?.dailyLimit || 25000);
  const [tempTxLimit, setTempTxLimit] = useState(selectedCard?.transactionLimit || 15000);

  // Keep slider values in sync when selected card changes
  React.useEffect(() => {
    if (selectedCard) {
      setTempDailyLimit(selectedCard.dailyLimit);
      setTempTxLimit(selectedCard.transactionLimit);
    }
  }, [selectedCard?.id]);

  const handleApplyLimits = () => {
    if (selectedCard) {
      updateCardLimits(selectedCard.id, tempDailyLimit, tempTxLimit);
    }
  };

  const handleOpenTopUp = (cardId) => {
    setTargetCardForTopUp(cardId);
    setIsLoadFundsModalOpen(true);
  };

  // Filter cards
  const filteredCards = cards.filter((card) => {
    const matchesFilter =
      activeFilterTab === 'ALL'
        ? true
        : activeFilterTab === 'FROZEN'
        ? card.status === 'FROZEN'
        : card.cardType === activeFilterTab;

    const matchesSearch =
      card.cardHolder.toLowerCase().includes(cardSearch.toLowerCase()) ||
      card.vehiclePlate.toLowerCase().includes(cardSearch.toLowerCase()) ||
      card.cardNumber.includes(cardSearch) ||
      card.subType.toLowerCase().includes(cardSearch.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const totalCardBalances = cards.reduce((acc, c) => acc + c.balance, 0);
  const totalSpentToday = cards.reduce((acc, c) => acc + c.spentToday, 0);

  return (
    <div className="space-y-6 pb-12 text-left">
      {/* Top Header & Overview Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              Zaggle Fleet Cards Management
            </h1>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-red-50 text-red-700 font-bold border border-red-200">
              Commercial RuPay / Mastercard
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Program closed-loop cards with instant limits, fuel merchant locking, and zero cash leakages.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => handleOpenTopUp(selectedCard?.id)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-red-200 bg-white hover:bg-red-50 text-red-600 hover:text-red-700 text-xs font-bold transition-all shadow-sm"
          >
            <ArrowDownToLine className="w-4 h-4" />
            <span>Load Card Funds</span>
          </button>

          <button
            onClick={() => setIsIssueCardModalOpen(true)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-red-600 via-rose-600 to-red-700 hover:from-red-500 hover:to-rose-500 text-white text-xs font-bold shadow-md shadow-red-500/25 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Issue New Card</span>
          </button>
        </div>
      </div>

      {/* Mini KPI Highlights Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-3.5 rounded-2xl border border-slate-200/80 bg-white text-left shadow-sm">
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
            Total Cards Issued
          </span>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-xl font-bold text-slate-900">{cards.length}</span>
            <span className="text-[11px] text-emerald-700 font-semibold">
              {activeCardsCount} Active • {frozenCardsCount} Frozen
            </span>
          </div>
        </div>

        <div className="p-3.5 rounded-2xl border border-slate-200/80 bg-white text-left shadow-sm">
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
            Total Card Reserve
          </span>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-xl font-bold text-red-600">
              ₹{totalCardBalances.toLocaleString('en-IN')}
            </span>
            <span className="text-[10px] text-slate-500 font-medium">across {cards.length} cards</span>
          </div>
        </div>

        <div className="p-3.5 rounded-2xl border border-slate-200/80 bg-white text-left shadow-sm">
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
            Spent Today (24h)
          </span>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-xl font-bold text-slate-900">
              ₹{totalSpentToday.toLocaleString('en-IN')}
            </span>
            <span className="text-[10px] text-emerald-700 font-semibold">All limits verified</span>
          </div>
        </div>

        <div className="p-3.5 rounded-2xl border border-slate-200/80 bg-white text-left shadow-sm">
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
            Safety & MCC Lock
          </span>
          <div className="flex items-center gap-1.5 mt-1 text-emerald-700 font-bold text-sm">
            <ShieldCheck className="w-4 h-4" />
            <span>100% Policy Compliant</span>
          </div>
        </div>
      </div>

      {/* Hero Card Visualizer & Live Granular Controls Container */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 p-6 sm:p-7 rounded-2xl border border-slate-200 bg-white shadow-sm">
        {/* Left Column: 3D Interactive Card */}
        <div className="xl:col-span-5 flex flex-col items-center justify-center p-2 sm:p-4 border-b xl:border-b-0 xl:border-r border-slate-200/80">
          <div className="w-full max-w-[460px] flex items-center justify-between mb-3 px-1">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Live Card Visualizer
            </span>
            <span className="text-[11px] font-mono text-rose-600 font-bold bg-rose-50 px-2 py-0.5 rounded border border-rose-200">
              ID: {selectedCard?.id}
            </span>
          </div>

          <HeroCard3D card={selectedCard} />

          {/* Balance & Spent Today stats for the selected card */}
          <div className="w-full max-w-[460px] grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-slate-200/80">
            <div className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-200 text-left shadow-sm">
              <span className="text-[10px] text-slate-500 uppercase tracking-wider block font-semibold">
                Current Card Balance
              </span>
              <span className="text-xl font-bold text-emerald-700 tabular-nums block mt-0.5">
                ₹{selectedCard?.balance.toLocaleString('en-IN')}
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-200 text-left shadow-sm">
              <span className="text-[10px] text-slate-500 uppercase tracking-wider block font-semibold">
                Daily Budget Consumed
              </span>
              <div className="flex items-baseline justify-between mt-0.5">
                <span className="text-xl font-bold text-slate-900 tabular-nums">
                  ₹{selectedCard?.spentToday.toLocaleString('en-IN')}
                </span>
                <span className="text-[11px] text-slate-500 font-medium tabular-nums">
                  / ₹{(selectedCard?.dailyLimit / 1000).toFixed(0)}k
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Live Granular Controls */}
        <div className="xl:col-span-7 flex flex-col justify-between space-y-6">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-red-600" />
                  Real-Time Security & Spend Controls
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Changes take effect immediately at fuel pumps & POS machines.
                </p>
              </div>

              {/* Instant Freeze Button */}
              <button
                onClick={() => toggleFreezeCard(selectedCard.id)}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl font-bold text-xs transition-all ${
                  selectedCard.status === 'FROZEN'
                    ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-md shadow-emerald-600/30'
                    : 'bg-amber-100 hover:bg-amber-200/80 text-amber-800 border border-amber-300'
                }`}
              >
                {selectedCard.status === 'FROZEN' ? (
                  <>
                    <Unlock className="w-3.5 h-3.5" />
                    <span>Unfreeze Card</span>
                  </>
                ) : (
                  <>
                    <Lock className="w-3.5 h-3.5" />
                    <span>Freeze Card</span>
                  </>
                )}
              </button>
            </div>

            {/* Spending Limits Sliders */}
            <div className="mt-5 space-y-4">
              {/* Daily Limit Slider */}
              <div className="p-4 rounded-2xl bg-white border border-slate-200 text-left shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-slate-800">
                    Daily Spend Ceiling (24-Hour Cycle)
                  </span>
                  <span className="text-sm font-black text-red-600 font-mono">
                    ₹{Number(tempDailyLimit).toLocaleString('en-IN')}
                  </span>
                </div>
                <input
                  type="range"
                  min="2000"
                  max="100000"
                  step="1000"
                  value={tempDailyLimit}
                  onChange={(e) => setTempDailyLimit(Number(e.target.value))}
                  className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-red-600 border border-slate-200"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-mono mt-1 font-medium">
                  <span>₹2,000</span>
                  <span>₹50,000</span>
                  <span>₹1,00,000 max</span>
                </div>
              </div>

              {/* Per-Transaction Limit Slider */}
              <div className="p-4 rounded-2xl bg-white border border-slate-200 text-left shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-slate-800">
                    Single Swipe / Transaction Cap
                  </span>
                  <span className="text-sm font-black text-rose-600 font-mono">
                    ₹{Number(tempTxLimit).toLocaleString('en-IN')}
                  </span>
                </div>
                <input
                  type="range"
                  min="1000"
                  max="50000"
                  step="500"
                  value={tempTxLimit}
                  onChange={(e) => setTempTxLimit(Number(e.target.value))}
                  className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-rose-600 border border-slate-200"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-mono mt-1 font-medium">
                  <span>₹1,000</span>
                  <span>₹25,000</span>
                  <span>₹50,000</span>
                </div>
              </div>

              {/* Save limits trigger if changed */}
              {(tempDailyLimit !== selectedCard.dailyLimit || tempTxLimit !== selectedCard.transactionLimit) && (
                <button
                  onClick={handleApplyLimits}
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-bold text-xs transition-all shadow-md shadow-red-500/25 flex items-center justify-center gap-1.5 animate-in fade-in"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Apply & Synchronize New Limits</span>
                </button>
              )}
            </div>

            {/* Allowed Spending Categories Toggle Grid */}
            <div className="mt-5 text-left">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2.5">
                Merchant Category Locks (MCC Policy)
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {[
                  { key: 'fuel', label: 'Fuel Outlets', icon: Fuel },
                  { key: 'tolls', label: 'FASTag & Tolls', icon: Layers },
                  { key: 'food', label: 'Food & Stay', icon: Receipt },
                  { key: 'maintenance', label: 'Repairs & Tyres', icon: Wrench },
                  { key: 'cashWithdrawal', label: 'ATM Cash', icon: Store },
                ].map((item) => {
                  const Icon = item.icon;
                  const isAllowed = selectedCard.allowedCategories[item.key];
                  return (
                    <button
                      key={item.key}
                      onClick={() => updateCategoryPermission(selectedCard.id, item.key, !isAllowed)}
                      className={`flex items-center gap-2 p-2.5 rounded-xl border text-xs font-bold transition-all ${
                        isAllowed
                          ? 'border-red-300 bg-red-50/80 text-red-900 shadow-sm'
                          : 'border-slate-200 bg-white text-slate-400 hover:text-slate-600'
                      }`}
                    >
                      <Icon className={`w-3.5 h-3.5 ${isAllowed ? 'text-red-600' : 'text-slate-400'}`} />
                      <span className="flex-1 text-left truncate">{item.label}</span>
                      <span
                        className={`text-[9px] px-1.5 py-0.5 rounded font-bold uppercase ${
                          isAllowed ? 'bg-red-600 text-white' : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        {isAllowed ? 'ON' : 'OFF'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Advanced Hardware / Policy Rules */}
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-4 border-t border-slate-200 text-left">
              {/* Geofence */}
              <button
                onClick={() => toggleGeofence(selectedCard.id)}
                className={`p-2.5 rounded-xl border text-left transition-all ${
                  selectedCard.geoFenceEnabled
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-900 shadow-sm'
                    : 'border-slate-200 bg-white text-slate-500'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-red-600" />
                    Corridor Geofence
                  </span>
                  <span className="text-[10px] font-bold font-mono">
                    {selectedCard.geoFenceEnabled ? 'LOCKED' : 'OFF'}
                  </span>
                </div>
                <p className="text-[10px] text-slate-500 mt-1">
                  Restricts swipes within 5km of freight corridor.
                </p>
              </button>

              {/* MCC Lock */}
              <button
                onClick={() => toggleMccLock(selectedCard.id)}
                className={`p-2.5 rounded-xl border text-left transition-all ${
                  selectedCard.mccLockEnabled
                    ? 'border-red-300 bg-red-50 text-red-900 shadow-sm'
                    : 'border-slate-200 bg-white text-slate-500'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-red-600" />
                    MCC Whitelist
                  </span>
                  <span className="text-[10px] font-bold font-mono">
                    {selectedCard.mccLockEnabled ? 'ENFORCED' : 'OFF'}
                  </span>
                </div>
                <p className="text-[10px] text-slate-500 mt-1">
                  Rejects non-commercial POS terminals.
                </p>
              </button>

              {/* Reset PIN */}
              <button
                onClick={() => setIsPinModalOpen(true)}
                className="p-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 hover:text-slate-900 transition-all text-left shadow-sm"
              >
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="flex items-center gap-1.5">
                    <KeyRound className="w-3.5 h-3.5 text-amber-600" />
                    Reset Security PIN
                  </span>
                </div>
                <p className="text-[10px] text-slate-500 mt-1">
                  Dispatches new 4-digit PIN to driver via SMS.
                </p>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Card Portfolio Section (List & Filtering) */}
      <div className="space-y-4 text-left">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          {/* Tab Filters */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
            {[
              { id: 'ALL', label: `All Cards (${cards.length})` },
              { id: 'FUEL', label: 'Fuel Cards' },
              { id: 'FASTAG', label: 'FASTag Wallets' },
              { id: 'EXPENSE', label: 'Driver Batta' },
              { id: 'MAINTENANCE', label: 'Maintenance' },
              { id: 'FROZEN', label: `Frozen (${frozenCardsCount})` },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveFilterTab(tab.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  activeFilterTab === tab.id
                    ? 'bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-sm'
                    : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search bar inside cards */}
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
            <input
              type="text"
              placeholder="Search driver, plate, card #..."
              value={cardSearch}
              onChange={(e) => setCardSearch(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-xl pl-8 pr-3 py-1.5 text-xs text-slate-800 placeholder-slate-400 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/15"
            />
          </div>
        </div>

        {/* Cards Table / Grid */}
        <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-bold text-[10px] tracking-wider">
                <tr>
                  <th className="px-4 py-3">Card & Program</th>
                  <th className="px-4 py-3">Assigned Driver & Plate</th>
                  <th className="px-4 py-3">Available Balance</th>
                  <th className="px-4 py-3">Daily Limit / Spent</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Last Active Swipe</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {filteredCards.map((c) => {
                  const isSelected = selectedCardId === c.id;
                  const percentSpent = Math.min(100, Math.round((c.spentToday / c.dailyLimit) * 100));

                  return (
                    <tr
                      key={c.id}
                      onClick={() => setSelectedCardId(c.id)}
                      className={`cursor-pointer transition-colors ${
                        isSelected
                          ? 'bg-red-50/70 hover:bg-red-50'
                          : 'hover:bg-slate-50'
                      }`}
                    >
                      {/* Card info */}
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-9 h-6 rounded bg-gradient-to-br ${c.colorScheme} border border-white/30 shadow-sm flex items-center justify-center`}
                          >
                            <span className="text-[8px] font-mono text-white font-bold">ZG</span>
                          </div>
                          <div>
                            <span className="font-mono font-bold text-slate-900 block text-xs">
                              {c.maskedNumber}
                            </span>
                            <span className="text-[10px] text-slate-500">{c.subType}</span>
                          </div>
                        </div>
                      </td>

                      {/* Driver & Plate */}
                      <td className="px-4 py-3.5">
                        <div>
                          <span className="font-bold text-slate-900 block">{c.cardHolder}</span>
                          <span className="text-[11px] font-mono font-bold text-red-600 bg-red-50 px-1.5 py-0.5 rounded border border-red-200 inline-block mt-0.5">
                            {c.vehiclePlate}
                          </span>
                        </div>
                      </td>

                      {/* Balance */}
                      <td className="px-4 py-3.5 font-mono">
                        <span className="text-sm font-bold text-emerald-700">
                          ₹{c.balance.toLocaleString('en-IN')}
                        </span>
                        <span className="text-[10px] text-slate-400 block font-sans">
                          {c.virtualOrPhysical}
                        </span>
                      </td>

                      {/* Spend Progress */}
                      <td className="px-4 py-3.5">
                        <div className="w-36 space-y-1">
                          <div className="flex justify-between text-[10px] font-mono">
                            <span className="text-slate-800 font-bold">₹{c.spentToday.toLocaleString('en-IN')}</span>
                            <span className="text-slate-400">₹{c.dailyLimit.toLocaleString('en-IN')}</span>
                          </div>
                          <div className="w-full h-1.5 bg-slate-100 border border-slate-200 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full ${
                                percentSpent > 85 ? 'bg-amber-500' : 'bg-gradient-to-r from-red-600 to-rose-500'
                              }`}
                              style={{ width: `${percentSpent}%` }}
                            />
                          </div>
                        </div>
                      </td>

                      {/* Status */}
                      <td className="px-4 py-3.5">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                            c.status === 'ACTIVE'
                              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                              : 'bg-amber-50 text-amber-800 border border-amber-200'
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              c.status === 'ACTIVE' ? 'bg-emerald-500' : 'bg-amber-500'
                            }`}
                          />
                          {c.status}
                        </span>
                      </td>

                      {/* Last used */}
                      <td className="px-4 py-3.5 text-[11px] text-slate-500 max-w-[180px] truncate">
                        {c.lastUsed}
                      </td>

                      {/* Actions */}
                      <td className="px-4 py-3.5 text-right">
                        <div
                          className="flex items-center justify-end gap-1.5"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <button
                            onClick={() => handleOpenTopUp(c.id)}
                            className="p-1.5 rounded-lg hover:bg-red-50 text-red-600 hover:text-red-700 transition-colors"
                            title="Load Funds"
                          >
                            <ArrowDownToLine className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => toggleFreezeCard(c.id)}
                            className={`p-1.5 rounded-lg hover:bg-slate-100 transition-colors ${
                              c.status === 'FROZEN'
                                ? 'text-emerald-700 hover:text-emerald-800'
                                : 'text-amber-700 hover:text-amber-800'
                            }`}
                            title={c.status === 'FROZEN' ? 'Unfreeze' : 'Freeze Card'}
                          >
                            {c.status === 'FROZEN' ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* PIN Reset Modal */}
      <PinResetModal
        card={selectedCard}
        isOpen={isPinModalOpen}
        onClose={() => setIsPinModalOpen(false)}
      />
    </div>
  );
};
