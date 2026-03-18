// ============================================================
// Imaging Module — Full Type Definitions
// Module 06: Chan doan hinh anh (Imaging / Radiology)
// ============================================================

// ----------------------------------------------------------
// Enums / Union Types
// ----------------------------------------------------------

export type ImagingOrderStatus =
  | 'ordered'      // Da chi dinh, cho xu ly
  | 'scheduled'    // Da len lich chup
  | 'in_progress'  // Dang chup
  | 'completed'    // Da chup, cho doc ket qua
  | 'reported'     // Da co bao cao (so bo hoac chinh thuc)
  | 'verified'     // Da duyet bao cao
  | 'cancelled';   // Da huy

export type Modality =
  | 'xray'         // X-quang (CR/DX)
  | 'ct'           // CT Scanner
  | 'mri'          // MRI
  | 'ultrasound'   // Sieu am (US)
  | 'mammography'  // Nhũ anh (MG)
  | 'pet_ct'       // PET-CT
  | 'fluoroscopy'  // Chieu X-quang (RF)
  | 'angiography'; // Chup mach (XA/DSA)

export type ImagingPriority = 'routine' | 'urgent' | 'stat';

export type ReportStatus = 'draft' | 'preliminary' | 'final' | 'amended';

export type CriticalFindingType =
  | 'cerebral_hemorrhage'       // Xuat huyet nao
  | 'pneumothorax'              // Tran khi mang phoi
  | 'aortic_aneurysm'           // Phình dong mach chu
  | 'displaced_fracture'        // Gay xuong co di lech
  | 'pulmonary_embolism'        // Tac mach phoi
  | 'suspected_malignancy';     // Khoi u nghi ung thu

// ----------------------------------------------------------
// Body Site
// ----------------------------------------------------------

export interface BodySite {
  code: string;         // SNOMED CT code
  nameVi: string;
  nameEn: string;
  region: string;       // Grouping: head, chest, abdomen, spine, extremity, pelvis
}

// ----------------------------------------------------------
// Imaging Order
// ----------------------------------------------------------

export interface ImagingOrder {
  id: string;
  orderCode: string;            // IMG-2026-XXXX
  patientId: string;
  patientName: string;
  patientMrn: string;
  patientGender: 'male' | 'female' | 'other';
  patientAge: number;
  patientDateOfBirth: string;   // ISO date
  encounterId: string;
  orderingDoctorId: string;
  orderingDoctorName: string;
  department: string;
  modality: Modality;
  examName: string;             // Ten ky thuat chup
  examNameEn: string;
  bodySite: BodySite;
  laterality?: 'left' | 'right' | 'bilateral';
  hasContrast: boolean;
  contrastAllergy?: boolean;    // BN co di ung thuoc can quang
  isPregnant?: boolean;         // BN nu co thai
  status: ImagingOrderStatus;
  priority: ImagingPriority;
  clinicalIndication: string;   // Ly do chi dinh
  notes?: string;
  orderedAt: string;            // ISO datetime
  scheduledAt?: string;
  startedAt?: string;
  completedAt?: string;
  reportedAt?: string;
  verifiedAt?: string;
  cancelledAt?: string;
  cancelReason?: string;
  technicianId?: string;
  technicianName?: string;
  report?: RadiologyReport;
  criticalFindings?: CriticalFinding[];
  // DICOM references
  studyInstanceUid?: string;
  accessionNumber?: string;
}

// ----------------------------------------------------------
// Radiology Report
// ----------------------------------------------------------

export interface RadiologyReport {
  id: string;
  orderId: string;
  status: ReportStatus;
  templateName?: string;
  findings: string;             // Mo ta
  impression: string;           // Ket luan
  recommendations?: string;     // De xuat
  icdCodes?: string[];
  radiologistId: string;
  radiologistName: string;
  createdAt: string;
  updatedAt?: string;
  signedAt?: string;
  verifiedById?: string;
  verifiedByName?: string;
  verifiedAt?: string;
}

// ----------------------------------------------------------
// Critical Finding
// ----------------------------------------------------------

export interface CriticalFinding {
  id: string;
  orderId: string;
  type: CriticalFindingType;
  description: string;
  severity: 'critical' | 'urgent';
  acknowledgedBy?: string;
  acknowledgedAt?: string;
  notifiedDoctorId?: string;
  notifiedDoctorName?: string;
  notifiedAt?: string;
  createdAt: string;
}

// ----------------------------------------------------------
// Imaging Result (simplified for display)
// ----------------------------------------------------------

export interface ImagingResult {
  orderId: string;
  examName: string;
  modality: Modality;
  performedAt: string;
  reportStatus: ReportStatus;
  impression: string;
  hasCriticalFinding: boolean;
  thumbnailUrl?: string;        // Placeholder
}

// ----------------------------------------------------------
// Modality configuration
// ----------------------------------------------------------

export interface ModalityConfig {
  key: Modality;
  labelVi: string;
  labelEn: string;
  color: string;
  bgColor: string;
  icon: string;       // Ant Design icon name reference
  dicomCode: string;   // DICOM modality code
  hasRadiation: boolean;
}

export const MODALITY_CONFIG: Record<Modality, ModalityConfig> = {
  xray: {
    key: 'xray',
    labelVi: 'X-quang',
    labelEn: 'X-ray',
    color: '#2563EB',
    bgColor: '#EFF6FF',
    icon: 'scan',
    dicomCode: 'DX',
    hasRadiation: true,
  },
  ct: {
    key: 'ct',
    labelVi: 'CT',
    labelEn: 'CT',
    color: '#7C3AED',
    bgColor: '#F5F3FF',
    icon: 'appstore',
    dicomCode: 'CT',
    hasRadiation: true,
  },
  mri: {
    key: 'mri',
    labelVi: 'MRI',
    labelEn: 'MRI',
    color: '#0891B2',
    bgColor: '#ECFEFF',
    icon: 'aim',
    dicomCode: 'MR',
    hasRadiation: false,
  },
  ultrasound: {
    key: 'ultrasound',
    labelVi: 'Sieu am',
    labelEn: 'Ultrasound',
    color: '#16A34A',
    bgColor: '#F0FDF4',
    icon: 'radar-chart',
    dicomCode: 'US',
    hasRadiation: false,
  },
  mammography: {
    key: 'mammography',
    labelVi: 'Nhu anh',
    labelEn: 'Mammography',
    color: '#DB2777',
    bgColor: '#FDF2F8',
    icon: 'heart',
    dicomCode: 'MG',
    hasRadiation: true,
  },
  pet_ct: {
    key: 'pet_ct',
    labelVi: 'PET-CT',
    labelEn: 'PET-CT',
    color: '#9333EA',
    bgColor: '#FAF5FF',
    icon: 'experiment',
    dicomCode: 'PT',
    hasRadiation: true,
  },
  fluoroscopy: {
    key: 'fluoroscopy',
    labelVi: 'Chieu X-quang',
    labelEn: 'Fluoroscopy',
    color: '#EA580C',
    bgColor: '#FFF7ED',
    icon: 'video-camera',
    dicomCode: 'RF',
    hasRadiation: true,
  },
  angiography: {
    key: 'angiography',
    labelVi: 'Chup mach',
    labelEn: 'Angiography',
    color: '#DC2626',
    bgColor: '#FEF2F2',
    icon: 'branches',
    dicomCode: 'XA',
    hasRadiation: true,
  },
};

// ----------------------------------------------------------
// Body Site catalog
// ----------------------------------------------------------

export const BODY_SITES: BodySite[] = [
  { code: '51185008', nameVi: 'Nguc', nameEn: 'Chest', region: 'chest' },
  { code: '12738006', nameVi: 'So nao', nameEn: 'Brain', region: 'head' },
  { code: '122496007', nameVi: 'Cot song that lung', nameEn: 'Lumbar Spine', region: 'spine' },
  { code: '818983003', nameVi: 'Bung', nameEn: 'Abdomen', region: 'abdomen' },
  { code: '80891009', nameVi: 'Tim', nameEn: 'Heart', region: 'chest' },
  { code: '76752008', nameVi: 'Vu', nameEn: 'Breast', region: 'chest' },
  { code: '122495006', nameVi: 'Cot song co', nameEn: 'Cervical Spine', region: 'spine' },
  { code: '122497003', nameVi: 'Cot song nguc', nameEn: 'Thoracic Spine', region: 'spine' },
  { code: '72696002', nameVi: 'Khop goi', nameEn: 'Knee', region: 'extremity' },
  { code: '16982005', nameVi: 'Vai', nameEn: 'Shoulder', region: 'extremity' },
  { code: '30021000', nameVi: 'Chi duoi', nameEn: 'Lower Extremity', region: 'extremity' },
  { code: '53120007', nameVi: 'Chi tren', nameEn: 'Upper Extremity', region: 'extremity' },
  { code: '12921003', nameVi: 'Chau hong', nameEn: 'Pelvis', region: 'pelvis' },
  { code: '64033007', nameVi: 'Than', nameEn: 'Kidney', region: 'abdomen' },
  { code: '10200004', nameVi: 'Gan', nameEn: 'Liver', region: 'abdomen' },
  { code: '181216001', nameVi: 'Thai', nameEn: 'Fetus (Obstetric)', region: 'abdomen' },
  { code: '69536005', nameVi: 'Co tu cung', nameEn: 'Uterus', region: 'pelvis' },
  { code: '80243003', nameVi: 'Mi mat', nameEn: 'Eyelid', region: 'head' },
  { code: '774007', nameVi: 'Dau va co', nameEn: 'Head and Neck', region: 'head' },
  { code: '51299004', nameVi: 'Mach mau', nameEn: 'Blood Vessels', region: 'chest' },
];

// ----------------------------------------------------------
// Critical Finding Types catalog
// ----------------------------------------------------------

export const CRITICAL_FINDING_TYPES: Record<CriticalFindingType, { labelVi: string; labelEn: string }> = {
  cerebral_hemorrhage: { labelVi: 'Xuat huyet nao', labelEn: 'Cerebral Hemorrhage' },
  pneumothorax: { labelVi: 'Tran khi mang phoi', labelEn: 'Pneumothorax' },
  aortic_aneurysm: { labelVi: 'Phình dong mach chu', labelEn: 'Aortic Aneurysm' },
  displaced_fracture: { labelVi: 'Gay xuong co di lech', labelEn: 'Displaced Fracture' },
  pulmonary_embolism: { labelVi: 'Tac mach phoi', labelEn: 'Pulmonary Embolism' },
  suspected_malignancy: { labelVi: 'Khoi u nghi ung thu', labelEn: 'Suspected Malignancy' },
};

// ----------------------------------------------------------
// Report Templates
// ----------------------------------------------------------

export interface ReportTemplate {
  id: string;
  name: string;
  modality: Modality;
  bodySiteCode: string;
  findingsTemplate: string;
  impressionTemplate: string;
}
