# Module 02: Lich hen & Xep lich — UX Design Specification

## Lich su phien ban

| Phien ban | Ngay | Tac gia | Mo ta |
|-----------|------|---------|-------|
| 1.0 | 2026-03-17 | UX-EMR Agent | Tao tai lieu thiet ke UI/UX lan dau |

---

## Muc luc

1. [Tong quan thiet ke](#1-tong-quan-thiet-ke)
2. [User Personas](#2-user-personas)
3. [Design System — Calendar-Specific Tokens](#3-design-system--calendar-specific-tokens)
4. [Layout Architecture](#4-layout-architecture)
5. [Screen Inventory](#5-screen-inventory)
6. [Wireframe Descriptions](#6-wireframe-descriptions)
7. [Component Specifications](#7-component-specifications)
8. [Interaction Patterns](#8-interaction-patterns)
9. [Real-time Updates](#9-real-time-updates)
10. [Responsive Design](#10-responsive-design)
11. [Accessibility — WCAG 2.1 AA](#11-accessibility--wcag-21-aa)
12. [Vietnamese Localization](#12-vietnamese-localization)
13. [Usability Testing Plan](#13-usability-testing-plan)

---

## 1. Tong quan thiet ke

### 1.1 Muc tieu thiet ke

Module Lich hen & Xep lich la **diem vao cua toan bo workflow lam sang**. Moi luot kham bat dau tu day. Do do, giao dien phai uu tien:

1. **Toc do** — Le tan xu ly 30-50 benh nhan/ngay, moi thao tac dat lich phai hoan thanh trong 60 giay
2. **Chinh xac** — Sai lich hen = benh nhan cho lau, bac si qua tai, ton that doanh thu
3. **Tong quan** — Manager/Director can nhin thay cong suat, tinh trang hang doi, KPI trong 5 giay
4. **Realtime** — Hang doi, trang thai bac si, slot kha dung phai cap nhat tuc thi

### 1.2 Nguyen tac thiet ke cot loi

| Nguyen tac | Mo ta | Ap dung |
|------------|-------|---------|
| Speed-first | Giam toi thieu so thao tac cho tac vu lap di lap lai | Dat lich <= 3 clicks sau khi chon benh nhan |
| Glanceable | Thong tin quan trong nhan biet ngay khong can doc chi tiet | Color coding trang thai, icon loai lich hen |
| Error prevention | Ngan loi truoc khi xay ra thay vi chi phat hien | Conflict detection realtime, slot validation |
| Context preservation | Khong mat du lieu, khong mat vi tri khi chuyen tab | Form state persisted, side panel thay vi navigate away |
| Progressive disclosure | Chi hien thi thong tin can thiet, expand khi can | Appointment card -> Detail panel -> Full modal |

### 1.3 Tech stack frontend

- **Framework**: Next.js 14 (App Router) + TypeScript strict
- **UI Library**: shadcn/ui + Tailwind CSS
- **Calendar Engine**: Custom calendar grid built on `date-fns` (vi locale) + Dnd Kit cho drag-and-drop
- **State Management**: Zustand (local state) + TanStack Query (server state)
- **Forms**: React Hook Form + Zod validation
- **Realtime**: WebSocket (native) hoac Socket.IO cho queue display
- **Charts**: Recharts cho dashboard analytics
- **i18n**: next-intl (vi + en)

---

## 2. User Personas

### 2.1 Le tan / Receptionist — Nguyen Thi Lan

| Thuoc tinh | Gia tri |
|-----------|---------|
| Tuoi | 25-35 |
| Kinh nghiem | 2-5 nam |
| Tech proficiency | Trung binh - Kha |
| Thiet bi chinh | Desktop workstation (1920x1080) |
| Thiet bi phu | Khong |

**Boi canh su dung**:
- Lam viec 8 tieng/ngay tai quay le tan
- Xu ly 30-50 benh nhan/ngay (dat lich, check-in, tra loi dien thoai)
- Bi gian doan lien tuc: dien thoai, benh nhan hoi, dong nghiep
- Dong thoi lam nhieu viec: nghe dien thoai + dat lich + check-in

**Diem dau (Pain Points)**:
- Phai chuyen qua nhieu man hinh de hoan thanh 1 tac vu
- Khong biet ngay slot nao con trong khi benh nhan goi dien thoai
- Nhap sai gio hen do giao dien khong ro rang
- Quen thong bao cho benh nhan khi doi/huy lich

**Nhu cau thiet ke**:
- Dat lich nhanh trong 60 giay (tu tim benh nhan -> chon slot -> xac nhan)
- Nhin thay slot kha dung ngay tren calendar khong can chuyen trang
- Keyboard shortcuts cho cac tac vu thuong xuyen
- Thong bao tu dong (SMS/email) khong can thao tac them

**Thanh cong do bang**:
- Task completion time: Dat lich <= 60s, Check-in <= 20s
- Error rate: < 1% sai gio/ngay hen

---

### 2.2 Bac si — Tran Van Minh, BS. CKI Noi tong quat

| Thuoc tinh | Gia tri |
|-----------|---------|
| Tuoi | 40-55 |
| Kinh nghiem | 15+ nam |
| Tech proficiency | Trung binh |
| Thiet bi chinh | Desktop trong phong kham |
| Thiet bi phu | Tablet khi round |

**Boi canh su dung**:
- Kham 20-30 benh nhan/ngay
- Can xem lich hen cua minh de biet benh nhan tiep theo la ai
- Thay doi trang thai: bat dau kham, ket thuc kham
- Doi khi can dang ky nghi phep, xem lich tuan/thang

**Diem dau**:
- Khong biet benh nhan tiep theo la ai cho den khi dieu duong goi
- Khong kiem soat duoc so luong benh nhan trong ngay
- Lich lam viec bi thay doi ma khong duoc thong bao

**Nhu cau thiet ke**:
- Dashboard don gian: benh nhan tiep theo, tong so con lai, thoi gian uoc tinh
- 1-click de chuyen trang thai lich hen (bat dau kham / ket thuc kham)
- Xem lich tuan/thang de lap ke hoach
- Thong bao khi lich bi thay doi

---

### 2.3 Quan ly phong kham — Le Hoang Nam

| Thuoc tinh | Gia tri |
|-----------|---------|
| Tuoi | 35-50 |
| Kinh nghiem | 10+ nam |
| Tech proficiency | Kha |
| Thiet bi chinh | Desktop + Laptop |
| Thiet bi phu | Mobile (xem bao cao) |

**Boi canh su dung**:
- Theo doi cong suat phong kham hang ngay
- Cau hinh lich bac si, slot, ngay le
- Xem bao cao tuan/thang
- Xu ly tinh huong: bac si nghi dot xuat, qua tai

**Diem dau**:
- Khong co cai nhin tong quan ve cong suat thuc te vs ke hoach
- Kho phat hien bac si nao dang qua tai, bac si nao con trong
- Bao cao thu cong, mat thoi gian tong hop

**Nhu cau thiet ke**:
- Dashboard KPI: cong suat, no-show rate, thoi gian cho TB
- Heatmap cong suat theo gio/bac si
- Canh bao chu dong: cong suat dat 80%, benh nhan cho > 30 phut
- Bao cao xuat 1-click (PDF/Excel)

---

### 2.4 Benh nhan — Nguyen Van A (Persona tham khao — giao dien Module 12)

| Thuoc tinh | Gia tri |
|-----------|---------|
| Tuoi | 30-65 |
| Tech proficiency | Thap - Trung binh |
| Thiet bi | Smartphone (Android/iOS) |

**Lien quan den Module 02**: Benh nhan tuong tac gian tiep qua Patient Portal (Module 12). Tuy nhien, man hinh **goi so hien thi (queue display)** va **kiosk check-in** trong Module 02 can thiet ke huong benh nhan.

---

## 3. Design System — Calendar-Specific Tokens

### 3.1 Calendar Color System

Ke thua tu EMR Design System chung, bo sung tokens rieng cho scheduling:

```css
:root {
  /* === APPOINTMENT STATUS COLORS === */
  /* Moi trang thai co 3 variants: text, background, border */

  /* Proposed — xam nhat */
  --apt-proposed: #6B7280;
  --apt-proposed-bg: #F3F4F6;
  --apt-proposed-border: #D1D5DB;

  /* Pending — tim nhat */
  --apt-pending: #7C3AED;
  --apt-pending-bg: #F5F3FF;
  --apt-pending-border: #C4B5FD;

  /* Booked — xanh duong */
  --apt-booked: #2563EB;
  --apt-booked-bg: #EFF6FF;
  --apt-booked-border: #93C5FD;

  /* Confirmed — xanh la dam */
  --apt-confirmed: #16A34A;
  --apt-confirmed-bg: #F0FDF4;
  --apt-confirmed-border: #86EFAC;

  /* Arrived — xanh ngoc */
  --apt-arrived: #0891B2;
  --apt-arrived-bg: #ECFEFF;
  --apt-arrived-border: #67E8F9;

  /* In Consultation — xanh duong dam */
  --apt-in-consultation: #1D4ED8;
  --apt-in-consultation-bg: #DBEAFE;
  --apt-in-consultation-border: #60A5FA;

  /* Fulfilled — xam */
  --apt-fulfilled: #6B7280;
  --apt-fulfilled-bg: #F9FAFB;
  --apt-fulfilled-border: #E5E7EB;

  /* Cancelled — do */
  --apt-cancelled: #DC2626;
  --apt-cancelled-bg: #FEF2F2;
  --apt-cancelled-border: #FCA5A5;

  /* No-show — cam dam */
  --apt-noshow: #EA580C;
  --apt-noshow-bg: #FFF7ED;
  --apt-noshow-border: #FDBA74;

  /* === APPOINTMENT TYPE COLORS === */
  --type-new-visit: #2563EB;       /* Kham moi — xanh duong */
  --type-follow-up: #16A34A;       /* Tai kham — xanh la */
  --type-emergency: #DC2626;       /* Cap cuu — do */
  --type-consultation: #7C3AED;    /* Tu van — tim */
  --type-telemedicine: #0891B2;    /* Kham tu xa — xanh ngoc */
  --type-procedure: #CA8A04;       /* Thu thuat — vang dam */
  --type-health-check: #059669;    /* Kham suc khoe — xanh luc */
  --type-vaccination: #EC4899;     /* Tiem chung — hong */

  /* === SLOT STATUS === */
  --slot-free: #16A34A;
  --slot-free-bg: #F0FDF4;
  --slot-busy: #6B7280;
  --slot-busy-bg: #F3F4F6;
  --slot-blocked: #DC2626;
  --slot-blocked-bg: #FEF2F2;
  --slot-tentative: #CA8A04;
  --slot-tentative-bg: #FEFCE8;

  /* === QUEUE STATUS === */
  --queue-waiting: #CA8A04;
  --queue-called: #2563EB;
  --queue-in-progress: #16A34A;
  --queue-completed: #6B7280;
  --queue-skipped: #DC2626;

  /* === PRACTITIONER STATUS === */
  --dr-available: #16A34A;
  --dr-in-consultation: #2563EB;
  --dr-on-break: #CA8A04;
  --dr-on-leave: #6B7280;
  --dr-off-duty: #9CA3AF;

  /* === CALENDAR-SPECIFIC SPACING === */
  --cal-hour-height: 60px;        /* Chieu cao 1 gio tren day/week view */
  --cal-slot-min-height: 24px;    /* Chieu cao toi thieu cua 1 slot */
  --cal-sidebar-width: 280px;     /* Chieu rong sidebar filter */
  --cal-time-gutter: 56px;        /* Chieu rong cot gio (07:00, 08:00...) */
  --cal-day-header-height: 48px;  /* Chieu cao header ngay */
  --cal-month-cell-min-h: 100px;  /* Chieu cao toi thieu cell month view */

  /* === CALENDAR TYPOGRAPHY === */
  --cal-time-label: 0.75rem;      /* 12px — nhan gio tren timeline */
  --cal-event-title: 0.8125rem;   /* 13px — ten benh nhan tren calendar event */
  --cal-event-subtitle: 0.6875rem; /* 11px — thong tin phu tren event */
  --cal-day-number: 0.875rem;     /* 14px — so ngay tren month view */
  --cal-day-number-today: 1rem;   /* 16px — so ngay hom nay (bold) */

  /* === QUEUE DISPLAY (TV/Patient-facing) === */
  --queue-number-size: 5rem;      /* 80px — so thu tu hien thi lon */
  --queue-name-size: 2.5rem;      /* 40px — ten benh nhan */
  --queue-room-size: 1.5rem;      /* 24px — ten phong kham */

  /* === TRANSITIONS === */
  --cal-drag-transition: 200ms cubic-bezier(0.2, 0, 0, 1);
  --cal-view-transition: 300ms ease-in-out;
  --queue-update-transition: 500ms ease;
}

/* Dark Mode overrides cho scheduling */
[data-theme="dark"] {
  --apt-booked: #60A5FA;
  --apt-booked-bg: #1E3A5F;
  --apt-booked-border: #2563EB;

  --apt-confirmed: #4ADE80;
  --apt-confirmed-bg: #14532D;
  --apt-confirmed-border: #16A34A;

  --apt-cancelled: #F87171;
  --apt-cancelled-bg: #450A0A;
  --apt-cancelled-border: #DC2626;

  --slot-free: #4ADE80;
  --slot-free-bg: #14532D;
  --slot-busy: #9CA3AF;
  --slot-busy-bg: #374151;
}
```

### 3.2 Icon System cho Scheduling

| Icon | Su dung | Library |
|------|---------|---------|
| `Calendar` | Calendar view, dat lich | lucide-react |
| `CalendarDays` | Week/month view | lucide-react |
| `CalendarClock` | Slot management | lucide-react |
| `Clock` | Thoi gian cho, thoi luong | lucide-react |
| `UserCheck` | Check-in | lucide-react |
| `UserX` | No-show | lucide-react |
| `Users` | Hang doi | lucide-react |
| `Stethoscope` | Dang kham | lucide-react |
| `Video` | Telemedicine | lucide-react |
| `AlertTriangle` | Canh bao xung dot | lucide-react |
| `Phone` | Goi so / lien he | lucide-react |
| `Bell` | Nhac hen | lucide-react |
| `Repeat` | Lich dinh ky | lucide-react |
| `GripVertical` | Drag handle (doi lich) | lucide-react |
| `QrCode` | Quet QR check-in | lucide-react |
| `MapPin` | Co so / location | lucide-react |
| `ArrowLeftRight` | Doi lich | lucide-react |
| `Ban` | Huy lich | lucide-react |
| `CheckCircle2` | Xac nhan / hoan thanh | lucide-react |
| `CircleDot` | Trang thai bac si | lucide-react |

### 3.3 Tailwind CSS Utility Classes (Scheduling-specific)

```css
/* Them vao tailwind.config.ts */
module.exports = {
  theme: {
    extend: {
      gridTemplateRows: {
        'cal-hours': 'repeat(14, var(--cal-hour-height))', /* 7:00 -> 21:00 */
      },
      gridTemplateColumns: {
        'cal-week': 'var(--cal-time-gutter) repeat(7, 1fr)',
        'cal-day': 'var(--cal-time-gutter) 1fr',
      },
      height: {
        'slot-15': 'calc(var(--cal-hour-height) / 4)',   /* 15 phut */
        'slot-20': 'calc(var(--cal-hour-height) / 3)',   /* 20 phut */
        'slot-30': 'calc(var(--cal-hour-height) / 2)',   /* 30 phut */
        'slot-60': 'var(--cal-hour-height)',              /* 60 phut */
      },
      animation: {
        'queue-pulse': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'slot-highlight': 'highlight 1s ease-out',
      },
    },
  },
}
```

---

## 4. Layout Architecture

### 4.1 Scheduling Workspace — Desktop (1280px+)

```
+------------------------------------------------------------------+
| [App Shell — Top Navigation Bar]                                  |
| Logo | Patient Banner (if selected) | Search | Notifications | User|
+------------------------------------------------------------------+
| [Module Nav]  |  [Main Content Area]                              |
|               |                                                    |
| Lich hen      |  +----------------------------------------------+ |
|  > Dashboard  |  | [Toolbar]                                     | |
|  > Calendar   |  | View: Day|Week|Month | Filters | + Dat lich  | |
|  > Danh sach  |  +----------------------------------------------+ |
|  > Check-in   |  |                                                | |
|  > Hang doi   |  |  [Calendar / List / Dashboard Content]        | |
|               |  |                                                | |
| Cau hinh      |  |                                                | |
|  > Lich BS    |  |                                                | |
|  > Slot       |  |                                                | |
|  > Loai hen   |  |                                                | |
|  > Cong suat  |  |                                                | |
|               |  |                                                | |
| Bao cao       |  +----------------------------------------------+ |
|  > Phan tich  |  | [Side Panel — Appointment Detail / Form]      | |
|  > Xuat BC    |  | (Slides in from right, 400px width)           | |
|               |  +----------------------------------------------+ |
+------------------------------------------------------------------+
```

**Giai thich**:
- **Module Nav** (ben trai, 220px): Nhom chuc nang theo vai tro. Le tan thay: Dashboard, Calendar, Check-in, Hang doi. Manager thay them: Cau hinh, Bao cao.
- **Main Content Area** (trung tam): Thay doi tuy theo muc dang chon. Toolbar luon o tren.
- **Side Panel** (ben phai, 400px): Mo khi click vao 1 lich hen hoac bam "+ Dat lich". Khong navigate away khoi calendar/list. Giup giu context.

### 4.2 Pattern: Side Panel thay vi Full Page Navigation

Ly do chon Side Panel cho cac thao tac nhu xem chi tiet, dat lich nhanh:

1. **Context preservation**: Le tan van nhin thay calendar/list khi thao tac
2. **Speed**: Khong can load trang moi, giam perceived latency
3. **Multi-tasking**: Co the so sanh slot khi dat lich
4. **Familiar**: Giong Google Calendar, Outlook — it can hoc lai

Side Panel co 3 che do:
- **View mode**: Xem chi tiet lich hen (read-only)
- **Edit mode**: Chinh sua lich hen (form)
- **Create mode**: Dat lich hen moi (form)

Khi can nhap lieu phuc tap (dat lich co nhieu buoc), chuyen sang **Full Modal** (overlay 80% viewport).

### 4.3 Tablet Layout — Check-in Kiosk Mode (768px - 1279px)

```
+------------------------------------------+
| [Simplified Header]                       |
| Logo phong kham | Ngay gio | Mode toggle |
+------------------------------------------+
|                                           |
|  [Search / QR Scan]                       |
|  +-----------+  +----------------------+  |
|  | QR Camera |  | Tim benh nhan        |  |
|  |           |  | [__________________] |  |
|  +-----------+  +----------------------+  |
|                                           |
|  [Ket qua tim kiem / Danh sach hen hom nay]|
|  +--------------------------------------+ |
|  | 09:00 | Nguyen Van A | BS. Minh | BK | |
|  | 09:30 | Tran Thi B   | BS. Minh | TK | |
|  | 10:00 | Le Van C     | BS. Hoa  | BM | |
|  +--------------------------------------+ |
|                                           |
|  [Patient Info + Check-in Button]          |
|  +--------------------------------------+ |
|  | Ten: Nguyen Van A    Ma: BN-00123    | |
|  | [!] Di ung: Penicillin               | |
|  | BHYT: Hop le den 31/12/2026          | |
|  |                                       | |
|  |  [===== CHECK-IN =====]  (large btn) | |
|  +--------------------------------------+ |
+------------------------------------------+
```

### 4.4 Queue Display — TV Mode (Full screen, patient-facing)

```
+----------------------------------------------------------+
| [Header — Clinic branding]                                |
| Logo | Ten phong kham | Ngay: 17/03/2026                 |
+----------------------------------------------------------+
|                                                           |
|  +-----------------------------------------------------+ |
|  |                 MOI VAO PHONG KHAM                   | |
|  |                                                       | |
|  |           So:  042                                    | |
|  |           Ho ten: NGUYEN VAN A                        | |
|  |           Phong: 301 - BS. Tran Van Minh              | |
|  +-----------------------------------------------------+ |
|                                                           |
|  DANG CHO:                                               |
|  +--------+--------+--------+--------+--------+          |
|  |  043   |  044   |  045   |  046   |  047   |          |
|  +--------+--------+--------+--------+--------+          |
|                                                           |
|  Thoi gian cho uoc tinh: ~15 phut                        |
+----------------------------------------------------------+
```

---

## 5. Screen Inventory

### 5.1 Danh sach man hinh theo vai tro

| # | Man hinh | URL Route | Features lien quan | Actors | MVP |
|---|----------|-----------|-------------------|--------|-----|
| S01 | Dashboard lich hen | `/scheduling/dashboard` | F27 | Receptionist, Manager, Director | Co |
| S02 | Calendar — Day View | `/scheduling/calendar?view=day` | F18 | Receptionist, Doctor, Manager | Co |
| S03 | Calendar — Week View | `/scheduling/calendar?view=week` | F18 | Receptionist, Doctor, Manager | Co |
| S04 | Calendar — Month View | `/scheduling/calendar?view=month` | F18 | Receptionist, Manager | Co |
| S05 | Danh sach lich hen (List View) | `/scheduling/appointments` | F03, F28 | Receptionist, Manager | Co |
| S06 | Form dat lich hen (Side Panel) | `/scheduling/calendar` + side panel | F03, F20, F22, F23 | Receptionist, Doctor | Co |
| S07 | Form dat lich hen (Full Modal) | `/scheduling/appointments/new` | F03, F12, F13, F26 | Receptionist | Co |
| S08 | Chi tiet lich hen (Side Panel) | `/scheduling/calendar` + side panel | F21, F28 | All | Co |
| S09 | Check-in benh nhan | `/scheduling/check-in` | F15 | Receptionist, Nurse | Co |
| S10 | Check-out benh nhan | `/scheduling/check-out` | F16 | Receptionist, Nurse | Co |
| S11 | Quan ly hang doi — Staff View | `/scheduling/queue` | F10 | Receptionist, Nurse | Co |
| S12 | Hang doi — TV Display | `/scheduling/queue/display` | F10 | Patient (xem) | Co |
| S13 | Quan ly lich bac si | `/scheduling/settings/schedules` | F01 | Admin, Manager | Co |
| S14 | Quan ly lich phong kham | `/scheduling/settings/locations` | F02 | Admin, Manager | Co |
| S15 | Quan ly slot | `/scheduling/settings/slots` | F19 | Admin, Manager | Co |
| S16 | Cau hinh loai lich hen | `/scheduling/settings/types` | F22, F23 | Admin | Co |
| S17 | Cau hinh cong suat | `/scheduling/settings/capacity` | F29 | Admin, Manager | Co |
| S18 | Danh sach cho (Waitlist) | `/scheduling/waitlist` | F08 | Receptionist | Co |
| S19 | Tinh trang bac si | `/scheduling/practitioners` | F11 | Receptionist, Nurse | Co |
| S20 | Phan tich lich hen | `/scheduling/analytics` | F17 | Manager, Director | Co |
| S21 | Bao cao lich hen | `/scheduling/reports` | F30 | Manager, Director | Co |
| S22 | Dat lich dinh ky | `/scheduling/appointments/recurring` | F13 | Doctor, Receptionist | Khong |
| S23 | Dat lich nhieu bac si | `/scheduling/appointments/group` | F26 | Receptionist | Khong |
| S24 | Hen kham tu xa | `/scheduling/appointments/telemedicine` | F25 | Receptionist, Doctor | Khong |
| S25 | Cau hinh nhac hen | `/scheduling/settings/reminders` | F06, F07 | Admin | Khong |
| S26 | Kiosk Check-in (Tablet) | `/scheduling/kiosk` | F15 | Patient (tu check-in) | Khong |

### 5.2 Man hinh uu tien cho MVP

Theo Sprint Plan Phase 1 (Sprint 3-5), cac man hinh MVP can hoan thanh:

**Sprint 3**: S02, S03, S05, S06, S13, S14, S15
**Sprint 4**: S01, S07, S09, S10, S11, S12, S16, S17
**Sprint 5**: S04, S08, S18, S19, S20, S21

---

## 6. Wireframe Descriptions

### 6.1 S01 — Dashboard lich hen

**Muc dich**: Tong quan tuc thoi ve tinh trang lich hen trong ngay. Day la man hinh mac dinh khi le tan mo module Scheduling.

**Layout**: Full-width, chia thanh 3 khu vuc doc (top -> middle -> bottom).

#### Khu vuc 1 — Summary Cards (top)

**Vi tri**: Top, full-width, 1 row.
**Cau truc**: 7 cards ngang hang, chia deu chieu rong. Tren mobile: 2 rows (4 + 3) hoac scrollable horizontal.

| Card | Nhan | Gia tri | Icon | Mau | Ghi chu |
|------|------|---------|------|-----|---------|
| 1 | Tong lich hen | 48 | `Calendar` | `--text-primary` | So tong tat ca trang thai |
| 2 | Da check-in | 22 | `UserCheck` | `--apt-arrived` | Trang thai arrived + in_consultation |
| 3 | Dang cho | 8 | `Clock` | `--queue-waiting` | Trang thai waiting trong queue |
| 4 | Dang kham | 5 | `Stethoscope` | `--apt-in-consultation` | Trang thai in_consultation |
| 5 | Da kham xong | 15 | `CheckCircle2` | `--apt-fulfilled` | Trang thai fulfilled |
| 6 | Huy / No-show | 3 | `UserX` | `--apt-cancelled` | cancelled + noshow |
| 7 | Cho TB | 12 phut | `Clock` | Tu dong: xanh (<15'), vang (15-30'), do (>30') | Tinh realtime |

Moi card co:
- So lon (font `--text-3xl`, bold) o giua
- Nhan phia duoi (font `--text-sm`, mau `--text-secondary`)
- Icon nho goc trai-tren
- So sanh voi hom qua: mui ten len/xuong + phan tram thay doi
- Click vao card -> filter danh sach phia duoi theo trang thai tuong ung

#### Khu vuc 2 — Danh sach lich hen sap toi (middle, chiem 60% chieu cao)

**Vi tri**: Giua, full-width.
**Component**: Data table (shadcn/ui `Table`) voi toolbar filter.

**Toolbar (tren table)**:
- Filter chips: `Tat ca bac si` (dropdown multi-select) | `Tat ca phong kham` (dropdown) | `Tat ca trang thai` (dropdown multi-select)
- Search box: Tim nhanh theo ten benh nhan, ma BN
- Toggle: "Chi hien thi sap toi" (mac dinh bat) — loc 2 gio toi
- Nut "+ Dat lich" (primary button, goc phai)

**Columns table**:

| # | Column | Width | Sortable | Noi dung |
|---|--------|-------|----------|----------|
| 1 | Gio hen | 80px | Co | Format: `09:00` (bold). Neu qua gio: mau do |
| 2 | Benh nhan | 200px | Co | Ten + Ma BN. Row 2: Tuoi/Gioi. Icon canh bao neu co di ung/no-show history |
| 3 | Bac si | 160px | Co | Ten bac si + Chuyen khoa (mau nhat) |
| 4 | Loai | 100px | Co | Badge voi mau theo appointment type. VD: `Kham moi` (xanh duong), `Tai kham` (xanh la) |
| 5 | Trang thai | 120px | Co | Badge voi mau theo status. VD: `Da xac nhan` (xanh la), `Cho xac nhan` (tim) |
| 6 | Ghi chu | 150px | Khong | Truncated 50 ky tu, tooltip full text. Icon ghim neu co ghi chu dac biet |
| 7 | Thao tac | 160px | Khong | Button group: `Check-in` (primary, chi hien khi chua check-in) | `...` (dropdown: Doi lich, Huy, Goi so) |

**Row behavior**:
- Click row -> mo Side Panel chi tiet lich hen (S08)
- Hover row -> highlight nhe
- Row bac si dang kham (in_consultation) co left border mau xanh duong 3px
- Row benh nhan dang cho > 30 phut co background vang nhat (canh bao)

**Pagination**: Infinite scroll hoac pagination 20 items/page.

#### Khu vuc 3 — Mini Charts (bottom, 2 columns)

**Vi tri**: Bottom, chia doi man hinh.

**Chart trai — Lich hen theo gio** (Bar Chart):
- X-axis: Gio (7, 8, 9, ... 20, 21)
- Y-axis: So lich hen
- Mau: Gradient xanh duong. Bar gio hien tai co vien dam hon
- Tooltip: "09:00 - 10:00: 8 lich hen (5 da kham, 2 dang cho, 1 huy)"
- Muc dich: Nhin thay peak hours ngay

**Chart phai — Phan bo loai lich hen** (Donut Chart):
- Segments: Kham moi, Tai kham, Cap cuu, Tu van, Telemedicine, Khac
- Mau theo `--type-*` tokens
- Hien thi so va % cho segment lon nhat
- Center label: Tong so lich hen

---

### 6.2 S02/S03/S04 — Calendar Views (Day / Week / Month)

**Muc dich**: Hien thi lich hen truc quan theo thoi gian. Day la man hinh chinh cua le tan va bac si.

#### Layout chung cho Calendar

```
+---[Sidebar 280px]---+---[Calendar Area]------------------------+
|                      |                                           |
| [Mini Calendar]      | [Toolbar]                                |
| [=== Thang 3/2026 ===] | < 17/03/2026 > | Ngay | Tuan | Thang | + Dat lich |
| CN T2 T3 T4 T5 T6 T7| [Filter chips: BS, Phong kham, Loai hen] |
|        1  2  3  4  5 | +-----------------------------------------+
|  6  7  8  9 10 11 12 | |                                         |
| 13 14 15 16 >17< 18 19| |  [Calendar Grid]                       |
| 20 21 22 23 24 25 26 | |                                         |
| 27 28 29 30 31       | |                                         |
|                      | |                                         |
| [Filter Panel]       | |                                         |
| Bac si:              | |                                         |
| [x] BS. Tran Minh    | |                                         |
| [x] BS. Le Hoa       | |                                         |
| [ ] BS. Nguyen Tuan  | |                                         |
|                      | |                                         |
| Phong kham:          | |                                         |
| [x] PK Noi tong quat| |                                         |
| [x] PK Mat           | |                                         |
|                      | |                                         |
| [Legend]             | |                                         |
| * Xanh la = Confirmed| |                                         |
| * Xanh duong = Booked| |                                         |
| * Vang = Pending     | |                                         |
| * Do = Cancelled     | |                                         |
| * Cam = No-show      | |                                         |
+----------------------+-+                                         |
```

#### S02 — Day View

**Calendar Grid**:

```
Time    | BS. Tran Minh              | BS. Le Hoa
--------+----------------------------+---------------------------
07:00   |                            |
07:30   |                            |
08:00   | [Nguyen Van A - Kham moi]  | [Tran Thi B - Tai kham]
        | 08:00-08:30 | Confirmed    | 08:00-08:15 | Booked
08:30   | [Le Van C - Tu van]        |
        | 08:30-09:00 | Booked       | [SLOT TRONG]
09:00   | [SLOT TRONG]               | [Pham Thi D - Kham moi]
        |                            | 09:00-09:30 | Arrived
09:30   | [BLOCKED - Hop khoa]       |
        | 09:30-10:00 | blocked      | [SLOT TRONG]
10:00   | ...                        | ...
```

**Chi tiet Calendar Event (Appointment Block)**:

Moi appointment hien thi nhu 1 block tren calendar:
- **Chieu cao**: Ty le voi thoi luong (30 phut = `--slot-30`)
- **Mau nen**: Theo trang thai (`--apt-*-bg`)
- **Vien trai 3px**: Mau dam theo trang thai (`--apt-*`)
- **Noi dung hien thi** (phu thuoc chieu cao):
  - >= 30 phut: Ten BN (bold) + Loai hen (badge) + Gio
  - 15-29 phut: Ten BN (bold) + Gio
  - < 15 phut: Chi Ten BN (truncated)
- **Hover**: Tooltip hien thi day du thong tin + quick action buttons
- **Click**: Mo Side Panel chi tiet (S08)
- **Drag handle**: Xuat hien khi hover, cho phep drag de doi gio

**Slot trong**:
- Hien thi bang duong nen nhat voi border dashed
- Click -> mo form dat lich nhanh (Side Panel S06, pre-fill thoi gian + bac si)

**Current time indicator**: Duong ngang mau do voi dot o dau, tu dong scroll toi vi tri hien tai khi load.

**Multi-doctor view** (khi chon nhieu bac si):
- Moi bac si la 1 cot (side-by-side)
- Header cot: Ten bac si + Trang thai (badge mau) + So benh nhan con lai
- Toi da 5 cot hien thi dong thoi (scroll ngang neu nhieu hon)

#### S03 — Week View

**Calendar Grid**: 7 cot (Thu Hai -> Chu Nhat), moi cot la timeline nhu Day View nhung thu hep.

- **Header row**: `T2 17/03` | `T3 18/03` | ... | `CN 23/03`. Ngay hom nay highlight (background nhat, font bold)
- **Appointment blocks**: Giong Day View nhung compact hon (chi hien ten BN)
- **Hover**: Tooltip day du thong tin
- **Chon nhieu bac si**: Moi bac si hien thi bang stripe mau khac nhau tren cung 1 cot (stacked), hoac switch sang tab rieng tung bac si
- **Click vao ngay header**: Chuyen sang Day View cho ngay do
- **Click vao slot trong**: Mo form dat lich

#### S04 — Month View

**Calendar Grid**: 7 cot x 5-6 hang, moi cell la 1 ngay.

**Noi dung moi cell**:
- **So ngay** (goc trai-tren, bold neu hom nay)
- **So lich hen** tong: `12 lich hen` (font nho, mau xam)
- **Dot mau** (max 5 dot): Moi dot = 1 loai lich hen, mau theo `--type-*`
- **Overflow indicator**: `+8 khac` (click de xem)
- **Ngay nghi le/phong kham dong**: Background xam nhat, text "Nghi le" mau do

**Click vao cell**: Chuyen sang Day View cho ngay do.
**Hover vao cell**: Popup nho hien thi danh sach 5 lich hen dau + "Xem them".

---

### 6.3 S06 — Form dat lich hen (Side Panel)

**Muc dich**: Dat lich hen nhanh tu calendar. Thiet ke cho toc do — le tan co the hoan thanh trong 60 giay.

**Trigger**: Click "+ Dat lich" hoac click vao slot trong tren calendar.

**Side Panel**: Truot vao tu phai, width 440px, co shadow va overlay nhe phia trai.

**Form Layout** (Single scrollable form, khong multi-step):

```
+--[Side Panel Header]-----------------------------------+
| Dat lich hen moi                            [X] Close  |
+--------------------------------------------------------+
|                                                         |
| BENH NHAN *                                             |
| [Tim benh nhan: ten, ma BN, CCCD, SDT        ] [Scan] |
| +-- Ket qua dropdown --+                               |
| | Nguyen Van A (BN-00123) - Nam, 45 tuoi      |        |
| | Tran Thi B (BN-00456) - Nu, 32 tuoi         |        |
| +-------------------+  [+ Dang ky moi]                  |
|                                                         |
| [!] Canh bao: Di ung Penicillin              (do)      |
| [!] Benh nhan da no-show 2 lan               (vang)    |
|                                                         |
| ---- divider ----                                       |
|                                                         |
| DICH VU                                                 |
| Loai lich hen *    [Dropdown: Kham moi        v]       |
| Chuyen khoa        [Dropdown: Noi tong quat   v]       |
|                                                         |
| BAC SI *                                                |
| [Dropdown: BS. Tran Van Minh                  v]       |
|   Trang thai: Dang kham (xanh duong dot)               |
|   Hom nay: 18/25 benh nhan (72%)                       |
|                                                         |
| CO SO *           [Dropdown: CS Chinh - 123 Nguyen Hue] |
|   (Chi hien thi neu multi-location)                     |
|                                                         |
| ---- divider ----                                       |
|                                                         |
| THOI GIAN                                               |
| Ngay hen *         [Date picker: 17/03/2026   v]       |
| Thoi luong         [30 phut] (auto tu loai lich hen)   |
|                                                         |
| Chon khung gio * (Grid cac slot kha dung):              |
| +------+------+------+------+------+------+            |
| |08:00 |08:30 |09:00 |09:30 |10:00 |10:30 |            |
| |trong |trong |trong |  da  | trong|  da  |            |
| |      |      |      |  dat |      |  dat |            |
| +------+------+------+------+------+------+            |
| |11:00 |11:30 |13:00 |13:30 |14:00 |14:30 |            |
| |khoa  |trong |trong |trong |trong |trong |            |
| |      |      |      |      |      |      |            |
| +------+------+------+------+------+------+            |
|                                                         |
| [!] Xung dot: Benh nhan da co hen 10:00 BS. Hoa (warn) |
|                                                         |
| ---- divider ----                                       |
|                                                         |
| THONG TIN BO SUNG                                       |
| Ly do kham *       [Textarea: Dau dau, chong mat ...   |
|                     2 tuan nay                     ]    |
| Ghi chu noi bo     [Textarea: optional            ]    |
| Huong dan BN       [Textarea: optional            ]    |
|                                                         |
| [x] Gui nhac hen SMS    [ ] Gui nhac hen Email         |
|                                                         |
| ---- divider ----                                       |
|                                                         |
| [      Huy bo      ]  [====== Dat lich ======]         |
|  (secondary)            (primary, full-width)           |
+--------------------------------------------------------+
```

**Interaction chi tiet**:

1. **Tim benh nhan**:
   - Debounced search (300ms) khi go >= 2 ky tu
   - Ket qua hien thi trong dropdown overlay, max 5 ket qua
   - Moi ket qua: Avatar + Ten + Ma BN + Tuoi/Gioi + SDT
   - Click chon -> hien thi canh bao neu co (di ung, no-show)
   - Nut `[Scan]`: Mo camera quet QR benh nhan (su dung `navigator.mediaDevices`)
   - Nut `[+ Dang ky moi]`: Mo modal dang ky benh nhan (M1), sau khi dang ky tu dong dien vao

2. **Chon loai lich hen**:
   - Dropdown voi icon + mau theo `--type-*`
   - Khi chon -> tu dong cap nhat thoi luong kham (F23)
   - Khi chon -> tu dong loc bac si theo chuyen khoa lien quan

3. **Chon bac si**:
   - Dropdown hien thi: Ten + Chuyen khoa + Trang thai hien tai (dot mau) + So benh nhan hom nay/tong
   - Bac si dang nghi phep: hien thi xam, khong chon duoc, tooltip "Nghi phep"
   - Bac si dat cong suat: hien thi canh bao vang "Dat 90% cong suat"

4. **Slot grid**:
   - Chi hien thi sau khi chon bac si + ngay
   - Loading skeleton 200ms khi fetch API `/v1/appointments/availability`
   - Slot trong: background `--slot-free-bg`, border `--slot-free`, text mau dam, clickable
   - Slot da dat: background `--slot-busy-bg`, text gach ngang, khong click duoc
   - Slot bi khoa: background `--slot-blocked-bg`, icon khoa, tooltip ly do
   - Slot dang chon: background `--apt-booked-bg`, border 2px `--apt-booked`, check icon
   - Hover slot trong: border chuyen sang dam hon

5. **Conflict detection (F20)**:
   - Chay realtime khi chon slot (API `POST /v1/appointments/conflicts/check`)
   - Error (khong cho phep): Banner do phia tren nut "Dat lich", nut "Dat lich" bi disable
   - Warning (cho phep nhung canh bao): Banner vang, nut "Dat lich" van active nhung co text "Dat lich (co xung dot)"

6. **Submit**:
   - Nut "Dat lich": Loading spinner khi submit
   - Thanh cong: Toast notification "Da dat lich thanh cong" (xanh la), side panel tu dong dong, calendar refresh
   - Loi: Inline error messages tren tung truong, toast notification do

**Keyboard shortcuts** (Power user):
- `Ctrl+N` hoac `N`: Mo form dat lich moi
- `Tab`: Chuyen giua cac truong
- `Enter` tren slot: Chon slot
- `Ctrl+Enter`: Submit form
- `Escape`: Dong side panel

---

### 6.4 S07 — Form dat lich hen (Full Modal)

**Muc dich**: Dung cho cac truong hop phuc tap: dat lich dinh ky (F13), dat lich nhieu bac si (F26), dat lich da co so (F12).

**Trigger**: Click "+ Dat lich nang cao" tu dropdown tren toolbar, hoac khi side panel can mo rong.

**Layout**: Modal overlay chiem 90% viewport, max-width 900px, centered.

**Cau truc**: Multi-step wizard (4 buoc) voi progress indicator.

```
Step 1: Chon benh nhan     -> Giong Section 1 cua S06 nhung rong hon
Step 2: Chon dich vu & BS  -> Them: multi-location picker, multi-doctor (F26)
Step 3: Chon thoi gian     -> Them: recurring options (F13), group optimization (F26)
Step 4: Xac nhan & gui     -> Summary card + confirm
```

**Step 3 — Recurring (F13)**:
- Toggle: "Dat lich dinh ky" (switch)
- Khi bat: Hien thi them
  - Tan suat: Dropdown (Hang tuan, 2 tuan, Hang thang, ...)
  - Ket thuc: Radio (Sau X lan | Vao ngay dd/MM/yyyy)
  - Preview: Danh sach cac ngay se tao lich hen (scrollable, max 52)
  - Warning neu co ngay khong co slot -> de xuat thoi gian gan nhat

**Step 3 — Multi-doctor (F26)**:
- Toggle: "Kham nhieu chuyen khoa" (switch)
- Khi bat: Hien thi them
  - Danh sach bac si da chon (sortable, drag de thay doi thu tu kham)
  - Timeline preview hien thi thu tu kham toi uu
  - Canh bao neu co xung dot giua cac lich hen trong nhom

---

### 6.5 S09 — Man hinh Check-in benh nhan

**Muc dich**: Ghi nhan benh nhan da co mat. Toi uu cho toc do — target 20 giay/benh nhan.

**Layout**: 2 cot (60% trai - 40% phai)

#### Cot trai — Tim va chon benh nhan

**Search bar** (noi bat, lon):
- Placeholder: "Tim benh nhan: ten, ma BN, so dien thoai, CCCD"
- Icon tim kiem ben trai, icon QR ben phai (click mo camera)
- Auto-focus khi vao man hinh
- Ket qua hien thi ngay ben duoi khi go (debounced 200ms)

**Tab bar** (ben duoi search):
- **Tab "Co hen hom nay"** (mac dinh):
  - Danh sach lich hen chua check-in, sort theo gio hen
  - Moi row: Gio hen | Ten BN | Ma BN | Bac si | Loai hen | Trang thai
  - Row highlight vang nhat neu sap den gio (trong 15 phut toi)
  - Row highlight do nhat neu qua gio
  - Click row -> hien thi chi tiet cot phai
- **Tab "Walk-in"**:
  - Form rut gon dat lich + check-in dong thoi
  - Chon benh nhan -> Chon bac si -> Chon loai -> Check-in ngay
  - Tao lich hen voi trang thai `arrived`

#### Cot phai — Thong tin benh nhan & Check-in

**Khi chua chon benh nhan**: Hien thi placeholder "Chon benh nhan tu danh sach hoac tim kiem".

**Khi da chon benh nhan**:

```
+---[Patient Info Card]----------------------------------+
| [Avatar]  NGUYEN VAN A                                 |
|           Nam, 45 tuoi | Ma BN: BN-00123              |
|           SDT: 0912-xxx-xxx                            |
+--------------------------------------------------------+
| [!] DI UNG: Penicillin, Aspirin           (banner do)  |
| [i] Ghi chu: Benh nhan can xe lan         (banner xanh)|
+--------------------------------------------------------+
| BAO HIEM Y TE                                          |
| So the: DN4-012345678901                               |
| Trang thai: Hop le | Han: 31/12/2026                  |
| Noi DKKCB ban dau: BV Da khoa TP                      |
+--------------------------------------------------------+
| LICH HEN HOM NAY                                       |
| 09:00 | BS. Tran Van Minh | Kham moi | Da xac nhan    |
| 10:30 | BS. Le Thi Hoa    | Mat      | Da dat          |
+--------------------------------------------------------+
| LICH SU                                                |
| Lan kham gan nhat: 15/02/2026 — BS. Minh — Tai kham  |
| No-show: 1 lan (kem nghiem trong)                      |
+--------------------------------------------------------+
|                                                         |
| [x] In so thu tu (giay)                                |
| [ ] Cap nhat thong tin benh nhan                       |
|                                                         |
| [=========== CHECK-IN ===========]                     |
|  (Primary button, full-width, 56px height)             |
|                                                         |
+--------------------------------------------------------+
```

**Sau khi check-in thanh cong**:
- Button chuyen sang "Da check-in" (disabled, mau xanh la)
- Hien thi so thu tu: "So thu tu: 042"
- Tu dong chuyen sang benh nhan tiep theo trong danh sach
- Toast: "Check-in thanh cong — So thu tu: 042 — BS. Tran Van Minh"

---

### 6.6 S11 — Quan ly hang doi (Staff View)

**Muc dich**: Dieu duong/le tan quan ly thu tu kham benh, goi benh nhan.

**Layout**: Full-width, toolbar tren + table chinh + footer thong ke.

#### Toolbar

- **Bac si/Phong kham**: Dropdown chon (filter hang doi theo bac si). Mac dinh: "Tat ca" hoac bac si duoc assign
- **Trang thai**: Filter chips: `Tat ca` | `Dang cho` | `Da goi` | `Dang kham` | `Hoan thanh`
- **So benh nhan dang cho**: Badge lon "8 dang cho"
- **Thoi gian cho TB**: "12 phut" (tu dong mau do neu > 30 phut)

#### Bang hang doi

| # | Column | Width | Noi dung |
|---|--------|-------|----------|
| 1 | STT | 60px | So thu tu (font lon, bold). Mau theo uu tien |
| 2 | Benh nhan | 200px | Ten + Ma BN. Icon uu tien (nguoi gia, tre em, phu nu mang thai, cap cuu) |
| 3 | Bac si | 150px | Ten bac si |
| 4 | Check-in luc | 80px | Gio check-in. VD: 08:45 |
| 5 | Thoi gian cho | 100px | "15 phut". Tu dong mau: xanh (<15'), vang (15-30'), do (>30') |
| 6 | Uu tien | 80px | Badge: `Cap cuu` (do) | `Nguoi gia` (cam) | `Tre em` (hong) | `Thuong` (xam) |
| 7 | Trang thai | 100px | Badge: `Dang cho` (vang) | `Da goi` (xanh duong) | `Dang kham` (xanh la) |
| 8 | Thao tac | 200px | Button group (thay doi theo trang thai) |

**Button group cho cot Thao tac**:

| Trang thai hien tai | Buttons hien thi |
|---------------------|------------------|
| `waiting` | `[Goi so]` (primary) | `[Bo qua]` (ghost) |
| `called` | `[Vao phong]` (primary) | `[Goi lai]` (secondary) | `[Bo qua]` (ghost) |
| `in_progress` | `[Hoan thanh]` (primary) |
| `completed` | (Khong co button, row xam nhat) |
| `skipped` | `[Goi lai]` (secondary) |

**Nut tac vu nhanh (floating bottom bar)**:
- `[Goi so tiep theo]` (primary, lon) — Tu dong goi so tiep theo theo thu tu uu tien
- `[Goi lai hien tai]` (secondary) — Goi lai so vua goi
- `[Phat loa]` (icon) — Phat am thanh goi ten benh nhan (TTS)

**Real-time behavior**:
- Bang tu dong cap nhat khi co thay doi (WebSocket)
- Row moi them vao: Animation slide-in tu tren
- Row chuyen trang thai: Animation highlight nhe 1s
- Row hoan thanh: Tu dong chuyen xuong cuoi hoac an (tuy cau hinh)

---

### 6.7 S12 — Hang doi — TV Display

**Muc dich**: Hien thi tren TV/man hinh lon tai phong cho de benh nhan biet den luot minh.

**Thiet ke**:
- Full screen, khong co navigation/toolbar
- Font rat lon, doc duoc tu khoang cach 5-10 met
- Tu dong cap nhat qua WebSocket (channel `ws://queue/{locationId}/display`)
- Tu dong refresh trang moi 5 phut (phong truong hop mat ket noi WebSocket)

**Layout**:

```
+--[Full Screen TV Display]---------------------------------------------+
|                                                                        |
| [Header Bar — clinic branding color]                                   |
| Logo phong kham ABC        Ngay: Thu Hai, 17/03/2026        09:45     |
+------------------------------------------------------------------------+
|                                                                        |
| +--[Main Call Area — 60% man hinh]-----------------------------------+ |
| |                                                                     | |
| |   MOI BENH NHAN VAO PHONG KHAM                                    | |
| |                                                                     | |
| |   So:   042                          (font 80px, bold, mau xanh)  | |
| |   Ho ten: NGUYEN VAN A               (font 40px)                  | |
| |   Phong: 301 — BS. Tran Van Minh     (font 24px)                  | |
| |                                                                     | |
| |   (Khu vuc nay co animation pulse khi vua goi so moi)             | |
| +---------------------------------------------------------------------+ |
|                                                                        |
| +--[Queue List — 40% man hinh]---------------------------------------+ |
| |                                                                     | |
| |   STT DANG CHO:                                                    | |
| |                                                                     | |
| |   +------+------+------+------+------+------+------+------+       | |
| |   | 043  | 044  | 045  | 046  | 047  | 048  | 049  | 050  |       | |
| |   +------+------+------+------+------+------+------+------+       | |
| |                                                                     | |
| |   Thoi gian cho uoc tinh: ~15 phut                                | |
| |                                                                     | |
| +---------------------------------------------------------------------+ |
|                                                                        |
| [Footer — scrolling announcements / clinic info]                       |
| "Xin vui long giu trat tu. Cam on quy benh nhan da cho doi."         |
+------------------------------------------------------------------------+
```

**Animation khi goi so moi**:
1. Fade out so cu (300ms)
2. So moi xuat hien voi scale animation tu 0.8 -> 1.0 (500ms)
3. Background flash vang nhat 1 lan (attention grabber)
4. Am thanh "ding" (configurable, co the tat)
5. Danh sach cho cap nhat: so vua goi bien mat, cac so con lai doi len

**Multi-queue**: Neu phong cho co nhieu bac si, hien thi chia man hinh hoac rotate giua cac bac si (moi bac si 10 giay).

**Dark mode**: Tu dong bat neu gio hien tai > 18:00 hoac < 07:00 (hoac cau hinh thu cong).

**Accessibility**: Font toi thieu 24px cho moi text hien thi. Contrast ratio >= 7:1 (WCAG AAA cho display cong cong).

---

### 6.8 S13 — Quan ly lich bac si

**Muc dich**: Admin/Manager cau hinh lich lam viec cho bac si.

**Layout**: Trai: danh sach bac si (250px) | Phai: Lich lam viec cua bac si duoc chon.

#### Danh sach bac si (trai)

- Search box: Tim theo ten bac si
- Filter: Chuyen khoa (dropdown)
- List: Moi item = Avatar + Ten + Chuyen khoa + Trang thai (dot mau)
- Click chon -> hien thi lich phia phai
- Badge so: hien thi so lich hen hom nay

#### Chi tiet lich bac si (phai)

**Tab bar**: `Lich tuan` | `Lich dinh ky` | `Nghi phep`

**Tab "Lich tuan"** — Week grid:

```
         T2        T3        T4        T5        T6        T7       CN
07:00   +--------+--------+--------+--------+--------+--------+--------+
        | 07:00- | 07:00- |        | 07:00- | 07:00- |        |        |
08:00   | 11:30  | 11:30  |  Nghi  | 11:30  | 11:30  |  Nghi  |  Nghi  |
        |  PK    |  PK    |        |  PK    |  PK    |        |        |
09:00   | Noi    | Mat    |        | Noi    | Noi    |        |        |
        | CS     | CS     |        | CS     | CS     |        |        |
10:00   | Chinh  | 2      |        | Chinh  | Chinh  |        |        |
11:00   |        |        |        |        |        |        |        |
11:30   +--------+--------+--------+--------+--------+--------+--------+
12:00   |  Nghi trua                                                    |
13:00   +--------+--------+--------+--------+--------+--------+--------+
        | 13:00- | 13:00- |        | 13:00- |        |        |        |
14:00   | 17:00  | 17:00  |  Nghi  | 17:00  |  Nghi  |        |        |
15:00   |  PK    |  PK    |        |  PK    |        |        |        |
16:00   | Noi    | Mat    |        | Noi    |        |        |        |
17:00   +--------+--------+--------+--------+--------+--------+--------+
```

- Click vao o trong -> Mo form them ca lam viec
- Click vao ca da co -> Mo form chinh sua
- Drag canh tren/duoi de thay doi gio bat dau/ket thuc

**Form them/sua ca lam viec** (modal nho):

```
+--[Them ca lam viec]--------------------+
| Ngay: Thu Hai                          |
| Gio bat dau *: [08:00]  Gio ket thuc *: [12:00] |
| Phong kham *:  [Dropdown: PK Noi]     |
| Co so *:       [Dropdown: CS Chinh]   |
| Thoi luong slot: [30 phut] (dropdown) |
| Buffer giua slot: [5 phut]            |
| Ap dung dinh ky: [x] Moi tuan        |
| Hieu luc tu: [17/03/2026] den: [ ]   |
|                                        |
| [Huy]                [Luu]            |
+----------------------------------------+
```

**Tab "Nghi phep"**:
- Nut "+ Dang ky nghi phep"
- Bang: Ngay bat dau | Ngay ket thuc | Loai (phep, om, ca nhan) | Ly do | Trang thai (cho duyet, da duyet, tu choi)
- Khi dang ky nghi: Hien thi canh bao so lich hen bi anh huong + list benh nhan can lien he

---

### 6.9 S19 — Tinh trang bac si

**Muc dich**: Nhin nhanh trang thai tat ca bac si trong phong kham.

**Layout**: Grid cards, moi card la 1 bac si.

```
+--[BS. Tran Van Minh]-------+  +--[BS. Le Thi Hoa]----------+
| [Avatar]                    |  | [Avatar]                    |
| CKI Noi tong quat          |  | CKII Mat                    |
| PK Noi - CS Chinh          |  | PK Mat - CS Chinh           |
|                             |  |                             |
| Trang thai: [*] Dang kham  |  | Trang thai: [*] Dang ranh  |
| (xanh duong, pulsing dot)  |  | (xanh la dot)               |
|                             |  |                             |
| Benh nhan hien tai:         |  | Benh nhan tiep theo:        |
| Nguyen Van A (042)          |  | Pham Thi D (055)            |
|                             |  |                             |
| Da kham: 12/25 (48%)       |  | Da kham: 8/20 (40%)        |
| [======----] progress bar  |  | [====------] progress bar  |
|                             |  |                             |
| Cho: 3 BN | TB: 10 phut   |  | Cho: 0 BN                  |
+-----------------------------+  +-----------------------------+

+--[BS. Nguyen Van Tuan]-----+  +--[BS. Hoang Minh]----------+
| [Avatar]                    |  | [Avatar]                    |
| CKII Tim mach               |  | ThS Nhi khoa               |
| PK Tim - CS 2               |  | PK Nhi - CS Chinh          |
|                             |  |                             |
| Trang thai: [*] Nghi phep  |  | Trang thai: [*] Nghi trua  |
| (xam dot)                   |  | (vang dot)                  |
| Tu: 17/03 - 19/03          |  | Quay lai: 13:00             |
+-----------------------------+  +-----------------------------+
```

**Real-time**: Card tu dong cap nhat trang thai qua WebSocket. Dot trang thai co animation pulse khi dang kham.

---

### 6.10 S20 — Phan tich lich hen (Analytics Dashboard)

**Muc dich**: Manager/Director xem KPI va xu huong lich hen.

**Layout**: Full-width, toolbar filter tren + grid charts.

**Toolbar**:
- Date range picker: `01/03/2026 - 17/03/2026` (preset: Hom nay, 7 ngay, 30 ngay, Quy nay, Tuy chon)
- Filter: Bac si (multi-select) | Phong kham | Co so | Loai lich hen
- Nut xuat bao cao: `[Xuat PDF]` `[Xuat Excel]`

**KPI Cards row** (tren cung, 6 cards):

| KPI | Gia tri | Trend | Y nghia |
|-----|---------|-------|---------|
| Ty le huy | 8.2% | -1.2% vs thang truoc | Muc tieu: < 10% |
| Ty le no-show | 4.5% | +0.3% | Muc tieu: < 5% |
| Thoi gian cho TB | 18 phut | -3 phut | Muc tieu: < 15 phut |
| Ty le su dung slot | 78% | +5% | Muc tieu: > 80% |
| Ty le dat online | 32% | +8% | Xu huong tang |
| Diem hai long | 4.2/5 | +0.1 | Muc tieu: > 4.0 |

**Charts grid** (2 columns):

1. **Xu huong lich hen** (Line chart, full-width):
   - X: Ngay. Y: So lich hen
   - 3 duong: Tong, Da kham, Huy + No-show
   - Hoverable tooltip

2. **Cong suat bac si** (Horizontal bar chart):
   - Moi bar: 1 bac si
   - Segments: Da kham (xanh la) | Dang cho (vang) | Huy (do) | Slot trong (xam)
   - Sort theo cong suat giam dan

3. **Phan bo lich hen theo gio** (Heatmap):
   - X: Gio (7-21). Y: Ngay trong tuan (T2-CN)
   - Mau: Cang dam = cang nhieu lich hen
   - Giup nhan dien peak hours va ngay ban nhat

4. **Phan bo loai lich hen** (Pie/Donut chart):
   - Segments theo appointment type
   - Mau theo `--type-*` tokens

---

## 7. Component Specifications

### 7.1 CalendarGrid

**Mo ta**: Component chinh hien thi lich hen theo day/week/month view.

**Props**:
```typescript
interface CalendarGridProps {
  view: 'day' | 'week' | 'month';
  date: Date;                        // Ngay/tuan/thang dang xem
  appointments: Appointment[];
  slots: Slot[];
  practitioners: Practitioner[];      // Filter bac si
  onSlotClick: (slot: Slot) => void;
  onAppointmentClick: (apt: Appointment) => void;
  onAppointmentDrop: (apt: Appointment, newSlot: Slot) => void;  // Drag-drop
  onDateChange: (date: Date) => void;
  onViewChange: (view: 'day' | 'week' | 'month') => void;
  isLoading: boolean;
}
```

**States**:

| State | Mo ta | Visual |
|-------|-------|--------|
| Default | Hien thi lich hen binh thuong | Nhu wireframe |
| Loading | Dang fetch du lieu | Skeleton loader cho cac slot |
| Empty | Khong co lich hen | Message "Khong co lich hen" + icon |
| Dragging | Dang keo 1 appointment | Appointment ban trong (opacity 0.4), drop target highlight |
| Error | Loi fetch du lieu | Error message + nut Retry |

**Responsive behavior**:
- Desktop (>= 1280px): Full calendar grid voi sidebar
- Tablet (768-1279px): Calendar grid khong co sidebar, filter trong dropdown overlay
- Mobile (< 768px): Chi Day View, swipe trai/phai de chuyen ngay

### 7.2 AppointmentCard

**Mo ta**: Hien thi 1 lich hen tren calendar grid hoac trong danh sach.

**Props**:
```typescript
interface AppointmentCardProps {
  appointment: Appointment;
  variant: 'calendar' | 'list' | 'compact';  // Calendar block vs list row vs mini
  showActions: boolean;
  onAction: (action: 'check-in' | 'cancel' | 'reschedule' | 'view') => void;
  isDraggable: boolean;
}
```

**Variant: calendar** (tren calendar grid):
```
+--[left-border 3px, status color]----+
| Ten BN (bold, truncate)             |
| 09:00 - 09:30 | Badge: Kham moi    |
+-------------------------------------+
```
- Height: tuong ung voi thoi luong
- Background: status color bg
- Left border: status color dam
- Corner: radius-sm (4px)

**Variant: list** (trong danh sach/table):
- Full row voi tat ca cot nhu mo ta o S01

**Variant: compact** (tooltip, mini preview):
- 1 dong: `09:00 Nguyen Van A — Kham moi (Confirmed)`

**States**:
| State | Visual |
|-------|--------|
| Default | Nhu mo ta |
| Hover | Shadow tang len, cursor pointer |
| Selected | Border 2px primary, background dam hon |
| Dragging | Opacity 0.6, rotate 2deg, shadow lon |
| Past | Opacity 0.7, text xam hon |

### 7.3 SlotPicker

**Mo ta**: Grid cac khung gio kha dung de benh nhan/le tan chon khi dat lich.

**Props**:
```typescript
interface SlotPickerProps {
  date: Date;
  practitionerId: string;
  locationId: string;
  duration: number;              // Thoi luong can thiet (phut)
  selectedSlotId: string | null;
  onSelect: (slot: Slot) => void;
  appointmentTypeId?: string;    // De tinh duration tu dong
}
```

**Layout**: Grid 6 columns, moi cell la 1 slot.

**Cell states**:
| State | Background | Border | Text | Cursor | Icon |
|-------|-----------|--------|------|--------|------|
| Free | `--slot-free-bg` | 1px `--slot-free` | `--slot-free` dam | pointer | Khong |
| Free + Hover | `--slot-free-bg` dam hon | 2px `--slot-free` | Dam | pointer | Khong |
| Selected | `--apt-booked-bg` | 2px `--apt-booked` | `--apt-booked` | pointer | Check |
| Busy | `--slot-busy-bg` | 1px `--slot-busy` | Gach ngang | not-allowed | Khong |
| Blocked | `--slot-blocked-bg` | 1px `--slot-blocked` | Gach ngang | not-allowed | Lock |
| Tentative | `--slot-tentative-bg` | 1px dashed `--slot-tentative` | `--slot-tentative` | pointer | Clock |

**Accessibility**: Keyboard navigable voi arrow keys. Focus ring visible. Aria-label: "Khung gio 09:00 - 09:30, trang thai: trong".

### 7.4 QueueDisplay

**Mo ta**: Component hien thi hang doi cho TV display va staff view.

**Props**:
```typescript
interface QueueDisplayProps {
  variant: 'tv' | 'staff';
  locationId: string;
  practitionerId?: string;        // Filter theo bac si
  autoRefresh: boolean;           // WebSocket
  showEstimatedWait: boolean;
}
```

**TV variant**: Nhu wireframe S12 — font lon, animation, dark mode support.

**Staff variant**: Nhu wireframe S11 — table voi action buttons.

### 7.5 PractitionerStatusBadge

**Mo ta**: Badge nho hien thi trang thai bac si.

```typescript
interface PractitionerStatusBadgeProps {
  status: 'available' | 'in_consultation' | 'on_break' | 'on_leave' | 'off_duty';
  size: 'sm' | 'md' | 'lg';
  showLabel: boolean;
  animated: boolean;              // Pulse animation cho in_consultation
}
```

**Visual**:
| Status | Dot color | Label (vi) | Animation |
|--------|-----------|------------|-----------|
| available | `--dr-available` | Dang ranh | Khong |
| in_consultation | `--dr-in-consultation` | Dang kham | Pulse |
| on_break | `--dr-on-break` | Nghi giai lao | Khong |
| on_leave | `--dr-on-leave` | Nghi phep | Khong |
| off_duty | `--dr-off-duty` | Het gio lam | Khong |

### 7.6 ConflictAlert

**Mo ta**: Banner canh bao xung dot khi dat/doi lich.

```typescript
interface ConflictAlertProps {
  conflicts: ConflictItem[];
  severity: 'error' | 'warning';
}

interface ConflictItem {
  type: 'practitioner_double_booking' | 'patient_overlap' | 'outside_hours' | 'on_leave' | 'capacity_exceeded';
  message: string;
  relatedAppointmentId?: string;
}
```

**Error severity** (do, khong cho phep):
- Background: `--alert-critical-bg`
- Border left: 4px `--alert-critical`
- Icon: `AlertTriangle` (do)
- Nut "Dat lich" bi disable

**Warning severity** (vang, cho phep nhung canh bao):
- Background: `--alert-warning-bg`
- Border left: 4px `--alert-warning`
- Icon: `AlertTriangle` (vang)
- Nut "Dat lich" van hoat dong, them text "(co xung dot)"

### 7.7 DatePickerVN

**Mo ta**: Date picker tuy chinh cho Vietnamese locale.

```typescript
interface DatePickerVNProps {
  value: Date | null;
  onChange: (date: Date) => void;
  minDate?: Date;
  maxDate?: Date;
  disabledDates?: Date[];         // Ngay le, ngay phong kham dong
  highlightDates?: Date[];        // Ngay co slot kha dung
  locale: 'vi' | 'en';
}
```

**Vietnamese conventions**:
- Format hien thi: `dd/MM/yyyy` (17/03/2026)
- Header: `Thang 3, 2026` (khong phai March 2026)
- Ngay trong tuan: `CN | T2 | T3 | T4 | T5 | T6 | T7`
- Tuan bat dau tu **Thu Hai** (khac voi US bat dau tu Chu Nhat)
- Ngay le Viet Nam duoc highlight (dot do) va tooltip ten ngay le

### 7.8 TimeRangePicker

**Mo ta**: Chon khoang thoi gian (dung cho cau hinh lich bac si, slot).

```typescript
interface TimeRangePickerProps {
  startTime: string;              // Format: "HH:mm"
  endTime: string;
  step: number;                   // Buoc nhay (phut): 5, 10, 15, 30
  minTime?: string;               // Gioi han duoi (vd: "07:00")
  maxTime?: string;               // Gioi han tren (vd: "21:00")
  onChange: (start: string, end: string) => void;
}
```

**Visual**: 2 dropdown (gio bat dau, gio ket thuc) nam canh nhau. Tu dong validate: gio bat dau < gio ket thuc. Hien thi thoi luong tinh duoc: "(4 gio 30 phut)".

### 7.9 AppointmentStatusTimeline

**Mo ta**: Hien thi lich su trang thai cua 1 lich hen dang timeline.

```typescript
interface AppointmentStatusTimelineProps {
  history: AppointmentStatusHistory[];
  currentStatus: AppointmentStatus;
}
```

**Visual**: Vertical timeline voi dot va duong noi.
```
[*] Tao lich hen — 15/03/2026 14:30 — Le tan Nguyen Thi Lan
 |
[*] Xac nhan — 16/03/2026 10:00 — Benh nhan (qua SMS)
 |
[*] Check-in — 17/03/2026 08:45 — Le tan Nguyen Thi Lan
 |
[o] Dang kham — hien tai
 |
[ ] Hoan thanh
```
- Dot da qua: Filled circle, mau `--apt-fulfilled`
- Dot hien tai: Outlined circle voi pulse animation, mau theo trang thai
- Dot tuong lai: Empty circle, mau xam

---

## 8. Interaction Patterns

### 8.1 Drag & Drop doi lich tren Calendar

**Trigger**: Click va giu (hoac touch va giu 300ms) vao AppointmentCard tren calendar.

**Flow**:

1. **Bat dau keo**: Appointment card chuyen sang trang thai "dragging" (opacity 0.6, slight rotation 2deg, elevated shadow)
2. **Keo qua cac slot**: Slot hop le highlight xanh la. Slot khong hop le highlight do (da dat, ngoai gio, khoa)
3. **Tha vao slot moi**:
   a. He thong goi API `POST /v1/appointments/conflicts/check` voi slot moi
   b. Neu khong co xung dot: Modal xac nhan "Doi lich tu 09:00 sang 10:30?"
      - Truong "Ly do doi lich" (bat buoc)
      - Nut "Xac nhan doi lich" | "Huy bo"
   c. Neu co xung dot warning: Modal voi canh bao vang + xac nhan
   d. Neu co xung dot error: Snap back ve vi tri cu, toast loi do
4. **Sau khi xac nhan**:
   - Optimistic UI: Card di chuyen ngay sang vi tri moi
   - API call `PUT /v1/appointments/:id/reschedule`
   - Thanh cong: Toast "Da doi lich thanh cong"
   - That bai: Snap back, toast loi

**Fallback**: Tren thiet bi khong ho tro drag (touch nho), hien thi nut "Doi lich" trong menu context cua appointment.

### 8.2 Quick Booking tu Calendar

**Trigger**: Click vao slot trong tren calendar.

**Flow**:

1. Click slot trong -> Side Panel mo voi form dat lich (S06)
2. Pre-fill: Bac si (tu cot calendar), Ngay (tu row), Gio (tu slot)
3. Le tan chi can: Tim benh nhan -> Chon loai -> Nhap ly do -> Dat lich
4. Toi thieu: 3 clicks + 1 search + 1 textarea input = target 60 giay

### 8.3 Conflict Detection UI

**Trigger**: Tu dong chay khi chon slot trong form dat lich.

**Flow**:

1. Le tan chon slot -> Debounce 300ms -> API `POST /v1/appointments/conflicts/check`
2. Loading: Spinner nho canh nut "Dat lich"
3. Ket qua:
   - **Khong co xung dot**: Khong hien thi gi. Nut "Dat lich" active
   - **Warning**: ConflictAlert banner vang truot xuong phia tren nut "Dat lich"
     - Noi dung: "Benh nhan Nguyen Van A da co lich hen 10:00 voi BS. Le Hoa. Ban van muon dat lich?"
     - Nut "Dat lich" van active, doi text thanh "Dat lich (co xung dot)"
   - **Error**: ConflictAlert banner do
     - Noi dung: "BS. Tran Minh da co lich hen 09:00 - 09:30. Khong the dat trung."
     - Nut "Dat lich" bi disable
     - De xuat: "Slot gan nhat kha dung: 09:30" (link click de chon)

### 8.4 Check-in Flow

**Flow toi uu (benh nhan co hen)**:

1. Le tan go 2-3 ky tu ten/ma BN vao search box (auto-focus)
2. Ket qua hien thi ngay: Danh sach benh nhan co hen hom nay khop voi search
3. Click chon benh nhan -> Cot phai hien thi thong tin + canh bao
4. Le tan kiem tra: di ung (banner do), bao hiem (trang thai), ghi chu dac biet
5. Click "Check-in" -> Thanh cong trong 20 giay
6. So thu tu tu dong in (neu checkbox bat) hoac hien thi tren man hinh
7. Auto-advance: Chuyen focus ve search box, san sang cho benh nhan tiep

**Flow walk-in (khong co hen)**:

1. Le tan chon tab "Walk-in"
2. Tim benh nhan (hoac "+ Dang ky moi")
3. Chon bac si, loai lich hen (form rut gon, chi 3 truong)
4. Click "Dat lich & Check-in" -> Tao appointment trang thai `arrived` + them vao queue
5. Target: 45 giay

### 8.5 Queue Management — Goi so

**Flow goi so tu dong**:

1. Dieu duong bam "Goi so tiep theo" (hoac phim tat `Space`)
2. He thong chon benh nhan dau tien trong queue theo uu tien
3. Man hinh nhan vien: Row benh nhan highlight, trang thai -> "Da goi"
4. Man hinh TV (S12): Animation chuyen so, phat am thanh
5. Dieu duong cho 2 phut
6. Neu benh nhan den: Bam "Vao phong" -> trang thai -> "Dang kham"
7. Neu benh nhan khong den: Bam "Goi lai" (toi da 3 lan)
8. Sau 3 lan goi: Bam "Bo qua" -> benh nhan chuyen cuoi hang doi
9. Toan bo flow realtime qua WebSocket cho moi man hinh

### 8.6 Keyboard Shortcuts (Power Users)

| Phim tat | Hanh dong | Pham vi |
|----------|-----------|---------|
| `N` | Mo form dat lich moi | Calendar, Dashboard |
| `D` | Chuyen Day View | Calendar |
| `W` | Chuyen Week View | Calendar |
| `M` | Chuyen Month View | Calendar |
| `T` hoac `Home` | Ve hom nay | Calendar |
| `Left Arrow` | Ngay/tuan/thang truoc | Calendar |
| `Right Arrow` | Ngay/tuan/thang sau | Calendar |
| `Enter` | Chon/mo item dang focus | Calendar, List, Queue |
| `Space` | Goi so tiep theo | Queue (staff view) |
| `Escape` | Dong side panel/modal | Global |
| `Ctrl+F` / `Cmd+F` | Focus search box | Global |
| `/` | Focus search box | Global |
| `Ctrl+Enter` / `Cmd+Enter` | Submit form | Form dat lich |

**Hien thi**: Keyboard shortcuts duoc hien thi trong tooltip cua cac nut tuong ung. Trang help (`?`) liet ke tat ca shortcuts.

---

## 9. Real-time Updates

### 9.1 WebSocket Architecture

```
Client (Browser)
    |
    +-- WebSocket Connection
    |       |
    |       +-- Channel: /scheduling/queue/{locationId}
    |       |     Events: queue.updated, queue.called, queue.completed
    |       |
    |       +-- Channel: /scheduling/appointments/{practitionerId}
    |       |     Events: appointment.created, appointment.cancelled,
    |       |              appointment.status_changed
    |       |
    |       +-- Channel: /scheduling/dashboard/{locationId}
    |       |     Events: stats.updated (moi 30s hoac khi co thay doi)
    |       |
    |       +-- Channel: /scheduling/practitioners/status
    |             Events: practitioner.status_changed
    |
    Server (NestJS Gateway)
        |
        +-- Kafka Consumer -> WebSocket Publisher
```

### 9.2 Client-side Implementation Pattern

```typescript
// Hook pattern cho realtime updates
function useQueueUpdates(locationId: string) {
  // TanStack Query cho initial data
  const query = useQuery({
    queryKey: ['queue', locationId],
    queryFn: () => fetchQueue(locationId),
  });

  // WebSocket cho realtime updates
  useEffect(() => {
    const ws = connectWebSocket(`/scheduling/queue/${locationId}`);

    ws.on('queue.updated', (data) => {
      // Optimistic update qua TanStack Query cache
      queryClient.setQueryData(['queue', locationId], (old) => {
        return mergeQueueUpdate(old, data);
      });
    });

    ws.on('queue.called', (data) => {
      // Trigger animation + sound
      playCallSound();
      highlightCalledPatient(data.queueNumber);
    });

    return () => ws.disconnect();
  }, [locationId]);

  return query;
}
```

### 9.3 Fallback Strategy

| Tinh huong | Xu ly |
|-----------|-------|
| WebSocket mat ket noi | Tu dong reconnect (backoff 1s, 2s, 4s, 8s, max 30s). Hien thi banner "Dang ket noi lai..." |
| WebSocket khong ho tro | Fallback sang polling moi 10 giay (TanStack Query refetchInterval) |
| Du lieu khong dong bo | Nut "Lam moi" manual. Auto-refresh khi tab duoc focus lai (visibilitychange event) |
| TV Display mat ket noi | Full page reload moi 5 phut. Hien thi "Mat ket noi" lon tren man hinh |

### 9.4 Optimistic UI Updates

| Thao tac | Optimistic behavior | Rollback khi loi |
|----------|---------------------|------------------|
| Dat lich | Appointment xuat hien ngay tren calendar (opacity 0.7 cho den khi confirmed) | Xoa appointment, toast loi |
| Huy lich | Appointment chuyen sang mau xam ngay | Khoi phuc mau cu, toast loi |
| Doi lich (drag) | Appointment di chuyen ngay | Snap back vi tri cu, toast loi |
| Check-in | Row chuyen trang thai ngay | Khoi phuc trang thai cu, toast loi |
| Goi so (queue) | Row highlight ngay, TV update ngay | Khoi phuc trang thai cu |

---

## 10. Responsive Design

### 10.1 Breakpoint Strategy

| Breakpoint | Thiet bi | Layout | Tinh nang |
|-----------|---------|--------|-----------|
| >= 1440px | Desktop lon | Full layout + sidebar + side panel dong thoi | Tat ca tinh nang |
| 1280-1439px | Desktop | Full layout, side panel overlay calendar | Tat ca tinh nang |
| 1024-1279px | Laptop nho / Tablet ngang | Navigation drawer (collapse), calendar full-width | Tat ca tinh nang, calendar compact |
| 768-1023px | Tablet doc | Single panel, bottom navigation | Day/Week view, check-in, queue. Khong co month view |
| < 768px | Mobile | Single panel, bottom navigation | Chi Day view, quick actions, queue view. Dashboard simplified |

### 10.2 Desktop (>= 1280px) — Primary Experience

- Layout day du nhu mo ta trong Section 4.1
- Sidebar navigation luon hien thi
- Side panel truot vao tu phai, calendar co chuyen rong cho cho
- Multi-doctor side-by-side view tren calendar
- Keyboard shortcuts hoat dong day du
- Drag-and-drop hoat dong

### 10.3 Tablet (768-1279px) — Check-in / Bedside

**Navigation**: Hamburger menu thay vi sidebar luon hien thi.

**Calendar**:
- Day view: Full-width, 1 bac si tai 1 thoi diem (swipe de chuyen bac si)
- Week view: Compact, chi hien thi appointment count cho moi ngay. Tap ngay de mo day view

**Check-in (Kiosk mode)**:
- Layout toi uu cho cam ung: Button lon (56px+), spacing rong
- QR scanner chiem 50% man hinh phia tren
- Danh sach benh nhan phia duoi
- Check-in button chiem full-width, 64px cao

**Queue display**:
- Giong TV display nhung scale cho man hinh nho hon
- Font tu dong dieu chinh

### 10.4 Mobile (< 768px) — On-the-go

**Navigation**: Bottom tab bar (4 tabs): Dashboard | Lich | Hang doi | Khac

**Dashboard**:
- Summary cards: 2 cards/row, swipe horizontal cho cac card khac
- Table chuyen thanh card list (moi appointment la 1 card)

**Calendar**:
- Chi Day view
- Swipe trai/phai de chuyen ngay
- Appointments hien thi dang timeline list thay vi grid
- Tap appointment -> Full screen detail (thay vi side panel)

**Dat lich**:
- Full screen form (thay vi side panel)
- Slot picker: 3 columns thay vi 6

**Queue**:
- Staff view: Simplified list, swipe actions (swipe phai = goi, swipe trai = bo qua)
- Patient view: Hien thi so thu tu cua minh + uoc tinh cho

---

## 11. Accessibility — WCAG 2.1 AA

### 11.1 Calendar Navigation

| Yeu cau | Implementation |
|---------|---------------|
| Keyboard navigation | Arrow keys di chuyen giua ngay/slot. Tab di chuyen giua cac khu vuc (sidebar, toolbar, calendar grid) |
| Focus indicator | Visible focus ring 2px offset, mau `--apt-booked`, tren moi interactive element |
| Screen reader | Calendar grid su dung `role="grid"`, moi cell `role="gridcell"`. Slot co aria-label mo ta: "Thu Hai, 17 thang 3, 09 gio 00. 2 lich hen: Nguyen Van A kham moi, Tran Thi B tai kham" |
| Skip navigation | Skip link "Chuyen den noi dung lich" o dau calendar |
| View announcements | Khi chuyen view (day/week/month), `aria-live="polite"` thong bao: "Dang xem lich ngay Thu Hai, 17 thang 3 nam 2026" |

### 11.2 Form Accessibility

| Yeu cau | Implementation |
|---------|---------------|
| Label association | Moi input co `<label>` voi `htmlFor`. Hoac `aria-label` cho input khong co visible label |
| Error messages | `aria-describedby` lien ket input voi error message. `aria-invalid="true"` khi co loi |
| Required fields | `aria-required="true"` + visual indicator (*) |
| Autofill | Autocomplete attributes cho patient search (name, phone) |
| Error focus | Khi submit loi, focus tu dong chuyen den truong loi dau tien |

### 11.3 Color & Contrast

| Yeu cau | Implementation |
|---------|---------------|
| Contrast ratio | Tat ca text >= 4.5:1 (normal text), >= 3:1 (large text / UI components) |
| Color khong la phuong tien duy nhat | Moi trang thai co: mau + icon + text label. VD: "Confirmed" = xanh la + check icon + chu "Da xac nhan" |
| Status badges | Co ca mau nen + text, khong chi mau nen |
| Calendar events | Co ca mau + text trang thai visible. Left border + text label |

### 11.4 Motion & Animation

| Yeu cau | Implementation |
|---------|---------------|
| `prefers-reduced-motion` | Tat tat ca animation: pulse, slide-in, drag effects. Chuyen thanh thay doi tuc thi |
| Queue display | Tat animation khi goi so, chi doi text |
| Auto-scroll | Khong tu dong scroll khi reduced motion. Hien thi nut "Di den hien tai" thay the |

### 11.5 Touch Targets

| Element | Kich thuoc toi thieu | Ghi chu |
|---------|---------------------|---------|
| Button | 44x44px | Tat ca button, ke ca icon button |
| Slot cell tren calendar | 44x24px (W x H minimum) | Khi slot 15 phut, tang height len 44px tren touch devices |
| Table row action | 44x44px | Moi action button trong table |
| Checkbox/Radio | 44x44px (touch area, visual co the nho hon) | Padding mo rong vung cham |
| Close button (X) | 44x44px | Side panel, modal |

### 11.6 Screen Reader Checklist

| Khu vuc | ARIA roles & properties |
|---------|------------------------|
| Calendar grid | `role="grid"`, `aria-label="Lich hen"`, `aria-roledescription="lich"` |
| Calendar cell | `role="gridcell"`, `aria-selected`, `aria-label="[ngay], [so lich hen] lich hen"` |
| Appointment card | `role="button"`, `aria-label="[ten BN], [gio], [loai], [trang thai]"` |
| Status badge | `role="status"`, `aria-label="Trang thai: [trang thai]"` |
| Queue list | `role="list"`, `aria-live="polite"` (cap nhat khi goi so) |
| Queue number (TV) | `role="alert"`, `aria-live="assertive"` (thong bao ngay khi goi) |
| Conflict alert | `role="alert"`, `aria-live="assertive"` |
| Side panel | `role="dialog"`, `aria-labelledby`, focus trap khi mo |
| Filter dropdown | `role="listbox"`, `aria-multiselectable="true"` (multi-select) |

---

## 12. Vietnamese Localization

### 12.1 Date & Time Format

| Loai | Format | Vi du |
|------|--------|-------|
| Ngay day du | `dd/MM/yyyy` | 17/03/2026 |
| Ngay rut gon | `dd/MM` | 17/03 |
| Ngay voi thu | `Thu [X], dd/MM/yyyy` | Thu Hai, 17/03/2026 |
| Ngay voi thu (ngan) | `T[X] dd/MM` | T2 17/03 |
| Gio | `HH:mm` (24h) | 09:00, 14:30 |
| Ngay gio | `dd/MM/yyyy HH:mm` | 17/03/2026 09:00 |
| Khoang thoi gian | `HH:mm - HH:mm` | 09:00 - 09:30 |
| Thoi luong | `X phut` hoac `X gio Y phut` | 30 phut, 1 gio 30 phut |
| Thang/Nam | `Thang M/yyyy` | Thang 3/2026 |

### 12.2 Calendar Conventions

| Thiet lap | Gia tri | Ghi chu |
|-----------|---------|---------|
| Tuan bat dau | Thu Hai (Monday) | ISO 8601, khac voi Hoa Ky |
| Ngay trong tuan (day) | Thu Hai, Thu Ba, Thu Tu, Thu Nam, Thu Sau, Thu Bay, Chu Nhat | |
| Ngay trong tuan (ngan) | T2, T3, T4, T5, T6, T7, CN | Dung tren calendar header |
| Timezone | Asia/Ho_Chi_Minh (UTC+7) | Hien thi "gio Viet Nam" |
| Gio lam viec mac dinh | 07:00 - 21:00 | Theo thuc te phong kham VN |
| Nghi trua | 12:00 - 13:00 | Hien thi tren calendar bang khu vuc xam |

### 12.3 Vietnamese Text cho UI Elements

| Key (i18n) | Tieng Viet | Tieng Anh |
|-----------|-----------|-----------|
| `apt.dashboard` | Tong quan lich hen | Appointment Dashboard |
| `apt.calendar` | Lich hen | Calendar |
| `apt.newAppointment` | Dat lich hen moi | New Appointment |
| `apt.reschedule` | Doi lich | Reschedule |
| `apt.cancel` | Huy lich | Cancel |
| `apt.checkIn` | Nhan benh nhan | Check-in |
| `apt.checkOut` | Ket thuc kham | Check-out |
| `apt.queue` | Hang doi | Queue |
| `apt.callNext` | Goi so tiep theo | Call Next |
| `apt.recall` | Goi lai | Recall |
| `apt.skip` | Bo qua | Skip |
| `apt.walkIn` | Benh nhan den truc tiep | Walk-in |
| `apt.type.new_visit` | Kham moi | New Visit |
| `apt.type.follow_up` | Tai kham | Follow-up |
| `apt.type.emergency` | Cap cuu | Emergency |
| `apt.type.consultation` | Tu van | Consultation |
| `apt.type.telemedicine` | Kham tu xa | Telemedicine |
| `apt.type.procedure` | Thu thuat | Procedure |
| `apt.type.health_check` | Kham suc khoe | Health Check |
| `apt.type.vaccination` | Tiem chung | Vaccination |
| `apt.status.proposed` | De xuat | Proposed |
| `apt.status.pending` | Cho xac nhan | Pending |
| `apt.status.booked` | Da dat | Booked |
| `apt.status.confirmed` | Da xac nhan | Confirmed |
| `apt.status.arrived` | Da den | Arrived |
| `apt.status.in_consultation` | Dang kham | In Consultation |
| `apt.status.fulfilled` | Da kham xong | Completed |
| `apt.status.cancelled` | Da huy | Cancelled |
| `apt.status.noshow` | Vang mat | No-show |
| `apt.priority.routine` | Thuong | Routine |
| `apt.priority.urgent` | Khan cap | Urgent |
| `apt.priority.emergency` | Cap cuu | Emergency |
| `apt.conflict.doubleBooking` | Bac si da co lich hen vao thoi gian nay | Doctor already has an appointment at this time |
| `apt.conflict.patientOverlap` | Benh nhan da co lich hen khac gan thoi gian nay | Patient has another appointment near this time |
| `apt.conflict.outsideHours` | Ngoai gio lam viec cua bac si | Outside doctor's working hours |
| `apt.conflict.onLeave` | Bac si dang nghi phep | Doctor is on leave |
| `apt.waitTime` | Thoi gian cho | Wait Time |
| `apt.estimatedWait` | Thoi gian cho uoc tinh | Estimated Wait |
| `apt.noAppointments` | Khong co lich hen | No appointments |
| `apt.slotAvailable` | Khung gio trong | Available Slot |
| `apt.slotBusy` | Da dat | Booked |
| `apt.slotBlocked` | Da khoa | Blocked |
| `apt.reason.required` | Vui long nhap ly do kham (toi thieu 10 ky tu) | Please enter reason for visit (min 10 characters) |
| `apt.cancel.reason.required` | Vui long nhap ly do huy lich | Please enter cancellation reason |

### 12.4 Number Formatting

| Loai | Format | Vi du |
|------|--------|-------|
| So thu tu hang doi | 3 chu so | 001, 042, 100 |
| Ma lich hen | `YYYYMMDD-XXXX` | 20260317-0042 |
| Phan tram | `X,X%` (dau phay) | 78,5% |
| So dien thoai | `0XXX-XXX-XXXX` | 0912-345-6789 |

---

## 13. Usability Testing Plan

### 13.1 Test Scenarios

| # | Scenario | Actor | Thanh cong | Tieu chi do |
|---|----------|-------|-----------|-------------|
| T01 | Dat lich hen cho benh nhan co hen (biet ten benh nhan, biet bac si) | Le tan | Lich hen duoc tao thanh cong | Time <= 60s, Errors = 0 |
| T02 | Dat lich hen walk-in (benh nhan moi, chua co ho so) | Le tan | Lich hen + ho so duoc tao | Time <= 120s, Errors = 0 |
| T03 | Check-in benh nhan co hen (quet QR) | Le tan | Check-in thanh cong, so thu tu in | Time <= 15s |
| T04 | Check-in benh nhan co hen (tim theo ten) | Le tan | Check-in thanh cong | Time <= 20s |
| T05 | Goi so tiep theo trong hang doi | Dieu duong | So duoc goi, TV cap nhat | Time <= 5s |
| T06 | Doi lich hen bang drag-and-drop | Le tan | Lich hen chuyen slot moi | Time <= 30s, Errors = 0 |
| T07 | Huy lich hen tu danh sach | Le tan | Lich huy, slot giai phong | Time <= 20s |
| T08 | Tim slot trong cho bac si cu the ngay mai | Le tan | Tim duoc slot | Time <= 15s |
| T09 | Xem lich tuan cua bac si | Bac si | Hien thi dung lich | Time <= 5s (5-second rule) |
| T10 | Xem thong ke lich hen thang nay | Manager | Dashboard hien thi KPI | Time <= 5s |
| T11 | Cau hinh lich lam viec cho bac si moi | Admin | Lich duoc tao, slot tu dong sinh | Time <= 120s |
| T12 | Doc so thu tu tren TV display tu khoang cach 5m | Benh nhan | Doc dung so, ten, phong | 100% legibility |

### 13.2 Test Protocol

**So nguoi tham gia**: 5-8 nguoi cho moi vong test (3 le tan, 2 bac si, 1 dieu duong, 1 manager)

**Phuong phap**:
- Think-aloud protocol
- Task completion tracking (thoi gian, so loi, so click)
- SUS questionnaire sau moi vong
- Phong van sau test (5 phut)

**Moi truong**:
- Desktop: Laptop 14" (1920x1080) voi chuot va ban phim
- Tablet: iPad 10" (kiosk check-in scenario)
- TV: Man hinh 43" (queue display scenario, do tu 3m va 5m)

### 13.3 Success Metrics

| Chi so | Muc tieu | Phuong phap do |
|--------|---------|----------------|
| SUS Score | >= 75 (Above Average) | SUS questionnaire |
| Dat lich (T01) | <= 60 giay | Stopwatch |
| Check-in (T03/T04) | <= 20 giay | Stopwatch |
| Error rate dat lich | < 2% | Theo doi loi / tong thao tac |
| First-click success rate | >= 80% | Ghi nhan click dau tien co dung target khong |
| TV readability | 100% tai 5 met | Doc test voi 10 nguoi |
| Keyboard-only task completion | 100% cho tat ca core tasks | Test voi keyboard only |

### 13.4 Iteration Plan

- **Vong 1** (Sprint 3): Test wireframes/prototype voi 3 le tan — Focus: Navigation, mental model
- **Vong 2** (Sprint 4): Test interactive prototype voi 5 nhan vien — Focus: Task completion, speed
- **Vong 3** (Sprint 5): Test implemented UI voi 8 nhan vien — Focus: Real data, edge cases, accessibility
- **Vong UAT** (Sprint 9-10): Test thuc te tai phong kham — Focus: Full workflow, integration

---

## Phu luc A: State Machine Diagram — Appointment Status

```
                                    +---> [cancelled]
                                    |
[proposed] ---> [pending] ---> [booked] ---> [confirmed] ---> [arrived] ---> [in_consultation] ---> [fulfilled]
     |              |              |              |
     |              |              |              +---> [cancelled]
     |              |              +---> [noshow]
     |              |              |
     |              |              +---> [cancelled]
     |              +---> [cancelled]
     +---> [cancelled]

[noshow] ---> [arrived]  (reverse, chi Receptionist)

[*] ---> [entered_in_error]  (tu bat ky trang thai nao, chi Admin/Manager)
```

**UI Representation**:
- Terminal states (`fulfilled`, `cancelled`, `entered_in_error`): Khong co action button
- `noshow`: Co nut "Dao nguoc" (reverse) chi cho Receptionist
- Transition giua cac trang thai: Confirm dialog voi ly do (neu can)

---

## Phu luc B: API Response Time Budget

| Man hinh | API Calls | Budget | Ghi chu |
|----------|----------|--------|---------|
| S01 Dashboard | GET /dashboard + GET /dashboard/upcoming | < 500ms | Cache 30s |
| S02 Day View | GET /appointments (filter date+practitioner) + GET /slots | < 300ms | Prefetch ngay truoc/sau |
| S06 Dat lich | GET /availability + POST /conflicts/check | < 300ms moi call | Debounce 300ms |
| S09 Check-in | GET /check-ins + POST /check-in | < 200ms GET, < 500ms POST | Auto-focus |
| S11 Queue | GET /queues + WebSocket | < 200ms initial, < 500ms WS update | Realtime |
| S12 TV Display | WebSocket /queue/display | < 500ms update latency | Always connected |

---

## Phu luc C: Design Handoff Checklist

| # | Item | Trang thai | Nguoi nhan |
|---|------|-----------|-----------|
| 1 | Design tokens (CSS variables) | Hoan thanh | Frontend team |
| 2 | Component specs (7.1 - 7.9) | Hoan thanh | Frontend team |
| 3 | Screen wireframes (S01 - S26) | Hoan thanh (S01-S21 chi tiet, S22-S26 basic) | Frontend team |
| 4 | Interaction patterns (8.1 - 8.6) | Hoan thanh | Frontend team |
| 5 | Responsive breakpoints | Hoan thanh | Frontend team |
| 6 | Accessibility specs | Hoan thanh | Frontend + QA team |
| 7 | i18n keys | Hoan thanh | Frontend team |
| 8 | Usability test plan | Hoan thanh | QA team |
| 9 | API response time budget | Hoan thanh | Backend team |
| 10 | WebSocket channel specs | Hoan thanh | Backend + Frontend team |
