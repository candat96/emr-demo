// ============================================================
// Mock Data: Invoices, Payments, BHXH Claims — Billing Module
// 20+ invoices with Vietnamese service names
// ============================================================

import type {
  Invoice,
  InvoiceItem,
  Payment,
  PaymentMethod,
  BHXHClaim,
  ServiceCategory,
  RevenueByDay,
  RevenueByService,
  RevenueByPaymentMethod,
} from '@/types/billing';

// Helper: invoice item
function item(
  id: string,
  serviceCode: string,
  serviceName: string,
  serviceCategory: ServiceCategory,
  quantity: number,
  unitPrice: number,
  unit: string,
  bhytCovered: boolean,
  bhytRate: number
): InvoiceItem {
  const totalPrice = quantity * unitPrice;
  const bhytAmount = bhytCovered ? Math.round(totalPrice * bhytRate / 100) : 0;
  const patientAmount = totalPrice - bhytAmount;
  return { id, serviceCode, serviceName, serviceCategory, quantity, unitPrice, totalPrice, bhytCovered, bhytRate, bhytAmount, patientAmount, unit };
}

// Helper: payment
function pay(
  id: string,
  invoiceId: string,
  amount: number,
  method: PaymentMethod,
  paidAt: string,
  extras: Partial<Payment> = {}
): Payment {
  return { id, invoiceId, amount, method, status: 'completed', paidAt, paidBy: 'Thu ng\u00e2n Nguy\u1ec5n Th\u1ecb B\u00ecnh', ...extras };
}

// ============================================================
// Mock Invoices
// ============================================================

export const mockInvoices: Invoice[] = [
  // === 1. Paid, cash, BHYT ===
  {
    id: 'inv-001',
    invoiceNumber: 'INV-20260318-0001',
    patientId: 'p001', patientName: 'Nguy\u1ec5n V\u0103n An', patientMrn: 'BN-20260115-0001', patientAge: 41, patientGender: 'male', patientPhone: '0901234567',
    encounterId: 'enc-001', encounterType: 'OPD', departmentName: 'N\u1ed9i t\u1ed5ng qu\u00e1t', doctorName: 'BS. Tr\u1ea7n V\u0103n Minh',
    diagnosisCode: 'J06.9', diagnosisName: 'Nhi\u1ec5m tr\u00f9ng h\u00f4 h\u1ea5p tr\u00ean',
    hasBhyt: true, bhytCardNumber: 'DN4012345678901', bhytLevel: '\u0110\u00fang tuy\u1ebfn', bhytRate: 80,
    items: [
      item('it-001', 'KB-001', 'Kh\u00e1m n\u1ed9i t\u1ed5ng qu\u00e1t', 'consultation', 1, 150000, 'L\u1ea7n', true, 80),
      item('it-002', 'XN-001', 'X\u00e9t nghi\u1ec7m m\u00e1u t\u1ed5ng qu\u00e1t', 'laboratory', 1, 120000, 'L\u1ea7n', true, 80),
      item('it-003', 'CDHA-001', 'X-quang ng\u1ef1c th\u1eb3ng', 'imaging', 1, 200000, 'Phim', true, 80),
      item('it-004', 'TH-001', 'Paracetamol 500mg', 'drug', 30, 2000, 'Vi\u00ean', true, 80),
    ],
    totalAmount: 530000, discountAmount: 0, taxAmount: 0, bhytTotalAmount: 424000, patientTotalAmount: 106000, depositAmount: 0, remainingAmount: 0,
    status: 'paid',
    payments: [pay('pay-001', 'inv-001', 106000, 'cash', '2026-03-18T08:35:00', { cashGiven: 200000, cashChange: 94000, transactionId: 'TXN-20260318-001' })],
    createdAt: '2026-03-18T08:15:00', updatedAt: '2026-03-18T08:35:00', createdBy: 'Thu ng\u00e2n Nguy\u1ec5n Th\u1ecb B\u00ecnh', paidAt: '2026-03-18T08:35:00',
  },
  // === 2. Paid, card ===
  {
    id: 'inv-002',
    invoiceNumber: 'INV-20260318-0002',
    patientId: 'p002', patientName: 'Tr\u1ea7n Th\u1ecb B\u00edch Ng\u1ecdc', patientMrn: 'BN-20260115-0002', patientAge: 35, patientGender: 'female', patientPhone: '0912345678',
    encounterId: 'enc-002', encounterType: 'OPD', departmentName: 'Tim m\u1ea1ch', doctorName: 'BS. L\u00ea Ho\u00e0ng Nam',
    diagnosisCode: 'I10', diagnosisName: 'T\u0103ng huy\u1ebft \u00e1p v\u00f4 c\u0103n nguy\u00ean ph\u00e1t',
    hasBhyt: true, bhytCardNumber: 'HN2012345678902', bhytLevel: '\u0110\u00fang tuy\u1ebfn', bhytRate: 80,
    items: [
      item('it-010', 'KB-002', 'Kh\u00e1m chuy\u00ean khoa tim m\u1ea1ch', 'consultation', 1, 200000, 'L\u1ea7n', true, 80),
      item('it-011', 'CDHA-010', '\u0110i\u1ec7n t\u00e2m \u0111\u1ed3 (ECG)', 'imaging', 1, 100000, 'L\u1ea7n', true, 80),
      item('it-012', 'XN-002', 'X\u00e9t nghi\u1ec7m sinh h\u00f3a m\u00e1u', 'laboratory', 1, 250000, 'L\u1ea7n', true, 80),
      item('it-013', 'TH-003', 'Amlodipine 5mg', 'drug', 30, 3500, 'Vi\u00ean', true, 80),
      item('it-014', 'TH-008', 'Atorvastatin 20mg', 'drug', 30, 6000, 'Vi\u00ean', true, 80),
    ],
    totalAmount: 835000, discountAmount: 0, taxAmount: 0, bhytTotalAmount: 668000, patientTotalAmount: 167000, depositAmount: 0, remainingAmount: 0,
    status: 'paid',
    payments: [pay('pay-002', 'inv-002', 167000, 'card', '2026-03-18T09:10:00', { transactionId: 'TXN-20260318-002', referenceNumber: 'POS-88001234' })],
    createdAt: '2026-03-18T08:45:00', updatedAt: '2026-03-18T09:10:00', createdBy: 'Thu ng\u00e2n Nguy\u1ec5n Th\u1ecb B\u00ecnh', paidAt: '2026-03-18T09:10:00',
  },
  // === 3. Pending, BHYT ===
  {
    id: 'inv-003',
    invoiceNumber: 'INV-20260318-0003',
    patientId: 'p003', patientName: 'L\u00ea V\u0103n C\u01b0\u1eddng', patientMrn: 'BN-20260115-0003', patientAge: 62, patientGender: 'male', patientPhone: '0923456789',
    encounterId: 'enc-003', encounterType: 'OPD', departmentName: 'N\u1ed9i ti\u1ebft', doctorName: 'BS. Ph\u1ea1m Th\u1ecb H\u01b0\u01a1ng',
    diagnosisCode: 'E11.9', diagnosisName: '\u0110\u00e1i th\u00e1o \u0111\u01b0\u1eddng type 2',
    hasBhyt: true, bhytCardNumber: 'HN2012345678903', bhytLevel: '\u0110\u00fang tuy\u1ebfn', bhytRate: 80,
    items: [
      item('it-020', 'KB-001', 'Kh\u00e1m n\u1ed9i t\u1ed5ng qu\u00e1t', 'consultation', 1, 150000, 'L\u1ea7n', true, 80),
      item('it-021', 'XN-003', 'X\u00e9t nghi\u1ec7m \u0111\u01b0\u1eddng huy\u1ebft', 'laboratory', 1, 50000, 'L\u1ea7n', true, 80),
      item('it-022', 'XN-004', 'X\u00e9t nghi\u1ec7m HbA1c', 'laboratory', 1, 180000, 'L\u1ea7n', true, 80),
      item('it-023', 'TH-005', 'Metformin 500mg', 'drug', 60, 2500, 'Vi\u00ean', true, 80),
    ],
    totalAmount: 530000, discountAmount: 0, taxAmount: 0, bhytTotalAmount: 424000, patientTotalAmount: 106000, depositAmount: 0, remainingAmount: 106000,
    status: 'pending',
    payments: [],
    createdAt: '2026-03-18T09:20:00', updatedAt: '2026-03-18T09:20:00', createdBy: 'H\u1ec7 th\u1ed1ng',
  },
  // === 4. Pending, no BHYT ===
  {
    id: 'inv-004',
    invoiceNumber: 'INV-20260318-0004',
    patientId: 'p004', patientName: 'Nguy\u1ec5n Th\u1ecb Di\u1ec7u Linh', patientMrn: 'BN-20260115-0004', patientAge: 28, patientGender: 'female', patientPhone: '0934567890',
    encounterId: 'enc-004', encounterType: 'OPD', departmentName: 'Da li\u1ec5u', doctorName: 'BS. V\u00f5 Minh Tu\u1ea5n',
    diagnosisCode: 'L20.9', diagnosisName: 'Vi\u00eam da c\u01a1 \u0111\u1ecba',
    hasBhyt: false,
    items: [
      item('it-030', 'KB-004', 'Kh\u00e1m chuy\u00ean khoa da li\u1ec5u', 'consultation', 1, 180000, 'L\u1ea7n', false, 0),
      item('it-031', 'XN-001', 'X\u00e9t nghi\u1ec7m m\u00e1u t\u1ed5ng qu\u00e1t', 'laboratory', 1, 120000, 'L\u1ea7n', false, 0),
    ],
    totalAmount: 300000, discountAmount: 0, taxAmount: 0, bhytTotalAmount: 0, patientTotalAmount: 300000, depositAmount: 0, remainingAmount: 300000,
    status: 'pending',
    payments: [],
    createdAt: '2026-03-18T09:45:00', updatedAt: '2026-03-18T09:45:00', createdBy: 'H\u1ec7 th\u1ed1ng',
  },
  // === 5. Paid, QR code ===
  {
    id: 'inv-005',
    invoiceNumber: 'INV-20260318-0005',
    patientId: 'p005', patientName: 'Ho\u00e0ng V\u0103n D\u0169ng', patientMrn: 'BN-20260115-0005', patientAge: 50, patientGender: 'male', patientPhone: '0945678901',
    encounterId: 'enc-005', encounterType: 'OPD', departmentName: 'Ti\u00eau h\u00f3a', doctorName: 'BS. \u0110\u1ed7 Quang H\u01b0ng',
    diagnosisCode: 'K29.0', diagnosisName: 'Vi\u00eam d\u1ea1 d\u00e0y c\u1ea5p',
    hasBhyt: true, bhytCardNumber: 'DN4012345678905', bhytLevel: '\u0110\u00fang tuy\u1ebfn', bhytRate: 80,
    items: [
      item('it-040', 'KB-001', 'Kh\u00e1m n\u1ed9i t\u1ed5ng qu\u00e1t', 'consultation', 1, 150000, 'L\u1ea7n', true, 80),
      item('it-041', 'CDHA-011', 'N\u1ed9i soi d\u1ea1 d\u00e0y', 'imaging', 1, 800000, 'L\u1ea7n', true, 80),
      item('it-042', 'XN-002', 'X\u00e9t nghi\u1ec7m sinh h\u00f3a m\u00e1u', 'laboratory', 1, 250000, 'L\u1ea7n', true, 80),
      item('it-043', 'TH-007', 'Omeprazole 20mg', 'drug', 30, 5000, 'Vi\u00ean', true, 80),
    ],
    totalAmount: 1350000, discountAmount: 0, taxAmount: 0, bhytTotalAmount: 1080000, patientTotalAmount: 270000, depositAmount: 0, remainingAmount: 0,
    status: 'paid',
    payments: [pay('pay-005', 'inv-005', 270000, 'qr_code', '2026-03-18T10:05:00', { transactionId: 'TXN-20260318-005', referenceNumber: 'VQR-99005678' })],
    createdAt: '2026-03-18T09:30:00', updatedAt: '2026-03-18T10:05:00', createdBy: 'Thu ng\u00e2n Nguy\u1ec5n Th\u1ecb B\u00ecnh', paidAt: '2026-03-18T10:05:00',
  },
  // === 6. Paid, MoMo ===
  {
    id: 'inv-006',
    invoiceNumber: 'INV-20260318-0006',
    patientId: 'p006', patientName: 'V\u00f5 Th\u1ecb Mai Ph\u01b0\u01a1ng', patientMrn: 'BN-20260115-0006', patientAge: 33, patientGender: 'female', patientPhone: '0956789012',
    encounterId: 'enc-006', encounterType: 'OPD', departmentName: 'S\u1ea3n ph\u1ee5 khoa', doctorName: 'BS. Nguy\u1ec5n Th\u1ecb Thanh Th\u1ea3o',
    diagnosisCode: 'O80', diagnosisName: 'Kh\u00e1m thai \u0111\u1ecbnh k\u1ef3',
    hasBhyt: true, bhytCardNumber: 'HN2012345678906', bhytLevel: '\u0110\u00fang tuy\u1ebfn', bhytRate: 100,
    items: [
      item('it-050', 'KB-005', 'Kh\u00e1m s\u1ea3n ph\u1ee5 khoa', 'consultation', 1, 180000, 'L\u1ea7n', true, 100),
      item('it-051', 'CDHA-003', 'Si\u00eau \u00e2m b\u1ee5ng t\u1ed5ng qu\u00e1t', 'imaging', 1, 350000, 'L\u1ea7n', true, 100),
      item('it-052', 'XN-001', 'X\u00e9t nghi\u1ec7m m\u00e1u t\u1ed5ng qu\u00e1t', 'laboratory', 1, 120000, 'L\u1ea7n', true, 100),
    ],
    totalAmount: 650000, discountAmount: 0, taxAmount: 0, bhytTotalAmount: 650000, patientTotalAmount: 0, depositAmount: 0, remainingAmount: 0,
    status: 'paid',
    payments: [],
    createdAt: '2026-03-18T10:15:00', updatedAt: '2026-03-18T10:30:00', createdBy: 'H\u1ec7 th\u1ed1ng', paidAt: '2026-03-18T10:30:00',
  },
  // === 7. Partially paid ===
  {
    id: 'inv-007',
    invoiceNumber: 'INV-20260318-0007',
    patientId: 'p007', patientName: 'B\u00f9i Xu\u00e2n Tr\u01b0\u1eddng', patientMrn: 'BN-20260115-0007', patientAge: 55, patientGender: 'male', patientPhone: '0967890123',
    encounterId: 'enc-007', encounterType: 'IPD', departmentName: 'Ngo\u1ea1i t\u1ed5ng h\u1ee3p', doctorName: 'BS. L\u01b0u V\u0103n S\u01a1n',
    diagnosisCode: 'K35.9', diagnosisName: 'Vi\u00eam ru\u1ed9t th\u1eeba c\u1ea5p',
    hasBhyt: true, bhytCardNumber: 'DN4012345678907', bhytLevel: '\u0110\u00fang tuy\u1ebfn', bhytRate: 80,
    items: [
      item('it-060', 'KB-007', 'Kh\u00e1m c\u1ea5p c\u1ee9u', 'consultation', 1, 300000, 'L\u1ea7n', true, 80),
      item('it-061', 'XN-001', 'X\u00e9t nghi\u1ec7m m\u00e1u t\u1ed5ng qu\u00e1t', 'laboratory', 1, 120000, 'L\u1ea7n', true, 80),
      item('it-062', 'CDHA-003', 'Si\u00eau \u00e2m b\u1ee5ng t\u1ed5ng qu\u00e1t', 'imaging', 1, 350000, 'L\u1ea7n', true, 80),
      item('it-063', 'GB-001', 'Gi\u01b0\u1eddng n\u1ed9i tr\u00fa th\u01b0\u1eddng', 'bed', 3, 300000, 'Ng\u00e0y', true, 80),
      item('it-064', 'TT-001', 'Ti\u00eam tr\u1ea5m kh\u1edbp', 'procedure', 1, 500000, 'L\u1ea7n', true, 80),
    ],
    totalAmount: 2170000, discountAmount: 0, taxAmount: 0, bhytTotalAmount: 1736000, patientTotalAmount: 434000, depositAmount: 200000, remainingAmount: 134000,
    status: 'partially_paid',
    payments: [pay('pay-007', 'inv-007', 200000, 'cash', '2026-03-18T07:00:00', { transactionId: 'TXN-20260318-007' })],
    createdAt: '2026-03-18T06:30:00', updatedAt: '2026-03-18T07:00:00', createdBy: 'H\u1ec7 th\u1ed1ng',
  },
  // === 8. Cancelled ===
  {
    id: 'inv-008',
    invoiceNumber: 'INV-20260318-0008',
    patientId: 'p008', patientName: '\u0110\u1eb7ng Th\u1ecb H\u1ea3i Y\u1ebfn', patientMrn: 'BN-20260115-0008', patientAge: 45, patientGender: 'female', patientPhone: '0978901234',
    encounterId: 'enc-008', encounterType: 'OPD', departmentName: 'M\u1eaft', doctorName: 'BS. Nguy\u1ec5n \u0110\u1ee9c Thi\u1ec7n',
    diagnosisCode: 'H52.1', diagnosisName: 'C\u1eadn th\u1ecb',
    hasBhyt: false,
    items: [
      item('it-070', 'KB-001', 'Kh\u00e1m n\u1ed9i t\u1ed5ng qu\u00e1t', 'consultation', 1, 150000, 'L\u1ea7n', false, 0),
    ],
    totalAmount: 150000, discountAmount: 0, taxAmount: 0, bhytTotalAmount: 0, patientTotalAmount: 150000, depositAmount: 0, remainingAmount: 150000,
    status: 'cancelled',
    payments: [],
    createdAt: '2026-03-18T08:00:00', updatedAt: '2026-03-18T08:30:00', createdBy: 'H\u1ec7 th\u1ed1ng',
    cancelledAt: '2026-03-18T08:30:00', cancelReason: 'B\u1ec7nh nh\u00e2n hu\u1ef7 kh\u00e1m',
  },
  // === 9. Refunded ===
  {
    id: 'inv-009',
    invoiceNumber: 'INV-20260317-0015',
    patientId: 'p009', patientName: 'Nguy\u1ec5n Minh Tu\u1ea5n', patientMrn: 'BN-20260115-0009', patientAge: 38, patientGender: 'male', patientPhone: '0989012345',
    encounterId: 'enc-009', encounterType: 'OPD', departmentName: 'N\u1ed9i t\u1ed5ng qu\u00e1t', doctorName: 'BS. Tr\u1ea7n V\u0103n Minh',
    diagnosisCode: 'J06.9', diagnosisName: 'Nhi\u1ec5m tr\u00f9ng h\u00f4 h\u1ea5p tr\u00ean',
    hasBhyt: false,
    items: [
      item('it-080', 'KB-001', 'Kh\u00e1m n\u1ed9i t\u1ed5ng qu\u00e1t', 'consultation', 1, 150000, 'L\u1ea7n', false, 0),
      item('it-081', 'XN-001', 'X\u00e9t nghi\u1ec7m m\u00e1u t\u1ed5ng qu\u00e1t', 'laboratory', 1, 120000, 'L\u1ea7n', false, 0),
    ],
    totalAmount: 270000, discountAmount: 0, taxAmount: 0, bhytTotalAmount: 0, patientTotalAmount: 270000, depositAmount: 0, remainingAmount: 0,
    status: 'refunded',
    payments: [pay('pay-009', 'inv-009', 270000, 'cash', '2026-03-17T14:00:00', { transactionId: 'TXN-20260317-015' })],
    createdAt: '2026-03-17T13:30:00', updatedAt: '2026-03-17T15:00:00', createdBy: 'Thu ng\u00e2n Nguy\u1ec5n Th\u1ecb B\u00ecnh', paidAt: '2026-03-17T14:00:00',
  },
  // === 10. Draft ===
  {
    id: 'inv-010',
    invoiceNumber: 'INV-20260318-0010',
    patientId: 'p010', patientName: 'Ph\u1ea1m H\u1eefu Ngh\u0129a', patientMrn: 'BN-20260115-0010', patientAge: 70, patientGender: 'male', patientPhone: '0990123456',
    encounterId: 'enc-010', encounterType: 'IPD', departmentName: 'N\u1ed9i tim m\u1ea1ch', doctorName: 'BS. L\u00ea Ho\u00e0ng Nam',
    diagnosisCode: 'I21.0', diagnosisName: 'Nh\u1ed3i m\u00e1u c\u01a1 tim c\u1ea5p',
    hasBhyt: true, bhytCardNumber: 'HN2012345678910', bhytLevel: '\u0110\u00fang tuy\u1ebfn', bhytRate: 80,
    items: [
      item('it-090', 'KB-007', 'Kh\u00e1m c\u1ea5p c\u1ee9u', 'consultation', 1, 300000, 'L\u1ea7n', true, 80),
      item('it-091', 'XN-010', 'X\u00e9t nghi\u1ec7m Troponin I', 'laboratory', 1, 350000, 'L\u1ea7n', true, 80),
      item('it-092', 'CDHA-010', '\u0110i\u1ec7n t\u00e2m \u0111\u1ed3 (ECG)', 'imaging', 1, 100000, 'L\u1ea7n', true, 80),
      item('it-093', 'CDHA-004', 'Si\u00eau \u00e2m tim', 'imaging', 1, 500000, 'L\u1ea7n', true, 80),
      item('it-094', 'GB-004', 'Gi\u01b0\u1eddng ICU', 'bed', 2, 2500000, 'Ng\u00e0y', true, 80),
      item('it-095', 'TH-009', 'Clopidogrel 75mg', 'drug', 30, 8000, 'Vi\u00ean', true, 80),
    ],
    totalAmount: 6490000, discountAmount: 0, taxAmount: 0, bhytTotalAmount: 5192000, patientTotalAmount: 1298000, depositAmount: 500000, remainingAmount: 798000,
    status: 'draft',
    payments: [pay('pay-010', 'inv-010', 500000, 'cash', '2026-03-18T06:00:00', { transactionId: 'TXN-20260318-010' })],
    createdAt: '2026-03-18T05:45:00', updatedAt: '2026-03-18T05:45:00', createdBy: 'H\u1ec7 th\u1ed1ng',
  },
  // === 11. Paid, transfer ===
  {
    id: 'inv-011',
    invoiceNumber: 'INV-20260318-0011',
    patientId: 'p011', patientName: 'Tr\u01b0\u01a1ng V\u0103n Ph\u00fac', patientMrn: 'BN-20260115-0011', patientAge: 48, patientGender: 'male', patientPhone: '0901112233',
    encounterId: 'enc-011', encounterType: 'OPD', departmentName: 'C\u01a1 x\u01b0\u01a1ng kh\u1edbp', doctorName: 'BS. Ph\u1ea1m Th\u1ecb H\u01b0\u01a1ng',
    diagnosisCode: 'M54.5', diagnosisName: '\u0110au th\u1eaft l\u01b0ng',
    hasBhyt: true, bhytCardNumber: 'DN4012345678911', bhytLevel: '\u0110\u00fang tuy\u1ebfn', bhytRate: 80,
    items: [
      item('it-100', 'KB-001', 'Kh\u00e1m n\u1ed9i t\u1ed5ng qu\u00e1t', 'consultation', 1, 150000, 'L\u1ea7n', true, 80),
      item('it-101', 'CDHA-002', 'X-quang c\u1ed9t s\u1ed1ng', 'imaging', 1, 250000, 'Phim', true, 80),
      item('it-102', 'CDHA-009', 'MRI c\u1ed9t s\u1ed1ng', 'imaging', 1, 3500000, 'L\u1ea7n', true, 80),
      item('it-103', 'DV-002', 'V\u1eadt l\u00fd tr\u1ecb li\u1ec7u', 'other', 5, 250000, 'Bu\u1ed5i', true, 80),
    ],
    totalAmount: 5150000, discountAmount: 0, taxAmount: 0, bhytTotalAmount: 4120000, patientTotalAmount: 1030000, depositAmount: 0, remainingAmount: 0,
    status: 'paid',
    payments: [pay('pay-011', 'inv-011', 1030000, 'transfer', '2026-03-18T10:45:00', { transactionId: 'TXN-20260318-011', referenceNumber: 'VCB-12345678' })],
    createdAt: '2026-03-18T10:00:00', updatedAt: '2026-03-18T10:45:00', createdBy: 'Thu ng\u00e2n Nguy\u1ec5n Th\u1ecb B\u00ecnh', paidAt: '2026-03-18T10:45:00',
  },
  // === 12-20: Additional invoices for variety ===
  {
    id: 'inv-012', invoiceNumber: 'INV-20260318-0012',
    patientId: 'p012', patientName: 'Nguy\u1ec5n Th\u1ecb H\u1ea1nh', patientMrn: 'BN-20260115-0012', patientAge: 29, patientGender: 'female', patientPhone: '0912223344',
    encounterId: 'enc-012', encounterType: 'OPD', departmentName: 'Nhi', doctorName: 'BS. V\u00f5 Minh Tu\u1ea5n',
    diagnosisCode: 'J20.9', diagnosisName: 'Vi\u00eam ph\u1ebf qu\u1ea3n c\u1ea5p',
    hasBhyt: true, bhytCardNumber: 'HN2012345678912', bhytLevel: '\u0110\u00fang tuy\u1ebfn', bhytRate: 100,
    items: [
      item('it-110', 'KB-006', 'Kh\u00e1m nhi khoa', 'consultation', 1, 160000, 'L\u1ea7n', true, 100),
      item('it-111', 'XN-001', 'X\u00e9t nghi\u1ec7m m\u00e1u t\u1ed5ng qu\u00e1t', 'laboratory', 1, 120000, 'L\u1ea7n', true, 100),
      item('it-112', 'CDHA-001', 'X-quang ng\u1ef1c th\u1eb3ng', 'imaging', 1, 200000, 'Phim', true, 100),
    ],
    totalAmount: 480000, discountAmount: 0, taxAmount: 0, bhytTotalAmount: 480000, patientTotalAmount: 0, depositAmount: 0, remainingAmount: 0,
    status: 'paid', payments: [],
    createdAt: '2026-03-18T11:00:00', updatedAt: '2026-03-18T11:15:00', createdBy: 'H\u1ec7 th\u1ed1ng', paidAt: '2026-03-18T11:15:00',
  },
  {
    id: 'inv-013', invoiceNumber: 'INV-20260318-0013',
    patientId: 'p013', patientName: 'L\u00ea Th\u1ecb Thanh Huy\u1ec1n', patientMrn: 'BN-20260115-0013', patientAge: 42, patientGender: 'female', patientPhone: '0923334455',
    encounterId: 'enc-013', encounterType: 'OPD', departmentName: 'Th\u1ea7n kinh', doctorName: 'BS. \u0110\u1ed7 Quang H\u01b0ng',
    diagnosisCode: 'G43.9', diagnosisName: '\u0110au n\u1eeda \u0111\u1ea7u',
    hasBhyt: false,
    items: [
      item('it-120', 'KB-003', 'Kh\u00e1m chuy\u00ean khoa th\u1ea7n kinh', 'consultation', 1, 200000, 'L\u1ea7n', false, 0),
      item('it-121', 'CDHA-006', 'CT Scanner s\u1ecd n\u00e3o', 'imaging', 1, 1500000, 'L\u1ea7n', false, 0),
    ],
    totalAmount: 1700000, discountAmount: 0, taxAmount: 0, bhytTotalAmount: 0, patientTotalAmount: 1700000, depositAmount: 0, remainingAmount: 1700000,
    status: 'pending', payments: [],
    createdAt: '2026-03-18T11:30:00', updatedAt: '2026-03-18T11:30:00', createdBy: 'H\u1ec7 th\u1ed1ng',
  },
  {
    id: 'inv-014', invoiceNumber: 'INV-20260318-0014',
    patientId: 'p014', patientName: 'Ho\u00e0ng Minh \u0110\u1ee9c', patientMrn: 'BN-20260115-0014', patientAge: 60, patientGender: 'male', patientPhone: '0934445566',
    encounterId: 'enc-014', encounterType: 'OPD', departmentName: 'N\u1ed9i ti\u1ebft', doctorName: 'BS. Ph\u1ea1m Th\u1ecb H\u01b0\u01a1ng',
    diagnosisCode: 'E78.5', diagnosisName: 'R\u1ed1i lo\u1ea1n lipid m\u00e1u',
    hasBhyt: true, bhytCardNumber: 'DN4012345678914', bhytLevel: '\u0110\u00fang tuy\u1ebfn', bhytRate: 80,
    items: [
      item('it-130', 'KB-001', 'Kh\u00e1m n\u1ed9i t\u1ed5ng qu\u00e1t', 'consultation', 1, 150000, 'L\u1ea7n', true, 80),
      item('it-131', 'XN-008', 'X\u00e9t nghi\u1ec7m lipid m\u00e1u', 'laboratory', 1, 220000, 'L\u1ea7n', true, 80),
      item('it-132', 'TH-008', 'Atorvastatin 20mg', 'drug', 30, 6000, 'Vi\u00ean', true, 80),
    ],
    totalAmount: 550000, discountAmount: 0, taxAmount: 0, bhytTotalAmount: 440000, patientTotalAmount: 110000, depositAmount: 0, remainingAmount: 0,
    status: 'paid',
    payments: [pay('pay-014', 'inv-014', 110000, 'cash', '2026-03-18T13:15:00', { transactionId: 'TXN-20260318-014', cashGiven: 200000, cashChange: 90000 })],
    createdAt: '2026-03-18T12:45:00', updatedAt: '2026-03-18T13:15:00', createdBy: 'Thu ng\u00e2n Nguy\u1ec5n Th\u1ecb B\u00ecnh', paidAt: '2026-03-18T13:15:00',
  },
  {
    id: 'inv-015', invoiceNumber: 'INV-20260318-0015',
    patientId: 'p015', patientName: 'V\u0169 Th\u1ecb Ng\u1ecdc Anh', patientMrn: 'BN-20260115-0015', patientAge: 25, patientGender: 'female', patientPhone: '0945556677',
    encounterId: 'enc-015', encounterType: 'OPD', departmentName: 'S\u1ea3n ph\u1ee5 khoa', doctorName: 'BS. Nguy\u1ec5n Th\u1ecb Thanh Th\u1ea3o',
    diagnosisCode: 'Z34.0', diagnosisName: 'Gi\u00e1m s\u00e1t thai k\u1ef3 b\u00ecnh th\u01b0\u1eddng',
    hasBhyt: true, bhytCardNumber: 'HN2012345678915', bhytLevel: '\u0110\u00fang tuy\u1ebfn', bhytRate: 100,
    items: [
      item('it-140', 'KB-005', 'Kh\u00e1m s\u1ea3n ph\u1ee5 khoa', 'consultation', 1, 180000, 'L\u1ea7n', true, 100),
      item('it-141', 'CDHA-003', 'Si\u00eau \u00e2m b\u1ee5ng t\u1ed5ng qu\u00e1t', 'imaging', 1, 350000, 'L\u1ea7n', true, 100),
    ],
    totalAmount: 530000, discountAmount: 0, taxAmount: 0, bhytTotalAmount: 530000, patientTotalAmount: 0, depositAmount: 0, remainingAmount: 0,
    status: 'paid', payments: [],
    createdAt: '2026-03-18T13:30:00', updatedAt: '2026-03-18T13:45:00', createdBy: 'H\u1ec7 th\u1ed1ng', paidAt: '2026-03-18T13:45:00',
  },
  {
    id: 'inv-016', invoiceNumber: 'INV-20260318-0016',
    patientId: 'p016', patientName: '\u0110o\u00e0n V\u0103n Kh\u1ea3i', patientMrn: 'BN-20260115-0016', patientAge: 58, patientGender: 'male', patientPhone: '0956667788',
    encounterId: 'enc-016', encounterType: 'ER', departmentName: 'C\u1ea5p c\u1ee9u', doctorName: 'BS. L\u01b0u V\u0103n S\u01a1n',
    diagnosisCode: 'I63.9', diagnosisName: '\u0110\u1ed9t qu\u1ef5 thi\u1ebfu m\u00e1u n\u00e3o',
    hasBhyt: true, bhytCardNumber: 'DN4012345678916', bhytLevel: '\u0110\u00fang tuy\u1ebfn', bhytRate: 80,
    items: [
      item('it-150', 'KB-007', 'Kh\u00e1m c\u1ea5p c\u1ee9u', 'consultation', 1, 300000, 'L\u1ea7n', true, 80),
      item('it-151', 'XN-001', 'X\u00e9t nghi\u1ec7m m\u00e1u t\u1ed5ng qu\u00e1t', 'laboratory', 1, 120000, 'L\u1ea7n', true, 80),
      item('it-152', 'XN-009', 'X\u00e9t nghi\u1ec7m \u0111\u00f4ng m\u00e1u', 'laboratory', 1, 200000, 'L\u1ea7n', true, 80),
      item('it-153', 'CDHA-006', 'CT Scanner s\u1ecd n\u00e3o', 'imaging', 1, 1500000, 'L\u1ea7n', true, 80),
      item('it-154', 'GB-004', 'Gi\u01b0\u1eddng ICU', 'bed', 1, 2500000, 'Ng\u00e0y', true, 80),
    ],
    totalAmount: 4620000, discountAmount: 0, taxAmount: 0, bhytTotalAmount: 3696000, patientTotalAmount: 924000, depositAmount: 0, remainingAmount: 924000,
    status: 'pending', payments: [],
    createdAt: '2026-03-18T14:00:00', updatedAt: '2026-03-18T14:00:00', createdBy: 'H\u1ec7 th\u1ed1ng',
  },
  {
    id: 'inv-017', invoiceNumber: 'INV-20260318-0017',
    patientId: 'p017', patientName: 'Phan Th\u1ecb M\u1ef9 Dung', patientMrn: 'BN-20260115-0017', patientAge: 32, patientGender: 'female', patientPhone: '0967778899',
    encounterId: 'enc-017', encounterType: 'OPD', departmentName: 'R\u0103ng h\u00e0m m\u1eb7t', doctorName: 'BS. Nguy\u1ec5n \u0110\u1ee9c Thi\u1ec7n',
    diagnosisCode: 'K02.1', diagnosisName: 'S\u00e2u r\u0103ng ng\u00e0',
    hasBhyt: false,
    items: [
      item('it-160', 'KB-001', 'Kh\u00e1m n\u1ed9i t\u1ed5ng qu\u00e1t', 'consultation', 1, 150000, 'L\u1ea7n', false, 0),
      item('it-161', 'CDHA-001', 'X-quang ng\u1ef1c th\u1eb3ng', 'imaging', 1, 200000, 'Phim', false, 0),
    ],
    totalAmount: 350000, discountAmount: 0, taxAmount: 0, bhytTotalAmount: 0, patientTotalAmount: 350000, depositAmount: 0, remainingAmount: 0,
    status: 'paid',
    payments: [pay('pay-017', 'inv-017', 350000, 'vnpay', '2026-03-18T14:30:00', { transactionId: 'TXN-20260318-017', referenceNumber: 'VNPAY-99887766' })],
    createdAt: '2026-03-18T14:10:00', updatedAt: '2026-03-18T14:30:00', createdBy: 'Thu ng\u00e2n Nguy\u1ec5n Th\u1ecb B\u00ecnh', paidAt: '2026-03-18T14:30:00',
  },
  {
    id: 'inv-018', invoiceNumber: 'INV-20260318-0018',
    patientId: 'p018', patientName: 'L\u00fd V\u0103n H\u1ea3i', patientMrn: 'BN-20260115-0018', patientAge: 45, patientGender: 'male', patientPhone: '0978889900',
    encounterId: 'enc-018', encounterType: 'OPD', departmentName: 'N\u1ed9i t\u1ed5ng qu\u00e1t', doctorName: 'BS. Tr\u1ea7n V\u0103n Minh',
    diagnosisCode: 'I10', diagnosisName: 'T\u0103ng huy\u1ebft \u00e1p',
    hasBhyt: true, bhytCardNumber: 'HN2012345678918', bhytLevel: 'Tr\u00e1i tuy\u1ebfn', bhytRate: 60,
    items: [
      item('it-170', 'KB-001', 'Kh\u00e1m n\u1ed9i t\u1ed5ng qu\u00e1t', 'consultation', 1, 150000, 'L\u1ea7n', true, 60),
      item('it-171', 'XN-002', 'X\u00e9t nghi\u1ec7m sinh h\u00f3a m\u00e1u', 'laboratory', 1, 250000, 'L\u1ea7n', true, 60),
      item('it-172', 'CDHA-010', '\u0110i\u1ec7n t\u00e2m \u0111\u1ed3 (ECG)', 'imaging', 1, 100000, 'L\u1ea7n', true, 60),
      item('it-173', 'TH-006', 'Losartan 50mg', 'drug', 30, 4000, 'Vi\u00ean', true, 60),
    ],
    totalAmount: 620000, discountAmount: 0, taxAmount: 0, bhytTotalAmount: 372000, patientTotalAmount: 248000, depositAmount: 0, remainingAmount: 248000,
    status: 'pending', payments: [],
    createdAt: '2026-03-18T15:00:00', updatedAt: '2026-03-18T15:00:00', createdBy: 'H\u1ec7 th\u1ed1ng',
  },
  {
    id: 'inv-019', invoiceNumber: 'INV-20260318-0019',
    patientId: 'p019', patientName: 'Cao Th\u1ecb B\u00edch Li\u00ean', patientMrn: 'BN-20260115-0019', patientAge: 55, patientGender: 'female', patientPhone: '0989990011',
    encounterId: 'enc-019', encounterType: 'OPD', departmentName: 'N\u1ed9i t\u1ed5ng qu\u00e1t', doctorName: 'BS. L\u00ea Ho\u00e0ng Nam',
    diagnosisCode: 'M81.0', diagnosisName: 'Lo\u00e3ng x\u01b0\u01a1ng sau m\u00e3n kinh',
    hasBhyt: true, bhytCardNumber: 'HN2012345678919', bhytLevel: '\u0110\u00fang tuy\u1ebfn', bhytRate: 95,
    items: [
      item('it-180', 'KB-001', 'Kh\u00e1m n\u1ed9i t\u1ed5ng qu\u00e1t', 'consultation', 1, 150000, 'L\u1ea7n', true, 95),
      item('it-181', 'XN-002', 'X\u00e9t nghi\u1ec7m sinh h\u00f3a m\u00e1u', 'laboratory', 1, 250000, 'L\u1ea7n', true, 95),
      item('it-182', 'CDHA-002', 'X-quang c\u1ed9t s\u1ed1ng', 'imaging', 1, 250000, 'Phim', true, 95),
    ],
    totalAmount: 650000, discountAmount: 0, taxAmount: 0, bhytTotalAmount: 617500, patientTotalAmount: 32500, depositAmount: 0, remainingAmount: 0,
    status: 'paid',
    payments: [pay('pay-019', 'inv-019', 32500, 'cash', '2026-03-18T15:30:00', { transactionId: 'TXN-20260318-019', cashGiven: 50000, cashChange: 17500 })],
    createdAt: '2026-03-18T15:10:00', updatedAt: '2026-03-18T15:30:00', createdBy: 'Thu ng\u00e2n Nguy\u1ec5n Th\u1ecb B\u00ecnh', paidAt: '2026-03-18T15:30:00',
  },
  {
    id: 'inv-020', invoiceNumber: 'INV-20260318-0020',
    patientId: 'p020', patientName: 'Tr\u1ecbnh V\u0103n Long', patientMrn: 'BN-20260115-0020', patientAge: 40, patientGender: 'male', patientPhone: '0990001122',
    encounterId: 'enc-020', encounterType: 'OPD', departmentName: 'Ti\u00eau h\u00f3a', doctorName: 'BS. \u0110\u1ed7 Quang H\u01b0ng',
    diagnosisCode: 'K21.0', diagnosisName: 'Tr\u00e0o ng\u01b0\u1ee3c d\u1ea1 d\u00e0y th\u1ef1c qu\u1ea3n',
    hasBhyt: false,
    items: [
      item('it-190', 'KB-001', 'Kh\u00e1m n\u1ed9i t\u1ed5ng qu\u00e1t', 'consultation', 1, 150000, 'L\u1ea7n', false, 0),
      item('it-191', 'CDHA-011', 'N\u1ed9i soi d\u1ea1 d\u00e0y', 'imaging', 1, 800000, 'L\u1ea7n', false, 0),
      item('it-192', 'XN-012', 'X\u00e9t nghi\u1ec7m HBsAg', 'laboratory', 1, 120000, 'L\u1ea7n', false, 0),
      item('it-193', 'TH-007', 'Omeprazole 20mg', 'drug', 30, 5000, 'Vi\u00ean', false, 0),
    ],
    totalAmount: 1220000, discountAmount: 0, taxAmount: 0, bhytTotalAmount: 0, patientTotalAmount: 1220000, depositAmount: 0, remainingAmount: 0,
    status: 'paid',
    payments: [pay('pay-020', 'inv-020', 1220000, 'momo', '2026-03-18T16:00:00', { transactionId: 'TXN-20260318-020', referenceNumber: 'MOMO-55667788' })],
    createdAt: '2026-03-18T15:40:00', updatedAt: '2026-03-18T16:00:00', createdBy: 'Thu ng\u00e2n Nguy\u1ec5n Th\u1ecb B\u00ecnh', paidAt: '2026-03-18T16:00:00',
  },
  {
    id: 'inv-021', invoiceNumber: 'INV-20260318-0021',
    patientId: 'p021', patientName: 'Nguy\u1ec5n V\u0103n T\u00e2m', patientMrn: 'BN-20260115-0021', patientAge: 72, patientGender: 'male', patientPhone: '0901223344',
    encounterId: 'enc-021', encounterType: 'IPD', departmentName: 'N\u1ed9i h\u00f4 h\u1ea5p', doctorName: 'BS. Tr\u1ea7n V\u0103n Minh',
    diagnosisCode: 'J44.1', diagnosisName: 'COPD \u0111\u1ee3t c\u1ea5p',
    hasBhyt: true, bhytCardNumber: 'HN2012345678921', bhytLevel: '\u0110\u00fang tuy\u1ebfn', bhytRate: 95,
    items: [
      item('it-200', 'KB-007', 'Kh\u00e1m c\u1ea5p c\u1ee9u', 'consultation', 1, 300000, 'L\u1ea7n', true, 95),
      item('it-201', 'XN-001', 'X\u00e9t nghi\u1ec7m m\u00e1u t\u1ed5ng qu\u00e1t', 'laboratory', 1, 120000, 'L\u1ea7n', true, 95),
      item('it-202', 'CDHA-001', 'X-quang ng\u1ef1c th\u1eb3ng', 'imaging', 1, 200000, 'Phim', true, 95),
      item('it-203', 'GB-001', 'Gi\u01b0\u1eddng n\u1ed9i tr\u00fa th\u01b0\u1eddng', 'bed', 5, 300000, 'Ng\u00e0y', true, 95),
      item('it-204', 'VT-003', 'D\u00e2y truy\u1ec1n d\u1ecbch', 'supply', 3, 25000, 'B\u1ed9', true, 95),
    ],
    totalAmount: 2195000, discountAmount: 0, taxAmount: 0, bhytTotalAmount: 2085250, patientTotalAmount: 109750, depositAmount: 0, remainingAmount: 109750,
    status: 'pending', payments: [],
    createdAt: '2026-03-18T16:15:00', updatedAt: '2026-03-18T16:15:00', createdBy: 'H\u1ec7 th\u1ed1ng',
  },
];

// ============================================================
// Mock BHXH Claims
// ============================================================

export const mockBHXHClaims: BHXHClaim[] = [
  {
    id: 'clm-001', claimCode: 'CLM-2026-03', period: 'T03/2026',
    totalInvoices: 845, totalAmount: 1250000000, status: 'draft',
    errorCount: 12,
    items: [
      { id: 'cli-001', invoiceId: 'inv-001', invoiceNumber: 'INV-20260318-0001', patientName: 'Nguy\u1ec5n V\u0103n An', patientMrn: 'BN-20260115-0001', bhytCardNumber: 'DN4012345678901', diagnosisCode: 'J06.9', diagnosisName: 'Nhi\u1ec5m tr\u00f9ng h\u00f4 h\u1ea5p tr\u00ean', serviceName: 'Kh\u00e1m + XN + X-quang + Thu\u1ed1c', serviceCode: 'KB-001', amount: 530000, bhytAmount: 424000, hasError: false },
      { id: 'cli-002', invoiceId: 'inv-002', invoiceNumber: 'INV-20260318-0002', patientName: 'Tr\u1ea7n Th\u1ecb B\u00edch Ng\u1ecdc', patientMrn: 'BN-20260115-0002', bhytCardNumber: 'HN2012345678902', diagnosisCode: 'I10', diagnosisName: 'T\u0103ng huy\u1ebft \u00e1p', serviceName: 'Kh\u00e1m + ECG + XN + Thu\u1ed1c', serviceCode: 'KB-002', amount: 835000, bhytAmount: 668000, hasError: false },
      { id: 'cli-003', invoiceId: 'inv-003', invoiceNumber: 'INV-20260318-0003', patientName: 'L\u00ea V\u0103n C\u01b0\u1eddng', patientMrn: 'BN-20260115-0003', bhytCardNumber: 'HN2012345678903', diagnosisCode: 'E11.9', diagnosisName: '\u0110\u00e1i th\u00e1o \u0111\u01b0\u1eddng type 2', serviceName: 'Kh\u00e1m + XN + Thu\u1ed1c', serviceCode: 'KB-001', amount: 530000, bhytAmount: 424000, hasError: false },
      { id: 'cli-004', invoiceId: 'inv-err-001', invoiceNumber: 'INV-20260318-ERR1', patientName: 'Ph\u1ea1m V\u0103n X', patientMrn: 'BN-20260115-ERR1', bhytCardNumber: '', diagnosisCode: 'J999', diagnosisName: 'M\u00e3 ICD kh\u00f4ng h\u1ee3p l\u1ec7', serviceName: 'Kh\u00e1m', serviceCode: 'KB-001', amount: 150000, bhytAmount: 120000, hasError: true, errorMessage: 'Thi\u1ebfu s\u1ed1 th\u1ebb BHYT. M\u00e3 ICD-10 kh\u00f4ng h\u1ee3p l\u1ec7: J999' },
      { id: 'cli-005', invoiceId: 'inv-err-002', invoiceNumber: 'INV-20260318-ERR2', patientName: 'Tr\u1ea7n Th\u1ecb Y', patientMrn: 'BN-20260115-ERR2', bhytCardNumber: 'HN201-EXPIRED', diagnosisCode: 'K29.0', diagnosisName: 'Vi\u00eam d\u1ea1 d\u00e0y', serviceName: 'Kh\u00e1m + N\u1ed9i soi', serviceCode: 'KB-001', amount: 950000, bhytAmount: 760000, hasError: true, errorMessage: 'Th\u1ebb BHYT h\u1ebft h\u1ea1n ng\u00e0y 01/03/2026' },
    ],
    createdAt: '2026-03-18T00:00:00', createdBy: 'NV BHYT Nguy\u1ec5n Th\u1ecb Lan',
  },
  {
    id: 'clm-002', claimCode: 'CLM-2026-02', period: 'T02/2026',
    totalInvoices: 1180, totalAmount: 1720000000, approvedAmount: 1680000000, rejectedAmount: 40000000,
    status: 'accepted', errorCount: 0,
    items: [],
    submittedAt: '2026-03-05T08:00:00', reviewedAt: '2026-03-10T16:00:00',
    createdAt: '2026-03-01T00:00:00', createdBy: 'NV BHYT Nguy\u1ec5n Th\u1ecb Lan',
  },
  {
    id: 'clm-003', claimCode: 'CLM-2026-01', period: 'T01/2026',
    totalInvoices: 1050, totalAmount: 1580000000, approvedAmount: 1520000000, rejectedAmount: 60000000,
    status: 'paid', errorCount: 0,
    items: [],
    submittedAt: '2026-02-05T08:00:00', reviewedAt: '2026-02-10T16:00:00', paidAt: '2026-02-28T10:00:00',
    createdAt: '2026-02-01T00:00:00', createdBy: 'NV BHYT Nguy\u1ec5n Th\u1ecb Lan',
  },
  {
    id: 'clm-004', claimCode: 'CLM-2025-12', period: 'T12/2025',
    totalInvoices: 980, totalAmount: 1450000000, rejectedAmount: 1450000000,
    status: 'rejected', errorCount: 0,
    items: [],
    submittedAt: '2026-01-05T08:00:00', reviewedAt: '2026-01-12T16:00:00',
    rejectionReason: 'Sai \u0111\u1ecbnh d\u1ea1ng XML 4210, c\u1ea7n g\u1eedi l\u1ea1i',
    createdAt: '2026-01-01T00:00:00', createdBy: 'NV BHYT Nguy\u1ec5n Th\u1ecb Lan',
  },
];

// ============================================================
// Mock Revenue Data
// ============================================================

export const mockRevenueByDay: RevenueByDay[] = [
  { date: '2026-03-11', revenue: 45200000, invoiceCount: 85 },
  { date: '2026-03-12', revenue: 52300000, invoiceCount: 92 },
  { date: '2026-03-13', revenue: 48100000, invoiceCount: 88 },
  { date: '2026-03-14', revenue: 55800000, invoiceCount: 95 },
  { date: '2026-03-15', revenue: 38500000, invoiceCount: 72 },
  { date: '2026-03-16', revenue: 22100000, invoiceCount: 45 },
  { date: '2026-03-17', revenue: 51600000, invoiceCount: 90 },
  { date: '2026-03-18', revenue: 35200000, invoiceCount: 65 },
];

export const mockRevenueByService: RevenueByService[] = [
  { serviceName: 'Kh\u00e1m b\u1ec7nh', serviceCategory: 'consultation', revenue: 28500000, count: 190 },
  { serviceName: 'X\u00e9t nghi\u1ec7m', serviceCategory: 'laboratory', revenue: 35200000, count: 180 },
  { serviceName: 'Ch\u1ea9n \u0111o\u00e1n h\u00ecnh \u1ea3nh', serviceCategory: 'imaging', revenue: 52800000, count: 85 },
  { serviceName: 'Thu\u1ed1c', serviceCategory: 'drug', revenue: 18600000, count: 420 },
  { serviceName: 'Th\u1ee7 thu\u1eadt', serviceCategory: 'procedure', revenue: 12500000, count: 25 },
  { serviceName: 'Gi\u01b0\u1eddng b\u1ec7nh', serviceCategory: 'bed', revenue: 15800000, count: 52 },
  { serviceName: 'V\u1eadt t\u01b0', serviceCategory: 'supply', revenue: 3200000, count: 120 },
  { serviceName: 'D\u1ecbch v\u1ee5 kh\u00e1c', serviceCategory: 'other', revenue: 8500000, count: 34 },
];

export const mockRevenueByPaymentMethod: RevenueByPaymentMethod[] = [
  { method: 'cash', amount: 85200000, count: 320, percentage: 48.5 },
  { method: 'card', amount: 32500000, count: 95, percentage: 18.5 },
  { method: 'transfer', amount: 28600000, count: 78, percentage: 16.3 },
  { method: 'qr_code', amount: 15800000, count: 62, percentage: 9.0 },
  { method: 'momo', amount: 8500000, count: 35, percentage: 4.8 },
  { method: 'vnpay', amount: 3800000, count: 15, percentage: 2.2 },
  { method: 'zalopay', amount: 1200000, count: 8, percentage: 0.7 },
];
