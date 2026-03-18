import type { Doctor, Department, Room, DoctorSchedule } from '@/types/appointment';

// ============================================================
// Departments
// ============================================================

export const mockDepartments: Department[] = [
  { id: 'dept-01', name: 'Noi tong quat', code: 'NOI', color: '#1677ff' },
  { id: 'dept-02', name: 'Ngoai tong quat', code: 'NGOAI', color: '#52c41a' },
  { id: 'dept-03', name: 'San phu khoa', code: 'SAN', color: '#eb2f96' },
  { id: 'dept-04', name: 'Nhi khoa', code: 'NHI', color: '#faad14' },
  { id: 'dept-05', name: 'Tai Mui Hong', code: 'TMH', color: '#13c2c2' },
  { id: 'dept-06', name: 'Da lieu', code: 'DALIEU', color: '#722ed1' },
  { id: 'dept-07', name: 'Tim mach', code: 'TIM', color: '#cf1322' },
  { id: 'dept-08', name: 'Than kinh', code: 'TK', color: '#d46b08' },
];

// ============================================================
// Rooms
// ============================================================

export const mockRooms: Room[] = [
  { id: 'room-01', name: 'Phong kham 101', code: 'PK-101', departmentId: 'dept-01', floor: 1 },
  { id: 'room-02', name: 'Phong kham 102', code: 'PK-102', departmentId: 'dept-01', floor: 1 },
  { id: 'room-03', name: 'Phong kham 103', code: 'PK-103', departmentId: 'dept-02', floor: 1 },
  { id: 'room-04', name: 'Phong kham 104', code: 'PK-104', departmentId: 'dept-03', floor: 1 },
  { id: 'room-05', name: 'Phong kham 105', code: 'PK-105', departmentId: 'dept-04', floor: 1 },
  { id: 'room-06', name: 'Phong kham 106', code: 'PK-106', departmentId: 'dept-05', floor: 1 },
  { id: 'room-07', name: 'Phong kham 107', code: 'PK-107', departmentId: 'dept-06', floor: 1 },
  { id: 'room-08', name: 'Phong kham 108', code: 'PK-108', departmentId: 'dept-07', floor: 1 },
  { id: 'room-09', name: 'Phong kham 109', code: 'PK-109', departmentId: 'dept-08', floor: 1 },
  { id: 'room-10', name: 'Phong kham 110', code: 'PK-110', departmentId: 'dept-01', floor: 1 },
];

// ============================================================
// Doctors
// ============================================================

export const mockDoctors: Doctor[] = [
  {
    id: 'doc-01',
    fullName: 'BS. Tran Van Minh',
    title: 'BS. CKI',
    departmentId: 'dept-01',
    departmentName: 'Noi tong quat',
    specialty: 'Noi tong quat',
    roomId: 'room-01',
    roomName: 'PK-101',
    phone: '0901111001',
    email: 'minh.tran@hospital.vn',
    status: 'available',
  },
  {
    id: 'doc-02',
    fullName: 'BS. Nguyen Thi Lan',
    title: 'BS. CKII',
    departmentId: 'dept-02',
    departmentName: 'Ngoai tong quat',
    specialty: 'Ngoai tong quat',
    roomId: 'room-03',
    roomName: 'PK-103',
    phone: '0901111002',
    email: 'lan.nguyen@hospital.vn',
    status: 'in_consultation',
  },
  {
    id: 'doc-03',
    fullName: 'BS. Le Thi Huong',
    title: 'ThS. BS',
    departmentId: 'dept-03',
    departmentName: 'San phu khoa',
    specialty: 'San phu khoa',
    roomId: 'room-04',
    roomName: 'PK-104',
    phone: '0901111003',
    email: 'huong.le@hospital.vn',
    status: 'available',
  },
  {
    id: 'doc-04',
    fullName: 'BS. Pham Duc Anh',
    title: 'BS. CKI',
    departmentId: 'dept-04',
    departmentName: 'Nhi khoa',
    specialty: 'Nhi khoa',
    roomId: 'room-05',
    roomName: 'PK-105',
    phone: '0901111004',
    email: 'anh.pham@hospital.vn',
    status: 'available',
  },
  {
    id: 'doc-05',
    fullName: 'BS. Vo Thanh Hung',
    title: 'PGS. TS',
    departmentId: 'dept-05',
    departmentName: 'Tai Mui Hong',
    specialty: 'Tai Mui Hong',
    roomId: 'room-06',
    roomName: 'PK-106',
    phone: '0901111005',
    email: 'hung.vo@hospital.vn',
    status: 'on_break',
  },
  {
    id: 'doc-06',
    fullName: 'BS. Dao Minh Tuan',
    title: 'BS. CKI',
    departmentId: 'dept-06',
    departmentName: 'Da lieu',
    specialty: 'Da lieu',
    roomId: 'room-07',
    roomName: 'PK-107',
    phone: '0901111006',
    email: 'tuan.dao@hospital.vn',
    status: 'available',
  },
  {
    id: 'doc-07',
    fullName: 'BS. Hoang Viet Dung',
    title: 'TS. BS',
    departmentId: 'dept-07',
    departmentName: 'Tim mach',
    specialty: 'Tim mach',
    roomId: 'room-08',
    roomName: 'PK-108',
    phone: '0901111007',
    email: 'dung.hoang@hospital.vn',
    status: 'in_consultation',
  },
  {
    id: 'doc-08',
    fullName: 'BS. Bui Thi Mai',
    title: 'BS. CKII',
    departmentId: 'dept-08',
    departmentName: 'Than kinh',
    specialty: 'Than kinh',
    roomId: 'room-09',
    roomName: 'PK-109',
    phone: '0901111008',
    email: 'mai.bui@hospital.vn',
    status: 'available',
  },
  {
    id: 'doc-09',
    fullName: 'BS. Ly Quoc Bao',
    title: 'ThS. BS',
    departmentId: 'dept-01',
    departmentName: 'Noi tong quat',
    specialty: 'Noi tong quat',
    roomId: 'room-02',
    roomName: 'PK-102',
    phone: '0901111009',
    email: 'bao.ly@hospital.vn',
    status: 'available',
  },
  {
    id: 'doc-10',
    fullName: 'BS. Truong Ngoc Hanh',
    title: 'BS. CKI',
    departmentId: 'dept-01',
    departmentName: 'Noi tong quat',
    specialty: 'Noi tong quat',
    roomId: 'room-10',
    roomName: 'PK-110',
    phone: '0901111010',
    email: 'hanh.truong@hospital.vn',
    status: 'off_duty',
  },
];

// ============================================================
// Doctor Schedules
// ============================================================

export const mockDoctorSchedules: DoctorSchedule[] = mockDoctors.map((doc) => ({
  doctorId: doc.id,
  doctorName: doc.fullName,
  departmentName: doc.departmentName,
  specialty: doc.specialty,
  roomName: doc.roomName,
  weekSlots: [
    { day: 'mon', morning: true, afternoon: true },
    { day: 'tue', morning: true, afternoon: doc.id !== 'doc-05' },
    { day: 'wed', morning: true, afternoon: true },
    { day: 'thu', morning: doc.id !== 'doc-03', afternoon: true },
    { day: 'fri', morning: true, afternoon: true },
    { day: 'sat', morning: true, afternoon: false },
    { day: 'sun', morning: false, afternoon: false },
  ],
}));
