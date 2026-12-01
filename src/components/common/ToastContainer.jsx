import React from 'react';
import { useFleet } from '../../context/FleetContext';
import { CheckCircle2, AlertTriangle, Info, X } from 'lucide-react';

export const ToastContainer = () => {
  const { toasts, removeToast } = useFleet();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => {
        let borderClass = 'border-red-200';
        let bgGradient = 'bg-white';
        let Icon = Info;
        let iconColor = 'text-red-600';

        if (toast.type === 'success') {
          borderClass = 'border-emerald-200';
          Icon = CheckCircle2;
          iconColor = 'text-emerald-600';
        } else if (toast.type === 'warning') {
          borderClass = 'border-amber-200';
          Icon = AlertTriangle;
          iconColor = 'text-amber-600';
        }

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-start gap-3 p-4 rounded-xl border ${borderClass} ${bgGradient} shadow-xl shadow-slate-900/10 transition-all duration-300 transform translate-y-0 animate-in fade-in slide-in-from-bottom-5 text-left relative overflow-hidden`}
          >
            {/* Celebratory confetti burst for success actions */}
            {toast.type === 'success' && (
              <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <span className="absolute top-0 left-1/4 w-1.5 h-1.5 rounded-full bg-red-500 animate-confetti" style={{ animationDelay: '0ms' }} />
                <span className="absolute top-0 left-1/2 w-1.5 h-1.5 rounded-full bg-emerald-500 animate-confetti" style={{ animationDelay: '100ms' }} />
                <span className="absolute top-0 left-3/4 w-1.5 h-1.5 rounded-full bg-amber-500 animate-confetti" style={{ animationDelay: '200ms' }} />
                <span className="absolute top-0 left-1/3 w-1.5 h-1.5 rounded-full bg-rose-400 animate-confetti" style={{ animationDelay: '150ms' }} />
              </div>
            )}

            <Icon className={`w-5 h-5 flex-shrink-0 mt-0.5 ${iconColor}`} />
            <div className="flex-1 min-w-0">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                {toast.title}
              </h4>
              <p className="text-xs text-slate-600 mt-0.5 leading-relaxed break-words font-medium">
                {toast.message}
              </p>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-slate-400 hover:text-slate-700 transition-colors p-1 btn-tactile"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
