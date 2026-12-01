import React from 'react';
import { MapPin, Navigation, Radio, Shield, Compass } from 'lucide-react';

export const CorridorMap = () => {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm text-left space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-1">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-base font-bold text-slate-900 tracking-tight flex items-center gap-2">
              <Navigation strokeWidth={1.75} className="w-4 h-4 text-rose-600" />
              Live Fleet Location & GIS Telematics
            </h3>
            <span className="flex items-center gap-1.5 text-[11px] bg-rose-50 text-rose-700 px-2.5 py-0.5 rounded-full border border-rose-200/70 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
              Coming Soon
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Real-time geospatial tracking, toll lane transits, and telemetry along national logistics corridors.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[11px] font-mono text-slate-500 bg-slate-50 px-2.5 py-1 rounded-md border border-slate-200/60 font-medium">
            AIS-140 · GPS Telematics
          </span>
        </div>
      </div>

      {/* Clean Enterprise "Location Coming Soon" Placeholder Area */}
      <div className="relative w-full rounded-xl bg-gradient-to-b from-slate-50/80 via-white to-slate-50/80 border border-dashed border-slate-300/80 p-8 sm:p-12 flex flex-col items-center justify-center text-center overflow-hidden">
        {/* Subtle decorative background grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.035] pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(#0f172a 1px, transparent 1px), linear-gradient(90deg, #0f172a 1px, transparent 1px)`,
            backgroundSize: '32px 32px',
          }}
        />

        {/* Ambient glow behind icon */}
        <div className="relative mb-5 flex items-center justify-center">
          <div className="absolute w-24 h-24 rounded-full bg-rose-500/10 animate-ping opacity-75" />
          <div className="absolute w-16 h-16 rounded-full bg-rose-500/15" />
          <div className="relative w-14 h-14 rounded-2xl bg-white border border-rose-200 shadow-lg shadow-rose-500/10 flex items-center justify-center text-rose-600">
            <MapPin strokeWidth={1.75} className="w-7 h-7" />
          </div>
        </div>

        {/* Primary Message */}
        <h4 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight mb-2">
          Live Vehicle Location Coming Soon
        </h4>
        <p className="text-xs sm:text-sm text-slate-500 max-w-lg leading-relaxed mb-6">
          Real-time GPS telematics, live highway corridor tracking, and automated NHAI toll plaza sync are currently being integrated with our AIS-140 device network.
        </p>

        {/* Feature Highlights Pills */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full max-w-xl mb-6">
          <div className="p-3 rounded-lg bg-white border border-slate-200/80 shadow-xs flex items-center gap-2.5 text-left">
            <div className="w-8 h-8 rounded-lg bg-rose-50 flex items-center justify-center flex-shrink-0 text-rose-600">
              <Radio strokeWidth={1.75} className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-semibold text-slate-800">4G/5G Live GPS</div>
              <div className="text-[11px] text-slate-400">Sub-second telemetry</div>
            </div>
          </div>

          <div className="p-3 rounded-lg bg-white border border-slate-200/80 shadow-xs flex items-center gap-2.5 text-left">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center flex-shrink-0 text-emerald-600">
              <Compass strokeWidth={1.75} className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-semibold text-slate-800">Corridor Geo-Fencing</div>
              <div className="text-[11px] text-slate-400">Route deviation alerts</div>
            </div>
          </div>

          <div className="p-3 rounded-lg bg-white border border-slate-200/80 shadow-xs flex items-center gap-2.5 text-left">
            <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center flex-shrink-0 text-amber-600">
              <Shield strokeWidth={1.75} className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-semibold text-slate-800">Toll Gate Sync</div>
              <div className="text-[11px] text-slate-400">Automated plaza logs</div>
            </div>
          </div>
        </div>

        {/* Integration notice badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-[11px] text-slate-600 font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
          <span>OBD-II & FASTag telematics integration in active deployment</span>
        </div>
      </div>
    </div>
  );
};
