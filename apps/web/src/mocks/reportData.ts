import type {
  KPICard,
  RevenueByMonth,
  DepartmentVisit,
  DiagnosisICD,
  TopDrug,
  DoctorPerformance,
  HourlyVisit,
  QualityMetric,
  ScheduledReport,
  AvailableReport,
  AgeGenderDistribution,
  RevenueByDepartment,
  RevenueByPaymentMethod,
  PatientDebt,
  BHXHClaimStat,
  LabTestStat,
  WaitTimeByDepartment,
  BedOccupancy,
  ChartDataPoint,
} from '@/types/reports';

// ============================================================
// Executive Dashboard KPIs
// ============================================================

export const executiveKPIs: KPICard[] = [
  {
    id: 'visits-today',
    title: 'kpi.visitsToday',
    value: 324,
    previousValue: 289,
    trend: 'up',
    changePercent: 12.1,
    sparklineData: [210, 245, 280, 310, 298, 315, 324],
    color: '#1677ff',
  },
  {
    id: 'revenue-today',
    title: 'kpi.revenueToday',
    value: 125500000,
    previousValue: 116200000,
    prefix: '',
    suffix: 'VND',
    trend: 'up',
    changePercent: 8.0,
    sparklineData: [95, 102, 110, 98, 115, 120, 125.5],
    color: '#52c41a',
  },
  {
    id: 'new-patients',
    title: 'kpi.newPatients',
    value: 48,
    previousValue: 42,
    trend: 'up',
    changePercent: 14.3,
    sparklineData: [30, 35, 38, 42, 40, 45, 48],
    color: '#722ed1',
  },
  {
    id: 'bed-occupancy',
    title: 'kpi.bedOccupancy',
    value: 85,
    previousValue: 82,
    suffix: '%',
    trend: 'up',
    changePercent: 3.7,
    target: 90,
    sparklineData: [78, 80, 82, 84, 83, 85, 85],
    color: '#fa8c16',
  },
  {
    id: 'insurance-rate',
    title: 'kpi.insuranceRate',
    value: 62,
    previousValue: 60,
    suffix: '%',
    trend: 'up',
    changePercent: 3.3,
    sparklineData: [58, 59, 60, 61, 60, 62, 62],
    color: '#13c2c2',
  },
];

// ============================================================
// Revenue by last 7 days
// ============================================================

export const revenueLast7Days: ChartDataPoint[] = [
  { label: '12/03', value: 98500000 },
  { label: '13/03', value: 112300000 },
  { label: '14/03', value: 105800000 },
  { label: '15/03', value: 118700000 },
  { label: '16/03', value: 95200000 },
  { label: '17/03', value: 125500000 },
  { label: '18/03', value: 108900000 },
];

// ============================================================
// Department visits
// ============================================================

export const departmentVisits: DepartmentVisit[] = [
  { department: 'Nội tổng hợp', visits: 85, color: '#1677ff' },
  { department: 'Ngoại khoa', visits: 72, color: '#52c41a' },
  { department: 'Nhi khoa', visits: 55, color: '#fa8c16' },
  { department: 'Sản phụ khoa', visits: 42, color: '#722ed1' },
  { department: 'Cấp cứu', visits: 38, color: '#eb2f96' },
  { department: 'Tim mạch', visits: 32, color: '#13c2c2' },
  { department: 'Da liễu', visits: 28, color: '#faad14' },
  { department: 'Mắt', visits: 22, color: '#2f54eb' },
];

// ============================================================
// Insurance ratio (BHYT vs Service)
// ============================================================

export const insuranceRatio: ChartDataPoint[] = [
  { label: 'BHYT', value: 62, color: '#1677ff' },
  { label: 'Dịch vụ', value: 32, color: '#52c41a' },
  { label: 'Bảo hiểm tư nhân', value: 6, color: '#fa8c16' },
];

// ============================================================
// Visits trend 30 days
// ============================================================

export const visitsTrend30Days: ChartDataPoint[] = Array.from(
  { length: 30 },
  (_, i) => {
    const day = i + 1;
    const base = 280 + Math.floor(Math.random() * 80);
    const weekend = (day % 7 === 0 || day % 7 === 6) ? -80 : 0;
    return {
      label: `${day.toString().padStart(2, '0')}/03`,
      value: Math.max(150, base + weekend),
    };
  }
);

// ============================================================
// Revenue by month (12 months)
// ============================================================

export const revenueByMonth: RevenueByMonth[] = [
  { month: '04/2025', revenue: 2150000000, bhyt: 1330000000, service: 620000000, pharmacy: 200000000 },
  { month: '05/2025', revenue: 2280000000, bhyt: 1410000000, service: 650000000, pharmacy: 220000000 },
  { month: '06/2025', revenue: 2100000000, bhyt: 1300000000, service: 600000000, pharmacy: 200000000 },
  { month: '07/2025', revenue: 2350000000, bhyt: 1460000000, service: 680000000, pharmacy: 210000000 },
  { month: '08/2025', revenue: 2420000000, bhyt: 1500000000, service: 700000000, pharmacy: 220000000 },
  { month: '09/2025', revenue: 2180000000, bhyt: 1350000000, service: 630000000, pharmacy: 200000000 },
  { month: '10/2025', revenue: 2500000000, bhyt: 1550000000, service: 720000000, pharmacy: 230000000 },
  { month: '11/2025', revenue: 2580000000, bhyt: 1600000000, service: 740000000, pharmacy: 240000000 },
  { month: '12/2025', revenue: 2650000000, bhyt: 1640000000, service: 760000000, pharmacy: 250000000 },
  { month: '01/2026', revenue: 2450000000, bhyt: 1520000000, service: 700000000, pharmacy: 230000000 },
  { month: '02/2026', revenue: 2380000000, bhyt: 1475000000, service: 680000000, pharmacy: 225000000 },
  { month: '03/2026', revenue: 2850000000, bhyt: 1767000000, service: 820000000, pharmacy: 263000000 },
];

// ============================================================
// Revenue by Department
// ============================================================

export const revenueByDepartment: RevenueByDepartment[] = [
  { department: 'Nội tổng hợp', revenue: 680000000, percentage: 23.9 },
  { department: 'Ngoại khoa', revenue: 520000000, percentage: 18.2 },
  { department: 'Chẩn đoán hình ảnh', revenue: 420000000, percentage: 14.7 },
  { department: 'Xét nghiệm', revenue: 380000000, percentage: 13.3 },
  { department: 'Nhi khoa', revenue: 310000000, percentage: 10.9 },
  { department: 'Sản phụ khoa', revenue: 250000000, percentage: 8.8 },
  { department: 'Tim mạch', revenue: 180000000, percentage: 6.3 },
  { department: 'Khác', revenue: 110000000, percentage: 3.9 },
];

// ============================================================
// Revenue by Payment Method
// ============================================================

export const revenueByPaymentMethod: RevenueByPaymentMethod[] = [
  { method: 'Tiền mặt', amount: 1140000000, percentage: 40 },
  { method: 'Chuyển khoản', amount: 855000000, percentage: 30 },
  { method: 'BHYT', amount: 570000000, percentage: 20 },
  { method: 'Thẻ tín dụng', amount: 228000000, percentage: 8 },
  { method: 'Ví điện tử', amount: 57000000, percentage: 2 },
];

// ============================================================
// Patient debt aging
// ============================================================

export const patientDebt: PatientDebt[] = [
  { ageGroup: '0-30 ngày', amount: 850000000, count: 245, percentage: 65 },
  { ageGroup: '31-60 ngày', amount: 250000000, count: 82, percentage: 19 },
  { ageGroup: '61-90 ngày', amount: 130000000, count: 35, percentage: 10 },
  { ageGroup: '> 90 ngày', amount: 70000000, count: 18, percentage: 6 },
];

// ============================================================
// BHXH Claims Statistics
// ============================================================

export const bhxhClaimStats: BHXHClaimStat[] = [
  { status: 'Đã duyệt', count: 3240, amount: 1520000000, percentage: 82 },
  { status: 'Chờ duyệt', count: 520, amount: 245000000, percentage: 13.2 },
  { status: 'Từ chối', count: 150, amount: 68000000, percentage: 3.8 },
  { status: 'Cần bổ sung', count: 40, amount: 18000000, percentage: 1.0 },
];

// ============================================================
// Top 10 ICD-10 Diagnoses
// ============================================================

export const topDiagnoses: DiagnosisICD[] = [
  { rank: 1, code: 'J06.9', nameVi: 'Nhiễm trùng hô hấp trên, không đặc hiệu', nameEn: 'Acute upper respiratory infection, unspecified', count: 2340, percentage: 15.2 },
  { rank: 2, code: 'I10', nameVi: 'Tăng huyết áp vô căn', nameEn: 'Essential hypertension', count: 1850, percentage: 12.0 },
  { rank: 3, code: 'E11', nameVi: 'Đái tháo đường type 2', nameEn: 'Type 2 diabetes mellitus', count: 1520, percentage: 9.9 },
  { rank: 4, code: 'K29', nameVi: 'Viêm dạ dày - tá tràng', nameEn: 'Gastritis and duodenitis', count: 1200, percentage: 7.8 },
  { rank: 5, code: 'M54', nameVi: 'Đau lưng', nameEn: 'Dorsalgia', count: 1050, percentage: 6.8 },
  { rank: 6, code: 'J18.9', nameVi: 'Viêm phổi, không đặc hiệu', nameEn: 'Pneumonia, unspecified', count: 920, percentage: 6.0 },
  { rank: 7, code: 'N39.0', nameVi: 'Nhiễm trùng đường tiết niệu', nameEn: 'Urinary tract infection', count: 780, percentage: 5.1 },
  { rank: 8, code: 'K21', nameVi: 'Trào ngược dạ dày - thực quản', nameEn: 'Gastro-esophageal reflux disease', count: 650, percentage: 4.2 },
  { rank: 9, code: 'J45', nameVi: 'Hen phế quản', nameEn: 'Asthma', count: 580, percentage: 3.8 },
  { rank: 10, code: 'E78', nameVi: 'Rối loạn chuyển hóa lipoprotein', nameEn: 'Disorders of lipoprotein metabolism', count: 520, percentage: 3.4 },
];

// ============================================================
// Top 10 Drugs
// ============================================================

export const topDrugs: TopDrug[] = [
  { rank: 1, name: 'Amoxicillin 500mg', genericName: 'Amoxicillin', quantity: 45200, totalCost: 135600000, prescriptionCount: 3850 },
  { rank: 2, name: 'Amlodipine 5mg', genericName: 'Amlodipine', quantity: 38500, totalCost: 115500000, prescriptionCount: 3200 },
  { rank: 3, name: 'Metformin 850mg', genericName: 'Metformin', quantity: 35800, totalCost: 89500000, prescriptionCount: 2980 },
  { rank: 4, name: 'Omeprazole 20mg', genericName: 'Omeprazole', quantity: 32100, totalCost: 96300000, prescriptionCount: 2750 },
  { rank: 5, name: 'Paracetamol 500mg', genericName: 'Paracetamol', quantity: 58900, totalCost: 58900000, prescriptionCount: 4200 },
  { rank: 6, name: 'Atorvastatin 20mg', genericName: 'Atorvastatin', quantity: 28400, totalCost: 142000000, prescriptionCount: 2100 },
  { rank: 7, name: 'Losartan 50mg', genericName: 'Losartan', quantity: 25600, totalCost: 102400000, prescriptionCount: 1980 },
  { rank: 8, name: 'Cefuroxime 500mg', genericName: 'Cefuroxime', quantity: 22300, totalCost: 178400000, prescriptionCount: 1850 },
  { rank: 9, name: 'Salbutamol 2mg', genericName: 'Salbutamol', quantity: 18700, totalCost: 56100000, prescriptionCount: 1620 },
  { rank: 10, name: 'Diclofenac 50mg', genericName: 'Diclofenac', quantity: 16500, totalCost: 49500000, prescriptionCount: 1450 },
];

// ============================================================
// Lab Test Statistics
// ============================================================

export const labTestStats: LabTestStat[] = [
  { category: 'Huyết học', count: 4520, abnormalRate: 18.5, avgTAT: 35 },
  { category: 'Sinh hoá', count: 3850, abnormalRate: 22.3, avgTAT: 45 },
  { category: 'Vi sinh', count: 1200, abnormalRate: 35.2, avgTAT: 120 },
  { category: 'Miễn dịch', count: 980, abnormalRate: 15.8, avgTAT: 60 },
  { category: 'Nước tiểu', count: 2100, abnormalRate: 28.5, avgTAT: 25 },
  { category: 'Đông máu', count: 1650, abnormalRate: 12.3, avgTAT: 40 },
];

// ============================================================
// Age-Gender Distribution
// ============================================================

export const ageGenderDistribution: AgeGenderDistribution[] = [
  { ageGroup: '0-5', male: 320, female: 285 },
  { ageGroup: '6-17', male: 450, female: 420 },
  { ageGroup: '18-39', male: 1200, female: 1450 },
  { ageGroup: '40-59', male: 1580, female: 1820 },
  { ageGroup: '60+', male: 980, female: 1150 },
];

// ============================================================
// Quality Metrics
// ============================================================

export const qualityMetrics: QualityMetric[] = [
  { name: 'quality.avgWaitTime', value: 25, target: 30, unit: 'min', trend: 'down', changePercent: -10 },
  { name: 'quality.readmissionRate', value: 8.5, target: 10, unit: '%', trend: 'up', changePercent: 2 },
  { name: 'quality.infectionRate', value: 1.2, target: 2, unit: '%', trend: 'down', changePercent: -15 },
  { name: 'quality.medicalRecordCompletion', value: 92, target: 95, unit: '%', trend: 'up', changePercent: 3 },
  { name: 'quality.patientSatisfaction', value: 4.2, target: 4.5, unit: '/5', trend: 'up', changePercent: 5 },
  { name: 'quality.avgConsultTime', value: 18, target: 20, unit: 'min', trend: 'stable', changePercent: 0 },
];

// ============================================================
// Wait Time by Department
// ============================================================

export const waitTimeByDepartment: WaitTimeByDepartment[] = [
  { department: 'Nhi khoa', avgWaitMinutes: 42, target: 30 },
  { department: 'Nội tổng hợp', avgWaitMinutes: 28, target: 30 },
  { department: 'Ngoại khoa', avgWaitMinutes: 35, target: 30 },
  { department: 'Sản phụ khoa', avgWaitMinutes: 22, target: 30 },
  { department: 'Cấp cứu', avgWaitMinutes: 8, target: 10 },
  { department: 'Tim mạch', avgWaitMinutes: 30, target: 30 },
  { department: 'Da liễu', avgWaitMinutes: 25, target: 30 },
  { department: 'Mắt', avgWaitMinutes: 20, target: 30 },
];

// ============================================================
// Bed Occupancy
// ============================================================

export const bedOccupancy: BedOccupancy[] = [
  { department: 'Nội tổng hợp', total: 60, occupied: 52, rate: 86.7 },
  { department: 'Ngoại khoa', total: 40, occupied: 35, rate: 87.5 },
  { department: 'Nhi khoa', total: 30, occupied: 22, rate: 73.3 },
  { department: 'Sản phụ khoa', total: 25, occupied: 20, rate: 80.0 },
  { department: 'Cấp cứu', total: 15, occupied: 12, rate: 80.0 },
  { department: 'Tim mạch', total: 20, occupied: 19, rate: 95.0 },
  { department: 'ICU', total: 10, occupied: 8, rate: 80.0 },
];

// ============================================================
// Hourly visits heatmap (day of week x hour)
// ============================================================

export const hourlyVisits: HourlyVisit[] = (() => {
  const data: HourlyVisit[] = [];
  for (let day = 0; day < 7; day++) {
    for (let hour = 7; hour <= 20; hour++) {
      let base = 15;
      // Peak hours
      if (hour >= 8 && hour <= 11) base = 35;
      if (hour >= 14 && hour <= 16) base = 28;
      // Weekend lower
      if (day >= 5) base = Math.floor(base * 0.4);
      const count = base + Math.floor(Math.random() * 10);
      data.push({ hour, dayOfWeek: day, count });
    }
  }
  return data;
})();

// ============================================================
// Doctor Performance
// ============================================================

export const doctorPerformance: DoctorPerformance[] = [
  { id: 'doc-1', name: 'BS. Nguyễn Văn An', department: 'Nội tổng hợp', visits: 185, revenue: 83200000, avgConsultTime: 18, retentionRate: 72 },
  { id: 'doc-2', name: 'BS. Trần Thị Bình', department: 'Nội tổng hợp', visits: 162, revenue: 72900000, avgConsultTime: 22, retentionRate: 68 },
  { id: 'doc-3', name: 'BS. Lê Hoàng Cường', department: 'Ngoại khoa', visits: 148, revenue: 118400000, avgConsultTime: 15, retentionRate: 75 },
  { id: 'doc-4', name: 'BS. Phạm Minh Đức', department: 'Nhi khoa', visits: 130, revenue: 58500000, avgConsultTime: 25, retentionRate: 60 },
  { id: 'doc-5', name: 'BS. Hoàng Thị Lan', department: 'Sản phụ khoa', visits: 115, revenue: 69000000, avgConsultTime: 20, retentionRate: 65 },
  { id: 'doc-6', name: 'BS. Vũ Đình Mạnh', department: 'Tim mạch', visits: 98, revenue: 88200000, avgConsultTime: 30, retentionRate: 78 },
  { id: 'doc-7', name: 'BS. Đỗ Thanh Nam', department: 'Ngoại khoa', visits: 142, revenue: 99400000, avgConsultTime: 16, retentionRate: 70 },
  { id: 'doc-8', name: 'BS. Ngô Thị Oanh', department: 'Da liễu', visits: 168, revenue: 50400000, avgConsultTime: 12, retentionRate: 55 },
];

// ============================================================
// Scheduled Reports
// ============================================================

export const scheduledReports: ScheduledReport[] = [
  {
    id: 'sr-1',
    name: 'Báo cáo doanh thu hàng ngày',
    type: 'financial',
    frequency: 'daily',
    format: 'excel',
    recipients: ['giamdoc@bv.vn', 'taichinh@bv.vn'],
    nextRunAt: '2026-03-19T06:00:00',
    lastRunAt: '2026-03-18T06:00:00',
    isActive: true,
  },
  {
    id: 'sr-2',
    name: 'Báo cáo KPI lâm sàng hàng tuần',
    type: 'clinical',
    frequency: 'weekly',
    format: 'pdf',
    recipients: ['truongkhoa@bv.vn'],
    nextRunAt: '2026-03-24T07:00:00',
    lastRunAt: '2026-03-17T07:00:00',
    isActive: true,
  },
  {
    id: 'sr-3',
    name: 'Báo cáo thống kê bệnh tật theo BYT',
    type: 'regulatory',
    frequency: 'monthly',
    format: 'pdf',
    recipients: ['qlcl@bv.vn', 'giamdoc@bv.vn'],
    nextRunAt: '2026-04-01T08:00:00',
    lastRunAt: '2026-03-01T08:00:00',
    isActive: true,
  },
  {
    id: 'sr-4',
    name: 'Báo cáo tồn kho dược phẩm',
    type: 'operational',
    frequency: 'weekly',
    format: 'excel',
    recipients: ['duoc@bv.vn'],
    nextRunAt: '2026-03-24T06:30:00',
    lastRunAt: '2026-03-17T06:30:00',
    isActive: true,
  },
  {
    id: 'sr-5',
    name: 'Báo cáo BHXH XML 4210',
    type: 'regulatory',
    frequency: 'monthly',
    format: 'excel',
    recipients: ['bhxh@bv.vn', 'taichinh@bv.vn'],
    nextRunAt: '2026-04-01T09:00:00',
    lastRunAt: '2026-03-01T09:00:00',
    isActive: false,
  },
];

// ============================================================
// Available Reports
// ============================================================

export const availableReports: AvailableReport[] = [
  { id: 'rpt-1', name: 'Báo cáo hoạt động khám chữa bệnh', type: 'clinical', description: 'Tổng hợp lượt khám, chẩn đoán, điều trị theo mẫu BYT', category: 'byt', formats: ['pdf', 'excel'] },
  { id: 'rpt-2', name: 'Báo cáo thống kê bệnh tật', type: 'clinical', description: 'Thống kê bệnh tật theo ICD-10, mẫu Sở Y tế', category: 'byt', formats: ['pdf', 'excel'] },
  { id: 'rpt-3', name: 'Báo cáo doanh thu tổng hợp', type: 'financial', description: 'Doanh thu theo nguồn, khoa, dịch vụ', category: 'internal', formats: ['pdf', 'excel', 'csv'] },
  { id: 'rpt-4', name: 'Báo cáo công nợ phải thu', type: 'financial', description: 'Chi tiết công nợ theo aging', category: 'internal', formats: ['excel', 'csv'] },
  { id: 'rpt-5', name: 'Báo cáo XML 4210 - BHXH', type: 'regulatory', description: 'Dữ liệu thanh toán BHXH theo QĐ 130', category: 'bhxh', formats: ['excel'] },
  { id: 'rpt-6', name: 'Báo cáo hiệu suất bác sĩ', type: 'operational', description: 'Thống kê lượt khám, doanh thu theo bác sĩ', category: 'internal', formats: ['pdf', 'excel'] },
  { id: 'rpt-7', name: 'Báo cáo sử dụng thuốc', type: 'clinical', description: 'Top thuốc, chi phí thuốc, kháng sinh', category: 'byt', formats: ['pdf', 'excel'] },
  { id: 'rpt-8', name: 'Báo cáo chỉ số chất lượng', type: 'quality', description: 'KPI chất lượng theo Thông tư 54/2017', category: 'byt', formats: ['pdf'] },
  { id: 'rpt-9', name: 'Báo cáo vận hành hàng ngày', type: 'operational', description: 'Tổng quan hoạt động trong ngày', category: 'internal', formats: ['pdf', 'excel'] },
  { id: 'rpt-10', name: 'Báo cáo xét nghiệm', type: 'clinical', description: 'Thống kê xét nghiệm theo loại, TAT', category: 'internal', formats: ['excel', 'csv'] },
];
