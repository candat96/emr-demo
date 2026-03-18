// ============================================================
// Module 04: Don thuoc & Duoc — Type Definitions
// Prescription & Pharmacy
// ============================================================

// ============================================================
// Drug & Catalog
// ============================================================

/** ATC (Anatomical Therapeutic Chemical) classification levels */
export interface ATCCode {
  code: string; // e.g., "N02BE01" for Paracetamol
  level1: string; // Anatomical: "N" = Nervous system
  level2: string; // Therapeutic: "N02" = Analgesics
  level3: string; // Pharmacological: "N02B" = Other analgesics
  level4: string; // Chemical: "N02BE" = Anilides
  level5: string; // Substance: "N02BE01" = Paracetamol
}

export type DrugFormType =
  | 'tablet' // Vien nen
  | 'capsule' // Vien nang
  | 'film_coated_tablet' // Vien bao phim
  | 'effervescent_tablet' // Vien sui
  | 'powder' // Bot
  | 'granule' // Com/hat
  | 'syrup' // Siro
  | 'suspension' // Hon dich
  | 'solution' // Dung dich
  | 'injection' // Ong tiem
  | 'infusion' // Truyen dich
  | 'cream' // Kem boi
  | 'ointment' // Thuoc mo
  | 'gel' // Gel
  | 'eye_drops' // Thuoc nho mat
  | 'ear_drops' // Thuoc nho tai
  | 'nasal_spray' // Xit mui
  | 'inhaler' // Xit hit
  | 'suppository' // Vien dat
  | 'patch' // Mieng dan
  | 'sachet'; // Goi

export type DrugUnit =
  | 'tablet' // Vien
  | 'capsule' // Vien nang
  | 'ampoule' // Ong
  | 'vial' // Lo
  | 'bottle' // Chai
  | 'tube' // Tuyp
  | 'sachet' // Goi
  | 'ml'
  | 'mg'
  | 'patch'; // Mieng

export type DrugCategory =
  | 'normal' // Thuoc thuong
  | 'narcotic' // Gay nghien
  | 'psychotropic' // Huong than
  | 'antibiotic' // Khang sinh
  | 'controlled'; // Kiem soat dac biet

export type RouteOfAdministration =
  | 'oral' // Uong
  | 'iv' // Tiem tinh mach
  | 'im' // Tiem bap
  | 'sc' // Tiem duoi da
  | 'topical' // Boi ngoai
  | 'inhaled' // Hit
  | 'sublingual' // Dat duoi luoi
  | 'rectal' // Dat hau mon
  | 'ophthalmic' // Nho mat
  | 'otic' // Nho tai
  | 'nasal' // Xit mui
  | 'transdermal'; // Dan qua da

export interface Drug {
  id: string;
  code: string; // Ma thuoc noi bo
  innName: string; // Ten goc quoc te (INN)
  tradeName: string; // Ten thuong mai
  activeIngredient: string; // Hoat chat
  strength: string; // Ham luong: "500mg", "250mg/5ml"
  form: DrugFormType;
  formLabel: string; // "Vien nen", "Ong tiem"
  unit: DrugUnit;
  unitLabel: string; // "Vien", "Ong"
  route: RouteOfAdministration;
  routeLabel: string; // "Uong", "Tiem TM"
  atcCode: string; // ATC code
  atcName: string; // ATC classification name
  manufacturer: string; // Nha san xuat
  country: string; // Nuoc san xuat
  registrationNumber: string; // So dang ky
  price: number; // Gia (VND)
  bhytCovered: boolean; // Trong danh muc BHYT
  bhytPrice?: number; // Gia BHYT
  category: DrugCategory;
  stockQuantity: number; // Ton kho hien tai
  minStock: number; // Ton kho toi thieu (canh bao)
  maxDailyDose?: string; // Lieu toi da/ngay
  standardDose?: string; // Lieu tieu chuan
  contraindications?: string[];
  sideEffects?: string[];
  prescriptionRequired: boolean;
  isActive: boolean;
}

// ============================================================
// Drug Interaction
// ============================================================

export type InteractionSeverity =
  | 'contraindicated' // Chong chi dinh tuyet doi — BLOCK
  | 'major' // Nghiem trong — Yeu cau ly do >= 20 ky tu
  | 'moderate' // Trung binh — Xac nhan da biet
  | 'minor'; // Nhe — Thong tin

export interface DrugInteraction {
  id: string;
  drugAId: string;
  drugAName: string;
  drugAAtcCode: string;
  drugBId: string;
  drugBName: string;
  drugBAtcCode: string;
  severity: InteractionSeverity;
  description: string;
  clinicalEffect: string;
  management: string;
  evidenceLevel: 'established' | 'probable' | 'suspected' | 'possible';
  source: string; // e.g., "Drugbank", "Medscape"
}

// ============================================================
// Drug Allergy
// ============================================================

export type AllergyMatchType =
  | 'exact' // Trung hoat chat chinh xac
  | 'class' // Trung nhom thuoc (e.g., Beta-lactam)
  | 'cross_reactivity'; // Phan ung cheo

export interface DrugAllergyAlert {
  id: string;
  drugId: string;
  drugName: string;
  drugAtcCode: string;
  allergenName: string; // Chat gay di ung da ghi nhan
  allergySeverity: 'severe' | 'moderate' | 'mild' | 'intolerance';
  reaction: string; // Phan ung: "Soc phan ve", "Phat ban"
  matchType: AllergyMatchType;
  recordedDate: string;
  description: string;
  suggestion: string;
}

// ============================================================
// Prescription
// ============================================================

export type PrescriptionStatus =
  | 'draft' // Nhap
  | 'active' // Da gui (cho duyet)
  | 'approved' // Da duyet (cho phat)
  | 'dispensing' // Dang phat
  | 'completed' // Da phat xong
  | 'cancelled' // Da huy
  | 'rejected'; // Tu choi

export type PrescriptionType =
  | 'normal' // Don thuong
  | 'narcotic' // Don gay nghien
  | 'psychotropic'; // Don huong than

export type FrequencyCode =
  | 'QD' // 1 lan/ngay
  | 'BID' // 2 lan/ngay
  | 'TID' // 3 lan/ngay
  | 'QID' // 4 lan/ngay
  | 'Q4H' // Moi 4 gio
  | 'Q6H' // Moi 6 gio
  | 'Q8H' // Moi 8 gio
  | 'Q12H' // Moi 12 gio
  | 'PRN' // Khi can
  | 'STAT'; // Ngay lap tuc

export type TimingCode =
  | 'before_meal' // Truoc an
  | 'after_meal' // Sau an
  | 'with_meal' // Trong bua an
  | 'before_sleep' // Truoc ngu
  | 'morning' // Sang
  | 'noon' // Trua
  | 'evening' // Chieu
  | 'night' // Toi
  | 'as_needed'; // Khi can

export interface PrescriptionItem {
  id: string;
  drugId: string;
  drug: Drug;
  dosage: string; // "500mg", "1 vien"
  dosageValue: number; // 500
  dosageUnit: string; // "mg", "vien"
  frequency: FrequencyCode;
  frequencyLabel: string; // "3 lan/ngay"
  route: RouteOfAdministration;
  routeLabel: string;
  timing: TimingCode;
  timingLabel: string;
  durationDays: number;
  quantity: number; // So luong phat: tu dong tinh hoac nhap tay
  instructions: string; // "Uong 1 vien x 3 lan/ngay, sau an"
  notes?: string;
  morningDose?: number; // Lieu sang
  noonDose?: number; // Lieu trua
  eveningDose?: number; // Lieu chieu
  nightDose?: number; // Lieu toi
}

export interface Prescription {
  id: string;
  code: string; // "RX-20260318-0001"
  patientId: string;
  patientName: string;
  patientMrn: string;
  patientAge: number;
  patientGender: 'male' | 'female' | 'other';
  encounterId: string;
  diagnosisCode: string; // ICD-10
  diagnosisName: string;
  doctorId: string;
  doctorName: string;
  departmentName: string;
  prescriptionType: PrescriptionType;
  status: PrescriptionStatus;
  items: PrescriptionItem[];
  notes?: string;
  interactions: DrugInteraction[];
  allergyAlerts: DrugAllergyAlert[];
  totalAmount: number; // Tong tien
  bhytAmount: number; // Tien BHYT chi tra
  patientAmount: number; // Tien BN phai tra
  createdAt: string;
  updatedAt: string;
  approvedBy?: string;
  approvedAt?: string;
  dispensedBy?: string;
  dispensedAt?: string;
  cancelledBy?: string;
  cancelledAt?: string;
  cancelReason?: string;
  rejectedBy?: string;
  rejectedAt?: string;
  rejectReason?: string;
}

// ============================================================
// Dispensing
// ============================================================

export type DispensingStatus =
  | 'pending' // Cho phat
  | 'preparing' // Dang chuan bi
  | 'ready' // San sang phat
  | 'dispensed' // Da phat
  | 'partial' // Phat mot phan
  | 'returned'; // Da tra lai

export interface DispensingItem {
  id: string;
  prescriptionItemId: string;
  drugId: string;
  drugName: string;
  drugStrength: string;
  prescribedQuantity: number;
  dispensedQuantity: number;
  batchNumber?: string;
  expiryDate?: string;
  barcodeScanned: boolean;
  verified: boolean;
}

export interface DispensingRecord {
  id: string;
  prescriptionId: string;
  prescriptionCode: string;
  patientName: string;
  patientMrn: string;
  status: DispensingStatus;
  items: DispensingItem[];
  dispensedBy?: string;
  dispensedAt?: string;
  verifiedFiveRights: boolean; // 5 Rights checked
  notes?: string;
}

// ============================================================
// Pharmacy Queue
// ============================================================

export type QueuePriority = 'stat' | 'urgent' | 'routine';

export type QueueStatus =
  | 'waiting' // Cho xu ly
  | 'reviewing' // Dang duyet
  | 'approved' // Da duyet, cho phat
  | 'dispensing' // Dang phat
  | 'ready' // San sang tra
  | 'completed'; // Da hoan thanh

export interface PharmacyQueueItem {
  id: string;
  queueNumber: number;
  prescriptionId: string;
  prescriptionCode: string;
  patientId: string;
  patientName: string;
  patientMrn: string;
  doctorName: string;
  departmentName: string;
  itemCount: number; // So thuoc trong don
  priority: QueuePriority;
  status: QueueStatus;
  prescriptionType: PrescriptionType;
  createdAt: string;
  waitingMinutes: number;
  estimatedMinutes: number;
}
