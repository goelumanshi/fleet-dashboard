import React, { useState } from 'react';
import { useFleet } from '../../context/FleetContext';
import { X, KeyRound, ShieldAlert, CheckCircle2 } from 'lucide-react';

export const PinResetModal = ({ card, isOpen, onClose }) => {
  const { resetCardPin } = useFleet();
  const [newPin, setNewPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [error, setError] = useState('');

  if (!isOpen || !card) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newPin.length !== 4 || isNaN(Number(newPin))) {
      setError('PIN must be exactly 4 numeric digits.');
      return;
    }
    if (newPin !== confirmPin) {
      setError('PINs do not match.');
      return;
    }
    resetCardPin(card.id, newPin);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in">
      <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white shadow-2xl p-6 animate-in zoom-in-95 text-left">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <KeyRound className="w-5 h-5 text-red-600" />
            <h3 className="text-sm font-bold text-slate-900">Reset Card PIN</h3>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-700">
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xs text-slate-500 mt-2">
          Card: <span className="font-mono text-slate-900 font-bold">{card.maskedNumber}</span> ({card.cardHolder})
        </p>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3">
          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">
              New 4-Digit PIN
            </label>
            <input
              type="password"
              maxLength={4}
              required
              value={newPin}
              onChange={(e) => {
                setError('');
                setNewPin(e.target.value);
              }}
              placeholder="••••"
              className="w-full rounded-xl bg-slate-50 border border-slate-200 text-center text-lg tracking-widest text-slate-900 px-3 py-2 font-mono focus:border-red-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500/15"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">
              Confirm PIN
            </label>
            <input
              type="password"
              maxLength={4}
              required
              value={confirmPin}
              onChange={(e) => {
                setError('');
                setConfirmPin(e.target.value);
              }}
              placeholder="••••"
              className="w-full rounded-xl bg-slate-50 border border-slate-200 text-center text-lg tracking-widest text-slate-900 px-3 py-2 font-mono focus:border-red-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-500/15"
            />
          </div>

          {error && <p className="text-xs text-rose-600 font-medium">{error}</p>}

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-1.5 text-xs text-slate-500 hover:text-slate-800 font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white text-xs font-bold transition-all shadow-md shadow-red-500/25"
            >
              Update PIN
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
