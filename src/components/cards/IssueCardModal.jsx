import React, { useState } from 'react';
import { useFleet } from '../../context/FleetContext';
import { X, CreditCard, ShieldCheck, CheckCircle2, Sparkles, Fuel, Truck } from 'lucide-react';

export const IssueCardModal = () => {
  const { isIssueCardModalOpen, setIsIssueCardModalOpen, issueNewCard, vehicles } = useFleet();

  const [formData, setFormData] = useState({
    cardHolder: '',
    driverPhone: '',
    vehiclePlate: '',
    vehicleModel: '',
    cardType: 'FUEL',
    subType: 'HPCL DriveTrack Plus Fleet',
    virtualOrPhysical: 'VIRTUAL',
    initialLoad: '20000',
    dailyLimit: '25000',
    transactionLimit: '15000',
  });

  if (!isIssueCardModalOpen) return null;

  const handleVehicleSelect = (plate) => {
    const v = vehicles.find((veh) => veh.plateNumber === plate);
    if (v) {
      setFormData({
        ...formData,
        vehiclePlate: v.plateNumber,
        vehicleModel: v.model,
        cardHolder: v.driverName,
        driverPhone: v.driverPhone,
      });
    } else {
      setFormData({ ...formData, vehiclePlate: plate });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.cardHolder || !formData.vehiclePlate) {
      alert('Please specify driver name and vehicle registration plate.');
      return;
    }
    issueNewCard(formData);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in">
      <div className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white shadow-2xl overflow-hidden animate-in zoom-in-95 text-left">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/70">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-red-600 via-rose-600 to-red-700 flex items-center justify-center text-white shadow-md shadow-red-500/25">
              <CreditCard className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Issue New Zaggle Fleet Card
              </h3>
              <p className="text-xs text-slate-500">
                Instant virtual provisioning or order physical RuPay commercial card
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsIssueCardModalOpen(false)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          {/* Card Form Factor Toggle */}
          <div>
            <label className="text-xs font-bold text-slate-700 block mb-2">
              Card Form Factor
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setFormData({ ...formData, virtualOrPhysical: 'VIRTUAL' })}
                className={`p-3 rounded-xl border text-left transition-all ${
                  formData.virtualOrPhysical === 'VIRTUAL'
                    ? 'border-red-500 bg-red-50/70 text-slate-900 shadow-sm'
                    : 'border-slate-200 bg-white text-slate-600 hover:text-slate-900'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold">Virtual Card</span>
                  <span className="text-[10px] bg-emerald-50 text-emerald-800 border border-emerald-200 px-1.5 py-0.5 rounded font-bold">
                    Instant (0s)
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 mt-1">
                  Ready immediately for fuel QR payments & app swipes.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setFormData({ ...formData, virtualOrPhysical: 'PHYSICAL' })}
                className={`p-3 rounded-xl border text-left transition-all ${
                  formData.virtualOrPhysical === 'PHYSICAL'
                    ? 'border-red-500 bg-red-50/70 text-slate-900 shadow-sm'
                    : 'border-slate-200 bg-white text-slate-600 hover:text-slate-900'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold">Physical EMV Chip</span>
                  <span className="text-[10px] bg-red-50 text-red-700 border border-red-200 px-1.5 py-0.5 rounded font-bold">
                    Dispatch 48h
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 mt-1">
                  Dispatched to hub with contactless RFID & fuel chip.
                </p>
              </button>
            </div>
          </div>

          {/* Card Program / Type */}
          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1.5">
              Fleet Card Program
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { id: 'FUEL', label: 'Fuel Fleet', sub: 'HPCL / IOCL / BPCL' },
                { id: 'FASTAG', label: 'FASTag Tolls', sub: 'NETC Linked' },
                { id: 'EXPENSE', label: 'Driver Batta', sub: 'Daily Allowances' },
                { id: 'MAINTENANCE', label: 'Spares & Repair', sub: 'Commercial Spares' },
              ].map((prog) => (
                <button
                  key={prog.id}
                  type="button"
                  onClick={() =>
                    setFormData({
                      ...formData,
                      cardType: prog.id,
                      subType:
                        prog.id === 'FUEL'
                          ? 'HPCL DriveTrack Plus Fleet'
                          : prog.id === 'FASTAG'
                          ? 'NETC FASTag Commercial'
                          : prog.id === 'EXPENSE'
                          ? 'Driver Batta & Trip Allowance'
                          : 'Emergency Spares & Tyre Fleet',
                    })
                  }
                  className={`p-2.5 rounded-xl border text-center transition-all ${
                    formData.cardType === prog.id
                      ? 'border-red-500 bg-red-50 text-red-900 font-bold shadow-sm'
                      : 'border-slate-200 bg-white text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <span className="text-xs block">{prog.label}</span>
                  <span className="text-[10px] text-slate-400 block mt-0.5 font-medium">{prog.sub}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Quick Pre-fill from Existing Vehicle */}
          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1.5">
              Assign to Fleet Vehicle
            </label>
            <select
              value={formData.vehiclePlate}
              onChange={(e) => handleVehicleSelect(e.target.value)}
              className="w-full rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs px-3 py-2.5 focus:border-red-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500/15"
            >
              <option value="">Select or type a vehicle...</option>
              {vehicles.map((v) => (
                <option key={v.id} value={v.plateNumber}>
                  {v.plateNumber} — {v.model} ({v.driverName})
                </option>
              ))}
            </select>
          </div>

          {/* Driver & Vehicle Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Driver / Cardholder Name
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Ramesh Chandra"
                value={formData.cardHolder}
                onChange={(e) => setFormData({ ...formData, cardHolder: e.target.value })}
                className="w-full rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs px-3 py-2 focus:border-red-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500/15 font-medium"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Driver Phone (for OTP & SMS alerts)
              </label>
              <input
                type="text"
                required
                placeholder="+91 98XXX XXXXX"
                value={formData.driverPhone}
                onChange={(e) => setFormData({ ...formData, driverPhone: e.target.value })}
                className="w-full rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs px-3 py-2 focus:border-red-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500/15 font-medium"
              />
            </div>
          </div>

          {/* Limits & Initial Balance */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Initial Balance (₹)
              </label>
              <input
                type="number"
                value={formData.initialLoad}
                onChange={(e) => setFormData({ ...formData, initialLoad: e.target.value })}
                className="w-full rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs px-3 py-2 font-mono focus:border-red-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500/15 font-bold"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Daily Limit (₹)
              </label>
              <input
                type="number"
                value={formData.dailyLimit}
                onChange={(e) => setFormData({ ...formData, dailyLimit: e.target.value })}
                className="w-full rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs px-3 py-2 font-mono focus:border-red-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500/15 font-bold"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Per-Swipe Limit (₹)
              </label>
              <input
                type="number"
                value={formData.transactionLimit}
                onChange={(e) => setFormData({ ...formData, transactionLimit: e.target.value })}
                className="w-full rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs px-3 py-2 font-mono focus:border-red-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500/15 font-bold"
              />
            </div>
          </div>

          {/* Security Policy Notice */}
          <div className="p-3 rounded-xl border border-emerald-200 bg-emerald-50/70 flex items-start gap-2.5">
            <ShieldCheck className="w-4 h-4 text-emerald-700 mt-0.5 flex-shrink-0" />
            <p className="text-[11px] text-emerald-900 leading-relaxed font-medium">
              Automatic MCC lock & geofencing will be attached to this card to prevent fraud at non-commercial outlets.
            </p>
          </div>

          {/* Action buttons */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setIsIssueCardModalOpen(false)}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-red-600 via-rose-600 to-red-700 hover:from-red-500 hover:to-rose-500 text-white text-xs font-bold shadow-md shadow-red-500/25 transition-all flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Issue & Activate Card</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
