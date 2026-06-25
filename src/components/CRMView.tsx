import React, { useState } from "react";
import { 
  Users, 
  DollarSign, 
  Compass, 
  Phone, 
  Mail, 
  Plus, 
  MessageSquare, 
  ArrowRight, 
  ArrowLeft,
  Briefcase,
  Layers,
  Sparkles,
  Info
} from "lucide-react";
import { CRMClient } from "../types";

interface CRMViewProps {
  clients: CRMClient[];
  onPromoteClient: (clientId: string) => void;
  onDemoteClient: (clientId: string) => void;
  onAddClientLog: (clientId: string, logMessage: string) => void;
  onCreateLead: (newLead: Omit<CRMClient, "id" | "logs">) => void;
}

export default function CRMView({ 
  clients, 
  onPromoteClient, 
  onDemoteClient, 
  onAddClientLog,
  onCreateLead
}: CRMViewProps) {
  const [activeLogClientId, setActiveLogClientId] = useState<string | null>(null);
  const [newLogText, setNewLogText] = useState("");
  const [showAddLeadModal, setShowAddLeadModal] = useState(false);
  
  // Create Lead Form States
  const [leadName, setLeadName] = useState("");
  const [stylePreference, setStylePreference] = useState("Scandinavian Minimalist");
  const [budget, setBudget] = useState(75000);
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  const pipelineStages: Array<"Leads" | "Consultation" | "Proposal" | "Contract Signed"> = [
    "Leads",
    "Consultation",
    "Proposal",
    "Contract Signed"
  ];

  const getStageColorClass = (stage: string) => {
    switch (stage) {
      case "Leads":
        return "border-sky-500 text-sky-700 bg-sky-50";
      case "Consultation":
        return "border-indigo-500 text-indigo-700 bg-indigo-50";
      case "Proposal":
        return "border-amber-500 text-amber-700 bg-amber-50";
      case "Contract Signed":
        return "border-emerald-500 text-emerald-700 bg-emerald-50";
      default:
        return "border-slate-500 text-slate-700 bg-slate-50";
    }
  };

  const handleCreateLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadName || !phone || !email) return;

    onCreateLead({
      clientName: leadName,
      stylePreference,
      budget: Number(budget),
      stage: "Leads",
      phone,
      email
    });

    // Reset fields
    setLeadName("");
    setPhone("");
    setEmail("");
    setShowAddLeadModal(false);
  };

  const handleAddLogSubmit = (clientId: string) => {
    if (!newLogText.trim()) return;
    onAddClientLog(clientId, newLogText.trim());
    setNewLogText("");
  };

  return (
    <div className="space-y-8 animate-fade-in relative">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <span className="text-xs font-semibold tracking-wider text-luxury-600 uppercase">Growth Engine</span>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 font-display mt-1">CRM Lead Pipeline</h1>
          <p className="text-slate-500 text-sm mt-1">Qualify ultra-high-net-worth design prospects, trace design style affinities, and capture interaction history.</p>
        </div>

        <button
          onClick={() => setShowAddLeadModal(true)}
          className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold px-4.5 py-2.5 rounded-xl flex items-center gap-1.5 shadow transition-all cursor-pointer self-start md:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Capture New Prospect</span>
        </button>
      </div>

      {/* Kanban Board Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-start">
        {pipelineStages.map((stage) => {
          const stageClients = clients.filter((c) => c.stage === stage);
          return (
            <div key={stage} className="bg-slate-50/50 border border-slate-200/60 rounded-2xl p-4 flex flex-col min-h-[500px]">
              
              {/* Stage Header */}
              <div className="flex items-center justify-between border-b border-slate-200/50 pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <span className={`w-2.5 h-2.5 rounded-full ${
                    stage === "Leads" ? "bg-sky-500" :
                    stage === "Consultation" ? "bg-indigo-500" :
                    stage === "Proposal" ? "bg-amber-500" : "bg-emerald-500"
                  }`} />
                  <h3 className="text-sm font-bold text-slate-800 font-display uppercase tracking-wide">{stage}</h3>
                </div>
                <span className="text-xs font-bold text-slate-400 bg-white px-2 py-0.5 rounded-md border border-slate-100 font-mono shadow-sm">
                  {stageClients.length}
                </span>
              </div>

              {/* Cards Loop */}
              <div className="space-y-4 flex-1">
                {stageClients.length === 0 ? (
                  <div className="text-center py-10 border border-dashed border-slate-200 rounded-xl bg-white/40 text-slate-400 text-xs">
                    No clients in {stage}
                  </div>
                ) : (
                  stageClients.map((client) => {
                    const isLogOpen = activeLogClientId === client.id;
                    return (
                      <div 
                        key={client.id} 
                        className="bg-white border border-slate-100 rounded-xl p-4 shadow-sm hover:shadow-md hover:border-slate-300 transition-all duration-300 space-y-3.5 relative"
                      >
                        <div className="flex justify-between items-start">
                          <h4 className="font-bold text-sm text-slate-900 leading-tight">{client.clientName}</h4>
                          <span className="text-[10px] font-mono font-bold text-emerald-700 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded">
                            ${(client.budget / 1000).toFixed(0)}k
                          </span>
                        </div>

                        {/* Styling preference attributes */}
                        <div className="text-xs space-y-1 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                          <div className="flex items-center gap-1.5 text-slate-500">
                            <Compass className="w-3.5 h-3.5 text-luxury-600 shrink-0" />
                            <span className="font-medium text-slate-700 leading-snug">{client.stylePreference}</span>
                          </div>
                        </div>

                        {/* Contacts */}
                        <div className="text-[10px] text-slate-400 space-y-1">
                          <div className="flex items-center gap-1.5">
                            <Phone className="w-3 h-3 text-slate-300 shrink-0" />
                            <span>{client.phone}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Mail className="w-3 h-3 text-slate-300 shrink-0" />
                            <span className="truncate">{client.email}</span>
                          </div>
                        </div>

                        {/* Logs section toggler */}
                        <div className="border-t border-slate-100 pt-3 flex items-center justify-between">
                          <button
                            onClick={() => {
                              setActiveLogClientId(isLogOpen ? null : client.id);
                              setNewLogText("");
                            }}
                            className="text-[10px] font-semibold text-luxury-700 hover:text-luxury-600 flex items-center gap-1"
                          >
                            <MessageSquare className="w-3 h-3" />
                            <span>Logs ({client.logs.length})</span>
                          </button>

                          {/* Quick stage moving buttons */}
                          <div className="flex gap-1.5">
                            {stage !== "Leads" && (
                              <button
                                onClick={() => onDemoteClient(client.id)}
                                className="p-1 border border-slate-100 hover:bg-slate-50 rounded text-slate-400 hover:text-slate-700 transition-colors"
                                title="Move back"
                              >
                                <ArrowLeft className="w-3 h-3" />
                              </button>
                            )}
                            {stage !== "Contract Signed" && (
                              <button
                                onClick={() => onPromoteClient(client.id)}
                                className="p-1 bg-slate-900 hover:bg-slate-800 text-white rounded shadow-sm hover:shadow transition-colors"
                                title="Promote lead"
                              >
                                <ArrowRight className="w-3 h-3" />
                              </button>
                            )}
                          </div>
                        </div>

                        {/* Expandable communication log details */}
                        {isLogOpen && (
                          <div className="bg-slate-50/80 border border-slate-100 rounded-lg p-3 space-y-2 text-[10px] animate-slide-down">
                            <p className="font-bold text-slate-500 uppercase tracking-wider text-[8px]">Interaction History</p>
                            <div className="space-y-1.5 max-h-[120px] overflow-y-auto">
                              {client.logs.map((log, i) => (
                                <p key={i} className="text-slate-600 border-l border-slate-200 pl-2 py-0.5 leading-relaxed">
                                  {log}
                                </p>
                              ))}
                            </div>

                            {/* Add Log entry */}
                            <div className="flex gap-1.5 pt-2 border-t border-slate-200/50">
                              <input
                                type="text"
                                placeholder="Log comment..."
                                value={newLogText}
                                onChange={(e) => setNewLogText(e.target.value)}
                                className="flex-1 text-[10px] border border-slate-200 bg-white rounded p-1 outline-none text-slate-700 focus:border-luxury-600"
                              />
                              <button
                                onClick={() => handleAddLogSubmit(client.id)}
                                className="bg-luxury-600 text-white px-2 py-1 rounded font-bold hover:bg-luxury-700 text-[10px]"
                              >
                                Log
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Lead Popup Modal */}
      {showAddLeadModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white border border-slate-200 rounded-2xl max-w-md w-full p-6 shadow-2xl relative space-y-5 animate-scale-up">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-luxury-600" />
                <h3 className="text-lg font-bold font-display text-slate-900">Prospect Intake Form</h3>
              </div>
              <button
                onClick={() => setShowAddLeadModal(false)}
                className="text-slate-400 hover:text-slate-700 text-xl font-bold cursor-pointer"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleCreateLeadSubmit} className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Client Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Karan Johar"
                  value={leadName}
                  onChange={(e) => setLeadName(e.target.value)}
                  className="w-full text-xs border border-slate-200 rounded-lg p-2.5 focus:ring-1 focus:ring-luxury-600 outline-none text-slate-800 bg-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Budget Allocation</label>
                  <div className="relative">
                    <span className="absolute left-2.5 top-2.5 text-xs text-slate-400">$</span>
                    <input
                      type="number"
                      required
                      min={1000}
                      value={budget}
                      onChange={(e) => setBudget(Number(e.target.value))}
                      className="w-full text-xs border border-slate-200 rounded-lg pl-6 pr-2.5 py-2.5 focus:ring-1 focus:ring-luxury-600 outline-none text-slate-800 bg-white font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Style Affinity</label>
                  <select
                    value={stylePreference}
                    onChange={(e) => setStylePreference(e.target.value)}
                    className="w-full text-xs border border-slate-200 rounded-lg p-2.5 focus:ring-1 focus:ring-luxury-600 outline-none text-slate-800 bg-white"
                  >
                    <option value="Scandinavian Minimalist">Scandinavian Minimalist</option>
                    <option value="Neo-Classical Luxury">Neo-Classical Luxury</option>
                    <option value="Modern Contemporary">Modern Contemporary</option>
                    <option value="Industrial Chic & Raw Wood">Industrial Chic & Raw Wood</option>
                    <option value="Biophilic Organic">Biophilic Organic</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Direct Phone</label>
                <input
                  type="text"
                  required
                  placeholder="+91 XXXXX XXXXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full text-xs border border-slate-200 rounded-lg p-2.5 focus:ring-1 focus:ring-luxury-600 outline-none text-slate-800 bg-white"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="name@domain.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full text-xs border border-slate-200 rounded-lg p-2.5 focus:ring-1 focus:ring-luxury-600 outline-none text-slate-800 bg-white"
                />
              </div>

              <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 flex gap-2 text-[10px] text-slate-500">
                <Info className="w-4 h-4 text-luxury-600 shrink-0" />
                <p>New entries launch in the "Leads" category. Auto-schedules a discovery brief notification in internal workflow pipelines.</p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowAddLeadModal(false)}
                  className="px-4 py-2 border border-slate-200 rounded-lg text-slate-500 hover:text-slate-700 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-semibold"
                >
                  Commit Lead
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
