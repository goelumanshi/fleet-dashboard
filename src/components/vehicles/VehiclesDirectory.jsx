import React, { useState } from 'react';
import { useFleet } from '../../context/FleetContext';
import { VehicleDrawer } from './VehicleDrawer';
import { AddVehicleModal } from './AddVehicleModal';
import {
  Truck,
  Plus,
  Search,
  MapPin,
  Fuel,
  Gauge,
  Calendar,
  ChevronRight,
  ShieldCheck,
  AlertTriangle,
  Zap
} from 'lucide-react';

export const VehiclesDirectory = () => {
  const { vehicles, setSelectedVehicleId, setIsVehicleDrawerOpen } = useFleet();
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const filteredVehicles = vehicles.filter((v) => {
    const matchesStatus = filterStatus === 'ALL' || v.status === filterStatus;
    const matchesSearch =
      v.plateNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.driverName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.model.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.currentLocation.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const handleInspect = (vehicleId) => {
    setSelectedVehicleId(vehicleId);
    setIsVehicleDrawerOpen(true);
  };

  return (
    <div className="space-y-6 pb-12 text-left">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              Fleet Vehicle Directory
            </h1>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-red-50 text-red-700 font-bold border border-red-200">
              {vehicles.length} Heavy & Medium Commercials
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Real-time telematics, fuel tank tracking, odometer readings, and assigned Zaggle card links.
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-red-600 via-rose-600 to-red-700 hover:from-red-500 hover:to-rose-500 text-white text-xs font-bold shadow-md shadow-red-500/25 transition-all self-start md:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Vehicle</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        {/* Status Filters */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {[
            { id: 'ALL', label: `All (${vehicles.length})` },
            { id: 'IN_TRANSIT', label: 'In Transit' },
            { id: 'REFUELING', label: 'Refueling' },
            { id: 'IDLE', label: 'Idle / Standby' },
            { id: 'MAINTENANCE', label: 'Under Maintenance' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilterStatus(tab.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                filterStatus === tab.id
                  ? 'bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-sm'
                  : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200 hover:bg-red-50/40'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search plate, model, driver..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-slate-200 rounded-xl pl-8 pr-3 py-1.5 text-xs text-slate-800 placeholder-slate-400 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/15"
          />
        </div>
      </div>

      {/* Vehicles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filteredVehicles.map((vehicle) => {
          let statusBadgeClass = 'bg-slate-100 text-slate-700 border-slate-200';
          let statusDotClass = 'bg-slate-400';

          if (vehicle.status === 'IN_TRANSIT') {
            statusBadgeClass = 'bg-emerald-50 text-emerald-800 border-emerald-200';
            statusDotClass = 'bg-emerald-500 animate-pulse';
          } else if (vehicle.status === 'REFUELING') {
            statusBadgeClass = 'bg-amber-50 text-amber-800 border-amber-200';
            statusDotClass = 'bg-amber-500';
          } else if (vehicle.status === 'MAINTENANCE') {
            statusBadgeClass = 'bg-rose-50 text-rose-800 border-rose-200';
            statusDotClass = 'bg-rose-500';
          }

          return (
            <div
              key={vehicle.id}
              onClick={() => handleInspect(vehicle.id)}
              className="p-5 rounded-3xl border border-slate-200 bg-white hover:bg-red-50/20 hover:border-red-300 cursor-pointer transition-all shadow-sm hover:shadow-md group flex flex-col justify-between"
            >
              <div>
                {/* Top: Plate and Status */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-xl bg-red-50 border border-red-100 flex items-center justify-center text-red-600 group-hover:scale-105 transition-transform shadow-sm">
                      {vehicle.category === 'EV_VAN' ? (
                        <Zap className="w-5 h-5 text-emerald-600" />
                      ) : (
                        <Truck className="w-5 h-5" />
                      )}
                    </div>
                    <div>
                      <span className="font-mono text-sm font-black text-slate-900 block">
                        {vehicle.plateNumber}
                      </span>
                      <span className="text-[11px] text-slate-500 truncate block max-w-[170px] font-medium">
                        {vehicle.model}
                      </span>
                    </div>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${statusBadgeClass}`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${statusDotClass}`} />
                    {vehicle.status.replace('_', ' ')}
                  </span>
                </div>

                {/* Driver & Route Info */}
                <div className="mt-4 pt-3 border-t border-slate-100 space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-500 font-medium">Driver / Pilot:</span>
                    <span className="font-bold text-slate-800">{vehicle.driverName}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-500 font-medium">Current Corridor:</span>
                    <span className="font-mono text-red-600 font-bold text-[11px]">{vehicle.routeCode}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-500">
                    <MapPin className="w-3.5 h-3.5 text-red-500 flex-shrink-0" />
                    <span className="truncate text-[11px] font-medium">{vehicle.currentLocation}</span>
                  </div>
                </div>

                {/* Fuel Level Bar */}
                <div className="mt-4 space-y-1">
                  <div className="flex justify-between text-[11px]">
                    <span className="text-slate-500 flex items-center gap-1 font-medium">
                      <Fuel className="w-3 h-3 text-red-600" />
                      Fuel Level
                    </span>
                    <span className="font-mono font-bold text-slate-800">
                      {vehicle.fuelLevelPercent}%
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-100 border border-slate-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        vehicle.fuelLevelPercent < 25
                          ? 'bg-rose-500'
                          : vehicle.fuelLevelPercent < 50
                          ? 'bg-amber-400'
                          : 'bg-emerald-500'
                      }`}
                      style={{ width: `${vehicle.fuelLevelPercent}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Bottom: Odometer and Inspect Link */}
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <div className="font-mono text-slate-500 text-[11px] font-medium">
                  <span>{vehicle.odometerKm.toLocaleString('en-IN')} km</span>
                  <span className="mx-1">•</span>
                  <span className="text-red-600 font-bold">{vehicle.avgMileageKmPerL} km/L</span>
                </div>

                <div className="flex items-center gap-1 text-red-600 font-bold group-hover:translate-x-1 transition-transform text-xs">
                  <span>Inspect</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Slide-over Inspector Drawer */}
      <VehicleDrawer />

      {/* Add Vehicle Modal */}
      <AddVehicleModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
      />
    </div>
  );
};
