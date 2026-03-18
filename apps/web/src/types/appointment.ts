// ============================================================
// Appointment & Scheduling — Full Type Definitions
// Module 02: Lich hen & Xep lich
// ============================================================

export type AppointmentStatus =
  | 'scheduled'
  | 'confirmed'
  | 'checked_in'
  | 'in_progress'
  | 'completed'
  | 'cancelled'
  | 'no_show';

export type AppointmentType =
  | 'new_visit'
  | 'follow_up'
  | 'insurance'
  | 'service'
  | 'emergency';

export type QueueStatus =
  | 'waiting'
  | 'called'
  | 'in_progress'
  | 'completed'
  | 'skipped'
  | 'no_show';

export type DoctorStatus =
  | 'available'
  | 'in_consultation'
  | 'on_break'
  | 'on_leave'
  | 'off_duty';

export type SlotStatus = 'available' | 'booked' | 'blocked' | 'break';

export type DayOfWeek = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';

export type ShiftType = 'morning' | 'afternoon';

// ============================================================
// Department
// ============================================================

export interface Department {
  id: string;
  name: string;
  code: string;
  color: string;
}

// ============================================================
// Room
// ============================================================

export interface Room {
  id: string;
  name: string;
  code: string;
  departmentId: string;
  floor: number;
}

// ============================================================
// Doctor
// ============================================================

export interface Doctor {
  id: string;
  fullName: string;
  title: string;
  departmentId: string;
  departmentName: string;
  specialty: string;
  roomId: string;
  roomName: string;
  phone: string;
  email: string;
  avatarUrl?: string;
  status: DoctorStatus;
}

// ============================================================
// TimeSlot
// ============================================================

export interface TimeSlot {
  id: string;
  startTime: string; // HH:mm
  endTime: string;   // HH:mm
  status: SlotStatus;
  doctorId: string;
  date: string;      // YYYY-MM-DD
  appointmentId?: string;
}

// ============================================================
// DoctorSchedule
// ============================================================

export interface DoctorScheduleSlot {
  day: DayOfWeek;
  morning: boolean;
  afternoon: boolean;
}

export interface DoctorSchedule {
  doctorId: string;
  doctorName: string;
  departmentName: string;
  specialty: string;
  roomName: string;
  weekSlots: DoctorScheduleSlot[];
}

// ============================================================
// Appointment
// ============================================================

export interface AppointmentPatient {
  id: string;
  mrn: string;
  fullName: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other';
  phone: string;
  insuranceNumber?: string;
}

export interface Appointment {
  id: string;
  appointmentNumber: string;
  patient: AppointmentPatient;
  doctor: Pick<Doctor, 'id' | 'fullName' | 'title' | 'specialty'>;
  department: Pick<Department, 'id' | 'name'>;
  room: Pick<Room, 'id' | 'name' | 'code'>;
  date: string;           // YYYY-MM-DD
  startTime: string;      // HH:mm
  endTime: string;        // HH:mm
  type: AppointmentType;
  status: AppointmentStatus;
  queueNumber?: number;
  reasonForVisit: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

// ============================================================
// Queue
// ============================================================

export interface QueueItem {
  id: string;
  queueNumber: number;
  patient: AppointmentPatient;
  appointmentId: string;
  appointmentType: AppointmentType;
  status: QueueStatus;
  estimatedWaitMinutes: number;
  checkedInAt: string;
  calledAt?: string;
  startedAt?: string;
  completedAt?: string;
  callCount: number;
}

export interface QueueRoom {
  room: Pick<Room, 'id' | 'name' | 'code'>;
  doctor: Pick<Doctor, 'id' | 'fullName' | 'title' | 'specialty'>;
  department: Pick<Department, 'id' | 'name'>;
  currentPatient?: QueueItem;
  waitingList: QueueItem[];
  completedCount: number;
  averageWaitMinutes: number;
}

// ============================================================
// Config Maps
// ============================================================

export interface StatusConfig {
  label: string;
  color: string;
  textColor?: string;
}

/**
 * Config maps use i18n translation keys as labels.
 * In components, use: t(config.label) to get the localized string.
 * The `label` field is a key under `appointments.*` namespace.
 */

export const appointmentStatusConfig: Record<AppointmentStatus, StatusConfig> = {
  scheduled: { label: 'appointments.status.scheduled', color: 'blue' },
  confirmed: { label: 'appointments.status.confirmed', color: 'cyan' },
  checked_in: { label: 'appointments.status.checkedIn', color: 'gold' },
  in_progress: { label: 'appointments.status.inProgress', color: 'green' },
  completed: { label: 'appointments.status.completed', color: 'default' },
  cancelled: { label: 'appointments.status.cancelled', color: 'red' },
  no_show: { label: 'appointments.status.noShow', color: 'orange' },
};

export const appointmentTypeConfig: Record<AppointmentType, StatusConfig> = {
  new_visit: { label: 'appointments.type_detail.newVisit', color: 'blue' },
  follow_up: { label: 'appointments.type_detail.followUp', color: 'green' },
  insurance: { label: 'appointments.type_detail.insuranceVisit', color: 'cyan' },
  service: { label: 'appointments.type_detail.serviceVisit', color: 'purple' },
  emergency: { label: 'appointments.type_detail.emergency', color: 'red' },
};

export const queueStatusConfig: Record<QueueStatus, StatusConfig> = {
  waiting: { label: 'appointments.queueStatus.waiting', color: 'blue' },
  called: { label: 'appointments.queueStatus.called', color: 'gold' },
  in_progress: { label: 'appointments.queueStatus.inProgress', color: 'green' },
  completed: { label: 'appointments.queueStatus.completed', color: 'default' },
  skipped: { label: 'appointments.queueStatus.skipped', color: 'orange' },
  no_show: { label: 'appointments.queueStatus.noShow', color: 'red' },
};

export const doctorStatusConfig: Record<DoctorStatus, StatusConfig> = {
  available: { label: 'appointments.doctorStatus.available', color: 'green' },
  in_consultation: { label: 'appointments.doctorStatus.inConsultation', color: 'blue' },
  on_break: { label: 'appointments.doctorStatus.onBreak', color: 'gold' },
  on_leave: { label: 'appointments.doctorStatus.onLeave', color: 'red' },
  off_duty: { label: 'appointments.doctorStatus.offDuty', color: 'default' },
};

export const dayOfWeekLabelKeys: Record<DayOfWeek, string> = {
  mon: 'appointments.dayOfWeek.mon',
  tue: 'appointments.dayOfWeek.tue',
  wed: 'appointments.dayOfWeek.wed',
  thu: 'appointments.dayOfWeek.thu',
  fri: 'appointments.dayOfWeek.fri',
  sat: 'appointments.dayOfWeek.sat',
  sun: 'appointments.dayOfWeek.sun',
};
