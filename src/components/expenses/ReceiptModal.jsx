import React from 'react';
import { useFleet } from '../../context/FleetContext';
import { X, CheckCircle2, AlertCircle, FileText, Download, ExternalLink } from 'lucide-react';

export const ReceiptModal = () => {
  const {
    isReceiptModalOpen,
    setIsReceiptModalOpen,
    activeReceipt,
    approveExpense,
    rejectExpense,
  } = useFleet();

  if (!isReceiptModalOpen || !activeReceipt) return null;

  const handleApprove = () => {
    approveExpense(activeReceipt.id);
    setIsReceiptModalOpen(false);
  };

  const handleReject = () => {
    const reason = prompt('Please specify rejection reason:', 'Invalid tax invoice copy');
    if (reason) {
      rejectExpense(activeReceipt.id, reason);
      setIsReceiptModalOpen(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in">
      <div className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white shadow-2xl overflow-hidden animate-receipt-unfold text-left relative">
        {/* Rubber Stamp for Approved Claims */}
        {activeReceipt.status === 'APPROVED' && (
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 z-40 pointer-events-none animate-stamp">
            <div className="border-4 border-emerald-600/90 px-6 py-2.5 rounded-2xl text-emerald-600 font-black text-2xl sm:text-3xl tracking-widest uppercase bg-white/95 shadow-2xl rotate-[-8deg] border-dashed">
              APPROVED ✓
            </div>
          </div>
        )}

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/70">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-red-50 border border-red-100 flex items-center justify-center text-red-600 shadow-sm">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Digital Invoice & Fuel Slip Audit
              </h3>
              <p className="text-xs text-slate-500">
                Claim Ref: <span className="font-mono text-red-600 font-bold">{activeReceipt.id}</span>
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsReceiptModalOpen(false)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 btn-tactile"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-12 gap-6 max-h-[75vh] overflow-y-auto">
          {/* Left: Receipt Image Preview (6 Cols) */}
          <div className="md:col-span-6 flex flex-col items-center">
            <div className="w-full h-72 rounded-2xl bg-slate-50 border border-slate-200 overflow-hidden relative group shadow-sm">
              <img
                src={activeReceipt.receiptImage}
                alt="Receipt Proof"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-xs font-semibold text-white bg-slate-900/80 px-3 py-1.5 rounded-lg">
                  Click to Zoom Original
                </span>
              </div>
            </div>
            <span className="text-[11px] text-slate-400 mt-2 font-medium">
              Captured via Zaggle Driver Companion App
            </span>
          </div>

          {/* Right: Meta Details (6 Cols) */}
          <div className="md:col-span-6 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                <span className="text-[10px] text-slate-500 uppercase font-bold block">
                  Claim Amount Requested
                </span>
                <span className="text-2xl font-black text-slate-900 font-mono mt-0.5 block">
                  ₹{activeReceipt.amount.toLocaleString('en-IN')}
                </span>
                <span className="text-[11px] text-red-600 font-bold">
                  {activeReceipt.category}
                </span>
              </div>

              <div className="text-xs space-y-2 border-t border-slate-100 pt-3">
                <div className="flex justify-between">
                  <span className="text-slate-500 font-medium">Driver Name:</span>
                  <span className="font-bold text-slate-900">{activeReceipt.driverName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-medium">Vehicle Registration:</span>
                  <span className="font-mono text-red-600 font-bold">{activeReceipt.vehiclePlate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-medium">Trip Code:</span>
                  <span className="font-mono text-slate-800 font-semibold">{activeReceipt.tripCode}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-medium">Submission Date:</span>
                  <span className="text-slate-700">{activeReceipt.date}</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                <span className="text-[10px] text-slate-500 uppercase font-bold block mb-1">
                  Driver Remarks
                </span>
                <p className="text-slate-700 text-xs leading-relaxed italic">
                  "{activeReceipt.description}"
                </p>
              </div>
            </div>

            {/* Actions for Pending Receipts */}
            {activeReceipt.status === 'PENDING' ? (
              <div className="grid grid-cols-2 gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={handleReject}
                  className="py-2.5 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold transition-all text-center"
                >
                  Reject Claim
                </button>
                <button
                  type="button"
                  onClick={handleApprove}
                  className="py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all shadow-md shadow-emerald-500/20 flex items-center justify-center gap-1.5"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Approve & Credit</span>
                </button>
              </div>
            ) : (
              <div className="p-3 rounded-xl bg-slate-50 text-center border border-slate-200">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  Status: {activeReceipt.status}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
