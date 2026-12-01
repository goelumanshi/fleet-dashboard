import React, { useState } from 'react';
import { useFleet } from '../../context/FleetContext';
import {
  FileSpreadsheet,
  Search,
  Download,
  Filter,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Fuel,
  Layers,
  Receipt,
  Wrench,
  Store,
  ArrowDownToLine,
  Building2,
  RefreshCw
} from 'lucide-react';

export const TransactionLedger = () => {
  const { transactions, addToast } = useFleet();

  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTransactions = transactions.filter((t) => {
    const matchesCategory = categoryFilter === 'ALL' || t.category === categoryFilter;
    const matchesStatus = statusFilter === 'ALL' || t.status === statusFilter;
    const matchesSearch =
      t.merchantName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.driverName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.vehiclePlate.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.gstInvoiceNo.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesStatus && matchesSearch;
  });

  // Export to CSV helper
  const handleExportCSV = () => {
    const headers = ['Txn ID', 'Date/Time', 'Merchant', 'Driver', 'Vehicle', 'Category', 'Amount (INR)', 'Status', 'GST Invoice', 'ITC Eligible'];
    const rows = filteredTransactions.map((t) => [
      t.id,
      `"${t.timestamp}"`,
      `"${t.merchantName}"`,
      `"${t.driverName}"`,
      `"${t.vehiclePlate}"`,
      t.category,
      t.amount,
      t.status,
      t.gstInvoiceNo,
      t.itcEligible ? 'YES (18%)' : 'NO'
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `zaggle_fleet_transactions_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    addToast('Ledger Exported', 'CSV report downloaded with full GST invoice details.', 'success');
  };

  const handleSyncERP = () => {
    addToast('ERP Synchronized', 'All verified transactions synced to SAP S/4HANA & Tally Prime.', 'success');
  };

  const totalAmount = filteredTransactions
    .filter((t) => t.status === 'SUCCESS' && t.category !== 'CARD_LOAD')
    .reduce((acc, t) => acc + t.amount, 0);

  return (
    <div className="space-y-6 pb-12 text-left">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              Transaction Ledger & GST Tax Audit
            </h1>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 font-bold border border-emerald-200 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              100% Reconciled
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Real-time digital receipts, GSTIN verification, and direct ERP exports.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={handleSyncERP}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold transition-all shadow-sm"
          >
            <RefreshCw className="w-3.5 h-3.5 text-red-600" />
            <span>Sync to Tally / SAP</span>
          </button>

          <button
            onClick={handleExportCSV}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-red-600 via-rose-600 to-red-700 hover:from-red-500 hover:to-rose-500 text-white text-xs font-bold shadow-md shadow-red-500/25 transition-all"
          >
            <Download className="w-4 h-4" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Filters and Search Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0">
          {[
            { id: 'ALL', label: `All (${transactions.length})` },
            { id: 'FUEL', label: 'Fuel Outlets' },
            { id: 'TOLL', label: 'FASTag Tolls' },
            { id: 'EXPENSE', label: 'Driver Allowances' },
            { id: 'MAINTENANCE', label: 'Maintenance' },
            { id: 'CARD_LOAD', label: 'Card Allocations' },
            { id: 'DECLINED', label: 'Declined' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCategoryFilter(cat.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                categoryFilter === cat.id
                  ? 'bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-sm'
                  : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200 hover:bg-red-50/40'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full lg:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search merchant, invoice, driver..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-slate-200 rounded-xl pl-8 pr-3 py-1.5 text-xs text-slate-800 placeholder-slate-400 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/15"
          />
        </div>
      </div>

      {/* Transactions Table */}
      <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-bold text-[10px] tracking-wider">
              <tr>
                <th className="px-4 py-3">Txn Ref & Time</th>
                <th className="px-4 py-3">Merchant / Fuel Station</th>
                <th className="px-4 py-3">Driver & Vehicle</th>
                <th className="px-4 py-3">Category & Details</th>
                <th className="px-4 py-3">Amount (₹)</th>
                <th className="px-4 py-3">GST Invoice & ITC</th>
                <th className="px-4 py-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {filteredTransactions.map((txn) => (
                <tr key={txn.id} className="hover:bg-red-50/30 transition-colors">
                  {/* Txn ID & Time */}
                  <td className="px-4 py-3.5">
                    <span className="font-mono font-bold text-slate-900 block text-xs">
                      {txn.id}
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">
                      {txn.timestamp}
                    </span>
                  </td>

                  {/* Merchant & Location */}
                  <td className="px-4 py-3.5">
                    <span className="font-bold text-slate-900 block">{txn.merchantName}</span>
                    <span className="text-[10px] text-slate-500">{txn.location}</span>
                  </td>

                  {/* Driver & Plate */}
                  <td className="px-4 py-3.5">
                    <span className="font-bold text-slate-800 block">{txn.driverName}</span>
                    <span className="text-[10px] font-mono font-bold text-red-600 bg-red-50 px-1.5 py-0.5 rounded border border-red-200 inline-block mt-0.5">
                      {txn.vehiclePlate}
                    </span>
                  </td>

                  {/* Category */}
                  <td className="px-4 py-3.5">
                    <span className="text-xs text-slate-800 font-semibold block">
                      {txn.category}
                    </span>
                    <span className="text-[10px] text-slate-500 block truncate max-w-[200px]">
                      {txn.subCategory}
                    </span>
                  </td>

                  {/* Amount */}
                  <td className="px-4 py-3.5 font-mono">
                    <span className="text-sm font-black text-slate-900">
                      ₹{txn.amount.toLocaleString('en-IN')}
                    </span>
                  </td>

                  {/* GST Invoice */}
                  <td className="px-4 py-3.5 font-mono">
                    <span className="text-slate-800 text-xs block font-bold">
                      {txn.gstInvoiceNo}
                    </span>
                    {txn.itcEligible ? (
                      <span className="text-[9px] font-bold text-emerald-800 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200 uppercase tracking-wider inline-block mt-0.5">
                        ITC 18% Input Claimable
                      </span>
                    ) : (
                      <span className="text-[9px] text-slate-400">Non-GST / Toll</span>
                    )}
                  </td>

                  {/* Status */}
                  <td className="px-4 py-3.5 text-right">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        txn.status === 'SUCCESS'
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                          : 'bg-rose-50 text-rose-800 border border-rose-200'
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          txn.status === 'SUCCESS' ? 'bg-emerald-500' : 'bg-rose-500'
                        }`}
                      />
                      {txn.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Ledger Bottom Summary */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs font-mono">
          <span className="text-slate-500 font-medium font-sans">
            Showing {filteredTransactions.length} recorded transactions
          </span>
          <div className="flex items-center gap-4">
            <span className="text-slate-500 font-sans font-medium">Total Filtered Spend:</span>
            <span className="text-base font-black text-red-600">
              ₹{totalAmount.toLocaleString('en-IN')}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
