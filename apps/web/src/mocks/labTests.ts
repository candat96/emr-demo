// ============================================================
// Mock Data: Lab Test Catalog — 45+ xet nghiem pho bien VN
// Voi LOINC codes, reference ranges, don vi, gia
// ============================================================

import type { LabTest, LabTestCategory, TubeType, SpecimenType } from '@/types/laboratory';

// ----------------------------------------------------------
// Helper
// ----------------------------------------------------------
function test(
  id: string,
  code: string,
  loinc: string,
  nameVi: string,
  nameEn: string,
  category: LabTestCategory,
  specimen: SpecimenType,
  tube: TubeType,
  unit: string,
  low: number | null,
  high: number | null,
  critLow: number | null,
  critHigh: number | null,
  price: number,
  priceIns: number,
  tat: number,
  opts?: Partial<LabTest>,
): LabTest {
  return {
    id,
    code,
    loincCode: loinc,
    nameVi,
    nameEn,
    category,
    specimenType: specimen,
    tubeType: tube,
    tubeCount: 1,
    unit,
    referenceRange: {
      low,
      high,
      criticalLow: critLow,
      criticalHigh: critHigh,
      unit,
      gender: 'all',
    },
    resultType: 'numeric',
    price,
    priceInsurance: priceIns,
    tatMinutes: tat,
    requiresFasting: false,
    isActive: true,
    isPanel: false,
    ...opts,
  };
}

// ----------------------------------------------------------
// HEMATOLOGY — Huyet hoc
// ----------------------------------------------------------
const hematology: LabTest[] = [
  test('ht-001', 'WBC', '6690-2', 'Bach cau (WBC)', 'White Blood Cell Count', 'hematology', 'blood', 'edta', '10^3/uL', 4.0, 10.0, 2.0, 30.0, 50000, 35000, 120),
  test('ht-002', 'RBC', '789-8', 'Hong cau (RBC)', 'Red Blood Cell Count', 'hematology', 'blood', 'edta', '10^6/uL', 4.2, 5.9, 2.5, 7.0, 50000, 35000, 120),
  test('ht-003', 'HGB', '718-7', 'Hemoglobin (HGB)', 'Hemoglobin', 'hematology', 'blood', 'edta', 'g/dL', 12.0, 17.5, 7.0, 20.0, 50000, 35000, 120),
  test('ht-004', 'HCT', '4544-3', 'Hematocrit (HCT)', 'Hematocrit', 'hematology', 'blood', 'edta', '%', 36.0, 50.0, 20.0, 60.0, 50000, 35000, 120),
  test('ht-005', 'PLT', '777-3', 'Tieu cau (PLT)', 'Platelet Count', 'hematology', 'blood', 'edta', '10^3/uL', 150, 400, 50, 1000, 50000, 35000, 120),
  test('ht-006', 'MCV', '787-2', 'The tich trung binh HC (MCV)', 'Mean Corpuscular Volume', 'hematology', 'blood', 'edta', 'fL', 80, 100, 60, 120, 50000, 35000, 120),
  test('ht-007', 'MCH', '785-6', 'HGB trung binh HC (MCH)', 'Mean Corpuscular Hemoglobin', 'hematology', 'blood', 'edta', 'pg', 27, 33, 20, 40, 50000, 35000, 120),
  test('ht-008', 'MCHC', '786-4', 'Nong do HGB trung binh (MCHC)', 'Mean Corpuscular Hemoglobin Concentration', 'hematology', 'blood', 'edta', 'g/dL', 32, 36, 28, 40, 50000, 35000, 120),
  test('ht-009', 'NEU%', '770-8', 'Bach cau trung tinh (%)', 'Neutrophil %', 'hematology', 'blood', 'edta', '%', 40, 70, 10, 90, 50000, 35000, 120),
  test('ht-010', 'LYM%', '736-9', 'Bach cau lympho (%)', 'Lymphocyte %', 'hematology', 'blood', 'edta', '%', 20, 40, 5, 80, 50000, 35000, 120),
  test('ht-011', 'ESR', '30341-2', 'Toc do lang mau (ESR)', 'Erythrocyte Sedimentation Rate', 'hematology', 'blood', 'citrate', 'mm/h', 0, 20, null, 100, 40000, 28000, 60),
  test('ht-012', 'RETI', '17849-1', 'Hong cau luoi (Reticulocyte)', 'Reticulocyte Count', 'hematology', 'blood', 'edta', '%', 0.5, 2.0, 0.1, 10.0, 80000, 56000, 180),
];

// ----------------------------------------------------------
// BIOCHEMISTRY — Sinh hoa
// ----------------------------------------------------------
const biochemistry: LabTest[] = [
  test('bh-001', 'GLU', '2345-7', 'Glucose (luc doi)', 'Fasting Glucose', 'biochemistry', 'blood', 'fluoride', 'mg/dL', 70, 100, 40, 400, 30000, 21000, 60, { requiresFasting: true, specialInstructions: 'Nhin an 8-12 gio truoc khi lay mau' }),
  test('bh-002', 'HBA1C', '4548-4', 'HbA1c', 'Hemoglobin A1c', 'biochemistry', 'blood', 'edta', '%', 4.0, 5.6, null, 14.0, 120000, 84000, 240),
  test('bh-003', 'BUN', '3094-0', 'Ure mau (BUN)', 'Blood Urea Nitrogen', 'biochemistry', 'blood', 'serum_sst', 'mg/dL', 7, 20, 2, 100, 35000, 24500, 60),
  test('bh-004', 'CRE', '2160-0', 'Creatinine', 'Creatinine', 'biochemistry', 'blood', 'serum_sst', 'mg/dL', 0.6, 1.2, 0.3, 10.0, 35000, 24500, 60),
  test('bh-005', 'AST', '1920-8', 'AST (SGOT)', 'Aspartate Aminotransferase', 'biochemistry', 'blood', 'serum_sst', 'U/L', 0, 40, null, 1000, 40000, 28000, 60),
  test('bh-006', 'ALT', '1742-6', 'ALT (SGPT)', 'Alanine Aminotransferase', 'biochemistry', 'blood', 'serum_sst', 'U/L', 0, 41, null, 1000, 40000, 28000, 60),
  test('bh-007', 'GGT', '2324-2', 'GGT', 'Gamma-Glutamyl Transferase', 'biochemistry', 'blood', 'serum_sst', 'U/L', 0, 60, null, 500, 45000, 31500, 60),
  test('bh-008', 'ALP', '6768-6', 'Phosphatase kiem (ALP)', 'Alkaline Phosphatase', 'biochemistry', 'blood', 'serum_sst', 'U/L', 44, 147, null, 500, 45000, 31500, 60),
  test('bh-009', 'TBIL', '1975-2', 'Bilirubin toan phan', 'Total Bilirubin', 'biochemistry', 'blood', 'serum_sst', 'mg/dL', 0.1, 1.2, null, 15.0, 40000, 28000, 60),
  test('bh-010', 'DBIL', '1968-7', 'Bilirubin truc tiep', 'Direct Bilirubin', 'biochemistry', 'blood', 'serum_sst', 'mg/dL', 0, 0.3, null, 10.0, 40000, 28000, 60),
  test('bh-011', 'ALB', '1751-7', 'Albumin', 'Albumin', 'biochemistry', 'blood', 'serum_sst', 'g/dL', 3.5, 5.2, 2.0, 6.0, 40000, 28000, 60),
  test('bh-012', 'TP', '2885-2', 'Protein toan phan', 'Total Protein', 'biochemistry', 'blood', 'serum_sst', 'g/dL', 6.0, 8.3, 4.0, 10.0, 40000, 28000, 60),
  test('bh-013', 'CHOL', '2093-3', 'Cholesterol toan phan', 'Total Cholesterol', 'biochemistry', 'blood', 'serum_sst', 'mg/dL', 0, 200, null, 500, 40000, 28000, 120, { requiresFasting: true }),
  test('bh-014', 'TG', '2571-8', 'Triglyceride', 'Triglycerides', 'biochemistry', 'blood', 'serum_sst', 'mg/dL', 0, 150, null, 1000, 40000, 28000, 120, { requiresFasting: true }),
  test('bh-015', 'HDL', '2085-9', 'HDL-Cholesterol', 'HDL Cholesterol', 'biochemistry', 'blood', 'serum_sst', 'mg/dL', 40, 60, 20, null, 45000, 31500, 120, { requiresFasting: true }),
  test('bh-016', 'LDL', '13457-7', 'LDL-Cholesterol', 'LDL Cholesterol', 'biochemistry', 'blood', 'serum_sst', 'mg/dL', 0, 100, null, 300, 45000, 31500, 120, { requiresFasting: true }),
  test('bh-017', 'UA', '3084-1', 'Acid uric', 'Uric Acid', 'biochemistry', 'blood', 'serum_sst', 'mg/dL', 3.5, 7.2, 1.0, 15.0, 35000, 24500, 60),
  test('bh-018', 'NA', '2951-2', 'Natri (Na+)', 'Sodium', 'biochemistry', 'blood', 'heparin', 'mmol/L', 136, 145, 120, 160, 35000, 24500, 60),
  test('bh-019', 'K', '2823-3', 'Kali (K+)', 'Potassium', 'biochemistry', 'blood', 'heparin', 'mmol/L', 3.5, 5.1, 2.5, 6.5, 35000, 24500, 60),
  test('bh-020', 'CL', '2075-0', 'Clo (Cl-)', 'Chloride', 'biochemistry', 'blood', 'heparin', 'mmol/L', 98, 106, 80, 120, 35000, 24500, 60),
  test('bh-021', 'CA', '17861-6', 'Canxi toan phan', 'Total Calcium', 'biochemistry', 'blood', 'serum_sst', 'mg/dL', 8.6, 10.3, 6.0, 14.0, 40000, 28000, 60),
  test('bh-022', 'FE', '2498-4', 'Sat huyet thanh', 'Serum Iron', 'biochemistry', 'blood', 'serum_sst', 'ug/dL', 60, 170, 20, 300, 50000, 35000, 120),
  test('bh-023', 'CRP', '1988-5', 'CRP (C-Reactive Protein)', 'C-Reactive Protein', 'biochemistry', 'blood', 'serum_sst', 'mg/L', 0, 5, null, 200, 80000, 56000, 120),
];

// ----------------------------------------------------------
// COAGULATION — Dong mau
// ----------------------------------------------------------
const coagulation: LabTest[] = [
  test('dm-001', 'PT', '5902-2', 'Thoi gian prothrombin (PT)', 'Prothrombin Time', 'coagulation', 'blood', 'citrate', 's', 11, 13.5, 8, 30, 60000, 42000, 60),
  test('dm-002', 'INR', '6301-6', 'INR', 'International Normalized Ratio', 'coagulation', 'blood', 'citrate', '', 0.8, 1.1, 0.5, 5.0, 60000, 42000, 60),
  test('dm-003', 'APTT', '3173-2', 'aPTT', 'Activated Partial Thromboplastin Time', 'coagulation', 'blood', 'citrate', 's', 25, 35, 15, 100, 60000, 42000, 60),
  test('dm-004', 'FIB', '3255-7', 'Fibrinogen', 'Fibrinogen', 'coagulation', 'blood', 'citrate', 'mg/dL', 200, 400, 100, 800, 80000, 56000, 120),
];

// ----------------------------------------------------------
// URINALYSIS — Nuoc tieu
// ----------------------------------------------------------
const urinalysis: LabTest[] = [
  test('nt-001', 'UPH', '5803-2', 'pH nuoc tieu', 'Urine pH', 'urinalysis', 'urine', 'no_additive', '', 4.5, 8.0, null, null, 30000, 21000, 60),
  test('nt-002', 'USG', '5811-5', 'Ty trong nuoc tieu', 'Urine Specific Gravity', 'urinalysis', 'urine', 'no_additive', '', 1.005, 1.030, null, null, 30000, 21000, 60),
  test('nt-003', 'UPRO', '5804-0', 'Protein nuoc tieu', 'Urine Protein', 'urinalysis', 'urine', 'no_additive', 'mg/dL', 0, 0, null, null, 30000, 21000, 60, { resultType: 'text' }),
  test('nt-004', 'UGLU', '5792-7', 'Glucose nuoc tieu', 'Urine Glucose', 'urinalysis', 'urine', 'no_additive', 'mg/dL', 0, 0, null, null, 30000, 21000, 60, { resultType: 'text' }),
  test('nt-005', 'UWBC', '5821-4', 'Bach cau nuoc tieu', 'Urine WBC', 'urinalysis', 'urine', 'no_additive', '/HPF', 0, 5, null, null, 30000, 21000, 60),
  test('nt-006', 'URBC', '5808-1', 'Hong cau nuoc tieu', 'Urine RBC', 'urinalysis', 'urine', 'no_additive', '/HPF', 0, 3, null, null, 30000, 21000, 60),
];

// ----------------------------------------------------------
// IMMUNOLOGY / SEROLOGY — Mien dich
// ----------------------------------------------------------
const immunology: LabTest[] = [
  test('md-001', 'HBSAG', '5196-1', 'HBsAg', 'Hepatitis B Surface Antigen', 'immunology', 'blood', 'serum_sst', '', 0, 1, null, null, 100000, 70000, 240, { resultType: 'text' }),
  test('md-002', 'ANTIHCV', '16128-1', 'Anti-HCV', 'Hepatitis C Antibody', 'immunology', 'blood', 'serum_sst', '', 0, 1, null, null, 120000, 84000, 240, { resultType: 'text' }),
  test('md-003', 'HIV', '7018-3', 'HIV Ag/Ab', 'HIV Antigen/Antibody', 'immunology', 'blood', 'serum_sst', '', 0, 1, null, null, 100000, 70000, 240, { resultType: 'text' }),
  test('md-004', 'RPR', '20507-0', 'RPR (Giang mai)', 'Rapid Plasma Reagin', 'immunology', 'blood', 'serum_sst', '', 0, 1, null, null, 80000, 56000, 240, { resultType: 'text' }),
];

// ----------------------------------------------------------
// ENDOCRINE — Noi tiet
// ----------------------------------------------------------
const endocrine: LabTest[] = [
  test('nt-e01', 'TSH', '3016-3', 'TSH', 'Thyroid Stimulating Hormone', 'endocrine', 'blood', 'serum_sst', 'mIU/L', 0.27, 4.20, 0.01, 50.0, 150000, 105000, 240),
  test('nt-e02', 'FT4', '3024-7', 'FT4', 'Free Thyroxine', 'endocrine', 'blood', 'serum_sst', 'ng/dL', 0.93, 1.70, 0.40, 5.0, 150000, 105000, 240),
  test('nt-e03', 'FT3', '3051-0', 'FT3', 'Free Triiodothyronine', 'endocrine', 'blood', 'serum_sst', 'pg/mL', 2.0, 4.4, 1.0, 10.0, 150000, 105000, 240),
];

// ----------------------------------------------------------
// PANELS
// ----------------------------------------------------------
const panels: LabTest[] = [
  {
    id: 'panel-cbc',
    code: 'CBC',
    loincCode: '57021-8',
    nameVi: 'Cong thuc mau toan phan (CBC)',
    nameEn: 'Complete Blood Count',
    category: 'hematology',
    specimenType: 'blood',
    tubeType: 'edta',
    tubeCount: 1,
    unit: '',
    referenceRange: { low: null, high: null, criticalLow: null, criticalHigh: null, unit: '' },
    resultType: 'numeric',
    price: 80000,
    priceInsurance: 56000,
    tatMinutes: 120,
    requiresFasting: false,
    isActive: true,
    isPanel: true,
    panelTests: ['ht-001', 'ht-002', 'ht-003', 'ht-004', 'ht-005', 'ht-006', 'ht-007', 'ht-008', 'ht-009', 'ht-010'],
  },
  {
    id: 'panel-lipid',
    code: 'LIPID',
    loincCode: '57698-3',
    nameVi: 'Bo mo mau (Lipid Profile)',
    nameEn: 'Lipid Profile',
    category: 'biochemistry',
    specimenType: 'blood',
    tubeType: 'serum_sst',
    tubeCount: 1,
    unit: '',
    referenceRange: { low: null, high: null, criticalLow: null, criticalHigh: null, unit: '' },
    resultType: 'numeric',
    price: 150000,
    priceInsurance: 105000,
    tatMinutes: 120,
    requiresFasting: true,
    specialInstructions: 'Nhin an 8-12 gio truoc khi lay mau',
    isActive: true,
    isPanel: true,
    panelTests: ['bh-013', 'bh-014', 'bh-015', 'bh-016'],
  },
  {
    id: 'panel-liver',
    code: 'LIVER',
    loincCode: '24325-3',
    nameVi: 'Chuc nang gan',
    nameEn: 'Liver Function Panel',
    category: 'biochemistry',
    specimenType: 'blood',
    tubeType: 'serum_sst',
    tubeCount: 1,
    unit: '',
    referenceRange: { low: null, high: null, criticalLow: null, criticalHigh: null, unit: '' },
    resultType: 'numeric',
    price: 200000,
    priceInsurance: 140000,
    tatMinutes: 120,
    requiresFasting: false,
    isActive: true,
    isPanel: true,
    panelTests: ['bh-005', 'bh-006', 'bh-007', 'bh-008', 'bh-009', 'bh-010', 'bh-011', 'bh-012'],
  },
  {
    id: 'panel-renal',
    code: 'RENAL',
    loincCode: '24362-6',
    nameVi: 'Chuc nang than',
    nameEn: 'Renal Function Panel',
    category: 'biochemistry',
    specimenType: 'blood',
    tubeType: 'serum_sst',
    tubeCount: 1,
    unit: '',
    referenceRange: { low: null, high: null, criticalLow: null, criticalHigh: null, unit: '' },
    resultType: 'numeric',
    price: 120000,
    priceInsurance: 84000,
    tatMinutes: 120,
    requiresFasting: false,
    isActive: true,
    isPanel: true,
    panelTests: ['bh-003', 'bh-004', 'bh-018', 'bh-019', 'bh-020'],
  },
  {
    id: 'panel-coag',
    code: 'COAG',
    loincCode: '35546-1',
    nameVi: 'Xet nghiem dong mau co ban',
    nameEn: 'Coagulation Panel',
    category: 'coagulation',
    specimenType: 'blood',
    tubeType: 'citrate',
    tubeCount: 1,
    unit: '',
    referenceRange: { low: null, high: null, criticalLow: null, criticalHigh: null, unit: '' },
    resultType: 'numeric',
    price: 180000,
    priceInsurance: 126000,
    tatMinutes: 60,
    requiresFasting: false,
    isActive: true,
    isPanel: true,
    panelTests: ['dm-001', 'dm-002', 'dm-003', 'dm-004'],
  },
];

// ----------------------------------------------------------
// Export all
// ----------------------------------------------------------
export const mockLabTests: LabTest[] = [
  ...hematology,
  ...biochemistry,
  ...coagulation,
  ...urinalysis,
  ...immunology,
  ...endocrine,
  ...panels,
];

export const labTestCategories: { key: LabTestCategory; labelVi: string; labelEn: string }[] = [
  { key: 'hematology', labelVi: 'Huyet hoc', labelEn: 'Hematology' },
  { key: 'biochemistry', labelVi: 'Sinh hoa', labelEn: 'Biochemistry' },
  { key: 'coagulation', labelVi: 'Dong mau', labelEn: 'Coagulation' },
  { key: 'urinalysis', labelVi: 'Nuoc tieu', labelEn: 'Urinalysis' },
  { key: 'immunology', labelVi: 'Mien dich', labelEn: 'Immunology' },
  { key: 'serology', labelVi: 'Huyet thanh', labelEn: 'Serology' },
  { key: 'endocrine', labelVi: 'Noi tiet', labelEn: 'Endocrine' },
  { key: 'tumor_marker', labelVi: 'Marker u buou', labelEn: 'Tumor Markers' },
  { key: 'microbiology', labelVi: 'Vi sinh', labelEn: 'Microbiology' },
];

export function searchLabTests(query: string): LabTest[] {
  const q = query.toLowerCase().replace(/\s+/g, '');
  return mockLabTests.filter((t) => {
    const searchable = [t.code, t.loincCode, t.nameVi, t.nameEn].join(' ').toLowerCase().replace(/\s+/g, '');
    return searchable.includes(q);
  });
}
