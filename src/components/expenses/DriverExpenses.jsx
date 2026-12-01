import React, { useState } from 'react';
import { useFleet } from '../../context/FleetContext';
import { ReceiptModal } from './ReceiptModal';
import {
  Receipt,
  CheckCircle2,
  XCircle,
  Clock,
  Eye,
  Search,
  Filter,
  ArrowRight,
  ShieldCheck,
  Fuel,
  FileCheck
} from 'lucide-react';

export const DriverExpenses = () => {
  const {
    driverExpenses,
    approveExpense,
    rejectExpense,
    setActiveReceipt,
    setIsReceiptModalOpen,
    pendingApprovalsCount,
  } = useFleet();

  const [statusFilter, setStatusFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredExpenses = driverExpenses.filter((e) => {
    const matchesStatus = statusFilter === 'ALL' || e.status === filterStatus(statusFilter);
    const matchesSearch =
      e.driverName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.vehiclePlate.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.id.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  function filterStatus(status) {
    return status;
  }

  const handleOpenReceipt = (expense) => {
    setActiveReceipt(expense);
    setIsReceiptModalOpen(true);
  };

  const handleQuickApprove = (e, expenseId) => {
    e.stopPropagation();
    approveExpense(expenseId);
  };

  const handleQuickReject = (e, expenseId) => {
    e.stopPropagation();
    const reason = prompt('Please specify rejection reason:', 'Unstamped toll or fuel voucher');
    if (reason) {
      rejectExpense(expenseId, reason);
    }
  };

  const totalPendingAmount = driverExpenses
    .filter((e) => e.status === 'PENDING')
    .reduce((acc, e) => acc + e.amount, 0);

  return (
    <div className="space-y-6 pb-12 text-left">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              Driver Batta, Allowances & Slip Approvals
            </h1>
            {pendingApprovalsCount > 0 && (
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 font-bold border border-amber-200 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-amber-600" />
                {pendingApprovalsCount} Awaiting Your Review
              </span>
            )}
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Reimburse drivers directly to their Zaggle Fleet card with GST-compliant paperless proof.
          </p>
        </div>

        {/* Quick Pending Summary */}
        <div className="p-3 rounded-2xl border border-amber-200 bg-amber-50/70 flex items-center gap-4 shadow-sm">
          <div>
            <span className="text-[10px] text-amber-800 uppercase font-bold tracking-wider block">
              Pending Reimbursements
            </span>
            <span className="text-lg font-black text-slate-900 font-mono">
              ₹{totalPendingAmount.toLocaleString('en-IN')}
            </span>
          </div>
          <button
            onClick={() => setStatusFilter('PENDING')}
            className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs transition-colors shadow-sm"
          >
            Filter Pending
          </button>
        </div>
      </div>

      {/* Tabs & Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {[
            { id: 'ALL', label: `All Claims (${driverExpenses.length})` },
            { id: 'PENDING', label: `Pending (${pendingApprovalsCount})` },
            { id: 'APPROVED', label: 'Approved & Credited' },
            { id: 'REJECTED', label: 'Rejected' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setStatusFilter(tab.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                statusFilter === tab.id
                  ? 'bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-sm'
                  : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200 hover:bg-red-50/40'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search driver, plate, claim ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-slate-200 rounded-xl pl-8 pr-3 py-1.5 text-xs text-slate-800 placeholder-slate-400 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/15"
          />
        </div>
      </div>

      {/* Claims List Table */}
      <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-bold text-[10px] tracking-wider">
              <tr>
                <th className="px-4 py-3">Claim Ref & Date</th>
                <th className="px-4 py-3">Driver & Vehicle</th>
                <th className="px-4 py-3">Expense Category</th>
                <th className="px-4 py-3">Claim Amount</th>
                <th className="px-4 py-3">Receipt Slip</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Review Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {filteredExpenses.map((expense) => {
                return (
                  <tr
                    key={expense.id}
                    onClick={() => handleOpenReceipt(expense)}
                    className="hover:bg-red-50/30 cursor-pointer transition-colors"
                  >
                    {/* Ref & Date */}
                    <td className="px-4 py-3.5">
                      <span className="font-mono font-bold text-slate-900 block text-xs">
                        {expense.id}
                      </span>
                      <span className="text-[10px] text-slate-400 font-medium">{expense.date}</span>
                    </td>

                    {/* Driver & Plate */}
                    <td className="px-4 py-3.5">
                      <span className="font-bold text-slate-900 block">{expense.driverName}</span>
                      <span className="text-[10px] font-mono font-bold text-red-600 bg-red-50 px-1.5 py-0.5 rounded border border-red-200 inline-block mt-0.5">
                        {expense.vehiclePlate}
                      </span>
                    </td>

                    {/* Category */}
                    <td className="px-4 py-3.5">
                      <span className="font-bold text-slate-800 block">{expense.category}</span>
                      <span className="text-[10px] text-slate-500 block truncate max-w-[200px]">
                        {expense.description}
                      </span>
                    </td>

                    {/* Amount */}
                    <td className="px-4 py-3.5 font-mono">
                      <span className="text-sm font-black text-slate-900">
                        ₹{expense.amount.toLocaleString('en-IN')}
                      </span>
                    </td>

                    {/* Receipt thumbnail */}
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2">
                        <div className="w-9 h-9 rounded-lg border border-slate-200 bg-slate-100 overflow-hidden flex-shrink-0 shadow-sm">
                          <img
                            src={expense.receiptImage}
                            alt="Slip"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <span className="text-[10px] text-red-600 hover:text-red-700 font-bold flex items-center gap-0.5">
                          <Eye className="w-3 h-3" />
                          Audit
                        </span>
                      </div>
                    </td>

                    {/* Status */}
                    <td className="px-4 py-3.5">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          expense.status === 'APPROVED'
                            ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                            : expense.status === 'PENDING'
                            ? 'bg-amber-50 text-amber-800 border border-amber-200'
                            : 'bg-rose-50 text-rose-800 border border-rose-200'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            expense.status === 'APPROVED'
                              ? 'bg-emerald-500'
                              : expense.status === 'PENDING'
                              ? 'bg-amber-500 animate-pulse'
                              : 'bg-rose-500'
                          }`}
                        />
                        {expense.status}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="px-4 py-3.5 text-right">
                      {expense.status === 'PENDING' ? (
                        <div
                          className="flex items-center justify-end gap-2"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <button
                            onClick={(e) => handleQuickReject(e, expense.id)}
                            className="px-2.5 py-1.5 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold transition-all"
                            title="Reject Claim"
                          >
                            Reject
                          </button>
                          <button
                            onClick={(e) => handleQuickApprove(e, expense.id)}
                            className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all shadow-sm flex items-center gap-1"
                            title="Approve & Credit to Card"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Approve</span>
                          </button>
                        </div>
                      ) : (
                        <span className="text-[11px] text-slate-500 font-medium">
                          {expense.status === 'APPROVED' ? 'Reimbursed' : 'Closed'}
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Digital Receipt Audit Modal */}
      <ReceiptModal />
    </div>
  );
};
