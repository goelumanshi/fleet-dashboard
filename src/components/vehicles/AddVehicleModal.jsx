import React, { useState } from 'react';
import { useFleet } from '../../context/FleetContext';
import { X, Truck, CheckCircle2 } from 'lucide-react';

export const AddVehicleModal = ({ isOpen, onClose }) => {
  const { addVehicle, cards } = useFleet();

  const [formData, setFormData] = useState({
    plateNumber: '',
    model: 'Tata Prima 5530.S',
    category: 'HEAVY_TRUCK',
    driverName: '',
    driverPhone: '',
    fuelTankCapacityL: '400',
    odometerKm: '15000',
    linkedCardId: cards[0]?.id || '',
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.plateNumber || !formData.driverName) {
      alert('Please fill out plate number and driver name.');
      return;
    }
    addVehicle(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in">
      <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white shadow-2xl p-6 animate-in zoom-in-95 text-left">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-red-50 border border-red-100 flex items-center justify-center text-red-600">
              <Truck className="w-4 h-4" />
            </div>
            <h3 className="text-base font-bold text-slate-900">Add New Fleet Vehicle</h3>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-700">
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3">
          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">
              Vehicle Registration Plate
            </label>
            <input
              type="text"
              required
              placeholder="e.g. MH 14 GN 8820"
              value={formData.plateNumber}
              onChange={(e) => setFormData({ ...formData, plateNumber: e.target.value.toUpperCase() })}
              className="w-full rounded-xl bg-slate-50 border border-slate-200 text-slate-900 px-3 py-2 text-xs font-mono font-bold focus:border-red-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500/15"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Vehicle Model
              </label>
              <input
                type="text"
                required
                value={formData.model}
                onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                className="w-full rounded-xl bg-slate-50 border border-slate-200 text-slate-900 px-3 py-2 text-xs focus:border-red-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500/15 font-medium"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Category
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full rounded-xl bg-slate-50 border border-slate-200 text-slate-900 px-3 py-2 text-xs focus:border-red-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500/15"
              >
                <option value="HEAVY_TRUCK">Heavy Truck / Trailer</option>
                <option value="LCV">Light Commercial (LCV)</option>
                <option value="EV_VAN">Electric Delivery Van</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Assigned Pilot / Driver
              </label>
              <input
                type="text"
                required
                placeholder="Driver full name"
                value={formData.driverName}
                onChange={(e) => setFormData({ ...formData, driverName: e.target.value })}
                className="w-full rounded-xl bg-slate-50 border border-slate-200 text-slate-900 px-3 py-2 text-xs focus:border-red-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500/15 font-medium"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Driver Phone
              </label>
              <input
                type="text"
                required
                placeholder="+91 98XXX XXXXX"
                value={formData.driverPhone}
                onChange={(e) => setFormData({ ...formData, driverPhone: e.target.value })}
                className="w-full rounded-xl bg-slate-50 border border-slate-200 text-slate-900 px-3 py-2 text-xs focus:border-red-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500/15 font-medium"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Fuel Tank Capacity (L)
              </label>
              <input
                type="number"
                value={formData.fuelTankCapacityL}
                onChange={(e) => setFormData({ ...formData, fuelTankCapacityL: e.target.value })}
                className="w-full rounded-xl bg-slate-50 border border-slate-200 text-slate-900 px-3 py-2 text-xs font-mono font-bold focus:border-red-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500/15"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Starting Odometer (km)
              </label>
              <input
                type="number"
                value={formData.odometerKm}
                onChange={(e) => setFormData({ ...formData, odometerKm: e.target.value })}
                className="w-full rounded-xl bg-slate-50 border border-slate-200 text-slate-900 px-3 py-2 text-xs font-mono font-bold focus:border-red-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500/15"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-2 text-xs text-slate-500 hover:text-slate-800 font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-red-600 via-rose-600 to-red-700 hover:from-red-500 hover:to-rose-500 text-white text-xs font-bold transition-all shadow-md shadow-red-500/25 flex items-center gap-1.5"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Register Vehicle</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
