// ============================================================
// Laboratory Module — Full Type Definitions
// Module 05: Xet nghiem (Laboratory)
// ============================================================

// ----------------------------------------------------------
// Enums / Union Types
// ----------------------------------------------------------

export type LabTestCategory =
  | 'hematology'       // Huyet hoc
  | 'biochemistry'     // Sinh hoa
  | 'microbiology'     // Vi sinh
  | 'urinalysis'       // Nuoc tieu
  | 'immunology'       // Mien dich
  | 'coagulation'      // Dong mau
  | 'serology'         // Huyet thanh
  | 'endocrine'        // Noi tiet
  | 'tumor_marker';    // Marker u buou

export type LabOrderStatus =
  | 'ordered'
  | 'collected'
  | 'received'
  | 'processing'
  | 'resulted'
  | 'verified'
  | 'approved'
  | 'cancelled';

export type SpecimenStatus =
  | 'pending'
  | 'collected'
  | 'in_transit'
  | 'received'
  | 'processing'
  | 'completed'
  | 'rejected';

export type ResultInterpretation =
  | 'N'   // Normal
  | 'L'   // Low
  | 'H'   // High
  | 'LL'  // Critical Low
  | 'HH'  // Critical High
  | 'A';  // Abnormal

export type LabOrderPriority = 'routine' | 'urgent' | 'stat';

export type SpecimenType =
  | 'blood'
  | 'urine'
  | 'stool'
  | 'csf'       // Dich nao tuy
  | 'sputum'
  | 'swab'
  | 'fluid'
  | 'tissue';

export type TubeType =
  | 'edta'            // Tim — Huyet hoc: CBC, HbA1c
  | 'serum_sst'       // Vang — Sinh hoa, mien dich
  | 'heparin'         // Xanh la — Sinh hoa khan
  | 'citrate'         // Xanh duong — Dong mau: PT, aPTT
  | 'fluoride'        // Xam — Glucose
  | 'heparin_lithium' // Xanh la nhat
  | 'no_additive';    // Do — Huyet thanh

export type ResultValueType = 'numeric' | 'text' | 'boolean';

// ----------------------------------------------------------
// Reference Range
// ----------------------------------------------------------

export interface ReferenceRange {
  low: number | null;
  high: number | null;
  criticalLow: number | null;
  criticalHigh: number | null;
  unit: string;
  ageGroup?: string;    // e.g. 'adult', 'pediatric', 'newborn'
  gender?: 'male' | 'female' | 'all';
}

// ----------------------------------------------------------
// Lab Test (Catalog item)
// ----------------------------------------------------------

export interface LabTest {
  id: string;
  code: string;           // Internal code
  loincCode: string;      // LOINC code
  nameVi: string;
  nameEn: string;
  category: LabTestCategory;
  specimenType: SpecimenType;
  tubeType: TubeType;
  tubeCount: number;
  unit: string;
  referenceRange: ReferenceRange;
  resultType: ResultValueType;
  price: number;          // VND
  priceInsurance: number; // VND BHYT
  tatMinutes: number;     // Target turnaround time
  requiresFasting: boolean;
  specialInstructions?: string;
  isActive: boolean;
  isPanel: boolean;
  panelTests?: string[];  // IDs of child tests if this is a panel
}

// ----------------------------------------------------------
// Lab Order
// ----------------------------------------------------------

export interface LabOrder {
  id: string;
  orderCode: string;        // LAB-2026-XXXX
  patientId: string;
  patientName: string;
  patientMrn: string;
  patientGender: 'male' | 'female' | 'other';
  patientAge: number;
  encounterId: string;
  orderingDoctorId: string;
  orderingDoctorName: string;
  department: string;
  tests: LabOrderTest[];
  status: LabOrderStatus;
  priority: LabOrderPriority;
  icdCodes: string[];
  clinicalNote?: string;
  orderedAt: string;        // ISO datetime
  collectedAt?: string;
  receivedAt?: string;
  resultedAt?: string;
  verifiedAt?: string;
  approvedAt?: string;
  cancelledAt?: string;
  cancelReason?: string;
  specimens: Specimen[];
}

export interface LabOrderTest {
  testId: string;
  testCode: string;
  testName: string;
  testNameEn: string;
  category: LabTestCategory;
  status: LabOrderStatus;
  results?: LabResult[];
}

// ----------------------------------------------------------
// Specimen
// ----------------------------------------------------------

export interface Specimen {
  id: string;
  barcode: string;          // SP-TN-YYYYMMDD-XXXX
  orderId: string;
  patientId: string;
  patientName: string;
  specimenType: SpecimenType;
  tubeType: TubeType;
  tubeCount: number;
  status: SpecimenStatus;
  collectedBy?: string;
  collectedAt?: string;
  collectionSite?: string;  // e.g. 'left_arm', 'right_arm'
  receivedBy?: string;
  receivedAt?: string;
  rejectedReason?: string;
  testNames: string[];      // Tests associated with this specimen
  priority: LabOrderPriority;
  department?: string;
  room?: string;
  bed?: string;
}

// ----------------------------------------------------------
// Lab Result
// ----------------------------------------------------------

export interface LabResult {
  id: string;
  orderId: string;
  testId: string;
  testCode: string;
  testName: string;
  testNameEn: string;
  value: string | number | null;
  unit: string;
  referenceRange: ReferenceRange;
  interpretation: ResultInterpretation | null;
  previousValue?: string | number | null;
  previousDate?: string;
  deltaPercent?: number | null;
  isCritical: boolean;
  enteredBy?: string;
  enteredAt?: string;
  verifiedBy?: string;
  verifiedAt?: string;
  approvedBy?: string;
  approvedAt?: string;
  comment?: string;
}

// ----------------------------------------------------------
// Tube Color Config (ISO 6710)
// ----------------------------------------------------------

export interface TubeColorConfig {
  type: TubeType;
  color: string;      // Hex
  nameVi: string;
  nameEn: string;
  additive: string;   // EDTA, Heparin, Citrate, etc.
}

export const TUBE_COLORS: Record<TubeType, TubeColorConfig> = {
  edta: {
    type: 'edta',
    color: '#7C3AED',
    nameVi: 'EDTA (Tim)',
    nameEn: 'EDTA (Purple)',
    additive: 'K2-EDTA',
  },
  serum_sst: {
    type: 'serum_sst',
    color: '#EAB308',
    nameVi: 'SST (Vang)',
    nameEn: 'SST (Yellow)',
    additive: 'Gel + Clot activator',
  },
  heparin: {
    type: 'heparin',
    color: '#16A34A',
    nameVi: 'Heparin (Xanh la)',
    nameEn: 'Heparin (Green)',
    additive: 'Sodium Heparin',
  },
  citrate: {
    type: 'citrate',
    color: '#60A5FA',
    nameVi: 'Citrate (Xanh duong)',
    nameEn: 'Citrate (Blue)',
    additive: 'Sodium Citrate 3.2%',
  },
  fluoride: {
    type: 'fluoride',
    color: '#6B7280',
    nameVi: 'Fluoride (Xam)',
    nameEn: 'Fluoride (Gray)',
    additive: 'Sodium Fluoride / Potassium Oxalate',
  },
  heparin_lithium: {
    type: 'heparin_lithium',
    color: '#4ADE80',
    nameVi: 'Heparin Lithium (Xanh nhat)',
    nameEn: 'Lithium Heparin (Light Green)',
    additive: 'Lithium Heparin',
  },
  no_additive: {
    type: 'no_additive',
    color: '#DC2626',
    nameVi: 'Khong chat chong dong (Do)',
    nameEn: 'No Additive (Red)',
    additive: 'None',
  },
};

// ----------------------------------------------------------
// Lab interpretation color config
// ----------------------------------------------------------

export interface InterpretationConfig {
  code: ResultInterpretation;
  color: string;
  bgColor: string;
  borderColor: string;
  labelVi: string;
  labelEn: string;
}

export const INTERPRETATION_COLORS: Record<ResultInterpretation, InterpretationConfig> = {
  N: {
    code: 'N',
    color: '#16A34A',
    bgColor: '#F0FDF4',
    borderColor: '#BBF7D0',
    labelVi: 'Binh thuong',
    labelEn: 'Normal',
  },
  L: {
    code: 'L',
    color: '#2563EB',
    bgColor: '#EFF6FF',
    borderColor: '#BFDBFE',
    labelVi: 'Thap',
    labelEn: 'Low',
  },
  H: {
    code: 'H',
    color: '#EA580C',
    bgColor: '#FFF7ED',
    borderColor: '#FED7AA',
    labelVi: 'Cao',
    labelEn: 'High',
  },
  LL: {
    code: 'LL',
    color: '#DC2626',
    bgColor: '#FEF2F2',
    borderColor: '#FECACA',
    labelVi: 'Nguy hiem thap',
    labelEn: 'Critical Low',
  },
  HH: {
    code: 'HH',
    color: '#DC2626',
    bgColor: '#FEF2F2',
    borderColor: '#FECACA',
    labelVi: 'Nguy hiem cao',
    labelEn: 'Critical High',
  },
  A: {
    code: 'A',
    color: '#7C3AED',
    bgColor: '#F5F3FF',
    borderColor: '#DDD6FE',
    labelVi: 'Bat thuong',
    labelEn: 'Abnormal',
  },
};

// ----------------------------------------------------------
// Helper: calculate interpretation from value + reference
// ----------------------------------------------------------

export function calculateInterpretation(
  value: number,
  ref: ReferenceRange,
): ResultInterpretation {
  if (ref.criticalLow !== null && value < ref.criticalLow) return 'LL';
  if (ref.criticalHigh !== null && value > ref.criticalHigh) return 'HH';
  if (ref.low !== null && value < ref.low) return 'L';
  if (ref.high !== null && value > ref.high) return 'H';
  return 'N';
}
