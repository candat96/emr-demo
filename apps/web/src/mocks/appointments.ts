import dayjs from 'dayjs';
import type {
  Appointment,
  AppointmentStatus,
  AppointmentType,
  TimeSlot,
} from '@/types/appointment';
import { mockPatients } from './patients';
import { mockDoctors, mockRooms, mockDepartments } from './doctors';

// ============================================================
// Helper: get current week's Monday
// ============================================================
function getMonday(d: dayjs.Dayjs): dayjs.Dayjs {
  const day = d.day();
  const diff = day === 0 ? -6 : 1 - day;
  return d.add(diff, 'day');
}

const today = dayjs('2026-03-18');
const monday = getMonday(today);

// ============================================================
// Time slots configuration
// ============================================================
const morningSlots = [
  '07:00', '07:15', '07:30', '07:45',
  '08:00', '08:15', '08:30', '08:45',
  '09:00', '09:15', '09:30', '09:45',
  '10:00', '10:15', '10:30', '10:45',
  '11:00', '11:15',
];

const afternoonSlots = [
  '13:00', '13:15', '13:30', '13:45',
  '14:00', '14:15', '14:30', '14:45',
  '15:00', '15:15', '15:30', '15:45',
  '16:00', '16:15',
];

const allSlotStarts = [...morningSlots, ...afternoonSlots];

function addMinutes(time: string, minutes: number): string {
  const [h, m] = time.split(':').map(Number);
  const totalMin = (h ?? 0) * 60 + (m ?? 0) + minutes;
  const hh = Math.floor(totalMin / 60).toString().padStart(2, '0');
  const mm = (totalMin % 60).toString().padStart(2, '0');
  return `${hh}:${mm}`;
}

const types: AppointmentType[] = [
  'new_visit', 'follow_up', 'insurance', 'service', 'emergency',
];

const reasons = [
  'Dau dau keo dai 2 tuan, can kiem tra',
  'Tai kham sau dieu tri viem hong',
  'Kham suc khoe dinh ky hang nam',
  'Dau bung vung thuong vi, buon non',
  'Ho khan keo dai, kho tho khi ngu',
  'Kham BHYT dinh ky, kiem tra huyet ap',
  'Dau khop goi khi di lai, suong cung sang',
  'Phat ban da vung lung, ngua nhieu',
  'Kham thai dinh ky thang thu 5',
  'Tre bi sot 3 ngay, khong giam',
  'Dau tai trai, giam thinh luc',
  'Dau nguc trai khi gang suc',
  'Chong mat, mat thang bang khi dung day',
  'Kham dich vu tong quat cho doanh nghiep',
  'Mat ngu keo dai, lo au',
];

// ============================================================
// Generate appointments for 2 weeks
// ============================================================

let appointmentId = 1;

function createAppointment(
  dayOffset: number,
  slotStart: string,
  duration: number,
  doctorIndex: number,
  patientIndex: number,
  status: AppointmentStatus,
  type: AppointmentType,
): Appointment {
  const doc = mockDoctors[doctorIndex % mockDoctors.length]!;
  const pat = mockPatients[patientIndex % mockPatients.length]!;
  const dept = mockDepartments.find((d) => d.id === doc.departmentId)!;
  const room = mockRooms.find((r) => r.id === doc.roomId)!;
  const date = monday.add(dayOffset, 'day');
  const id = `apt-${String(appointmentId).padStart(4, '0')}`;
  appointmentId++;

  return {
    id,
    appointmentNumber: `LH-${date.format('YYYYMMDD')}-${String(appointmentId).padStart(3, '0')}`,
    patient: pat,
    doctor: { id: doc.id, fullName: doc.fullName, title: doc.title, specialty: doc.specialty },
    department: { id: dept.id, name: dept.name },
    room: { id: room.id, name: room.name, code: room.code },
    date: date.format('YYYY-MM-DD'),
    startTime: slotStart,
    endTime: addMinutes(slotStart, duration),
    type,
    status,
    queueNumber: status === 'checked_in' || status === 'in_progress' || status === 'completed'
      ? Math.floor(Math.random() * 50) + 1
      : undefined,
    reasonForVisit: reasons[Math.floor(Math.random() * reasons.length)]!,
    notes: Math.random() > 0.7 ? 'Benh nhan yeu cau kham som' : undefined,
    createdAt: date.subtract(3, 'day').toISOString(),
    updatedAt: date.toISOString(),
  };
}

const appointments: Appointment[] = [];

// Today (Wednesday, day offset 2 from Monday) - heavy day
// Past appointments (completed, no_show)
for (let i = 0; i < 8; i++) {
  const slotIdx = i % morningSlots.length;
  appointments.push(createAppointment(2, morningSlots[slotIdx]!, 30, i % 8, i, 'completed', types[i % 5]!));
}

// Today - current & upcoming
appointments.push(createAppointment(2, '09:30', 30, 0, 8, 'in_progress', 'insurance'));
appointments.push(createAppointment(2, '09:30', 30, 1, 9, 'in_progress', 'follow_up'));
appointments.push(createAppointment(2, '10:00', 30, 0, 10, 'checked_in', 'new_visit'));
appointments.push(createAppointment(2, '10:00', 30, 2, 11, 'checked_in', 'insurance'));
appointments.push(createAppointment(2, '10:30', 15, 0, 12, 'confirmed', 'follow_up'));
appointments.push(createAppointment(2, '10:30', 30, 3, 13, 'confirmed', 'new_visit'));
appointments.push(createAppointment(2, '11:00', 30, 0, 14, 'scheduled', 'service'));
appointments.push(createAppointment(2, '11:00', 30, 4, 15, 'scheduled', 'insurance'));
appointments.push(createAppointment(2, '13:00', 30, 0, 16, 'scheduled', 'new_visit'));
appointments.push(createAppointment(2, '13:00', 30, 5, 17, 'scheduled', 'follow_up'));
appointments.push(createAppointment(2, '13:30', 30, 1, 18, 'scheduled', 'insurance'));
appointments.push(createAppointment(2, '14:00', 30, 0, 19, 'scheduled', 'service'));
appointments.push(createAppointment(2, '14:00', 30, 6, 20, 'scheduled', 'emergency'));
appointments.push(createAppointment(2, '14:30', 30, 2, 21, 'scheduled', 'new_visit'));
appointments.push(createAppointment(2, '15:00', 30, 7, 22, 'scheduled', 'follow_up'));

// Today - cancelled/no_show
appointments.push(createAppointment(2, '08:30', 30, 3, 23, 'cancelled', 'new_visit'));
appointments.push(createAppointment(2, '09:00', 30, 5, 24, 'no_show', 'follow_up'));

// Monday (day 0) - all completed
for (let i = 0; i < 6; i++) {
  appointments.push(createAppointment(0, morningSlots[i * 2]!, 30, i % 8, i + 5, 'completed', types[i % 5]!));
}

// Tuesday (day 1) - all completed
for (let i = 0; i < 6; i++) {
  appointments.push(createAppointment(1, morningSlots[i * 2]!, 30, (i + 2) % 8, i + 10, 'completed', types[(i + 1) % 5]!));
}

// Thursday (day 3)
for (let i = 0; i < 5; i++) {
  appointments.push(createAppointment(3, morningSlots[i * 2]!, 30, i % 8, i + 3, 'scheduled', types[i % 5]!));
}
for (let i = 0; i < 3; i++) {
  appointments.push(createAppointment(3, afternoonSlots[i * 2]!, 30, (i + 3) % 8, i + 15, 'confirmed', types[(i + 2) % 5]!));
}

// Friday (day 4)
for (let i = 0; i < 4; i++) {
  appointments.push(createAppointment(4, morningSlots[i * 3]!, 30, (i + 1) % 8, i + 7, 'scheduled', types[(i + 3) % 5]!));
}
for (let i = 0; i < 3; i++) {
  appointments.push(createAppointment(4, afternoonSlots[i * 2]!, 30, (i + 4) % 8, i + 20, 'scheduled', types[i % 5]!));
}

// Saturday (day 5) - morning only
for (let i = 0; i < 3; i++) {
  appointments.push(createAppointment(5, morningSlots[i * 3]!, 30, i % 8, i + 12, 'scheduled', types[(i + 1) % 5]!));
}

// Next week
for (let dayOff = 7; dayOff <= 11; dayOff++) {
  const count = dayOff === 12 ? 2 : 4;
  for (let i = 0; i < count; i++) {
    const slotIdx = (i * 3) % allSlotStarts.length;
    appointments.push(createAppointment(dayOff, allSlotStarts[slotIdx]!, 30, (dayOff + i) % 8, (dayOff * 2 + i) % 25, 'scheduled', types[(dayOff + i) % 5]!));
  }
}

export const mockAppointments: Appointment[] = appointments;

// ============================================================
// Today's appointments filtered
// ============================================================

export const todayStr = today.format('YYYY-MM-DD');

export function getTodayAppointments(): Appointment[] {
  return mockAppointments.filter((a) => a.date === todayStr);
}

export function getAppointmentsByDate(date: string): Appointment[] {
  return mockAppointments.filter((a) => a.date === date);
}

export function getAppointmentsByDoctor(doctorId: string): Appointment[] {
  return mockAppointments.filter((a) => a.doctor.id === doctorId);
}

export function getAppointmentById(id: string): Appointment | undefined {
  return mockAppointments.find((a) => a.id === id);
}

// ============================================================
// Stats helpers
// ============================================================

export function getTodayStats() {
  const todayApts = getTodayAppointments();
  return {
    total: todayApts.length,
    scheduled: todayApts.filter((a) => a.status === 'scheduled').length,
    confirmed: todayApts.filter((a) => a.status === 'confirmed').length,
    checkedIn: todayApts.filter((a) => a.status === 'checked_in').length,
    inProgress: todayApts.filter((a) => a.status === 'in_progress').length,
    completed: todayApts.filter((a) => a.status === 'completed').length,
    cancelled: todayApts.filter((a) => a.status === 'cancelled').length,
    noShow: todayApts.filter((a) => a.status === 'no_show').length,
  };
}

// ============================================================
// Time Slot helpers
// ============================================================

export function getTimeSlotsForDoctorDate(doctorId: string, date: string): TimeSlot[] {
  const bookedAppointments = mockAppointments.filter(
    (a) => a.doctor.id === doctorId && a.date === date && a.status !== 'cancelled',
  );

  return allSlotStarts.map((start, idx) => {
    const booked = bookedAppointments.find((a) => a.startTime === start);
    return {
      id: `slot-${doctorId}-${date}-${idx}`,
      startTime: start,
      endTime: addMinutes(start, 15),
      status: booked ? 'booked' : 'available',
      doctorId,
      date,
      appointmentId: booked?.id,
    };
  });
}

// ============================================================
// Hourly distribution for chart
// ============================================================

export function getHourlyDistribution(date: string) {
  const apts = getAppointmentsByDate(date);
  const hours: Record<string, number> = {};
  for (let h = 7; h <= 16; h++) {
    const label = `${h.toString().padStart(2, '0')}:00`;
    hours[label] = 0;
  }
  apts.forEach((a) => {
    const hour = a.startTime.split(':')[0];
    const label = `${hour}:00`;
    if (label in hours) {
      hours[label] = (hours[label] ?? 0) + 1;
    }
  });
  return Object.entries(hours).map(([hour, count]) => ({ hour, count }));
}

export function getDepartmentDistribution(date: string) {
  const apts = getAppointmentsByDate(date);
  const deptMap: Record<string, number> = {};
  apts.forEach((a) => {
    deptMap[a.department.name] = (deptMap[a.department.name] ?? 0) + 1;
  });
  return Object.entries(deptMap).map(([name, count]) => ({ name, count }));
}
