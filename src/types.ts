export interface DashboardStats {
  activeProjectsCount: number;
  pendingPayments: number;
  todayAttendanceCheckedIn: number;
  todayAttendanceTotal: number;
  totalLeadsCount: number;
}

export interface SiteUpdateLog {
  id: string;
  supervisorName: string;
  supervisorAvatar: string;
  projectName: string;
  timestamp: string;
  updateText: string;
  imageUrl: string;
  category: "Civil" | "Carpentry" | "Electrical" | "Finishing";
}

export interface AttendanceRecord {
  id: string;
  employeeName: string;
  employeeAvatar: string;
  role: string;
  siteLocation: string;
  clockInTime: string;
  status: "Geofenced-Verified" | "Present" | "Absent";
}

export interface PayrollRecord {
  id: string;
  employeeName: string;
  role: string;
  monthlyBasePay: number;
  bonuses: number;
  payoutStatus: "Pending" | "Processing" | "Paid";
  lastPayoutDate?: string;
}

export interface DesignFile {
  id: string;
  name: string;
  type: "ppt" | "tiff" | "pdf" | "jpg" | "png" | "dwg";
  size: string;
  updatedAt: string;
}

export interface ClientFolder {
  id: string;
  clientName: string;
  projectName: string;
  filesCount: number;
  files: DesignFile[];
}

export interface CRMClient {
  id: string;
  clientName: string;
  stylePreference: string;
  budget: number;
  stage: "Leads" | "Consultation" | "Proposal" | "Contract Signed";
  phone: string;
  email: string;
  logs: string[];
}

export interface QuotationItem {
  id: string;
  category: string;
  description: string;
  unit: string;
  quantity: number;
  materialRate: number; // per unit
  laborRate: number; // per unit
}

export interface ProjectTask {
  id: string;
  title: string;
  completed: boolean;
  impactProgress: number; // Percentage impact (e.g. +5% or +15%)
}

export interface ProjectTimeline {
  id: string;
  name: string;
  clientName: string;
  baseProgress: number; // Progress without tasks completed
  tasks: ProjectTask[];
}

export interface CarpenterPayment {
  id: string;
  carpenterName: string;
  assignedProject: string;
  currentMilestone: string;
  totalContractValue: number;
  amountPaid: number;
  amountPending: number;
  status: "Pending Approval" | "Paid" | "Partially Paid";
}
