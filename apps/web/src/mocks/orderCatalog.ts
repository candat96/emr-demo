// ============================================================
// Mock Data: Order Catalog — Lab Tests, Imaging, Procedures, Medications
// Danh muc y lenh co san de bac si chon khi ra y lenh
// ============================================================

export interface OrderCatalogItem {
  code: string;
  nameVi: string;
  nameEn: string;
  category: string;
  type: 'lab_test' | 'imaging' | 'procedure' | 'medication';
  department?: string;
  loincCode?: string;
  isCommon?: boolean;
}

// ============================================================
// Lab Test Catalog (Danh muc xet nghiem)
// ============================================================

export const labTestCatalog: OrderCatalogItem[] = [
  // Huyet hoc
  { code: 'LAB-001', nameVi: 'Công thức máu toàn phần (CBC)', nameEn: 'Complete Blood Count', category: 'Huyết học', type: 'lab_test', loincCode: '57021-8', isCommon: true },
  { code: 'LAB-002', nameVi: 'Tốc độ máu lắng (ESR)', nameEn: 'Erythrocyte Sedimentation Rate', category: 'Huyết học', type: 'lab_test', loincCode: '30341-2' },
  { code: 'LAB-003', nameVi: 'Đông máu cơ bản (PT, APTT)', nameEn: 'Coagulation Panel', category: 'Huyết học', type: 'lab_test', loincCode: '34714-6', isCommon: true },
  { code: 'LAB-004', nameVi: 'Nhóm máu ABO, Rh', nameEn: 'Blood Group ABO & Rh', category: 'Huyết học', type: 'lab_test', loincCode: '882-1' },
  { code: 'LAB-005', nameVi: 'D-Dimer', nameEn: 'D-Dimer', category: 'Huyết học', type: 'lab_test', loincCode: '48066-5' },

  // Sinh hoa
  { code: 'LAB-010', nameVi: 'Glucose máu', nameEn: 'Blood Glucose', category: 'Sinh hóa', type: 'lab_test', loincCode: '2345-7', isCommon: true },
  { code: 'LAB-011', nameVi: 'HbA1c', nameEn: 'Hemoglobin A1c', category: 'Sinh hóa', type: 'lab_test', loincCode: '4548-4', isCommon: true },
  { code: 'LAB-012', nameVi: 'Creatinine máu', nameEn: 'Serum Creatinine', category: 'Sinh hóa', type: 'lab_test', loincCode: '2160-0', isCommon: true },
  { code: 'LAB-013', nameVi: 'Ure máu (BUN)', nameEn: 'Blood Urea Nitrogen', category: 'Sinh hóa', type: 'lab_test', loincCode: '3094-0' },
  { code: 'LAB-014', nameVi: 'AST (SGOT)', nameEn: 'Aspartate Aminotransferase', category: 'Sinh hóa', type: 'lab_test', loincCode: '1920-8', isCommon: true },
  { code: 'LAB-015', nameVi: 'ALT (SGPT)', nameEn: 'Alanine Aminotransferase', category: 'Sinh hóa', type: 'lab_test', loincCode: '1742-6', isCommon: true },
  { code: 'LAB-016', nameVi: 'Bilirubin toàn phần', nameEn: 'Total Bilirubin', category: 'Sinh hóa', type: 'lab_test', loincCode: '1975-2' },
  { code: 'LAB-017', nameVi: 'Cholesterol toàn phần', nameEn: 'Total Cholesterol', category: 'Sinh hóa', type: 'lab_test', loincCode: '2093-3', isCommon: true },
  { code: 'LAB-018', nameVi: 'Triglyceride', nameEn: 'Triglycerides', category: 'Sinh hóa', type: 'lab_test', loincCode: '2571-8' },
  { code: 'LAB-019', nameVi: 'HDL Cholesterol', nameEn: 'HDL Cholesterol', category: 'Sinh hóa', type: 'lab_test', loincCode: '2085-9' },
  { code: 'LAB-020', nameVi: 'LDL Cholesterol', nameEn: 'LDL Cholesterol', category: 'Sinh hóa', type: 'lab_test', loincCode: '2089-1' },
  { code: 'LAB-021', nameVi: 'Acid Uric', nameEn: 'Uric Acid', category: 'Sinh hóa', type: 'lab_test', loincCode: '3084-1' },
  { code: 'LAB-022', nameVi: 'Điện giải đồ (Na, K, Cl)', nameEn: 'Electrolyte Panel', category: 'Sinh hóa', type: 'lab_test', loincCode: '24326-1', isCommon: true },
  { code: 'LAB-023', nameVi: 'CRP (C-Reactive Protein)', nameEn: 'C-Reactive Protein', category: 'Sinh hóa', type: 'lab_test', loincCode: '1988-5', isCommon: true },
  { code: 'LAB-024', nameVi: 'Procalcitonin', nameEn: 'Procalcitonin', category: 'Sinh hóa', type: 'lab_test', loincCode: '75241-0' },
  { code: 'LAB-025', nameVi: 'Troponin I', nameEn: 'Troponin I', category: 'Sinh hóa', type: 'lab_test', loincCode: '10839-9' },

  // Nuoc tieu
  { code: 'LAB-030', nameVi: 'Tổng phân tích nước tiểu', nameEn: 'Urinalysis', category: 'Nước tiểu', type: 'lab_test', loincCode: '24357-6', isCommon: true },
  { code: 'LAB-031', nameVi: 'Cấy nước tiểu', nameEn: 'Urine Culture', category: 'Nước tiểu', type: 'lab_test', loincCode: '630-4' },

  // Mien dich / Huyet thanh
  { code: 'LAB-040', nameVi: 'HBsAg (Viêm gan B)', nameEn: 'Hepatitis B Surface Antigen', category: 'Miễn dịch', type: 'lab_test', loincCode: '5196-1', isCommon: true },
  { code: 'LAB-041', nameVi: 'Anti-HCV (Viêm gan C)', nameEn: 'Hepatitis C Antibody', category: 'Miễn dịch', type: 'lab_test', loincCode: '16128-1' },
  { code: 'LAB-042', nameVi: 'HIV Ag/Ab', nameEn: 'HIV Antigen/Antibody', category: 'Miễn dịch', type: 'lab_test', loincCode: '56888-1' },
  { code: 'LAB-043', nameVi: 'TSH (Tuyến giáp)', nameEn: 'Thyroid Stimulating Hormone', category: 'Miễn dịch', type: 'lab_test', loincCode: '3016-3', isCommon: true },
  { code: 'LAB-044', nameVi: 'FT4 (Thyroxine tự do)', nameEn: 'Free Thyroxine', category: 'Miễn dịch', type: 'lab_test', loincCode: '3024-7' },
  { code: 'LAB-045', nameVi: 'PSA (Kháng nguyên tuyến tiền liệt)', nameEn: 'Prostate Specific Antigen', category: 'Miễn dịch', type: 'lab_test', loincCode: '2857-1' },

  // Vi sinh
  { code: 'LAB-050', nameVi: 'Cấy máu', nameEn: 'Blood Culture', category: 'Vi sinh', type: 'lab_test', loincCode: '600-7' },
  { code: 'LAB-051', nameVi: 'Cấy đờm', nameEn: 'Sputum Culture', category: 'Vi sinh', type: 'lab_test', loincCode: '624-7' },
  { code: 'LAB-052', nameVi: 'Test nhanh Influenza', nameEn: 'Rapid Influenza Test', category: 'Vi sinh', type: 'lab_test', loincCode: '80382-5' },
  { code: 'LAB-053', nameVi: 'Test nhanh COVID-19', nameEn: 'COVID-19 Rapid Test', category: 'Vi sinh', type: 'lab_test', loincCode: '94558-4' },
];

// ============================================================
// Imaging Catalog (Danh muc chan doan hinh anh)
// ============================================================

export const imagingCatalog: OrderCatalogItem[] = [
  // X-quang
  { code: 'IMG-001', nameVi: 'X-quang ngực thẳng', nameEn: 'Chest X-ray PA', category: 'X-quang', type: 'imaging', department: 'CDHA', isCommon: true },
  { code: 'IMG-002', nameVi: 'X-quang ngực nghiêng', nameEn: 'Chest X-ray Lateral', category: 'X-quang', type: 'imaging', department: 'CDHA' },
  { code: 'IMG-003', nameVi: 'X-quang bụng đứng', nameEn: 'Abdominal X-ray Upright', category: 'X-quang', type: 'imaging', department: 'CDHA' },
  { code: 'IMG-004', nameVi: 'X-quang cột sống thắt lưng', nameEn: 'Lumbar Spine X-ray', category: 'X-quang', type: 'imaging', department: 'CDHA' },
  { code: 'IMG-005', nameVi: 'X-quang cột sống cổ', nameEn: 'Cervical Spine X-ray', category: 'X-quang', type: 'imaging', department: 'CDHA' },
  { code: 'IMG-006', nameVi: 'X-quang xương khớp', nameEn: 'Bone & Joint X-ray', category: 'X-quang', type: 'imaging', department: 'CDHA' },

  // Sieu am
  { code: 'IMG-010', nameVi: 'Siêu âm bụng tổng quát', nameEn: 'Abdominal Ultrasound', category: 'Siêu âm', type: 'imaging', department: 'CDHA', isCommon: true },
  { code: 'IMG-011', nameVi: 'Siêu âm tim', nameEn: 'Echocardiography', category: 'Siêu âm', type: 'imaging', department: 'CDHA', isCommon: true },
  { code: 'IMG-012', nameVi: 'Siêu âm tuyến giáp', nameEn: 'Thyroid Ultrasound', category: 'Siêu âm', type: 'imaging', department: 'CDHA' },
  { code: 'IMG-013', nameVi: 'Siêu âm vú', nameEn: 'Breast Ultrasound', category: 'Siêu âm', type: 'imaging', department: 'CDHA' },
  { code: 'IMG-014', nameVi: 'Siêu âm Doppler mạch máu', nameEn: 'Vascular Doppler Ultrasound', category: 'Siêu âm', type: 'imaging', department: 'CDHA' },
  { code: 'IMG-015', nameVi: 'Siêu âm thai', nameEn: 'Obstetric Ultrasound', category: 'Siêu âm', type: 'imaging', department: 'CDHA' },

  // CT Scan
  { code: 'IMG-020', nameVi: 'CT sọ não không tiêm', nameEn: 'CT Head without Contrast', category: 'CT Scan', type: 'imaging', department: 'CDHA', isCommon: true },
  { code: 'IMG-021', nameVi: 'CT sọ não có tiêm', nameEn: 'CT Head with Contrast', category: 'CT Scan', type: 'imaging', department: 'CDHA' },
  { code: 'IMG-022', nameVi: 'CT ngực', nameEn: 'CT Chest', category: 'CT Scan', type: 'imaging', department: 'CDHA', isCommon: true },
  { code: 'IMG-023', nameVi: 'CT bụng chậu', nameEn: 'CT Abdomen & Pelvis', category: 'CT Scan', type: 'imaging', department: 'CDHA' },
  { code: 'IMG-024', nameVi: 'CT mạch vành (CTA)', nameEn: 'CT Coronary Angiography', category: 'CT Scan', type: 'imaging', department: 'CDHA' },

  // MRI
  { code: 'IMG-030', nameVi: 'MRI sọ não', nameEn: 'MRI Brain', category: 'MRI', type: 'imaging', department: 'CDHA' },
  { code: 'IMG-031', nameVi: 'MRI cột sống thắt lưng', nameEn: 'MRI Lumbar Spine', category: 'MRI', type: 'imaging', department: 'CDHA' },
  { code: 'IMG-032', nameVi: 'MRI cột sống cổ', nameEn: 'MRI Cervical Spine', category: 'MRI', type: 'imaging', department: 'CDHA' },
  { code: 'IMG-033', nameVi: 'MRI khớp gối', nameEn: 'MRI Knee', category: 'MRI', type: 'imaging', department: 'CDHA' },
  { code: 'IMG-034', nameVi: 'MRI khớp vai', nameEn: 'MRI Shoulder', category: 'MRI', type: 'imaging', department: 'CDHA' },

  // Noi soi
  { code: 'IMG-040', nameVi: 'Nội soi dạ dày tá tràng', nameEn: 'Upper GI Endoscopy', category: 'Nội soi', type: 'imaging', department: 'CDHA', isCommon: true },
  { code: 'IMG-041', nameVi: 'Nội soi đại tràng', nameEn: 'Colonoscopy', category: 'Nội soi', type: 'imaging', department: 'CDHA' },
  { code: 'IMG-042', nameVi: 'Nội soi phế quản', nameEn: 'Bronchoscopy', category: 'Nội soi', type: 'imaging', department: 'CDHA' },

  // Dien tim / Tham do chuc nang
  { code: 'IMG-050', nameVi: 'Điện tâm đồ (ECG)', nameEn: 'Electrocardiogram', category: 'Thăm dò chức năng', type: 'imaging', department: 'CDHA', isCommon: true },
  { code: 'IMG-051', nameVi: 'Holter ECG 24h', nameEn: 'Holter ECG 24h', category: 'Thăm dò chức năng', type: 'imaging', department: 'CDHA' },
  { code: 'IMG-052', nameVi: 'Đo chức năng hô hấp', nameEn: 'Pulmonary Function Test', category: 'Thăm dò chức năng', type: 'imaging', department: 'CDHA' },
  { code: 'IMG-053', nameVi: 'Điện não đồ (EEG)', nameEn: 'Electroencephalogram', category: 'Thăm dò chức năng', type: 'imaging', department: 'CDHA' },
];

// ============================================================
// Procedure Catalog (Danh muc thu thuat)
// ============================================================

export const procedureCatalog: OrderCatalogItem[] = [
  { code: 'PRC-001', nameVi: 'Chọc dò dịch màng phổi', nameEn: 'Thoracentesis', category: 'Thủ thuật', type: 'procedure', isCommon: true },
  { code: 'PRC-002', nameVi: 'Chọc dò dịch màng bụng', nameEn: 'Paracentesis', category: 'Thủ thuật', type: 'procedure' },
  { code: 'PRC-003', nameVi: 'Chọc dò tủy sống', nameEn: 'Lumbar Puncture', category: 'Thủ thuật', type: 'procedure' },
  { code: 'PRC-004', nameVi: 'Sinh thiết gan', nameEn: 'Liver Biopsy', category: 'Thủ thuật', type: 'procedure' },
  { code: 'PRC-005', nameVi: 'Sinh thiết thận', nameEn: 'Kidney Biopsy', category: 'Thủ thuật', type: 'procedure' },
  { code: 'PRC-006', nameVi: 'Đặt catheter tĩnh mạch trung tâm', nameEn: 'Central Venous Catheter', category: 'Thủ thuật', type: 'procedure', isCommon: true },
  { code: 'PRC-007', nameVi: 'Đặt nội khí quản', nameEn: 'Endotracheal Intubation', category: 'Thủ thuật', type: 'procedure', isCommon: true },
  { code: 'PRC-008', nameVi: 'Khâu vết thương', nameEn: 'Wound Suturing', category: 'Thủ thuật', type: 'procedure', isCommon: true },
  { code: 'PRC-009', nameVi: 'Rửa dạ dày', nameEn: 'Gastric Lavage', category: 'Thủ thuật', type: 'procedure' },
  { code: 'PRC-010', nameVi: 'Đặt sonde dạ dày', nameEn: 'Nasogastric Tube Insertion', category: 'Thủ thuật', type: 'procedure', isCommon: true },
  { code: 'PRC-011', nameVi: 'Đặt sonde tiểu', nameEn: 'Urinary Catheterization', category: 'Thủ thuật', type: 'procedure', isCommon: true },
  { code: 'PRC-012', nameVi: 'Thay băng vết thương', nameEn: 'Wound Dressing Change', category: 'Thủ thuật', type: 'procedure', isCommon: true },
  { code: 'PRC-013', nameVi: 'Rút dẫn lưu', nameEn: 'Drain Removal', category: 'Thủ thuật', type: 'procedure' },
  { code: 'PRC-014', nameVi: 'Truyền máu', nameEn: 'Blood Transfusion', category: 'Thủ thuật', type: 'procedure', isCommon: true },
  { code: 'PRC-015', nameVi: 'Bơm khí dung', nameEn: 'Nebulization', category: 'Thủ thuật', type: 'procedure', isCommon: true },
];

// ============================================================
// All catalogs combined
// ============================================================

export const allOrderCatalog: OrderCatalogItem[] = [
  ...labTestCatalog,
  ...imagingCatalog,
  ...procedureCatalog,
];

/** Search order catalog by keyword (Vietnamese or English name, code) */
export function searchOrderCatalog(
  query: string,
  type?: OrderCatalogItem['type'],
): OrderCatalogItem[] {
  const q = query.toLowerCase().trim();
  if (!q) {
    // Return common items when no query
    const items = type ? allOrderCatalog.filter((i) => i.type === type) : allOrderCatalog;
    return items.filter((i) => i.isCommon);
  }
  const items = type ? allOrderCatalog.filter((i) => i.type === type) : allOrderCatalog;
  return items.filter(
    (i) =>
      i.nameVi.toLowerCase().includes(q) ||
      i.nameEn.toLowerCase().includes(q) ||
      i.code.toLowerCase().includes(q) ||
      i.category.toLowerCase().includes(q),
  );
}
