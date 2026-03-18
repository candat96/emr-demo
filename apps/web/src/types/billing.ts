// ============================================================
// Module 07: Thanh toan & Hoa don — Type Definitions
// Billing & Invoice
// ============================================================

// ============================================================
// Invoice
// ============================================================

export type InvoiceStatus =
  | 'draft'          // Nhap
  | 'pending'        // Cho thanh toan
  | 'paid'           // Da thanh toan
  | 'partially_paid' // Thanh toan mot phan
  | 'refunded'       // Da hoan tra
  | 'cancelled';     // Da huy

export type EncounterType = 'OPD' | 'IPD' | 'ER';

export type ServiceCategory =
  | 'consultation'   // Kham benh
  | 'laboratory'     // Xet nghiem
  | 'imaging'        // CDHA
  | 'procedure'      // Thu thuat
  | 'surgery'        // Phau thuat
  | 'bed'            // Giuong benh
  | 'nursing'        // Dieu duong
  | 'supply'         // Vat tu
  | 'drug'           // Thuoc
  | 'other';         // Khac

export interface InvoiceItem {
  id: string;
  serviceCode: string;
  serviceName: string;
  serviceCategory: ServiceCategory;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  bhytCovered: boolean;
  bhytRate: number;       // 0-100 (%)
  bhytAmount: number;     // So tien BHYT chi tra
  patientAmount: number;  // So tien BN phai tra
  unit: string;           // Don vi tinh
  notes?: string;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;       // INV-20260318-0001
  patientId: string;
  patientName: string;
  patientMrn: string;
  patientAge: number;
  patientGender: 'male' | 'female' | 'other';
  patientPhone: string;
  encounterId: string;
  encounterType: EncounterType;
  departmentName: string;
  doctorName: string;
  diagnosisCode: string;       // ICD-10
  diagnosisName: string;
  hasBhyt: boolean;
  bhytCardNumber?: string;
  bhytLevel?: string;          // Dung tuyen / Trai tuyen
  bhytRate?: number;           // 80%, 95%, 100%
  items: InvoiceItem[];
  totalAmount: number;         // Tong truoc giam gia
  discountAmount: number;      // Giam gia
  taxAmount: number;           // Thue
  bhytTotalAmount: number;     // Tong BHYT chi tra
  patientTotalAmount: number;  // Tong BN phai tra
  depositAmount: number;       // Tam ung
  remainingAmount: number;     // Con phai tra
  status: InvoiceStatus;
  payments: Payment[];
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  paidAt?: string;
  cancelledAt?: string;
  cancelReason?: string;
}

// ============================================================
// Payment
// ============================================================

export type PaymentMethod =
  | 'cash'       // Tien mat
  | 'card'       // The ATM/Visa/MC
  | 'transfer'   // Chuyen khoan
  | 'qr_code'    // QR Pay (VietQR)
  | 'momo'       // Vi MoMo
  | 'vnpay'      // Vi VNPay
  | 'zalopay';   // Vi ZaloPay

export type PaymentStatus =
  | 'pending'    // Cho xu ly
  | 'completed'  // Thanh cong
  | 'failed'     // That bai
  | 'refunded';  // Da hoan

export interface Payment {
  id: string;
  invoiceId: string;
  amount: number;
  method: PaymentMethod;
  status: PaymentStatus;
  transactionId?: string;
  referenceNumber?: string;
  cashGiven?: number;        // Tien khach dua (tien mat)
  cashChange?: number;       // Tien thua
  paidAt: string;
  paidBy: string;
  notes?: string;
}

// ============================================================
// BHXH Claim
// ============================================================

export type BHXHClaimStatus =
  | 'draft'       // Nhap
  | 'submitted'   // Da gui
  | 'accepted'    // Da chap nhan
  | 'rejected'    // Tu choi
  | 'paid';       // Da thanh toan

export interface BHXHClaimItem {
  id: string;
  invoiceId: string;
  invoiceNumber: string;
  patientName: string;
  patientMrn: string;
  bhytCardNumber: string;
  diagnosisCode: string;
  diagnosisName: string;
  serviceName: string;
  serviceCode: string;
  amount: number;
  bhytAmount: number;
  hasError: boolean;
  errorMessage?: string;
}

export interface BHXHClaim {
  id: string;
  claimCode: string;        // CLM-2026-03
  period: string;            // T03/2026
  totalInvoices: number;
  totalAmount: number;       // Tong gia tri de nghi
  approvedAmount?: number;   // Gia tri duoc duyet
  rejectedAmount?: number;
  status: BHXHClaimStatus;
  submittedAt?: string;
  reviewedAt?: string;
  paidAt?: string;
  items: BHXHClaimItem[];
  errorCount: number;
  rejectionReason?: string;
  createdAt: string;
  createdBy: string;
}

// ============================================================
// Deposit (Tam ung)
// ============================================================

export interface Deposit {
  id: string;
  depositNumber: string;
  patientId: string;
  patientName: string;
  patientMrn: string;
  encounterId: string;
  amount: number;
  estimatedTotal: number;
  paymentMethod: PaymentMethod;
  status: 'active' | 'applied' | 'refunded';
  createdAt: string;
  createdBy: string;
  notes?: string;
}

// ============================================================
// Price List
// ============================================================

export type PriceListTargetGroup =
  | 'bhyt'              // BHYT
  | 'service'           // Dich vu (tu tra)
  | 'vip'               // VIP
  | 'international'     // Quoc te
  | 'internal';         // Noi bo (nhan vien BV)

export interface PriceListItem {
  id: string;
  serviceCode: string;
  serviceName: string;
  serviceCategory: ServiceCategory;
  unit: string;
  unitPrice: number;
  bhytPrice?: number;
  bhytCopayRate?: number;
  isActive: boolean;
}

export interface PriceList {
  id: string;
  name: string;
  targetGroup: PriceListTargetGroup;
  effectiveDate: string;
  expiryDate?: string;
  status: 'draft' | 'active' | 'expired';
  items: PriceListItem[];
  createdAt: string;
  createdBy: string;
}

// ============================================================
// Daily Close (Chot so cuoi ngay)
// ============================================================

export interface DailyClose {
  id: string;
  date: string;
  shiftName: string;           // Ca sang / Ca chieu
  cashierName: string;
  totalInvoices: number;
  totalRevenue: number;
  cashAmount: number;
  cardAmount: number;
  transferAmount: number;
  eWalletAmount: number;
  qrAmount: number;
  bhytAmount: number;
  refundAmount: number;
  discountAmount: number;
  status: 'open' | 'closed' | 'verified';
  closedAt?: string;
  verifiedBy?: string;
  verifiedAt?: string;
  notes?: string;
}

// ============================================================
// Revenue Report
// ============================================================

export interface RevenueByDay {
  date: string;
  revenue: number;
  invoiceCount: number;
}

export interface RevenueByService {
  serviceName: string;
  serviceCategory: ServiceCategory;
  revenue: number;
  count: number;
}

export interface RevenueByPaymentMethod {
  method: PaymentMethod;
  amount: number;
  count: number;
  percentage: number;
}
