// ============================================================
// Telemedicine — Full Type Definitions
// Module 11: Kham tu xa
// ============================================================

export type SessionStatus =
  | 'scheduled'
  | 'waiting'
  | 'in_progress'
  | 'completed'
  | 'cancelled'
  | 'no_show';

export type ConnectionQuality =
  | 'excellent'
  | 'good'
  | 'fair'
  | 'poor'
  | 'disconnected';

export type MessageType = 'text' | 'image' | 'file';

export type TechCheckItemStatus = 'passed' | 'failed' | 'checking' | 'not_checked';

export type RecordingConsentStatus = 'pending' | 'granted' | 'denied';

// ============================================================
// Core Interfaces
// ============================================================

export interface TeleconsultPatient {
  id: string;
  mrn: string;
  fullName: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other';
  phone: string;
  avatarUrl?: string;
  allergies: string[];
}

export interface TeleconsultDoctor {
  id: string;
  fullName: string;
  specialty: string;
  department: string;
  avatarUrl?: string;
}

export interface TeleconsultSession {
  id: string;
  patient: TeleconsultPatient;
  doctor: TeleconsultDoctor;
  scheduledAt: string;
  startedAt?: string;
  endedAt?: string;
  status: SessionStatus;
  reason: string;
  connectionQuality: ConnectionQuality;
  isRecording: boolean;
  recordingConsent: RecordingConsentStatus;
  notes?: string;
  department: string;
  duration?: number; // in minutes
}

export interface ChatMessage {
  id: string;
  sessionId: string;
  senderId: string;
  senderName: string;
  senderRole: 'doctor' | 'patient';
  type: MessageType;
  content: string;
  fileUrl?: string;
  fileName?: string;
  timestamp: string;
  isRead: boolean;
}

export interface WaitingRoomEntry {
  id: string;
  session: TeleconsultSession;
  position: number;
  waitingSince: string;
  estimatedWaitMinutes: number;
  techCheckStatus: TechCheckItemStatus;
  priority: 'normal' | 'high' | 'urgent';
  chiefComplaint: string;
}

export interface TechCheckResult {
  camera: TechCheckItemStatus;
  microphone: TechCheckItemStatus;
  speaker: TechCheckItemStatus;
  internet: TechCheckItemStatus;
  internetSpeed?: number; // Mbps
  overallStatus: 'ready' | 'issues' | 'not_checked';
}

export interface TeleconsultRecording {
  id: string;
  sessionId: string;
  startedAt: string;
  endedAt?: string;
  duration?: number;
  fileSize?: number; // bytes
  consent: RecordingConsent;
}

export interface RecordingConsent {
  patientConsent: boolean;
  doctorConsent: boolean;
  consentedAt?: string;
  reason?: string;
}

// ============================================================
// Dashboard Statistics
// ============================================================

export interface TelemedicineDashboardStats {
  totalToday: number;
  waiting: number;
  inProgress: number;
  completed: number;
  noShow: number;
  cancelled: number;
  avgWaitMinutes: number;
  avgDurationMinutes: number;
}
