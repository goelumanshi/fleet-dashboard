import React, { useState, useEffect } from 'react';
import { Truck, ShieldCheck, CheckCircle2 } from 'lucide-react';

export const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  const steps = [
    'Authenticating enterprise session...',
    'Synchronizing RuPay commercial fleet cards...',
    'Connecting NHAI national toll switch (FASTag)...',
    'Reconciling HPCL & IOCL fuel rebates...',
    'Loading fleet ledger & tax credit analytics...',
    'Fleet operations command ready.'
  ];

  useEffect(() => {
    const startTime = Date.now();
    const duration = 1200; // Fast, crisp 1.2s enterprise load

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      const currentStep = Math.min(steps.length - 1, Math.floor((pct / 100) * steps.length));
      setStepIndex(currentStep);

      if (pct >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setIsExiting(true);
          setTimeout(() => {
            if (onComplete) onComplete();
          }, 350);
        }, 200);
      }
    }, 20);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-between bg-white text-slate-900 select-none transition-all duration-300 ${
        isExiting ? 'opacity-0 scale-[0.99] pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* Top Hairline Accent */}
      <div className="w-full h-1 bg-gradient-to-r from-red-500 via-rose-500 to-red-600" />

      {/* Main Center Content */}
      <div className="flex flex-col items-center justify-center my-auto w-full max-w-sm px-6 text-center">
        {/* Minimalist Corporate Emblem */}
        <div className="relative flex items-center justify-center mb-6">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-red-500 to-rose-600 flex items-center justify-center shadow-lg shadow-red-500/20 text-white">
            <Truck className="w-7 h-7 text-white" strokeWidth={1.75} />
          </div>
        </div>

        {/* Brand Name */}
        <div className="flex items-center gap-2 mb-1.5">
          <span className="font-bold text-lg tracking-tight text-slate-900">
            ZAGGLE
          </span>
          <span className="text-xs font-bold px-1.5 py-0.5 rounded bg-red-50 text-red-600 border border-red-200 uppercase tracking-wide">
            FLEET
          </span>
        </div>

        <p className="text-xs text-slate-500 font-medium mb-8">
          Enterprise Fleet Spend & Card Management
        </p>

        {/* Hairline Progress Bar */}
        <div className="w-full bg-slate-100 rounded-full h-1 overflow-hidden mb-3">
          <div
            className="h-full bg-red-500 transition-all duration-75 ease-out rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Real-time Status Text */}
        <div className="flex items-center justify-between w-full text-[11px] text-slate-400 font-medium px-0.5">
          <span className="truncate max-w-[240px] text-slate-500 animate-tab-enter" key={stepIndex}>
            {steps[stepIndex]}
          </span>
          <span className="tabular-nums font-semibold text-slate-700">{progress}%</span>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="w-full max-w-4xl flex items-center justify-between px-6 pb-6 text-[11px] text-slate-400 border-t border-slate-100 pt-4">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          <span>Indo Logistics Pvt. Ltd. (Corporate Portal)</span>
        </div>
        <span>ISO 27001 Certified • NPCI FASTag Clearing</span>
      </div>
    </div>
  );
};
