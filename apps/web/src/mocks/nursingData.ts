import type {
  Ward,
  Bed,
  NursingTask,
  MedicationAdministration,
  ShiftHandoff,
  SBARReport,
  FallRiskAssessment,
  PainAssessment,
  IntakeOutput,
  IOBalance,
  VitalSignsRecord,
  WardStats,
} from '@/types/nursing';

// ----------------------------------------------------------
// Wards
// ----------------------------------------------------------

export const mockWards: Ward[] = [
  {
    id: 'ward-01',
    name: 'Khoa Nội A',
    code: 'NOI-A',
    wardType: 'general',
    totalBeds: 20,
    departmentId: 'dept-01',
    departmentName: 'Nội tổng quát',
    headNurseId: 'nurse-head-01',
    headNurseName: 'Nguyễn Thị Hương',
    isActive: true,
  },
  {
    id: 'ward-02',
    name: 'Khoa Ngoại B',
    code: 'NGOAI-B',
    wardType: 'surgical',
    totalBeds: 20,
    departmentId: 'dept-02',
    departmentName: 'Ngoại tổng quát',
    headNurseId: 'nurse-head-02',
    headNurseName: 'Trần Thị Mai',
    isActive: true,
  },
];

// ----------------------------------------------------------
// Beds — Khoa Noi A (20 giuong)
// ----------------------------------------------------------

const noiaBedsRaw: Omit<Bed, 'wardId' | 'wardName'>[] = [
  // Phong 301 — 4 giuong
  {
    id: 'bed-noia-01', bedNumber: 'P301-B01', roomNumber: 'P301', status: 'available', bedType: 'Thường',
  },
  {
    id: 'bed-noia-02', bedNumber: 'P301-B02', roomNumber: 'P301', status: 'occupied', bedType: 'Thường',
    patientId: 'pat-001', patientName: 'Nguyễn Văn An', patientMrn: 'BN-001234', patientGender: 'male', patientAge: 65,
    admissionDate: '2026-03-15', daysOfStay: 3, primaryDiagnosis: 'Viêm phổi cộng đồng', primaryDiagnosisIcd: 'J18.9',
    attendingDoctorName: 'BS. Trần Văn Bình', allergies: ['Penicillin'],
    fallRiskLevel: 'high', fallRiskScore: 55, newsScore: 4, newsLevel: 'low',
    acuity: 3, hasIVLine: true, isOnOxygen: false,
    latestVitals: { heartRate: 92, systolic: 130, diastolic: 85, temperature: 37.8, spo2: 94, respiratoryRate: 20, measuredAt: '2026-03-18T10:00:00Z' },
  },
  {
    id: 'bed-noia-03', bedNumber: 'P301-B03', roomNumber: 'P301', status: 'occupied', bedType: 'Thường',
    patientId: 'pat-002', patientName: 'Trần Thị Bích', patientMrn: 'BN-001235', patientGender: 'female', patientAge: 45,
    admissionDate: '2026-03-17', daysOfStay: 1, primaryDiagnosis: 'Viêm dạ dày', primaryDiagnosisIcd: 'K29.7',
    attendingDoctorName: 'BS. Lê Minh Châu', allergies: [],
    isolationType: 'droplet', fallRiskLevel: 'low', fallRiskScore: 15, newsScore: 2, newsLevel: 'low',
    acuity: 3, hasIVLine: true, isOnOxygen: false,
    latestVitals: { heartRate: 78, systolic: 115, diastolic: 72, temperature: 37.0, spo2: 98, respiratoryRate: 16, measuredAt: '2026-03-18T10:00:00Z' },
  },
  {
    id: 'bed-noia-04', bedNumber: 'P301-B04', roomNumber: 'P301', status: 'available', bedType: 'Thường',
  },
  // Phong 302 — 4 giuong
  {
    id: 'bed-noia-05', bedNumber: 'P302-B01', roomNumber: 'P302', status: 'occupied', bedType: 'Thường',
    patientId: 'pat-003', patientName: 'Lê Thị Cúc', patientMrn: 'BN-001236', patientGender: 'female', patientAge: 72,
    admissionDate: '2026-03-13', daysOfStay: 5, primaryDiagnosis: 'Suy tim sung huyết', primaryDiagnosisIcd: 'I50.0',
    attendingDoctorName: 'BS. Phạm Quốc Đạt', allergies: ['Aspirin', 'Sulfonamide'],
    fallRiskLevel: 'high', fallRiskScore: 60, newsScore: 6, newsLevel: 'low_medium',
    acuity: 2, hasIVLine: true, isOnOxygen: true,
    latestVitals: { heartRate: 105, systolic: 150, diastolic: 95, temperature: 37.1, spo2: 92, respiratoryRate: 22, measuredAt: '2026-03-18T09:30:00Z' },
  },
  {
    id: 'bed-noia-06', bedNumber: 'P302-B02', roomNumber: 'P302', status: 'occupied', bedType: 'Thường',
    patientId: 'pat-004', patientName: 'Phạm Văn Dũng', patientMrn: 'BN-001237', patientGender: 'male', patientAge: 58,
    admissionDate: '2026-03-16', daysOfStay: 2, primaryDiagnosis: 'Đái tháo đường type 2, biến chứng thận', primaryDiagnosisIcd: 'E11.2',
    attendingDoctorName: 'BS. Trần Văn Bình', allergies: [],
    fallRiskLevel: 'moderate', fallRiskScore: 35, newsScore: 3, newsLevel: 'low',
    acuity: 3, hasIVLine: true, isOnOxygen: false,
    latestVitals: { heartRate: 82, systolic: 145, diastolic: 88, temperature: 36.8, spo2: 96, respiratoryRate: 18, measuredAt: '2026-03-18T10:00:00Z' },
  },
  {
    id: 'bed-noia-07', bedNumber: 'P302-B03', roomNumber: 'P302', status: 'reserved', bedType: 'Thường',
  },
  {
    id: 'bed-noia-08', bedNumber: 'P302-B04', roomNumber: 'P302', status: 'cleaning', bedType: 'Thường',
  },
  // Phong 303 — ICU 2 giuong
  {
    id: 'bed-noia-09', bedNumber: 'P303-B01', roomNumber: 'P303', status: 'occupied', bedType: 'ICU',
    patientId: 'pat-005', patientName: 'Hoàng Văn Em', patientMrn: 'BN-001238', patientGender: 'male', patientAge: 70,
    admissionDate: '2026-03-16', daysOfStay: 2, primaryDiagnosis: 'Nhồi máu cơ tim cấp', primaryDiagnosisIcd: 'I21.0',
    attendingDoctorName: 'BS. Nguyễn Hoàng Phú', allergies: ['Morphine'],
    fallRiskLevel: 'high', fallRiskScore: 65, newsScore: 8, newsLevel: 'high',
    acuity: 1, hasIVLine: true, isOnOxygen: true,
    latestVitals: { heartRate: 110, systolic: 90, diastolic: 60, temperature: 37.5, spo2: 91, respiratoryRate: 24, measuredAt: '2026-03-18T10:15:00Z' },
  },
  {
    id: 'bed-noia-10', bedNumber: 'P303-B02', roomNumber: 'P303', status: 'occupied', bedType: 'ICU',
    patientId: 'pat-006', patientName: 'Võ Thị Phượng', patientMrn: 'BN-001239', patientGender: 'female', patientAge: 55,
    admissionDate: '2026-03-17', daysOfStay: 1, primaryDiagnosis: 'Xuất huyết tiêu hoá', primaryDiagnosisIcd: 'K92.2',
    attendingDoctorName: 'BS. Lê Minh Châu', allergies: [],
    fallRiskLevel: 'high', fallRiskScore: 50, newsScore: 5, newsLevel: 'low_medium',
    acuity: 2, hasIVLine: true, isOnOxygen: false,
    latestVitals: { heartRate: 98, systolic: 100, diastolic: 65, temperature: 36.5, spo2: 95, respiratoryRate: 20, measuredAt: '2026-03-18T10:15:00Z' },
  },
  // Phong 304 — 4 giuong
  {
    id: 'bed-noia-11', bedNumber: 'P304-B01', roomNumber: 'P304', status: 'occupied', bedType: 'Thường',
    patientId: 'pat-007', patientName: 'Đặng Thị Giang', patientMrn: 'BN-001240', patientGender: 'female', patientAge: 38,
    admissionDate: '2026-03-17', daysOfStay: 1, primaryDiagnosis: 'Lupus ban đỏ hệ thống', primaryDiagnosisIcd: 'M32.9',
    attendingDoctorName: 'BS. Trần Văn Bình', allergies: [],
    fallRiskLevel: 'low', fallRiskScore: 10, newsScore: 1, newsLevel: 'low',
    acuity: 3, hasIVLine: true, isOnOxygen: false,
    latestVitals: { heartRate: 74, systolic: 118, diastolic: 75, temperature: 36.9, spo2: 98, respiratoryRate: 16, measuredAt: '2026-03-18T09:00:00Z' },
  },
  {
    id: 'bed-noia-12', bedNumber: 'P304-B02', roomNumber: 'P304', status: 'occupied', bedType: 'Thường',
    patientId: 'pat-008', patientName: 'Bùi Văn Hải', patientMrn: 'BN-001241', patientGender: 'male', patientAge: 80,
    admissionDate: '2026-03-14', daysOfStay: 4, primaryDiagnosis: 'Viêm phổi do hít', primaryDiagnosisIcd: 'J69.0',
    attendingDoctorName: 'BS. Phạm Quốc Đạt', allergies: ['Cephalosporin'],
    fallRiskLevel: 'high', fallRiskScore: 70, newsScore: 7, newsLevel: 'high',
    acuity: 2, hasIVLine: true, isOnOxygen: true,
    latestVitals: { heartRate: 100, systolic: 95, diastolic: 58, temperature: 38.2, spo2: 90, respiratoryRate: 26, measuredAt: '2026-03-18T10:00:00Z' },
  },
  {
    id: 'bed-noia-13', bedNumber: 'P304-B03', roomNumber: 'P304', status: 'available', bedType: 'Thường',
  },
  {
    id: 'bed-noia-14', bedNumber: 'P304-B04', roomNumber: 'P304', status: 'maintenance', bedType: 'Thường',
  },
  // Phong 305 — 4 giuong
  {
    id: 'bed-noia-15', bedNumber: 'P305-B01', roomNumber: 'P305', status: 'occupied', bedType: 'Thường',
    patientId: 'pat-009', patientName: 'Ngô Văn Khoa', patientMrn: 'BN-001242', patientGender: 'male', patientAge: 50,
    admissionDate: '2026-03-17', daysOfStay: 1, primaryDiagnosis: 'Tăng huyết áp khẩn cấp', primaryDiagnosisIcd: 'I10',
    attendingDoctorName: 'BS. Nguyễn Hoàng Phú', allergies: [],
    fallRiskLevel: 'moderate', fallRiskScore: 30, newsScore: 3, newsLevel: 'low',
    acuity: 3, hasIVLine: true, isOnOxygen: false,
    latestVitals: { heartRate: 88, systolic: 160, diastolic: 100, temperature: 36.7, spo2: 97, respiratoryRate: 18, measuredAt: '2026-03-18T09:30:00Z' },
  },
  {
    id: 'bed-noia-16', bedNumber: 'P305-B02', roomNumber: 'P305', status: 'occupied', bedType: 'Thường',
    patientId: 'pat-010', patientName: 'Lý Thị Lan', patientMrn: 'BN-001243', patientGender: 'female', patientAge: 62,
    admissionDate: '2026-03-16', daysOfStay: 2, primaryDiagnosis: 'Viêm tuỵ cấp', primaryDiagnosisIcd: 'K85.9',
    attendingDoctorName: 'BS. Lê Minh Châu', allergies: [],
    fallRiskLevel: 'moderate', fallRiskScore: 40, newsScore: 4, newsLevel: 'low',
    acuity: 2, hasIVLine: true, isOnOxygen: false,
    latestVitals: { heartRate: 95, systolic: 125, diastolic: 80, temperature: 37.6, spo2: 96, respiratoryRate: 20, measuredAt: '2026-03-18T10:00:00Z' },
  },
  {
    id: 'bed-noia-17', bedNumber: 'P305-B03', roomNumber: 'P305', status: 'available', bedType: 'Thường',
  },
  {
    id: 'bed-noia-18', bedNumber: 'P305-B04', roomNumber: 'P305', status: 'available', bedType: 'Thường',
  },
  // Them 2 giuong phong 306
  {
    id: 'bed-noia-19', bedNumber: 'P306-B01', roomNumber: 'P306', status: 'reserved', bedType: 'Cách ly',
  },
  {
    id: 'bed-noia-20', bedNumber: 'P306-B02', roomNumber: 'P306', status: 'cleaning', bedType: 'Cách ly',
  },
];

// ----------------------------------------------------------
// Beds — Khoa Ngoai B (20 giuong)
// ----------------------------------------------------------

const ngoaibBedsRaw: Omit<Bed, 'wardId' | 'wardName'>[] = [
  // Phong 401 — 4 giuong
  {
    id: 'bed-ngoaib-01', bedNumber: 'P401-B01', roomNumber: 'P401', status: 'occupied', bedType: 'Thường',
    patientId: 'pat-011', patientName: 'Trương Văn Minh', patientMrn: 'BN-002001', patientGender: 'male', patientAge: 42,
    admissionDate: '2026-03-16', daysOfStay: 2, primaryDiagnosis: 'Viêm ruột thừa cấp', primaryDiagnosisIcd: 'K35.8',
    attendingDoctorName: 'BS. Hoàng Đức Anh', allergies: [],
    fallRiskLevel: 'moderate', fallRiskScore: 30, newsScore: 2, newsLevel: 'low',
    acuity: 3, hasIVLine: true, isOnOxygen: false,
    latestVitals: { heartRate: 80, systolic: 120, diastolic: 78, temperature: 37.1, spo2: 98, respiratoryRate: 16, measuredAt: '2026-03-18T09:00:00Z' },
  },
  {
    id: 'bed-ngoaib-02', bedNumber: 'P401-B02', roomNumber: 'P401', status: 'occupied', bedType: 'Thường',
    patientId: 'pat-012', patientName: 'Phan Thị Ngọc', patientMrn: 'BN-002002', patientGender: 'female', patientAge: 55,
    admissionDate: '2026-03-15', daysOfStay: 3, primaryDiagnosis: 'Gãy xương đùi', primaryDiagnosisIcd: 'S72.0',
    attendingDoctorName: 'BS. Hoàng Đức Anh', allergies: ['Ibuprofen'],
    fallRiskLevel: 'high', fallRiskScore: 55, newsScore: 2, newsLevel: 'low',
    acuity: 3, hasIVLine: true, isOnOxygen: false,
    latestVitals: { heartRate: 76, systolic: 125, diastolic: 80, temperature: 37.0, spo2: 97, respiratoryRate: 16, measuredAt: '2026-03-18T09:00:00Z' },
  },
  {
    id: 'bed-ngoaib-03', bedNumber: 'P401-B03', roomNumber: 'P401', status: 'available', bedType: 'Thường',
  },
  {
    id: 'bed-ngoaib-04', bedNumber: 'P401-B04', roomNumber: 'P401', status: 'available', bedType: 'Thường',
  },
  // Phong 402 — 4 giuong
  {
    id: 'bed-ngoaib-05', bedNumber: 'P402-B01', roomNumber: 'P402', status: 'occupied', bedType: 'Thường',
    patientId: 'pat-013', patientName: 'Đỗ Văn Phong', patientMrn: 'BN-002003', patientGender: 'male', patientAge: 48,
    admissionDate: '2026-03-17', daysOfStay: 1, primaryDiagnosis: 'Sỏi túi mật', primaryDiagnosisIcd: 'K80.2',
    attendingDoctorName: 'BS. Vũ Thanh Sơn', allergies: [],
    fallRiskLevel: 'low', fallRiskScore: 10, newsScore: 1, newsLevel: 'low',
    acuity: 4, hasIVLine: false, isOnOxygen: false,
    latestVitals: { heartRate: 72, systolic: 118, diastolic: 74, temperature: 36.8, spo2: 99, respiratoryRate: 15, measuredAt: '2026-03-18T09:30:00Z' },
  },
  {
    id: 'bed-ngoaib-06', bedNumber: 'P402-B02', roomNumber: 'P402', status: 'occupied', bedType: 'Thường',
    patientId: 'pat-014', patientName: 'Huỳnh Thị Quỳnh', patientMrn: 'BN-002004', patientGender: 'female', patientAge: 35,
    admissionDate: '2026-03-17', daysOfStay: 1, primaryDiagnosis: 'U xơ tử cung', primaryDiagnosisIcd: 'D25.9',
    attendingDoctorName: 'BS. Vũ Thanh Sơn', allergies: [],
    fallRiskLevel: 'low', fallRiskScore: 5, newsScore: 0, newsLevel: 'low',
    acuity: 4, hasIVLine: true, isOnOxygen: false,
    latestVitals: { heartRate: 70, systolic: 110, diastolic: 70, temperature: 36.6, spo2: 99, respiratoryRate: 14, measuredAt: '2026-03-18T09:30:00Z' },
  },
  {
    id: 'bed-ngoaib-07', bedNumber: 'P402-B03', roomNumber: 'P402', status: 'cleaning', bedType: 'Thường',
  },
  {
    id: 'bed-ngoaib-08', bedNumber: 'P402-B04', roomNumber: 'P402', status: 'reserved', bedType: 'Thường',
  },
  // Phong 403 — 4 giuong
  {
    id: 'bed-ngoaib-09', bedNumber: 'P403-B01', roomNumber: 'P403', status: 'occupied', bedType: 'Thường',
    patientId: 'pat-015', patientName: 'Lê Văn Rạng', patientMrn: 'BN-002005', patientGender: 'male', patientAge: 60,
    admissionDate: '2026-03-14', daysOfStay: 4, primaryDiagnosis: 'Thoát vị bẹn', primaryDiagnosisIcd: 'K40.9',
    attendingDoctorName: 'BS. Hoàng Đức Anh', allergies: ['Latex'],
    fallRiskLevel: 'moderate', fallRiskScore: 35, newsScore: 2, newsLevel: 'low',
    acuity: 3, hasIVLine: false, isOnOxygen: false,
    latestVitals: { heartRate: 78, systolic: 130, diastolic: 82, temperature: 37.0, spo2: 97, respiratoryRate: 16, measuredAt: '2026-03-18T09:00:00Z' },
  },
  {
    id: 'bed-ngoaib-10', bedNumber: 'P403-B02', roomNumber: 'P403', status: 'available', bedType: 'Thường',
  },
  {
    id: 'bed-ngoaib-11', bedNumber: 'P403-B03', roomNumber: 'P403', status: 'available', bedType: 'Thường',
  },
  {
    id: 'bed-ngoaib-12', bedNumber: 'P403-B04', roomNumber: 'P403', status: 'available', bedType: 'Thường',
  },
  // Phong 404 — 4 giuong
  {
    id: 'bed-ngoaib-13', bedNumber: 'P404-B01', roomNumber: 'P404', status: 'occupied', bedType: 'Thường',
    patientId: 'pat-016', patientName: 'Nguyễn Thị Sương', patientMrn: 'BN-002006', patientGender: 'female', patientAge: 68,
    admissionDate: '2026-03-16', daysOfStay: 2, primaryDiagnosis: 'Ung thư đại tràng', primaryDiagnosisIcd: 'C18.9',
    attendingDoctorName: 'BS. Vũ Thanh Sơn', allergies: ['Metoclopramide'],
    fallRiskLevel: 'high', fallRiskScore: 50, newsScore: 3, newsLevel: 'low',
    acuity: 2, hasIVLine: true, isOnOxygen: false,
    latestVitals: { heartRate: 85, systolic: 110, diastolic: 68, temperature: 37.2, spo2: 96, respiratoryRate: 18, measuredAt: '2026-03-18T10:00:00Z' },
  },
  {
    id: 'bed-ngoaib-14', bedNumber: 'P404-B02', roomNumber: 'P404', status: 'available', bedType: 'Thường',
  },
  {
    id: 'bed-ngoaib-15', bedNumber: 'P404-B03', roomNumber: 'P404', status: 'available', bedType: 'Thường',
  },
  {
    id: 'bed-ngoaib-16', bedNumber: 'P404-B04', roomNumber: 'P404', status: 'maintenance', bedType: 'Thường',
  },
  // Phong 405 — 4 giuong
  {
    id: 'bed-ngoaib-17', bedNumber: 'P405-B01', roomNumber: 'P405', status: 'occupied', bedType: 'Thường',
    patientId: 'pat-017', patientName: 'Trần Văn Tú', patientMrn: 'BN-002007', patientGender: 'male', patientAge: 44,
    admissionDate: '2026-03-18', daysOfStay: 0, primaryDiagnosis: 'Chấn thương sọ não kín', primaryDiagnosisIcd: 'S06.9',
    attendingDoctorName: 'BS. Hoàng Đức Anh', allergies: [],
    fallRiskLevel: 'high', fallRiskScore: 60, newsScore: 5, newsLevel: 'low_medium',
    acuity: 2, hasIVLine: true, isOnOxygen: true,
    latestVitals: { heartRate: 68, systolic: 140, diastolic: 90, temperature: 37.3, spo2: 95, respiratoryRate: 18, measuredAt: '2026-03-18T08:00:00Z' },
  },
  {
    id: 'bed-ngoaib-18', bedNumber: 'P405-B02', roomNumber: 'P405', status: 'available', bedType: 'Thường',
  },
  {
    id: 'bed-ngoaib-19', bedNumber: 'P405-B03', roomNumber: 'P405', status: 'available', bedType: 'Thường',
  },
  {
    id: 'bed-ngoaib-20', bedNumber: 'P405-B04', roomNumber: 'P405', status: 'cleaning', bedType: 'Thường',
  },
];

export const mockBedsNoiA: Bed[] = noiaBedsRaw.map((b) => ({
  ...b,
  wardId: 'ward-01',
  wardName: 'Khoa Nội A',
}));

export const mockBedsNgoaiB: Bed[] = ngoaibBedsRaw.map((b) => ({
  ...b,
  wardId: 'ward-02',
  wardName: 'Khoa Ngoại B',
}));

export const mockAllBeds: Bed[] = [...mockBedsNoiA, ...mockBedsNgoaiB];

// ----------------------------------------------------------
// Ward Stats
// ----------------------------------------------------------

function calcStats(beds: Bed[], ward: Ward): WardStats {
  return {
    wardId: ward.id,
    wardName: ward.name,
    totalBeds: beds.length,
    availableBeds: beds.filter((b) => b.status === 'available').length,
    occupiedBeds: beds.filter((b) => b.status === 'occupied').length,
    reservedBeds: beds.filter((b) => b.status === 'reserved').length,
    cleaningBeds: beds.filter((b) => b.status === 'cleaning').length,
    maintenanceBeds: beds.filter((b) => b.status === 'maintenance').length,
    occupancyRate: Math.round((beds.filter((b) => b.status === 'occupied').length / beds.length) * 100),
    totalPatients: beds.filter((b) => b.status === 'occupied').length,
    highFallRisk: beds.filter((b) => b.fallRiskLevel === 'high').length,
    isolationPatients: beds.filter((b) => b.isolationType !== undefined).length,
    criticalNEWS: beds.filter((b) => (b.newsScore ?? 0) >= 7).length,
  };
}

export const mockWardStats: WardStats[] = [
  calcStats(mockBedsNoiA, mockWards[0] as Ward),
  calcStats(mockBedsNgoaiB, mockWards[1] as Ward),
];

// ----------------------------------------------------------
// Nursing Tasks (15+ tasks)
// ----------------------------------------------------------

export const mockNursingTasks: NursingTask[] = [
  {
    id: 'task-01', patientId: 'pat-001', patientName: 'Nguyễn Văn An', patientMrn: 'BN-001234', bedNumber: 'P301-B02',
    taskDescription: 'Đo sinh hiệu', taskCategory: 'Sinh hiệu', priority: 'normal', status: 'completed',
    dueTime: '2026-03-18T10:00:00Z', completedTime: '2026-03-18T10:05:00Z',
    assignedNurseId: 'nurse-01', assignedNurseName: 'ĐD. Phạm Thị Lan',
    completedById: 'nurse-01', completedByName: 'ĐD. Phạm Thị Lan',
    shiftType: 'morning', createdAt: '2026-03-18T07:00:00Z',
  },
  {
    id: 'task-02', patientId: 'pat-001', patientName: 'Nguyễn Văn An', patientMrn: 'BN-001234', bedNumber: 'P301-B02',
    taskDescription: 'Cho thuốc Amlodipine 10mg (PO)', taskCategory: 'Thuốc', priority: 'high', status: 'pending',
    dueTime: '2026-03-18T12:00:00Z',
    assignedNurseId: 'nurse-01', assignedNurseName: 'ĐD. Phạm Thị Lan',
    shiftType: 'morning', createdAt: '2026-03-18T07:00:00Z',
  },
  {
    id: 'task-03', patientId: 'pat-002', patientName: 'Trần Thị Bích', patientMrn: 'BN-001235', bedNumber: 'P301-B03',
    taskDescription: 'Đo sinh hiệu', taskCategory: 'Sinh hiệu', priority: 'normal', status: 'completed',
    dueTime: '2026-03-18T10:00:00Z', completedTime: '2026-03-18T10:08:00Z',
    assignedNurseId: 'nurse-01', assignedNurseName: 'ĐD. Phạm Thị Lan',
    completedById: 'nurse-01', completedByName: 'ĐD. Phạm Thị Lan',
    shiftType: 'morning', createdAt: '2026-03-18T07:00:00Z',
  },
  {
    id: 'task-04', patientId: 'pat-003', patientName: 'Lê Thị Cúc', patientMrn: 'BN-001236', bedNumber: 'P302-B01',
    taskDescription: 'Thay băng vết mổ', taskCategory: 'Chăm sóc', priority: 'high', status: 'pending',
    dueTime: '2026-03-18T11:00:00Z',
    assignedNurseId: 'nurse-02', assignedNurseName: 'ĐD. Lê Thị Hoa',
    shiftType: 'morning', createdAt: '2026-03-18T07:00:00Z',
  },
  {
    id: 'task-05', patientId: 'pat-005', patientName: 'Hoàng Văn Em', patientMrn: 'BN-001238', bedNumber: 'P303-B01',
    taskDescription: 'Đo sinh hiệu (ICU — mỗi 2 giờ)', taskCategory: 'Sinh hiệu', priority: 'urgent', status: 'pending',
    dueTime: '2026-03-18T12:00:00Z',
    assignedNurseId: 'nurse-03', assignedNurseName: 'ĐD. Trần Minh Tuấn',
    shiftType: 'morning', createdAt: '2026-03-18T07:00:00Z',
  },
  {
    id: 'task-06', patientId: 'pat-005', patientName: 'Hoàng Văn Em', patientMrn: 'BN-001238', bedNumber: 'P303-B01',
    taskDescription: 'Cho thuốc Heparin 5000UI (SC)', taskCategory: 'Thuốc', priority: 'urgent', status: 'overdue',
    dueTime: '2026-03-18T10:00:00Z',
    assignedNurseId: 'nurse-03', assignedNurseName: 'ĐD. Trần Minh Tuấn',
    shiftType: 'morning', notes: 'Thuốc chưa có từ dược — đã liên hệ', createdAt: '2026-03-18T07:00:00Z',
  },
  {
    id: 'task-07', patientId: 'pat-006', patientName: 'Võ Thị Phượng', patientMrn: 'BN-001239', bedNumber: 'P303-B02',
    taskDescription: 'Theo dõi truyền máu', taskCategory: 'Theo dõi', priority: 'urgent', status: 'in_progress',
    dueTime: '2026-03-18T10:30:00Z',
    assignedNurseId: 'nurse-03', assignedNurseName: 'ĐD. Trần Minh Tuấn',
    shiftType: 'morning', createdAt: '2026-03-18T07:00:00Z',
  },
  {
    id: 'task-08', patientId: 'pat-004', patientName: 'Phạm Văn Dũng', patientMrn: 'BN-001237', bedNumber: 'P302-B02',
    taskDescription: 'Đo đường huyết mao mạch', taskCategory: 'Xét nghiệm', priority: 'high', status: 'pending',
    dueTime: '2026-03-18T11:30:00Z',
    assignedNurseId: 'nurse-02', assignedNurseName: 'ĐD. Lê Thị Hoa',
    shiftType: 'morning', createdAt: '2026-03-18T07:00:00Z',
  },
  {
    id: 'task-09', patientId: 'pat-008', patientName: 'Bùi Văn Hải', patientMrn: 'BN-001241', bedNumber: 'P304-B02',
    taskDescription: 'Hút đàm qua NKQ', taskCategory: 'Chăm sóc', priority: 'urgent', status: 'pending',
    dueTime: '2026-03-18T11:00:00Z',
    assignedNurseId: 'nurse-01', assignedNurseName: 'ĐD. Phạm Thị Lan',
    shiftType: 'morning', createdAt: '2026-03-18T07:00:00Z',
  },
  {
    id: 'task-10', patientId: 'pat-007', patientName: 'Đặng Thị Giang', patientMrn: 'BN-001240', bedNumber: 'P304-B01',
    taskDescription: 'Cho thuốc Prednisolone 20mg (PO)', taskCategory: 'Thuốc', priority: 'normal', status: 'pending',
    dueTime: '2026-03-18T14:00:00Z',
    assignedNurseId: 'nurse-01', assignedNurseName: 'ĐD. Phạm Thị Lan',
    shiftType: 'morning', createdAt: '2026-03-18T07:00:00Z',
  },
  {
    id: 'task-11', patientId: 'pat-009', patientName: 'Ngô Văn Khoa', patientMrn: 'BN-001242', bedNumber: 'P305-B01',
    taskDescription: 'Đo sinh hiệu', taskCategory: 'Sinh hiệu', priority: 'normal', status: 'pending',
    dueTime: '2026-03-18T14:00:00Z',
    assignedNurseId: 'nurse-02', assignedNurseName: 'ĐD. Lê Thị Hoa',
    shiftType: 'morning', createdAt: '2026-03-18T07:00:00Z',
  },
  {
    id: 'task-12', patientId: 'pat-010', patientName: 'Lý Thị Lan', patientMrn: 'BN-001243', bedNumber: 'P305-B02',
    taskDescription: 'Ghi nhận I/O (nhịn ăn — chỉ truyền dịch)', taskCategory: 'I/O', priority: 'normal', status: 'pending',
    dueTime: '2026-03-18T12:00:00Z',
    assignedNurseId: 'nurse-02', assignedNurseName: 'ĐD. Lê Thị Hoa',
    shiftType: 'morning', createdAt: '2026-03-18T07:00:00Z',
  },
  {
    id: 'task-13', patientId: 'pat-001', patientName: 'Nguyễn Văn An', patientMrn: 'BN-001234', bedNumber: 'P301-B02',
    taskDescription: 'Cho thuốc Paracetamol 500mg (PO) — PRN', taskCategory: 'Thuốc', priority: 'normal', status: 'completed',
    dueTime: '2026-03-18T08:00:00Z', completedTime: '2026-03-18T08:15:00Z',
    assignedNurseId: 'nurse-01', assignedNurseName: 'ĐD. Phạm Thị Lan',
    completedById: 'nurse-01', completedByName: 'ĐD. Phạm Thị Lan',
    shiftType: 'morning', createdAt: '2026-03-18T07:00:00Z',
  },
  {
    id: 'task-14', patientId: 'pat-003', patientName: 'Lê Thị Cúc', patientMrn: 'BN-001236', bedNumber: 'P302-B01',
    taskDescription: 'Đánh giá nguy cơ té ngã (Morse)', taskCategory: 'Đánh giá', priority: 'normal', status: 'pending',
    dueTime: '2026-03-18T14:00:00Z',
    assignedNurseId: 'nurse-02', assignedNurseName: 'ĐD. Lê Thị Hoa',
    shiftType: 'morning', createdAt: '2026-03-18T07:00:00Z',
  },
  {
    id: 'task-15', patientId: 'pat-012', patientName: 'Phan Thị Ngọc', patientMrn: 'BN-002002', bedNumber: 'P401-B02',
    taskDescription: 'Đánh giá đau (VAS) sau mổ', taskCategory: 'Đánh giá', priority: 'high', status: 'pending',
    dueTime: '2026-03-18T11:00:00Z',
    assignedNurseId: 'nurse-04', assignedNurseName: 'ĐD. Nguyễn Thị Oanh',
    shiftType: 'morning', createdAt: '2026-03-18T07:00:00Z',
  },
  {
    id: 'task-16', patientId: 'pat-011', patientName: 'Trương Văn Minh', patientMrn: 'BN-002001', bedNumber: 'P401-B01',
    taskDescription: 'Thay băng vết mổ ruột thừa', taskCategory: 'Chăm sóc', priority: 'normal', status: 'pending',
    dueTime: '2026-03-18T13:00:00Z',
    assignedNurseId: 'nurse-04', assignedNurseName: 'ĐD. Nguyễn Thị Oanh',
    shiftType: 'morning', createdAt: '2026-03-18T07:00:00Z',
  },
];

// ----------------------------------------------------------
// MAR Records
// ----------------------------------------------------------

export const mockMARRecords: MedicationAdministration[] = [
  // BN An — Amoxicillin
  {
    id: 'mar-01', patientId: 'pat-001', patientName: 'Nguyễn Văn An', patientMrn: 'BN-001234', bedNumber: 'P301-B02',
    drugName: 'Amoxicillin', drugGenericName: 'Amoxicillin', dosage: '500mg', route: 'PO', frequency: 'Q8H',
    scheduledTime: '2026-03-18T08:00:00Z', actualTime: '2026-03-18T08:05:00Z', status: 'given',
    administeredById: 'nurse-01', administeredByName: 'ĐD. Phạm Thị Lan',
    prescriptionId: 'rx-001', isHighAlert: false,
  },
  {
    id: 'mar-02', patientId: 'pat-001', patientName: 'Nguyễn Văn An', patientMrn: 'BN-001234', bedNumber: 'P301-B02',
    drugName: 'Amoxicillin', drugGenericName: 'Amoxicillin', dosage: '500mg', route: 'PO', frequency: 'Q8H',
    scheduledTime: '2026-03-18T16:00:00Z', status: 'scheduled',
    prescriptionId: 'rx-001', isHighAlert: false,
  },
  {
    id: 'mar-03', patientId: 'pat-001', patientName: 'Nguyễn Văn An', patientMrn: 'BN-001234', bedNumber: 'P301-B02',
    drugName: 'Amoxicillin', drugGenericName: 'Amoxicillin', dosage: '500mg', route: 'PO', frequency: 'Q8H',
    scheduledTime: '2026-03-19T00:00:00Z', status: 'scheduled',
    prescriptionId: 'rx-001', isHighAlert: false,
  },
  // BN An — Paracetamol
  {
    id: 'mar-04', patientId: 'pat-001', patientName: 'Nguyễn Văn An', patientMrn: 'BN-001234', bedNumber: 'P301-B02',
    drugName: 'Paracetamol', drugGenericName: 'Paracetamol', dosage: '500mg', route: 'PO', frequency: 'Q6H PRN',
    scheduledTime: '2026-03-18T08:00:00Z', actualTime: '2026-03-18T08:15:00Z', status: 'given',
    administeredById: 'nurse-01', administeredByName: 'ĐD. Phạm Thị Lan',
    prescriptionId: 'rx-002', isHighAlert: false,
  },
  {
    id: 'mar-05', patientId: 'pat-001', patientName: 'Nguyễn Văn An', patientMrn: 'BN-001234', bedNumber: 'P301-B02',
    drugName: 'Paracetamol', drugGenericName: 'Paracetamol', dosage: '500mg', route: 'PO', frequency: 'Q6H PRN',
    scheduledTime: '2026-03-18T14:00:00Z', status: 'scheduled',
    prescriptionId: 'rx-002', isHighAlert: false,
  },
  // BN An — NaCl truyen
  {
    id: 'mar-06', patientId: 'pat-001', patientName: 'Nguyễn Văn An', patientMrn: 'BN-001234', bedNumber: 'P301-B02',
    drugName: 'NaCl 0.9%', drugGenericName: 'Sodium Chloride', dosage: '1000ml', route: 'IV', frequency: 'Continuous',
    scheduledTime: '2026-03-18T06:00:00Z', actualTime: '2026-03-18T06:00:00Z', status: 'given',
    administeredById: 'nurse-01', administeredByName: 'ĐD. Phạm Thị Lan',
    prescriptionId: 'rx-003', isHighAlert: false, isContinuousInfusion: true, infusionRate: '40ml/h', infusionStartTime: '2026-03-18T06:00:00Z',
  },
  // BN Em (ICU) — Enoxaparin
  {
    id: 'mar-07', patientId: 'pat-005', patientName: 'Hoàng Văn Em', patientMrn: 'BN-001238', bedNumber: 'P303-B01',
    drugName: 'Enoxaparin', drugGenericName: 'Enoxaparin', dosage: '40mg', route: 'SC', frequency: 'Q24H',
    scheduledTime: '2026-03-18T18:00:00Z', status: 'scheduled',
    prescriptionId: 'rx-004', isHighAlert: true,
  },
  // BN Em — Dobutamine
  {
    id: 'mar-08', patientId: 'pat-005', patientName: 'Hoàng Văn Em', patientMrn: 'BN-001238', bedNumber: 'P303-B01',
    drugName: 'Dobutamine', drugGenericName: 'Dobutamine', dosage: '250mg/250ml', route: 'IV', frequency: 'Continuous',
    scheduledTime: '2026-03-18T00:00:00Z', actualTime: '2026-03-18T00:00:00Z', status: 'given',
    administeredById: 'nurse-03', administeredByName: 'ĐD. Trần Minh Tuấn',
    prescriptionId: 'rx-005', isHighAlert: true, isContinuousInfusion: true, infusionRate: '5mcg/kg/min', infusionStartTime: '2026-03-17T22:00:00Z',
  },
  // BN Bich — Omeprazole
  {
    id: 'mar-09', patientId: 'pat-002', patientName: 'Trần Thị Bích', patientMrn: 'BN-001235', bedNumber: 'P301-B03',
    drugName: 'Omeprazole', drugGenericName: 'Omeprazole', dosage: '40mg', route: 'IV', frequency: 'BID',
    scheduledTime: '2026-03-18T08:00:00Z', actualTime: '2026-03-18T08:10:00Z', status: 'given',
    administeredById: 'nurse-01', administeredByName: 'ĐD. Phạm Thị Lan',
    prescriptionId: 'rx-006', isHighAlert: false,
  },
  {
    id: 'mar-10', patientId: 'pat-002', patientName: 'Trần Thị Bích', patientMrn: 'BN-001235', bedNumber: 'P301-B03',
    drugName: 'Omeprazole', drugGenericName: 'Omeprazole', dosage: '40mg', route: 'IV', frequency: 'BID',
    scheduledTime: '2026-03-18T20:00:00Z', status: 'scheduled',
    prescriptionId: 'rx-006', isHighAlert: false,
  },
  // BN Dung — Metformin — refused
  {
    id: 'mar-11', patientId: 'pat-004', patientName: 'Phạm Văn Dũng', patientMrn: 'BN-001237', bedNumber: 'P302-B02',
    drugName: 'Metformin', drugGenericName: 'Metformin', dosage: '500mg', route: 'PO', frequency: 'BID',
    scheduledTime: '2026-03-18T08:00:00Z', status: 'refused',
    refuseReason: 'Bệnh nhân buồn nôn, từ chối uống', prescriptionId: 'rx-007', isHighAlert: false,
  },
  // BN Hai — missed
  {
    id: 'mar-12', patientId: 'pat-008', patientName: 'Bùi Văn Hải', patientMrn: 'BN-001241', bedNumber: 'P304-B02',
    drugName: 'Meropenem', drugGenericName: 'Meropenem', dosage: '1g', route: 'IV', frequency: 'Q8H',
    scheduledTime: '2026-03-18T08:00:00Z', status: 'missed',
    notes: 'Đường truyền bị tắc, đang đặt lại IV', prescriptionId: 'rx-008', isHighAlert: true,
  },
  {
    id: 'mar-13', patientId: 'pat-008', patientName: 'Bùi Văn Hải', patientMrn: 'BN-001241', bedNumber: 'P304-B02',
    drugName: 'Meropenem', drugGenericName: 'Meropenem', dosage: '1g', route: 'IV', frequency: 'Q8H',
    scheduledTime: '2026-03-18T16:00:00Z', status: 'scheduled',
    prescriptionId: 'rx-008', isHighAlert: true,
  },
];

// ----------------------------------------------------------
// Shift Handoffs (3 records)
// ----------------------------------------------------------

const sbarReportsMorning: SBARReport[] = [
  {
    id: 'sbar-01', patientId: 'pat-001', patientName: 'Nguyễn Văn An', patientMrn: 'BN-001234', bedNumber: 'P301-B02',
    situation: 'Bệnh nhân viêm phổi ngày 3, đang điều trị kháng sinh. Sốt nhẹ sáng nay 37.8°C.',
    background: 'Nam, 65 tuổi, tiền sử tăng huyết áp, dị ứng Penicillin. Nhập viện 15/03 vì ho, sốt, khó thở.',
    assessment: 'Tình trạng ổn định, NEWS 4. SpO2 94% khí trời. Đáp ứng kháng sinh tốt, giảm ho.',
    recommendation: 'Tiếp tục kháng sinh. Theo dõi sinh hiệu Q4H. Đo lại SpO2 sau bữa trưa. Báo BS nếu sốt > 38.5°C.',
  },
  {
    id: 'sbar-02', patientId: 'pat-005', patientName: 'Hoàng Văn Em', patientMrn: 'BN-001238', bedNumber: 'P303-B01',
    situation: 'Bệnh nhân NMCT cấp ngày 2 tại ICU. NEWS 8 — nguy cơ cao. Huyết áp tâm thu dao động 85-95mmHg.',
    background: 'Nam, 70 tuổi, dị ứng Morphine. Đang truyền Dobutamine 5mcg/kg/min. Enoxaparin SC tối.',
    assessment: 'Huyết động không ổn định. SpO2 91% mặc dù đang thở oxy 5L/min. Tiểu ít (30ml/2h).',
    recommendation: 'Theo dõi sinh hiệu mỗi giờ. Báo BS ngay nếu HA < 85. Cần tăng liều vận mạch nếu không cải thiện. Kiểm tra Troponin T lúc 14:00.',
  },
  {
    id: 'sbar-03', patientId: 'pat-008', patientName: 'Bùi Văn Hải', patientMrn: 'BN-001241', bedNumber: 'P304-B02',
    situation: 'Bệnh nhân viêm phổi hít ngày 4, NEWS 7 — nguy cơ cao. Sốt 38.2°C, khó thở tăng.',
    background: 'Nam, 80 tuổi, dị ứng Cephalosporin. Đang truyền Meropenem 1g Q8H. Thở oxy mask 6L/min.',
    assessment: 'Diễn biến nặng hơn: SpO2 giảm từ 93% xuống 90%, tăng nhịp thở 26l/ph. Đường truyền bị tắc sáng nay, đã liều Meropenem 8h bị missed.',
    recommendation: 'Ưu tiên đặt lại đường truyền IV. Cho Meropenem ngay khi có đường truyền. Theo dõi SpO2 liên tục. Báo BS nếu SpO2 < 88% — cần xem xét CPAP/NKQ.',
  },
];

export const mockShiftHandoffs: ShiftHandoff[] = [
  {
    id: 'handoff-01', wardId: 'ward-01', wardName: 'Khoa Nội A', shiftType: 'morning', shiftDate: '2026-03-18',
    outgoingNurseId: 'nurse-night-01', outgoingNurseName: 'ĐD. Vũ Thị Yến',
    incomingNurseId: 'nurse-01', incomingNurseName: 'ĐD. Phạm Thị Lan',
    handoffTime: '2026-03-18T07:00:00Z', patientReports: sbarReportsMorning,
    generalNotes: 'Ca đêm: 1 BN mới nhập (P305-B01 Ngô Văn Khoa — THA khẩn cấp). Phòng 306-B02 đang dọn. Tủ thuốc còn đủ.',
    status: 'acknowledged', createdAt: '2026-03-18T06:45:00Z',
  },
  {
    id: 'handoff-02', wardId: 'ward-01', wardName: 'Khoa Nội A', shiftType: 'afternoon', shiftDate: '2026-03-17',
    outgoingNurseId: 'nurse-01', outgoingNurseName: 'ĐD. Phạm Thị Lan',
    incomingNurseId: 'nurse-night-01', incomingNurseName: 'ĐD. Vũ Thị Yến',
    handoffTime: '2026-03-17T15:00:00Z', patientReports: [],
    generalNotes: 'Ca chiều ổn. BN Hoàng Văn Em (ICU) cần theo dõi sát — HA dao động. Đã báo BS trực.',
    status: 'completed', createdAt: '2026-03-17T14:45:00Z',
  },
  {
    id: 'handoff-03', wardId: 'ward-02', wardName: 'Khoa Ngoại B', shiftType: 'morning', shiftDate: '2026-03-18',
    outgoingNurseId: 'nurse-night-02', outgoingNurseName: 'ĐD. Hồ Thị Xuân',
    incomingNurseId: 'nurse-04', incomingNurseName: 'ĐD. Nguyễn Thị Oanh',
    handoffTime: '2026-03-18T07:00:00Z', patientReports: [],
    generalNotes: 'Ca đêm yên. BN Trần Văn Tú (P405-B01 — chấn thương sọ não) cần theo dõi ý thức mỗi 2h. BN Phan Thị Ngọc cần đánh giá đau sau mổ.',
    status: 'acknowledged', createdAt: '2026-03-18T06:50:00Z',
  },
];

// ----------------------------------------------------------
// Fall Risk Assessments
// ----------------------------------------------------------

export const mockFallRiskAssessments: FallRiskAssessment[] = [
  {
    id: 'fra-01', patientId: 'pat-001', patientName: 'Nguyễn Văn An', patientMrn: 'BN-001234', bedNumber: 'P301-B02',
    historyOfFalling: 25, secondaryDiagnosis: 15, ambulatoryAid: 0, ivTherapy: 20, gait: 10, mentalStatus: 0,
    totalScore: 70, riskLevel: 'high',
    interventions: ['Giáo dục BN về phòng té ngã', 'Giữ lan can giường luôn nâng lên', 'Trải ga chống trượt', 'Bật đèn ngủ đêm', 'Hỗ trợ BN khi đi lại'],
    assessedById: 'nurse-01', assessedByName: 'ĐD. Phạm Thị Lan', assessedAt: '2026-03-17T14:00:00Z',
    previousAssessment: { date: '2026-03-15T14:00:00Z', score: 45, level: 'moderate' },
  },
  {
    id: 'fra-02', patientId: 'pat-003', patientName: 'Lê Thị Cúc', patientMrn: 'BN-001236', bedNumber: 'P302-B01',
    historyOfFalling: 0, secondaryDiagnosis: 15, ambulatoryAid: 30, ivTherapy: 20, gait: 10, mentalStatus: 0,
    totalScore: 75, riskLevel: 'high',
    interventions: ['Giáo dục BN về phòng té ngã', 'Giữ lan can giường luôn nâng lên', 'Trải ga chống trượt', 'Bật đèn ngủ đêm', 'Hỗ trợ BN khi đi lại', 'Hạ giường thấp nhất', 'Tăng tần suất đi buồng'],
    assessedById: 'nurse-02', assessedByName: 'ĐD. Lê Thị Hoa', assessedAt: '2026-03-17T10:00:00Z',
  },
  {
    id: 'fra-03', patientId: 'pat-013', patientName: 'Đỗ Văn Phong', patientMrn: 'BN-002003', bedNumber: 'P402-B01',
    historyOfFalling: 0, secondaryDiagnosis: 0, ambulatoryAid: 0, ivTherapy: 0, gait: 0, mentalStatus: 0,
    totalScore: 0, riskLevel: 'low',
    interventions: [],
    assessedById: 'nurse-04', assessedByName: 'ĐD. Nguyễn Thị Oanh', assessedAt: '2026-03-17T09:00:00Z',
  },
];

// ----------------------------------------------------------
// Pain Assessments
// ----------------------------------------------------------

export const mockPainAssessments: PainAssessment[] = [
  {
    id: 'pain-01', patientId: 'pat-012', patientName: 'Phan Thị Ngọc', patientMrn: 'BN-002002', bedNumber: 'P401-B02',
    painScale: 'NRS', painScore: 7, location: 'Đùi phải — vị trí phẫu thuật',
    character: 'sharp', aggravatingFactors: 'Cử động, thay đổi tư thế',
    relievingFactors: 'Nằm yên, thuốc giảm đau', interventions: 'Đã cho Ketorolac 30mg IV lúc 08:00',
    reassessmentScore: 4, assessedById: 'nurse-04', assessedByName: 'ĐD. Nguyễn Thị Oanh',
    assessedAt: '2026-03-18T09:00:00Z',
  },
  {
    id: 'pain-02', patientId: 'pat-005', patientName: 'Hoàng Văn Em', patientMrn: 'BN-001238', bedNumber: 'P303-B01',
    painScale: 'NRS', painScore: 5, location: 'Ngực trái',
    character: 'dull', aggravatingFactors: 'Hít sâu',
    relievingFactors: 'Nitroglycerin SL', interventions: 'Đã cho NTG 0.5mg SL, theo dõi ECG',
    assessedById: 'nurse-03', assessedByName: 'ĐD. Trần Minh Tuấn',
    assessedAt: '2026-03-18T08:30:00Z',
  },
];

// ----------------------------------------------------------
// Intake/Output Records
// ----------------------------------------------------------

export const mockIntakeOutputRecords: IntakeOutput[] = [
  // BN An
  { id: 'io-01', patientId: 'pat-001', patientName: 'Nguyễn Văn An', patientMrn: 'BN-001234', bedNumber: 'P301-B02', ioType: 'intake_oral', amount: 200, description: 'Nước lọc', recordedTime: '2026-03-18T07:30:00Z', recordedById: 'nurse-01', recordedByName: 'ĐD. Phạm Thị Lan', shiftType: 'morning' },
  { id: 'io-02', patientId: 'pat-001', patientName: 'Nguyễn Văn An', patientMrn: 'BN-001234', bedNumber: 'P301-B02', ioType: 'intake_iv', amount: 500, description: 'NaCl 0.9% truyền TM', recordedTime: '2026-03-18T06:00:00Z', recordedById: 'nurse-01', recordedByName: 'ĐD. Phạm Thị Lan', shiftType: 'morning' },
  { id: 'io-03', patientId: 'pat-001', patientName: 'Nguyễn Văn An', patientMrn: 'BN-001234', bedNumber: 'P301-B02', ioType: 'output_urine', amount: 350, description: 'Nước tiểu — màu vàng nhạt', recordedTime: '2026-03-18T08:00:00Z', recordedById: 'nurse-01', recordedByName: 'ĐD. Phạm Thị Lan', shiftType: 'morning' },
  // BN Em (ICU)
  { id: 'io-04', patientId: 'pat-005', patientName: 'Hoàng Văn Em', patientMrn: 'BN-001238', bedNumber: 'P303-B01', ioType: 'intake_iv', amount: 1000, description: 'Dobutamine + NaCl', recordedTime: '2026-03-18T00:00:00Z', recordedById: 'nurse-03', recordedByName: 'ĐD. Trần Minh Tuấn', shiftType: 'night' },
  { id: 'io-05', patientId: 'pat-005', patientName: 'Hoàng Văn Em', patientMrn: 'BN-001238', bedNumber: 'P303-B01', ioType: 'output_urine', amount: 30, description: 'Nước tiểu qua sonde — lượng ít', recordedTime: '2026-03-18T10:00:00Z', recordedById: 'nurse-03', recordedByName: 'ĐD. Trần Minh Tuấn', shiftType: 'morning', notes: 'Tiểu ít, báo BS' },
];

export const mockIOBalances: IOBalance[] = [
  {
    patientId: 'pat-001', date: '2026-03-18',
    totalIntake: 700, totalOutput: 350, balance: 350,
    details: { intakeOral: 200, intakeIV: 500, intakeOther: 0, outputUrine: 350, outputDrain: 0, outputEmesis: 0, outputStool: 0, outputOther: 0 },
  },
  {
    patientId: 'pat-005', date: '2026-03-18',
    totalIntake: 1000, totalOutput: 30, balance: 970,
    details: { intakeOral: 0, intakeIV: 1000, intakeOther: 0, outputUrine: 30, outputDrain: 0, outputEmesis: 0, outputStool: 0, outputOther: 0 },
  },
];

// ----------------------------------------------------------
// Vital Signs Records (Nursing)
// ----------------------------------------------------------

export const mockVitalSignsRecords: VitalSignsRecord[] = [
  {
    id: 'vs-01', patientId: 'pat-001', patientName: 'Nguyễn Văn An', patientMrn: 'BN-001234', bedNumber: 'P301-B02',
    heartRate: 92, systolic: 130, diastolic: 85, temperature: 37.8, spo2: 94, respiratoryRate: 20,
    consciousnessLevel: 'Alert', oxygenTherapy: false,
    newsScore: 4, newsLevel: 'low', isAbnormal: true, abnormalParams: ['temperature', 'spo2'],
    newsBreakdown: { respiratoryRate: 0, spo2: 1, systolic: 0, heartRate: 0, consciousness: 0, temperature: 1, oxygenSupplement: 0 },
    measuredAt: '2026-03-18T10:00:00Z', measuredById: 'nurse-01', measuredByName: 'ĐD. Phạm Thị Lan',
  },
  {
    id: 'vs-02', patientId: 'pat-005', patientName: 'Hoàng Văn Em', patientMrn: 'BN-001238', bedNumber: 'P303-B01',
    heartRate: 110, systolic: 90, diastolic: 60, temperature: 37.5, spo2: 91, respiratoryRate: 24,
    consciousnessLevel: 'Alert', oxygenTherapy: true, oxygenFlowRate: 5,
    newsScore: 8, newsLevel: 'high', isAbnormal: true, abnormalParams: ['heartRate', 'systolic', 'spo2', 'respiratoryRate'],
    newsBreakdown: { respiratoryRate: 2, spo2: 2, systolic: 2, heartRate: 1, consciousness: 0, temperature: 0, oxygenSupplement: 2 },
    measuredAt: '2026-03-18T10:15:00Z', measuredById: 'nurse-03', measuredByName: 'ĐD. Trần Minh Tuấn',
    notes: 'Huyết động không ổn định. Đã báo BS trực.',
  },
  {
    id: 'vs-03', patientId: 'pat-008', patientName: 'Bùi Văn Hải', patientMrn: 'BN-001241', bedNumber: 'P304-B02',
    heartRate: 100, systolic: 95, diastolic: 58, temperature: 38.2, spo2: 90, respiratoryRate: 26,
    consciousnessLevel: 'Voice', oxygenTherapy: true, oxygenFlowRate: 6,
    newsScore: 7, newsLevel: 'high', isAbnormal: true, abnormalParams: ['heartRate', 'systolic', 'diastolic', 'temperature', 'spo2', 'respiratoryRate'],
    newsBreakdown: { respiratoryRate: 2, spo2: 2, systolic: 1, heartRate: 1, consciousness: 0, temperature: 1, oxygenSupplement: 2 },
    measuredAt: '2026-03-18T10:00:00Z', measuredById: 'nurse-01', measuredByName: 'ĐD. Phạm Thị Lan',
    notes: 'Diễn biến nặng hơn so với tối qua.',
  },
];
