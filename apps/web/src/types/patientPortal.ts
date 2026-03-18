// ============================================================
// Patient Portal — Full Type Definitions
// Module 12: Cong benh nhan & Mobile
// ============================================================

export type AppointmentStatus =
  | 'confirmed'
  | 'pending'
  | 'cancelled'
  | 'completed';

export type VisitType = 'new' | 'follow_up' | 'telemedicine';

export type LabResultStatus = 'normal' | 'attention' | 'abnormal';

export type ReminderStatus = 'taken' | 'skipped' | 'missed' | 'upcoming';

export type MessageSender = 'patient' | 'doctor';

export type MessageStatus = 'sent' | 'delivered' | 'read';

export type PaymentStatus = 'unpaid' | 'processing' | 'paid' | 'refunded';

export type PaymentMethod = 'momo' | 'vnpay' | 'zalopay' | 'visa' | 'bank_transfer';

export type FeedbackRating = 1 | 2 | 3 | 4 | 5;

export type ArticleCategory =
  | 'nutrition'
  | 'exercise'
  | 'mental_health'
  | 'pediatric'
  | 'elderly'
  | 'pregnancy'
  | 'chronic_disease';

// ============================================================
// Core Interfaces
// ============================================================

export interface PatientAppointment {
  id: string;
  doctorName: string;
  doctorTitle: string;
  specialty: string;
  date: string;
  time: string;
  status: AppointmentStatus;
  visitType: VisitType;
  reason: string;
  location: string;
  appointmentCode: string;
}

export interface LabResultItem {
  name: string;
  nameEn: string;
  value: number;
  unit: string;
  referenceMin: number;
  referenceMax: number;
  status: LabResultStatus;
}

export interface PatientLabResult {
  id: string;
  testName: string;
  date: string;
  doctorName: string;
  abnormalCount: number;
  status: LabResultStatus;
  items: LabResultItem[];
  doctorNote: string;
}

export interface PrescriptionMedication {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  instruction: string;
  remainingDays: number;
  timesPerDay: string[];
}

export interface PatientPrescription {
  id: string;
  date: string;
  doctorName: string;
  specialty: string;
  isActive: boolean;
  medications: PrescriptionMedication[];
}

export interface MedicationReminder {
  id: string;
  medicationName: string;
  dosage: string;
  instruction: string;
  scheduledTime: string;
  timeSlot: 'morning' | 'noon' | 'evening';
  status: ReminderStatus;
  takenAt: string | null;
}

export interface PatientMessage {
  id: string;
  sender: MessageSender;
  senderName: string;
  content: string;
  timestamp: string;
  status: MessageStatus;
  attachments: string[];
}

export interface MessageThread {
  id: string;
  doctorName: string;
  doctorSpecialty: string;
  doctorAvatarUrl: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  messages: PatientMessage[];
}

export interface PatientPayment {
  id: string;
  description: string;
  date: string;
  doctorName: string;
  totalAmount: number;
  insuranceCovered: number;
  patientAmount: number;
  status: PaymentStatus;
  paymentMethod: PaymentMethod | null;
  invoiceCode: string;
}

export interface HealthEducationArticle {
  id: string;
  title: string;
  category: ArticleCategory;
  categoryLabel: string;
  authorName: string;
  readingTimeMinutes: number;
  thumbnailUrl: string;
  summary: string;
  publishedDate: string;
}

export interface WeeklyAdherence {
  day: string;
  completed: boolean | null;
}
