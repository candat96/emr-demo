// ============================================================
// Nursing & Ward Management — Type Definitions
// Module 14: Dieu duong & Quan ly Buong benh
// ============================================================

// ----------------------------------------------------------
// Enums / Union Types
// ----------------------------------------------------------

export type BedStatus =
  | 'available'     // Trong
  | 'occupied'      // Co benh nhan
  | 'reserved'      // Dat truoc
  | 'cleaning'      // Dang ve sinh
  | 'maintenance';  // Bao tri

export type WardType =
  | 'general'       // Noi khoa
  | 'surgical'      // Ngoai khoa
  | 'icu'           // Hoi suc cap cuu
  | 'pediatric'     // Nhi khoa
  | 'maternity'     // San khoa
  | 'emergency';    // Cap cuu

export type TaskPriority =
  | 'urgent'   // Khan
  | 'high'     // Cao
  | 'normal'   // Thuong
  | 'low';     // Thap

export type TaskStatus =
  | 'pending'      // Cho thuc hien
  | 'in_progress'  // Dang thuc hien
  | 'completed'    // Hoan thanh
  | 'overdue'      // Qua han
  | 'cancelled';   // Da huy

export type MARStatus =
  | 'scheduled'  // Chua cho
  | 'given'      // Da cho
  | 'missed'     // Bo lo
  | 'refused'    // BN tu choi
  | 'held'       // Tam giu
  | 'late';      // Tre

export type ShiftType =
  | 'morning'    // Ca sang 7:00-15:00
  | 'afternoon'  // Ca chieu 15:00-23:00
  | 'night';     // Ca dem 23:00-7:00

export type FallRiskLevel =
  | 'low'       // Thap (0-24)
  | 'moderate'  // Trung binh (25-50)
  | 'high';     // Cao (>=51)

export type IOType =
  | 'intake_oral'    // Uong
  | 'intake_iv'      // Truyen tinh mach
  | 'intake_other'   // Khac (an, sonde...)
  | 'output_urine'   // Nuoc tieu
  | 'output_drain'   // Dan luu
  | 'output_emesis'  // Non
  | 'output_stool'   // Phan
  | 'output_other';  // Khac

export type IsolationType =
  | 'contact'     // Tiep xuc
  | 'droplet'     // Giot ban
  | 'airborne'    // Duong khi
  | 'protective'; // Bao ve

export type NEWSLevel =
  | 'low'         // 0-4
  | 'low_medium'  // 5-6 (aggregate)
  | 'medium'      // 5-6 (single param 3)
  | 'high';       // >=7

export type PainCharacter =
  | 'dull'      // Am i
  | 'sharp'     // Nhoi
  | 'burning'   // Bong rat
  | 'cramping'  // Ran
  | 'other';    // Khac

export type PatientAcuity =
  | 1  // Critical — can cham soc lien tuc
  | 2  // Acute — can theo doi sat
  | 3  // Moderate — can cham soc dinh ky
  | 4; // Routine — on dinh

// ----------------------------------------------------------
// Core Interfaces
// ----------------------------------------------------------

export interface Ward {
  id: string;
  name: string;
  code: string;
  wardType: WardType;
  totalBeds: number;
  departmentId: string;
  departmentName: string;
  headNurseId: string;
  headNurseName: string;
  isActive: boolean;
}

export interface Bed {
  id: string;
  bedNumber: string;        // P301-B01
  roomNumber: string;       // P301
  wardId: string;
  wardName: string;
  status: BedStatus;
  bedType: string;          // thuong, ICU, cach ly...
  // Patient info (khi status = occupied)
  patientId?: string;
  patientName?: string;
  patientMrn?: string;
  patientGender?: 'male' | 'female' | 'other';
  patientAge?: number;
  admissionDate?: string;
  daysOfStay?: number;
  primaryDiagnosis?: string;
  primaryDiagnosisIcd?: string;
  attendingDoctorName?: string;
  // Clinical flags
  allergies?: string[];
  fallRiskLevel?: FallRiskLevel;
  fallRiskScore?: number;
  isolationType?: IsolationType;
  newsScore?: number;
  newsLevel?: NEWSLevel;
  acuity?: PatientAcuity;
  hasIVLine?: boolean;
  isOnOxygen?: boolean;
  // Latest vitals summary
  latestVitals?: BedVitalsSummary;
}

export interface BedVitalsSummary {
  heartRate?: number;
  systolic?: number;
  diastolic?: number;
  temperature?: number;
  spo2?: number;
  respiratoryRate?: number;
  measuredAt?: string;
}

// ----------------------------------------------------------
// Nursing Tasks
// ----------------------------------------------------------

export interface NursingTask {
  id: string;
  patientId: string;
  patientName: string;
  patientMrn: string;
  bedNumber: string;
  taskDescription: string;
  taskCategory: string;       // sinh hieu, thuoc, cham soc vet thuong...
  priority: TaskPriority;
  status: TaskStatus;
  dueTime: string;            // ISO datetime
  completedTime?: string;
  assignedNurseId: string;
  assignedNurseName: string;
  completedById?: string;
  completedByName?: string;
  shiftType: ShiftType;
  notes?: string;
  createdAt: string;
}

// ----------------------------------------------------------
// Medication Administration Record (MAR)
// ----------------------------------------------------------

export interface MedicationAdministration {
  id: string;
  patientId: string;
  patientName: string;
  patientMrn: string;
  bedNumber: string;
  drugName: string;
  drugGenericName: string;
  dosage: string;           // "500mg"
  route: string;            // PO, IV, IM, SC...
  frequency: string;        // QD, BID, TID, Q8H...
  scheduledTime: string;    // ISO datetime
  actualTime?: string;      // ISO datetime khi da cho
  status: MARStatus;
  administeredById?: string;
  administeredByName?: string;
  holdReason?: string;
  refuseReason?: string;
  notes?: string;
  isHighAlert?: boolean;
  isContinuousInfusion?: boolean;
  infusionRate?: string;     // "40ml/h"
  infusionStartTime?: string;
  prescriptionId: string;
}

// ----------------------------------------------------------
// Shift Handoff
// ----------------------------------------------------------

export interface ShiftHandoff {
  id: string;
  wardId: string;
  wardName: string;
  shiftType: ShiftType;
  shiftDate: string;          // YYYY-MM-DD
  outgoingNurseId: string;
  outgoingNurseName: string;
  incomingNurseId: string;
  incomingNurseName: string;
  handoffTime: string;
  patientReports: SBARReport[];
  generalNotes: string;
  status: 'draft' | 'completed' | 'acknowledged';
  createdAt: string;
}

export interface SBARReport {
  id: string;
  patientId: string;
  patientName: string;
  patientMrn: string;
  bedNumber: string;
  situation: string;
  background: string;
  assessment: string;
  recommendation: string;
}

// ----------------------------------------------------------
// Fall Risk Assessment (Morse Fall Scale)
// ----------------------------------------------------------

export interface FallRiskAssessment {
  id: string;
  patientId: string;
  patientName: string;
  patientMrn: string;
  bedNumber: string;
  // Morse Fall Scale items (6 items)
  historyOfFalling: number;           // 0 or 25
  secondaryDiagnosis: number;         // 0 or 15
  ambulatoryAid: number;              // 0, 15, or 30
  ivTherapy: number;                  // 0 or 20
  gait: number;                       // 0, 10, or 20
  mentalStatus: number;               // 0 or 15
  totalScore: number;
  riskLevel: FallRiskLevel;
  interventions: string[];
  nurseNotes?: string;
  assessedById: string;
  assessedByName: string;
  assessedAt: string;
  previousAssessment?: {
    date: string;
    score: number;
    level: FallRiskLevel;
  };
}

// ----------------------------------------------------------
// Pain Assessment
// ----------------------------------------------------------

export interface PainAssessment {
  id: string;
  patientId: string;
  patientName: string;
  patientMrn: string;
  bedNumber: string;
  painScale: 'NRS' | 'VAS' | 'Wong-Baker';  // Numeric Rating / Visual Analog / Faces
  painScore: number;                          // 0-10
  location: string;                           // Vi tri dau
  character: PainCharacter;
  aggravatingFactors: string;                 // Yeu to tang
  relievingFactors: string;                   // Yeu to giam
  interventions: string;                      // Can thiep da thuc hien
  reassessmentScore?: number;                 // Diem danh gia lai
  assessedById: string;
  assessedByName: string;
  assessedAt: string;
}

// ----------------------------------------------------------
// Intake / Output Tracking
// ----------------------------------------------------------

export interface IntakeOutput {
  id: string;
  patientId: string;
  patientName: string;
  patientMrn: string;
  bedNumber: string;
  ioType: IOType;
  amount: number;              // ml
  description: string;
  recordedTime: string;
  recordedById: string;
  recordedByName: string;
  shiftType: ShiftType;
  notes?: string;
}

export interface IOBalance {
  patientId: string;
  date: string;
  totalIntake: number;
  totalOutput: number;
  balance: number;
  details: {
    intakeOral: number;
    intakeIV: number;
    intakeOther: number;
    outputUrine: number;
    outputDrain: number;
    outputEmesis: number;
    outputStool: number;
    outputOther: number;
  };
}

// ----------------------------------------------------------
// Vital Signs Record (extend from emr VitalSigns)
// ----------------------------------------------------------

export interface VitalSignsRecord {
  id: string;
  patientId: string;
  patientName: string;
  patientMrn: string;
  bedNumber: string;
  heartRate?: number;
  systolic?: number;
  diastolic?: number;
  temperature?: number;
  spo2?: number;
  respiratoryRate?: number;
  weight?: number;
  painScore?: number;
  consciousnessLevel?: string;    // AVPU
  oxygenTherapy?: boolean;
  oxygenFlowRate?: number;        // L/min
  newsScore: number;
  newsLevel: NEWSLevel;
  newsBreakdown?: NEWSBreakdown;
  isAbnormal: boolean;
  abnormalParams: string[];
  measuredAt: string;
  measuredById: string;
  measuredByName: string;
  notes?: string;
}

export interface NEWSBreakdown {
  respiratoryRate: number;   // 0-3
  spo2: number;              // 0-3
  systolic: number;          // 0-3
  heartRate: number;         // 0-3
  consciousness: number;     // 0-3
  temperature: number;       // 0-3
  oxygenSupplement: number;  // 0 or 2
}

// ----------------------------------------------------------
// Ward Statistics
// ----------------------------------------------------------

export interface WardStats {
  wardId: string;
  wardName: string;
  totalBeds: number;
  availableBeds: number;
  occupiedBeds: number;
  reservedBeds: number;
  cleaningBeds: number;
  maintenanceBeds: number;
  occupancyRate: number;       // %
  totalPatients: number;
  highFallRisk: number;
  isolationPatients: number;
  criticalNEWS: number;       // NEWS >= 7
}
