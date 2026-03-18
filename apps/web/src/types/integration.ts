// ============================================================
// Module 13: Tich hop & Lien thong — Type Definitions
// Integration & Interoperability
// ============================================================

// ============================================================
// Endpoint Status & Types
// ============================================================

export type EndpointStatus =
  | 'connected'     // Dang hoat dong binh thuong
  | 'disconnected'  // Mat ket noi
  | 'error'         // Co loi
  | 'maintenance';  // Dang bao tri

export type EndpointType =
  | 'bhxh'          // Bao hiem Xa hoi
  | 'lis'           // He thong xet nghiem
  | 'ris_pacs'      // He thong hinh anh
  | 'vneid'         // VNeID
  | 'cdc'           // CDC bao cao
  | 'payment'       // Cong thanh toan
  | 'sms'           // SMS Gateway
  | 'email'         // Email Service
  | 'fhir'          // FHIR R4
  | 'hl7v2'         // HL7 v2
  | 'sso';          // SSO / Keycloak

export type ProtocolType = 'REST' | 'SOAP' | 'HL7v2' | 'FHIR' | 'DICOM' | 'SMTP' | 'WebSocket';

export interface IntegrationEndpoint {
  id: string;
  name: string;
  type: EndpointType;
  protocol: ProtocolType;
  url: string;
  status: EndpointStatus;
  uptime: number;                  // % uptime (0-100)
  latency: number;                 // ms
  lastSync: string;                // ISO datetime
  todayMessages: number;
  todayErrors: number;
  description: string;
  isEnabled: boolean;
  createdAt: string;
  updatedAt: string;
}

// ============================================================
// Message Direction & Status
// ============================================================

export type MessageDirection = 'inbound' | 'outbound';

export type MessageStatus =
  | 'sent'          // Da gui thanh cong
  | 'received'      // Da nhan thanh cong
  | 'failed'        // That bai
  | 'pending'       // Dang cho xu ly
  | 'processing'    // Dang xu ly
  | 'retrying';     // Dang thu lai

export type MessageType = 'HL7' | 'FHIR' | 'XML4210' | 'JSON' | 'SOAP' | 'REST';

export interface IntegrationMessage {
  id: string;
  messageId: string;               // UUID message
  endpointId: string;
  endpointName: string;
  direction: MessageDirection;
  type: MessageType;
  status: MessageStatus;
  statusCode?: number;             // HTTP status code
  payload?: string;                // XML/JSON/HL7 content
  response?: string;               // Response content
  errorMessage?: string;
  latency?: number;                // ms
  retryCount: number;
  createdAt: string;
  processedAt?: string;
}

// ============================================================
// BHXH Connection & Claim Batch
// ============================================================

export type BHXHClaimStatus =
  | 'draft'         // Chua gui
  | 'submitted'     // Da gui
  | 'accepted'      // Da tiep nhan
  | 'rejected'      // Tu choi
  | 'processing'    // Dang xu ly
  | 'needs_update'; // Can bo sung

export interface BHXHConnection {
  id: string;
  gatewayUrl: string;
  status: EndpointStatus;
  lastHealthCheck: string;
  certificateExpiry: string;
  version: string;                  // XML 4210 version
}

export interface BHXHClaimBatch {
  id: string;
  batchCode: string;               // VD: BATCH-20260318-001
  submittedAt?: string;
  totalClaims: number;
  acceptedClaims: number;
  rejectedClaims: number;
  pendingClaims: number;
  totalAmount: number;              // Tong chi phi (VND)
  bhxhAmount: number;               // BHXH chi tra (VND)
  patientAmount: number;            // BN dong chi tra (VND)
  status: BHXHClaimStatus;
  submittedBy?: string;
  department?: string;
  errorDetails?: string[];
  createdAt: string;
}

export interface BHXHClaim {
  id: string;
  patientCode: string;              // Ma benh nhan
  patientName: string;
  insuranceNumber: string;          // So the BHYT
  visitDate: string;                // Ngay kham
  diagnosis: string;                // Chan doan
  icdCode: string;                  // Ma ICD-10
  department: string;               // Khoa
  totalCost: number;                // Tong chi phi
  bhxhCost: number;                 // BHXH chi tra
  patientCost: number;              // BN dong chi tra
  status: BHXHClaimStatus;
  validationErrors?: string[];
  rejectionReason?: string;
  batchId?: string;
  xmlData?: string;
  createdAt: string;
}

// ============================================================
// HL7 Message
// ============================================================

export interface HL7Message {
  id: string;
  messageType: string;              // ADT^A01, ORM^O01, ORU^R01
  messageControlId: string;
  sendingApplication: string;
  receivingApplication: string;
  direction: MessageDirection;
  status: MessageStatus;
  rawMessage: string;
  parsedSegments?: Record<string, string>;
  createdAt: string;
}

// ============================================================
// FHIR Resource
// ============================================================

export type FHIRResourceType =
  | 'Patient'
  | 'Encounter'
  | 'Observation'
  | 'MedicationRequest'
  | 'DiagnosticReport'
  | 'Condition'
  | 'AllergyIntolerance'
  | 'Procedure'
  | 'Bundle';

export interface FHIRResource {
  id: string;
  resourceType: FHIRResourceType;
  resourceId: string;
  version: string;
  status: string;
  lastUpdated: string;
  content: string;                  // JSON content
}

// ============================================================
// API Key Management
// ============================================================

export type APIKeyStatus = 'active' | 'revoked' | 'expired';

export interface APIKey {
  id: string;
  name: string;
  keyPrefix: string;                // Hien thi 8 ky tu dau: "sk_prod_..."
  fullKey?: string;                 // Chi hien thi 1 lan khi tao
  status: APIKeyStatus;
  permissions: string[];
  createdBy: string;
  createdAt: string;
  expiresAt?: string;
  lastUsedAt?: string;
  usageCount: number;
  rateLimit: number;                // requests per minute
  description?: string;
}

// ============================================================
// Webhook Configuration
// ============================================================

export type WebhookStatus = 'active' | 'inactive' | 'failing';

export type WebhookEvent =
  | 'patient.created'
  | 'patient.updated'
  | 'encounter.created'
  | 'encounter.completed'
  | 'lab_result.ready'
  | 'prescription.created'
  | 'billing.invoice_created'
  | 'appointment.created'
  | 'appointment.cancelled';

export interface WebhookConfig {
  id: string;
  name: string;
  url: string;
  secret?: string;                  // HMAC secret
  status: WebhookStatus;
  events: WebhookEvent[];
  headers?: Record<string, string>;
  retryPolicy: {
    maxRetries: number;
    retryInterval: number;          // seconds
  };
  lastDeliveryAt?: string;
  lastDeliveryStatus?: number;      // HTTP status
  successCount: number;
  failureCount: number;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

// ============================================================
// Data Mapping
// ============================================================

export type MappingFieldType = 'string' | 'number' | 'date' | 'boolean' | 'code' | 'reference';

export interface MappingField {
  id: string;
  sourceField: string;
  sourceType: MappingFieldType;
  targetField: string;
  targetType: MappingFieldType;
  transformation?: string;          // VD: "toUpperCase", "formatDate"
  isRequired: boolean;
  defaultValue?: string;
}

export interface DataMapping {
  id: string;
  name: string;
  sourceSystem: string;
  targetSystem: string;
  fields: MappingField[];
  isActive: boolean;
  version: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

// ============================================================
// Dashboard KPIs
// ============================================================

export interface IntegrationDashboardKPIs {
  activeEndpoints: number;
  degradedEndpoints: number;
  downEndpoints: number;
  todayMessages: number;
  messageTrend: number;             // % so voi hom qua
  successRate: number;              // %
  dlqCount: number;                 // Dead Letter Queue
  bhxhPending: number;
  bhxhSubmitted: number;
  bhxhAccepted: number;
  bhxhRejected: number;
}

// ============================================================
// Throughput Data Point (for charts)
// ============================================================

export interface ThroughputDataPoint {
  time: string;                     // "00:00", "01:00", ...
  bhxh: number;
  lis: number;
  pacs: number;
  sms: number;
  email: number;
  payment: number;
  total: number;
}

export interface ErrorRateDataPoint {
  time: string;
  rate: number;                     // % error
  threshold: number;                // 5%
}
