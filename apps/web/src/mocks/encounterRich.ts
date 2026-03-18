// ============================================================
// Rich Mock Data: 1 Encounter đầy đủ tất cả trường
// Dùng cho demo — tiếng Việt có dấu
// ============================================================

import type {
  Encounter,
  SOAPNote,
  VitalSigns,
  Diagnosis,
  MedicalOrder,
  ClinicalTemplate,
  EncounterTimelineEvent,
} from '@/types/emr';

// ============================================================
// Clinical Templates — Tiếng Việt có dấu
// ============================================================
export const richClinicalTemplates: ClinicalTemplate[] = [
  {
    id: 'tpl-01',
    name: 'Khám nội tổng quát',
    specialty: 'Nội tổng quát',
    level: 'system',
    encounterType: ['outpatient', 'inpatient'],
    subjective:
      'Lý do khám:\n\nBệnh sử hiện tại:\n- Thời gian khởi phát:\n- Tính chất:\n- Diễn biến:\n- Điều trị trước đó:\n\nTiền sử:\n- Bệnh lý:\n- Phẫu thuật:\n- Dị ứng:\n- Gia đình:',
    objective:
      'Tổng trạng: Tỉnh, tiếp xúc tốt\nDa niêm mạc:\nHạch ngoại vi:\nTim: T1, T2 đều, không âm thổi\nPhổi: RRPN đều 2 bên, không ran\nBụng: Mềm, không chướng, gan lách không sờ thấy\nChi: Không phù',
    assessment: '',
    plan: 'Điều trị:\n\nXét nghiệm cận lâm sàng:\n\nHẹn tái khám:\n\nHướng dẫn bệnh nhân:',
    isActive: true,
    createdBy: 'system',
    createdAt: '2026-01-01T00:00:00Z',
  },
  {
    id: 'tpl-02',
    name: 'Khám tim mạch',
    specialty: 'Tim mạch',
    level: 'system',
    encounterType: ['outpatient', 'inpatient'],
    subjective:
      'Lý do khám:\n\nTriệu chứng tim mạch:\n- Đau ngực:\n- Khó thở:\n- Hồi hộp:\n- Phù chi:\n- Ngất/xỉu:\n\nTiền sử tim mạch:\nYếu tố nguy cơ: THA / ĐTĐ / Rối loạn lipid / Hút thuốc / Tiền sử gia đình',
    objective:
      'Tổng trạng: Tỉnh, tiếp xúc tốt\nTim: Nhịp đều, T1 T2 rõ, không âm thổi, không tiếng ngựa phi\nPhổi: Trong, không ran\nMạch cảnh: Đều 2 bên\nTĩnh mạch cổ: Không nổi\nGan: Không to\nChi: Không phù, mạch ngoại vi rõ đều\nĐiện tâm đồ:\nSiêu âm tim:',
    assessment: '',
    plan: 'Điều trị:\n\nXét nghiệm:\n- Lipid máu\n- Troponin\n- NT-proBNP\n\nCận lâm sàng:\n- Điện tâm đồ\n- Siêu âm tim\n\nHẹn tái khám:',
    isActive: true,
    createdBy: 'system',
    createdAt: '2026-01-01T00:00:00Z',
  },
  {
    id: 'tpl-03',
    name: 'Khám hô hấp',
    specialty: 'Hô hấp',
    level: 'system',
    encounterType: ['outpatient', 'inpatient'],
    subjective:
      'Lý do khám:\n\nTriệu chứng hô hấp:\n- Ho: khan / đàm\n- Khó thở: khi gắng sức / khi nghỉ\n- Đau ngực khi thở:\n- Khạc đàm: màu / lượng\n- Sốt:\n\nTiền sử: Hen / COPD / Lao / Hút thuốc',
    objective:
      'Tổng trạng:\nPhổi: Rì rào phế nang, ran ẩm / ran rít / ran ngáy\nCo kéo cơ hô hấp phụ:\nSpO2:\nX-quang ngực:',
    assessment: '',
    plan: 'Điều trị:\n\nXét nghiệm:\n- Tổng phân tích máu\n- CRP\n- Cấy đàm\n\nCận lâm sàng:\n- X-quang ngực thẳng\n- CT ngực (nếu cần)\n- Đo chức năng hô hấp',
    isActive: true,
    createdBy: 'system',
    createdAt: '2026-01-01T00:00:00Z',
  },
  {
    id: 'tpl-04',
    name: 'Khám nhi khoa',
    specialty: 'Nhi khoa',
    level: 'system',
    encounterType: ['outpatient', 'emergency'],
    subjective:
      'Lý do khám:\n\nBệnh sử (người giám hộ cung cấp):\n- Khởi phát:\n- Triệu chứng:\n- Ăn uống / Bú:\n- Tiêu tiểu:\n- Giấc ngủ:\n\nTiền sử:\n- Sinh: Đủ tháng / Thiếu tháng, cân nặng lúc sinh:\n- Tiêm chủng: Đầy đủ / Chưa đầy đủ\n- Dị ứng:\n- Bệnh lý trước đây:',
    objective:
      'Cân nặng: ... kg (percentile)\nChiều cao: ... cm (percentile)\nNhiệt độ:\nNhịp thở:\nMạch:\n\nTổng trạng: Tỉnh, quấy / Không quấy\nDa: Hồng / Tái / Vàng da\nHọng: Đỏ / Không đỏ, amidan\nTai: Màng nhĩ\nPhổi:\nTim:\nBụng:\nThóp (nếu < 18 tháng):',
    assessment: '',
    plan: 'Điều trị:\n- Liều theo cân nặng\n\nHướng dẫn phụ huynh:\n- Dấu hiệu cần tái khám ngay:\n\nHẹn tái khám:',
    isActive: true,
    createdBy: 'system',
    createdAt: '2026-01-01T00:00:00Z',
  },
  {
    id: 'tpl-05',
    name: 'Khám cấp cứu',
    specialty: 'Cấp cứu',
    level: 'system',
    encounterType: ['emergency'],
    subjective:
      'Lý do vào cấp cứu:\nThời gian xảy ra:\nCơ chế chấn thương (nếu có):\nTriệu chứng chính:\nTiền sử dị ứng:\nThuốc đang dùng:\nBệnh nền:',
    objective:
      'A (Airway): Thông / Tắc nghẽn\nB (Breathing): Nhịp thở, SpO2, ran\nC (Circulation): Mạch, HA, CRT, da\nD (Disability): GCS, đồng tử\nE (Exposure): Tổn thương, nhiệt độ\n\nKhám chi tiết theo hệ cơ quan:',
    assessment: '',
    plan: 'Xử trí cấp cứu:\n\nTheo dõi:\n- Sinh hiệu mỗi ... phút\n- Monitor liên tục\n\nXét nghiệm cấp:\nChẩn đoán hình ảnh cấp:\n\nHướng xử trí tiếp: Nhập viện / Chuyển tuyến / Xuất viện',
    isActive: true,
    createdBy: 'system',
    createdAt: '2026-01-01T00:00:00Z',
  },
];

// ============================================================
// Rich Encounters — Đầy đủ tất cả trường, tiếng Việt có dấu
// Cover: 5 status x đủ loại encounterType, bệnh nhân đặc biệt
// ============================================================

const richVitalSigns: VitalSigns[] = [
  {
    id: 'vs-r01',
    encounterId: 'enc-rich-01',
    heartRate: 88,
    systolic: 155,
    diastolic: 95,
    temperature: 36.8,
    spo2: 97,
    respiratoryRate: 18,
    weight: 72,
    height: 168,
    bmi: 25.5,
    painScore: 4,
    measuredAt: '2026-03-18T08:30:00Z',
    measuredBy: 'ĐD. Nguyễn Thị Lan',
    notes: 'HA tăng, bệnh nhân có tiền sử THA',
  },
  {
    id: 'vs-r02',
    encounterId: 'enc-rich-01',
    heartRate: 82,
    systolic: 145,
    diastolic: 90,
    temperature: 36.7,
    spo2: 98,
    respiratoryRate: 16,
    weight: 72,
    height: 168,
    bmi: 25.5,
    painScore: 2,
    measuredAt: '2026-03-18T10:15:00Z',
    measuredBy: 'ĐD. Nguyễn Thị Lan',
    notes: 'Sau khi uống thuốc hạ áp, HA giảm',
  },
];

const richSOAPNote: SOAPNote = {
  id: 'soap-rich-01',
  encounterId: 'enc-rich-01',
  subjective: {
    chiefComplaint: 'Đau đầu, chóng mặt 3 ngày',
    historyOfPresentIllness:
      'Bệnh nhân nam 58 tuổi, vào viện vì đau đầu và chóng mặt 3 ngày.\n\n' +
      '- Khởi phát: 3 ngày trước, đau đầu vùng thái dương 2 bên, âm ỉ, tăng khi thay đổi tư thế\n' +
      '- Kèm theo: Chóng mặt khi đứng dậy, buồn nôn nhẹ, không nôn\n' +
      '- Không sốt, không co giật, không yếu liệt chi\n' +
      '- Điều trị trước đó: Tự uống Paracetamol 500mg x 2 lần/ngày, đỡ ít\n' +
      '- Bệnh nhân tự đo HA tại nhà: 160/100 mmHg\n\n' +
      'Tiền sử bản thân:\n' +
      '- Tăng huyết áp 5 năm, đang dùng Amlodipine 5mg sáng\n' +
      '- Đái tháo đường type 2, 3 năm, Metformin 500mg x 2 lần/ngày\n' +
      '- Rối loạn lipid máu, Atorvastatin 20mg tối\n\n' +
      'Tiền sử gia đình:\n' +
      '- Mẹ: Tăng huyết áp, đột quỵ năm 72 tuổi\n' +
      '- Cha: Đái tháo đường type 2, mất vì nhồi máu cơ tim\n\n' +
      'Dị ứng: Penicillin (nổi mề đay toàn thân)',
    reviewOfSystems: {
      items: [
        { system: 'constitutional', systemLabel: 'Toàn thân', status: 'positive', details: 'Mệt mỏi, kém ăn 3 ngày' },
        { system: 'heent', systemLabel: 'Đầu - Mắt - Tai - Mũi - Họng', status: 'positive', details: 'Đau đầu vùng thái dương 2 bên' },
        { system: 'cardiovascular', systemLabel: 'Tim mạch', status: 'positive', details: 'Hồi hộp khi gắng sức' },
        { system: 'respiratory', systemLabel: 'Hô hấp', status: 'negative' },
        { system: 'gastrointestinal', systemLabel: 'Tiêu hoá', status: 'positive', details: 'Buồn nôn nhẹ, không nôn' },
        { system: 'genitourinary', systemLabel: 'Tiết niệu - Sinh dục', status: 'negative' },
        { system: 'musculoskeletal', systemLabel: 'Cơ xương khớp', status: 'negative' },
        { system: 'neurological', systemLabel: 'Thần kinh', status: 'positive', details: 'Chóng mặt khi thay đổi tư thế' },
        { system: 'psychiatric', systemLabel: 'Tâm thần', status: 'negative' },
        { system: 'endocrine', systemLabel: 'Nội tiết', status: 'negative' },
        { system: 'skin', systemLabel: 'Da liễu', status: 'negative' },
      ],
      summary: 'Triệu chứng chính: đau đầu, chóng mặt, buồn nôn, mệt mỏi, hồi hộp',
    },
    pastHistory: 'Tăng huyết áp 5 năm. Đái tháo đường type 2, 3 năm. Rối loạn lipid máu. Dị ứng Penicillin.',
  },
  objective: {
    vitalSigns: richVitalSigns[0],
    physicalExamination:
      'Tổng trạng: Tỉnh, tiếp xúc tốt, thể trạng trung bình (BMI 25.5)\n' +
      'Da niêm mạc: Hồng, không vàng da, không xuất huyết dưới da\n' +
      'Hạch ngoại vi: Không sờ thấy hạch to\n\n' +
      'Đầu - Mặt - Cổ:\n' +
      '- Không đau điểm xoang\n' +
      '- Tuyến giáp không to\n' +
      '- Tĩnh mạch cổ không nổi\n\n' +
      'Tim: Nhịp đều 88 lần/phút, T1 T2 rõ, không âm thổi, không tiếng ngựa phi\n' +
      'Phổi: Rì rào phế nang đều 2 bên, không ran\n\n' +
      'Bụng: Mềm, không chướng, không đau, gan lách không sờ thấy, nhu động ruột bình thường\n\n' +
      'Chi: Không phù, mạch ngoại vi rõ, đều 2 bên\n\n' +
      'Thần kinh: Glasgow 15/15, đồng tử đều 2 bên 3mm, phản xạ ánh sáng (+), không dấu thần kinh khu trú\n' +
      'Romberg (-), Babinski (-) 2 bên',
    labResults:
      'Tổng phân tích máu: WBC 7.2 G/L, RBC 4.8 T/L, Hb 140 g/L, PLT 245 G/L\n' +
      'Sinh hoá: Glucose 7.8 mmol/L (↑), HbA1c 7.2% (↑), Creatinine 95 µmol/L, AST 28 U/L, ALT 32 U/L\n' +
      'Lipid máu: Cholesterol TP 5.8 mmol/L (↑), LDL-C 3.5 mmol/L (↑), HDL-C 1.1 mmol/L, Triglyceride 2.3 mmol/L (↑)\n' +
      'Điện giải: Na 140 mmol/L, K 4.2 mmol/L, Cl 102 mmol/L\n' +
      'Nước tiểu: Protein (-), Glucose (+)',
    imagingResults:
      'X-quang ngực thẳng: Bóng tim không to, phổi trong, xoang sườn hoành tự do\n' +
      'Điện tâm đồ: Nhịp xoang đều 88 l/p, trục trái, dày thất trái (Sokolow-Lyon 38mm)\n' +
      'Siêu âm bụng tổng quát: Gan, mật, tuỵ, lách, thận bình thường. Không dịch ổ bụng.',
  },
  assessment: {
    clinicalAssessment:
      'Bệnh nhân nam 58 tuổi, tiền sử THA 5 năm, ĐTĐ type 2, rối loạn lipid máu.\n' +
      'Vào viện vì đau đầu, chóng mặt 3 ngày trong bối cảnh HA tăng không kiểm soát tốt.\n\n' +
      'Đánh giá:\n' +
      '1. Tăng huyết áp chưa kiểm soát — HA 155/95, điện tâm đồ có dày thất trái → cần tăng liều thuốc hạ áp\n' +
      '2. Đái tháo đường type 2 kiểm soát chưa tốt — HbA1c 7.2%, glucose niệu (+) → cần điều chỉnh phác đồ\n' +
      '3. Rối loạn lipid máu hỗn hợp — LDL-C 3.5, Triglyceride 2.3 → tiếp tục statin, cân nhắc thêm fibrate\n' +
      '4. Dị ứng Penicillin — tránh tuyệt đối nhóm β-lactam',
    diagnoses: [],
  },
  plan: {
    treatmentPlan:
      '1. Tăng huyết áp:\n' +
      '   - Amlodipine 5mg → tăng liều 10mg, uống 1 viên sáng\n' +
      '   - Thêm Losartan 50mg, uống 1 viên sáng\n' +
      '   - Mục tiêu HA < 140/90 mmHg\n\n' +
      '2. Đái tháo đường type 2:\n' +
      '   - Metformin 500mg duy trì 2 viên/ngày (sáng, tối)\n' +
      '   - Thêm Gliclazide MR 30mg, uống 1 viên sáng\n' +
      '   - Mục tiêu HbA1c < 7%\n\n' +
      '3. Rối loạn lipid máu:\n' +
      '   - Atorvastatin 20mg → tăng 40mg, uống tối\n' +
      '   - Mục tiêu LDL-C < 2.6 mmol/L\n\n' +
      '4. Đau đầu:\n' +
      '   - Paracetamol 500mg khi đau, tối đa 4 viên/ngày\n' +
      '   - LƯU Ý: Dị ứng Penicillin — KHÔNG dùng nhóm β-lactam',
    medications:
      '1. Amlodipine 10mg — 1 viên/ngày, uống sáng sau ăn\n' +
      '2. Losartan 50mg — 1 viên/ngày, uống sáng sau ăn\n' +
      '3. Metformin 500mg — 2 viên/ngày, sáng và tối sau ăn\n' +
      '4. Gliclazide MR 30mg — 1 viên/ngày, uống sáng trước ăn\n' +
      '5. Atorvastatin 40mg — 1 viên/ngày, uống tối\n' +
      '6. Paracetamol 500mg — khi đau đầu, tối đa 4 viên/ngày',
    labOrders:
      '1. Tổng phân tích máu (CBC)\n' +
      '2. Sinh hoá máu: Glucose, HbA1c, Creatinine, eGFR, AST, ALT\n' +
      '3. Lipid máu: Cholesterol TP, LDL-C, HDL-C, Triglyceride\n' +
      '4. Điện giải đồ: Na, K, Cl\n' +
      '5. Tổng phân tích nước tiểu\n' +
      '6. Microalbumin niệu (tầm soát biến chứng thận ĐTĐ)',
    imagingOrders:
      '1. X-quang ngực thẳng\n' +
      '2. Điện tâm đồ 12 đạo trình\n' +
      '3. Siêu âm bụng tổng quát',
    procedures: 'Không có thủ thuật',
    followUp: 'Tái khám sau 2 tuần (ngày 01/04/2026) tại phòng khám Nội Tim mạch',
    patientInstructions:
      '1. Đo huyết áp tại nhà 2 lần/ngày (sáng, tối), ghi nhật ký HA\n' +
      '2. Kiểm tra đường huyết mao mạch trước ăn sáng và sau ăn 2 giờ\n' +
      '3. Chế độ ăn: giảm muối (< 5g/ngày), giảm đường, giảm mỡ\n' +
      '4. Tập thể dục nhẹ 30 phút/ngày (đi bộ)\n' +
      '5. Không hút thuốc, hạn chế rượu bia\n' +
      '6. Uống thuốc đúng giờ, không tự ý ngừng thuốc\n' +
      '7. Tái khám ngay nếu: đau đầu dữ dội, yếu liệt chi, nói khó, nhìn mờ đột ngột\n\n' +
      '⚠️ DỊ ỨNG PENICILLIN — Thông báo cho mọi bác sĩ/dược sĩ trước khi dùng thuốc',
  },
  status: 'final',
  templateId: 'tpl-01',
  templateName: 'Khám nội tổng quát',
  autoSavedAt: '2026-03-18T10:20:00Z',
  createdAt: '2026-03-18T08:35:00Z',
  updatedAt: '2026-03-18T10:25:00Z',
};

const richDiagPrimary: Diagnosis = {
  id: 'diag-r01',
  icdCode: 'I10',
  nameVi: 'Tăng huyết áp nguyên phát',
  nameEn: 'Essential (primary) hypertension',
  type: 'primary',
  category: 'final',
  notes: 'THA độ 2, chưa kiểm soát, có biến chứng dày thất trái',
  recordedAt: '2026-03-18T09:00:00Z',
  recordedBy: 'BS. Trần Văn Minh',
};

const richDiagSecondary: Diagnosis[] = [
  {
    id: 'diag-r02',
    icdCode: 'E11.9',
    nameVi: 'Đái tháo đường type 2 không biến chứng',
    nameEn: 'Type 2 diabetes mellitus without complications',
    type: 'secondary',
    category: 'final',
    notes: 'HbA1c 7.2%, kiểm soát chưa tốt, cần điều chỉnh phác đồ',
    recordedAt: '2026-03-18T09:05:00Z',
    recordedBy: 'BS. Trần Văn Minh',
  },
  {
    id: 'diag-r03',
    icdCode: 'E78.5',
    nameVi: 'Rối loạn lipid máu hỗn hợp',
    nameEn: 'Dyslipidemia, unspecified',
    type: 'secondary',
    category: 'final',
    notes: 'LDL-C 3.5, Triglyceride 2.3 — tăng liều statin',
    recordedAt: '2026-03-18T09:05:00Z',
    recordedBy: 'BS. Trần Văn Minh',
  },
  {
    id: 'diag-r04',
    icdCode: 'R51',
    nameVi: 'Đau đầu',
    nameEn: 'Headache',
    type: 'secondary',
    category: 'working',
    notes: 'Do tăng huyết áp, cần theo dõi thêm',
    recordedAt: '2026-03-18T09:10:00Z',
    recordedBy: 'BS. Trần Văn Minh',
  },
];

const richOrders: MedicalOrder[] = [
  // Medications
  {
    id: 'ord-r01', encounterId: 'enc-rich-01', type: 'medication',
    name: 'Amlodipine 10mg', description: '1 viên/ngày, uống sáng sau ăn — Tăng liều từ 5mg',
    status: 'ordered', priority: 'routine', orderedBy: 'BS. Trần Văn Minh', orderedAt: '2026-03-18T09:30:00Z',
  },
  {
    id: 'ord-r02', encounterId: 'enc-rich-01', type: 'medication',
    name: 'Losartan 50mg', description: '1 viên/ngày, uống sáng sau ăn — Thuốc mới thêm',
    status: 'ordered', priority: 'routine', orderedBy: 'BS. Trần Văn Minh', orderedAt: '2026-03-18T09:30:00Z',
  },
  {
    id: 'ord-r03', encounterId: 'enc-rich-01', type: 'medication',
    name: 'Metformin 500mg', description: '2 viên/ngày, sáng và tối sau ăn — Duy trì',
    status: 'ordered', priority: 'routine', orderedBy: 'BS. Trần Văn Minh', orderedAt: '2026-03-18T09:30:00Z',
  },
  {
    id: 'ord-r04', encounterId: 'enc-rich-01', type: 'medication',
    name: 'Gliclazide MR 30mg', description: '1 viên/ngày, sáng trước ăn — Thuốc mới thêm',
    status: 'ordered', priority: 'routine', orderedBy: 'BS. Trần Văn Minh', orderedAt: '2026-03-18T09:31:00Z',
  },
  {
    id: 'ord-r05', encounterId: 'enc-rich-01', type: 'medication',
    name: 'Atorvastatin 40mg', description: '1 viên/ngày, uống tối — Tăng liều từ 20mg',
    status: 'ordered', priority: 'routine', orderedBy: 'BS. Trần Văn Minh', orderedAt: '2026-03-18T09:31:00Z',
  },
  {
    id: 'ord-r06', encounterId: 'enc-rich-01', type: 'medication',
    name: 'Paracetamol 500mg', description: 'Khi đau đầu, tối đa 4 viên/ngày',
    status: 'ordered', priority: 'routine', orderedBy: 'BS. Trần Văn Minh', orderedAt: '2026-03-18T09:31:00Z',
  },
  // Lab tests
  {
    id: 'ord-r07', encounterId: 'enc-rich-01', type: 'lab_test',
    name: 'Tổng phân tích máu (CBC)', description: 'Kiểm tra công thức máu',
    status: 'completed', priority: 'routine', orderedBy: 'BS. Trần Văn Minh', orderedAt: '2026-03-18T08:40:00Z',
    completedAt: '2026-03-18T09:30:00Z', result: 'WBC 7.2, RBC 4.8, Hb 140, PLT 245 — Bình thường',
  },
  {
    id: 'ord-r08', encounterId: 'enc-rich-01', type: 'lab_test',
    name: 'Sinh hoá máu (Glucose, HbA1c, Creatinine)', description: 'Đánh giá chức năng thận, đường huyết',
    status: 'completed', priority: 'routine', orderedBy: 'BS. Trần Văn Minh', orderedAt: '2026-03-18T08:40:00Z',
    completedAt: '2026-03-18T09:35:00Z', result: 'Glucose 7.8↑, HbA1c 7.2%↑, Creatinine 95 — ĐTĐ chưa kiểm soát tốt',
  },
  {
    id: 'ord-r09', encounterId: 'enc-rich-01', type: 'lab_test',
    name: 'Lipid máu (Cholesterol, LDL, HDL, TG)', description: 'Đánh giá rối loạn lipid',
    status: 'completed', priority: 'routine', orderedBy: 'BS. Trần Văn Minh', orderedAt: '2026-03-18T08:40:00Z',
    completedAt: '2026-03-18T09:40:00Z', result: 'TC 5.8↑, LDL 3.5↑, HDL 1.1, TG 2.3↑ — Rối loạn lipid hỗn hợp',
  },
  {
    id: 'ord-r10', encounterId: 'enc-rich-01', type: 'lab_test',
    name: 'Điện giải đồ (Na, K, Cl)', description: 'Kiểm tra điện giải trước dùng Losartan',
    status: 'completed', priority: 'routine', orderedBy: 'BS. Trần Văn Minh', orderedAt: '2026-03-18T08:41:00Z',
    completedAt: '2026-03-18T09:45:00Z', result: 'Na 140, K 4.2, Cl 102 — Bình thường',
  },
  {
    id: 'ord-r11', encounterId: 'enc-rich-01', type: 'lab_test',
    name: 'Tổng phân tích nước tiểu', description: 'Tầm soát biến chứng thận ĐTĐ',
    status: 'completed', priority: 'routine', orderedBy: 'BS. Trần Văn Minh', orderedAt: '2026-03-18T08:41:00Z',
    completedAt: '2026-03-18T09:50:00Z', result: 'Protein (-), Glucose (+), Bạch cầu (-)',
  },
  {
    id: 'ord-r12', encounterId: 'enc-rich-01', type: 'lab_test',
    name: 'Microalbumin niệu', description: 'Tầm soát tổn thương thận sớm do ĐTĐ/THA',
    status: 'in_progress', priority: 'routine', orderedBy: 'BS. Trần Văn Minh', orderedAt: '2026-03-18T08:41:00Z',
  },
  // Imaging
  {
    id: 'ord-r13', encounterId: 'enc-rich-01', type: 'imaging',
    name: 'X-quang ngực thẳng', description: 'Đánh giá bóng tim, phổi',
    status: 'completed', priority: 'routine', orderedBy: 'BS. Trần Văn Minh', orderedAt: '2026-03-18T08:42:00Z',
    completedAt: '2026-03-18T09:15:00Z', result: 'Bóng tim không to (CTR 48%), phổi trong, xoang sườn hoành tự do',
  },
  {
    id: 'ord-r14', encounterId: 'enc-rich-01', type: 'imaging',
    name: 'Điện tâm đồ 12 đạo trình', description: 'Đánh giá nhịp tim, dày thất',
    status: 'completed', priority: 'routine', orderedBy: 'BS. Trần Văn Minh', orderedAt: '2026-03-18T08:42:00Z',
    completedAt: '2026-03-18T09:20:00Z', result: 'Nhịp xoang 88 l/p, trục trái, Sokolow-Lyon 38mm → Dày thất trái',
  },
  {
    id: 'ord-r15', encounterId: 'enc-rich-01', type: 'imaging',
    name: 'Siêu âm bụng tổng quát', description: 'Đánh giá gan, mật, tuỵ, lách, thận',
    status: 'completed', priority: 'routine', orderedBy: 'BS. Trần Văn Minh', orderedAt: '2026-03-18T08:43:00Z',
    completedAt: '2026-03-18T10:00:00Z', result: 'Gan, mật, tuỵ, lách bình thường. Thận 2 bên kích thước bình thường, không sỏi. Không dịch ổ bụng.',
  },
];

const richTimeline: EncounterTimelineEvent[] = [
  {
    id: 'evt-r01', encounterId: 'enc-rich-01', eventType: 'encounter_created',
    title: 'Tạo lượt khám', description: 'Bệnh nhân Nguyễn Văn Hùng đăng ký khám Nội Tim mạch',
    performedBy: 'Lễ tân Phạm Thị Hoa', performedAt: '2026-03-18T08:15:00Z',
  },
  {
    id: 'evt-r02', encounterId: 'enc-rich-01', eventType: 'vitals_recorded',
    title: 'Nhập sinh hiệu lần 1', description: 'Mạch 88, HA 155/95, Nhiệt độ 36.8°C, SpO2 97%',
    performedBy: 'ĐD. Nguyễn Thị Lan', performedAt: '2026-03-18T08:30:00Z',
  },
  {
    id: 'evt-r03', encounterId: 'enc-rich-01', eventType: 'order_placed',
    title: 'Chỉ định xét nghiệm', description: 'CBC, Sinh hoá, Lipid máu, Điện giải, Nước tiểu, Microalbumin niệu',
    performedBy: 'BS. Trần Văn Minh', performedAt: '2026-03-18T08:40:00Z',
  },
  {
    id: 'evt-r04', encounterId: 'enc-rich-01', eventType: 'order_placed',
    title: 'Chỉ định chẩn đoán hình ảnh', description: 'X-quang ngực, Điện tâm đồ, Siêu âm bụng',
    performedBy: 'BS. Trần Văn Minh', performedAt: '2026-03-18T08:42:00Z',
  },
  {
    id: 'evt-r05', encounterId: 'enc-rich-01', eventType: 'soap_updated',
    title: 'Cập nhật bệnh án SOAP', description: 'Hoàn thành Subjective và Objective',
    performedBy: 'BS. Trần Văn Minh', performedAt: '2026-03-18T09:00:00Z',
  },
  {
    id: 'evt-r06', encounterId: 'enc-rich-01', eventType: 'lab_result_received',
    title: 'Nhận kết quả xét nghiệm', description: 'CBC bình thường. Glucose 7.8↑, HbA1c 7.2%↑. LDL 3.5↑.',
    performedBy: 'Hệ thống LIS', performedAt: '2026-03-18T09:45:00Z',
  },
  {
    id: 'evt-r07', encounterId: 'enc-rich-01', eventType: 'diagnosis_added',
    title: 'Thêm chẩn đoán', description: 'I10 Tăng huyết áp nguyên phát (chính), E11.9 ĐTĐ type 2, E78.5 Rối loạn lipid, R51 Đau đầu',
    performedBy: 'BS. Trần Văn Minh', performedAt: '2026-03-18T10:00:00Z',
  },
  {
    id: 'evt-r08', encounterId: 'enc-rich-01', eventType: 'prescription_created',
    title: 'Kê đơn thuốc', description: 'Amlodipine 10mg, Losartan 50mg, Metformin 500mg, Gliclazide MR 30mg, Atorvastatin 40mg, Paracetamol 500mg',
    performedBy: 'BS. Trần Văn Minh', performedAt: '2026-03-18T10:10:00Z',
  },
  {
    id: 'evt-r09', encounterId: 'enc-rich-01', eventType: 'vitals_recorded',
    title: 'Nhập sinh hiệu lần 2', description: 'Mạch 82, HA 145/90 (giảm sau uống thuốc), SpO2 98%',
    performedBy: 'ĐD. Nguyễn Thị Lan', performedAt: '2026-03-18T10:15:00Z',
  },
  {
    id: 'evt-r10', encounterId: 'enc-rich-01', eventType: 'soap_updated',
    title: 'Hoàn thành bệnh án SOAP', description: 'Hoàn thành Assessment và Plan',
    performedBy: 'BS. Trần Văn Minh', performedAt: '2026-03-18T10:25:00Z',
  },
  {
    id: 'evt-r11', encounterId: 'enc-rich-01', eventType: 'encounter_completed',
    title: 'Hoàn thành lượt khám', description: 'Bệnh án hoàn thành, chờ ký số',
    performedBy: 'BS. Trần Văn Minh', performedAt: '2026-03-18T10:30:00Z',
  },
  {
    id: 'evt-r12', encounterId: 'enc-rich-01', eventType: 'encounter_signed',
    title: 'Ký số bệnh án', description: 'Bệnh án đã được ký số xác nhận bởi BS. Trần Văn Minh',
    performedBy: 'BS. Trần Văn Minh', performedAt: '2026-03-18T10:35:00Z',
  },
];

export const richEncounter: Encounter = {
  id: 'enc-rich-01',
  encounterId: 'ENC-20260318-0001',
  patientId: 'pat-01',
  patientName: 'Nguyễn Văn Hùng',
  patientMrn: 'BN-20250115-0001',
  patientGender: 'male',
  patientDob: '1968-05-20',
  encounterType: 'outpatient',
  status: 'signed',
  departmentId: 'dept-cardio',
  departmentName: 'Khoa Nội Tim mạch',
  doctorId: 'doc-01',
  doctorName: 'BS. Trần Văn Minh',
  chiefComplaint: 'Đau đầu, chóng mặt 3 ngày',
  primaryDiagnosis: richDiagPrimary,
  secondaryDiagnoses: richDiagSecondary,
  soapNote: richSOAPNote,
  vitalSigns: richVitalSigns,
  medicalOrders: richOrders,
  startTime: '2026-03-18T08:15:00Z',
  endTime: '2026-03-18T10:35:00Z',
  createdAt: '2026-03-18T08:15:00Z',
  updatedAt: '2026-03-18T10:35:00Z',
};

// ============================================================
// Thêm encounters cho đủ 5 trạng thái — hiển thị trên page 1
// ============================================================

const draftEncounter: Encounter = {
  id: 'enc-rich-02',
  encounterId: 'ENC-20260318-0002',
  patientId: 'pat-02',
  patientName: 'Trần Thị Bình',
  patientMrn: 'BN-20250220-0002',
  patientGender: 'female',
  patientDob: '1990-08-15',
  encounterType: 'outpatient',
  status: 'draft',
  departmentId: 'dept-obgyn',
  departmentName: 'Khoa Sản phụ khoa',
  doctorId: 'doc-03',
  doctorName: 'BS. Lê Thị Hương',
  chiefComplaint: 'Khám thai định kỳ tuần 28',
  primaryDiagnosis: undefined,
  secondaryDiagnoses: [],
  soapNote: undefined,
  vitalSigns: [{
    id: 'vs-d01', encounterId: 'enc-rich-02',
    heartRate: 78, systolic: 115, diastolic: 72, temperature: 36.5, spo2: 99,
    respiratoryRate: 16, weight: 65, height: 160, bmi: 25.4, painScore: 0,
    measuredAt: '2026-03-18T09:00:00Z', measuredBy: 'ĐD. Phạm Thị Mai',
  }],
  medicalOrders: [],
  startTime: '2026-03-18T08:50:00Z',
  createdAt: '2026-03-18T08:50:00Z',
  updatedAt: '2026-03-18T09:05:00Z',
};

const inProgressEncounter: Encounter = {
  id: 'enc-rich-03',
  encounterId: 'ENC-20260318-0003',
  patientId: 'pat-03',
  patientName: 'Lê Hoàng Nam',
  patientMrn: 'BN-20250305-0003',
  patientGender: 'male',
  patientDob: '2020-03-10',
  encounterType: 'outpatient',
  status: 'in_progress',
  departmentId: 'dept-pedi',
  departmentName: 'Khoa Nhi',
  doctorId: 'doc-04',
  doctorName: 'BS. Nguyễn Thanh Tùng',
  chiefComplaint: 'Sốt cao 39°C, ho, sổ mũi 2 ngày',
  primaryDiagnosis: {
    id: 'diag-ip01', icdCode: 'J06.9', nameVi: 'Nhiễm trùng đường hô hấp trên cấp',
    nameEn: 'Acute upper respiratory infection', type: 'primary', category: 'working',
    recordedAt: '2026-03-18T09:30:00Z', recordedBy: 'BS. Nguyễn Thanh Tùng',
  },
  secondaryDiagnoses: [],
  soapNote: {
    id: 'soap-ip01', encounterId: 'enc-rich-03',
    subjective: {
      chiefComplaint: 'Sốt cao 39°C, ho, sổ mũi 2 ngày',
      historyOfPresentIllness: 'Bé trai 6 tuổi, sốt cao 2 ngày, ho khan, sổ mũi trong.\n- Mẹ cho uống Paracetamol siro, hạ sốt tạm thời rồi sốt lại.\n- Ăn kém, quấy khóc nhiều.\n- Không tiêu chảy, không nôn.\n- Chưa đi khám ở đâu.',
      pastHistory: 'Sinh đủ tháng, cân nặng 3.2kg. Tiêm chủng đầy đủ. Không dị ứng thuốc.',
    },
    objective: {
      physicalExamination: 'Tổng trạng: Tỉnh, quấy nhẹ, thể trạng trung bình\nDa: Hồng, không phát ban\nHọng: Đỏ, amidan không to\nTai: Màng nhĩ 2 bên bình thường\nPhổi: Rì rào phế nang đều, không ran\nBụng: Mềm, không chướng\nHạch cổ: Hạch nhỏ 2 bên',
      labResults: 'Đang chờ kết quả CBC, CRP',
    },
    assessment: {
      clinicalAssessment: 'Bé trai 6 tuổi, sốt cao 2 ngày, ho sổ mũi. Khám: họng đỏ, hạch cổ nhỏ. Chẩn đoán sơ bộ: Viêm đường hô hấp trên cấp. Chờ kết quả xét nghiệm để loại trừ bội nhiễm.',
      diagnoses: [],
    },
    plan: {
      treatmentPlan: 'Đang hoàn thiện...',
      medications: 'Chờ kết quả XN',
    },
    status: 'draft',
    createdAt: '2026-03-18T09:20:00Z',
    updatedAt: '2026-03-18T09:40:00Z',
  },
  vitalSigns: [{
    id: 'vs-ip01', encounterId: 'enc-rich-03',
    heartRate: 110, systolic: 100, diastolic: 65, temperature: 39.2, spo2: 97,
    respiratoryRate: 24, weight: 22, height: 115, bmi: 16.6, painScore: 3,
    measuredAt: '2026-03-18T09:15:00Z', measuredBy: 'ĐD. Trần Thị Thuỷ',
    notes: 'Sốt cao, cần theo dõi sát',
  }],
  medicalOrders: [
    { id: 'ord-ip01', encounterId: 'enc-rich-03', type: 'lab_test', name: 'Tổng phân tích máu (CBC)', status: 'in_progress', priority: 'urgent', orderedBy: 'BS. Nguyễn Thanh Tùng', orderedAt: '2026-03-18T09:25:00Z' },
    { id: 'ord-ip02', encounterId: 'enc-rich-03', type: 'lab_test', name: 'CRP (C-Reactive Protein)', status: 'in_progress', priority: 'urgent', orderedBy: 'BS. Nguyễn Thanh Tùng', orderedAt: '2026-03-18T09:25:00Z' },
    { id: 'ord-ip03', encounterId: 'enc-rich-03', type: 'medication', name: 'Paracetamol siro 250mg/5ml', description: '7ml mỗi 6 giờ khi sốt ≥ 38.5°C (liều 15mg/kg)', status: 'ordered', priority: 'urgent', orderedBy: 'BS. Nguyễn Thanh Tùng', orderedAt: '2026-03-18T09:30:00Z' },
  ],
  startTime: '2026-03-18T09:10:00Z',
  createdAt: '2026-03-18T09:10:00Z',
  updatedAt: '2026-03-18T09:40:00Z',
};

const completedEncounter: Encounter = {
  id: 'enc-rich-04',
  encounterId: 'ENC-20260318-0004',
  patientId: 'pat-04',
  patientName: 'Phạm Văn Đức',
  patientMrn: 'BN-20250410-0004',
  patientGender: 'male',
  patientDob: '1955-12-01',
  encounterType: 'inpatient',
  status: 'completed',
  departmentId: 'dept-cardio',
  departmentName: 'Khoa Nội Tim mạch',
  doctorId: 'doc-01',
  doctorName: 'TS. Nguyễn Hoàng Long',
  chiefComplaint: 'Đau ngực trái, khó thở khi gắng sức 1 tuần',
  primaryDiagnosis: {
    id: 'diag-c01', icdCode: 'I20.9', nameVi: 'Đau thắt ngực không xác định',
    nameEn: 'Angina pectoris, unspecified', type: 'primary', category: 'final',
    notes: 'Đau thắt ngực ổn định, CCS II', recordedAt: '2026-03-17T14:00:00Z', recordedBy: 'TS. Nguyễn Hoàng Long',
  },
  secondaryDiagnoses: [
    { id: 'diag-c02', icdCode: 'I10', nameVi: 'Tăng huyết áp nguyên phát', nameEn: 'Essential hypertension', type: 'secondary', category: 'final', recordedAt: '2026-03-17T14:00:00Z', recordedBy: 'TS. Nguyễn Hoàng Long' },
    { id: 'diag-c03', icdCode: 'E78.0', nameVi: 'Tăng cholesterol máu đơn thuần', nameEn: 'Pure hypercholesterolaemia', type: 'secondary', category: 'final', recordedAt: '2026-03-17T14:05:00Z', recordedBy: 'TS. Nguyễn Hoàng Long' },
  ],
  soapNote: {
    id: 'soap-c01', encounterId: 'enc-rich-04',
    subjective: {
      chiefComplaint: 'Đau ngực trái, khó thở khi gắng sức 1 tuần',
      historyOfPresentIllness: 'Bệnh nhân nam 70 tuổi, nhập viện vì đau ngực trái 1 tuần.\n- Đau vùng sau xương ức, lan lên vai trái, xuất hiện khi leo cầu thang hoặc đi bộ > 200m\n- Nghỉ ngơi 5-10 phút thì đỡ\n- Kèm khó thở nhẹ khi gắng sức\n- Không đau ngực khi nghỉ, không đổ mồ hôi lạnh\n\nTiền sử: THA 10 năm, tăng cholesterol 5 năm. Hút thuốc 30 năm (đã bỏ 5 năm). Cha mất vì nhồi máu cơ tim.',
      pastHistory: 'THA 10 năm. Tăng cholesterol máu. Hút thuốc 30 gói/năm (đã bỏ). Không ĐTĐ.',
    },
    objective: {
      physicalExamination: 'Tổng trạng: Tỉnh, tiếp xúc tốt\nTim: Nhịp đều 72 l/p, T1 T2 rõ, không âm thổi\nPhổi: Trong, không ran\nBụng: Mềm\nChi: Không phù, mạch ngoại vi rõ',
      labResults: 'Troponin I: 0.02 ng/mL (bình thường)\nNT-proBNP: 180 pg/mL\nLipid: TC 6.2↑, LDL 4.1↑, HDL 1.0↓\nCreatinine: 88 µmol/L',
      imagingResults: 'ECG: Nhịp xoang 72 l/p, ST chênh xuống 1mm ở V4-V6 khi gắng sức\nSiêu âm tim: EF 55%, không rối loạn vận động vùng, van tim bình thường\nChụp mạch vành: Hẹp 60% LAD đoạn giữa',
    },
    assessment: {
      clinicalAssessment: 'BN nam 70 tuổi, đau thắt ngực ổn định CCS II, hẹp LAD 60% — chưa có chỉ định can thiệp, điều trị nội khoa tối ưu.',
      diagnoses: [],
    },
    plan: {
      treatmentPlan: '1. Aspirin 81mg x 1 viên/ngày\n2. Atorvastatin 40mg x 1 viên tối\n3. Bisoprolol 2.5mg x 1 viên sáng\n4. Isosorbide mononitrate 30mg x 1 viên sáng\n5. Clopidogrel 75mg x 1 viên/ngày',
      medications: 'Aspirin 81mg, Atorvastatin 40mg, Bisoprolol 2.5mg, Isosorbide mononitrate 30mg, Clopidogrel 75mg',
      followUp: 'Tái khám sau 1 tháng. Nghiệm pháp gắng sức sau 3 tháng.',
      patientInstructions: 'Tránh gắng sức quá mức. Ngậm Nitroglycerin dưới lưỡi khi đau ngực. Tái khám ngay nếu đau ngực kéo dài > 15 phút.',
    },
    status: 'final',
    createdAt: '2026-03-17T10:00:00Z',
    updatedAt: '2026-03-17T15:00:00Z',
  },
  vitalSigns: [{
    id: 'vs-c01', encounterId: 'enc-rich-04',
    heartRate: 72, systolic: 142, diastolic: 88, temperature: 36.6, spo2: 98,
    respiratoryRate: 16, weight: 78, height: 172, bmi: 26.4, painScore: 2,
    measuredAt: '2026-03-17T10:10:00Z', measuredBy: 'ĐD. Võ Thị Hồng',
  }],
  medicalOrders: [
    { id: 'ord-c01', encounterId: 'enc-rich-04', type: 'medication', name: 'Aspirin 81mg', description: '1 viên/ngày', status: 'completed', priority: 'routine', orderedBy: 'TS. Nguyễn Hoàng Long', orderedAt: '2026-03-17T14:10:00Z', completedAt: '2026-03-17T15:00:00Z' },
    { id: 'ord-c02', encounterId: 'enc-rich-04', type: 'imaging', name: 'Siêu âm tim qua thành ngực', description: 'Đánh giá chức năng thất trái, van tim', status: 'completed', priority: 'urgent', orderedBy: 'TS. Nguyễn Hoàng Long', orderedAt: '2026-03-17T10:30:00Z', completedAt: '2026-03-17T11:30:00Z', result: 'EF 55%, không rối loạn vận động vùng' },
    { id: 'ord-c03', encounterId: 'enc-rich-04', type: 'imaging', name: 'Chụp mạch vành (DSA)', description: 'Đánh giá mạch vành', status: 'completed', priority: 'urgent', orderedBy: 'TS. Nguyễn Hoàng Long', orderedAt: '2026-03-17T12:00:00Z', completedAt: '2026-03-17T13:30:00Z', result: 'Hẹp 60% LAD đoạn giữa, RCA và LCx bình thường' },
    { id: 'ord-c04', encounterId: 'enc-rich-04', type: 'lab_test', name: 'Troponin I', status: 'completed', priority: 'stat', orderedBy: 'TS. Nguyễn Hoàng Long', orderedAt: '2026-03-17T10:15:00Z', completedAt: '2026-03-17T10:45:00Z', result: '0.02 ng/mL — Bình thường' },
  ],
  startTime: '2026-03-17T10:00:00Z',
  endTime: '2026-03-17T15:30:00Z',
  createdAt: '2026-03-17T10:00:00Z',
  updatedAt: '2026-03-17T15:30:00Z',
};

const amendedEncounter: Encounter = {
  id: 'enc-rich-05',
  encounterId: 'ENC-20260317-0005',
  patientId: 'pat-05',
  patientName: 'Võ Thị Thanh Hà',
  patientMrn: 'BN-20250112-0005',
  patientGender: 'female',
  patientDob: '1980-06-22',
  encounterType: 'emergency',
  status: 'amended',
  departmentId: 'dept-er',
  departmentName: 'Khoa Cấp cứu',
  doctorId: 'doc-05',
  doctorName: 'BS. Đặng Minh Tuấn',
  chiefComplaint: 'Đau bụng dữ dội vùng hạ sườn phải, sốt 38.5°C',
  primaryDiagnosis: {
    id: 'diag-a01', icdCode: 'K80.0', nameVi: 'Sỏi túi mật có viêm túi mật cấp',
    nameEn: 'Calculus of gallbladder with acute cholecystitis', type: 'primary', category: 'final',
    notes: 'Sửa đổi: ban đầu chẩn đoán K81.0 (viêm túi mật cấp), sau siêu âm xác nhận có sỏi',
    recordedAt: '2026-03-17T20:00:00Z', recordedBy: 'BS. Đặng Minh Tuấn',
  },
  secondaryDiagnoses: [
    { id: 'diag-a02', icdCode: 'R50.9', nameVi: 'Sốt không rõ nguyên nhân', nameEn: 'Fever, unspecified', type: 'secondary', category: 'final', recordedAt: '2026-03-17T19:30:00Z', recordedBy: 'BS. Đặng Minh Tuấn' },
  ],
  soapNote: {
    id: 'soap-a01', encounterId: 'enc-rich-05',
    subjective: {
      chiefComplaint: 'Đau bụng dữ dội vùng hạ sườn phải, sốt 38.5°C',
      historyOfPresentIllness: 'BN nữ 45 tuổi, vào cấp cứu lúc 19:00 vì đau bụng dữ dội.\n- Đau vùng hạ sườn phải, lan ra sau lưng\n- Khởi phát đột ngột sau bữa ăn nhiều dầu mỡ\n- Kèm buồn nôn, nôn 2 lần\n- Sốt 38.5°C\n- Murphy (+)\n\nDị ứng: Sulfonamide (phát ban da)',
      pastHistory: 'Sỏi túi mật phát hiện 2 năm trước, chưa mổ. Dị ứng Sulfonamide.',
    },
    objective: {
      physicalExamination: 'Tổng trạng: Tỉnh, đau đớn, vẻ mặt nhăn nhó\nBụng: Đau chói điểm Murphy (+), phản ứng thành bụng hạ sườn phải\nKhông có dấu hiệu viêm phúc mạc toàn thể\nGan: Không to\nTrực tràng: Bình thường',
      labResults: 'WBC 14.2 G/L↑, Neutrophil 82%↑\nCRP 85 mg/L↑\nBilirubin TP 1.8 mg/dL↑, trực tiếp 1.2↑\nAST 45↑, ALT 52↑, GGT 120↑\nAmylase, Lipase: Bình thường',
      imagingResults: 'Siêu âm bụng cấp cứu: Túi mật to, thành dày 5mm, sỏi 15mm kẹt ở cổ túi mật, dịch quanh túi mật (+). Ống mật chủ không giãn.',
    },
    assessment: {
      clinicalAssessment: '[SỬA ĐỔI] Chẩn đoán ban đầu: K81.0 Viêm túi mật cấp → Sửa thành: K80.0 Sỏi túi mật có viêm túi mật cấp (sau khi siêu âm xác nhận sỏi kẹt cổ túi mật).\n\nĐánh giá: Viêm túi mật cấp do sỏi, Tokyo Grade II (trung bình). Cần phẫu thuật cắt túi mật nội soi.',
      diagnoses: [],
    },
    plan: {
      treatmentPlan: '1. Nhịn ăn hoàn toàn\n2. Truyền dịch NaCl 0.9% 1000ml/ngày\n3. Kháng sinh: Ceftriaxone 2g TMC x 1 lần/ngày + Metronidazole 500mg TMC x 3 lần/ngày\n   ⚠️ LƯU Ý: BN dị ứng Sulfonamide — KHÔNG dùng\n4. Giảm đau: Ketorolac 30mg TMC mỗi 8 giờ\n5. Hội chẩn Ngoại: Chỉ định cắt túi mật nội soi sớm (trong 72 giờ)',
      medications: 'Ceftriaxone 2g IV, Metronidazole 500mg IV, Ketorolac 30mg IV, NaCl 0.9% 1000ml',
      procedures: 'Hội chẩn Ngoại tổng quát — Chỉ định phẫu thuật cắt túi mật nội soi',
      patientInstructions: 'Nhịn ăn uống. Nằm nghỉ tại giường. Báo ngay nếu đau tăng hoặc sốt cao hơn.',
    },
    status: 'amended',
    createdAt: '2026-03-17T19:15:00Z',
    updatedAt: '2026-03-17T21:00:00Z',
  },
  vitalSigns: [
    {
      id: 'vs-a01', encounterId: 'enc-rich-05',
      heartRate: 98, systolic: 135, diastolic: 85, temperature: 38.5, spo2: 97,
      respiratoryRate: 20, weight: 58, height: 158, bmi: 23.2, painScore: 8,
      measuredAt: '2026-03-17T19:10:00Z', measuredBy: 'ĐD. Lê Thị Hạnh',
      notes: 'Sốt, đau bụng dữ dội',
    },
    {
      id: 'vs-a02', encounterId: 'enc-rich-05',
      heartRate: 88, systolic: 125, diastolic: 78, temperature: 37.8, spo2: 98,
      respiratoryRate: 18, weight: 58, height: 158, bmi: 23.2, painScore: 4,
      measuredAt: '2026-03-17T22:00:00Z', measuredBy: 'ĐD. Lê Thị Hạnh',
      notes: 'Sau giảm đau và kháng sinh, đỡ đau, sốt giảm',
    },
  ],
  medicalOrders: [
    { id: 'ord-a01', encounterId: 'enc-rich-05', type: 'lab_test', name: 'Tổng phân tích máu cấp cứu', status: 'completed', priority: 'stat', orderedBy: 'BS. Đặng Minh Tuấn', orderedAt: '2026-03-17T19:15:00Z', completedAt: '2026-03-17T19:35:00Z', result: 'WBC 14.2↑, Neutrophil 82%↑' },
    { id: 'ord-a02', encounterId: 'enc-rich-05', type: 'lab_test', name: 'Sinh hoá cấp cứu (Bilirubin, AST, ALT, Amylase)', status: 'completed', priority: 'stat', orderedBy: 'BS. Đặng Minh Tuấn', orderedAt: '2026-03-17T19:15:00Z', completedAt: '2026-03-17T19:40:00Z', result: 'Bilirubin 1.8↑, AST 45↑, ALT 52↑, Amylase BT' },
    { id: 'ord-a03', encounterId: 'enc-rich-05', type: 'imaging', name: 'Siêu âm bụng cấp cứu', description: 'Đánh giá túi mật, ống mật chủ', status: 'completed', priority: 'stat', orderedBy: 'BS. Đặng Minh Tuấn', orderedAt: '2026-03-17T19:20:00Z', completedAt: '2026-03-17T19:50:00Z', result: 'Túi mật to, thành dày 5mm, sỏi 15mm kẹt cổ túi mật' },
    { id: 'ord-a04', encounterId: 'enc-rich-05', type: 'medication', name: 'Ceftriaxone 2g (TMC)', description: '1 lần/ngày, tiêm tĩnh mạch chậm', status: 'completed', priority: 'stat', orderedBy: 'BS. Đặng Minh Tuấn', orderedAt: '2026-03-17T19:55:00Z', completedAt: '2026-03-17T20:10:00Z' },
    { id: 'ord-a05', encounterId: 'enc-rich-05', type: 'medication', name: 'Ketorolac 30mg (TMC)', description: 'Mỗi 8 giờ, giảm đau', status: 'ordered', priority: 'urgent', orderedBy: 'BS. Đặng Minh Tuấn', orderedAt: '2026-03-17T19:55:00Z' },
    { id: 'ord-a06', encounterId: 'enc-rich-05', type: 'procedure', name: 'Hội chẩn Ngoại tổng quát', description: 'Chỉ định cắt túi mật nội soi sớm trong 72 giờ', status: 'ordered', priority: 'urgent', orderedBy: 'BS. Đặng Minh Tuấn', orderedAt: '2026-03-17T20:30:00Z' },
  ],
  startTime: '2026-03-17T19:00:00Z',
  endTime: '2026-03-17T21:00:00Z',
  createdAt: '2026-03-17T19:00:00Z',
  updatedAt: '2026-03-17T21:00:00Z',
};

// ============================================================
// Export all rich encounters
// ============================================================

export const allRichEncounters: Encounter[] = [
  richEncounter,       // signed
  draftEncounter,      // draft
  inProgressEncounter, // in_progress
  completedEncounter,  // completed
  amendedEncounter,    // amended
];

export const richTimelineEvents = richTimeline;

// Helper to get rich encounter by ID
export function getRichEncounterById(id: string): Encounter | undefined {
  return allRichEncounters.find((e) => e.id === id);
}

export function getRichTimelineByEncounter(encounterId: string): EncounterTimelineEvent[] {
  return richTimeline.filter((e) => e.encounterId === encounterId);
}
