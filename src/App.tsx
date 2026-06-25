import React, { useState } from "react";
import { 
  LayoutDashboard, 
  Clock, 
  FileSpreadsheet, 
  Users, 
  Layers, 
  Calendar, 
  Hammer,
  Menu,
  X,
  User,
  Activity,
  Globe,
  Bell,
  Sparkles
} from "lucide-react";

// Types & Mock Data
import { 
  DashboardStats, 
  SiteUpdateLog, 
  AttendanceRecord, 
  PayrollRecord, 
  ClientFolder, 
  CRMClient, 
  DesignFile, 
  QuotationItem, 
  ProjectTimeline, 
  CarpenterPayment 
} from "./types";

import { 
  initialDashboardStats, 
  initialSiteUpdates, 
  initialAttendance, 
  initialPayroll, 
  initialFolders, 
  initialCRM, 
  initialQuotation, 
  initialProjectTimeline, 
  initialCarpenters 
} from "./mockData";

// Modular Views
import DashboardView from "./components/DashboardView";
import AttendanceHRView from "./components/AttendanceHRView";
import DesignAssetView from "./components/DesignAssetView";
import CRMView from "./components/CRMView";
import QuotationView from "./components/QuotationView";
import ProjectManagementView from "./components/ProjectManagementView";
import CarpenterPaymentView from "./components/CarpenterPaymentView";

type ActiveTab = 
  | "dashboard" 
  | "attendance" 
  | "assets" 
  | "crm" 
  | "quotation" 
  | "projects" 
  | "payments";

export default function App() {
  // Global States
  const [activeTab, setActiveTab] = useState<ActiveTab>("dashboard");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [stats, setStats] = useState<DashboardStats>(initialDashboardStats);
  const [siteUpdates, setSiteUpdates] = useState<SiteUpdateLog[]>(initialSiteUpdates);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>(initialAttendance);
  const [payroll, setPayroll] = useState<PayrollRecord[]>(initialPayroll);
  const [folders, setFolders] = useState<ClientFolder[]>(initialFolders);
  const [crmClients, setCRM] = useState<CRMClient[]>(initialCRM);
  const [quotationItems] = useState<QuotationItem[]>(initialQuotation);
  const [projectTimeline, setProjectTimeline] = useState<ProjectTimeline>(initialProjectTimeline);
  const [carpenters, setCarpenters] = useState<CarpenterPayment[]>(initialCarpenters);

  // 1. Dashboard Site Update Action
  const handleAddSiteUpdate = (newUpdate: Omit<SiteUpdateLog, "id" | "timestamp" | "supervisorAvatar">) => {
    const update: SiteUpdateLog = {
      ...newUpdate,
      id: `update-${Date.now()}`,
      timestamp: "Just Now",
      supervisorAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80"
    };
    setSiteUpdates(prev => [update, ...prev]);
    
    // Automatically update attendance & total checkins dynamically
    setStats(prev => ({
      ...prev,
      todayAttendanceCheckedIn: Math.min(prev.todayAttendanceTotal, prev.todayAttendanceCheckedIn + 1)
    }));
  };

  // 2. Attendance Status Modification
  const handleUpdateAttendanceStatus = (recordId: string, newStatus: "Present" | "Absent" | "Geofenced-Verified") => {
    setAttendance(prev => {
      const oldRec = prev.find(r => r.id === recordId);
      const updated = prev.map(r => r.id === recordId ? { ...r, status: newStatus } : r);
      
      if (oldRec) {
        let diff = 0;
        if (oldRec.status === "Absent" && newStatus !== "Absent") diff = 1;
        if (oldRec.status !== "Absent" && newStatus === "Absent") diff = -1;
        
        if (diff !== 0) {
          setStats(s => ({
            ...s,
            todayAttendanceCheckedIn: Math.max(0, Math.min(s.todayAttendanceTotal, s.todayAttendanceCheckedIn + diff))
          }));
        }
      }
      return updated;
    });
  };

  // 3. Process Payroll State
  const handleProcessPayroll = (payrollId: string) => {
    setPayroll(prev => prev.map(p => 
      p.id === payrollId ? { ...p, payoutStatus: "Paid" as const, lastPayoutDate: "2026-06-26" } : p
    ));
  };

  // 4. PPT & Design Asset Cloud Uploads
  const handleAddFileToFolder = (folderId: string, newFile: Omit<DesignFile, "id" | "updatedAt">) => {
    const file: DesignFile = {
      ...newFile,
      id: `file-${Date.now()}`,
      updatedAt: "Today, June 26"
    };
    setFolders(prev => prev.map(f => 
      f.id === folderId ? { ...f, files: [file, ...f.files] } : f
    ));
  };

  const handleDeleteFile = (folderId: string, fileId: string) => {
    setFolders(prev => prev.map(f => 
      f.id === folderId ? { ...f, files: f.files.filter(file => file.id !== fileId) } : f
    ));
  };

  // 5. CRM Leads Pipeline Promotions
  const handlePromoteClient = (clientId: string) => {
    setCRM(prev => prev.map(c => {
      if (c.id === clientId) {
        let nextStage: CRMClient["stage"] = c.stage;
        if (c.stage === "Leads") nextStage = "Consultation";
        else if (c.stage === "Consultation") nextStage = "Proposal";
        else if (c.stage === "Proposal") nextStage = "Contract Signed";
        
        return {
          ...c,
          stage: nextStage,
          logs: [`Moved stage to ${nextStage} — June 26`, ...c.logs]
        };
      }
      return c;
    }));
  };

  const handleDemoteClient = (clientId: string) => {
    setCRM(prev => prev.map(c => {
      if (c.id === clientId) {
        let prevStage: CRMClient["stage"] = c.stage;
        if (c.stage === "Contract Signed") prevStage = "Proposal";
        else if (c.stage === "Proposal") prevStage = "Consultation";
        else if (c.stage === "Consultation") prevStage = "Leads";
        
        return {
          ...c,
          stage: prevStage,
          logs: [`Moved stage back to ${prevStage} — June 26`, ...c.logs]
        };
      }
      return c;
    }));
  };

  const handleAddClientLog = (clientId: string, logMessage: string) => {
    setCRM(prev => prev.map(c => 
      c.id === clientId ? { ...c, logs: [`${logMessage} — June 26`, ...c.logs] } : c
    ));
  };

  const handleCreateLead = (newLead: Omit<CRMClient, "id" | "logs">) => {
    const lead: CRMClient = {
      ...newLead,
      id: `crm-${Date.now()}`,
      logs: ["Lead captured into CRM vault pipeline — June 26"]
    };
    setCRM(prev => [lead, ...prev]);
    setStats(prev => ({
      ...prev,
      totalLeadsCount: prev.totalLeadsCount + 1
    }));
  };

  // 6. Project Supervisor Checklist Toggles
  const handleToggleTask = (taskId: string) => {
    setProjectTimeline(prev => {
      const updatedTasks = prev.tasks.map(t => 
        t.id === taskId ? { ...t, completed: !t.completed } : t
      );
      return {
        ...prev,
        tasks: updatedTasks
      };
    });
  };

  // 7. Carpenter Stage Release Verification
  const handleApprovePayment = (carpenterId: string) => {
    setCarpenters(prev => prev.map(carp => {
      if (carp.id === carpenterId) {
        // Deduct approved pending payments globally
        setStats(s => ({
          ...s,
          pendingPayments: Math.max(0, s.pendingPayments - carp.amountPending)
        }));
        
        return {
          ...carp,
          amountPaid: carp.amountPaid + carp.amountPending,
          amountPending: 0,
          status: "Paid" as const
        };
      }
      return carp;
    }));
  };

  // Navigation config
  const navItems = [
    { id: "dashboard", label: "Vir Dashboard", icon: LayoutDashboard },
    { id: "attendance", label: "HR & Attendance", icon: Clock },
    { id: "assets", label: "PPT & CAD Vault", icon: Layers },
    { id: "crm", label: "CRM Pipeline", icon: Users },
    { id: "quotation", label: "Quotation Engine", icon: FileSpreadsheet },
    { id: "projects", label: "Timeline & Gantt", icon: Calendar },
    { id: "payments", label: "Carpenter Ledger", icon: Hammer }
  ];

  const renderActiveView = () => {
    switch (activeTab) {
      case "dashboard":
        return <DashboardView stats={stats} siteUpdates={siteUpdates} onAddUpdate={handleAddSiteUpdate} />;
      case "attendance":
        return (
          <AttendanceHRView 
            attendance={attendance} 
            payroll={payroll} 
            onProcessPayroll={handleProcessPayroll}
            onUpdateAttendanceStatus={handleUpdateAttendanceStatus}
          />
        );
      case "assets":
        return (
          <DesignAssetView 
            folders={folders} 
            onAddFileToFolder={handleAddFileToFolder} 
            onDeleteFile={handleDeleteFile}
          />
        );
      case "crm":
        return (
          <CRMView 
            clients={crmClients} 
            onPromoteClient={handlePromoteClient} 
            onDemoteClient={handleDemoteClient} 
            onAddClientLog={handleAddClientLog}
            onCreateLead={handleCreateLead}
          />
        );
      case "quotation":
        return <QuotationView initialItems={quotationItems} />;
      case "projects":
        return <ProjectManagementView timeline={projectTimeline} onToggleTask={handleToggleTask} />;
      case "payments":
        return <CarpenterPaymentView carpenters={carpenters} onApprovePayment={handleApprovePayment} />;
      default:
        return <DashboardView stats={stats} siteUpdates={siteUpdates} onAddUpdate={handleAddSiteUpdate} />;
    }
  };

  return (
    <div className="flex h-screen bg-white text-slate-900 overflow-hidden font-sans">
      
      {/* 1. STICKY LEFT SIDEBAR (Desktop) */}
      <aside className="hidden lg:flex lg:flex-col lg:w-72 bg-slate-900 text-slate-300 border-r border-slate-800 flex-shrink-0 relative z-30">
        
        {/* Diamond / Crown Geometric Luxury Logo Accent */}
        <div className="p-6 border-b border-slate-800 flex items-center gap-3 bg-slate-950/40">
          <div className="w-9 h-9 rounded-xl bg-luxury-600 flex items-center justify-center shadow-lg border border-luxury-500/20 group">
            <span className="font-display font-extrabold text-white text-lg tracking-wide group-hover:scale-110 transition-transform">V</span>
          </div>
          <div>
            <h1 className="text-lg font-black font-display tracking-tight text-white">Vir DesignOS</h1>
            <p className="text-[10px] text-luxury-500 font-bold uppercase tracking-widest leading-none mt-0.5">ERP Suite</p>
          </div>
        </div>

        {/* Menu Navigation Links */}
        <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
          <p className="px-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3">Enterprise Pillars</p>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as any)}
                className={`w-full flex items-center gap-3.5 px-4.5 py-3 rounded-xl text-xs font-semibold tracking-wide transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "bg-luxury-600 text-white shadow-lg shadow-luxury-600/15 font-bold"
                    : "text-slate-400 hover:bg-slate-800/40 hover:text-white"
                }`}
              >
                <Icon className={`w-4.5 h-4.5 ${isActive ? "text-white" : "text-slate-400 group-hover:text-white"}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Executive User Section */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/20">
          <div className="flex items-center gap-3 p-2 rounded-xl bg-slate-800/20 border border-slate-800/30">
            <div className="w-8 h-8 rounded-full bg-luxury-100 flex items-center justify-center text-luxury-800 font-bold text-xs uppercase shadow-inner">
              AG
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-xs font-semibold text-white truncate">Aravind Gunturu</h4>
              <p className="text-[10px] text-slate-500 truncate font-mono">Senior Architect Principal</p>
            </div>
          </div>
        </div>
      </aside>

      {/* 2. MOBILE HAMBURGER SIDEBAR */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 lg:hidden animate-fade-in">
          <aside className="w-72 bg-slate-900 h-full text-slate-300 flex flex-col shadow-2xl animate-slide-right">
            
            <div className="p-6 border-b border-slate-800 flex items-center justify-between bg-slate-950/40">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-luxury-600 flex items-center justify-center shadow">
                  <span className="font-display font-black text-white text-sm">V</span>
                </div>
                <div>
                  <h1 className="text-base font-bold text-white font-display">Vir DesignOS</h1>
                  <p className="text-[9px] text-luxury-500 uppercase tracking-widest font-bold">ERP Suite</p>
                </div>
              </div>
              <button 
                onClick={() => setMobileMenuOpen(false)}
                className="text-slate-400 hover:text-white p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
              <p className="px-3 text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-2">Enterprise Pillars</p>
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id as any);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-3.5 px-4.5 py-3 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      isActive
                        ? "bg-luxury-600 text-white shadow-lg"
                        : "text-slate-400 hover:bg-slate-800 hover:text-white"
                    }`}
                  >
                    <Icon className="w-4.5 h-4.5" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>

            <div className="p-4 border-t border-slate-800">
              <div className="flex items-center gap-3 p-2 bg-slate-850 rounded-xl">
                <div className="w-8 h-8 rounded-full bg-luxury-100 flex items-center justify-center text-luxury-800 font-bold text-xs uppercase">
                  AG
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-white">Aravind Gunturu</h4>
                  <p className="text-[10px] text-slate-500 font-mono">Senior Architect Principal</p>
                </div>
              </div>
            </div>

          </aside>
        </div>
      )}

      {/* 3. MAIN CONTENT CANVAS */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        
        {/* UPPER STATUS ACTION BAR */}
        <header className="h-16 border-b border-slate-100 bg-white flex items-center justify-between px-6 md:px-8 flex-shrink-0 z-20">
          
          {/* Mobile hamburger toggle */}
          <div className="flex items-center gap-3 lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="p-1.5 text-slate-600 hover:bg-slate-50 rounded-lg border border-slate-200"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="font-display font-extrabold text-sm text-slate-900 uppercase tracking-wider">Vir DesignOS</span>
          </div>

          {/* Desktop telemetry metrics status indicators */}
          <div className="hidden md:flex items-center gap-6 text-xs text-slate-500">
            <div className="flex items-center gap-2">
              <Globe className="w-3.5 h-3.5 text-emerald-500 animate-pulse" />
              <span>ERP Sync Status: <span className="text-emerald-600 font-semibold">Synced Live</span></span>
            </div>
            <div className="w-1.5 h-1.5 rounded-full bg-slate-200" />
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              <span className="font-mono">June 26, 2026, 06:33 AM (UTC)</span>
            </div>
          </div>

          {/* Right Header Controls */}
          <div className="flex items-center gap-3.5">
            <button className="p-1.5 text-slate-400 hover:text-slate-800 hover:bg-slate-50 rounded-full transition-colors relative">
              <Bell className="w-4.5 h-4.5" />
              <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-rose-500 rounded-full" />
            </button>
            
            <div className="w-px h-5 bg-slate-200" />

            <div className="flex items-center gap-2.5">
              <span className="text-xs font-semibold text-slate-700 hidden sm:inline">Aravind Gunturu</span>
              <div className="w-7.5 h-7.5 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xs uppercase shadow-sm">
                AG
              </div>
            </div>
          </div>

        </header>

        {/* MODULE RENDER SPACE */}
        <main className="flex-1 overflow-y-auto bg-slate-50/40 p-6 md:p-8">
          <div className="max-w-7xl mx-auto">
            {renderActiveView()}
          </div>
        </main>
      </div>

    </div>
  );
}
