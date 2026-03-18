import type {
  StockItem,
  BatchLot,
  GoodsReceipt,
  GoodsIssue,
  Supplier,
  Warehouse,
  StockTransaction,
} from '@/types/inventory';

// ============================================================
// Warehouses
// ============================================================

export const mockWarehouses: Warehouse[] = [
  {
    id: 'wh-01',
    code: 'KC',
    name: 'Kho chính',
    type: 'main',
    location: 'Tầng 1 — Tòa B',
    manager: 'Nguyễn Văn An',
    status: 'active',
  },
  {
    id: 'wh-02',
    code: 'KPK',
    name: 'Kho phòng khám',
    type: 'pharmacy',
    location: 'Tầng trệt — Tòa A',
    manager: 'Trần Thị Bích',
    status: 'active',
  },
];

// ============================================================
// Suppliers
// ============================================================

export const mockSuppliers: Supplier[] = [
  {
    id: 'sup-01',
    code: 'NCC-001',
    name: 'Công ty TNHH Dược phẩm Hậu Giang',
    taxCode: '1500146498',
    address: '288 Bis Nguyễn Văn Cừ, P. An Hòa, Q. Ninh Kiều, TP. Cần Thơ',
    contactPerson: 'Lê Minh Tuấn',
    phone: '0292 3891 433',
    email: 'sales@dhgpharma.com.vn',
    bankAccount: '0011001234567',
    bankName: 'Vietcombank',
    status: 'active',
    contractNumber: 'HĐ-2026-001',
    contractExpiry: '2027-06-30',
    totalOrders: 45,
    rating: 4.5,
    createdAt: '2024-01-15',
  },
  {
    id: 'sup-02',
    code: 'NCC-002',
    name: 'Công ty CP Traphaco',
    taxCode: '0100108656',
    address: '75 Yên Ninh, Ba Đình, Hà Nội',
    contactPerson: 'Phạm Hoàng Dũng',
    phone: '024 3843 4000',
    email: 'info@traphaco.com.vn',
    bankAccount: '0021001987654',
    bankName: 'BIDV',
    status: 'active',
    contractNumber: 'HĐ-2026-002',
    contractExpiry: '2027-03-31',
    totalOrders: 32,
    rating: 4.2,
    createdAt: '2024-03-20',
  },
  {
    id: 'sup-03',
    code: 'NCC-003',
    name: 'Công ty Dược Sài Gòn (Sapharco)',
    taxCode: '0301424220',
    address: '18-20 Nguyễn Trường Tộ, Q.4, TP. Hồ Chí Minh',
    contactPerson: 'Võ Thanh Hà',
    phone: '028 3940 3836',
    email: 'contact@sapharco.com',
    bankAccount: '0031002345678',
    bankName: 'Agribank',
    status: 'active',
    contractNumber: 'HĐ-2026-003',
    contractExpiry: '2026-12-31',
    totalOrders: 28,
    rating: 4.0,
    createdAt: '2024-06-10',
  },
  {
    id: 'sup-04',
    code: 'NCC-004',
    name: 'Công ty CP Pymepharco',
    taxCode: '4400100577',
    address: '166-170 Nguyễn Huệ, TP. Tuy Hòa, Phú Yên',
    contactPerson: 'Nguyễn Thị Lan',
    phone: '0257 3824 051',
    email: 'info@pymepharco.com',
    bankAccount: '0041003456789',
    bankName: 'Techcombank',
    status: 'active',
    contractNumber: 'HĐ-2026-004',
    contractExpiry: '2027-09-30',
    totalOrders: 18,
    rating: 4.3,
    createdAt: '2025-01-05',
  },
  {
    id: 'sup-05',
    code: 'NCC-005',
    name: 'Công ty CP Thiết bị Y tế Việt Nhật',
    taxCode: '0101567890',
    address: '123 Trần Hưng Đạo, Q. Hoàn Kiếm, Hà Nội',
    contactPerson: 'Đặng Văn Khoa',
    phone: '024 3942 5678',
    email: 'sales@jvc-medical.vn',
    bankAccount: '0051004567890',
    bankName: 'VPBank',
    status: 'active',
    contractNumber: 'HĐ-2026-005',
    contractExpiry: '2027-01-15',
    totalOrders: 22,
    rating: 4.1,
    createdAt: '2024-09-12',
  },
  {
    id: 'sup-06',
    code: 'NCC-006',
    name: 'Công ty TNHH B. Braun Việt Nam',
    taxCode: '3600789012',
    address: 'KCN VSIP II-A, Bình Dương',
    contactPerson: 'Trương Quốc Bảo',
    phone: '0274 3769 999',
    email: 'info@bbraun.com.vn',
    bankAccount: '0061005678901',
    bankName: 'ACB',
    status: 'active',
    contractNumber: 'HĐ-2026-006',
    contractExpiry: '2027-12-31',
    totalOrders: 36,
    rating: 4.8,
    createdAt: '2024-04-18',
  },
];

// ============================================================
// Stock Items (40+ items)
// ============================================================

export const mockStockItems: StockItem[] = [
  // --- THUỐC ---
  {
    id: 'item-001', code: 'T001', name: 'Paracetamol 500mg', genericName: 'Paracetamol', brandName: 'Hapacol', category: 'medicine', group: 'analgesic', groupLabel: 'Giảm đau, hạ sốt', unit: 'vien', unitLabel: 'Viên', barcode: '8935049001234', manufacturer: 'DHG Pharma', atcCode: 'N02BE01', bhxhCode: '1001', currentStock: 5000, reorderPoint: 500, safetyStock: 200, maxStock: 8000, stockLevel: 'in_stock', stockValue: 2500000, unitPrice: 500, batchCount: 3, nearestExpiryDate: '2027-09-15', expiryStatus: 'normal', warehouseId: 'wh-01', warehouseName: 'Kho chính', batches: [],
  },
  {
    id: 'item-002', code: 'T002', name: 'Amoxicillin 500mg', genericName: 'Amoxicillin', brandName: 'Amoxil', category: 'medicine', group: 'antibiotic', groupLabel: 'Kháng sinh', unit: 'vien', unitLabel: 'Viên', barcode: '8935049002345', manufacturer: 'Pymepharco', atcCode: 'J01CA04', bhxhCode: '1002', currentStock: 120, reorderPoint: 1000, safetyStock: 300, maxStock: 5000, stockLevel: 'low_stock', stockValue: 420000, unitPrice: 3500, batchCount: 2, nearestExpiryDate: '2026-06-20', expiryStatus: 'expiring_soon', warehouseId: 'wh-01', warehouseName: 'Kho chính', batches: [],
  },
  {
    id: 'item-003', code: 'T003', name: 'Omeprazole 20mg', genericName: 'Omeprazole', brandName: 'Lomac', category: 'medicine', group: 'gastrointestinal', groupLabel: 'Tiêu hoá', unit: 'vien', unitLabel: 'Viên', barcode: '8935049003456', manufacturer: 'Traphaco', atcCode: 'A02BC01', bhxhCode: '1003', currentStock: 3200, reorderPoint: 500, safetyStock: 200, maxStock: 6000, stockLevel: 'in_stock', stockValue: 6400000, unitPrice: 2000, batchCount: 2, nearestExpiryDate: '2027-12-01', expiryStatus: 'normal', warehouseId: 'wh-01', warehouseName: 'Kho chính', batches: [],
  },
  {
    id: 'item-004', code: 'T004', name: 'Amlodipine 5mg', genericName: 'Amlodipine', brandName: 'Norvasc', category: 'medicine', group: 'cardiovascular', groupLabel: 'Tim mạch', unit: 'vien', unitLabel: 'Viên', barcode: '8935049004567', manufacturer: 'Sapharco', atcCode: 'C08CA01', bhxhCode: '1004', currentStock: 1800, reorderPoint: 400, safetyStock: 150, maxStock: 4000, stockLevel: 'in_stock', stockValue: 3600000, unitPrice: 2000, batchCount: 2, nearestExpiryDate: '2027-08-20', expiryStatus: 'normal', warehouseId: 'wh-01', warehouseName: 'Kho chính', batches: [],
  },
  {
    id: 'item-005', code: 'T005', name: 'Metformin 500mg', genericName: 'Metformin', brandName: 'Glucophage', category: 'medicine', group: 'other', groupLabel: 'Nội tiết', unit: 'vien', unitLabel: 'Viên', barcode: '8935049005678', manufacturer: 'DHG Pharma', atcCode: 'A10BA02', bhxhCode: '1005', currentStock: 2500, reorderPoint: 600, safetyStock: 200, maxStock: 5000, stockLevel: 'in_stock', stockValue: 3750000, unitPrice: 1500, batchCount: 3, nearestExpiryDate: '2027-11-10', expiryStatus: 'normal', warehouseId: 'wh-01', warehouseName: 'Kho chính', batches: [],
  },
  {
    id: 'item-006', code: 'T006', name: 'Cefuroxime 500mg', genericName: 'Cefuroxime', brandName: 'Zinnat', category: 'medicine', group: 'antibiotic', groupLabel: 'Kháng sinh', unit: 'vien', unitLabel: 'Viên', barcode: '8935049006789', manufacturer: 'Pymepharco', atcCode: 'J01DC02', bhxhCode: '1006', currentStock: 0, reorderPoint: 500, safetyStock: 150, maxStock: 3000, stockLevel: 'out_of_stock', stockValue: 0, unitPrice: 8500, batchCount: 0, nearestExpiryDate: '', expiryStatus: 'normal', warehouseId: 'wh-01', warehouseName: 'Kho chính', batches: [],
  },
  {
    id: 'item-007', code: 'T007', name: 'Losartan 50mg', genericName: 'Losartan', brandName: 'Cozaar', category: 'medicine', group: 'cardiovascular', groupLabel: 'Tim mạch', unit: 'vien', unitLabel: 'Viên', barcode: '8935049007890', manufacturer: 'Sapharco', atcCode: 'C09CA01', bhxhCode: '1007', currentStock: 950, reorderPoint: 300, safetyStock: 100, maxStock: 3000, stockLevel: 'in_stock', stockValue: 2850000, unitPrice: 3000, batchCount: 2, nearestExpiryDate: '2027-05-15', expiryStatus: 'normal', warehouseId: 'wh-01', warehouseName: 'Kho chính', batches: [],
  },
  {
    id: 'item-008', code: 'T008', name: 'Atorvastatin 20mg', genericName: 'Atorvastatin', brandName: 'Lipitor', category: 'medicine', group: 'cardiovascular', groupLabel: 'Tim mạch', unit: 'vien', unitLabel: 'Viên', barcode: '8935049008901', manufacturer: 'Traphaco', atcCode: 'C10AA05', bhxhCode: '1008', currentStock: 1600, reorderPoint: 400, safetyStock: 100, maxStock: 3500, stockLevel: 'in_stock', stockValue: 4800000, unitPrice: 3000, batchCount: 2, nearestExpiryDate: '2027-10-25', expiryStatus: 'normal', warehouseId: 'wh-01', warehouseName: 'Kho chính', batches: [],
  },
  {
    id: 'item-009', code: 'T009', name: 'Azithromycin 250mg', genericName: 'Azithromycin', brandName: 'Zithromax', category: 'medicine', group: 'antibiotic', groupLabel: 'Kháng sinh', unit: 'vien', unitLabel: 'Viên', barcode: '8935049009012', manufacturer: 'DHG Pharma', atcCode: 'J01FA10', bhxhCode: '1009', currentStock: 80, reorderPoint: 500, safetyStock: 150, maxStock: 2500, stockLevel: 'low_stock', stockValue: 400000, unitPrice: 5000, batchCount: 1, nearestExpiryDate: '2026-05-10', expiryStatus: 'expiring_soon', warehouseId: 'wh-01', warehouseName: 'Kho chính', batches: [],
  },
  {
    id: 'item-010', code: 'T010', name: 'Cetirizine 10mg', genericName: 'Cetirizine', brandName: 'Zyrtec', category: 'medicine', group: 'other', groupLabel: 'Dị ứng', unit: 'vien', unitLabel: 'Viên', barcode: '8935049010123', manufacturer: 'Traphaco', atcCode: 'R06AE07', bhxhCode: '1010', currentStock: 4500, reorderPoint: 500, safetyStock: 200, maxStock: 5000, stockLevel: 'in_stock', stockValue: 4500000, unitPrice: 1000, batchCount: 3, nearestExpiryDate: '2028-01-20', expiryStatus: 'normal', warehouseId: 'wh-01', warehouseName: 'Kho chính', batches: [],
  },
  {
    id: 'item-011', code: 'T011', name: 'Salbutamol 2mg', genericName: 'Salbutamol', brandName: 'Ventolin', category: 'medicine', group: 'respiratory', groupLabel: 'Hô hấp', unit: 'vien', unitLabel: 'Viên', barcode: '8935049011234', manufacturer: 'DHG Pharma', atcCode: 'R03AC02', bhxhCode: '1011', currentStock: 2200, reorderPoint: 400, safetyStock: 100, maxStock: 4000, stockLevel: 'in_stock', stockValue: 1760000, unitPrice: 800, batchCount: 2, nearestExpiryDate: '2027-07-12', expiryStatus: 'normal', warehouseId: 'wh-01', warehouseName: 'Kho chính', batches: [],
  },
  {
    id: 'item-012', code: 'T012', name: 'Prednisolone 5mg', genericName: 'Prednisolone', brandName: 'Prednisolone', category: 'medicine', group: 'other', groupLabel: 'Corticoid', unit: 'vien', unitLabel: 'Viên', barcode: '8935049012345', manufacturer: 'Pymepharco', atcCode: 'H02AB06', bhxhCode: '1012', currentStock: 3000, reorderPoint: 400, safetyStock: 100, maxStock: 5000, stockLevel: 'in_stock', stockValue: 3000000, unitPrice: 1000, batchCount: 2, nearestExpiryDate: '2027-09-30', expiryStatus: 'normal', warehouseId: 'wh-01', warehouseName: 'Kho chính', batches: [],
  },
  {
    id: 'item-013', code: 'T013', name: 'Diclofenac 50mg', genericName: 'Diclofenac', brandName: 'Voltaren', category: 'medicine', group: 'analgesic', groupLabel: 'Giảm đau, hạ sốt', unit: 'vien', unitLabel: 'Viên', barcode: '8935049013456', manufacturer: 'Sapharco', atcCode: 'M01AB05', bhxhCode: '1013', currentStock: 1500, reorderPoint: 300, safetyStock: 100, maxStock: 3000, stockLevel: 'in_stock', stockValue: 2250000, unitPrice: 1500, batchCount: 2, nearestExpiryDate: '2027-06-18', expiryStatus: 'normal', warehouseId: 'wh-01', warehouseName: 'Kho chính', batches: [],
  },
  {
    id: 'item-014', code: 'T014', name: 'Vitamin C 500mg', genericName: 'Ascorbic Acid', brandName: 'Vitamin C', category: 'medicine', group: 'vitamin', groupLabel: 'Vitamin & khoáng chất', unit: 'vien', unitLabel: 'Viên', barcode: '8935049014567', manufacturer: 'Traphaco', atcCode: 'A11GA01', bhxhCode: '1014', currentStock: 8500, reorderPoint: 1000, safetyStock: 300, maxStock: 8000, stockLevel: 'over_stock', stockValue: 4250000, unitPrice: 500, batchCount: 4, nearestExpiryDate: '2028-03-15', expiryStatus: 'normal', warehouseId: 'wh-01', warehouseName: 'Kho chính', batches: [],
  },
  {
    id: 'item-015', code: 'T015', name: 'Dung dịch NaCl 0.9% 500ml', genericName: 'Sodium Chloride', brandName: 'NaCl 0.9%', category: 'medicine', group: 'infusion', groupLabel: 'Dịch truyền', unit: 'chai', unitLabel: 'Chai', barcode: '8935049015678', manufacturer: 'B. Braun', atcCode: 'B05BB01', bhxhCode: '1015', currentStock: 200, reorderPoint: 300, safetyStock: 100, maxStock: 1000, stockLevel: 'low_stock', stockValue: 3000000, unitPrice: 15000, batchCount: 2, nearestExpiryDate: '2027-04-10', expiryStatus: 'normal', warehouseId: 'wh-01', warehouseName: 'Kho chính', batches: [],
  },
  {
    id: 'item-016', code: 'T016', name: 'Dung dịch Glucose 5% 500ml', genericName: 'Glucose', brandName: 'Glucose 5%', category: 'medicine', group: 'infusion', groupLabel: 'Dịch truyền', unit: 'chai', unitLabel: 'Chai', barcode: '8935049016789', manufacturer: 'B. Braun', atcCode: 'B05BA03', bhxhCode: '1016', currentStock: 350, reorderPoint: 200, safetyStock: 80, maxStock: 800, stockLevel: 'in_stock', stockValue: 5250000, unitPrice: 15000, batchCount: 2, nearestExpiryDate: '2027-08-25', expiryStatus: 'normal', warehouseId: 'wh-01', warehouseName: 'Kho chính', batches: [],
  },
  {
    id: 'item-017', code: 'T017', name: 'Dung dịch Ringer Lactate 500ml', genericName: 'Ringer Lactate', brandName: 'Ringer Lactate', category: 'medicine', group: 'infusion', groupLabel: 'Dịch truyền', unit: 'chai', unitLabel: 'Chai', barcode: '8935049017890', manufacturer: 'B. Braun', atcCode: 'B05BB01', bhxhCode: '1017', currentStock: 180, reorderPoint: 200, safetyStock: 60, maxStock: 600, stockLevel: 'low_stock', stockValue: 3240000, unitPrice: 18000, batchCount: 1, nearestExpiryDate: '2026-04-15', expiryStatus: 'expiring_soon', warehouseId: 'wh-01', warehouseName: 'Kho chính', batches: [],
  },
  {
    id: 'item-018', code: 'T018', name: 'Ibuprofen 400mg', genericName: 'Ibuprofen', brandName: 'Brufen', category: 'medicine', group: 'analgesic', groupLabel: 'Giảm đau, hạ sốt', unit: 'vien', unitLabel: 'Viên', barcode: '8935049018901', manufacturer: 'DHG Pharma', atcCode: 'M01AE01', bhxhCode: '1018', currentStock: 2800, reorderPoint: 500, safetyStock: 150, maxStock: 5000, stockLevel: 'in_stock', stockValue: 4200000, unitPrice: 1500, batchCount: 2, nearestExpiryDate: '2027-11-30', expiryStatus: 'normal', warehouseId: 'wh-01', warehouseName: 'Kho chính', batches: [],
  },
  {
    id: 'item-019', code: 'T019', name: 'Ciprofloxacin 500mg', genericName: 'Ciprofloxacin', brandName: 'Cipro', category: 'medicine', group: 'antibiotic', groupLabel: 'Kháng sinh', unit: 'vien', unitLabel: 'Viên', barcode: '8935049019012', manufacturer: 'Pymepharco', atcCode: 'J01MA02', bhxhCode: '1019', currentStock: 0, reorderPoint: 400, safetyStock: 100, maxStock: 2500, stockLevel: 'out_of_stock', stockValue: 0, unitPrice: 4000, batchCount: 0, nearestExpiryDate: '', expiryStatus: 'normal', warehouseId: 'wh-01', warehouseName: 'Kho chính', batches: [],
  },
  {
    id: 'item-020', code: 'T020', name: 'Esomeprazole 40mg', genericName: 'Esomeprazole', brandName: 'Nexium', category: 'medicine', group: 'gastrointestinal', groupLabel: 'Tiêu hoá', unit: 'vien', unitLabel: 'Viên', barcode: '8935049020123', manufacturer: 'Sapharco', atcCode: 'A02BC05', bhxhCode: '1020', currentStock: 1200, reorderPoint: 300, safetyStock: 100, maxStock: 2500, stockLevel: 'in_stock', stockValue: 6000000, unitPrice: 5000, batchCount: 2, nearestExpiryDate: '2027-07-20', expiryStatus: 'normal', warehouseId: 'wh-01', warehouseName: 'Kho chính', batches: [],
  },
  {
    id: 'item-021', code: 'T021', name: 'Clopidogrel 75mg', genericName: 'Clopidogrel', brandName: 'Plavix', category: 'medicine', group: 'cardiovascular', groupLabel: 'Tim mạch', unit: 'vien', unitLabel: 'Viên', barcode: '8935049021234', manufacturer: 'Traphaco', atcCode: 'B01AC04', bhxhCode: '1021', currentStock: 600, reorderPoint: 200, safetyStock: 50, maxStock: 1500, stockLevel: 'in_stock', stockValue: 4200000, unitPrice: 7000, batchCount: 1, nearestExpiryDate: '2027-10-12', expiryStatus: 'normal', warehouseId: 'wh-01', warehouseName: 'Kho chính', batches: [],
  },
  {
    id: 'item-022', code: 'T022', name: 'Levofloxacin 500mg', genericName: 'Levofloxacin', brandName: 'Tavanic', category: 'medicine', group: 'antibiotic', groupLabel: 'Kháng sinh', unit: 'vien', unitLabel: 'Viên', barcode: '8935049022345', manufacturer: 'DHG Pharma', atcCode: 'J01MA12', bhxhCode: '1022', currentStock: 450, reorderPoint: 300, safetyStock: 80, maxStock: 2000, stockLevel: 'in_stock', stockValue: 3150000, unitPrice: 7000, batchCount: 2, nearestExpiryDate: '2027-06-05', expiryStatus: 'normal', warehouseId: 'wh-01', warehouseName: 'Kho chính', batches: [],
  },
  {
    id: 'item-023', code: 'T023', name: 'Domperidone 10mg', genericName: 'Domperidone', brandName: 'Motilium', category: 'medicine', group: 'gastrointestinal', groupLabel: 'Tiêu hoá', unit: 'vien', unitLabel: 'Viên', barcode: '8935049023456', manufacturer: 'Sapharco', atcCode: 'A03FA03', bhxhCode: '1023', currentStock: 2000, reorderPoint: 300, safetyStock: 100, maxStock: 3500, stockLevel: 'in_stock', stockValue: 2000000, unitPrice: 1000, batchCount: 2, nearestExpiryDate: '2027-12-20', expiryStatus: 'normal', warehouseId: 'wh-01', warehouseName: 'Kho chính', batches: [],
  },
  {
    id: 'item-024', code: 'T024', name: 'Dexamethasone 0.5mg', genericName: 'Dexamethasone', brandName: 'Dexamethasone', category: 'medicine', group: 'other', groupLabel: 'Corticoid', unit: 'vien', unitLabel: 'Viên', barcode: '8935049024567', manufacturer: 'Pymepharco', atcCode: 'H02AB02', bhxhCode: '1024', currentStock: 1800, reorderPoint: 300, safetyStock: 100, maxStock: 3000, stockLevel: 'in_stock', stockValue: 1440000, unitPrice: 800, batchCount: 2, nearestExpiryDate: '2027-08-10', expiryStatus: 'normal', warehouseId: 'wh-01', warehouseName: 'Kho chính', batches: [],
  },
  {
    id: 'item-025', code: 'T025', name: 'Clarithromycin 500mg', genericName: 'Clarithromycin', brandName: 'Klacid', category: 'medicine', group: 'antibiotic', groupLabel: 'Kháng sinh', unit: 'vien', unitLabel: 'Viên', barcode: '8935049025678', manufacturer: 'Traphaco', atcCode: 'J01FA09', bhxhCode: '1025', currentStock: 350, reorderPoint: 200, safetyStock: 50, maxStock: 1500, stockLevel: 'in_stock', stockValue: 3150000, unitPrice: 9000, batchCount: 1, nearestExpiryDate: '2026-03-25', expiryStatus: 'expired', warehouseId: 'wh-01', warehouseName: 'Kho chính', batches: [],
  },
  // --- VẬT TƯ Y TẾ ---
  {
    id: 'item-026', code: 'V001', name: 'Bơm tiêm 5ml', genericName: 'Bơm tiêm', brandName: 'B. Braun', category: 'medical_supply', group: 'injection', groupLabel: 'Bơm kim tiêm', unit: 'cai', unitLabel: 'Cái', barcode: '8935049026789', manufacturer: 'B. Braun', atcCode: '', bhxhCode: '2001', currentStock: 0, reorderPoint: 200, safetyStock: 50, maxStock: 2000, stockLevel: 'out_of_stock', stockValue: 0, unitPrice: 3000, batchCount: 0, nearestExpiryDate: '', expiryStatus: 'normal', warehouseId: 'wh-01', warehouseName: 'Kho chính', batches: [],
  },
  {
    id: 'item-027', code: 'V002', name: 'Bơm tiêm 10ml', genericName: 'Bơm tiêm', brandName: 'B. Braun', category: 'medical_supply', group: 'injection', groupLabel: 'Bơm kim tiêm', unit: 'cai', unitLabel: 'Cái', barcode: '8935049027890', manufacturer: 'B. Braun', atcCode: '', bhxhCode: '2002', currentStock: 800, reorderPoint: 200, safetyStock: 50, maxStock: 1500, stockLevel: 'in_stock', stockValue: 3200000, unitPrice: 4000, batchCount: 2, nearestExpiryDate: '2028-06-15', expiryStatus: 'normal', warehouseId: 'wh-01', warehouseName: 'Kho chính', batches: [],
  },
  {
    id: 'item-028', code: 'V003', name: 'Bơm tiêm 20ml', genericName: 'Bơm tiêm', brandName: 'B. Braun', category: 'medical_supply', group: 'injection', groupLabel: 'Bơm kim tiêm', unit: 'cai', unitLabel: 'Cái', barcode: '8935049028901', manufacturer: 'B. Braun', atcCode: '', bhxhCode: '2003', currentStock: 600, reorderPoint: 150, safetyStock: 30, maxStock: 1000, stockLevel: 'in_stock', stockValue: 3000000, unitPrice: 5000, batchCount: 1, nearestExpiryDate: '2028-02-28', expiryStatus: 'normal', warehouseId: 'wh-01', warehouseName: 'Kho chính', batches: [],
  },
  {
    id: 'item-029', code: 'V004', name: 'Găng tay y tế size S', genericName: 'Găng tay y tế', brandName: 'Vietglove', category: 'medical_supply', group: 'protective', groupLabel: 'Bảo hộ', unit: 'doi', unitLabel: 'Đôi', barcode: '8935049029012', manufacturer: 'Vietglove', atcCode: '', bhxhCode: '2004', currentStock: 5000, reorderPoint: 1000, safetyStock: 300, maxStock: 10000, stockLevel: 'in_stock', stockValue: 5000000, unitPrice: 1000, batchCount: 3, nearestExpiryDate: '2028-12-31', expiryStatus: 'normal', warehouseId: 'wh-01', warehouseName: 'Kho chính', batches: [],
  },
  {
    id: 'item-030', code: 'V005', name: 'Găng tay y tế size M', genericName: 'Găng tay y tế', brandName: 'Vietglove', category: 'medical_supply', group: 'protective', groupLabel: 'Bảo hộ', unit: 'doi', unitLabel: 'Đôi', barcode: '8935049030123', manufacturer: 'Vietglove', atcCode: '', bhxhCode: '2005', currentStock: 4200, reorderPoint: 1000, safetyStock: 300, maxStock: 10000, stockLevel: 'in_stock', stockValue: 4200000, unitPrice: 1000, batchCount: 2, nearestExpiryDate: '2028-10-15', expiryStatus: 'normal', warehouseId: 'wh-01', warehouseName: 'Kho chính', batches: [],
  },
  {
    id: 'item-031', code: 'V006', name: 'Găng tay y tế size L', genericName: 'Găng tay y tế', brandName: 'Vietglove', category: 'medical_supply', group: 'protective', groupLabel: 'Bảo hộ', unit: 'doi', unitLabel: 'Đôi', barcode: '8935049031234', manufacturer: 'Vietglove', atcCode: '', bhxhCode: '2006', currentStock: 3800, reorderPoint: 1000, safetyStock: 300, maxStock: 10000, stockLevel: 'in_stock', stockValue: 3800000, unitPrice: 1000, batchCount: 2, nearestExpiryDate: '2028-09-20', expiryStatus: 'normal', warehouseId: 'wh-01', warehouseName: 'Kho chính', batches: [],
  },
  {
    id: 'item-032', code: 'V007', name: 'Bông gạc vô trùng 10x10cm', genericName: 'Bông gạc vô trùng', brandName: 'Bông Bạch Tuyết', category: 'medical_supply', group: 'wound_care', groupLabel: 'Chăm sóc vết thương', unit: 'goi', unitLabel: 'Gói', barcode: '8935049032345', manufacturer: 'Bông Bạch Tuyết', atcCode: '', bhxhCode: '2007', currentStock: 1500, reorderPoint: 300, safetyStock: 100, maxStock: 3000, stockLevel: 'in_stock', stockValue: 3000000, unitPrice: 2000, batchCount: 2, nearestExpiryDate: '2028-07-20', expiryStatus: 'normal', warehouseId: 'wh-01', warehouseName: 'Kho chính', batches: [],
  },
  {
    id: 'item-033', code: 'V008', name: 'Băng keo y tế cuộn', genericName: 'Băng keo y tế', brandName: 'Urgo', category: 'medical_supply', group: 'wound_care', groupLabel: 'Chăm sóc vết thương', unit: 'cuon', unitLabel: 'Cuộn', barcode: '8935049033456', manufacturer: 'Urgo', atcCode: '', bhxhCode: '2008', currentStock: 250, reorderPoint: 100, safetyStock: 30, maxStock: 600, stockLevel: 'in_stock', stockValue: 1250000, unitPrice: 5000, batchCount: 1, nearestExpiryDate: '2028-11-10', expiryStatus: 'normal', warehouseId: 'wh-01', warehouseName: 'Kho chính', batches: [],
  },
  {
    id: 'item-034', code: 'V009', name: 'Dây truyền dịch', genericName: 'Dây truyền dịch', brandName: 'B. Braun', category: 'medical_supply', group: 'infusion_set', groupLabel: 'Bộ truyền dịch', unit: 'bo', unitLabel: 'Bộ', barcode: '8935049034567', manufacturer: 'B. Braun', atcCode: '', bhxhCode: '2009', currentStock: 400, reorderPoint: 200, safetyStock: 50, maxStock: 1000, stockLevel: 'in_stock', stockValue: 4000000, unitPrice: 10000, batchCount: 2, nearestExpiryDate: '2028-05-15', expiryStatus: 'normal', warehouseId: 'wh-01', warehouseName: 'Kho chính', batches: [],
  },
  {
    id: 'item-035', code: 'V010', name: 'Kim luồn tĩnh mạch 20G', genericName: 'Kim luồn tĩnh mạch', brandName: 'B. Braun', category: 'medical_supply', group: 'injection', groupLabel: 'Bơm kim tiêm', unit: 'cai', unitLabel: 'Cái', barcode: '8935049035678', manufacturer: 'B. Braun', atcCode: '', bhxhCode: '2010', currentStock: 60, reorderPoint: 200, safetyStock: 50, maxStock: 1000, stockLevel: 'low_stock', stockValue: 480000, unitPrice: 8000, batchCount: 1, nearestExpiryDate: '2026-07-30', expiryStatus: 'expiring_soon', warehouseId: 'wh-01', warehouseName: 'Kho chính', batches: [],
  },
  {
    id: 'item-036', code: 'V011', name: 'Khẩu trang y tế 4 lớp', genericName: 'Khẩu trang y tế', brandName: 'Famapro', category: 'medical_supply', group: 'protective', groupLabel: 'Bảo hộ', unit: 'cai', unitLabel: 'Cái', barcode: '8935049036789', manufacturer: 'Famapro', atcCode: '', bhxhCode: '2011', currentStock: 10000, reorderPoint: 2000, safetyStock: 500, maxStock: 8000, stockLevel: 'over_stock', stockValue: 5000000, unitPrice: 500, batchCount: 3, nearestExpiryDate: '2028-12-31', expiryStatus: 'normal', warehouseId: 'wh-01', warehouseName: 'Kho chính', batches: [],
  },
  {
    id: 'item-037', code: 'V012', name: 'Bông cầu máu cầm', genericName: 'Bông cầm máu', brandName: 'Bông Bạch Tuyết', category: 'medical_supply', group: 'wound_care', groupLabel: 'Chăm sóc vết thương', unit: 'goi', unitLabel: 'Gói', barcode: '8935049037890', manufacturer: 'Bông Bạch Tuyết', atcCode: '', bhxhCode: '2012', currentStock: 700, reorderPoint: 200, safetyStock: 50, maxStock: 1500, stockLevel: 'in_stock', stockValue: 1050000, unitPrice: 1500, batchCount: 2, nearestExpiryDate: '2028-04-10', expiryStatus: 'normal', warehouseId: 'wh-01', warehouseName: 'Kho chính', batches: [],
  },
  {
    id: 'item-038', code: 'V013', name: 'Ống nghiệm lấy máu EDTA', genericName: 'Ống nghiệm EDTA', brandName: 'BD Vacutainer', category: 'medical_supply', group: 'diagnostic', groupLabel: 'Chẩn đoán', unit: 'cai', unitLabel: 'Cái', barcode: '8935049038901', manufacturer: 'BD', atcCode: '', bhxhCode: '2013', currentStock: 1200, reorderPoint: 300, safetyStock: 100, maxStock: 2500, stockLevel: 'in_stock', stockValue: 3600000, unitPrice: 3000, batchCount: 2, nearestExpiryDate: '2027-11-25', expiryStatus: 'normal', warehouseId: 'wh-01', warehouseName: 'Kho chính', batches: [],
  },
  {
    id: 'item-039', code: 'V014', name: 'Cồn sát trùng 70% 500ml', genericName: 'Ethanol 70%', brandName: 'Cồn y tế', category: 'medical_supply', group: 'wound_care', groupLabel: 'Chăm sóc vết thương', unit: 'chai', unitLabel: 'Chai', barcode: '8935049039012', manufacturer: 'Nam Việt', atcCode: '', bhxhCode: '2014', currentStock: 180, reorderPoint: 100, safetyStock: 30, maxStock: 500, stockLevel: 'in_stock', stockValue: 2700000, unitPrice: 15000, batchCount: 2, nearestExpiryDate: '2027-10-05', expiryStatus: 'normal', warehouseId: 'wh-01', warehouseName: 'Kho chính', batches: [],
  },
  {
    id: 'item-040', code: 'V015', name: 'Povidone Iodine 10% 500ml', genericName: 'Povidone Iodine', brandName: 'Betadine', category: 'medical_supply', group: 'wound_care', groupLabel: 'Chăm sóc vết thương', unit: 'chai', unitLabel: 'Chai', barcode: '8935049040123', manufacturer: 'Mundipharma', atcCode: '', bhxhCode: '2015', currentStock: 90, reorderPoint: 50, safetyStock: 15, maxStock: 300, stockLevel: 'in_stock', stockValue: 4050000, unitPrice: 45000, batchCount: 1, nearestExpiryDate: '2027-05-20', expiryStatus: 'normal', warehouseId: 'wh-01', warehouseName: 'Kho chính', batches: [],
  },
  {
    id: 'item-041', code: 'V016', name: 'Kim tiêm 23G', genericName: 'Kim tiêm', brandName: 'B. Braun', category: 'medical_supply', group: 'injection', groupLabel: 'Bơm kim tiêm', unit: 'cai', unitLabel: 'Cái', barcode: '8935049041234', manufacturer: 'B. Braun', atcCode: '', bhxhCode: '2016', currentStock: 3000, reorderPoint: 500, safetyStock: 150, maxStock: 5000, stockLevel: 'in_stock', stockValue: 1500000, unitPrice: 500, batchCount: 2, nearestExpiryDate: '2028-08-18', expiryStatus: 'normal', warehouseId: 'wh-01', warehouseName: 'Kho chính', batches: [],
  },
  {
    id: 'item-042', code: 'T026', name: 'Metoprolol 50mg', genericName: 'Metoprolol', brandName: 'Betaloc', category: 'medicine', group: 'cardiovascular', groupLabel: 'Tim mạch', unit: 'vien', unitLabel: 'Viên', barcode: '8935049042345', manufacturer: 'DHG Pharma', atcCode: 'C07AB02', bhxhCode: '1026', currentStock: 40, reorderPoint: 200, safetyStock: 50, maxStock: 1500, stockLevel: 'low_stock', stockValue: 160000, unitPrice: 4000, batchCount: 1, nearestExpiryDate: '2026-04-08', expiryStatus: 'expiring_soon', warehouseId: 'wh-02', warehouseName: 'Kho phòng khám', batches: [],
  },
  {
    id: 'item-043', code: 'T027', name: 'Bisoprolol 5mg', genericName: 'Bisoprolol', brandName: 'Concor', category: 'medicine', group: 'cardiovascular', groupLabel: 'Tim mạch', unit: 'vien', unitLabel: 'Viên', barcode: '8935049043456', manufacturer: 'Traphaco', atcCode: 'C07AB07', bhxhCode: '1027', currentStock: 750, reorderPoint: 200, safetyStock: 50, maxStock: 2000, stockLevel: 'in_stock', stockValue: 3375000, unitPrice: 4500, batchCount: 2, nearestExpiryDate: '2027-09-12', expiryStatus: 'normal', warehouseId: 'wh-02', warehouseName: 'Kho phòng khám', batches: [],
  },
];

// ============================================================
// Batch/Lot data (linked to some items)
// ============================================================

export const mockBatchLots: BatchLot[] = [
  { id: 'lot-001', stockItemId: 'item-001', lotNumber: 'LOT-PA-001', manufacturingDate: '2025-09-01', expiryDate: '2027-09-15', quantity: 2000, warehouseId: 'wh-01', warehouseName: 'Kho chính', expiryStatus: 'normal', daysUntilExpiry: 546 },
  { id: 'lot-002', stockItemId: 'item-001', lotNumber: 'LOT-PA-002', manufacturingDate: '2025-12-01', expiryDate: '2027-12-01', quantity: 2000, warehouseId: 'wh-01', warehouseName: 'Kho chính', expiryStatus: 'normal', daysUntilExpiry: 623 },
  { id: 'lot-003', stockItemId: 'item-001', lotNumber: 'LOT-PA-003', manufacturingDate: '2026-01-15', expiryDate: '2028-01-15', quantity: 1000, warehouseId: 'wh-01', warehouseName: 'Kho chính', expiryStatus: 'normal', daysUntilExpiry: 668 },
  { id: 'lot-004', stockItemId: 'item-002', lotNumber: 'LOT-AM-001', manufacturingDate: '2024-06-20', expiryDate: '2026-06-20', quantity: 80, warehouseId: 'wh-01', warehouseName: 'Kho chính', expiryStatus: 'expiring_soon', daysUntilExpiry: 94 },
  { id: 'lot-005', stockItemId: 'item-002', lotNumber: 'LOT-AM-002', manufacturingDate: '2025-01-10', expiryDate: '2027-01-10', quantity: 40, warehouseId: 'wh-01', warehouseName: 'Kho chính', expiryStatus: 'normal', daysUntilExpiry: 298 },
  { id: 'lot-006', stockItemId: 'item-009', lotNumber: 'LOT-AZ-001', manufacturingDate: '2024-05-01', expiryDate: '2026-05-10', quantity: 80, warehouseId: 'wh-01', warehouseName: 'Kho chính', expiryStatus: 'expiring_soon', daysUntilExpiry: 53 },
  { id: 'lot-007', stockItemId: 'item-017', lotNumber: 'LOT-RL-001', manufacturingDate: '2024-04-15', expiryDate: '2026-04-15', quantity: 180, warehouseId: 'wh-01', warehouseName: 'Kho chính', expiryStatus: 'expiring_soon', daysUntilExpiry: 28 },
  { id: 'lot-008', stockItemId: 'item-025', lotNumber: 'LOT-CL-001', manufacturingDate: '2024-03-25', expiryDate: '2026-03-25', quantity: 350, warehouseId: 'wh-01', warehouseName: 'Kho chính', expiryStatus: 'expired', daysUntilExpiry: -7 },
  { id: 'lot-009', stockItemId: 'item-035', lotNumber: 'LOT-KL-001', manufacturingDate: '2024-07-30', expiryDate: '2026-07-30', quantity: 60, warehouseId: 'wh-01', warehouseName: 'Kho chính', expiryStatus: 'expiring_soon', daysUntilExpiry: 134 },
  { id: 'lot-010', stockItemId: 'item-042', lotNumber: 'LOT-MP-001', manufacturingDate: '2024-04-08', expiryDate: '2026-04-08', quantity: 40, warehouseId: 'wh-02', warehouseName: 'Kho phòng khám', expiryStatus: 'expiring_soon', daysUntilExpiry: 21 },
];

// ============================================================
// Goods Receipts
// ============================================================

export const mockGoodsReceipts: GoodsReceipt[] = [
  {
    id: 'gr-001', code: 'PN-2603-0001', receiptDate: '2026-03-18', warehouseId: 'wh-01', warehouseName: 'Kho chính', supplierId: 'sup-01', supplierName: 'Công ty TNHH Dược phẩm Hậu Giang', invoiceNumber: 'HĐ-DHG-0345', purchaseOrderCode: 'PO-2603-0001', status: 'approved', items: [], totalItems: 5, totalAmount: 25750000, createdBy: 'Nguyễn Văn An', createdAt: '2026-03-18T08:30:00', approvedBy: 'Trần Thị Bích', approvedAt: '2026-03-18T09:15:00', notes: 'Nhập đợt 1 tháng 3',
  },
  {
    id: 'gr-002', code: 'PN-2603-0002', receiptDate: '2026-03-17', warehouseId: 'wh-01', warehouseName: 'Kho chính', supplierId: 'sup-02', supplierName: 'Công ty CP Traphaco', invoiceNumber: 'HĐ-TRA-1234', purchaseOrderCode: 'PO-2603-0002', status: 'approved', items: [], totalItems: 3, totalAmount: 18500000, createdBy: 'Lê Minh Tuấn', createdAt: '2026-03-17T10:00:00', approvedBy: 'Trần Thị Bích', approvedAt: '2026-03-17T11:30:00', notes: '',
  },
  {
    id: 'gr-003', code: 'PN-2603-0003', receiptDate: '2026-03-16', warehouseId: 'wh-02', warehouseName: 'Kho phòng khám', supplierId: 'sup-03', supplierName: 'Công ty Dược Sài Gòn (Sapharco)', invoiceNumber: 'HĐ-SAP-5678', purchaseOrderCode: '', status: 'pending', items: [], totalItems: 4, totalAmount: 32000000, createdBy: 'Phạm Hoàng Dũng', createdAt: '2026-03-16T14:20:00', approvedBy: '', approvedAt: '', notes: 'Chờ duyệt — kiểm tra lại số lượng',
  },
  {
    id: 'gr-004', code: 'PN-2603-0004', receiptDate: '2026-03-15', warehouseId: 'wh-01', warehouseName: 'Kho chính', supplierId: 'sup-06', supplierName: 'Công ty TNHH B. Braun Việt Nam', invoiceNumber: 'HĐ-BBR-9012', purchaseOrderCode: 'PO-2602-0008', status: 'approved', items: [], totalItems: 6, totalAmount: 45600000, createdBy: 'Nguyễn Văn An', createdAt: '2026-03-15T09:00:00', approvedBy: 'Trần Thị Bích', approvedAt: '2026-03-15T10:00:00', notes: 'Vật tư y tế đợt quý 1',
  },
  {
    id: 'gr-005', code: 'PN-2603-0005', receiptDate: '2026-03-14', warehouseId: 'wh-01', warehouseName: 'Kho chính', supplierId: 'sup-04', supplierName: 'Công ty CP Pymepharco', invoiceNumber: 'HĐ-PYM-3456', purchaseOrderCode: 'PO-2603-0003', status: 'approved', items: [], totalItems: 2, totalAmount: 12800000, createdBy: 'Lê Minh Tuấn', createdAt: '2026-03-14T08:45:00', approvedBy: 'Trần Thị Bích', approvedAt: '2026-03-14T09:30:00', notes: '',
  },
  {
    id: 'gr-006', code: 'PN-2603-0006', receiptDate: '2026-03-13', warehouseId: 'wh-01', warehouseName: 'Kho chính', supplierId: 'sup-01', supplierName: 'Công ty TNHH Dược phẩm Hậu Giang', invoiceNumber: 'HĐ-DHG-0344', purchaseOrderCode: '', status: 'draft', items: [], totalItems: 3, totalAmount: 8900000, createdBy: 'Nguyễn Văn An', createdAt: '2026-03-13T16:00:00', approvedBy: '', approvedAt: '', notes: 'Nháp — chờ xác nhận từ NCC',
  },
  {
    id: 'gr-007', code: 'PN-2603-0007', receiptDate: '2026-03-12', warehouseId: 'wh-02', warehouseName: 'Kho phòng khám', supplierId: 'sup-05', supplierName: 'Công ty CP Thiết bị Y tế Việt Nhật', invoiceNumber: 'HĐ-JVC-7890', purchaseOrderCode: 'PO-2602-0010', status: 'approved', items: [], totalItems: 8, totalAmount: 52300000, createdBy: 'Phạm Hoàng Dũng', createdAt: '2026-03-12T11:00:00', approvedBy: 'Trần Thị Bích', approvedAt: '2026-03-12T14:00:00', notes: '',
  },
  {
    id: 'gr-008', code: 'PN-2603-0008', receiptDate: '2026-03-11', warehouseId: 'wh-01', warehouseName: 'Kho chính', supplierId: 'sup-02', supplierName: 'Công ty CP Traphaco', invoiceNumber: 'HĐ-TRA-1230', purchaseOrderCode: '', status: 'rejected', items: [], totalItems: 2, totalAmount: 7200000, createdBy: 'Lê Minh Tuấn', createdAt: '2026-03-11T09:30:00', approvedBy: 'Trần Thị Bích', approvedAt: '2026-03-11T10:00:00', notes: 'Từ chối — hạn dùng quá ngắn',
  },
  {
    id: 'gr-009', code: 'PN-2603-0009', receiptDate: '2026-03-10', warehouseId: 'wh-01', warehouseName: 'Kho chính', supplierId: 'sup-03', supplierName: 'Công ty Dược Sài Gòn (Sapharco)', invoiceNumber: 'HĐ-SAP-5670', purchaseOrderCode: 'PO-2602-0012', status: 'approved', items: [], totalItems: 4, totalAmount: 28900000, createdBy: 'Nguyễn Văn An', createdAt: '2026-03-10T08:00:00', approvedBy: 'Trần Thị Bích', approvedAt: '2026-03-10T09:45:00', notes: '',
  },
  {
    id: 'gr-010', code: 'PN-2603-0010', receiptDate: '2026-03-09', warehouseId: 'wh-01', warehouseName: 'Kho chính', supplierId: 'sup-06', supplierName: 'Công ty TNHH B. Braun Việt Nam', invoiceNumber: 'HĐ-BBR-9010', purchaseOrderCode: '', status: 'cancelled', items: [], totalItems: 1, totalAmount: 5400000, createdBy: 'Lê Minh Tuấn', createdAt: '2026-03-09T15:00:00', approvedBy: '', approvedAt: '', notes: 'Huỷ — đặt trùng',
  },
  {
    id: 'gr-011', code: 'PN-2603-0011', receiptDate: '2026-03-18', warehouseId: 'wh-01', warehouseName: 'Kho chính', supplierId: 'sup-04', supplierName: 'Công ty CP Pymepharco', invoiceNumber: 'HĐ-PYM-3460', purchaseOrderCode: '', status: 'pending', items: [], totalItems: 5, totalAmount: 15200000, createdBy: 'Nguyễn Văn An', createdAt: '2026-03-18T11:00:00', approvedBy: '', approvedAt: '', notes: 'Đang chờ duyệt',
  },
];

// ============================================================
// Goods Issues
// ============================================================

export const mockGoodsIssues: GoodsIssue[] = [
  {
    id: 'gi-001', code: 'PX-2603-0001', issueDate: '2026-03-18', issueType: 'department_internal', sourceWarehouseId: 'wh-01', sourceWarehouseName: 'Kho chính', destinationDepartment: 'Khoa Nội', status: 'issued', items: [], totalItems: 4, totalAmount: 8500000, createdBy: 'Nguyễn Văn An', createdAt: '2026-03-18T07:30:00', approvedBy: 'Trần Thị Bích', approvedAt: '2026-03-18T08:00:00', notes: 'Xuất thuốc đợt sáng',
  },
  {
    id: 'gi-002', code: 'PX-2603-0002', issueDate: '2026-03-18', issueType: 'patient_dispensing', sourceWarehouseId: 'wh-02', sourceWarehouseName: 'Kho phòng khám', destinationDepartment: 'Phòng khám Ngoại trú', status: 'issued', items: [], totalItems: 3, totalAmount: 450000, createdBy: 'Phạm Hoàng Dũng', createdAt: '2026-03-18T09:00:00', approvedBy: 'Phạm Hoàng Dũng', approvedAt: '2026-03-18T09:05:00', notes: 'Cấp phát theo đơn thuốc',
  },
  {
    id: 'gi-003', code: 'PX-2603-0003', issueDate: '2026-03-17', issueType: 'department_internal', sourceWarehouseId: 'wh-01', sourceWarehouseName: 'Kho chính', destinationDepartment: 'Khoa Cấp cứu', status: 'approved', items: [], totalItems: 6, totalAmount: 12300000, createdBy: 'Nguyễn Văn An', createdAt: '2026-03-17T14:00:00', approvedBy: 'Trần Thị Bích', approvedAt: '2026-03-17T14:30:00', notes: 'Bổ sung vật tư cấp cứu',
  },
  {
    id: 'gi-004', code: 'PX-2603-0004', issueDate: '2026-03-16', issueType: 'disposal', sourceWarehouseId: 'wh-01', sourceWarehouseName: 'Kho chính', destinationDepartment: '', status: 'issued', items: [], totalItems: 2, totalAmount: 3150000, createdBy: 'Nguyễn Văn An', createdAt: '2026-03-16T10:00:00', approvedBy: 'Trần Thị Bích', approvedAt: '2026-03-16T10:30:00', notes: 'Tiêu huỷ thuốc hết hạn',
  },
  {
    id: 'gi-005', code: 'PX-2603-0005', issueDate: '2026-03-18', issueType: 'department_internal', sourceWarehouseId: 'wh-01', sourceWarehouseName: 'Kho chính', destinationDepartment: 'Khoa Ngoại', status: 'pending', items: [], totalItems: 5, totalAmount: 6700000, createdBy: 'Lê Minh Tuấn', createdAt: '2026-03-18T10:30:00', approvedBy: '', approvedAt: '', notes: 'Chờ duyệt',
  },
  {
    id: 'gi-006', code: 'PX-2603-0006', issueDate: '2026-03-15', issueType: 'return_supplier', sourceWarehouseId: 'wh-01', sourceWarehouseName: 'Kho chính', destinationDepartment: 'Công ty CP Traphaco', status: 'issued', items: [], totalItems: 1, totalAmount: 7200000, createdBy: 'Nguyễn Văn An', createdAt: '2026-03-15T11:00:00', approvedBy: 'Trần Thị Bích', approvedAt: '2026-03-15T11:30:00', notes: 'Trả NCC — thuốc lỗi',
  },
];

// ============================================================
// Recent Transactions
// ============================================================

export const mockTransactions: StockTransaction[] = [
  { id: 'tx-001', timestamp: '2026-03-18T09:30:00', movementType: 'receipt', documentCode: 'PN-2603-0001', stockItemName: 'Paracetamol 500mg', stockItemCode: 'T001', quantity: 1000, warehouseName: 'Kho chính', performedBy: 'Nguyễn Văn An' },
  { id: 'tx-002', timestamp: '2026-03-18T09:15:00', movementType: 'issue', documentCode: 'PX-2603-0001', stockItemName: 'Amoxicillin 500mg', stockItemCode: 'T002', quantity: -50, warehouseName: 'Kho chính', performedBy: 'Nguyễn Văn An' },
  { id: 'tx-003', timestamp: '2026-03-18T08:45:00', movementType: 'receipt', documentCode: 'PN-2603-0001', stockItemName: 'Omeprazole 20mg', stockItemCode: 'T003', quantity: 500, warehouseName: 'Kho chính', performedBy: 'Nguyễn Văn An' },
  { id: 'tx-004', timestamp: '2026-03-18T08:00:00', movementType: 'issue', documentCode: 'PX-2603-0002', stockItemName: 'Amlodipine 5mg', stockItemCode: 'T004', quantity: -30, warehouseName: 'Kho phòng khám', performedBy: 'Phạm Hoàng Dũng' },
  { id: 'tx-005', timestamp: '2026-03-17T16:00:00', movementType: 'transfer', documentCode: 'CK-2603-0001', stockItemName: 'Losartan 50mg', stockItemCode: 'T007', quantity: -100, warehouseName: 'Kho chính', performedBy: 'Lê Minh Tuấn' },
  { id: 'tx-006', timestamp: '2026-03-17T15:30:00', movementType: 'disposal', documentCode: 'PX-2603-0004', stockItemName: 'Clarithromycin 500mg', stockItemCode: 'T025', quantity: -50, warehouseName: 'Kho chính', performedBy: 'Nguyễn Văn An' },
  { id: 'tx-007', timestamp: '2026-03-17T14:00:00', movementType: 'receipt', documentCode: 'PN-2603-0002', stockItemName: 'Vitamin C 500mg', stockItemCode: 'T014', quantity: 2000, warehouseName: 'Kho chính', performedBy: 'Lê Minh Tuấn' },
  { id: 'tx-008', timestamp: '2026-03-17T11:00:00', movementType: 'issue', documentCode: 'PX-2603-0003', stockItemName: 'Bơm tiêm 10ml', stockItemCode: 'V002', quantity: -100, warehouseName: 'Kho chính', performedBy: 'Nguyễn Văn An' },
  { id: 'tx-009', timestamp: '2026-03-17T10:30:00', movementType: 'adjustment_up', documentCode: 'DC-2603-0001', stockItemName: 'Găng tay y tế size M', stockItemCode: 'V005', quantity: 50, warehouseName: 'Kho chính', performedBy: 'Trần Thị Bích' },
  { id: 'tx-010', timestamp: '2026-03-17T09:00:00', movementType: 'receipt', documentCode: 'PN-2603-0002', stockItemName: 'Cetirizine 10mg', stockItemCode: 'T010', quantity: 1500, warehouseName: 'Kho chính', performedBy: 'Lê Minh Tuấn' },
];
