// ============================================================
// Mock Data: Price List — Billing Module
// 50+ service items with Vietnamese names
// ============================================================

import type { PriceListItem, ServiceCategory } from '@/types/billing';

function priceItem(
  id: string,
  serviceCode: string,
  serviceName: string,
  serviceCategory: ServiceCategory,
  unit: string,
  unitPrice: number,
  bhytPrice?: number,
  bhytCopayRate?: number,
  isActive = true
): PriceListItem {
  return { id, serviceCode, serviceName, serviceCategory, unit, unitPrice, bhytPrice, bhytCopayRate, isActive };
}

export const mockPriceListItems: PriceListItem[] = [
  // ---- Kham benh ----
  priceItem('pl-001', 'KB-001', 'Kh\u00e1m n\u1ed9i t\u1ed5ng qu\u00e1t', 'consultation', 'L\u1ea7n', 150000, 39000, 80),
  priceItem('pl-002', 'KB-002', 'Kh\u00e1m chuy\u00ean khoa tim m\u1ea1ch', 'consultation', 'L\u1ea7n', 200000, 50000, 80),
  priceItem('pl-003', 'KB-003', 'Kh\u00e1m chuy\u00ean khoa th\u1ea7n kinh', 'consultation', 'L\u1ea7n', 200000, 50000, 80),
  priceItem('pl-004', 'KB-004', 'Kh\u00e1m chuy\u00ean khoa da li\u1ec5u', 'consultation', 'L\u1ea7n', 180000, 45000, 80),
  priceItem('pl-005', 'KB-005', 'Kh\u00e1m s\u1ea3n ph\u1ee5 khoa', 'consultation', 'L\u1ea7n', 180000, 45000, 80),
  priceItem('pl-006', 'KB-006', 'Kh\u00e1m nhi khoa', 'consultation', 'L\u1ea7n', 160000, 42000, 80),
  priceItem('pl-007', 'KB-007', 'Kh\u00e1m c\u1ea5p c\u1ee9u', 'consultation', 'L\u1ea7n', 300000, 80000, 80),

  // ---- Xet nghiem ----
  priceItem('pl-010', 'XN-001', 'X\u00e9t nghi\u1ec7m m\u00e1u t\u1ed5ng qu\u00e1t (CBC)', 'laboratory', 'L\u1ea7n', 120000, 45000, 80),
  priceItem('pl-011', 'XN-002', 'X\u00e9t nghi\u1ec7m sinh h\u00f3a m\u00e1u', 'laboratory', 'L\u1ea7n', 250000, 80000, 80),
  priceItem('pl-012', 'XN-003', 'X\u00e9t nghi\u1ec7m \u0111\u01b0\u1eddng huy\u1ebft (Glucose)', 'laboratory', 'L\u1ea7n', 50000, 25000, 80),
  priceItem('pl-013', 'XN-004', 'X\u00e9t nghi\u1ec7m HbA1c', 'laboratory', 'L\u1ea7n', 180000, 60000, 80),
  priceItem('pl-014', 'XN-005', 'X\u00e9t nghi\u1ec7m ch\u1ee9c n\u0103ng gan', 'laboratory', 'L\u1ea7n', 200000, 70000, 80),
  priceItem('pl-015', 'XN-006', 'X\u00e9t nghi\u1ec7m ch\u1ee9c n\u0103ng th\u1eadn', 'laboratory', 'L\u1ea7n', 180000, 65000, 80),
  priceItem('pl-016', 'XN-007', 'X\u00e9t nghi\u1ec7m n\u01b0\u1edbc ti\u1ec3u', 'laboratory', 'L\u1ea7n', 80000, 30000, 80),
  priceItem('pl-017', 'XN-008', 'X\u00e9t nghi\u1ec7m lipid m\u00e1u', 'laboratory', 'L\u1ea7n', 220000, 75000, 80),
  priceItem('pl-018', 'XN-009', 'X\u00e9t nghi\u1ec7m \u0111\u00f4ng m\u00e1u', 'laboratory', 'L\u1ea7n', 200000, 70000, 80),
  priceItem('pl-019', 'XN-010', 'X\u00e9t nghi\u1ec7m Troponin I', 'laboratory', 'L\u1ea7n', 350000, 120000, 80),
  priceItem('pl-020', 'XN-011', 'X\u00e9t nghi\u1ec7m HIV nhanh', 'laboratory', 'L\u1ea7n', 150000, 50000, 80),
  priceItem('pl-021', 'XN-012', 'X\u00e9t nghi\u1ec7m HBsAg', 'laboratory', 'L\u1ea7n', 120000, 45000, 80),

  // ---- CDHA ----
  priceItem('pl-030', 'CDHA-001', 'X-quang ng\u1ef1c th\u1eb3ng', 'imaging', 'Phim', 200000, 65000, 80),
  priceItem('pl-031', 'CDHA-002', 'X-quang c\u1ed9t s\u1ed1ng', 'imaging', 'Phim', 250000, 80000, 80),
  priceItem('pl-032', 'CDHA-003', 'Si\u00eau \u00e2m b\u1ee5ng t\u1ed5ng qu\u00e1t', 'imaging', 'L\u1ea7n', 350000, 100000, 80),
  priceItem('pl-033', 'CDHA-004', 'Si\u00eau \u00e2m tim', 'imaging', 'L\u1ea7n', 500000, 150000, 80),
  priceItem('pl-034', 'CDHA-005', 'Si\u00eau \u00e2m tuy\u1ebfn gi\u00e1p', 'imaging', 'L\u1ea7n', 300000, 90000, 80),
  priceItem('pl-035', 'CDHA-006', 'CT Scanner s\u1ecd n\u00e3o', 'imaging', 'L\u1ea7n', 1500000, 500000, 80),
  priceItem('pl-036', 'CDHA-007', 'CT Scanner ng\u1ef1c', 'imaging', 'L\u1ea7n', 1800000, 600000, 80),
  priceItem('pl-037', 'CDHA-008', 'MRI s\u1ecd n\u00e3o', 'imaging', 'L\u1ea7n', 3500000, 1200000, 80),
  priceItem('pl-038', 'CDHA-009', 'MRI c\u1ed9t s\u1ed1ng', 'imaging', 'L\u1ea7n', 3500000, 1200000, 80),
  priceItem('pl-039', 'CDHA-010', '\u0110i\u1ec7n t\u00e2m \u0111\u1ed3 (ECG)', 'imaging', 'L\u1ea7n', 100000, 35000, 80),
  priceItem('pl-040', 'CDHA-011', 'N\u1ed9i soi d\u1ea1 d\u00e0y', 'imaging', 'L\u1ea7n', 800000, 300000, 80),
  priceItem('pl-041', 'CDHA-012', 'N\u1ed9i soi \u0111\u1ea1i tr\u00e0ng', 'imaging', 'L\u1ea7n', 1200000, 400000, 80),

  // ---- Thu thuat ----
  priceItem('pl-050', 'TT-001', 'Ti\u00eam tr\u1ea5m kh\u1edbp', 'procedure', 'L\u1ea7n', 500000, 150000, 80),
  priceItem('pl-051', 'TT-002', 'Khâu v\u1ebft th\u01b0\u01a1ng', 'procedure', 'L\u1ea7n', 350000, 100000, 80),
  priceItem('pl-052', 'TT-003', 'Thay b\u0103ng v\u1ebft th\u01b0\u01a1ng', 'procedure', 'L\u1ea7n', 100000, 35000, 80),
  priceItem('pl-053', 'TT-004', 'R\u1eeda d\u1ea1 d\u00e0y', 'procedure', 'L\u1ea7n', 300000, 100000, 80),
  priceItem('pl-054', 'TT-005', '\u0110\u1eb7t catheter t\u0129nh m\u1ea1ch', 'procedure', 'L\u1ea7n', 200000, 70000, 80),

  // ---- Giuong benh ----
  priceItem('pl-060', 'GB-001', 'Gi\u01b0\u1eddng n\u1ed9i tr\u00fa th\u01b0\u1eddng', 'bed', 'Ng\u00e0y', 300000, 100000, 80),
  priceItem('pl-061', 'GB-002', 'Gi\u01b0\u1eddng d\u1ecbch v\u1ee5 (2 ng\u01b0\u1eddi)', 'bed', 'Ng\u00e0y', 600000, undefined, undefined),
  priceItem('pl-062', 'GB-003', 'Gi\u01b0\u1eddng VIP (1 ng\u01b0\u1eddi)', 'bed', 'Ng\u00e0y', 1200000, undefined, undefined),
  priceItem('pl-063', 'GB-004', 'Gi\u01b0\u1eddng ICU', 'bed', 'Ng\u00e0y', 2500000, 800000, 80),

  // ---- Thuoc ----
  priceItem('pl-070', 'TH-001', 'Paracetamol 500mg', 'drug', 'Vi\u00ean', 2000, 1500, 80),
  priceItem('pl-071', 'TH-002', 'Amoxicillin 500mg', 'drug', 'Vi\u00ean', 3000, 2000, 80),
  priceItem('pl-072', 'TH-003', 'Amlodipine 5mg', 'drug', 'Vi\u00ean', 3500, 2500, 80),
  priceItem('pl-073', 'TH-004', 'Amlodipine 10mg', 'drug', 'Vi\u00ean', 5000, 3500, 80),
  priceItem('pl-074', 'TH-005', 'Metformin 500mg', 'drug', 'Vi\u00ean', 2500, 1800, 80),
  priceItem('pl-075', 'TH-006', 'Losartan 50mg', 'drug', 'Vi\u00ean', 4000, 3000, 80),
  priceItem('pl-076', 'TH-007', 'Omeprazole 20mg', 'drug', 'Vi\u00ean', 5000, 3500, 80),
  priceItem('pl-077', 'TH-008', 'Atorvastatin 20mg', 'drug', 'Vi\u00ean', 6000, 4000, 80),
  priceItem('pl-078', 'TH-009', 'Clopidogrel 75mg', 'drug', 'Vi\u00ean', 8000, 5500, 80),
  priceItem('pl-079', 'TH-010', 'Insulin Lantus 100IU/mL', 'drug', 'L\u1ecd', 650000, 450000, 80),

  // ---- Vat tu ----
  priceItem('pl-080', 'VT-001', 'B\u0103ng g\u1ea1c v\u00f4 tr\u00f9ng', 'supply', 'Mi\u1ebfng', 15000, 10000, 80),
  priceItem('pl-081', 'VT-002', 'Kim ti\u00eam 5mL', 'supply', 'C\u00e1i', 5000, 3000, 80),
  priceItem('pl-082', 'VT-003', 'D\u00e2y truy\u1ec1n d\u1ecbch', 'supply', 'B\u1ed9', 25000, 15000, 80),

  // ---- Dich vu khac ----
  priceItem('pl-090', 'DV-001', 'T\u01b0 v\u1ea5n dinh d\u01b0\u1ee1ng', 'other', 'L\u1ea7n', 200000, undefined, undefined),
  priceItem('pl-091', 'DV-002', 'V\u1eadt l\u00fd tr\u1ecb li\u1ec7u', 'other', 'Bu\u1ed5i', 250000, 80000, 80),
];
