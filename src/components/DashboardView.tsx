import React, { useState } from "react";
import { 
  Briefcase, 
  DollarSign, 
  Users, 
  TrendingUp, 
  Clock, 
  MapPin, 
  Plus, 
  Check, 
  Sparkles,
  Camera
} from "lucide-react";
import { DashboardStats, SiteUpdateLog } from "../types";

interface DashboardViewProps {
  stats: DashboardStats;
  siteUpdates: SiteUpdateLog[];
  onAddUpdate: (newUpdate: Omit<SiteUpdateLog, "id" | "timestamp" | "supervisorAvatar">) => void;
}

export default function DashboardView({ stats, siteUpdates, onAddUpdate }: DashboardViewProps) {
  const [filterCategory, setFilterCategory] = useState<string>("All");
  const [showAddForm, setShowAddForm] = useState(false);
  const [projectName, setProjectName] = useState("");
  const [supervisorName, setSupervisorName] = useState("");
  const [updateText, setUpdateText] = useState("");
  const [category, setCategory] = useState<"Civil" | "Carpentry" | "Electrical" | "Finishing">("Civil");
  const [imageUrl, setImageUrl] = useState("https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=400&q=80");

  const categories = ["All", "Civil", "Carpentry", "Electrical", "Finishing"];

  const filteredUpdates = filterCategory === "All"
    ? siteUpdates
    : siteUpdates.filter(u => u.category === filterCategory);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectName || !supervisorName || !updateText) return;
    onAddUpdate({
      projectName,
      supervisorName,
      updateText,
      category,
      imageUrl
    });
    // Reset Form
    setProjectName("");
    setSupervisorName("");
    setUpdateText("");
    setShowAddForm(false);
  };

  const selectRandomImage = () => {
    const images = [
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=400&q=80"
    ];
    const rand = images[Math.floor(Math.random() * images.length)];
    setImageUrl(rand);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Upper Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <span className="text-xs font-semibold tracking-wider text-luxury-600 uppercase">Executive Suite</span>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 font-display mt-1">Vir Command Center</h1>
          <p className="text-slate-500 text-sm mt-1">Real-time indicators, site logging, and human resources telemetry for luxury firms.</p>
        </div>
        <div className="flex items-center gap-2 bg-luxury-100/60 text-luxury-800 text-xs font-medium px-3.5 py-2 rounded-full border border-luxury-200/50 self-start md:self-auto">
          <Sparkles className="w-3.5 h-3.5 text-luxury-600 animate-pulse" />
          <span>System Live • High Accuracy Mode Enabled</span>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Card 1: Active Projects */}
        <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 group hover:-translate-y-0.5">
          <div className="flex justify-between items-start">
            <div className="space-y-2">
              <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Active Projects</span>
              <p className="text-3.5xl font-bold text-slate-900 font-display group-hover:text-luxury-700 transition-colors">
                {stats.activeProjectsCount}
              </p>
            </div>
            <div className="bg-emerald-50 text-emerald-600 p-3 rounded-xl group-hover:bg-luxury-600 group-hover:text-white transition-all duration-300">
              <Briefcase className="w-5.5 h-5.5" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-1.5 text-xs text-emerald-600 font-medium">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>+2 added this calendar month</span>
          </div>
        </div>

        {/* Card 2: Pending Carpenter Payments */}
        <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 group hover:-translate-y-0.5">
          <div className="flex justify-between items-start">
            <div className="space-y-2">
              <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Pending Release</span>
              <p className="text-3.5xl font-bold text-slate-900 font-display group-hover:text-luxury-700 transition-colors">
                ${stats.pendingPayments.toLocaleString()}
              </p>
            </div>
            <div className="bg-amber-50 text-amber-600 p-3 rounded-xl group-hover:bg-luxury-600 group-hover:text-white transition-all duration-300">
              <DollarSign className="w-5.5 h-5.5" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-1.5 text-xs text-amber-600 font-medium">
            <Clock className="w-3.5 h-3.5" />
            <span>Awaiting site stage milestone validation</span>
          </div>
        </div>

        {/* Card 3: Site Attendance */}
        <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 group hover:-translate-y-0.5">
          <div className="flex justify-between items-start">
            <div className="space-y-2">
              <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Site Attendance</span>
              <div className="flex items-baseline gap-1.5">
                <p className="text-3.5xl font-bold text-slate-900 font-display">
                  {stats.todayAttendanceCheckedIn}
                </p>
                <span className="text-sm font-medium text-slate-400">/ {stats.todayAttendanceTotal}</span>
              </div>
            </div>
            <div className="bg-teal-50 text-teal-600 p-3 rounded-xl group-hover:bg-luxury-600 group-hover:text-white transition-all duration-300">
              <Users className="w-5.5 h-5.5" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-1.5 text-xs text-teal-600 font-medium">
            <MapPin className="w-3.5 h-3.5" />
            <span>88% Checked-In via Geofenced GPS</span>
          </div>
        </div>

        {/* Card 4: Total CRM Leads */}
        <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 group hover:-translate-y-0.5">
          <div className="flex justify-between items-start">
            <div className="space-y-2">
              <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Total CRM Leads</span>
              <p className="text-3.5xl font-bold text-slate-900 font-display group-hover:text-luxury-700 transition-colors">
                {stats.totalLeadsCount}
              </p>
            </div>
            <div className="bg-indigo-50 text-indigo-600 p-3 rounded-xl group-hover:bg-luxury-600 group-hover:text-white transition-all duration-300">
              <TrendingUp className="w-5.5 h-5.5" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-1.5 text-xs text-indigo-600 font-medium">
            <Sparkles className="w-3.5 h-3.5" />
            <span>12 high-intent consultations booked</span>
          </div>
        </div>
      </div>

      {/* Main Grid: Feed + Quick Tools */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left column: Feed (2/3 width) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <div className="w-1.5 h-6 bg-luxury-600 rounded-full"></div>
              <h2 className="text-xl font-bold text-slate-900 font-display">Recent Daily Site Updates</h2>
            </div>
            
            {/* Filter buttons */}
            <div className="flex flex-wrap gap-1 bg-slate-100 p-1 rounded-xl text-xs">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setFilterCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg font-medium transition-all duration-200 ${
                    filterCategory === cat
                      ? "bg-white text-luxury-700 shadow-sm"
                      : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Site Logs Container */}
          <div className="space-y-6">
            {filteredUpdates.length === 0 ? (
              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-12 text-center text-slate-400">
                <Camera className="w-10 h-10 mx-auto stroke-1 mb-2 text-slate-300" />
                No updates filed under "{filterCategory}" category.
              </div>
            ) : (
              filteredUpdates.map((update, index) => (
                <div 
                  key={update.id} 
                  className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col md:flex-row gap-5"
                >
                  {/* Supervisor Profile & Detail */}
                  <div className="flex-1 space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <img 
                          src={update.supervisorAvatar} 
                          alt={update.supervisorName} 
                          className="w-10 h-10 rounded-full object-cover border-2 border-luxury-100"
                        />
                        <div>
                          <h4 className="text-sm font-semibold text-slate-900">{update.supervisorName}</h4>
                          <p className="text-xs text-slate-400">Site Supervisor</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-xs font-mono text-slate-400 bg-slate-100 px-2 py-0.5 rounded-md">
                          {update.timestamp}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-luxury-700 bg-luxury-100 px-2.5 py-0.5 rounded-full uppercase">
                          {update.category}
                        </span>
                        <h3 className="text-sm font-bold text-slate-800">{update.projectName}</h3>
                      </div>
                      <p className="text-sm text-slate-600 leading-relaxed font-sans">{update.updateText}</p>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-emerald-600 bg-emerald-50/50 p-2 rounded-lg border border-emerald-100/50 w-fit">
                      <Check className="w-3.5 h-3.5" />
                      <span>Geofence matched: GPS Location lock acquired</span>
                    </div>
                  </div>

                  {/* Site Image Attachment */}
                  {update.imageUrl && (
                    <div className="w-full md:w-44 h-32 rounded-xl overflow-hidden shadow-inner border border-slate-100 relative group self-center md:self-auto">
                      <img 
                        src={update.imageUrl} 
                        alt="Site visual" 
                        className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                      <span className="absolute bottom-2 right-2 text-[10px] font-mono text-white bg-black/60 px-1.5 py-0.5 rounded">
                        Camera Lock
                      </span>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right column: Action Board & Quick Log Form */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-slate-900 to-luxury-950 text-white rounded-2xl p-6 shadow-xl relative overflow-hidden">
            <div className="absolute right-0 bottom-0 opacity-10 translate-x-12 translate-y-12">
              <Sparkles className="w-48 h-48" />
            </div>
            
            <h3 className="text-lg font-bold font-display tracking-tight text-luxury-200">Supervisor Portal</h3>
            <p className="text-xs text-slate-300 mt-1 leading-relaxed">
              Use this quick entry point to instantly publish geolocated progress logs directly from tablet/mobile terminals on site.
            </p>

            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="mt-5 w-full bg-luxury-600 hover:bg-luxury-500 text-white text-xs font-semibold py-2.5 px-4 rounded-xl shadow transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              {showAddForm ? (
                <span>Close Portal Form</span>
              ) : (
                <>
                  <Plus className="w-4 h-4" />
                  <span>Submit Live Site Log</span>
                </>
              )}
            </button>
          </div>

          {/* Quick Log Form */}
          {showAddForm && (
            <form onSubmit={handleSubmit} className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-4 animate-slide-down">
              <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">New Progress Log</h4>
              
              <div>
                <label className="block text-[11px] font-semibold text-slate-500 uppercase mb-1">Supervisor Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Vikram Rathore"
                  value={supervisorName}
                  onChange={(e) => setSupervisorName(e.target.value)}
                  className="w-full text-xs border border-slate-200 bg-white rounded-lg p-2 focus:ring-1 focus:ring-luxury-600 outline-none text-slate-800"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-500 uppercase mb-1">Project Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Kapoor Villa"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  className="w-full text-xs border border-slate-200 bg-white rounded-lg p-2 focus:ring-1 focus:ring-luxury-600 outline-none text-slate-800"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 uppercase mb-1">Trade Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full text-xs border border-slate-200 bg-white rounded-lg p-2 focus:ring-1 focus:ring-luxury-600 outline-none text-slate-800"
                  >
                    <option value="Civil">Civil</option>
                    <option value="Carpentry">Carpentry</option>
                    <option value="Electrical">Electrical</option>
                    <option value="Finishing">Finishing</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 uppercase mb-1">Site Photo Asset</label>
                  <button
                    type="button"
                    onClick={selectRandomImage}
                    className="w-full text-left text-xs border border-slate-200 bg-white rounded-lg p-2 hover:bg-slate-100 flex items-center justify-between text-slate-600"
                  >
                    <span>Photo Assigned</span>
                    <Camera className="w-3.5 h-3.5 text-luxury-600" />
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-500 uppercase mb-1">Observation Log Details</label>
                <textarea
                  required
                  rows={3}
                  placeholder="Describe material levels, labour present, and achievements of the day..."
                  value={updateText}
                  onChange={(e) => setUpdateText(e.target.value)}
                  className="w-full text-xs border border-slate-200 bg-white rounded-lg p-2 focus:ring-1 focus:ring-luxury-600 outline-none text-slate-800 resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold py-2 px-4 rounded-lg shadow-sm transition-all text-center"
              >
                Publish Live Broadcast
              </button>
            </form>
          )}

          {/* Guidelines info */}
          <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100 text-xs text-slate-500 space-y-2 leading-relaxed">
            <h4 className="font-bold text-slate-700 uppercase tracking-wide">Dynamic GPS Broadcasts</h4>
            <p>Every daily site entry logs the satellite timestamp, active geofence boundaries, and stores camera captures onto AWS cloud assets synchronously.</p>
            <p className="font-medium text-luxury-700">All data propagates to the financial and vendor modules instantly.</p>
          </div>
        </div>

      </div>
    </div>
  );
}
