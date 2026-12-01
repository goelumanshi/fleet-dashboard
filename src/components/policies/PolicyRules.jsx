import React, { useState } from 'react';
import { useFleet } from '../../context/FleetContext';
import {
  ShieldCheck,
  Plus,
  AlertTriangle,
  Lock,
  Clock,
  MapPin,
  FileCheck,
  CheckCircle2,
  Sliders,
  Sparkles
} from 'lucide-react';

export const PolicyRules = () => {
  const { policies, addToast } = useFleet();

  const handleTogglePolicy = (policyId, currentStatus) => {
    addToast(
      'Spend Rule Updated',
      `Policy status toggled to ${currentStatus === 'ENFORCED' ? 'MONITOR ONLY' : 'ENFORCED'}.`,
      'info'
    );
  };

  return (
    <div className="space-y-6 pb-12 text-left">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              Spend Policies & Autonomous Fraud Controls
            </h1>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-red-50 text-red-700 font-bold border border-red-200 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-red-600" />
              Zaggle Rule Engine
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Zero-leakage rules enforced at swipe time: MCC locks, geofence corridors, and time windows.
          </p>
        </div>

        <button
          onClick={() => addToast('Rule Template Added', 'New policy template configured.', 'success')}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-red-600 via-rose-600 to-red-700 hover:from-red-500 hover:to-rose-500 text-white text-xs font-bold shadow-md shadow-red-500/25 transition-all self-start md:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add Custom Rule</span>
        </button>
      </div>

      {/* Policies Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {policies.map((policy) => {
          const isEnforced = policy.status === 'ENFORCED';

          return (
            <div
              key={policy.id}
              className="p-6 rounded-3xl border border-slate-200 bg-white shadow-sm hover:shadow-md hover:border-red-200 transition-all flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold text-red-700 bg-red-50 px-2 py-0.5 rounded border border-red-200 uppercase">
                    {policy.category.replace('_', ' ')}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                      isEnforced
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                        : 'bg-amber-50 text-amber-800 border border-amber-200'
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        isEnforced ? 'bg-emerald-500' : 'bg-amber-500'
                      }`}
                    />
                    {policy.status}
                  </span>
                </div>

                <h3 className="text-base font-bold text-slate-900 mt-3">{policy.name}</h3>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  {policy.description}
                </p>

                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 mt-4 text-xs space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-medium">Rule Type:</span>
                    <span className="font-bold text-slate-800">{policy.rule}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-medium">Violations Intercepted (30d):</span>
                    <span className="font-mono text-red-600 font-black">
                      {policy.violationsLast30Days} blocked
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs">
                <span className="text-slate-500 text-[11px] font-medium">Enforcement: Instant POS Reject</span>
                <button
                  onClick={() => handleTogglePolicy(policy.id, policy.status)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    isEnforced
                      ? 'border border-amber-300 text-amber-800 hover:bg-amber-50'
                      : 'border border-emerald-300 text-emerald-800 hover:bg-emerald-50'
                  }`}
                >
                  {isEnforced ? 'Switch to Monitor' : 'Enforce Rule'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
