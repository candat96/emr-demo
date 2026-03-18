// ============================================================
// Mock Data: Lab Orders — 25 orders voi ket qua mau
// Bao gom gia tri bat thuong va critical values
// ============================================================

import type {
  LabOrder,
  LabOrderStatus,
  LabOrderPriority,
  LabResult,
  ResultInterpretation,
  Specimen,
  SpecimenStatus,
} from '@/types/laboratory';

// ----------------------------------------------------------
// Helper: build results
// ----------------------------------------------------------
function result(
  id: string,
  orderId: string,
  testId: string,
  testCode: string,
  testName: string,
  testNameEn: string,
  value: number | string | null,
  unit: string,
  low: number | null,
  high: number | null,
  critLow: number | null,
  critHigh: number | null,
  interp: ResultInterpretation | null,
  opts?: Partial<LabResult>,
): LabResult {
  const isCritical = interp === 'LL' || interp === 'HH';
  return {
    id,
    orderId,
    testId,
    testCode,
    testName,
    testNameEn,
    value,
    unit,
    referenceRange: { low, high, criticalLow: critLow, criticalHigh: critHigh, unit },
    interpretation: interp,
    isCritical,
    previousValue: null,
    previousDate: undefined,
    deltaPercent: null,
    ...opts,
  };
}

function specimen(
  id: string,
  barcode: string,
  orderId: string,
  patientId: string,
  patientName: string,
  status: SpecimenStatus,
  priority: LabOrderPriority,
  tubeType: 'edta' | 'serum_sst' | 'heparin' | 'citrate' | 'fluoride' | 'heparin_lithium' | 'no_additive',
  testNames: string[],
  opts?: Partial<Specimen>,
): Specimen {
  return {
    id,
    barcode,
    orderId,
    patientId,
    patientName,
    specimenType: 'blood',
    tubeType,
    tubeCount: 1,
    status,
    testNames,
    priority,
    ...opts,
  };
}

// ----------------------------------------------------------
// Orders
// ----------------------------------------------------------

export const mockLabOrders: LabOrder[] = [
  // --- ORDER 1: CBC + Glucose — STAT, Critical HGB ---
  {
    id: 'lo-001',
    orderCode: 'LAB-2026-0001',
    patientId: 'p001',
    patientName: 'Nguyen Van An',
    patientMrn: 'BN-20260115-0001',
    patientGender: 'male',
    patientAge: 41,
    encounterId: 'enc-001',
    orderingDoctorId: 'dr-001',
    orderingDoctorName: 'BS. Tran Minh Duc',
    department: 'Noi tong hop',
    priority: 'stat',
    status: 'resulted',
    icdCodes: ['D64.9'],
    clinicalNote: 'Nghi ngo thieu mau nang, benh nhan xanh xao, met moi nhieu',
    orderedAt: '2026-03-18T07:30:00+07:00',
    collectedAt: '2026-03-18T07:45:00+07:00',
    receivedAt: '2026-03-18T08:00:00+07:00',
    resultedAt: '2026-03-18T08:45:00+07:00',
    tests: [
      { testId: 'panel-cbc', testCode: 'CBC', testName: 'Cong thuc mau toan phan', testNameEn: 'CBC', category: 'hematology', status: 'resulted',
        results: [
          result('r-001', 'lo-001', 'ht-001', 'WBC', 'Bach cau (WBC)', 'WBC', 12.5, '10^3/uL', 4.0, 10.0, 2.0, 30.0, 'H', { previousValue: 7.2, previousDate: '2026-02-15', deltaPercent: 73.6 }),
          result('r-002', 'lo-001', 'ht-002', 'RBC', 'Hong cau (RBC)', 'RBC', 3.1, '10^6/uL', 4.2, 5.9, 2.5, 7.0, 'L', { previousValue: 4.6, previousDate: '2026-02-15', deltaPercent: -32.6 }),
          result('r-003', 'lo-001', 'ht-003', 'HGB', 'Hemoglobin (HGB)', 'Hemoglobin', 5.2, 'g/dL', 12.0, 17.5, 7.0, 20.0, 'LL', { previousValue: 11.8, previousDate: '2026-02-15', deltaPercent: -55.9 }),
          result('r-004', 'lo-001', 'ht-004', 'HCT', 'Hematocrit (HCT)', 'Hematocrit', 18.5, '%', 36.0, 50.0, 20.0, 60.0, 'LL', { previousValue: 37.0, previousDate: '2026-02-15', deltaPercent: -50.0 }),
          result('r-005', 'lo-001', 'ht-005', 'PLT', 'Tieu cau (PLT)', 'Platelet', 250, '10^3/uL', 150, 400, 50, 1000, 'N'),
          result('r-006', 'lo-001', 'ht-006', 'MCV', 'MCV', 'MCV', 72, 'fL', 80, 100, 60, 120, 'L'),
          result('r-007', 'lo-001', 'ht-007', 'MCH', 'MCH', 'MCH', 24.5, 'pg', 27, 33, 20, 40, 'L'),
          result('r-008', 'lo-001', 'ht-008', 'MCHC', 'MCHC', 'MCHC', 32.5, 'g/dL', 32, 36, 28, 40, 'N'),
          result('r-009', 'lo-001', 'ht-009', 'NEU%', 'Bach cau trung tinh', 'Neutrophil %', 75, '%', 40, 70, 10, 90, 'H'),
          result('r-010', 'lo-001', 'ht-010', 'LYM%', 'Bach cau lympho', 'Lymphocyte %', 18, '%', 20, 40, 5, 80, 'L'),
        ],
      },
      { testId: 'bh-001', testCode: 'GLU', testName: 'Glucose (luc doi)', testNameEn: 'Fasting Glucose', category: 'biochemistry', status: 'resulted',
        results: [
          result('r-011', 'lo-001', 'bh-001', 'GLU', 'Glucose (luc doi)', 'Fasting Glucose', 95, 'mg/dL', 70, 100, 40, 400, 'N'),
        ],
      },
    ],
    specimens: [
      specimen('sp-001', 'SP-TN-20260318-0001', 'lo-001', 'p001', 'Nguyen Van An', 'completed', 'stat', 'edta', ['CBC'], { collectedBy: 'DD. Pham Ngoc Anh', collectedAt: '2026-03-18T07:45:00+07:00', collectionSite: 'left_arm', receivedBy: 'KTV. Le Thi Hoa', receivedAt: '2026-03-18T08:00:00+07:00', department: 'Noi tong hop', room: 'Phong 301', bed: 'Giuong 5' }),
      specimen('sp-002', 'SP-TN-20260318-0002', 'lo-001', 'p001', 'Nguyen Van An', 'completed', 'stat', 'fluoride', ['Glucose'], { collectedBy: 'DD. Pham Ngoc Anh', collectedAt: '2026-03-18T07:45:00+07:00', collectionSite: 'left_arm', receivedBy: 'KTV. Le Thi Hoa', receivedAt: '2026-03-18T08:00:00+07:00' }),
    ],
  },

  // --- ORDER 2: Liver Function — Routine, AST/ALT elevated ---
  {
    id: 'lo-002',
    orderCode: 'LAB-2026-0002',
    patientId: 'p002',
    patientName: 'Tran Thi Bich',
    patientMrn: 'BN-20260115-0002',
    patientGender: 'female',
    patientAge: 55,
    encounterId: 'enc-002',
    orderingDoctorId: 'dr-002',
    orderingDoctorName: 'BS. Le Quoc Hung',
    department: 'Noi tieu hoa',
    priority: 'routine',
    status: 'verified',
    icdCodes: ['K76.0'],
    clinicalNote: 'Kiem tra chuc nang gan dinh ky',
    orderedAt: '2026-03-18T08:00:00+07:00',
    collectedAt: '2026-03-18T08:30:00+07:00',
    receivedAt: '2026-03-18T09:00:00+07:00',
    resultedAt: '2026-03-18T10:30:00+07:00',
    verifiedAt: '2026-03-18T11:00:00+07:00',
    tests: [
      { testId: 'panel-liver', testCode: 'LIVER', testName: 'Chuc nang gan', testNameEn: 'Liver Panel', category: 'biochemistry', status: 'verified',
        results: [
          result('r-020', 'lo-002', 'bh-005', 'AST', 'AST (SGOT)', 'AST', 85, 'U/L', 0, 40, null, 1000, 'H', { previousValue: 52, previousDate: '2026-01-20', deltaPercent: 63.5 }),
          result('r-021', 'lo-002', 'bh-006', 'ALT', 'ALT (SGPT)', 'ALT', 120, 'U/L', 0, 41, null, 1000, 'H', { previousValue: 68, previousDate: '2026-01-20', deltaPercent: 76.5 }),
          result('r-022', 'lo-002', 'bh-007', 'GGT', 'GGT', 'GGT', 95, 'U/L', 0, 60, null, 500, 'H'),
          result('r-023', 'lo-002', 'bh-008', 'ALP', 'ALP', 'ALP', 130, 'U/L', 44, 147, null, 500, 'N'),
          result('r-024', 'lo-002', 'bh-009', 'TBIL', 'Bilirubin toan phan', 'Total Bilirubin', 1.8, 'mg/dL', 0.1, 1.2, null, 15.0, 'H'),
          result('r-025', 'lo-002', 'bh-010', 'DBIL', 'Bilirubin truc tiep', 'Direct Bilirubin', 0.6, 'mg/dL', 0, 0.3, null, 10.0, 'H'),
          result('r-026', 'lo-002', 'bh-011', 'ALB', 'Albumin', 'Albumin', 3.2, 'g/dL', 3.5, 5.2, 2.0, 6.0, 'L'),
          result('r-027', 'lo-002', 'bh-012', 'TP', 'Protein toan phan', 'Total Protein', 6.8, 'g/dL', 6.0, 8.3, 4.0, 10.0, 'N'),
        ],
      },
    ],
    specimens: [
      specimen('sp-003', 'SP-TN-20260318-0003', 'lo-002', 'p002', 'Tran Thi Bich', 'completed', 'routine', 'serum_sst', ['Chuc nang gan']),
    ],
  },

  // --- ORDER 3: HbA1c + Glucose — Routine, diabetic ---
  {
    id: 'lo-003',
    orderCode: 'LAB-2026-0003',
    patientId: 'p003',
    patientName: 'Le Hoang Cuong',
    patientMrn: 'BN-20260115-0003',
    patientGender: 'male',
    patientAge: 62,
    encounterId: 'enc-003',
    orderingDoctorId: 'dr-001',
    orderingDoctorName: 'BS. Tran Minh Duc',
    department: 'Noi tiet',
    priority: 'routine',
    status: 'approved',
    icdCodes: ['E11.9'],
    clinicalNote: 'Kiem tra tieu duong dinh ky',
    orderedAt: '2026-03-17T09:00:00+07:00',
    collectedAt: '2026-03-17T09:30:00+07:00',
    receivedAt: '2026-03-17T10:00:00+07:00',
    resultedAt: '2026-03-17T11:00:00+07:00',
    verifiedAt: '2026-03-17T11:30:00+07:00',
    approvedAt: '2026-03-17T12:00:00+07:00',
    tests: [
      { testId: 'bh-002', testCode: 'HBA1C', testName: 'HbA1c', testNameEn: 'HbA1c', category: 'biochemistry', status: 'approved',
        results: [
          result('r-030', 'lo-003', 'bh-002', 'HBA1C', 'HbA1c', 'HbA1c', 8.2, '%', 4.0, 5.6, null, 14.0, 'H', { previousValue: 7.5, previousDate: '2025-12-17', deltaPercent: 9.3 }),
        ],
      },
      { testId: 'bh-001', testCode: 'GLU', testName: 'Glucose (luc doi)', testNameEn: 'Fasting Glucose', category: 'biochemistry', status: 'approved',
        results: [
          result('r-031', 'lo-003', 'bh-001', 'GLU', 'Glucose (luc doi)', 'Fasting Glucose', 185, 'mg/dL', 70, 100, 40, 400, 'H', { previousValue: 142, previousDate: '2025-12-17', deltaPercent: 30.3 }),
        ],
      },
    ],
    specimens: [
      specimen('sp-004', 'SP-TN-20260317-0001', 'lo-003', 'p003', 'Le Hoang Cuong', 'completed', 'routine', 'edta', ['HbA1c']),
      specimen('sp-005', 'SP-TN-20260317-0002', 'lo-003', 'p003', 'Le Hoang Cuong', 'completed', 'routine', 'fluoride', ['Glucose']),
    ],
  },

  // --- ORDER 4: Renal function — Urgent, K+ critical high ---
  {
    id: 'lo-004',
    orderCode: 'LAB-2026-0004',
    patientId: 'p004',
    patientName: 'Pham Thi Dung',
    patientMrn: 'BN-20260115-0004',
    patientGender: 'female',
    patientAge: 70,
    encounterId: 'enc-004',
    orderingDoctorId: 'dr-003',
    orderingDoctorName: 'BS. Nguyen Thi Lan',
    department: 'Cap cuu',
    priority: 'urgent',
    status: 'resulted',
    icdCodes: ['N17.9'],
    clinicalNote: 'Suy than cap, thieu nieu',
    orderedAt: '2026-03-18T06:00:00+07:00',
    collectedAt: '2026-03-18T06:15:00+07:00',
    receivedAt: '2026-03-18T06:30:00+07:00',
    resultedAt: '2026-03-18T07:15:00+07:00',
    tests: [
      { testId: 'panel-renal', testCode: 'RENAL', testName: 'Chuc nang than', testNameEn: 'Renal Panel', category: 'biochemistry', status: 'resulted',
        results: [
          result('r-040', 'lo-004', 'bh-003', 'BUN', 'Ure mau', 'BUN', 85, 'mg/dL', 7, 20, 2, 100, 'H'),
          result('r-041', 'lo-004', 'bh-004', 'CRE', 'Creatinine', 'Creatinine', 5.8, 'mg/dL', 0.6, 1.2, 0.3, 10.0, 'H'),
          result('r-042', 'lo-004', 'bh-018', 'NA', 'Natri (Na+)', 'Sodium', 128, 'mmol/L', 136, 145, 120, 160, 'L'),
          result('r-043', 'lo-004', 'bh-019', 'K', 'Kali (K+)', 'Potassium', 6.8, 'mmol/L', 3.5, 5.1, 2.5, 6.5, 'HH'),
          result('r-044', 'lo-004', 'bh-020', 'CL', 'Clo (Cl-)', 'Chloride', 92, 'mmol/L', 98, 106, 80, 120, 'L'),
        ],
      },
    ],
    specimens: [
      specimen('sp-006', 'SP-TN-20260318-0006', 'lo-004', 'p004', 'Pham Thi Dung', 'completed', 'urgent', 'heparin', ['Chuc nang than']),
    ],
  },

  // --- ORDER 5: Coagulation — Processing ---
  {
    id: 'lo-005',
    orderCode: 'LAB-2026-0005',
    patientId: 'p005',
    patientName: 'Vo Minh E',
    patientMrn: 'BN-20260115-0005',
    patientGender: 'male',
    patientAge: 48,
    encounterId: 'enc-005',
    orderingDoctorId: 'dr-004',
    orderingDoctorName: 'BS. Hoang Van Quang',
    department: 'Ngoai tong hop',
    priority: 'urgent',
    status: 'processing',
    icdCodes: ['Z01.812'],
    clinicalNote: 'Kiem tra dong mau truoc mo',
    orderedAt: '2026-03-18T09:00:00+07:00',
    collectedAt: '2026-03-18T09:20:00+07:00',
    receivedAt: '2026-03-18T09:40:00+07:00',
    tests: [
      { testId: 'panel-coag', testCode: 'COAG', testName: 'Dong mau co ban', testNameEn: 'Coagulation Panel', category: 'coagulation', status: 'processing', results: [] },
    ],
    specimens: [
      specimen('sp-007', 'SP-TN-20260318-0007', 'lo-005', 'p005', 'Vo Minh E', 'processing', 'urgent', 'citrate', ['Dong mau']),
    ],
  },

  // --- ORDER 6: Lipid + Glucose — Pending collection ---
  {
    id: 'lo-006',
    orderCode: 'LAB-2026-0006',
    patientId: 'p006',
    patientName: 'Nguyen Thi Phuong',
    patientMrn: 'BN-20260115-0006',
    patientGender: 'female',
    patientAge: 45,
    encounterId: 'enc-006',
    orderingDoctorId: 'dr-001',
    orderingDoctorName: 'BS. Tran Minh Duc',
    department: 'Noi tiet',
    priority: 'routine',
    status: 'ordered',
    icdCodes: ['E78.5'],
    clinicalNote: 'Kiem tra mo mau dinh ky, can nhin an',
    orderedAt: '2026-03-18T10:00:00+07:00',
    tests: [
      { testId: 'panel-lipid', testCode: 'LIPID', testName: 'Bo mo mau', testNameEn: 'Lipid Profile', category: 'biochemistry', status: 'ordered', results: [] },
      { testId: 'bh-001', testCode: 'GLU', testName: 'Glucose (luc doi)', testNameEn: 'Fasting Glucose', category: 'biochemistry', status: 'ordered', results: [] },
    ],
    specimens: [
      specimen('sp-008', 'SP-TN-20260318-0008', 'lo-006', 'p006', 'Nguyen Thi Phuong', 'pending', 'routine', 'serum_sst', ['Lipid Profile'], { department: 'Noi tiet', room: 'Phong kham 2' }),
      specimen('sp-009', 'SP-TN-20260318-0009', 'lo-006', 'p006', 'Nguyen Thi Phuong', 'pending', 'routine', 'fluoride', ['Glucose'], { department: 'Noi tiet', room: 'Phong kham 2' }),
    ],
  },

  // --- ORDER 7: HIV, HBsAg, Anti-HCV — Ordered ---
  {
    id: 'lo-007',
    orderCode: 'LAB-2026-0007',
    patientId: 'p007',
    patientName: 'Do Quoc Gia',
    patientMrn: 'BN-20260115-0007',
    patientGender: 'male',
    patientAge: 35,
    encounterId: 'enc-007',
    orderingDoctorId: 'dr-004',
    orderingDoctorName: 'BS. Hoang Van Quang',
    department: 'Ngoai tong hop',
    priority: 'routine',
    status: 'collected',
    icdCodes: ['Z01.812'],
    clinicalNote: 'Sang loc truoc mo',
    orderedAt: '2026-03-18T08:30:00+07:00',
    collectedAt: '2026-03-18T09:00:00+07:00',
    tests: [
      { testId: 'md-001', testCode: 'HBSAG', testName: 'HBsAg', testNameEn: 'HBsAg', category: 'immunology', status: 'collected', results: [] },
      { testId: 'md-002', testCode: 'ANTIHCV', testName: 'Anti-HCV', testNameEn: 'Anti-HCV', category: 'immunology', status: 'collected', results: [] },
      { testId: 'md-003', testCode: 'HIV', testName: 'HIV Ag/Ab', testNameEn: 'HIV Ag/Ab', category: 'immunology', status: 'collected', results: [] },
    ],
    specimens: [
      specimen('sp-010', 'SP-TN-20260318-0010', 'lo-007', 'p007', 'Do Quoc Gia', 'collected', 'routine', 'serum_sst', ['HBsAg', 'Anti-HCV', 'HIV']),
    ],
  },

  // --- ORDER 8: TSH + FT4 --- Approved (normal)
  {
    id: 'lo-008',
    orderCode: 'LAB-2026-0008',
    patientId: 'p008',
    patientName: 'Bui Thi Ha',
    patientMrn: 'BN-20260115-0008',
    patientGender: 'female',
    patientAge: 38,
    encounterId: 'enc-008',
    orderingDoctorId: 'dr-005',
    orderingDoctorName: 'BS. Phan Thi My',
    department: 'Noi tiet',
    priority: 'routine',
    status: 'approved',
    icdCodes: ['E03.9'],
    clinicalNote: 'Kiem tra tuyen giap dinh ky',
    orderedAt: '2026-03-17T08:00:00+07:00',
    collectedAt: '2026-03-17T08:30:00+07:00',
    receivedAt: '2026-03-17T09:00:00+07:00',
    resultedAt: '2026-03-17T13:00:00+07:00',
    verifiedAt: '2026-03-17T13:30:00+07:00',
    approvedAt: '2026-03-17T14:00:00+07:00',
    tests: [
      { testId: 'nt-e01', testCode: 'TSH', testName: 'TSH', testNameEn: 'TSH', category: 'endocrine', status: 'approved',
        results: [
          result('r-060', 'lo-008', 'nt-e01', 'TSH', 'TSH', 'TSH', 2.45, 'mIU/L', 0.27, 4.20, 0.01, 50.0, 'N'),
        ],
      },
      { testId: 'nt-e02', testCode: 'FT4', testName: 'FT4', testNameEn: 'FT4', category: 'endocrine', status: 'approved',
        results: [
          result('r-061', 'lo-008', 'nt-e02', 'FT4', 'FT4', 'FT4', 1.25, 'ng/dL', 0.93, 1.70, 0.40, 5.0, 'N'),
        ],
      },
    ],
    specimens: [
      specimen('sp-011', 'SP-TN-20260317-0003', 'lo-008', 'p008', 'Bui Thi Ha', 'completed', 'routine', 'serum_sst', ['TSH', 'FT4']),
    ],
  },

  // --- ORDER 9: Urinalysis — Processing ---
  {
    id: 'lo-009',
    orderCode: 'LAB-2026-0009',
    patientId: 'p009',
    patientName: 'Hoang Van Ich',
    patientMrn: 'BN-20260115-0009',
    patientGender: 'male',
    patientAge: 55,
    encounterId: 'enc-009',
    orderingDoctorId: 'dr-003',
    orderingDoctorName: 'BS. Nguyen Thi Lan',
    department: 'Noi than',
    priority: 'routine',
    status: 'processing',
    icdCodes: ['N39.0'],
    clinicalNote: 'Nghi nhiem trung tieu, tieu buot',
    orderedAt: '2026-03-18T07:00:00+07:00',
    collectedAt: '2026-03-18T07:30:00+07:00',
    receivedAt: '2026-03-18T08:00:00+07:00',
    tests: [
      { testId: 'nt-001', testCode: 'UPH', testName: 'pH nuoc tieu', testNameEn: 'Urine pH', category: 'urinalysis', status: 'processing', results: [] },
      { testId: 'nt-005', testCode: 'UWBC', testName: 'Bach cau nuoc tieu', testNameEn: 'Urine WBC', category: 'urinalysis', status: 'processing', results: [] },
      { testId: 'nt-006', testCode: 'URBC', testName: 'Hong cau nuoc tieu', testNameEn: 'Urine RBC', category: 'urinalysis', status: 'processing', results: [] },
    ],
    specimens: [
      specimen('sp-012', 'SP-TN-20260318-0012', 'lo-009', 'p009', 'Hoang Van Ich', 'processing', 'routine', 'no_additive', ['Tong phan tich nuoc tieu']),
    ],
  },

  // --- ORDER 10: CRP + ESR — Resulted ---
  {
    id: 'lo-010',
    orderCode: 'LAB-2026-0010',
    patientId: 'p010',
    patientName: 'Dinh Thi Kim',
    patientMrn: 'BN-20260115-0010',
    patientGender: 'female',
    patientAge: 60,
    encounterId: 'enc-010',
    orderingDoctorId: 'dr-002',
    orderingDoctorName: 'BS. Le Quoc Hung',
    department: 'Co xuong khop',
    priority: 'routine',
    status: 'resulted',
    icdCodes: ['M06.9'],
    clinicalNote: 'Viem khop dang thap, kiem tra chi so viem',
    orderedAt: '2026-03-18T08:00:00+07:00',
    collectedAt: '2026-03-18T08:20:00+07:00',
    receivedAt: '2026-03-18T08:45:00+07:00',
    resultedAt: '2026-03-18T10:00:00+07:00',
    tests: [
      { testId: 'bh-023', testCode: 'CRP', testName: 'CRP', testNameEn: 'CRP', category: 'biochemistry', status: 'resulted',
        results: [
          result('r-070', 'lo-010', 'bh-023', 'CRP', 'CRP', 'CRP', 45.2, 'mg/L', 0, 5, null, 200, 'H'),
        ],
      },
      { testId: 'ht-011', testCode: 'ESR', testName: 'Toc do lang mau', testNameEn: 'ESR', category: 'hematology', status: 'resulted',
        results: [
          result('r-071', 'lo-010', 'ht-011', 'ESR', 'Toc do lang mau', 'ESR', 65, 'mm/h', 0, 20, null, 100, 'H'),
        ],
      },
    ],
    specimens: [
      specimen('sp-013', 'SP-TN-20260318-0013', 'lo-010', 'p010', 'Dinh Thi Kim', 'completed', 'routine', 'serum_sst', ['CRP']),
      specimen('sp-014', 'SP-TN-20260318-0014', 'lo-010', 'p010', 'Dinh Thi Kim', 'completed', 'routine', 'citrate', ['ESR']),
    ],
  },

  // --- ORDER 11-15: Various statuses for worklist variety ---
  {
    id: 'lo-011',
    orderCode: 'LAB-2026-0011',
    patientId: 'p011',
    patientName: 'Ly Van Lam',
    patientMrn: 'BN-20260115-0011',
    patientGender: 'male',
    patientAge: 42,
    encounterId: 'enc-011',
    orderingDoctorId: 'dr-001',
    orderingDoctorName: 'BS. Tran Minh Duc',
    department: 'Noi tong hop',
    priority: 'routine',
    status: 'ordered',
    icdCodes: ['Z00.00'],
    clinicalNote: 'Kham suc khoe tong quat',
    orderedAt: '2026-03-18T10:30:00+07:00',
    tests: [
      { testId: 'panel-cbc', testCode: 'CBC', testName: 'Cong thuc mau toan phan', testNameEn: 'CBC', category: 'hematology', status: 'ordered', results: [] },
      { testId: 'panel-liver', testCode: 'LIVER', testName: 'Chuc nang gan', testNameEn: 'Liver Panel', category: 'biochemistry', status: 'ordered', results: [] },
    ],
    specimens: [
      specimen('sp-015', 'SP-TN-20260318-0015', 'lo-011', 'p011', 'Ly Van Lam', 'pending', 'routine', 'edta', ['CBC'], { department: 'Noi tong hop', room: 'Phong 201' }),
      specimen('sp-016', 'SP-TN-20260318-0016', 'lo-011', 'p011', 'Ly Van Lam', 'pending', 'routine', 'serum_sst', ['Chuc nang gan'], { department: 'Noi tong hop', room: 'Phong 201' }),
    ],
  },

  {
    id: 'lo-012',
    orderCode: 'LAB-2026-0012',
    patientId: 'p012',
    patientName: 'Ngo Thi Mai',
    patientMrn: 'BN-20260115-0012',
    patientGender: 'female',
    patientAge: 33,
    encounterId: 'enc-012',
    orderingDoctorId: 'dr-005',
    orderingDoctorName: 'BS. Phan Thi My',
    department: 'San',
    priority: 'stat',
    status: 'ordered',
    icdCodes: ['O99.0'],
    clinicalNote: 'Thai phu thieu mau, can kiem tra gap',
    orderedAt: '2026-03-18T11:00:00+07:00',
    tests: [
      { testId: 'panel-cbc', testCode: 'CBC', testName: 'Cong thuc mau toan phan', testNameEn: 'CBC', category: 'hematology', status: 'ordered', results: [] },
      { testId: 'bh-022', testCode: 'FE', testName: 'Sat huyet thanh', testNameEn: 'Serum Iron', category: 'biochemistry', status: 'ordered', results: [] },
    ],
    specimens: [
      specimen('sp-017', 'SP-TN-20260318-0017', 'lo-012', 'p012', 'Ngo Thi Mai', 'pending', 'stat', 'edta', ['CBC'], { department: 'San', room: 'Phong kham 5' }),
      specimen('sp-018', 'SP-TN-20260318-0018', 'lo-012', 'p012', 'Ngo Thi Mai', 'pending', 'stat', 'serum_sst', ['Sat huyet thanh'], { department: 'San', room: 'Phong kham 5' }),
    ],
  },

  {
    id: 'lo-013',
    orderCode: 'LAB-2026-0013',
    patientId: 'p013',
    patientName: 'Truong Van Nam',
    patientMrn: 'BN-20260115-0013',
    patientGender: 'male',
    patientAge: 28,
    encounterId: 'enc-013',
    orderingDoctorId: 'dr-002',
    orderingDoctorName: 'BS. Le Quoc Hung',
    department: 'Noi nhiem',
    priority: 'urgent',
    status: 'received',
    icdCodes: ['B20'],
    clinicalNote: 'Theo doi HIV, kiem tra CD4 va tai luong virus',
    orderedAt: '2026-03-18T09:30:00+07:00',
    collectedAt: '2026-03-18T09:45:00+07:00',
    receivedAt: '2026-03-18T10:15:00+07:00',
    tests: [
      { testId: 'panel-cbc', testCode: 'CBC', testName: 'Cong thuc mau toan phan', testNameEn: 'CBC', category: 'hematology', status: 'received', results: [] },
    ],
    specimens: [
      specimen('sp-019', 'SP-TN-20260318-0019', 'lo-013', 'p013', 'Truong Van Nam', 'received', 'urgent', 'edta', ['CBC']),
    ],
  },

  {
    id: 'lo-014',
    orderCode: 'LAB-2026-0014',
    patientId: 'p014',
    patientName: 'Vu Thi Oanh',
    patientMrn: 'BN-20260115-0014',
    patientGender: 'female',
    patientAge: 50,
    encounterId: 'enc-014',
    orderingDoctorId: 'dr-001',
    orderingDoctorName: 'BS. Tran Minh Duc',
    department: 'Noi tong hop',
    priority: 'routine',
    status: 'cancelled',
    icdCodes: ['E11.9'],
    clinicalNote: 'Kiem tra dinh ky',
    orderedAt: '2026-03-18T08:30:00+07:00',
    cancelledAt: '2026-03-18T09:00:00+07:00',
    cancelReason: 'Benh nhan chua nhin an du 8 gio',
    tests: [
      { testId: 'bh-001', testCode: 'GLU', testName: 'Glucose (luc doi)', testNameEn: 'Fasting Glucose', category: 'biochemistry', status: 'cancelled', results: [] },
    ],
    specimens: [],
  },

  // --- Additional orders for worklist volume ---
  {
    id: 'lo-015',
    orderCode: 'LAB-2026-0015',
    patientId: 'p015',
    patientName: 'Doan Van Phuc',
    patientMrn: 'BN-20260115-0015',
    patientGender: 'male',
    patientAge: 72,
    encounterId: 'enc-015',
    orderingDoctorId: 'dr-003',
    orderingDoctorName: 'BS. Nguyen Thi Lan',
    department: 'Tim mach',
    priority: 'stat',
    status: 'collected',
    icdCodes: ['I21.9'],
    clinicalNote: 'Nghi nhoi mau co tim cap',
    orderedAt: '2026-03-18T05:30:00+07:00',
    collectedAt: '2026-03-18T05:40:00+07:00',
    tests: [
      { testId: 'panel-cbc', testCode: 'CBC', testName: 'Cong thuc mau toan phan', testNameEn: 'CBC', category: 'hematology', status: 'collected', results: [] },
      { testId: 'panel-coag', testCode: 'COAG', testName: 'Dong mau co ban', testNameEn: 'Coagulation', category: 'coagulation', status: 'collected', results: [] },
    ],
    specimens: [
      specimen('sp-020', 'SP-TN-20260318-0020', 'lo-015', 'p015', 'Doan Van Phuc', 'collected', 'stat', 'edta', ['CBC']),
      specimen('sp-021', 'SP-TN-20260318-0021', 'lo-015', 'p015', 'Doan Van Phuc', 'collected', 'stat', 'citrate', ['Dong mau']),
    ],
  },

  {
    id: 'lo-016',
    orderCode: 'LAB-2026-0016',
    patientId: 'p016',
    patientName: 'Le Thi Quyen',
    patientMrn: 'BN-20260115-0016',
    patientGender: 'female',
    patientAge: 65,
    encounterId: 'enc-016',
    orderingDoctorId: 'dr-001',
    orderingDoctorName: 'BS. Tran Minh Duc',
    department: 'Noi tong hop',
    priority: 'routine',
    status: 'resulted',
    icdCodes: ['E78.5'],
    clinicalNote: 'Kiem tra mo mau dinh ky',
    orderedAt: '2026-03-18T07:00:00+07:00',
    collectedAt: '2026-03-18T07:30:00+07:00',
    receivedAt: '2026-03-18T08:00:00+07:00',
    resultedAt: '2026-03-18T09:30:00+07:00',
    tests: [
      { testId: 'panel-lipid', testCode: 'LIPID', testName: 'Bo mo mau', testNameEn: 'Lipid Profile', category: 'biochemistry', status: 'resulted',
        results: [
          result('r-080', 'lo-016', 'bh-013', 'CHOL', 'Cholesterol toan phan', 'Total Cholesterol', 265, 'mg/dL', 0, 200, null, 500, 'H'),
          result('r-081', 'lo-016', 'bh-014', 'TG', 'Triglyceride', 'Triglycerides', 210, 'mg/dL', 0, 150, null, 1000, 'H'),
          result('r-082', 'lo-016', 'bh-015', 'HDL', 'HDL-Cholesterol', 'HDL', 35, 'mg/dL', 40, 60, 20, null, 'L'),
          result('r-083', 'lo-016', 'bh-016', 'LDL', 'LDL-Cholesterol', 'LDL', 168, 'mg/dL', 0, 100, null, 300, 'H'),
        ],
      },
    ],
    specimens: [
      specimen('sp-022', 'SP-TN-20260318-0022', 'lo-016', 'p016', 'Le Thi Quyen', 'completed', 'routine', 'serum_sst', ['Lipid Profile']),
    ],
  },

  {
    id: 'lo-017',
    orderCode: 'LAB-2026-0017',
    patientId: 'p017',
    patientName: 'Nguyen Van Son',
    patientMrn: 'BN-20260115-0017',
    patientGender: 'male',
    patientAge: 58,
    encounterId: 'enc-017',
    orderingDoctorId: 'dr-002',
    orderingDoctorName: 'BS. Le Quoc Hung',
    department: 'Noi tieu hoa',
    priority: 'routine',
    status: 'ordered',
    icdCodes: ['K70.1'],
    clinicalNote: 'Kiem tra chuc nang gan do uong ruou nhieu nam',
    orderedAt: '2026-03-18T11:30:00+07:00',
    tests: [
      { testId: 'panel-liver', testCode: 'LIVER', testName: 'Chuc nang gan', testNameEn: 'Liver Panel', category: 'biochemistry', status: 'ordered', results: [] },
    ],
    specimens: [
      specimen('sp-023', 'SP-TN-20260318-0023', 'lo-017', 'p017', 'Nguyen Van Son', 'pending', 'routine', 'serum_sst', ['Chuc nang gan'], { department: 'Noi tieu hoa', room: 'Phong 102' }),
    ],
  },

  {
    id: 'lo-018',
    orderCode: 'LAB-2026-0018',
    patientId: 'p018',
    patientName: 'Pham Thi Tuyet',
    patientMrn: 'BN-20260115-0018',
    patientGender: 'female',
    patientAge: 40,
    encounterId: 'enc-018',
    orderingDoctorId: 'dr-005',
    orderingDoctorName: 'BS. Phan Thi My',
    department: 'Noi tiet',
    priority: 'routine',
    status: 'received',
    icdCodes: ['E05.9'],
    clinicalNote: 'Cuong giap, kiem tra lai TSH/FT4',
    orderedAt: '2026-03-18T08:00:00+07:00',
    collectedAt: '2026-03-18T08:30:00+07:00',
    receivedAt: '2026-03-18T09:00:00+07:00',
    tests: [
      { testId: 'nt-e01', testCode: 'TSH', testName: 'TSH', testNameEn: 'TSH', category: 'endocrine', status: 'received', results: [] },
      { testId: 'nt-e02', testCode: 'FT4', testName: 'FT4', testNameEn: 'FT4', category: 'endocrine', status: 'received', results: [] },
      { testId: 'nt-e03', testCode: 'FT3', testName: 'FT3', testNameEn: 'FT3', category: 'endocrine', status: 'received', results: [] },
    ],
    specimens: [
      specimen('sp-024', 'SP-TN-20260318-0024', 'lo-018', 'p018', 'Pham Thi Tuyet', 'received', 'routine', 'serum_sst', ['TSH', 'FT4', 'FT3']),
    ],
  },

  {
    id: 'lo-019',
    orderCode: 'LAB-2026-0019',
    patientId: 'p019',
    patientName: 'Tran Van Ut',
    patientMrn: 'BN-20260115-0019',
    patientGender: 'male',
    patientAge: 25,
    encounterId: 'enc-019',
    orderingDoctorId: 'dr-004',
    orderingDoctorName: 'BS. Hoang Van Quang',
    department: 'Ngoai tong hop',
    priority: 'routine',
    status: 'verified',
    icdCodes: ['Z01.812'],
    clinicalNote: 'Kiem tra tien phau',
    orderedAt: '2026-03-18T07:30:00+07:00',
    collectedAt: '2026-03-18T08:00:00+07:00',
    receivedAt: '2026-03-18T08:30:00+07:00',
    resultedAt: '2026-03-18T09:30:00+07:00',
    verifiedAt: '2026-03-18T10:00:00+07:00',
    tests: [
      { testId: 'panel-cbc', testCode: 'CBC', testName: 'Cong thuc mau toan phan', testNameEn: 'CBC', category: 'hematology', status: 'verified',
        results: [
          result('r-090', 'lo-019', 'ht-001', 'WBC', 'Bach cau', 'WBC', 7.8, '10^3/uL', 4.0, 10.0, 2.0, 30.0, 'N'),
          result('r-091', 'lo-019', 'ht-002', 'RBC', 'Hong cau', 'RBC', 5.2, '10^6/uL', 4.2, 5.9, 2.5, 7.0, 'N'),
          result('r-092', 'lo-019', 'ht-003', 'HGB', 'Hemoglobin', 'Hemoglobin', 15.2, 'g/dL', 12.0, 17.5, 7.0, 20.0, 'N'),
          result('r-093', 'lo-019', 'ht-004', 'HCT', 'Hematocrit', 'Hematocrit', 45.0, '%', 36.0, 50.0, 20.0, 60.0, 'N'),
          result('r-094', 'lo-019', 'ht-005', 'PLT', 'Tieu cau', 'Platelet', 280, '10^3/uL', 150, 400, 50, 1000, 'N'),
        ],
      },
      { testId: 'panel-coag', testCode: 'COAG', testName: 'Dong mau co ban', testNameEn: 'Coagulation', category: 'coagulation', status: 'verified',
        results: [
          result('r-095', 'lo-019', 'dm-001', 'PT', 'PT', 'PT', 12.5, 's', 11, 13.5, 8, 30, 'N'),
          result('r-096', 'lo-019', 'dm-002', 'INR', 'INR', 'INR', 1.0, '', 0.8, 1.1, 0.5, 5.0, 'N'),
          result('r-097', 'lo-019', 'dm-003', 'APTT', 'aPTT', 'aPTT', 28, 's', 25, 35, 15, 100, 'N'),
          result('r-098', 'lo-019', 'dm-004', 'FIB', 'Fibrinogen', 'Fibrinogen', 310, 'mg/dL', 200, 400, 100, 800, 'N'),
        ],
      },
    ],
    specimens: [
      specimen('sp-025', 'SP-TN-20260318-0025', 'lo-019', 'p019', 'Tran Van Ut', 'completed', 'routine', 'edta', ['CBC']),
      specimen('sp-026', 'SP-TN-20260318-0026', 'lo-019', 'p019', 'Tran Van Ut', 'completed', 'routine', 'citrate', ['Dong mau']),
    ],
  },

  {
    id: 'lo-020',
    orderCode: 'LAB-2026-0020',
    patientId: 'p020',
    patientName: 'Ha Thi Xuan',
    patientMrn: 'BN-20260115-0020',
    patientGender: 'female',
    patientAge: 48,
    encounterId: 'enc-020',
    orderingDoctorId: 'dr-001',
    orderingDoctorName: 'BS. Tran Minh Duc',
    department: 'Co xuong khop',
    priority: 'routine',
    status: 'ordered',
    icdCodes: ['M10.9'],
    clinicalNote: 'Nghi gout, kiem tra acid uric',
    orderedAt: '2026-03-18T11:45:00+07:00',
    tests: [
      { testId: 'bh-017', testCode: 'UA', testName: 'Acid uric', testNameEn: 'Uric Acid', category: 'biochemistry', status: 'ordered', results: [] },
      { testId: 'bh-023', testCode: 'CRP', testName: 'CRP', testNameEn: 'CRP', category: 'biochemistry', status: 'ordered', results: [] },
      { testId: 'ht-011', testCode: 'ESR', testName: 'Toc do lang mau', testNameEn: 'ESR', category: 'hematology', status: 'ordered', results: [] },
    ],
    specimens: [
      specimen('sp-027', 'SP-TN-20260318-0027', 'lo-020', 'p020', 'Ha Thi Xuan', 'pending', 'routine', 'serum_sst', ['Acid uric', 'CRP'], { department: 'Co xuong khop', room: 'Phong 302' }),
      specimen('sp-028', 'SP-TN-20260318-0028', 'lo-020', 'p020', 'Ha Thi Xuan', 'pending', 'routine', 'citrate', ['ESR'], { department: 'Co xuong khop', room: 'Phong 302' }),
    ],
  },
];

// ----------------------------------------------------------
// Helper: get orders by status
// ----------------------------------------------------------
export function getLabOrdersByStatus(status: LabOrderStatus): LabOrder[] {
  return mockLabOrders.filter((o) => o.status === status);
}

export function getLabOrderById(id: string): LabOrder | undefined {
  return mockLabOrders.find((o) => o.id === id);
}

export function getAllSpecimens(): Specimen[] {
  return mockLabOrders.flatMap((o) => o.specimens);
}

export function getPendingSpecimens(): Specimen[] {
  return getAllSpecimens().filter((s) => s.status === 'pending');
}

export function getOrdersWithCriticalValues(): LabOrder[] {
  return mockLabOrders.filter((o) =>
    o.tests.some((t) => t.results?.some((r) => r.isCritical)),
  );
}
