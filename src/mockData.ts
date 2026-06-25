import { 
  DashboardStats, 
  SiteUpdateLog, 
  AttendanceRecord, 
  PayrollRecord, 
  ClientFolder, 
  CRMClient, 
  QuotationItem, 
  ProjectTimeline, 
  CarpenterPayment 
} from "./types";

export const initialDashboardStats: DashboardStats = {
  activeProjectsCount: 14,
  pendingPayments: 18500,
  todayAttendanceCheckedIn: 22,
  todayAttendanceTotal: 25,
  totalLeadsCount: 48,
};

export const initialSiteUpdates: SiteUpdateLog[] = [
  {
    id: "update-1",
    supervisorName: "Vikram Rathore",
    supervisorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80",
    projectName: "Penthouse at DLF Magnolias",
    timestamp: "10:30 AM",
    updateText: "Civil demolition completed in Master Bedroom bathroom. Ready for water-proofing. False ceiling layout marked on site.",
    imageUrl: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=400&q=80",
    category: "Civil"
  },
  {
    id: "update-2",
    supervisorName: "Anil Sharma",
    supervisorAvatar: "https://images.unsplash.com/photo-1628157582853-a796fa650a6a?auto=format&fit=crop&w=120&h=120&q=80",
    projectName: "The Oberoi Duplex Villa",
    timestamp: "Yesterday",
    updateText: "High-gloss acrylic laminate pasting started on walk-in wardrobe carcasses. Italian marble polishing commenced in drawing area.",
    imageUrl: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=400&q=80",
    category: "Carpentry"
  },
  {
    id: "update-3",
    supervisorName: "Siddharth Sen",
    supervisorAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&h=120&q=80",
    projectName: "Sky-Villa Residences",
    timestamp: "Yesterday",
    updateText: "Concealed electrical conduit pipes laid out in kitchen and dining ceiling. Verified magnetic tracks placement for automation.",
    imageUrl: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=400&q=80",
    category: "Electrical"
  }
];

export const initialAttendance: AttendanceRecord[] = [
  {
    id: "emp-1",
    employeeName: "Rajesh Kumar",
    employeeAvatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=120&h=120&q=80",
    role: "Lead Carpenter",
    siteLocation: "DLF Magnolias Penthouse",
    clockInTime: "08:45 AM",
    status: "Geofenced-Verified"
  },
  {
    id: "emp-2",
    employeeName: "Sandeep Yadav",
    employeeAvatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&h=120&q=80",
    role: "Assistant Carpenter",
    siteLocation: "DLF Magnolias Penthouse",
    clockInTime: "08:52 AM",
    status: "Geofenced-Verified"
  },
  {
    id: "emp-3",
    employeeName: "Manoj Mishra",
    employeeAvatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=120&h=120&q=80",
    role: "Master Polisher",
    siteLocation: "The Oberoi Duplex Villa",
    clockInTime: "09:05 AM",
    status: "Present"
  },
  {
    id: "emp-4",
    employeeName: "Amit Pal",
    employeeAvatar: "https://images.unsplash.com/photo-1527983359383-4758693f760c?auto=format&fit=crop&w=120&h=120&q=80",
    role: "Site Supervisor",
    siteLocation: "Sky-Villa Residences",
    clockInTime: "08:30 AM",
    status: "Geofenced-Verified"
  },
  {
    id: "emp-5",
    employeeName: "Gurpreet Singh",
    employeeAvatar: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&w=120&h=120&q=80",
    role: "Senior Electrical Tech",
    siteLocation: "Sky-Villa Residences",
    clockInTime: "09:15 AM",
    status: "Present"
  },
  {
    id: "emp-6",
    employeeName: "Sunil Dutt",
    employeeAvatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&h=120&q=80",
    role: "Gypsum False Ceiling Tech",
    siteLocation: "Golf Link Apartment",
    clockInTime: "--:--",
    status: "Absent"
  }
];

export const initialPayroll: PayrollRecord[] = [
  {
    id: "payroll-1",
    employeeName: "Rajesh Kumar",
    role: "Lead Carpenter",
    monthlyBasePay: 45000,
    bonuses: 3500,
    payoutStatus: "Pending"
  },
  {
    id: "payroll-2",
    employeeName: "Sandeep Yadav",
    role: "Assistant Carpenter",
    monthlyBasePay: 28000,
    bonuses: 1200,
    payoutStatus: "Pending"
  },
  {
    id: "payroll-3",
    employeeName: "Manoj Mishra",
    role: "Master Polisher",
    monthlyBasePay: 35000,
    bonuses: 2000,
    payoutStatus: "Paid",
    lastPayoutDate: "2026-06-25"
  },
  {
    id: "payroll-4",
    employeeName: "Amit Pal",
    role: "Site Supervisor",
    monthlyBasePay: 55000,
    bonuses: 5000,
    payoutStatus: "Pending"
  },
  {
    id: "payroll-5",
    employeeName: "Gurpreet Singh",
    role: "Senior Electrical Tech",
    monthlyBasePay: 40000,
    bonuses: 2500,
    payoutStatus: "Paid",
    lastPayoutDate: "2026-06-25"
  }
];

export const initialFolders: ClientFolder[] = [
  {
    id: "folder-1",
    clientName: "Mehta Residence",
    projectName: "DLF Magnolias Penthouse",
    filesCount: 4,
    files: [
      { id: "f1-1", name: "Mehta Penthouse - Mood Board v2.ppt", type: "ppt", size: "14.2 MB", updatedAt: "June 24, 2026" },
      { id: "f1-2", name: "3D Living Room Render - Twilight.tiff", type: "tiff", size: "48.5 MB", updatedAt: "June 23, 2026" },
      { id: "f1-3", name: "Kitchen Electrical Concealed Plan.dwg", type: "pdf", size: "3.4 MB", updatedAt: "June 18, 2026" },
      { id: "f1-4", name: "False Ceiling Section Layout.pdf", type: "pdf", size: "1.8 MB", updatedAt: "June 15, 2026" }
    ]
  },
  {
    id: "folder-2",
    clientName: "Kapoor Villa",
    projectName: "The Oberoi Duplex Villa",
    filesCount: 3,
    files: [
      { id: "f2-1", name: "Kapoor Duplex - Concept Pitch.ppt", type: "ppt", size: "22.1 MB", updatedAt: "June 20, 2026" },
      { id: "f2-2", name: "Walk-in Closet Elevation Detail.pdf", type: "pdf", size: "4.1 MB", updatedAt: "June 19, 2026" },
      { id: "f2-3", name: "Lobby Italian Marble Flooring Pattern.tiff", type: "tiff", size: "31.2 MB", updatedAt: "June 17, 2026" }
    ]
  },
  {
    id: "folder-3",
    clientName: "Singhania Estate",
    projectName: "Sky-Villa Residences",
    filesCount: 2,
    files: [
      { id: "f3-1", name: "Singhania Sky-Villa Presentation v4.ppt", type: "ppt", size: "18.6 MB", updatedAt: "June 25, 2026" },
      { id: "f3-2", name: "Master Washroom Sanitary Layout.pdf", type: "pdf", size: "2.3 MB", updatedAt: "June 22, 2026" }
    ]
  }
];

export const initialCRM: CRMClient[] = [
  {
    id: "crm-1",
    clientName: "Karan Johar",
    stylePreference: "Neo-Classical Luxury",
    budget: 150000,
    stage: "Leads",
    phone: "+91 98765 43210",
    email: "karan@dharma.com",
    logs: [
      "Initial lead received via website inquiry - June 24",
      "Assigned to Senior Designer Ananya - June 25"
    ]
  },
  {
    id: "crm-2",
    clientName: "Deepika Padukone",
    stylePreference: "Scandinavian Minimalist",
    budget: 85000,
    stage: "Consultation",
    phone: "+91 99999 88888",
    email: "deepika@padukone.co",
    logs: [
      "First zoom discovery call conducted - June 15",
      "Client shared pinterest board link for study room - June 18",
      "Site measurement scheduled for June 28 - June 22"
    ]
  },
  {
    id: "crm-3",
    clientName: "Rohan & Rhea Sen",
    stylePreference: "Modern Contemporary",
    budget: 75000,
    stage: "Proposal",
    phone: "+91 98111 22233",
    email: "rohan@senpartners.in",
    logs: [
      "Concept presentation given in office - June 10",
      "Detailed quote draft sent for approval - June 15",
      "Client requested cost optimization on wardrobe laminates - June 22"
    ]
  },
  {
    id: "crm-4",
    clientName: "Aditya Roy Kapur",
    stylePreference: "Industrial Chic & Raw Wood",
    budget: 110000,
    stage: "Contract Signed",
    phone: "+91 97777 66655",
    email: "aditya@arkstudios.com",
    logs: [
      "Proposal finalized and contract document shared - June 08",
      "Advance payment of 30% received - June 12",
      "Project handed over to Civil and Carpenter teams - June 14"
    ]
  }
];

export const initialQuotation: QuotationItem[] = [
  {
    id: "q-1",
    category: "False Ceiling",
    description: "Premium Saint-Gobain Gypsum Board ceiling with GI framework, double coat putty, acrylic paint and provisions for COB spotlights.",
    unit: "Sq.Ft",
    quantity: 450,
    materialRate: 125, // cost per Sq.Ft
    laborRate: 45,     // labor cost per Sq.Ft
  },
  {
    id: "q-2",
    category: "Wardrobe Laminates",
    description: "Modular carcass in Marine Plywood finished with 1mm Century High-Gloss Acrylic Laminates, Blum soft-close hinges, and premium profile handles.",
    unit: "Sq.Ft",
    quantity: 320,
    materialRate: 350,
    laborRate: 110,
  },
  {
    id: "q-3",
    category: "Electrical Work",
    description: "Concealed Polycab FR wiring in VIP conduits, sleek modular switch plates (Schneider UNICA), magnetic track lighting, and distribution board changes.",
    unit: "R.Ft",
    quantity: 250,
    materialRate: 85,
    laborRate: 40,
  },
];

export const initialProjectTimeline: ProjectTimeline = {
  id: "proj-1",
  name: "Mehta DLF Penthouse",
  clientName: "Mehta Residence",
  baseProgress: 40,
  tasks: [
    { id: "t-1", title: "Civil Work & Demolition", completed: false, impactProgress: 15 },
    { id: "t-2", title: "Electrical Concealing", completed: false, impactProgress: 10 },
    { id: "t-3", title: "Carpentry Framework", completed: false, impactProgress: 15 },
    { id: "t-4", title: "Italian Marble Polishing", completed: false, impactProgress: 10 },
    { id: "t-5", title: "Modular Wardrobes Installation", completed: false, impactProgress: 10 },
  ]
};

export const initialCarpenters: CarpenterPayment[] = [
  {
    id: "carp-1",
    carpenterName: "Rajesh Carpenter & Co",
    assignedProject: "DLF Magnolias Penthouse",
    currentMilestone: "Carpentry Framework Complete",
    totalContractValue: 120000,
    amountPaid: 65000,
    amountPending: 55000,
    status: "Pending Approval"
  },
  {
    id: "carp-2",
    carpenterName: "Verma Wood Crafts",
    assignedProject: "The Oberoi Duplex Villa",
    currentMilestone: "Pasting & Laminates Pasted",
    totalContractValue: 95000,
    amountPaid: 80000,
    amountPending: 15000,
    status: "Pending Approval"
  },
  {
    id: "carp-3",
    carpenterName: "Shrikant Modular Installers",
    assignedProject: "Sky-Villa Residences",
    currentMilestone: "Carcass Assembly Ready",
    totalContractValue: 150000,
    amountPaid: 150000,
    amountPending: 0,
    status: "Paid"
  },
  {
    id: "carp-4",
    carpenterName: "Pradeep & Team",
    assignedProject: "Golf Link Apartment",
    currentMilestone: "Site Prep & Framing",
    totalContractValue: 70000,
    amountPaid: 20000,
    amountPending: 50000,
    status: "Partially Paid"
  }
];
