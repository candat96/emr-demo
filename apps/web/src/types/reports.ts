// Module 09: Reporting & Analytics Types

export type ReportType =
  | 'clinical'
  | 'financial'
  | 'operational'
  | 'regulatory'
  | 'quality';

export type ChartType = 'bar' | 'line' | 'pie' | 'area' | 'heatmap';

export type ExportFormat = 'pdf' | 'excel' | 'csv';

export type KPITrend = 'up' | 'down' | 'stable';

export type DateRangePreset =
  | 'today'
  | 'yesterday'
  | 'last7days'
  | 'last30days'
  | 'thisMonth'
  | 'lastMonth'
  | 'thisQuarter'
  | 'thisYear';

export interface DateRange {
  startDate: string;
  endDate: string;
  preset?: DateRangePreset;
}

export interface KPICard {
  id: string;
  title: string;
  value: number;
  previousValue: number;
  unit?: string;
  prefix?: string;
  suffix?: string;
  trend: KPITrend;
  changePercent: number;
  target?: number;
  sparklineData?: number[];
  color?: string;
}

export interface ChartDataPoint {
  label: string;
  value: number;
  color?: string;
}

export interface ChartSeries {
  name: string;
  data: ChartDataPoint[];
  color?: string;
}

export interface ChartData {
  title: string;
  type: ChartType;
  series: ChartSeries[];
  xAxisLabel?: string;
  yAxisLabel?: string;
}

export interface ReportFilter {
  dateRange: DateRange;
  department?: string;
  facility?: string;
  paymentType?: string;
  patientType?: string;
}

export interface ReportConfig {
  id: string;
  name: string;
  type: ReportType;
  description: string;
  filters: ReportFilter;
  createdAt: string;
  updatedAt: string;
}

export type ScheduledFrequency = 'daily' | 'weekly' | 'monthly' | 'quarterly';

export interface ScheduledReport {
  id: string;
  name: string;
  type: ReportType;
  frequency: ScheduledFrequency;
  format: ExportFormat;
  recipients: string[];
  nextRunAt: string;
  lastRunAt?: string;
  isActive: boolean;
}

export interface DashboardWidget {
  id: string;
  title: string;
  type: 'kpi' | 'chart' | 'table';
  colSpan: number;
  rowSpan: number;
  config: Record<string, unknown>;
}

export interface RevenueByMonth {
  month: string;
  revenue: number;
  bhyt: number;
  service: number;
  pharmacy: number;
}

export interface DepartmentVisit {
  department: string;
  visits: number;
  color?: string;
}

export interface DiagnosisICD {
  rank: number;
  code: string;
  nameVi: string;
  nameEn: string;
  count: number;
  percentage: number;
}

export interface TopDrug {
  rank: number;
  name: string;
  genericName: string;
  quantity: number;
  totalCost: number;
  prescriptionCount: number;
}

export interface DoctorPerformance {
  id: string;
  name: string;
  department: string;
  visits: number;
  revenue: number;
  avgConsultTime: number;
  retentionRate: number;
}

export interface HourlyVisit {
  hour: number;
  dayOfWeek: number;
  count: number;
}

export interface QualityMetric {
  name: string;
  value: number;
  target: number;
  unit: string;
  trend: KPITrend;
  changePercent: number;
}

export interface AvailableReport {
  id: string;
  name: string;
  type: ReportType;
  description: string;
  category: 'byt' | 'internal' | 'bhxh';
  formats: ExportFormat[];
}

export interface RevenueByDepartment {
  department: string;
  revenue: number;
  percentage: number;
}

export interface RevenueByPaymentMethod {
  method: string;
  amount: number;
  percentage: number;
}

export interface PatientDebt {
  ageGroup: string;
  amount: number;
  count: number;
  percentage: number;
}

export interface BHXHClaimStat {
  status: string;
  count: number;
  amount: number;
  percentage: number;
}

export interface LabTestStat {
  category: string;
  count: number;
  abnormalRate: number;
  avgTAT: number;
}

export interface AgeGenderDistribution {
  ageGroup: string;
  male: number;
  female: number;
}

export interface WaitTimeByDepartment {
  department: string;
  avgWaitMinutes: number;
  target: number;
}

export interface BedOccupancy {
  department: string;
  total: number;
  occupied: number;
  rate: number;
}
