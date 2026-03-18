// ============================================================
// Mock ICD-10 Data — 50+ codes pho bien tai Viet Nam
// ============================================================

import type { ICD10Code } from '@/types/emr';

export const mockICD10Codes: ICD10Code[] = [
  // Chapter I: Benh nhiem trung va ky sinh trung (A00-B99)
  { code: 'A09', nameVi: 'Tieu chay va viem da day-ruot nguon goc nhiem trung', nameEn: 'Infectious gastroenteritis and colitis', chapter: 'I', chapterVi: 'Benh nhiem trung va ky sinh trung', isCommon: true },
  { code: 'A15.0', nameVi: 'Lao phoi, xac nhan bang soi hoac nuoi cay', nameEn: 'Tuberculosis of lung, confirmed by sputum microscopy', chapter: 'I', chapterVi: 'Benh nhiem trung va ky sinh trung' },
  { code: 'A90', nameVi: 'Sot xuat huyet Dengue', nameEn: 'Dengue fever', chapter: 'I', chapterVi: 'Benh nhiem trung va ky sinh trung', isCommon: true },
  { code: 'B18.1', nameVi: 'Viem gan virus B man', nameEn: 'Chronic viral hepatitis B', chapter: 'I', chapterVi: 'Benh nhiem trung va ky sinh trung', isCommon: true },
  { code: 'B18.2', nameVi: 'Viem gan virus C man', nameEn: 'Chronic viral hepatitis C', chapter: 'I', chapterVi: 'Benh nhiem trung va ky sinh trung' },

  // Chapter II: Buou tan sinh (C00-D48)
  { code: 'C34.9', nameVi: 'U ac tinh phe quan va phoi, khong xac dinh', nameEn: 'Malignant neoplasm of bronchus and lung, unspecified', chapter: 'II', chapterVi: 'Buou tan sinh' },
  { code: 'C50.9', nameVi: 'U ac tinh vu, khong xac dinh', nameEn: 'Malignant neoplasm of breast, unspecified', chapter: 'II', chapterVi: 'Buou tan sinh' },
  { code: 'D50.9', nameVi: 'Thieu mau thieu sat, khong xac dinh', nameEn: 'Iron deficiency anaemia, unspecified', chapter: 'II', chapterVi: 'Buou tan sinh', isCommon: true },

  // Chapter IV: Benh noi tiet, dinh duong va chuyen hoa (E00-E90)
  { code: 'E10', nameVi: 'Dai thao duong type 1', nameEn: 'Type 1 diabetes mellitus', chapter: 'IV', chapterVi: 'Benh noi tiet, dinh duong va chuyen hoa' },
  { code: 'E11', nameVi: 'Dai thao duong type 2', nameEn: 'Type 2 diabetes mellitus', chapter: 'IV', chapterVi: 'Benh noi tiet, dinh duong va chuyen hoa', isCommon: true },
  { code: 'E11.9', nameVi: 'Dai thao duong type 2 khong bien chung', nameEn: 'Type 2 diabetes mellitus without complications', chapter: 'IV', chapterVi: 'Benh noi tiet, dinh duong va chuyen hoa', isCommon: true },
  { code: 'E03.9', nameVi: 'Suy giap, khong xac dinh', nameEn: 'Hypothyroidism, unspecified', chapter: 'IV', chapterVi: 'Benh noi tiet, dinh duong va chuyen hoa', isCommon: true },
  { code: 'E05.9', nameVi: 'Cuong giap, khong xac dinh', nameEn: 'Thyrotoxicosis, unspecified', chapter: 'IV', chapterVi: 'Benh noi tiet, dinh duong va chuyen hoa' },
  { code: 'E66.9', nameVi: 'Beo phi, khong xac dinh', nameEn: 'Obesity, unspecified', chapter: 'IV', chapterVi: 'Benh noi tiet, dinh duong va chuyen hoa' },
  { code: 'E78.0', nameVi: 'Tang cholesterol mau nguyen phat', nameEn: 'Pure hypercholesterolaemia', chapter: 'IV', chapterVi: 'Benh noi tiet, dinh duong va chuyen hoa', isCommon: true },
  { code: 'E78.5', nameVi: 'Tang lipid mau, khong xac dinh', nameEn: 'Hyperlipidaemia, unspecified', chapter: 'IV', chapterVi: 'Benh noi tiet, dinh duong va chuyen hoa', isCommon: true },
  { code: 'E79.0', nameVi: 'Tang acid uric mau khong co trieu chung', nameEn: 'Hyperuricaemia without signs of inflammatory arthritis', chapter: 'IV', chapterVi: 'Benh noi tiet, dinh duong va chuyen hoa' },

  // Chapter V: Roi loan tam than va hanh vi (F00-F99)
  { code: 'F32.9', nameVi: 'Tram cam, khong xac dinh', nameEn: 'Depressive episode, unspecified', chapter: 'V', chapterVi: 'Roi loan tam than va hanh vi', isCommon: true },
  { code: 'F41.1', nameVi: 'Roi loan lo au lan toa', nameEn: 'Generalized anxiety disorder', chapter: 'V', chapterVi: 'Roi loan tam than va hanh vi' },
  { code: 'F51.0', nameVi: 'Mat ngu khong thuc the', nameEn: 'Nonorganic insomnia', chapter: 'V', chapterVi: 'Roi loan tam than va hanh vi', isCommon: true },

  // Chapter VI: Benh he than kinh (G00-G99)
  { code: 'G43.9', nameVi: 'Dau nua dau (migraine), khong xac dinh', nameEn: 'Migraine, unspecified', chapter: 'VI', chapterVi: 'Benh he than kinh', isCommon: true },
  { code: 'G47.0', nameVi: 'Roi loan giac ngu', nameEn: 'Disorders of initiating and maintaining sleep', chapter: 'VI', chapterVi: 'Benh he than kinh' },

  // Chapter IX: Benh he tuan hoan (I00-I99)
  { code: 'I10', nameVi: 'Tang huyet ap nguyen phat', nameEn: 'Essential (primary) hypertension', chapter: 'IX', chapterVi: 'Benh he tuan hoan', isCommon: true },
  { code: 'I11.9', nameVi: 'Benh tim do tang huyet ap khong suy tim', nameEn: 'Hypertensive heart disease without heart failure', chapter: 'IX', chapterVi: 'Benh he tuan hoan' },
  { code: 'I20.9', nameVi: 'Dau that nguc, khong xac dinh', nameEn: 'Angina pectoris, unspecified', chapter: 'IX', chapterVi: 'Benh he tuan hoan', isCommon: true },
  { code: 'I25.9', nameVi: 'Benh tim thieu mau cuc bo man, khong xac dinh', nameEn: 'Chronic ischaemic heart disease, unspecified', chapter: 'IX', chapterVi: 'Benh he tuan hoan' },
  { code: 'I48', nameVi: 'Rung nhi va cuong nhi', nameEn: 'Atrial fibrillation and flutter', chapter: 'IX', chapterVi: 'Benh he tuan hoan' },
  { code: 'I50.9', nameVi: 'Suy tim, khong xac dinh', nameEn: 'Heart failure, unspecified', chapter: 'IX', chapterVi: 'Benh he tuan hoan' },
  { code: 'I63.9', nameVi: 'Nhoi mau nao, khong xac dinh', nameEn: 'Cerebral infarction, unspecified', chapter: 'IX', chapterVi: 'Benh he tuan hoan' },

  // Chapter X: Benh he ho hap (J00-J99)
  { code: 'J00', nameVi: 'Viem mui hong cap (cam lanh)', nameEn: 'Acute nasopharyngitis (common cold)', chapter: 'X', chapterVi: 'Benh he ho hap', isCommon: true },
  { code: 'J02.9', nameVi: 'Viem hong cap, khong xac dinh', nameEn: 'Acute pharyngitis, unspecified', chapter: 'X', chapterVi: 'Benh he ho hap', isCommon: true },
  { code: 'J06.9', nameVi: 'Nhiem trung duong ho hap tren cap, khong xac dinh', nameEn: 'Acute upper respiratory infection, unspecified', chapter: 'X', chapterVi: 'Benh he ho hap', isCommon: true },
  { code: 'J18.9', nameVi: 'Viem phoi, khong xac dinh', nameEn: 'Pneumonia, unspecified', chapter: 'X', chapterVi: 'Benh he ho hap', isCommon: true },
  { code: 'J20.9', nameVi: 'Viem phe quan cap, khong xac dinh', nameEn: 'Acute bronchitis, unspecified', chapter: 'X', chapterVi: 'Benh he ho hap', isCommon: true },
  { code: 'J30.4', nameVi: 'Viem mui di ung, khong xac dinh', nameEn: 'Allergic rhinitis, unspecified', chapter: 'X', chapterVi: 'Benh he ho hap', isCommon: true },
  { code: 'J45.9', nameVi: 'Hen phe quan, khong xac dinh', nameEn: 'Asthma, unspecified', chapter: 'X', chapterVi: 'Benh he ho hap', isCommon: true },

  // Chapter XI: Benh he tieu hoa (K00-K93)
  { code: 'K21.0', nameVi: 'Benh trao nguoc da day thuc quan co viem', nameEn: 'Gastro-oesophageal reflux disease with oesophagitis', chapter: 'XI', chapterVi: 'Benh he tieu hoa', isCommon: true },
  { code: 'K25.9', nameVi: 'Loet da day, khong xac dinh', nameEn: 'Gastric ulcer, unspecified', chapter: 'XI', chapterVi: 'Benh he tieu hoa', isCommon: true },
  { code: 'K29.7', nameVi: 'Viem da day, khong xac dinh', nameEn: 'Gastritis, unspecified', chapter: 'XI', chapterVi: 'Benh he tieu hoa', isCommon: true },
  { code: 'K29.9', nameVi: 'Viem da day ta trang, khong xac dinh', nameEn: 'Gastroduodenitis, unspecified', chapter: 'XI', chapterVi: 'Benh he tieu hoa' },
  { code: 'K35.8', nameVi: 'Viem ruot thua cap, khac va khong xac dinh', nameEn: 'Other and unspecified acute appendicitis', chapter: 'XI', chapterVi: 'Benh he tieu hoa' },
  { code: 'K76.0', nameVi: 'Gan nhiem mo, khong phan loai o muc khac', nameEn: 'Fatty (change of) liver, not elsewhere classified', chapter: 'XI', chapterVi: 'Benh he tieu hoa', isCommon: true },
  { code: 'K80.2', nameVi: 'Soi tui mat khong viem tui mat', nameEn: 'Calculus of gallbladder without cholecystitis', chapter: 'XI', chapterVi: 'Benh he tieu hoa' },

  // Chapter XIII: Benh he co-xuong-khop (M00-M99)
  { code: 'M15.9', nameVi: 'Thoai hoa da khop, khong xac dinh', nameEn: 'Polyarthrosis, unspecified', chapter: 'XIII', chapterVi: 'Benh he co-xuong-khop', isCommon: true },
  { code: 'M54.5', nameVi: 'Dau lung vung thap', nameEn: 'Low back pain', chapter: 'XIII', chapterVi: 'Benh he co-xuong-khop', isCommon: true },
  { code: 'M79.3', nameVi: 'Viem tan xuong (panniculitis), khong xac dinh', nameEn: 'Panniculitis, unspecified', chapter: 'XIII', chapterVi: 'Benh he co-xuong-khop' },
  { code: 'M10.9', nameVi: 'Gut, khong xac dinh', nameEn: 'Gout, unspecified', chapter: 'XIII', chapterVi: 'Benh he co-xuong-khop', isCommon: true },

  // Chapter XIV: Benh he tiet nieu-sinh duc (N00-N99)
  { code: 'N18.9', nameVi: 'Benh than man, khong xac dinh', nameEn: 'Chronic kidney disease, unspecified', chapter: 'XIV', chapterVi: 'Benh he tiet nieu-sinh duc' },
  { code: 'N20.0', nameVi: 'Soi than', nameEn: 'Calculus of kidney', chapter: 'XIV', chapterVi: 'Benh he tiet nieu-sinh duc', isCommon: true },
  { code: 'N39.0', nameVi: 'Nhiem trung duong tiet nieu, vi tri khong xac dinh', nameEn: 'Urinary tract infection, site not specified', chapter: 'XIV', chapterVi: 'Benh he tiet nieu-sinh duc', isCommon: true },

  // Chapter XVIII: Trieu chung va dau hieu (R00-R99)
  { code: 'R10.4', nameVi: 'Dau bung khac va khong xac dinh', nameEn: 'Other and unspecified abdominal pain', chapter: 'XVIII', chapterVi: 'Trieu chung va dau hieu', isCommon: true },
  { code: 'R42', nameVi: 'Chong mat va choang vang', nameEn: 'Dizziness and giddiness', chapter: 'XVIII', chapterVi: 'Trieu chung va dau hieu', isCommon: true },
  { code: 'R50.9', nameVi: 'Sot, khong xac dinh', nameEn: 'Fever, unspecified', chapter: 'XVIII', chapterVi: 'Trieu chung va dau hieu', isCommon: true },
  { code: 'R51', nameVi: 'Dau dau', nameEn: 'Headache', chapter: 'XVIII', chapterVi: 'Trieu chung va dau hieu', isCommon: true },
  { code: 'R53', nameVi: 'Met moi va uon oai', nameEn: 'Malaise and fatigue', chapter: 'XVIII', chapterVi: 'Trieu chung va dau hieu' },

  // Chapter XIX: Chan thuong (S00-T98)
  { code: 'S62.5', nameVi: 'Gay xuong ban tay', nameEn: 'Fracture of thumb', chapter: 'XIX', chapterVi: 'Chan thuong' },
  { code: 'T78.4', nameVi: 'Di ung, khong xac dinh', nameEn: 'Allergy, unspecified', chapter: 'XIX', chapterVi: 'Chan thuong', isCommon: true },
];

/**
 * Search ICD-10 codes by keyword (code, Vietnamese name, or English name)
 */
export function searchICD10(query: string): ICD10Code[] {
  if (!query || query.length < 2) return [];
  const q = query.toLowerCase();
  return mockICD10Codes.filter(
    (icd) =>
      icd.code.toLowerCase().includes(q) ||
      icd.nameVi.toLowerCase().includes(q) ||
      icd.nameEn.toLowerCase().includes(q)
  );
}

/**
 * Get common ICD-10 codes
 */
export function getCommonICD10(): ICD10Code[] {
  return mockICD10Codes.filter((icd) => icd.isCommon);
}
