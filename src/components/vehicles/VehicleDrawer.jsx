import React from 'react';
import { useFleet } from '../../context/FleetContext';
import {
  X,
  Truck,
  User,
  CreditCard,
  Layers,
  MapPin,
  Gauge,
  Fuel,
  Calendar,
  ShieldCheck,
  Wrench,
  Phone,
  Navigation
} from 'lucide-react';

export const VehicleDrawer = () => {
  const {
    isVehicleDrawerOpen,
    setIsVehicleDrawerOpen,
    selectedVehicle,
    cards,
    setSelectedCardId,
    setActiveTab,
  } = useFleet();

  if (!isVehicleDrawerOpen || !selectedVehicle) return null;

  const linkedCard = cards.find((c) => c.vehiclePlate === selectedVehicle.plateNumber) || cards[0];

  const handleGoToCard = () => {
    setSelectedCardId(linkedCard.id);
    setIsVehicleDrawerOpen(false);
    setActiveTab('cards');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-950/60 backdrop-blur-sm animate-in fade-in">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md border-l border-slate-200 bg-white shadow-2xl p-6 flex flex-col justify-between overflow-y-auto animate-in slide-in-from-right duration-300 text-left">
          <div className="space-y-6">
            {/* Drawer Header */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-red-600 via-rose-600 to-red-700 flex items-center justify-center text-white shadow-md shadow-red-500/25">
                  <Truck className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-base font-black text-slate-900 block font-mono">
                    {selectedVehicle.plateNumber}
                  </span>
                  <span className="text-xs text-slate-500 font-medium">{selectedVehicle.model}</span>
                </div>
              </div>
              <button
                onClick={() => setIsVehicleDrawerOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Status & Telematics Badge */}
            <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 block">
                  Operational Status
                </span>
                <span className="text-sm font-bold text-slate-900 flex items-center gap-1.5 mt-0.5">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      selectedVehicle.status === 'IN_TRANSIT'
                        ? 'bg-emerald-500 animate-pulse'
                        : selectedVehicle.status === 'REFUELING'
                        ? 'bg-amber-500'
                        : 'bg-slate-400'
                    }`}
                  />
                  {selectedVehicle.status.replace('_', ' ')}
                </span>
              </div>

              <div className="text-right">
                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 block">
                  GPS Speed
                </span>
                <span className="text-sm font-mono font-black text-red-600">
                  {selectedVehicle.speedKmH} km/h
                </span>
              </div>
            </div>

            {/* Live Location & Route */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-red-600 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                    Current Location
                  </span>
                  <span className="text-xs text-slate-800 font-semibold">
                    {selectedVehicle.currentLocation}
                  </span>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-200 flex items-start gap-2.5">
                <Navigation className="w-4 h-4 text-rose-600 mt-0.5 flex-shrink-0" />
                <div className="flex-1">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-700 font-medium">{selectedVehicle.origin}</span>
                    <span className="text-red-600 font-bold">{selectedVehicle.progressPercent}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-red-600 to-rose-500 rounded-full"
                      style={{ width: `${selectedVehicle.progressPercent}%` }}
                    />
                  </div>
                  <span className="text-[11px] text-slate-500 mt-1 block">
                    Destination: {selectedVehicle.destination}
                  </span>
                </div>
              </div>
            </div>

            {/* Driver Profile */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                Assigned Pilot / Driver
              </span>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-red-50 border border-red-200 flex items-center justify-center text-red-600 font-bold text-xs">
                    {selectedVehicle.driverName.charAt(0)}
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-900 block">
                      {selectedVehicle.driverName}
                    </span>
                    <span className="text-[11px] text-slate-500 flex items-center gap-1 font-mono">
                      <Phone className="w-3 h-3 text-slate-400" />
                      {selectedVehicle.driverPhone}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Fuel & Mileage Telematics */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                <span className="text-[10px] text-slate-500 uppercase font-bold block">
                  Fuel Tank Level
                </span>
                <span className="text-lg font-black text-red-600 font-mono mt-0.5 block">
                  {selectedVehicle.fuelLevelPercent}%
                </span>
                <span className="text-[10px] text-slate-500">
                  {((selectedVehicle.fuelLevelPercent / 100) * selectedVehicle.fuelTankCapacityL).toFixed(0)} L in tank
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                <span className="text-[10px] text-slate-500 uppercase font-bold block">
                  Odometer & Mileage
                </span>
                <span className="text-lg font-black text-slate-900 font-mono mt-0.5 block">
                  {selectedVehicle.odometerKm.toLocaleString('en-IN')} km
                </span>
                <span className="text-[10px] text-red-600 font-bold">
                  {selectedVehicle.avgMileageKmPerL} km/L avg
                </span>
              </div>
            </div>

            {/* Linked Zaggle Fleet Card Callout */}
            <div className="p-4 rounded-2xl bg-gradient-to-br from-red-50 via-rose-50/40 to-white border border-red-200 shadow-sm space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-red-600" />
                  <span className="text-xs font-bold text-slate-900">Linked Zaggle Fleet Card</span>
                </div>
                <span className="text-[10px] font-mono text-emerald-800 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  {linkedCard.status}
                </span>
              </div>
              <p className="text-xs font-mono text-slate-700 font-bold">{linkedCard.maskedNumber}</p>
              <div className="flex items-center justify-between pt-2 border-t border-red-100">
                <span className="text-xs text-slate-500">Card Balance:</span>
                <span className="text-sm font-black text-emerald-700 font-mono">
                  ₹{linkedCard.balance.toLocaleString('en-IN')}
                </span>
              </div>
              <button
                onClick={handleGoToCard}
                className="w-full mt-2 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-bold text-xs transition-all shadow-md shadow-red-500/25"
              >
                Manage Card Limits & Security &rarr;
              </button>
            </div>

            {/* Compliance & Maintenance */}
            <div className="space-y-2 pt-2 border-t border-slate-100 text-xs">
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  Insurance Validity
                </span>
                <span className="font-mono font-semibold text-slate-800">{selectedVehicle.insuranceValidUntil}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500 flex items-center gap-1.5">
                  <Wrench className="w-3.5 h-3.5 text-red-600" />
                  Next Service Due
                </span>
                <span className="font-mono font-semibold text-red-600">
                  {selectedVehicle.nextServiceDueKm.toLocaleString('en-IN')} km
                </span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-500 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-rose-600" />
                  FASTag Tag ID
                </span>
                <span className="font-mono text-slate-700 text-[11px] font-semibold">
                  {selectedVehicle.fastagTagId}
                </span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100">
            <button
              onClick={() => setIsVehicleDrawerOpen(false)}
              className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors"
            >
              Close Inspector
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
