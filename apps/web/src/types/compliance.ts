// ============================================================
// Module 16: Tuan thu & Bao mat — Type Definitions
// Compliance & Security
// ============================================================

// ============================================================
// Severity & Status Enums
// ============================================================

export type IncidentSeverity = 'critical' | 'high' | 'medium' | 'low';

export type IncidentStatus =
  | 'open'          // Moi phat hien
  | 'investigating' // Dang dieu tra
  | 'contained'     // Da ngan chan
  | 'resolved'      // Da khac phuc
  | 'closed';       // Da dong

export type IncidentType =
  | 'unauthorized_access'   // Truy cap trai phep
  | 'brute_force'           // Tan cong brute force
  | 'data_leak'             // Ro ri du lieu
  | 'malware'               // Phan mem doc hai
  | 'phishing'              // Lua dao
  | 'port_scan'             // Quet cong mang
  | 'policy_violation'      // Vi pham chinh sach
  | 'phi_violation'         // Vi pham PHI
  | 'mfa_failure'           // MFA that bai
  | 'other';                // Khac

export type BreachStatus =
  | 'detected'       // Phat hien
  | 'investigating'  // Dang dieu tra
  | 'contained'      // Da ngan chan
  | 'resolved'       // Da khac phuc
  | 'reported';      // Da bao cao co quan

export type BreachWorkflowStep =
  | 'detection'             // Phat hien
  | 'assessment'            // Danh gia
  | 'containment'           // Ngan chan
  | 'internal_notification' // Thong bao noi bo
  | 'authority_notification'// Thong bao co quan
  | 'patient_notification'  // Thong bao benh nhan
  | 'remediation'           // Khac phuc
  | 'closure';              // Dong

export type ConsentType =
  | 'treatment'          // Dong y dieu tri
  | 'data_sharing'       // Dong y chia se du lieu
  | 'surgery'            // Dong y phau thuat
  | 'anesthesia'         // Dong y gay me
  | 'blood_transfusion'  // Dong y truyen mau
  | 'research'           // Dong y nghien cuu
  | 'telemedicine'       // Dong y kham tu xa
  | 'imaging'            // Dong y chup CDHA
  | 'discharge'          // Dong y xuat vien
  | 'other';             // Khac

export type ConsentStatus =
  | 'active'     // Con hieu luc
  | 'expired'    // Het han
  | 'revoked'    // Da thu hoi
  | 'pending';   // Cho ky

export type ConsentMethod =
  | 'paper'      // Giay
  | 'electronic' // Dien tu
  | 'verbal';    // Loi noi (ghi nhan boi nhan vien)

export type AccessJustification =
  | 'treating_physician'    // Bac si dieu tri
  | 'nursing_care'          // Cham soc dieu duong
  | 'lab_order'             // Thuc hien xet nghiem
  | 'pharmacy_dispensing'   // Cap phat thuoc
  | 'billing'               // Thanh toan
  | 'quality_review'        // Kiem tra chat luong
  | 'emergency'             // Cap cuu
  | 'break_glass'           // Break-glass (truy cap khan cap)
  | 'research'              // Nghien cuu
  | 'administrative'        // Quan tri
  | 'none';                 // Khong co ly do (bat thuong)

export type ComplianceStatus =
  | 'compliant'      // Tuan thu
  | 'warning'        // Canh bao
  | 'non_compliant'  // Khong tuan thu
  | 'not_assessed';  // Chua danh gia

export type EncryptionAlgorithm = 'AES-256' | 'RSA-2048' | 'RSA-4096' | 'ChaCha20';

export type EncryptionKeyStatus =
  | 'active'    // Dang hoat dong
  | 'rotating'  // Dang rotate
  | 'expired'   // Het han
  | 'pending';  // Cho xu ly

export type SessionStatus =
  | 'active'    // Dang hoat dong
  | 'idle'      // Khong hoat dong
  | 'expired';  // Het han

export type PHIDataType =
  | 'medical_record'   // Ho so benh an
  | 'lab_result'        // Ket qua xet nghiem
  | 'prescription'      // Don thuoc
  | 'imaging'           // Hinh anh CDHA
  | 'vital_signs'       // Sinh hieu
  | 'billing_info'      // Thong tin thanh toan
  | 'personal_info'     // Thong tin ca nhan
  | 'allergy'           // Di ung
  | 'diagnosis';        // Chan doan

// ============================================================
// Security Incident
// ============================================================

export interface SecurityIncident {
  id: string;
  code: string;                  // SC-001
  type: IncidentType;
  severity: IncidentSeverity;
  status: IncidentStatus;
  title: string;
  description: string;
  detectedAt: string;            // ISO datetime
  resolvedAt?: string;
  reportedBy: string;
  assignedTo?: string;
  ipAddress?: string;
  userId?: string;
  userName?: string;
  affectedSystems: string[];
  actions: IncidentAction[];
  notes?: string;
}

export interface IncidentAction {
  id: string;
  timestamp: string;
  action: string;
  performedBy: string;
  notes?: string;
}

// ============================================================
// Data Breach
// ============================================================

export interface DataBreach {
  id: string;
  code: string;                     // BR-001
  status: BreachStatus;
  currentStep: BreachWorkflowStep;
  detectedAt: string;               // ISO datetime
  deadlineAt: string;               // 72h sau detectedAt
  breachType: string;
  description: string;
  affectedPatients: number;
  affectedDataTypes: string[];
  rootCause?: string;
  responsiblePerson: string;
  responsibleTitle: string;
  workflowSteps: BreachWorkflowStepInfo[];
  attachments: BreachAttachment[];
}

export interface BreachWorkflowStepInfo {
  step: BreachWorkflowStep;
  label: string;
  completedAt?: string;
  completedBy?: string;
  notes?: string;
}

export interface BreachAttachment {
  id: string;
  fileName: string;
  fileSize: string;
  uploadedAt: string;
  uploadedBy: string;
}

// ============================================================
// Consent Record
// ============================================================

export interface ConsentRecord {
  id: string;
  patientId: string;
  patientName: string;
  patientMRN: string;
  consentType: ConsentType;
  status: ConsentStatus;
  method: ConsentMethod;
  signedAt?: string;
  expiresAt?: string;
  revokedAt?: string;
  witnessName?: string;
  doctorName?: string;
  description: string;
  documentUrl?: string;
}

// ============================================================
// PHI Access Log
// ============================================================

export interface PHIAccessLog {
  id: string;
  timestamp: string;
  userId: string;
  userName: string;
  userRole: string;
  patientId: string;
  patientName: string;
  patientMRN: string;
  dataType: PHIDataType;
  action: 'read' | 'write' | 'export' | 'delete';
  justification: AccessJustification;
  ipAddress: string;
  userAgent?: string;
  isAbnormal: boolean;              // True neu bat thuong
  abnormalReason?: string;           // Ly do bat thuong
}

// ============================================================
// Compliance Report & Checklist
// ============================================================

export interface ComplianceChecklistItem {
  id: string;
  regulation: string;              // ND 13/2023, TT 46/2018
  category: string;
  requirement: string;
  status: ComplianceStatus;
  weight: number;                   // Trong so (1-10)
  lastChecked?: string;
  notes?: string;
}

export interface ComplianceReport {
  id: string;
  title: string;
  generatedAt: string;
  period: string;
  overallScore: number;             // 0-100
  totalItems: number;
  compliantItems: number;
  warningItems: number;
  nonCompliantItems: number;
  notAssessedItems: number;
  categories: ComplianceCategory[];
}

export interface ComplianceCategory {
  id: string;
  name: string;
  regulation: string;
  score: number;
  totalItems: number;
  compliantItems: number;
  items: ComplianceChecklistItem[];
}

// ============================================================
// Encryption Status
// ============================================================

export interface EncryptionStatus {
  id: string;
  system: string;
  algorithm: EncryptionAlgorithm;
  keyStatus: EncryptionKeyStatus;
  lastRotated?: string;
  nextRotation?: string;
  keyLength: number;
  description: string;
}

// ============================================================
// Session Info
// ============================================================

export interface SessionInfo {
  id: string;
  userId: string;
  userName: string;
  userRole: string;
  status: SessionStatus;
  ipAddress: string;
  device: string;
  browser: string;
  loginAt: string;
  lastActivityAt: string;
  expiresAt: string;
  location?: string;
}

// ============================================================
// Digital Signature
// ============================================================

export interface DigitalSignature {
  id: string;
  documentId: string;
  documentType: string;
  signedBy: string;
  signedByRole: string;
  signedAt: string;
  certificateId: string;
  certificateIssuer: string;
  algorithm: string;
  isValid: boolean;
  verifiedAt?: string;
}

// ============================================================
// Dashboard KPIs
// ============================================================

export interface SecurityDashboardKPIs {
  incidentsThisMonth: number;
  incidentsTrend: number;           // % so voi thang truoc
  phiViolations: number;
  phiViolationsTrend: number;
  complianceRate: number;           // %
  complianceTrend: number;
  activeSessions: number;
  activeSessionsTrend: number;
  mfaCoverage: number;              // %
  encryptionStatus: 'active' | 'warning' | 'error';
}
