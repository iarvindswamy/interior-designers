import React, { useState } from "react";
import { 
  Users, 
  MapPin, 
  Clock, 
  DollarSign, 
  CheckCircle2, 
  AlertCircle,
  HelpCircle,
  Search,
  Sparkles,
  Loader2,
  Calendar
} from "lucide-react";
import { AttendanceRecord, PayrollRecord } from "../types";

interface AttendanceHRViewProps {
  attendance: AttendanceRecord[];
  payroll: PayrollRecord[];
  onProcessPayroll: (payrollId: string) => void;
  onUpdateAttendanceStatus: (recordId: string, newStatus: "Present" | "Absent" | "Geofenced-Verified") => void;
}

export default function AttendanceHRView({ 
  attendance, 
  payroll, 
  onProcessPayroll,
  onUpdateAttendanceStatus 
}: AttendanceHRViewProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [processingId, setProcessingId] = useState<string | null>(null);
  const [successToast, setSuccessToast] = useState<string | null>(null);

  const filteredAttendance = attendance.filter(rec => 
    rec.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    rec.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
    rec.siteLocation.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleProcessPayoutClick = (record: PayrollRecord) => {
    if (record.payoutStatus !== "Pending") return;
    setProcessingId(record.id);
    
    // Simulate payroll server-side authorization API call
    setTimeout(() => {
      onProcessPayroll(record.id);
      setProcessingId(null);
      setSuccessToast(`Successfully authorized payout of $${(record.monthlyBasePay + record.bonuses).toLocaleString()} to ${record.employeeName}!`);
      setTimeout(() => setSuccessToast(null), 4000);
    }, 1200);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Geofenced-Verified":
        return "bg-emerald-50 text-emerald-700 border-emerald-100";
      case "Present":
        return "bg-teal-50 text-teal-700 border-teal-100";
      case "Absent":
        return "bg-rose-50 text-rose-700 border-rose-100";
      default:
        return "bg-slate-50 text-slate-700 border-slate-100";
    }
  };

  const getPayoutStatusStyle = (status: string) => {
    switch (status) {
      case "Paid":
        return "bg-emerald-100 text-emerald-800 border-emerald-200";
      case "Pending":
        return "bg-amber-100 text-amber-800 border-amber-200";
      case "Processing":
        return "bg-slate-100 text-slate-800 border-slate-200";
      default:
        return "bg-slate-100 text-slate-800 border-slate-200";
    }
  };

  // Calculate totals
  const totalBasePay = payroll.reduce((sum, item) => sum + item.monthlyBasePay, 0);
  const totalBonuses = payroll.reduce((sum, item) => sum + item.bonuses, 0);
  const totalPayrollValue = totalBasePay + totalBonuses;
  const processedPayrollValue = payroll
    .filter(item => item.payoutStatus === "Paid")
    .reduce((sum, item) => sum + item.monthlyBasePay + item.bonuses, 0);

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <span className="text-xs font-semibold tracking-wider text-luxury-600 uppercase">Human Capital</span>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 font-display mt-1">Attendance, HR & Payroll</h1>
          <p className="text-slate-500 text-sm mt-1">Manage field crew timesheets, geofenced GPS sign-ins, and secure financial payouts.</p>
        </div>
        <div className="flex items-center gap-2 text-slate-500 text-xs font-mono">
          <Calendar className="w-4 h-4 text-slate-400" />
          <span>Pay Period: June 2026 (Active)</span>
        </div>
      </div>

      {/* Stats Summary Panel */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-50 border border-slate-100 rounded-xl p-5 flex items-center gap-4">
          <div className="p-3 bg-white rounded-xl text-luxury-700 shadow-sm">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <span className="text-slate-400 text-xs font-medium uppercase tracking-wide">Daily Present Ratio</span>
            <p className="text-xl font-bold text-slate-800 mt-0.5">
              {attendance.filter(r => r.status !== "Absent").length} / {attendance.length} Crew
            </p>
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-100 rounded-xl p-5 flex items-center gap-4">
          <div className="p-3 bg-white rounded-xl text-luxury-700 shadow-sm">
            <DollarSign className="w-6 h-6" />
          </div>
          <div>
            <span className="text-slate-400 text-xs font-medium uppercase tracking-wide">Total Payroll Liabilities</span>
            <p className="text-xl font-bold text-slate-800 mt-0.5">${totalPayrollValue.toLocaleString()}</p>
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-100 rounded-xl p-5 flex items-center gap-4">
          <div className="p-3 bg-white rounded-xl text-emerald-600 shadow-sm">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <span className="text-slate-400 text-xs font-medium uppercase tracking-wide">Total Disbursed</span>
            <p className="text-xl font-bold text-emerald-600 mt-0.5">${processedPayrollValue.toLocaleString()}</p>
          </div>
        </div>
      </div>

      {/* Success Payout Toast Message */}
      {successToast && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs p-4 rounded-xl flex items-center justify-between shadow-sm animate-slide-down">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-600 animate-spin" />
            <span className="font-medium">{successToast}</span>
          </div>
          <button 
            onClick={() => setSuccessToast(null)} 
            className="text-emerald-600 hover:text-emerald-800 font-bold"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Main Grid: Attendance left, Payroll right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Section 1: Attendance Log (Left 7 Columns) */}
        <div className="lg:col-span-7 bg-white border border-slate-100 rounded-2xl p-6 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold font-display text-slate-900">Interactive Attendance Log</h3>
              <p className="text-xs text-slate-400">Click actions on status to simulate mobile clock-in corrections.</p>
            </div>
            
            {/* Search Input */}
            <div className="relative w-full sm:w-48">
              <Search className="w-4 h-4 text-slate-400 absolute left-2.5 top-2.5" />
              <input
                type="text"
                placeholder="Search staff..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full text-xs pl-8 pr-3 py-2 border border-slate-200 bg-white rounded-lg focus:ring-1 focus:ring-luxury-600 outline-none text-slate-700"
              />
            </div>
          </div>

          <div className="overflow-x-auto border border-slate-100 rounded-xl">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 text-slate-400 font-bold uppercase tracking-wider">
                  <th className="px-4 py-3.5">Staff Member</th>
                  <th className="px-4 py-3.5">Location & Time</th>
                  <th className="px-4 py-3.5">Verity Status</th>
                  <th className="px-4 py-3.5 text-right">Quick Corrections</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {filteredAttendance.map((rec) => (
                  <tr key={rec.id} className="hover:bg-slate-50/50 transition-colors">
                    {/* Name & Avatar */}
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <img 
                          src={rec.employeeAvatar} 
                          alt={rec.employeeName} 
                          className="w-9 h-9 rounded-full object-cover border border-slate-100"
                          referrerPolicy="no-referrer"
                        />
                        <div>
                          <h4 className="font-semibold text-slate-900">{rec.employeeName}</h4>
                          <p className="text-[10px] text-slate-400">{rec.role}</p>
                        </div>
                      </div>
                    </td>
                    
                    {/* Location & Time */}
                    <td className="px-4 py-4">
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-1 text-slate-600">
                          <MapPin className="w-3.5 h-3.5 text-slate-400" />
                          <span>{rec.siteLocation}</span>
                        </div>
                        <p className="text-[10px] text-slate-400 font-mono">Clock In: {rec.clockInTime}</p>
                      </div>
                    </td>

                    {/* Geofence Status Badge */}
                    <td className="px-4 py-4">
                      <span className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2.5 py-1 rounded-full border ${getStatusColor(rec.status)}`}>
                        {rec.status === "Geofenced-Verified" && <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />}
                        {rec.status}
                      </span>
                    </td>

                    {/* Quick Correction Actions */}
                    <td className="px-4 py-4 text-right">
                      <div className="flex justify-end gap-1">
                        <button
                          onClick={() => onUpdateAttendanceStatus(rec.id, "Geofenced-Verified")}
                          className={`px-2 py-1 rounded text-[10px] font-medium border border-emerald-100 ${
                            rec.status === "Geofenced-Verified" 
                              ? "bg-emerald-600 text-white" 
                              : "bg-white hover:bg-emerald-50 text-emerald-600"
                          }`}
                          title="Verify Geofence GPS"
                        >
                          GPS
                        </button>
                        <button
                          onClick={() => onUpdateAttendanceStatus(rec.id, "Present")}
                          className={`px-2 py-1 rounded text-[10px] font-medium border border-teal-100 ${
                            rec.status === "Present" 
                              ? "bg-teal-600 text-white" 
                              : "bg-white hover:bg-teal-50 text-teal-600"
                          }`}
                          title="Mark Present Manually"
                        >
                          Pres
                        </button>
                        <button
                          onClick={() => onUpdateAttendanceStatus(rec.id, "Absent")}
                          className={`px-2 py-1 rounded text-[10px] font-medium border border-rose-100 ${
                            rec.status === "Absent" 
                              ? "bg-rose-600 text-white" 
                              : "bg-white hover:bg-rose-50 text-rose-600"
                          }`}
                          title="Mark Absent"
                        >
                          Abs
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Section 2: Payroll Processing (Right 5 Columns) */}
        <div className="lg:col-span-5 bg-white border border-slate-100 rounded-2xl p-6 shadow-sm space-y-6">
          <div>
            <h3 className="text-lg font-bold font-display text-slate-900">Payroll Authorization</h3>
            <p className="text-xs text-slate-400">Verify monthly field liabilities and release electronic salary payloads securely.</p>
          </div>

          <div className="space-y-4">
            {payroll.map((pay) => {
              const grossSalary = pay.monthlyBasePay + pay.bonuses;
              const isPaid = pay.payoutStatus === "Paid";
              const isProcessing = processingId === pay.id;

              return (
                <div 
                  key={pay.id} 
                  className={`border rounded-xl p-4 transition-all duration-300 ${
                    isPaid 
                      ? "border-emerald-100 bg-emerald-50/10" 
                      : "border-slate-100 bg-slate-50/20"
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-semibold text-sm text-slate-900">{pay.employeeName}</h4>
                      <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wide mt-0.5">{pay.role}</p>
                    </div>
                    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${getPayoutStatusStyle(pay.payoutStatus)}`}>
                      {pay.payoutStatus}
                    </span>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-dashed border-slate-100 pt-3 text-xs">
                    <div className="flex items-center gap-4">
                      <div>
                        <span className="text-slate-400 text-[10px]">Base Salary</span>
                        <p className="font-mono font-semibold text-slate-700">${pay.monthlyBasePay.toLocaleString()}</p>
                      </div>
                      <div>
                        <span className="text-slate-400 text-[10px]">Milestone Bonus</span>
                        <p className="font-mono font-semibold text-slate-700">${pay.bonuses.toLocaleString()}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-slate-400 text-[10px] font-bold">Gross Total</span>
                      <p className="font-mono text-sm font-bold text-slate-900">${grossSalary.toLocaleString()}</p>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-[10px] text-slate-400">
                      {isPaid ? `Authorized payout on ${pay.lastPayoutDate}` : "Awaiting signature verification"}
                    </span>
                    
                    <button
                      onClick={() => handleProcessPayoutClick(pay)}
                      disabled={isPaid || isProcessing}
                      className={`text-xs font-semibold px-4 py-1.5 rounded-lg flex items-center gap-1.5 cursor-pointer ${
                        isPaid
                          ? "bg-emerald-50 text-emerald-600 border border-emerald-200 cursor-not-allowed"
                          : isProcessing
                          ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                          : "bg-slate-900 hover:bg-slate-800 text-white hover:shadow transition-all"
                      }`}
                    >
                      {isProcessing ? (
                        <>
                          <Loader2 className="w-3 h-3 animate-spin" />
                          <span>Authorizing...</span>
                        </>
                      ) : isPaid ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                          <span>Paid Out</span>
                        </>
                      ) : (
                        <span>Process Payout</span>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 flex gap-3 text-xs text-slate-500">
            <AlertCircle className="w-5 h-5 text-slate-400 shrink-0" />
            <div>
              <p className="font-bold text-slate-700 uppercase tracking-wider text-[10px] mb-1">Corporate Banking Handshake</p>
              <p className="leading-normal">Authorizing payouts triggers an immediate RTGS payroll settlement directly into crew members' registered bank accounts.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
