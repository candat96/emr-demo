import type { QueueItem, QueueRoom, QueueStatus } from '@/types/appointment';
import { mockPatients } from './patients';

// ============================================================
// Generate queue data for today
// ============================================================

function createQueueItem(
  queueNumber: number,
  patientIndex: number,
  status: QueueStatus,
  estimatedWait: number,
  appointmentId: string,
  callCount = 0,
): QueueItem {
  const pat = mockPatients[patientIndex % mockPatients.length]!;
  const now = new Date('2026-03-18T09:45:00+07:00');
  const checkedInAt = new Date(now.getTime() - estimatedWait * 60 * 1000 - Math.random() * 30 * 60 * 1000);

  return {
    id: `queue-${queueNumber}`,
    queueNumber,
    patient: pat,
    appointmentId,
    appointmentType: 'insurance',
    status,
    estimatedWaitMinutes: estimatedWait,
    checkedInAt: checkedInAt.toISOString(),
    calledAt: status === 'called' || status === 'in_progress' || status === 'completed'
      ? new Date(checkedInAt.getTime() + estimatedWait * 60 * 1000).toISOString()
      : undefined,
    startedAt: status === 'in_progress' || status === 'completed'
      ? new Date(checkedInAt.getTime() + (estimatedWait + 2) * 60 * 1000).toISOString()
      : undefined,
    completedAt: status === 'completed'
      ? new Date(checkedInAt.getTime() + (estimatedWait + 20) * 60 * 1000).toISOString()
      : undefined,
    callCount,
  };
}

// PK-101: BS. Tran Van Minh - Noi tong quat
const room101Queue: QueueRoom = {
  room: { id: 'room-01', name: 'Phong kham 101', code: 'PK-101' },
  doctor: { id: 'doc-01', fullName: 'BS. Tran Van Minh', title: 'BS. CKI', specialty: 'Noi tong quat' },
  department: { id: 'dept-01', name: 'Noi tong quat' },
  currentPatient: createQueueItem(8, 8, 'in_progress', 0, 'apt-0009'),
  waitingList: [
    createQueueItem(9, 10, 'called', 5, 'apt-0011', 1),
    createQueueItem(10, 12, 'waiting', 15, 'apt-0013'),
    createQueueItem(11, 14, 'waiting', 25, 'apt-0015'),
    createQueueItem(12, 16, 'waiting', 35, 'apt-0017'),
  ],
  completedCount: 7,
  averageWaitMinutes: 18,
};

// PK-103: BS. Nguyen Thi Lan - Ngoai
const room103Queue: QueueRoom = {
  room: { id: 'room-03', name: 'Phong kham 103', code: 'PK-103' },
  doctor: { id: 'doc-02', fullName: 'BS. Nguyen Thi Lan', title: 'BS. CKII', specialty: 'Ngoai tong quat' },
  department: { id: 'dept-02', name: 'Ngoai tong quat' },
  currentPatient: createQueueItem(5, 9, 'in_progress', 0, 'apt-0010'),
  waitingList: [
    createQueueItem(6, 18, 'waiting', 10, 'apt-0019'),
    createQueueItem(7, 21, 'waiting', 20, 'apt-0022'),
  ],
  completedCount: 4,
  averageWaitMinutes: 22,
};

// PK-104: BS. Le Thi Huong - San
const room104Queue: QueueRoom = {
  room: { id: 'room-04', name: 'Phong kham 104', code: 'PK-104' },
  doctor: { id: 'doc-03', fullName: 'BS. Le Thi Huong', title: 'ThS. BS', specialty: 'San phu khoa' },
  department: { id: 'dept-03', name: 'San phu khoa' },
  currentPatient: createQueueItem(3, 11, 'in_progress', 0, 'apt-0012'),
  waitingList: [
    createQueueItem(4, 21, 'waiting', 15, 'apt-0022'),
  ],
  completedCount: 2,
  averageWaitMinutes: 25,
};

// PK-105: BS. Pham Duc Anh - Nhi
const room105Queue: QueueRoom = {
  room: { id: 'room-05', name: 'Phong kham 105', code: 'PK-105' },
  doctor: { id: 'doc-04', fullName: 'BS. Pham Duc Anh', title: 'BS. CKI', specialty: 'Nhi khoa' },
  department: { id: 'dept-04', name: 'Nhi khoa' },
  currentPatient: createQueueItem(4, 13, 'in_progress', 0, 'apt-0014'),
  waitingList: [
    createQueueItem(5, 15, 'called', 5, 'apt-0016', 2),
    createQueueItem(6, 22, 'waiting', 20, 'apt-0023'),
  ],
  completedCount: 3,
  averageWaitMinutes: 15,
};

// PK-106: BS. Vo Thanh Hung - TMH (on break)
const room106Queue: QueueRoom = {
  room: { id: 'room-06', name: 'Phong kham 106', code: 'PK-106' },
  doctor: { id: 'doc-05', fullName: 'BS. Vo Thanh Hung', title: 'PGS. TS', specialty: 'Tai Mui Hong' },
  department: { id: 'dept-05', name: 'Tai Mui Hong' },
  currentPatient: undefined,
  waitingList: [
    createQueueItem(3, 24, 'waiting', 10, 'apt-0025'),
    createQueueItem(4, 17, 'waiting', 20, 'apt-0018'),
  ],
  completedCount: 2,
  averageWaitMinutes: 20,
};

// PK-107: BS. Dao Minh Tuan - Da lieu
const room107Queue: QueueRoom = {
  room: { id: 'room-07', name: 'Phong kham 107', code: 'PK-107' },
  doctor: { id: 'doc-06', fullName: 'BS. Dao Minh Tuan', title: 'BS. CKI', specialty: 'Da lieu' },
  department: { id: 'dept-06', name: 'Da lieu' },
  currentPatient: createQueueItem(2, 17, 'in_progress', 0, 'apt-0018'),
  waitingList: [],
  completedCount: 1,
  averageWaitMinutes: 12,
};

// PK-108: BS. Hoang Viet Dung - Tim mach
const room108Queue: QueueRoom = {
  room: { id: 'room-08', name: 'Phong kham 108', code: 'PK-108' },
  doctor: { id: 'doc-07', fullName: 'BS. Hoang Viet Dung', title: 'TS. BS', specialty: 'Tim mach' },
  department: { id: 'dept-07', name: 'Tim mach' },
  currentPatient: createQueueItem(3, 20, 'in_progress', 0, 'apt-0021'),
  waitingList: [
    createQueueItem(4, 22, 'waiting', 15, 'apt-0023'),
  ],
  completedCount: 2,
  averageWaitMinutes: 30,
};

// PK-109: BS. Bui Thi Mai - Than kinh
const room109Queue: QueueRoom = {
  room: { id: 'room-09', name: 'Phong kham 109', code: 'PK-109' },
  doctor: { id: 'doc-08', fullName: 'BS. Bui Thi Mai', title: 'BS. CKII', specialty: 'Than kinh' },
  department: { id: 'dept-08', name: 'Than kinh' },
  currentPatient: createQueueItem(2, 22, 'in_progress', 0, 'apt-0023'),
  waitingList: [
    createQueueItem(3, 19, 'waiting', 10, 'apt-0020'),
  ],
  completedCount: 1,
  averageWaitMinutes: 28,
};

export const mockQueueRooms: QueueRoom[] = [
  room101Queue,
  room103Queue,
  room104Queue,
  room105Queue,
  room106Queue,
  room107Queue,
  room108Queue,
  room109Queue,
];

export function getQueueStats() {
  const totalWaiting = mockQueueRooms.reduce((sum, r) => sum + r.waitingList.filter((q) => q.status === 'waiting').length, 0);
  const totalInProgress = mockQueueRooms.filter((r) => r.currentPatient).length;
  const totalCompleted = mockQueueRooms.reduce((sum, r) => sum + r.completedCount, 0);
  const avgWait = mockQueueRooms.reduce((sum, r) => sum + r.averageWaitMinutes, 0) / mockQueueRooms.length;

  return {
    totalWaiting,
    totalInProgress,
    totalCompleted,
    averageWaitMinutes: Math.round(avgWait),
    totalRooms: mockQueueRooms.length,
  };
}
