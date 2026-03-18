// ============================================================
// Surgery Module — Full Type Definitions
// Module 15: Phong mo & Phau thuat (Operating Room & Surgery)
// ============================================================

// ----------------------------------------------------------
// Enums / Union Types
// ----------------------------------------------------------

export type SurgeryStatus =
  | 'scheduled'    // Da len lich
  | 'pre_op'       // Tien phau
  | 'in_progress'  // Dang mo
  | 'recovery'     // Hoi tinh
  | 'completed'    // Hoan thanh
  | 'cancelled';   // Da huy

export type SurgeryPriority =
  | 'elective'     // Chuong trinh (phien)
  | 'urgent'       // Khan
  | 'emergency';   // Cap cuu

export type ORStatus =
  | 'available'    // Trong
  | 'in_use'       // Dang su dung
  | 'cleaning'     // Dang don dep
  | 'maintenance'; // Bao tri

export type TeamRole =
  | 'surgeon'             // Phau thuat vien chinh
  | 'assistant'           // Phau thuat vien phu
  | 'anesthesiologist'    // Bac si gay me
  | 'scrub_nurse'         // Dieu duong dung cu
  | 'circulating_nurse';  // Dieu duong vong ngoai

export type ChecklistPhase =
  | 'sign_in'    // Truoc gay me
  | 'time_out'   // Truoc rach da
  | 'sign_out';  // Truoc roi phong mo

export type AnesthesiaType =
  | 'general'    // Gay me toan than
  | 'regional'   // Gay me vung
  | 'local'      // Gay te tai cho
  | 'sedation';  // An than

export type CountStatus =
  | 'matched'    // So dem khop
  | 'mismatch'   // So dem khong khop
  | 'pending';   // Chua kiem dem

export type Laterality =
  | 'left'
  | 'right'
  | 'bilateral'
  | 'na';

// ----------------------------------------------------------
// Core Interfaces
// ----------------------------------------------------------

export interface TeamMember {
  id: string;
  name: string;
  role: TeamRole;
  specialty: string;
}

export interface SurgicalTeam {
  id: string;
  surgeryCaseId: string;
  members: TeamMember[];
}

export interface OperatingRoom {
  id: string;
  name: string;
  status: ORStatus;
  type: string;
  currentCaseId: string | null;
  nextCaseId: string | null;
  equipment: string[];
  utilizationPercent: number;
}

export interface SurgeryCase {
  id: string;
  caseNumber: string;
  patientId: string;
  patientName: string;
  patientMrn: string;
  patientAge: number;
  patientGender: 'male' | 'female';
  allergies: string[];

  // Diagnosis & Procedure
  preOpDiagnosis: string;
  preOpDiagnosisIcd: string;
  procedureName: string;
  procedureCode: string;
  laterality: Laterality;

  // Schedule
  operatingRoomId: string;
  operatingRoomName: string;
  scheduledDate: string;
  scheduledStartTime: string;
  scheduledEndTime: string;
  estimatedDurationMinutes: number;

  // Status
  status: SurgeryStatus;
  priority: SurgeryPriority;

  // Team
  team: TeamMember[];

  // Anesthesia
  anesthesiaType: AnesthesiaType;

  // Timestamps
  patientInTime: string | null;
  anesthesiaStartTime: string | null;
  incisionTime: string | null;
  procedureEndTime: string | null;
  anesthesiaEndTime: string | null;
  patientOutTime: string | null;

  // Notes
  specialNotes: string;
  createdAt: string;
  updatedAt: string;
}

// ----------------------------------------------------------
// WHO Surgical Safety Checklist
// ----------------------------------------------------------

export interface ChecklistItem {
  id: string;
  order: number;
  content: string;
  responsibleRole: string;
  isCompleted: boolean;
  completedAt: string | null;
  completedBy: string | null;
  isNA: boolean;
  naReason: string | null;
}

export interface WHOChecklist {
  id: string;
  surgeryCaseId: string;
  signIn: {
    items: ChecklistItem[];
    completedAt: string | null;
    completedBy: string | null;
  };
  timeOut: {
    items: ChecklistItem[];
    completedAt: string | null;
    completedBy: string | null;
  };
  signOut: {
    items: ChecklistItem[];
    completedAt: string | null;
    completedBy: string | null;
  };
}

// ----------------------------------------------------------
// Anesthesia Record
// ----------------------------------------------------------

export interface AnesthesiaVitalEntry {
  time: string;
  heartRate: number;
  systolic: number;
  diastolic: number;
  spo2: number;
  etco2: number | null;
  temperature: number;
}

export interface AnesthesiaDrugEntry {
  time: string;
  drugName: string;
  dose: string;
  route: string;
}

export interface AnesthesiaRecord {
  id: string;
  surgeryCaseId: string;
  anesthesiaType: AnesthesiaType;
  asaClassification: string;
  mallampatiScore: number;
  preOpNotes: string;
  vitals: AnesthesiaVitalEntry[];
  drugs: AnesthesiaDrugEntry[];
  intubationTime: string | null;
  extubationTime: string | null;
  complications: string;
}

// ----------------------------------------------------------
// Instrument Count
// ----------------------------------------------------------

export interface InstrumentItem {
  id: string;
  name: string;
  category: string;
  countBefore: number;
  countAfter: number | null;
}

export interface InstrumentCount {
  id: string;
  surgeryCaseId: string;
  items: InstrumentItem[];
  countBeforeTime: string;
  countBeforeBy: string;
  countAfterTime: string | null;
  countAfterBy: string | null;
  overallStatus: CountStatus;
}
