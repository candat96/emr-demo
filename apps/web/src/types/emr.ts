// ============================================================
// EMR Core — Type Definitions
// Module 03: Benh an Dien tu (Clinical EMR Core)
// ============================================================

// ============================================================
// Encounter
// ============================================================

export type EncounterStatus =
  | 'draft'
  | 'in_progress'
  | 'completed'
  | 'signed'
  | 'amended';

export type EncounterType =
  | 'outpatient'
  | 'inpatient'
  | 'emergency';

export type SOAPStatus = 'draft' | 'final' | 'amended' | 'locked';

export interface Encounter {
  id: string;
  encounterId: string; // ENC-YYYYMMDD-XXXX
  patientId: string;
  patientName: string;
  patientMrn: string;
  patientGender: 'male' | 'female' | 'other';
  patientDob: string;
  encounterType: EncounterType;
  status: EncounterStatus;
  departmentId: string;
  departmentName: string;
  doctorId: string;
  doctorName: string;
  chiefComplaint: string;
  primaryDiagnosis?: Diagnosis;
  secondaryDiagnoses: Diagnosis[];
  soapNote?: SOAPNote;
  vitalSigns: VitalSigns[];
  medicalOrders: MedicalOrder[];
  startTime: string;
  endTime?: string;
  createdAt: string;
  updatedAt: string;
}

// ============================================================
// SOAP Note
// ============================================================

export interface SOAPNote {
  id: string;
  encounterId: string;
  subjective: SubjectiveNote;
  objective: ObjectiveNote;
  assessment: AssessmentNote;
  plan: PlanNote;
  status: SOAPStatus;
  templateId?: string;
  templateName?: string;
  autoSavedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface SubjectiveNote {
  chiefComplaint: string;
  historyOfPresentIllness: string;
  reviewOfSystems?: ReviewOfSystems;
  pastHistory?: string;
}

export interface ObjectiveNote {
  vitalSigns?: VitalSigns;
  physicalExamination: string;
  labResults?: string;
  imagingResults?: string;
}

export interface AssessmentNote {
  clinicalAssessment: string;
  diagnoses: Diagnosis[];
}

export interface PlanNote {
  treatmentPlan: string;
  medications?: string;
  labOrders?: string;
  imagingOrders?: string;
  procedures?: string;
  followUp?: string;
  patientInstructions?: string;
}

// ============================================================
// Review of Systems
// ============================================================

export interface ReviewOfSystemsItem {
  system: string;
  systemLabel: string;
  status: 'negative' | 'positive';
  details?: string;
}

export interface ReviewOfSystems {
  items: ReviewOfSystemsItem[];
  summary?: string;
}

// ============================================================
// Vital Signs
// ============================================================

export interface VitalSigns {
  id: string;
  encounterId: string;
  heartRate?: number;       // bpm
  systolic?: number;        // mmHg
  diastolic?: number;       // mmHg
  temperature?: number;     // Celsius
  spo2?: number;            // %
  respiratoryRate?: number; // breaths/min
  weight?: number;          // kg
  height?: number;          // cm
  bmi?: number;
  painScore?: number;       // 0-10
  measuredAt: string;
  measuredBy?: string;
  notes?: string;
}

export interface VitalSignsRange {
  min: number;
  max: number;
  criticalMin?: number;
  criticalMax?: number;
  unit: string;
}

export const VITAL_RANGES: Record<string, VitalSignsRange> = {
  heartRate: { min: 60, max: 100, criticalMin: 40, criticalMax: 150, unit: 'bpm' },
  systolic: { min: 90, max: 140, criticalMin: 70, criticalMax: 180, unit: 'mmHg' },
  diastolic: { min: 60, max: 90, criticalMin: 40, criticalMax: 120, unit: 'mmHg' },
  temperature: { min: 36.1, max: 37.2, criticalMin: 35.0, criticalMax: 40.0, unit: '\u00B0C' },
  spo2: { min: 95, max: 100, criticalMin: 90, criticalMax: 100, unit: '%' },
  respiratoryRate: { min: 12, max: 20, criticalMin: 8, criticalMax: 30, unit: 'breaths/min' },
};

// ============================================================
// Diagnosis (ICD-10)
// ============================================================

export type DiagnosisType = 'primary' | 'secondary' | 'admitting' | 'discharge';

export type DiagnosisCategory =
  | 'working'
  | 'final'
  | 'admitting'
  | 'discharge';

export interface Diagnosis {
  id: string;
  icdCode: string;
  nameVi: string;
  nameEn: string;
  type: DiagnosisType;
  category: DiagnosisCategory;
  notes?: string;
  recordedAt: string;
  recordedBy?: string;
}

export interface ICD10Code {
  code: string;
  nameVi: string;
  nameEn: string;
  chapter: string;
  chapterVi: string;
  isCommon?: boolean;
}

// ============================================================
// Medical Order
// ============================================================

export type MedicalOrderType =
  | 'medication'
  | 'lab_test'
  | 'imaging'
  | 'procedure';

export type MedicalOrderStatus =
  | 'draft'
  | 'ordered'
  | 'in_progress'
  | 'completed'
  | 'cancelled';

export interface MedicalOrder {
  id: string;
  encounterId: string;
  type: MedicalOrderType;
  name: string;
  description?: string;
  status: MedicalOrderStatus;
  priority: 'routine' | 'urgent' | 'stat';
  orderedBy: string;
  orderedAt: string;
  completedAt?: string;
  result?: string;
  notes?: string;
}

// ============================================================
// Clinical Template
// ============================================================

export type TemplateLevel = 'system' | 'facility' | 'personal';

export interface ClinicalTemplate {
  id: string;
  name: string;
  specialty: string;
  level: TemplateLevel;
  encounterType: EncounterType[];
  subjective: string;
  objective: string;
  assessment: string;
  plan: string;
  isActive: boolean;
  createdBy?: string;
  createdAt: string;
}

// ============================================================
// Encounter Timeline
// ============================================================

export type TimelineEventType =
  | 'encounter_created'
  | 'soap_updated'
  | 'vitals_recorded'
  | 'diagnosis_added'
  | 'order_placed'
  | 'prescription_created'
  | 'lab_result_received'
  | 'encounter_completed'
  | 'encounter_signed'
  | 'note_amended';

export interface EncounterTimelineEvent {
  id: string;
  encounterId: string;
  eventType: TimelineEventType;
  title: string;
  description?: string;
  performedBy: string;
  performedAt: string;
  metadata?: Record<string, unknown>;
}
