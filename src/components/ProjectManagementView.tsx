import React from "react";
import { 
  CheckSquare, 
  Calendar, 
  Clock, 
  HardHat, 
  TrendingUp, 
  Play, 
  Check, 
  Layers,
  Sparkles,
  ChevronRight,
  Info
} from "lucide-react";
import { ProjectTimeline, ProjectTask } from "../types";

interface ProjectManagementViewProps {
  timeline: ProjectTimeline;
  onToggleTask: (taskId: string) => void;
}

export default function ProjectManagementView({ timeline, onToggleTask }: ProjectManagementViewProps) {
  
  // Calculate current dynamic progress
  const completedTasksImpact = timeline.tasks
    .filter(t => t.completed)
    .reduce((sum, t) => sum + t.impactProgress, 0);
  
  const currentProgress = Math.min(100, timeline.baseProgress + completedTasksImpact);

  // Gantt chart step-by-step dates
  const milestonesDates = [
    { start: "June 01", end: "June 12", assignee: "Civil Crew A" },
    { start: "June 13", end: "June 18", assignee: "Electrical Team" },
    { start: "June 19", end: "June 28", assignee: "Carpenter Team 1" },
    { start: "June 29", end: "July 05", assignee: "Marble Polishers" },
    { start: "July 06", end: "July 15", assignee: "Cabinet Installers" }
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <span className="text-xs font-semibold tracking-wider text-luxury-600 uppercase">Operational Excellence</span>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 font-display mt-1">Project Gantt & Progress Portal</h1>
          <p className="text-slate-500 text-sm mt-1">Audit field supervisors, schedule active trades, and verify completion benchmarks in real-time.</p>
        </div>
        <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 px-3 py-2 rounded-xl text-xs font-mono">
          <HardHat className="w-4 h-4 text-luxury-600" />
          <span>Active Site: {timeline.name}</span>
        </div>
      </div>

      {/* Master Completion Progress Bar */}
      <div className="bg-gradient-to-br from-slate-900 via-luxury-950 to-slate-900 text-white rounded-2xl p-6.5 shadow-xl relative overflow-hidden">
        {/* Sparkle overlay decoration */}
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Sparkles className="w-24 h-24 text-white" />
        </div>

        <div className="space-y-4 relative">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="text-xs font-bold text-luxury-400 uppercase tracking-wide">Overall Project Progress</span>
              <h2 className="text-xl font-bold font-display text-white mt-1">Mehta DLF Penthouse Interior Build</h2>
            </div>
            
            <div className="text-right">
              <span className="text-2xl font-black font-mono text-luxury-200">{currentProgress}%</span>
              <p className="text-[10px] text-slate-400">Calculated dynamic completion</p>
            </div>
          </div>

          {/* Large Interactive Bar */}
          <div className="space-y-2">
            <div className="w-full bg-slate-800 h-4 rounded-full overflow-hidden border border-slate-700/60 shadow-inner">
              <div 
                className="bg-gradient-to-r from-luxury-500 to-emerald-400 h-full rounded-full transition-all duration-700 ease-out shadow-lg"
                style={{ width: `${currentProgress}%` }}
              />
            </div>
            <div className="flex justify-between text-[10px] text-slate-400 font-mono">
              <span>0% Start</span>
              <span>40% Handover Base</span>
              <span>Current Stage: {currentProgress < 50 ? "Civil & Conduit Layout" : currentProgress < 75 ? "Carpentry Carcass Assembly" : "Laminating & Finishing"}</span>
              <span>100% Client Handover</span>
            </div>
          </div>
        </div>
      </div>

      {/* Grid: Site Supervisor Daily Portal left, Gantt on right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Section 1: Site Supervisor Daily Checklist Portal (Left 5 Columns) */}
        <div className="lg:col-span-5 bg-white border border-slate-100 rounded-2xl p-6 shadow-sm space-y-5">
          <div>
            <h3 className="text-base font-bold font-display text-slate-900 flex items-center gap-1.5">
              <CheckSquare className="w-5 h-5 text-luxury-600" />
              <span>Site Supervisor Daily Portal</span>
            </h3>
            <p className="text-xs text-slate-400 mt-1">Toggle active site achievements to instantly recalculate overall progress above.</p>
          </div>

          <div className="space-y-3">
            {timeline.tasks.map((task, index) => (
              <div 
                key={task.id} 
                onClick={() => onToggleTask(task.id)}
                className={`border rounded-xl p-4 cursor-pointer transition-all duration-300 flex items-center justify-between ${
                  task.completed 
                    ? "border-emerald-100 bg-emerald-50/10 shadow-sm" 
                    : "border-slate-100 bg-slate-50/30 hover:border-slate-300 hover:bg-slate-50/50"
                }`}
              >
                <div className="flex items-center gap-3.5 flex-1 pr-2">
                  <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all ${
                    task.completed 
                      ? "bg-emerald-600 border-emerald-600 text-white" 
                      : "border-slate-300 bg-white"
                  }`}>
                    {task.completed && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                  </div>
                  <div>
                    <h4 className={`text-xs font-bold ${task.completed ? "text-slate-800 line-through decoration-slate-400" : "text-slate-700"}`}>
                      {task.title}
                    </h4>
                    <p className="text-[10px] text-slate-400 mt-0.5 font-mono">
                      Supervisor Sign-off: {task.completed ? "Verified" : "Pending completion"}
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    task.completed 
                      ? "bg-emerald-100 text-emerald-800" 
                      : "bg-slate-100 text-slate-600"
                  }`}>
                    +{task.impactProgress}%
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl flex gap-2.5 text-xs text-slate-500">
            <Info className="w-4.5 h-4.5 text-luxury-600 shrink-0 mt-0.5" />
            <p className="leading-relaxed">Toggling supervisor checklists automatically triggers internal audit events and signals carpentry/vendor finance teams to prepare milestone disbursements.</p>
          </div>
        </div>

        {/* Section 2: Master Project Timeline Gantt-style (Right 7 Columns) */}
        <div className="lg:col-span-7 bg-white border border-slate-100 rounded-2xl p-6 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h3 className="text-base font-bold font-display text-slate-900">Gantt Milestone Overview</h3>
              <p className="text-xs text-slate-400">Sequential Gantt stages. Shaded bars indicate trade timelines.</p>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 bg-slate-100 px-3 py-1.5 rounded-lg">
              <Calendar className="w-4 h-4 text-slate-400" />
              <span>Full Duration: 45 Days</span>
            </div>
          </div>

          {/* Timeline Bar Chart list */}
          <div className="space-y-5">
            {timeline.tasks.map((task, index) => {
              const info = milestonesDates[index] || { start: "TBD", end: "TBD", assignee: "Trades" };
              return (
                <div key={task.id} className="space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center text-[10px] font-mono font-bold">
                        0{index + 1}
                      </span>
                      <h4 className="font-bold text-slate-800 text-xs">{task.title}</h4>
                    </div>
                    <div className="text-[10px] text-slate-400 font-mono">
                      <span>{info.start} - {info.end}</span>
                      <span className="mx-2">|</span>
                      <span className="text-slate-500 font-medium">{info.assignee}</span>
                    </div>
                  </div>

                  {/* Shaded block with nice progress inside */}
                  <div className="w-full bg-slate-50 h-5.5 rounded-lg border border-slate-100 relative overflow-hidden">
                    <div 
                      className={`h-full rounded-lg absolute transition-all duration-500 ${
                        task.completed 
                          ? "bg-gradient-to-r from-emerald-100 to-emerald-200 border-r-2 border-emerald-500/50 w-full" 
                          : "bg-slate-200/50 w-2/3"
                      }`}
                    />
                    <div className="absolute inset-0 flex items-center justify-between px-3.5 text-[10px] font-bold uppercase tracking-wider text-slate-600">
                      <span>{task.completed ? "COMPLETED & ARCHIVED" : "ACTIVE SCHEDULING"}</span>
                      <span>{task.completed ? "100%" : "PROGRESSIVE BUILD"}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 gap-4 border-t border-slate-100 pt-5 text-xs">
            <div className="bg-slate-50/50 rounded-xl p-3 border border-slate-100">
              <span className="text-slate-400 text-[10px] uppercase font-bold">Timeline Status</span>
              <p className="font-bold text-slate-800 mt-0.5">On Schedule</p>
            </div>
            <div className="bg-slate-50/50 rounded-xl p-3 border border-slate-100">
              <span className="text-slate-400 text-[10px] uppercase font-bold">Site Audit Rating</span>
              <p className="font-bold text-emerald-600 mt-0.5">9.2 / 10 Excellent</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
