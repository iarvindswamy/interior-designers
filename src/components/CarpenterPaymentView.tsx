import React, { useState } from "react";
import { 
  Hammer, 
  DollarSign, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  ArrowUpRight, 
  Search, 
  Sparkles,
  ChevronRight,
  Info,
  Loader2
} from "lucide-react";
import { CarpenterPayment } from "../types";

interface CarpenterPaymentViewProps {
  carpenters: CarpenterPayment[];
  onApprovePayment: (carpenterId: string) => void;
}

export default function CarpenterPaymentView({ carpenters, onApprovePayment }: CarpenterPaymentViewProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [approvingId, setApprovingId] = useState<string | null>(null);
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

  const filteredCarpenters = carpenters.filter(carp =>
    carp.carpenterName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    carp.assignedProject.toLowerCase().includes(searchTerm.toLowerCase()) ||
    carp.currentMilestone.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleApproveClick = (carpenter: CarpenterPayment) => {
    if (carpenter.amountPending === 0) return;
    setApprovingId(carpenter.id);

    // Simulate direct ledger clearing via RTGS Bank Hook
    setTimeout(() => {
      onApprovePayment(carpenter.id);
      setApprovingId(null);
      setFeedbackMsg(`Stage payment approved successfully! Released $${carpenter.amountPending.toLocaleString()} to ${carpenter.carpenterName}.`);
      setTimeout(() => setFeedbackMsg(null), 4000);
    }, 1200);
  };

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "Paid":
        return "bg-emerald-50 text-emerald-700 border-emerald-100";
      case "Partially Paid":
        return "bg-amber-50 text-amber-700 border-amber-100";
      case "Pending Approval":
        return "bg-rose-50 text-rose-700 border-rose-100";
      default:
        return "bg-slate-50 text-slate-700 border-slate-100";
    }
  };

  // Calculate global sum parameters
  const totalContractVal = carpenters.reduce((sum, item) => sum + item.totalContractValue, 0);
  const totalPaidVal = carpenters.reduce((sum, item) => sum + item.amountPaid, 0);
  const totalPendingVal = carpenters.reduce((sum, item) => sum + item.amountPending, 0);

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <span className="text-xs font-semibold tracking-wider text-luxury-600 uppercase">Vendor Relations</span>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 font-display mt-1">Carpenter & Vendor Ledger</h1>
          <p className="text-slate-500 text-sm mt-1">Reconcile subcontractor progress, authorize financial tranches, and archive commercial records.</p>
        </div>
        
        {/* System telemetry status */}
        <div className="flex items-center gap-2 bg-emerald-100/60 text-emerald-800 text-xs font-medium px-3.5 py-2 rounded-full border border-emerald-200/50 self-start md:self-auto">
          <Sparkles className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
          <span>Milestone Audit Feed Online</span>
        </div>
      </div>

      {/* Financial Health Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-50 border border-slate-100 rounded-xl p-5 flex items-center justify-between">
          <div>
            <span className="text-slate-400 text-xs font-medium uppercase tracking-wide">Total Subcontract Value</span>
            <p className="text-2xl font-bold text-slate-800 mt-1">${totalContractVal.toLocaleString()}</p>
          </div>
          <div className="p-3 bg-white rounded-lg shadow-sm border border-slate-100 text-slate-400">
            <Hammer className="w-5 h-5 text-slate-500" />
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-100 rounded-xl p-5 flex items-center justify-between">
          <div>
            <span className="text-slate-400 text-xs font-medium uppercase tracking-wide">Total Milestone Paid</span>
            <p className="text-2xl font-bold text-emerald-600 mt-1">${totalPaidVal.toLocaleString()}</p>
          </div>
          <div className="p-3 bg-white rounded-lg shadow-sm border border-slate-100 text-slate-400">
            <CheckCircle2 className="w-5 h-5 text-emerald-500" />
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-100 rounded-xl p-5 flex items-center justify-between">
          <div>
            <span className="text-slate-400 text-xs font-medium uppercase tracking-wide">Pending Authorization</span>
            <p className="text-2xl font-bold text-rose-600 mt-1">${totalPendingVal.toLocaleString()}</p>
          </div>
          <div className="p-3 bg-white rounded-lg shadow-sm border border-slate-100 text-slate-400">
            <Clock className="w-5 h-5 text-rose-500" />
          </div>
        </div>
      </div>

      {/* Success feedback notification */}
      {feedbackMsg && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs p-4 rounded-xl flex items-center justify-between shadow-sm animate-slide-down">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-600 animate-spin" />
            <span className="font-medium">{feedbackMsg}</span>
          </div>
        </div>
      )}

      {/* Main Ledger Section */}
      <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold font-display text-slate-900">SUB-CONTRACTOR RECONCILIATION</h2>
            <p className="text-xs text-slate-400">Audit physical progress verified by site supervisors and trigger financial tranches.</p>
          </div>

          {/* Search box */}
          <div className="relative w-full sm:w-60">
            <Search className="w-4 h-4 text-slate-400 absolute left-2.5 top-2.5" />
            <input
              type="text"
              placeholder="Search vendors..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full text-xs pl-8 pr-3 py-2 border border-slate-200 bg-white rounded-lg focus:ring-1 focus:ring-luxury-600 outline-none text-slate-700"
            />
          </div>
        </div>

        {/* Financial Table */}
        <div className="overflow-x-auto border border-slate-100 rounded-xl">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 text-slate-400 font-bold uppercase tracking-wider">
                <th className="px-4 py-3.5">Carpenter/Firm</th>
                <th className="px-4 py-3.5">Assigned Project</th>
                <th className="px-4 py-3.5">Verified Milestone</th>
                <th className="px-4 py-3.5 text-right">Contract Value</th>
                <th className="px-4 py-3.5 text-right">Amount Paid</th>
                <th className="px-4 py-3.5 text-right">Pending Release</th>
                <th className="px-4 py-3.5 text-center">Status</th>
                <th className="px-4 py-3.5 text-right">Ledger Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filteredCarpenters.map((carp) => {
                const isPaid = carp.amountPending === 0;
                const isApproving = approvingId === carp.id;

                return (
                  <tr key={carp.id} className="hover:bg-slate-50/50 transition-colors">
                    {/* Carpenter name */}
                    <td className="px-4 py-4.5">
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-7 bg-slate-900 rounded-sm"></div>
                        <div>
                          <h4 className="font-bold text-slate-800">{carp.carpenterName}</h4>
                          <p className="text-[10px] text-slate-400">Carpenter Partner</p>
                        </div>
                      </div>
                    </td>

                    {/* Assigned Project */}
                    <td className="px-4 py-4.5">
                      <span className="font-medium text-slate-600">{carp.assignedProject}</span>
                    </td>

                    {/* Verified Milestone */}
                    <td className="px-4 py-4.5">
                      <div className="space-y-0.5">
                        <span className="text-[10px] text-slate-500 font-medium leading-relaxed">
                          {carp.currentMilestone}
                        </span>
                      </div>
                    </td>

                    {/* Contract Value */}
                    <td className="px-4 py-4.5 text-right font-mono font-semibold text-slate-800">
                      ${carp.totalContractValue.toLocaleString()}
                    </td>

                    {/* Amount Paid */}
                    <td className="px-4 py-4.5 text-right font-mono font-semibold text-emerald-600">
                      ${carp.amountPaid.toLocaleString()}
                    </td>

                    {/* Amount Pending */}
                    <td className="px-4 py-4.5 text-right font-mono font-semibold text-rose-600">
                      ${carp.amountPending.toLocaleString()}
                    </td>

                    {/* Payment Status */}
                    <td className="px-4 py-4.5 text-center">
                      <span className={`inline-block text-[9px] font-bold px-2 py-0.5 rounded-full border ${getStatusStyle(carp.status)}`}>
                        {carp.status}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="px-4 py-4.5 text-right">
                      <button
                        onClick={() => handleApproveClick(carp)}
                        disabled={isPaid || isApproving}
                        className={`text-[10px] font-bold py-1.5 px-3 rounded-lg border transition-all cursor-pointer ${
                          isPaid
                            ? "bg-emerald-50 text-emerald-600 border-emerald-200 cursor-not-allowed"
                            : isApproving
                            ? "bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed"
                            : "bg-slate-900 border-slate-900 text-white hover:bg-slate-800 hover:shadow-sm"
                        }`}
                      >
                        {isApproving ? (
                          <span className="flex items-center gap-1">
                            <Loader2 className="w-3 h-3 animate-spin text-slate-500" />
                            <span>Releasing...</span>
                          </span>
                        ) : isPaid ? (
                          <span>Stage Paid</span>
                        ) : (
                          <span>Approve Stage</span>
                        )}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Footer guidelines */}
        <div className="bg-slate-50 border border-slate-100 p-4.5 rounded-xl flex gap-3 text-xs text-slate-500">
          <AlertCircle className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold text-slate-700 uppercase tracking-wide text-[10px] mb-1">Financial Reconciliation Policy</p>
            <p className="leading-relaxed">Releasing stage payments clears contractor invoices immediately via our corporate banking handshake protocol. This marks the stage as "Paid" and reduces firm pending liabilities dynamically.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
