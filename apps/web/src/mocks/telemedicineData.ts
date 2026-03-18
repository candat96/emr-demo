import type {
  TeleconsultSession,
  TeleconsultPatient,
  TeleconsultDoctor,
  ChatMessage,
  WaitingRoomEntry,
  TechCheckResult,
  TelemedicineDashboardStats,
  SessionStatus,
  ConnectionQuality,
} from '@/types/telemedicine';

// ============================================================
// Doctors
// ============================================================

export const mockDoctors: TeleconsultDoctor[] = [
  {
    id: 'doc-01',
    fullName: 'BS. Lê Minh Đức',
    specialty: 'Nội tổng quát',
    department: 'Khoa Nội',
  },
  {
    id: 'doc-02',
    fullName: 'PGS. Nguyễn Hoàng Anh',
    specialty: 'Tim mạch',
    department: 'Khoa Tim mạch',
  },
  {
    id: 'doc-03',
    fullName: 'BS. Trần Thị Phương',
    specialty: 'Nội tiết',
    department: 'Khoa Nội tiết',
  },
  {
    id: 'doc-04',
    fullName: 'TS. Phạm Quốc Bảo',
    specialty: 'Da liễu',
    department: 'Khoa Da liễu',
  },
  {
    id: 'doc-05',
    fullName: 'BS. Vũ Thị Hồng Nhung',
    specialty: 'Thần kinh',
    department: 'Khoa Thần kinh',
  },
];

// ============================================================
// Patients
// ============================================================

export const mockTelePatients: TeleconsultPatient[] = [
  {
    id: 'tpat-01',
    mrn: 'BN-2026-1001',
    fullName: 'Nguyễn Thị Hương',
    dateOfBirth: '1964-05-12',
    gender: 'female',
    phone: '0912345001',
    allergies: ['Penicillin'],
  },
  {
    id: 'tpat-02',
    mrn: 'BN-2026-1002',
    fullName: 'Trần Văn Bình',
    dateOfBirth: '1958-11-23',
    gender: 'male',
    phone: '0912345002',
    allergies: [],
  },
  {
    id: 'tpat-03',
    mrn: 'BN-2026-1003',
    fullName: 'Lê Thị Mai Anh',
    dateOfBirth: '1990-03-08',
    gender: 'female',
    phone: '0912345003',
    allergies: ['Sulfonamide'],
  },
  {
    id: 'tpat-04',
    mrn: 'BN-2026-1004',
    fullName: 'Phạm Đức Thắng',
    dateOfBirth: '1975-07-19',
    gender: 'male',
    phone: '0912345004',
    allergies: [],
  },
  {
    id: 'tpat-05',
    mrn: 'BN-2026-1005',
    fullName: 'Hoàng Thị Ngọc Lan',
    dateOfBirth: '1982-09-30',
    gender: 'female',
    phone: '0912345005',
    allergies: ['Aspirin', 'Ibuprofen'],
  },
  {
    id: 'tpat-06',
    mrn: 'BN-2026-1006',
    fullName: 'Võ Minh Tuấn',
    dateOfBirth: '1995-01-14',
    gender: 'male',
    phone: '0912345006',
    allergies: [],
  },
  {
    id: 'tpat-07',
    mrn: 'BN-2026-1007',
    fullName: 'Đỗ Thị Thanh Hà',
    dateOfBirth: '1968-12-05',
    gender: 'female',
    phone: '0912345007',
    allergies: ['Latex'],
  },
  {
    id: 'tpat-08',
    mrn: 'BN-2026-1008',
    fullName: 'Bùi Quang Hải',
    dateOfBirth: '2001-04-22',
    gender: 'male',
    phone: '0912345008',
    allergies: [],
  },
  {
    id: 'tpat-09',
    mrn: 'BN-2026-1009',
    fullName: 'Ngô Thị Kiều Trang',
    dateOfBirth: '1987-06-17',
    gender: 'female',
    phone: '0912345009',
    allergies: [],
  },
  {
    id: 'tpat-10',
    mrn: 'BN-2026-1010',
    fullName: 'Đinh Văn Phúc',
    dateOfBirth: '1952-08-03',
    gender: 'male',
    phone: '0912345010',
    allergies: ['Morphine'],
  },
];

// ============================================================
// Teleconsult Sessions (15+ with all statuses)
// ============================================================

const today = '2026-03-18';

// Helper accessors to satisfy strict TS (array index returns T | undefined)
const pat = (i: number): TeleconsultPatient => mockTelePatients[i]!;
const doc = (i: number): TeleconsultDoctor => mockDoctors[i]!;

export const mockTeleconsultSessions: TeleconsultSession[] = [
  {
    id: 'tele-001',
    patient: pat(0),
    doctor: doc(0),
    scheduledAt: `${today}T08:00:00`,
    startedAt: `${today}T08:02:00`,
    endedAt: `${today}T08:22:00`,
    status: 'completed',
    reason: 'Tái khám đái tháo đường type 2',
    connectionQuality: 'good',
    isRecording: false,
    recordingConsent: 'denied',
    department: 'Khoa Nội',
    duration: 20,
  },
  {
    id: 'tele-002',
    patient: pat(1),
    doctor: doc(1),
    scheduledAt: `${today}T08:30:00`,
    startedAt: `${today}T08:33:00`,
    endedAt: `${today}T08:50:00`,
    status: 'completed',
    reason: 'Tái khám tăng huyết áp, kiểm tra kết quả XN lipid máu',
    connectionQuality: 'excellent',
    isRecording: true,
    recordingConsent: 'granted',
    department: 'Khoa Tim mạch',
    duration: 17,
  },
  {
    id: 'tele-003',
    patient: pat(2),
    doctor: doc(2),
    scheduledAt: `${today}T09:00:00`,
    startedAt: `${today}T09:05:00`,
    endedAt: `${today}T09:25:00`,
    status: 'completed',
    reason: 'Tư vấn kết quả xét nghiệm tuyến giáp',
    connectionQuality: 'good',
    isRecording: false,
    recordingConsent: 'pending',
    department: 'Khoa Nội tiết',
    duration: 20,
  },
  {
    id: 'tele-004',
    patient: pat(3),
    doctor: doc(0),
    scheduledAt: `${today}T09:30:00`,
    status: 'no_show',
    reason: 'Tái khám viêm dạ dày mạn tính',
    connectionQuality: 'disconnected',
    isRecording: false,
    recordingConsent: 'pending',
    department: 'Khoa Nội',
  },
  {
    id: 'tele-005',
    patient: pat(4),
    doctor: doc(3),
    scheduledAt: `${today}T10:00:00`,
    startedAt: `${today}T10:01:00`,
    status: 'in_progress',
    reason: 'Tái khám viêm da cơ địa, đánh giá hiệu quả điều trị',
    connectionQuality: 'good',
    isRecording: true,
    recordingConsent: 'granted',
    department: 'Khoa Da liễu',
  },
  {
    id: 'tele-006',
    patient: pat(5),
    doctor: doc(4),
    scheduledAt: `${today}T10:30:00`,
    status: 'waiting',
    reason: 'Tư vấn đau đầu kéo dài, mất ngủ',
    connectionQuality: 'fair',
    isRecording: false,
    recordingConsent: 'pending',
    department: 'Khoa Thần kinh',
  },
  {
    id: 'tele-007',
    patient: pat(6),
    doctor: doc(0),
    scheduledAt: `${today}T11:00:00`,
    status: 'waiting',
    reason: 'Tái khám hen phế quản',
    connectionQuality: 'good',
    isRecording: false,
    recordingConsent: 'pending',
    department: 'Khoa Nội',
  },
  {
    id: 'tele-008',
    patient: pat(7),
    doctor: doc(1),
    scheduledAt: `${today}T11:30:00`,
    status: 'scheduled',
    reason: 'Khám mới — hồi hộp, khó thở khi gắng sức',
    connectionQuality: 'excellent',
    isRecording: false,
    recordingConsent: 'pending',
    department: 'Khoa Tim mạch',
  },
  {
    id: 'tele-009',
    patient: pat(8),
    doctor: doc(2),
    scheduledAt: `${today}T13:00:00`,
    status: 'scheduled',
    reason: 'Tái khám cường giáp, kiểm tra liều Methimazole',
    connectionQuality: 'good',
    isRecording: false,
    recordingConsent: 'pending',
    department: 'Khoa Nội tiết',
  },
  {
    id: 'tele-010',
    patient: pat(9),
    doctor: doc(0),
    scheduledAt: `${today}T13:30:00`,
    status: 'scheduled',
    reason: 'Tái khám COPD, đánh giá chức năng hô hấp',
    connectionQuality: 'poor',
    isRecording: false,
    recordingConsent: 'pending',
    department: 'Khoa Nội',
  },
  {
    id: 'tele-011',
    patient: pat(0),
    doctor: doc(3),
    scheduledAt: `${today}T14:00:00`,
    status: 'scheduled',
    reason: 'Tái khám vảy nến, đánh giá đáp ứng thuốc sinh học',
    connectionQuality: 'good',
    isRecording: false,
    recordingConsent: 'pending',
    department: 'Khoa Da liễu',
  },
  {
    id: 'tele-012',
    patient: pat(1),
    doctor: doc(4),
    scheduledAt: `${today}T14:30:00`,
    status: 'scheduled',
    reason: 'Tư vấn kết quả MRI não',
    connectionQuality: 'good',
    isRecording: false,
    recordingConsent: 'pending',
    department: 'Khoa Thần kinh',
  },
  {
    id: 'tele-013',
    patient: pat(3),
    doctor: doc(0),
    scheduledAt: `${today}T15:00:00`,
    status: 'cancelled',
    reason: 'Tái khám viêm gan B mạn',
    connectionQuality: 'disconnected',
    isRecording: false,
    recordingConsent: 'pending',
    department: 'Khoa Nội',
    notes: 'Bệnh nhân xin hủy, sẽ đặt lại lịch tuần sau',
  },
  {
    id: 'tele-014',
    patient: pat(5),
    doctor: doc(2),
    scheduledAt: `${today}T15:30:00`,
    status: 'scheduled',
    reason: 'Khám mới — tăng cân nhanh, mệt mỏi',
    connectionQuality: 'good',
    isRecording: false,
    recordingConsent: 'pending',
    department: 'Khoa Nội tiết',
  },
  {
    id: 'tele-015',
    patient: pat(8),
    doctor: doc(1),
    scheduledAt: `${today}T16:00:00`,
    status: 'scheduled',
    reason: 'Tái khám suy tim độ II',
    connectionQuality: 'good',
    isRecording: false,
    recordingConsent: 'pending',
    department: 'Khoa Tim mạch',
  },
  {
    id: 'tele-016',
    patient: pat(9),
    doctor: doc(4),
    scheduledAt: `${today}T16:30:00`,
    status: 'cancelled',
    reason: 'Tái khám Parkinson',
    connectionQuality: 'disconnected',
    isRecording: false,
    recordingConsent: 'pending',
    department: 'Khoa Thần kinh',
    notes: 'Bệnh nhân nhập viện, chuyển khám trực tiếp',
  },
];

// ============================================================
// Chat Messages
// ============================================================

export const mockChatMessages: ChatMessage[] = [
  {
    id: 'msg-001',
    sessionId: 'tele-005',
    senderId: 'doc-04',
    senderName: 'TS. Phạm Quốc Bảo',
    senderRole: 'doctor',
    type: 'text',
    content: 'Chào chị Lan, chị cho tôi xem vùng da bị tổn thương được không ạ?',
    timestamp: `${today}T10:02:00`,
    isRead: true,
  },
  {
    id: 'msg-002',
    sessionId: 'tele-005',
    senderId: 'tpat-05',
    senderName: 'Hoàng Thị Ngọc Lan',
    senderRole: 'patient',
    type: 'text',
    content: 'Dạ vâng bác sĩ, em đưa tay gần camera nhé ạ.',
    timestamp: `${today}T10:02:30`,
    isRead: true,
  },
  {
    id: 'msg-003',
    sessionId: 'tele-005',
    senderId: 'tpat-05',
    senderName: 'Hoàng Thị Ngọc Lan',
    senderRole: 'patient',
    type: 'image',
    content: 'Ảnh vùng da tay phải bị viêm',
    fileUrl: '/images/placeholder-skin.jpg',
    fileName: 'ton-thuong-da-tay.jpg',
    timestamp: `${today}T10:03:15`,
    isRead: true,
  },
  {
    id: 'msg-004',
    sessionId: 'tele-005',
    senderId: 'doc-04',
    senderName: 'TS. Phạm Quốc Bảo',
    senderRole: 'doctor',
    type: 'text',
    content: 'Tôi thấy vùng tổn thương có cải thiện so với lần khám trước. Chị còn ngứa nhiều không?',
    timestamp: `${today}T10:04:00`,
    isRead: true,
  },
  {
    id: 'msg-005',
    sessionId: 'tele-005',
    senderId: 'tpat-05',
    senderName: 'Hoàng Thị Ngọc Lan',
    senderRole: 'patient',
    type: 'text',
    content: 'Dạ bớt ngứa nhiều rồi bác sĩ, nhưng ban đêm vẫn còn ngứa nhẹ ạ.',
    timestamp: `${today}T10:04:30`,
    isRead: true,
  },
  {
    id: 'msg-006',
    sessionId: 'tele-005',
    senderId: 'doc-04',
    senderName: 'TS. Phạm Quốc Bảo',
    senderRole: 'doctor',
    type: 'text',
    content: 'Tốt, tôi sẽ điều chỉnh đơn thuốc. Chị tiếp tục bôi kem dưỡng ẩm đều đặn nhé.',
    timestamp: `${today}T10:05:00`,
    isRead: false,
  },
  {
    id: 'msg-007',
    sessionId: 'tele-005',
    senderId: 'doc-04',
    senderName: 'TS. Phạm Quốc Bảo',
    senderRole: 'doctor',
    type: 'file',
    content: 'Hướng dẫn chăm sóc da cho bệnh nhân viêm da cơ địa',
    fileUrl: '/files/huong-dan-cham-soc-da.pdf',
    fileName: 'huong-dan-cham-soc-da.pdf',
    timestamp: `${today}T10:06:00`,
    isRead: false,
  },
];

// ============================================================
// Waiting Room Entries
// ============================================================

// Helper to safely access session by index
const sess = (i: number): TeleconsultSession => mockTeleconsultSessions[i]!;

export const mockWaitingRoomEntries: WaitingRoomEntry[] = [
  {
    id: 'wr-001',
    session: sess(5), // tele-006 - waiting
    position: 1,
    waitingSince: `${today}T10:22:00`,
    estimatedWaitMinutes: 8,
    techCheckStatus: 'passed',
    priority: 'normal',
    chiefComplaint: 'Đau đầu kéo dài 2 tuần, mất ngủ',
  },
  {
    id: 'wr-002',
    session: sess(6), // tele-007 - waiting
    position: 2,
    waitingSince: `${today}T10:50:00`,
    estimatedWaitMinutes: 15,
    techCheckStatus: 'passed',
    priority: 'high',
    chiefComplaint: 'Khó thở tăng dần, hen phế quản chưa kiểm soát',
  },
  {
    id: 'wr-003',
    session: {
      ...sess(7),
      status: 'waiting' as const,
    },
    position: 3,
    waitingSince: `${today}T11:25:00`,
    estimatedWaitMinutes: 22,
    techCheckStatus: 'not_checked',
    priority: 'normal',
    chiefComplaint: 'Hồi hộp, khó thở khi gắng sức',
  },
  {
    id: 'wr-004',
    session: {
      ...sess(8),
      status: 'waiting' as const,
    },
    position: 4,
    waitingSince: `${today}T12:55:00`,
    estimatedWaitMinutes: 30,
    techCheckStatus: 'failed',
    priority: 'normal',
    chiefComplaint: 'Tái khám cường giáp',
  },
];

// ============================================================
// Tech Check Result (demo)
// ============================================================

export const mockTechCheckResult: TechCheckResult = {
  camera: 'passed',
  microphone: 'passed',
  speaker: 'passed',
  internet: 'passed',
  internetSpeed: 12.5,
  overallStatus: 'ready',
};

export const mockTechCheckFailing: TechCheckResult = {
  camera: 'passed',
  microphone: 'failed',
  speaker: 'passed',
  internet: 'checking',
  internetSpeed: undefined,
  overallStatus: 'issues',
};

// ============================================================
// Dashboard Stats
// ============================================================

export const mockDashboardStats: TelemedicineDashboardStats = {
  totalToday: 16,
  waiting: 4,
  inProgress: 1,
  completed: 3,
  noShow: 1,
  cancelled: 2,
  avgWaitMinutes: 12,
  avgDurationMinutes: 19,
};

// ============================================================
// Helpers
// ============================================================

export function getSessionsByStatus(status: SessionStatus): TeleconsultSession[] {
  return mockTeleconsultSessions.filter((s) => s.status === status);
}

export function getSessionById(id: string): TeleconsultSession | undefined {
  return mockTeleconsultSessions.find((s) => s.id === id);
}

export function getChatMessagesBySession(sessionId: string): ChatMessage[] {
  return mockChatMessages.filter((m) => m.sessionId === sessionId);
}

export function getConnectionQualityColor(quality: ConnectionQuality): string {
  const colors: Record<ConnectionQuality, string> = {
    excellent: '#16A34A',
    good: '#65A30D',
    fair: '#CA8A04',
    poor: '#EA580C',
    disconnected: '#DC2626',
  };
  return colors[quality];
}

export function getConnectionQualityBars(quality: ConnectionQuality): number {
  const bars: Record<ConnectionQuality, number> = {
    excellent: 5,
    good: 4,
    fair: 3,
    poor: 2,
    disconnected: 0,
  };
  return bars[quality];
}
