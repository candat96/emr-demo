# Module 15: Phong mo & Phau thuat — UX Design Specification

## Lich su thay doi

| Phien ban | Ngay | Tac gia | Mo ta |
|-----------|------|---------|-------|
| 1.0 | 2026-03-18 | UX-EMR Agent | Tao tai lieu ban dau |

---

## 1. Design System Foundation — Surgery-Specific Tokens

### 1.1 Surgery Color Palette

Ke thua color palette chung tu Design System (Module 01). Phan nay bo sung cac token dac thu cho module Phong mo.

#### Mau trang thai phong mo (OR Status Colors)

```css
/* Phong mo — trang thai real-time */
--or-available: #16A34A;           /* Trong — xanh la */
--or-available-bg: #F0FDF4;
--or-in-use: #DC2626;              /* Dang su dung — do */
--or-in-use-bg: #FEF2F2;
--or-cleaning: #CA8A04;            /* Dang ve sinh — vang */
--or-cleaning-bg: #FEFCE8;
--or-maintenance: #EA580C;         /* Bao tri — cam */
--or-maintenance-bg: #FFF7ED;
--or-out-of-service: #6B7280;      /* Ngung hoat dong — xam */
--or-out-of-service-bg: #F9FAFB;
```

#### Mau uu tien ca mo (Surgery Priority Colors)

```css
/* Phan loai uu tien ca mo */
--priority-elective: #2563EB;      /* Chuong trinh — xanh duong */
--priority-elective-bg: #EFF6FF;
--priority-urgent: #EA580C;        /* Khan — cam */
--priority-urgent-bg: #FFF7ED;
--priority-emergency: #DC2626;     /* Cap cuu — do */
--priority-emergency-bg: #FEF2F2;
--priority-emergency-pulse: #DC2626; /* Animation pulse cho emergency */
```

#### Mau trang thai ca mo (Surgery Status Colors)

```css
/* Trang thai ca mo tren calendar/board */
--surgery-scheduled: #2563EB;      /* Da len lich — xanh duong */
--surgery-scheduled-bg: #EFF6FF;
--surgery-confirmed: #7C3AED;      /* Da xac nhan — tim */
--surgery-confirmed-bg: #F5F3FF;
--surgery-in-progress: #16A34A;    /* Dang thuc hien — xanh la */
--surgery-in-progress-bg: #F0FDF4;
--surgery-completed: #6B7280;      /* Hoan thanh — xam */
--surgery-completed-bg: #F9FAFB;
--surgery-cancelled: #DC2626;      /* Da huy — do */
--surgery-cancelled-bg: #FEF2F2;
--surgery-postponed: #CA8A04;      /* Da hoan — vang */
--surgery-postponed-bg: #FEFCE8;
```

#### Mau WHO Surgical Safety Checklist

```css
/* 3 phase cua WHO Checklist — moi phase co mau rieng de phan biet ro rang */
--who-sign-in: #7C3AED;           /* Sign In — tim */
--who-sign-in-bg: #F5F3FF;
--who-sign-in-border: #DDD6FE;
--who-time-out: #EA580C;           /* Time Out — cam */
--who-time-out-bg: #FFF7ED;
--who-time-out-border: #FED7AA;
--who-sign-out: #2563EB;           /* Sign Out — xanh duong */
--who-sign-out-bg: #EFF6FF;
--who-sign-out-border: #BFDBFE;
--who-completed: #16A34A;          /* Item da hoan thanh — xanh la */
--who-pending: #CA8A04;            /* Item chua hoan thanh — vang */
--who-na: #94A3B8;                 /* Item N/A — xam */
```

#### Mau giai doan phau thuat (Surgical Phase Colors)

```css
/* Timeline phau thuat — moi giai doan co mau rieng */
--phase-patient-in: #64748B;       /* Patient In — xam */
--phase-anesthesia: #7C3AED;       /* Gay me — tim */
--phase-incision: #DC2626;         /* Rach da — do */
--phase-procedure: #2563EB;        /* Phau thuat — xanh duong */
--phase-closing: #EA580C;          /* Dong o mo — cam */
--phase-recovery: #16A34A;         /* Hoi suc — xanh la */
```

#### Mau kiem dem dung cu (Instrument Count Colors)

```css
/* Kiem dem dung cu — patient safety critical */
--count-matched: #16A34A;          /* So dem khop — xanh la */
--count-matched-bg: #F0FDF4;
--count-mismatch: #DC2626;         /* So dem KHONG khop — do dam */
--count-mismatch-bg: #FEF2F2;
--count-pending: #CA8A04;          /* Chua kiem dem — vang */
--count-pending-bg: #FEFCE8;
```

#### Mau Aldrete Score (PACU)

```css
/* Aldrete Score — danh gia hoi suc */
--aldrete-good: #16A34A;           /* >= 9: du dieu kien xuat — xanh la */
--aldrete-good-bg: #F0FDF4;
--aldrete-moderate: #CA8A04;       /* 7-8: can theo doi them — vang */
--aldrete-moderate-bg: #FEFCE8;
--aldrete-poor: #DC2626;           /* < 7: can can thiep — do */
--aldrete-poor-bg: #FEF2F2;
```

#### Dark Mode — Phong mo (anh sang yeu, man hinh treo tren tuong)

```css
[data-theme="dark"] {
  /* Nen toi hon cho phong mo — giam choi mat */
  --or-bg-primary: #0C1222;
  --or-bg-secondary: #161E2E;
  --or-bg-surface: #1F2937;
  --or-bg-elevated: #374151;
  --or-text-primary: #F1F5F9;
  --or-text-secondary: #94A3B8;
  --or-border-default: #374151;

  /* Mau canh bao van giu do tuong phan cao trong dark mode */
  --or-alert-critical: #EF4444;
  --or-alert-critical-bg: #450A0A;
  --or-alert-warning: #F59E0B;
  --or-alert-warning-bg: #451A03;
  --or-alert-success: #22C55E;
  --or-alert-success-bg: #052E16;
}
```

### 1.2 Typography bo sung cho Phong mo

```css
/* Timer / Countdown — hien thi lon, ro rang trong phong mo */
--font-timer: 'JetBrains Mono', monospace;
--timer-size-lg: 3rem;        /* 48px — timer chinh tren man hinh phong mo */
--timer-size-md: 2rem;        /* 32px — timer phu */
--timer-size-sm: 1.5rem;      /* 24px — elapsed time nho */

/* Vital Signs Chart — so lieu chinh xac */
--font-vitals: 'JetBrains Mono', monospace;
--vitals-size-current: 2rem;  /* 32px — gia tri hien tai */
--vitals-size-label: 0.75rem; /* 12px — nhan */
```

### 1.3 Spacing va Layout dac thu

```css
/* Phong mo — man hinh lon, can thong tin day du */
--or-panel-gap: 1rem;          /* 16px — khoang cach giua cac panel */
--or-card-padding: 1rem;       /* 16px — padding trong card */
--or-header-height: 64px;      /* Patient banner height */
--or-sidebar-width: 280px;     /* Sidebar navigation */
--or-timeline-row-height: 48px;/* Chieu cao moi hang trong timeline */
```

### 1.4 Component Shadows & Borders

```css
/* Card phong mo — can noi bat hon vi nhieu thong tin */
--or-card-shadow: 0 1px 3px rgb(0 0 0 / 0.1);
--or-card-border: 1px solid var(--color-neutral-200);
--or-card-radius: 8px;

/* Alert card — noi bat hon card thuong */
--or-alert-shadow: 0 4px 6px rgb(0 0 0 / 0.1);

/* Phase indicator — left border day 4px */
--or-phase-border-width: 4px;
```

---

## 2. User Personas

### 2.1 Persona: Phau thuat vien (Surgeon)

**Demographics**
- Tuoi: 35-55
- Kinh nghiem: 10-25 nam
- Tech proficiency: Trung binh — thap (khong co nhieu thoi gian hoc tool moi)
- Thiet bi: Desktop workstation (primary — phong lam viec), Tablet (phong mo — xem hinh anh)

**Boi canh su dung**
- Mo 2-5 ca/ngay (chuyen khoa ngoai tong quat), 1-3 ca/ngay (chuyen khoa sau)
- Thoi gian giua 2 ca: 15-30 phut (turnover time)
- Ap luc thoi gian cuc cao khi dang trong phong mo
- Thuong dictat (doc) ghi chu roi dieu duong nhap lieu
- Can xem nhanh hinh anh CDHA, ket qua XN truoc mo

**Diem dau (Pain Points)**
- Nhap lieu sau mo mat thoi gian — muon dung template + voice-to-text
- Qua nhieu buoc hanh chinh truoc khi bat dau mo
- Tim kiem thong tin benh nhan cu mat thoi gian
- Khong muon bi interrupt boi alert khong quan trong

**Nhu cau**
- Template mo teo theo chuyen khoa (orthopedic, cardiac, general...)
- 1-click ghi nhan timestamp (Patient In, Incision, Procedure End...)
- Xem tong quan benh nhan (di ung, thuoc, tien su) trong 5 giay
- Ky so nhanh tren tablet
- Dictation/voice input cho operative note

### 2.2 Persona: Bac si gay me (Anesthesiologist)

**Demographics**
- Tuoi: 30-50
- Kinh nghiem: 5-20 nam
- Tech proficiency: Trung binh — kha (quen voi thiet bi monitoring)
- Thiet bi: Desktop (phong lam viec), Man hinh cam ung lon (trong phong mo), Tablet (bedside)

**Boi canh su dung**
- Gay me 3-6 ca/ngay
- Theo doi sinh hieu lien tuc trong suot ca mo (co the 1-8 tieng)
- Can ghi nhan thuoc, dich truyen, sinh hieu theo thoi gian thuc
- Lam viec trong moi truong anh sang yeu (phong mo)

**Diem dau (Pain Points)**
- Nhap lieu sinh hieu thu cong moi 5 phut — mat tap trung khoi benh nhan
- Khong phat hien kip thoi tuong tac thuoc
- Dark mode khong du tot — choi mat
- Chuyen doi giua nhieu man hinh mat thoi gian

**Nhu cau**
- Tu dong nhan sinh hieu tu patient monitor (neu tich hop)
- Canh bao tuong tac thuoc gay me ngay khi nhap lieu
- Bieu do sinh hieu real-time, de doc trong anh sang yeu
- Quick-add thuoc tu danh sach thuoc gay me thuong dung (favorites)
- Form danh gia tien phau voi auto-load du lieu tu ho so

### 2.3 Persona: Dieu duong phong mo (OR Nurse — Circulating Nurse)

**Demographics**
- Tuoi: 25-45
- Kinh nghiem: 3-15 nam
- Tech proficiency: Trung binh
- Thiet bi: Desktop (workstation trong phong mo), Tablet (di dong trong phong mo)

**Boi canh su dung**
- Phu trach 1-2 phong mo/ngay
- Thuc hien WHO checklist, kiem dem dung cu, ghi nhan vat tu
- La nguoi "quarterback" — dieu phoi moi thu trong phong mo
- Deo gang tay y te — can touch target lon

**Diem dau (Pain Points)**
- Kiem dem dung cu bang giay — de sai sot
- WHO checklist tren giay — khong enforce duoc hard-stop
- Ghi nhan vat tu thu cong — mat thoi gian, de thieu
- Nhieu thu can lam cung luc — cognitive overload

**Nhu cau**
- WHO checklist dien tu voi hard-stop enforcement
- Kiem dem dung cu voi barcode scan — nhanh va chinh xac
- Touch target >= 48px (deo gang tay)
- Interface don gian, it buoc, font lon
- Canh bao do khi so dem dung cu khong khop — KHONG duoc bo qua

---

## 3. Layout Architecture

### 3.1 Cau truc tong the (Desktop 1280px+)

```
+------------------------------------------------------------------+
| Top Navigation Bar (64px)                                         |
| [Logo] [Module Nav] [Search] [Notifications] [User Menu]         |
+------------------------------------------------------------------+
| Patient Banner — Sticky (khi dang trong context 1 ca mo)   (56px)|
| [Ten BN] [Ma BN] [Tuoi/Gioi] [Di ung!] [Chan doan] [Phong mo]  |
+----------+-------------------------------------------------------+
| Sidebar  | Main Content Area                                      |
| (280px)  |                                                       |
|          | +---------------------------------------------------+ |
| [Lich mo]| | Tab Bar / Breadcrumb                               | |
| [Phong mo]| +---------------------------------------------------+ |
| [E-kip]  | |                                                   | |
| [WHO CL] | | Content Area                                      | |
| [Gay me] | | (thay doi theo man hinh)                           | |
| [Trong mo]| |                                                   | |
| [Sau mo] | |                                                   | |
| [PACU]   | |                                                   | |
| [Vat tu] | |                                                   | |
| [Bao cao]| |                                                   | |
| [Nhat ky]| |                                                   | |
|          | +---------------------------------------------------+ |
+----------+-------------------------------------------------------+
| Footer: OR Status Bar — trang thai phong mo real-time       (40px)|
| [OR-01: In Use] [OR-02: Available] [OR-03: Cleaning] ...         |
+------------------------------------------------------------------+
```

### 3.2 Layout trong phong mo (OR Display Mode)

Khi dang trong ca mo, giao dien chuyen sang "OR Display Mode" — toi uu cho man hinh lon treo trong phong mo, font lon, it chi tiet, tap trung vao thong tin quan trong nhat.

```
+------------------------------------------------------------------+
| OR Display Header — Dark Background                         (80px)|
| [PHONG MO OR-03]  [BS. NGUYEN VAN A]  [TIMER: 02:15:30]        |
| [BN: TRAN THI B — F/45 — Di ung: Penicillin!]                   |
+------------------------------------------------------------------+
|                          |                                        |
| WHO Checklist Status     | Vital Signs Real-time                  |
| [x] Sign In  (12:30)    | HR: 72 bpm                             |
| [x] Time Out (12:45)    | BP: 120/80 mmHg                        |
| [ ] Sign Out             | SpO2: 99%                              |
|                          | EtCO2: 35 mmHg                         |
| Surgery Phase            | Temp: 36.5C                            |
| [Patient In: 12:15]     |                                        |
| [Anesthesia: 12:30]     | +----------------------------------+   |
| [Incision:   12:50]     | | Vital Signs Chart (line chart)   |   |
| [>> DANG MO: 01:25:30]  | | (auto-scroll, 5-min intervals)   |   |
|                          | +----------------------------------+   |
| Instrument Count         |                                        |
| Initial: 47/47 OK       | Thuoc gay me                           |
| Closing: Pending         | - Propofol 200mg IV 12:30              |
|                          | - Fentanyl 100mcg IV 12:28             |
+------------------------------------------------------------------+
```

### 3.3 Layout Tablet (768px - 1279px)

```
+------------------------------------------+
| Top Nav (compact)                  (56px)|
+------------------------------------------+
| Patient Banner (compact)           (48px)|
+------------------------------------------+
| Tab Navigation                           |
| [Checklist] [Timer] [Vitals] [Meds]     |
+------------------------------------------+
|                                          |
| Single Panel Content                     |
| (full width, touch-optimized)            |
|                                          |
| Touch targets >= 48px                    |
| Font size += 2px so voi desktop          |
|                                          |
+------------------------------------------+
| Bottom Action Bar                  (56px)|
| [Primary Action Button]                  |
+------------------------------------------+
```

### 3.4 Layout Mobile (< 768px)

Module Phong mo KHONG thiet ke day du cho mobile. Chi ho tro cac tac vu thiet yeu:

- Xem lich mo (read-only)
- Nhan notification ca mo
- Acknowledge phan cong e-kip
- Xem trang thai phong mo
- Xem ket qua ca mo (read-only)

---

## 4. Screen Inventory

| # | Man hinh | URL Path | Vai tro chinh | Do uu tien |
|---|----------|----------|---------------|------------|
| S01 | OR Schedule Board (Gantt) | `/surgery/schedule` | Truong khoa, PTV, DD | Cao |
| S02 | Surgery Request Form | `/surgery/request/new` | PTV | Cao |
| S03 | Surgery Detail View | `/surgery/:id` | Tat ca | Cao |
| S04 | OR Room Status Board | `/surgery/rooms` | DD phong mo, Truong khoa | Cao |
| S05 | Pre-op Assessment Form | `/surgery/:id/pre-op` | BS gay me | Cao |
| S06 | Surgical Consent Form | `/surgery/:id/consent` | PTV, BN | Cao |
| S07 | WHO Checklist | `/surgery/:id/checklist` | DD phong mo | Cao |
| S08 | Intra-op Timer & Phase | `/surgery/:id/timer` | DD vong ngoai | Cao |
| S09 | Anesthesia Record | `/surgery/:id/anesthesia` | BS gay me | Cao |
| S10 | Intra-op Note | `/surgery/:id/operative-note` | PTV | Cao |
| S11 | Instrument Count | `/surgery/:id/instrument-count` | DD dung cu | Cao |
| S12 | Surgical Team Assignment | `/surgery/:id/team` | Truong khoa | Trung binh |
| S13 | Post-op Note | `/surgery/:id/post-op` | PTV, BS gay me | Cao |
| S14 | PACU Dashboard | `/surgery/pacu` | DD hoi suc | Cao |
| S15 | PACU Patient Record | `/surgery/pacu/:id` | DD hoi suc | Cao |
| S16 | Surgery Materials | `/surgery/:id/materials` | DD dung cu | Trung binh |
| S17 | Complication Report | `/surgery/:id/complication` | PTV | Trung binh |
| S18 | Operative Report (PDF) | `/surgery/:id/report` | PTV | Trung binh |
| S19 | Cancellation Form | `/surgery/:id/cancel` | Truong khoa | Thap |
| S20 | OR Utilization Dashboard | `/surgery/analytics` | Truong khoa, BGD | Trung binh |
| S21 | Surgery Audit Log | `/surgery/audit-log` | Admin, Auditor | Thap |
| S22 | OR Configuration | `/admin/surgery/config` | Admin | Thap |

---

## 5. Wireframe Descriptions

### 5.1 S01 — OR Schedule Board (Lich phong mo dang Gantt)

**Muc dich**: Hien thi toan bo lich mo cua tat ca phong mo theo ngay/tuan, cho phep xep lich, phien thi xung dot, va drag-and-drop doi gio/phong.

**Layout**:

```
+------------------------------------------------------------------+
| Header                                                            |
| [< Hom qua] [Hom nay: 18/03/2026] [Ngay mai >] [Tuan] [Thang] |
| Filter: [Phong mo v] [PTV v] [Chuyen khoa v] [Trang thai v]    |
| [+ Tao lich mo]                                                   |
+------------------------------------------------------------------+
| Truc Y: Phong mo    | Truc X: Thoi gian (7:00 — 20:00)          |
|                      | 7:00  8:00  9:00  10:00 11:00 12:00 ...  |
+----------------------+--------------------------------------------+
| OR-01 (General)      | [====BN Tran A - Cat ruot thua====]        |
|                      |              [===BN Le B - Thoat vi===]    |
+----------------------+--------------------------------------------+
| OR-02 (Cardiac)      | [========BN Pham C - Bypass========]       |
|                      |                                            |
+----------------------+--------------------------------------------+
| OR-03 (Ortho)        | [==BN Nguyen D - Thay khop==]              |
|                      |        [==BN Vo E - Ket hop xuong==]       |
+----------------------+--------------------------------------------+
| OR-04 (Emergency)    |    [!!! BN Hoang F - Cap cuu bung !!!]    |
|                      |                                            |
+----------------------+--------------------------------------------+
```

**Chi tiet tuong tac**:
- Moi thanh (bar) tren Gantt la 1 ca mo, do dai tuong ung thoi gian du kien
- Mau sac theo trang thai: Scheduled (xanh duong), In Progress (xanh la nhan nhay), Completed (xam), Cancelled (do gach ngang), Emergency (do + icon canh bao)
- Hover len bar: tooltip hien thi chi tiet nhanh (ten BN, loai PT, PTV, trang thai, gio bat dau/ket thuc)
- Click vao bar: mo Surgery Detail View (S03) trong drawer ben phai
- Drag-and-drop bar: doi gio hoac doi phong mo (chi role Truong khoa). He thong kiem tra xung dot truoc khi cho phep drop
- Ca Emergency: bar mau do, co icon canh bao, va animation pulse nhe de noi bat
- Xung dot lich: bar bi overlap hien thi border do + tooltip canh bao
- Nut [+ Tao lich mo]: mo Surgery Request Form (S02)

**Antd Components su dung**:
- `antd` Calendar custom + thu vien Gantt (react-gantt-timeline hoac custom)
- `Select` cho filter
- `DatePicker` cho chon ngay
- `Drawer` cho chi tiet ca mo
- `Tooltip` cho hover info
- `Badge` cho so ca mo trong ngay

### 5.2 S02 — Surgery Request Form (Yeu cau mo)

**Muc dich**: Phau thuat vien tao yeu cau mo moi cho benh nhan.

**Layout**: Form multi-step (Stepper) — 4 buoc:

**Buoc 1: Thong tin benh nhan & Chan doan**
```
+------------------------------------------------------------------+
| Stepper: [1. Benh nhan*] [2. Phau thuat] [3. E-kip] [4. Xac nhan]|
+------------------------------------------------------------------+
| Tim benh nhan: [_________________ Search by name/ID _____________]|
|                                                                    |
| +--------------------------------------------------------------+ |
| | Patient Card (auto-fill sau khi chon)                         | |
| | Ten: TRAN THI B | Ma BN: BN-20260001 | Tuoi: 45 | Gioi: Nu  | |
| | Di ung: [!Penicillin] [!Latex]                                | |
| | Benh nen: Tinh mach ha chi, Tang huyet ap                     | |
| | BHYT: DN-123456789 (con han)                                  | |
| +--------------------------------------------------------------+ |
|                                                                    |
| Chan doan truoc mo (ICD-10)*: [K35.80 - Viem ruot thua cap v]    |
| Mo ta chan doan*: [Viem ruot thua cap chua co bien chung_______]  |
| Ghi chu dac biet: [________________________________________]      |
+------------------------------------------------------------------+
| [Huy] [<< Quay lai]                                [Tiep theo >>]|
+------------------------------------------------------------------+
```

**Buoc 2: Thong tin phau thuat**
```
+------------------------------------------------------------------+
| Loai phau thuat (ICD-9-CM/CPT)*: [47.09 - Cat ruot thua khac v] |
| Ten phau thuat*: [Cat ruot thua noi soi______________________]   |
| Vi tri (Laterality): ( ) Trai  ( ) Phai  ( ) Hai ben  (x) N/A   |
|                                                                    |
| Muc uu tien*:  (x) Chuong trinh  ( ) Khan  ( ) Cap cuu           |
|   [!] Ca cap cuu: co the bo qua consent va pre-op assessment      |
|                                                                    |
| Phong mo*: [OR-01 (General) — Trong v]                            |
|   Trang thai phong: [V] Trong  [X] Dang dung  [~] Ve sinh        |
|                                                                    |
| Ngay mo*: [20/03/2026]  Gio bat dau*: [08:00]                    |
| Thoi gian du kien*: [90] phut                                     |
|                                                                    |
| [!] Khong co xung dot lich                                        |
| hoac                                                               |
| [!! CANH BAO] Xung dot: PTV Nguyen Van A da co ca mo luc 08:30   |
|                                                                    |
| Loai gay me du kien: [Gay me toan than (General) v]               |
| Yeu cau dac biet: [Can C-arm, Can Cell Saver___________________] |
+------------------------------------------------------------------+
```

**Buoc 3: Phan cong e-kip**
```
+------------------------------------------------------------------+
| PTV chinh*: [BS. Nguyen Van A — Ngoai tong quat v]               |
|   [V] Chung chi phu hop  |  Lich: Trong                          |
|                                                                    |
| PTV phu: [BS. Le Van B v]                                         |
| BS Gay me*: [BS. Pham Thi C — Gay me hoi suc v]                  |
|   [V] Chung chi phu hop  |  Lich: Trong                          |
|                                                                    |
| DD Dung cu (Scrub)*: [DD. Tran Thi D v]                          |
| DD Vong ngoai (Circulating)*: [DD. Hoang Van E v]                |
| KTV Gay me: [KTV. Vo Van F v]                                     |
|                                                                    |
| [! Toi thieu: 1 PTV chinh, 1 BS Gay me, 1 DD Dung cu, 1 DD VN] |
+------------------------------------------------------------------+
```

**Buoc 4: Xac nhan & Gui**
```
+------------------------------------------------------------------+
| === TOM TAT YEU CAU MO ===                                       |
|                                                                    |
| Benh nhan: TRAN THI B (BN-20260001) — Nu, 45 tuoi                |
| Chan doan: K35.80 — Viem ruot thua cap                            |
| Phau thuat: Cat ruot thua noi soi (47.09)                         |
| Phong mo: OR-01 | Ngay: 20/03/2026 | Gio: 08:00 | ~90 phut      |
| Uu tien: Chuong trinh                                             |
|                                                                    |
| E-kip:                                                             |
| - PTV chinh: BS. Nguyen Van A                                     |
| - BS Gay me: BS. Pham Thi C                                       |
| - DD Dung cu: DD. Tran Thi D                                      |
| - DD Vong ngoai: DD. Hoang Van E                                  |
|                                                                    |
| Checklist truoc mo:                                                |
| [X] Chan doan ICD-10                                              |
| [!] Danh gia tien phau: CHUA HOAN THANH                          |
| [!] Phieu dong y phau thuat: CHUA KY                             |
| [X] Ket qua XN tien phau: Co (CBC 15/03, PT/INR 15/03)          |
|                                                                    |
| [Huy] [<< Quay lai]                         [Gui yeu cau mo >>]  |
+------------------------------------------------------------------+
```

### 5.3 S05 — Pre-op Assessment Form (Danh gia tien phau)

**Muc dich**: Bac si gay me danh gia tinh trang benh nhan truoc mo, xac nhan du dieu kien gay me.

**Layout**: Form dai voi cac section co the collapse/expand.

```
+------------------------------------------------------------------+
| Patient Banner (sticky)                                           |
| [TRAN THI B] [BN-20260001] [Nu/45] [!Di ung: Penicillin, Latex] |
+------------------------------------------------------------------+
|                                                                    |
| == DANH GIA TIEN PHAU ==                                         |
|                                                                    |
| [Section 1: Tien su gay me] [v Expand]                            |
| +--------------------------------------------------------------+ |
| | Da tung gay me truoc: (x) Co  ( ) Khong                      | |
| | Lan gay me gan nhat: [10/2024] Loai: [Toan than]              | |
| | Bien chung gay me truoc do: ( ) Khong  ( ) Co: [__________]   | |
| | Tien su gia dinh ve gay me: ( ) Binh thuong ( ) Bat thuong    | |
| +--------------------------------------------------------------+ |
|                                                                    |
| [Section 2: Phan loai ASA] [v Expand]                             |
| +--------------------------------------------------------------+ |
| | ASA Physical Status*:                                         | |
| | ( ) ASA I — Benh nhan khoe manh                               | |
| | (x) ASA II — Benh he thong nhe (VD: tang HA kiem soat tot)    | |
| | ( ) ASA III — Benh he thong nang                              | |
| | ( ) ASA IV — Benh he thong nang de doa tinh mang              | |
| | ( ) ASA V — Benh nhan hap hoi                                 | |
| | ( ) ASA VI — Chet nao, cho lay tang                           | |
| | [ ] Them E (Emergency)                                        | |
| +--------------------------------------------------------------+ |
|                                                                    |
| [Section 3: Danh gia duong tho] [v Expand]                        |
| +--------------------------------------------------------------+ |
| | Mallampati Score*: ( ) I  (x) II  ( ) III  ( ) IV             | |
| |   [Hinh minh hoa Mallampati I-IV]                             | |
| |                                                                | |
| | Thyromental distance: [6.5] cm                                 | |
| | Mo mieng: [4] cm                                               | |
| | Co van dong co: ( ) Binh thuong (x) Han che                   | |
| | Rang: ( ) Binh thuong ( ) Rang gia ( ) Rang lung lay           | |
| | Nguy co dat NKQ kho: ( ) Thap  (x) Trung binh  ( ) Cao       | |
| +--------------------------------------------------------------+ |
|                                                                    |
| [Section 4: Benh ly nen & Thuoc dang dung]                        |
| +--------------------------------------------------------------+ |
| | === Tu dong load tu ho so benh nhan (Module 1) ===            | |
| | Benh nen: Tang huyet ap (I10), Dai thao duong type 2 (E11)   | |
| | Thuoc dang dung:                                               | |
| | - Amlodipine 5mg 1v/ngay                                      | |
| | - Metformin 500mg 2v/ngay                                     | |
| | [! Kiem tra tuong tac thuoc gay me tu dong]                    | |
| +--------------------------------------------------------------+ |
|                                                                    |
| [Section 5: Di ung] — HIGHLIGHTED DO                               |
| +--------------------------------------------------------------+ |
| | === Tu dong load tu ho so (Module 1) ===                      | |
| | [! PENICILLIN — Phan ung: Soc phan ve — Muc do: Nang]        | |
| | [! LATEX — Phan ung: Phat ban — Muc do: Trung binh]          | |
| +--------------------------------------------------------------+ |
|                                                                    |
| [Section 6: Ket qua XN tien phau]                                 |
| +--------------------------------------------------------------+ |
| | === Tu dong load tu Module 5 (Laboratory) ===                 | |
| | [V] CBC: 15/03/2026 — Binh thuong                             | |
| | [V] PT/INR: 15/03/2026 — INR 1.1 (binh thuong)               | |
| | [V] Creatinine: 15/03/2026 — 0.9 mg/dL                       | |
| | [V] ECG: 14/03/2026 — Nhip xoang deu                         | |
| | [!] Chest X-ray: CHUA CO — Can bo sung                        | |
| |                                                                | |
| | [! CANH BAO: XN tien phau thieu 1 mon — Chest X-ray]         | |
| +--------------------------------------------------------------+ |
|                                                                    |
| [Section 7: NPO Status (Nhin an)]                                 |
| +--------------------------------------------------------------+ |
| | An ran cuoi cung: [07:00 ngay 19/03/2026]                     | |
| | Uong nuoc trong cuoi: [22:00 ngay 19/03/2026]                | |
| | Thoi gian nhin an ran: 25 gio [V OK >= 6 gio]                 | |
| | Thoi gian nhin nuoc: 10 gio [V OK >= 2 gio]                   | |
| +--------------------------------------------------------------+ |
|                                                                    |
| [Section 8: Ke hoach gay me]                                       |
| +--------------------------------------------------------------+ |
| | Loai gay me du kien: [Gay me toan than (General) v]           | |
| | Phuong phap: [Dat NKQ (Endotracheal intubation) v]            | |
| | Giam dau sau mo: [PCA Morphine v]                              | |
| | Ghi chu ke hoach: [________________________________]           | |
| +--------------------------------------------------------------+ |
|                                                                    |
| [Section 9: Ket luan]*                                             |
| +--------------------------------------------------------------+ |
| | (x) DU DIEU KIEN gay me — cho phep tien hanh phau thuat      | |
| | ( ) CAN BO SUNG XN — chi dinh them: [__________________]     | |
| | ( ) CHONG CHI DINH — ly do: [__________________________]     | |
| +--------------------------------------------------------------+ |
|                                                                    |
| [Huy]                              [Luu nhap] [Ky so & Hoan thanh]|
+------------------------------------------------------------------+
```

### 5.4 S07 — WHO Surgical Safety Checklist

**Muc dich**: Thuc hien WHO Surgical Safety Checklist dien tu voi hard-stop enforcement. Day la man hinh PATIENT SAFETY CRITICAL — thiet ke phai cuc ky ro rang, khong cho phep nham lan.

**Layout**: 3 tab lon tuong ung 3 phase, moi tab co progress indicator.

```
+------------------------------------------------------------------+
| Patient Banner (sticky)                                           |
| [TRAN THI B] [BN-20260001] [Nu/45] [!Di ung: Penicillin, Latex] |
| [PT: Cat ruot thua noi soi] [Phong: OR-01] [PTV: BS. Nguyen A]  |
+------------------------------------------------------------------+
|                                                                    |
| +==================+==================+==================+        |
| | SIGN IN          | TIME OUT         | SIGN OUT         |        |
| | (Truoc gay me)   | (Truoc rach da)  | (Truoc roi PM)   |        |
| | [10/10 V]        | [0/7 Khoa]       | [0/5 Khoa]       |        |
| | 12:30 Hoan thanh | Chua bat dau     | Chua bat dau     |        |
| +==================+==================+==================+        |
|                                                                    |
| === SIGN IN — Truoc khi gay me ===                                |
| Trang thai: DA HOAN THANH (12:30)                                 |
| Nguoi thuc hien: DD. Hoang Van E                                  |
|                                                                    |
| +--------------------------------------------------------------+ |
| | # | Noi dung                        | Nguoi TH  | V | Gio   | |
| |---|----------------------------------|-----------|---|-------| |
| | 1 | Xac nhan danh tinh benh nhan    | DD        | V | 12:20 | |
| | 2 | Xac nhan vi tri PT da danh dau  | PTV       | V | 12:21 | |
| | 3 | Xac nhan loai phau thuat        | PTV       | V | 12:22 | |
| | 4 | Xac nhan dong y PT da ky        | DD        | V | 12:22 | |
| | 5 | Danh dau vi tri mo (site mark)  | PTV       | V | 12:23 | |
| | 6 | Kiem tra an toan gay me         | BS GM     | V | 12:25 | |
| | 7 | Pulse oximeter hoat dong        | BS GM     | V | 12:25 | |
| | 8 | Kiem tra di ung da biet         | BS GM     | V | 12:26 | |
| | 9 | Danh gia nguy co duong tho kho  | BS GM     | V | 12:27 | |
| |10 | Danh gia nguy co mat mau >500ml | BS GM     | V | 12:28 | |
| +--------------------------------------------------------------+ |
|                                                                    |
| Tien trinh: [=========================] 10/10 (100%)              |
| [Khong the chuyen sang TIME OUT neu chua 100%]                    |
+------------------------------------------------------------------+

=== TIME OUT Tab (khi click) ===

| === TIME OUT — Truoc khi rach da ===                              |
| Trang thai: DANG THUC HIEN (3/7)                                 |
|                                                                    |
| +--------------------------------------------------------------+ |
| | # | Noi dung                        | Nguoi TH  | V | Gio   | |
| |---|----------------------------------|-----------|---|-------| |
| | 1 | Tat ca thanh vien tu gioi thieu  | Toan ekip | V | 12:40 | |
| | 2 | Xac nhan lai ten BN, vi tri, PT  | Toan ekip | V | 12:41 | |
| | 3 | Khang sinh du phong trong 60 phut| BS GM     | V | 12:42 | |
| | 4 | Du kien nguy hiem — PTV         | PTV       | [ ]|       | |
| | 5 | Du kien nguy hiem — Gay me      | BS GM     | [ ]|       | |
| | 6 | Du kien nguy hiem — DD          | DD        | [ ]|       | |
| | 7 | Hinh anh can thiet da hien thi  | PTV       | [ ]|       | |
| +--------------------------------------------------------------+ |
|                                                                    |
| Tien trinh: [=========>              ] 3/7 (43%)                  |
|                                                                    |
| [!! KHONG THE GHI NHAN INCISION TIME NEU CHUA 100%]              |
+------------------------------------------------------------------+

=== SIGN OUT Tab ===

| === SIGN OUT — Truoc khi benh nhan roi phong mo ===               |
| Trang thai: BI KHOA (phai hoan thanh Time Out truoc)              |
|                                                                    |
| +--------------------------------------------------------------+ |
| | # | Noi dung                        | Nguoi TH  | V | Gio   | |
| |---|----------------------------------|-----------|---|-------| |
| | 1 | Xac nhan ten thu thuat da TH    | DD        | [ ]|       | |
| | 2 | Kiem dem dung cu, gac, kim       | DD        | [ ]|       | |
| |   | [Lien ket -> Instrument Count]   |           |   |       | |
| | 3 | Dan nhan benh pham (specimen)   | DD        | [ ]|       | |
| | 4 | Van de thiet bi can giai quyet?  | Toan ekip | [ ]|       | |
| | 5 | Ke hoach hoi phuc & hau phau    | PTV+GM    | [ ]|       | |
| +--------------------------------------------------------------+ |
|                                                                    |
| [!! Item 2 lien ket voi Instrument Count — phai MATCH truoc]     |
+------------------------------------------------------------------+
```

**Tuong tac dac biet**:
- Moi item co checkbox lon (48px touch target) — click de danh dau hoan thanh
- Khi danh dau, tu dong ghi nhan timestamp va user hien tai
- Item co the danh dau "N/A" voi ly do bat buoc (vi du: site marking khong ap dung cho phau thuat khong co laterality)
- Tab TIME OUT bi khoa (disabled, mau xam) cho den khi SIGN IN = 100%
- Tab SIGN OUT bi khoa cho den khi TIME OUT = 100%
- Item 2 trong SIGN OUT ("Kiem dem dung cu") lien ket truc tiep voi man hinh Instrument Count (S11) — chi duoc check khi so dem KHOP
- Emergency Override: nut "Override" mau do o goc — yeu cau: nhap ly do + xac nhan boi PTV chinh + ghi audit log. Chi cho phep trong truong hop Emergency

**Antd Components**:
- `Tabs` cho 3 phase (custom style voi mau WHO)
- `Checkbox` lon (custom size 48px)
- `Progress` bar cho tien trinh
- `Tag` cho trang thai (Hoan thanh, Dang thuc hien, Khoa)
- `Modal` confirm cho Emergency Override
- `Alert` banner cho hard-stop messages

### 5.5 S08 — Intra-op Timer & Surgical Phase Tracking

**Muc dich**: Ghi nhan timestamp tu dong cho 7 moc thoi gian phau thuat. Hien thi timer lon, ro rang, phu hop cho man hinh trong phong mo.

```
+------------------------------------------------------------------+
| Patient Banner                                                    |
+------------------------------------------------------------------+
|                                                                    |
| === THEO DOI THOI GIAN PHAU THUAT ===                            |
|                                                                    |
| +==============================================================+ |
| |                    TONG THOI GIAN PHONG MO                    | |
| |                       02:15:30                                 | |
| |                   (bat dau tu Patient In)                      | |
| +==============================================================+ |
|                                                                    |
| +------+----------+----------+---------+--------+-------+------+ |
| | Pat  | Anesth   | Anesth   | Incis   | Proc   | Anes  | Pat  | |
| | In   | Start    | Ready    | ion     | End    | End   | Out  | |
| |12:15 | 12:30    | 12:45    | 12:50   | --:--  | --:-- | --:--| |
| | [V]  | [V]      | [V]      | [V]     | [>>]   | [ ]   | [ ] | |
| +------+----------+----------+---------+--------+-------+------+ |
|                                                                    |
| Giai doan hien tai: DANG PHAU THUAT (Incision -> Procedure End)  |
| Thoi gian phau thuat: [01:25:30] / Du kien: 01:30:00             |
| [========================================>     ] 95%              |
|                                                                    |
| +--------------------------------------------------------------+ |
| | Thong ke thoi gian:                                           | |
| | Chuan bi (Patient In -> Anesthesia Start): 15 phut            | |
| | Gay me (Anesthesia Start -> Ready): 15 phut                   | |
| | Cho phau thuat (Ready -> Incision): 5 phut                    | |
| | Phau thuat (Incision -> now): 1 gio 25 phut 30 giay           | |
| +--------------------------------------------------------------+ |
|                                                                    |
| [!! CANH BAO: Thoi gian mo sap vuot 130% du kien (+0:04:30)]    |
|                                                                    |
| Nut hanh dong:                                                     |
| +--------------------+                                             |
| | GHI NHAN           |  <- Nut lon, mau xanh la, noi bat          |
| | PROCEDURE END      |  <- Chi hien thi nut tiep theo trong        |
| | (Ket thuc PT)      |     thu tu (sequential enforcement)         |
| +--------------------+                                             |
|                                                                    |
| [Chinh sua timestamp] <- Link nho, yeu cau ly do, ghi audit log  |
+------------------------------------------------------------------+
```

**Tuong tac**:
- Cac nut timestamp hien thi TUAN TU — chi nut tiep theo trong flow moi duoc bam
- Khi bam nut, timestamp = thoi gian hien tai (server time)
- Co the chinh sua timestamp da ghi (voi ly do), ghi nhan vao audit log
- Timer chinh hien thi lon (48px font, monospace), de doc tu xa
- Canh bao khi vuot 130% thoi gian du kien — banner cam noi bat
- Trong OR Display Mode (dark theme): font con lon hon (64px), nen toi

### 5.6 S09 — Anesthesia Record (Phieu gay me)

**Muc dich**: Ghi nhan toan bo quy trinh gay me theo thoi gian thuc — thuoc, sinh hieu, dich truyen, su co.

**Layout**: Chia 2 cot chinh — trai la thong tin & nhap lieu, phai la bieu do sinh hieu real-time.

```
+------------------------------------------------------------------+
| Patient Banner + [! Di ung: Penicillin, Latex]                    |
+------------------------------------------------------------------+
| LEFT PANEL (40%)               | RIGHT PANEL (60%)                |
|                                |                                  |
| == Thong tin gay me ==         | == Bieu do sinh hieu ==          |
| Loai: Gay me toan than        |                                  |
| ASA: II                       | [Line chart — real-time]         |
| Mallampati: II                | Y: HR, BP sys/dia, SpO2,        |
|                                |    EtCO2, Temp                   |
| == Thuoc gay me ==             | X: Thoi gian (5 phut/diem)      |
| [+ Them thuoc]                 |                                  |
| +----------------------------+ | HR ~~~72~~74~~70~~68~~72~~~      |
| | 12:28 Fentanyl 100mcg IV  | | BP ---120/80--118/78--125/82-   |
| | 12:30 Propofol 200mg IV   | | SpO2 ...99..99..98..99..99...   |
| | 12:32 Rocuronium 50mg IV  | | EtCO2 ===35==34==35==36==35=   |
| | 12:45 Sevoflurane 2% INH  | |                                  |
| +----------------------------+ | Vung bat thuong: highlight do   |
|                                | Hover: tooltip gia tri chinh xac|
| [! Khong co tuong tac thuoc]  |                                  |
|  hoac                          | == Sinh hieu hien tai ==         |
| [!! TUONG TAC: Sevoflurane    | +-----+-----+------+----+-----+ |
|  + Metformin — Nguy co        | | HR  | BP  | SpO2 |CO2 |Temp | |
|  nhiem toan lactic]           | | 72  |120/ | 99%  | 35 |36.5 | |
|                                | |     | 80  |      |    |     | |
| == Dat NKQ ==                  | +-----+-----+------+----+-----+ |
| ETT Size: [7.0]               |                                  |
| Grade of view: [I]             | == Dich truyen ==                |
| So lan thu: [1]                | NaCl 0.9%: 500ml (12:30-now)   |
| Ventilator: TV 450, RR 12,   | Ringer Lactate: 0ml (chua bat   |
|   PEEP 5, FiO2 0.5            |   dau)                           |
|                                |                                  |
| == Ghi nhan khac ==            | == Luong mau mat (EBL) ==       |
| [+ Su co gay me]               | Uoc tinh: [150] ml              |
| [+ Ghi chu]                    |                                  |
|                                | == Nuoc tieu ==                  |
| [Luu nhap]  [Ky so & HT]     | Luong: [200] ml                  |
+--------------------------------+----------------------------------+
```

**Tuong tac dac biet**:
- Bieu do sinh hieu cap nhat real-time (moi 5 phut hoac tu dong tu monitor)
- Vung bat thuong (ngoai reference range) highlight do tren chart
- Khi them thuoc: tu dong kiem tra tuong tac voi thuoc dang dung cua BN (Module 4) va cac thuoc gay me khac da cho. Neu co tuong tac: popup canh bao ngay lap tuc
- Canh bao di ung: neu thuoc thuoc nhom di ung cua BN -> CRITICAL ALERT, khong cho phep them (hard-stop)
- Quick-add: danh sach thuoc gay me thuong dung (favorites) de chon nhanh
- Sinh hieu co the nhap thu cong hoac tu dong tu patient monitor (neu tich hop HL7)

### 5.7 S10 — Intra-op Note (Ghi nhan trong mo)

**Muc dich**: Phau thuat vien ghi nhan chi tiet ky thuat ca phau thuat.

```
+------------------------------------------------------------------+
| Patient Banner                                                    |
+------------------------------------------------------------------+
|                                                                    |
| == GHI NHAN TRONG MO ==                                          |
|                                                                    |
| Template*: [Ngoai tong quat — Cat ruot thua noi soi v]           |
| [Tai template] [Quan ly template]                                 |
|                                                                    |
| Chan doan truoc mo (ICD-10)*: [K35.80 — Viem ruot thua cap]     |
| Chan doan sau mo (ICD-10)*:  [K35.80 — Viem ruot thua cap v]    |
|                                                                    |
| Ma phau thuat (ICD-9-CM)*: [47.01 — Cat ruot thua noi soi v]    |
| Ten phau thuat*: [Cat ruot thua noi soi_____________________]    |
|                                                                    |
| == Mo ta ky thuat* ==                                             |
| +--------------------------------------------------------------+ |
| | [Rich Text Editor — toolbar: Bold, Italic, List, Table,       | |
| |  Medical Abbreviation Macros, Insert Image]                    | |
| |                                                                | |
| | Benh nhan duoc gay me toan than, dat tu the nam ngua.          | |
| | Sat trung vung bung, trai khan vo trung.                       | |
| | Dat trocar 10mm o ron, bom CO2 ap luc 12mmHg.                 | |
| | Dat 2 trocar phu 5mm o ho chau phai va tren xuong mu.         | |
| | Quan sat: ruot thua viem cap, sung ne, chua vo.               | |
| | Ket xat mach truoc ruot thua bang clip va cat.                 | |
| | Goc ruot thua duoc dot dien.                                   | |
| | Lay ruot thua ra qua trocar ron trong tui specimen.            | |
| | Kiem tra cam mau, rua o bung, hut dich.                        | |
| | Dong trocar, dong da.                                          | |
| |                                                                | |
| | [Voice-to-text] [Medical Abbreviation Macros]                  | |
| +--------------------------------------------------------------+ |
|                                                                    |
| == Phat hien trong mo (Findings)* ==                              |
| +--------------------------------------------------------------+ |
| | Ruot thua viem cap, sung ne, chua vo. Khong co mu. Ruot non   | |
| | va dai trang binh thuong. Khong co dich o bung.                | |
| +--------------------------------------------------------------+ |
|                                                                    |
| == Bien chung trong mo ==                                         |
| ( ) Khong co bien chung                                           |
| ( ) Co bien chung: [Lien ket -> Complication Report S17]         |
|                                                                    |
| == Implant / Prosthesis ==                                         |
| ( ) Khong su dung                                                  |
| ( ) Co su dung:                                                    |
|   [+ Them implant]                                                 |
|   | Ten | Nha SX | Model | Serial # | Lot # | Han SD |           |
|                                                                    |
| == Hinh anh trong mo ==                                            |
| [+ Upload hinh anh]  [+ Chup tu camera]                          |
| [thumbnail 1] [thumbnail 2] [thumbnail 3]                         |
|                                                                    |
| [Luu nhap]                                [Ky so & Hoan thanh]    |
+------------------------------------------------------------------+
```

### 5.8 S11 — Instrument Count (Kiem dem dung cu)

**Muc dich**: Kiem dem dung cu, gac, kim tai 3 thoi diem — dam bao KHONG co dung cu bi bo quen trong co the benh nhan. Day la man hinh PATIENT SAFETY CRITICAL.

```
+------------------------------------------------------------------+
| Patient Banner                                                    |
| [!! KIEM DEM DUNG CU — PATIENT SAFETY CRITICAL]                  |
+------------------------------------------------------------------+
|                                                                    |
| Bo dung cu: [Tray Ngoai tong quat #A-2024-001 v]  [Quet barcode]|
|                                                                    |
| +==================+==================+==================+        |
| | INITIAL COUNT    | FIRST CLOSING    | FINAL COUNT      |        |
| | (Truoc mo)       | (Truoc dong)     | (Sau dong)       |        |
| | 12:10 V KHOP     | --:-- Chua TH    | --:-- Chua TH    |        |
| +==================+==================+==================+        |
|                                                                    |
| === INITIAL COUNT — Truoc khi bat dau ca mo ===                   |
| Thoi diem: 12:10 | Nguoi dem 1: DD. Tran D | Nguoi dem 2: DD. Hoang E |
|                                                                    |
| +--------------------------------------------------------------+ |
| | DUNG CU (Instruments)                                | So luong| |
| |--------------------------------------------------------|--------| |
| | Kelly clamp                                            |   4    | |
| | Kocher clamp                                           |   4    | |
| | Scissors (Mayo)                                        |   2    | |
| | Scissors (Metzenbaum)                                  |   2    | |
| | Needle holder                                          |   2    | |
| | Retractor (Army-Navy)                                  |   2    | |
| | Forceps (Debakey)                                      |   2    | |
| | Suction tip                                            |   1    | |
| |                                          Tong dung cu: |  19    | |
| +--------------------------------------------------------------+ |
|                                                                    |
| +--------------------------------------------------------------+ |
| | GAC (Sponges/Gauze)                                  | So luong| |
| |--------------------------------------------------------|--------| |
| | Gac lon 10x10cm                                        |  20    | |
| | Gac nho 5x5cm                                         |  10    | |
| |                                             Tong gac:  |  30    | |
| +--------------------------------------------------------------+ |
|                                                                    |
| +--------------------------------------------------------------+ |
| | KIM (Needles/Sharps)                                 | So luong| |
| |--------------------------------------------------------|--------| |
| | Kim khau tron                                          |   5    | |
| | Kim khau tam giac                                      |   3    | |
| | Luoi dao mo #15                                        |   2    | |
| |                                             Tong kim:  |  10    | |
| +--------------------------------------------------------------+ |
|                                                                    |
| TONG CONG: Dung cu 19 | Gac 30 | Kim 10                          |
|                                                                    |
| Nguoi dem 1: DD. Tran D [Xac nhan V]                              |
| Nguoi dem 2: DD. Hoang E [Xac nhan V]                             |
|                                                                    |
| [Hoan thanh Initial Count]                                         |
+------------------------------------------------------------------+

=== KHI FINAL COUNT KHONG KHOP ===

+------------------------------------------------------------------+
| +============================================================+   |
| | !!!  CRITICAL ALERT — SO DEM KHONG KHOP  !!!               |   |
| |                                                             |   |
| | Gac lon 10x10cm: Ban dau 20 → Ket thuc 19 → THIEU 1       |   |
| |                                                             |   |
| | HANH DONG BAT BUOC:                                        |   |
| | 1. Tim kiem lai trong vung mo                               |   |
| | 2. Kiem tra tui rac                                         |   |
| | 3. Neu khong tim thay: CHUP X-QUANG KIEM TRA               |   |
| |                                                             |   |
| | [Tim thay — Cap nhat so dem]                                |   |
| | [Chup X-quang] → Lien ket Module 6 (Imaging)               |   |
| | [Ghi nhan su co] → Thong bao truong khoa                   |   |
| |                                                             |   |
| | !! KHONG THE HOAN THANH SIGN OUT KHI SO DEM KHONG KHOP     |   |
| +============================================================+   |
+------------------------------------------------------------------+
```

**Tuong tac dac biet**:
- Double verification: 2 dieu duong dem doc lap, ca 2 phai xac nhan
- So sanh tu dong: Initial Count vs Final Count. Neu khong khop -> CRITICAL ALERT full-screen, mau do, khong the dismiss
- Hard-stop: Khong cho phep hoan thanh WHO Sign Out neu so dem khong khop
- Quet barcode bo dung cu de load danh sach tu dong
- Font lon (16px+), checkbox lon (48px) — su dung voi gang tay

### 5.9 S13 — Post-op Note (Ghi nhan sau mo)

**Muc dich**: Phau thuat vien va bac si gay me ghi chi dinh hau phau.

```
+------------------------------------------------------------------+
| Patient Banner                                                    |
+------------------------------------------------------------------+
|                                                                    |
| == GHI NHAN SAU MO ==                                            |
|                                                                    |
| +=============================+=============================+     |
| | CHI DINH PTV                | CHI DINH BS GAY ME          |     |
| +=============================+=============================+     |
|                                                                    |
| === CHI DINH PHAU THUAT VIEN ===                                 |
| Template: [Hau phau cat ruot thua noi soi v]                     |
|                                                                    |
| Tinh trang sau mo: [On dinh, tinh, hop tac_____________]         |
|                                                                    |
| Che do an*:                                                        |
| ( ) Nhin an hoan toan                                              |
| (x) Nuoc trong sau 6 gio                                          |
| ( ) An mem sau 24 gio                                              |
| ( ) An binh thuong                                                 |
|                                                                    |
| Thuoc giam dau*: [Paracetamol 1g IV moi 6h v]                    |
| Khang sinh*: [Ceftriaxone 1g IV moi 12h v]                       |
| Thuoc khac: [+ Them thuoc]                                        |
|                                                                    |
| Thay bang: [Ngay 1 sau mo, sau do moi 2 ngay________________]    |
| Dan luu: ( ) Khong  (x) Co — Rut khi dich < 50ml/24h            |
|                                                                    |
| Theo doi dac biet:                                                 |
| [x] Sinh hieu moi 2h trong 6h dau, sau do moi 4h                 |
| [x] Theo doi luong nuoc tieu                                      |
| [x] Bao bac si neu dau bung tang, sot > 38.5C                    |
| [ ] Khac: [____________________________________]                  |
|                                                                    |
| Hen tai kham: [25/03/2026] tai [Phong kham Ngoai]                |
|                                                                    |
| === CHI DINH BAC SI GAY ME ===                                    |
| Tinh trang tinh me: [Tinh hoan toan, rut NKQ tai phong mo]      |
| Rut NKQ: (x) Da rut tai phong mo  ( ) Chua rut (chuyen ICU)     |
|                                                                    |
| Giam dau hau phau*:                                               |
| ( ) PCA Morphine                                                   |
| (x) Paracetamol IV                                                 |
| ( ) Epidural                                                       |
| ( ) Khac: [_________]                                              |
|                                                                    |
| Chong non: [Ondansetron 4mg IV khi can v]                         |
| Dich truyen: [NaCl 0.9% 1000ml/8h v]                              |
|                                                                    |
| [Luu nhap]                                [Ky so & Hoan thanh]    |
+------------------------------------------------------------------+
```

### 5.10 S14 — PACU Dashboard (Phong hoi suc)

**Muc dich**: Tong quan phong hoi suc — giuong, benh nhan, sinh hieu, Aldrete Score.

```
+------------------------------------------------------------------+
| == PHONG HOI SUC (PACU) ==                                       |
| Tong giuong: 8 | Dang dung: 5 | Trong: 3 | Cho chuyen: 1       |
+------------------------------------------------------------------+
|                                                                    |
| +--------------------------------------------------------------+ |
| | Giuong | Benh nhan       | PT         | Aldrete | TG  | TT   | |
| |--------|-----------------|------------|---------|-----|------| |
| | R-01   | Tran Thi B, F45 | Cat RT NS  |   7    |45ph | Theo | |
| |        | PTV: BS.Nguyen  |            | [vang] |     | doi  | |
| |--------|-----------------|------------|---------|-----|------| |
| | R-02   | Le Van C, M62   | Bypass TMV |   9    |2h   | San  | |
| |        | PTV: BS.Pham    |            | [xanh] |     | sang | |
| |--------|-----------------|------------|---------|-----|------| |
| | R-03   | Nguyen D, M35   | KHX Xuong  |   5    |30ph | Canh | |
| |        | PTV: BS.Vo      |            | [do!]  |     | bao! | |
| |--------|-----------------|------------|---------|-----|------| |
| | R-04   | [TRONG]         |            |         |     |      | |
| | R-05   | Hoang E, F28    | Mo TQ NS   |   8    |1h   | Theo | |
| |        |                 |            | [vang] |     | doi  | |
| +--------------------------------------------------------------+ |
|                                                                    |
| [!! CANH BAO: R-03 — Aldrete Score 5, sinh hieu bat thuong]      |
|                                                                    |
| Click vao dong -> Mo PACU Patient Record (S15)                    |
|                                                                    |
| [+ Tiep nhan BN tu phong mo]  [Chuyen BN ve benh phong]          |
+------------------------------------------------------------------+
```

### 5.11 S20 — OR Utilization Dashboard

**Muc dich**: Phan tich hieu suat su dung phong mo — cho truong khoa va ban giam doc.

```
+------------------------------------------------------------------+
| == PHAN TICH SU DUNG PHONG MO ==                                 |
| Thoi gian: [01/03/2026] den [18/03/2026]                        |
| Filter: [Tat ca phong mo v] [Tat ca PTV v] [Tat ca CK v]       |
+------------------------------------------------------------------+
|                                                                    |
| KPI Cards (4 cot):                                                 |
| +-------------+ +-------------+ +-------------+ +-------------+  |
| | OR Util.    | | Turnover    | | Huy mo      | | On-Time     |  |
| | Rate        | | Time TB     | | Rate        | | Start       |  |
| |    78%      | |   32 phut   | |    8%       | |    85%      |  |
| | [xanh la]   | | [vang]      | | [xanh la]   | | [xanh la]   |  |
| | +3% vs      | | -5ph vs     | | -2% vs      | | +5% vs      |  |
| | thang truoc  | | thang truoc  | | thang truoc  | | thang truoc  |  |
| +-------------+ +-------------+ +-------------+ +-------------+  |
|                                                                    |
| +-------------------------------+  +----------------------------+ |
| | Bar Chart: Utilization        |  | Pie Chart: Ly do huy mo    | |
| | theo phong mo                  |  |                            | |
| | OR-01 [=========] 85%         |  |   Benh nhan: 35%           | |
| | OR-02 [=======] 72%           |  |   PTV: 20%                 | |
| | OR-03 [========] 80%          |  |   Phong mo: 15%            | |
| | OR-04 [====] 45%              |  |   Gay me: 10%              | |
| |                                |  |   Hanh chinh: 20%          | |
| +-------------------------------+  +----------------------------+ |
|                                                                    |
| +--------------------------------------------------------------+ |
| | Line Chart: Trend OR Utilization theo tuan                    | |
| | Tuan 1: 72% — Tuan 2: 75% — Tuan 3: 78%                     | |
| +--------------------------------------------------------------+ |
|                                                                    |
| +--------------------------------------------------------------+ |
| | Bang chi tiet: Ca mo theo phong/PTV                           | |
| | Click vao dong -> Drill-down xem chi tiet tung ca mo          | |
| +--------------------------------------------------------------+ |
|                                                                    |
| [Xuat Excel] [Xuat PDF]                                          |
+------------------------------------------------------------------+
```

### 5.12 S12 — Surgical Team Assignment (Phan cong e-kip)

```
+------------------------------------------------------------------+
| Patient Banner + Thong tin ca mo                                  |
+------------------------------------------------------------------+
|                                                                    |
| == PHAN CONG E-KIP MO ==                                         |
| Ca mo: Cat ruot thua noi soi | 20/03/2026 08:00 | OR-01          |
|                                                                    |
| +--------------------------------------------------------------+ |
| | Vai tro*            | Nhan vien          | Trang thai         | |
| |---------------------|--------------------|--------------------|  |
| | PTV chinh*          | BS. Nguyen Van A   | [V] Xac nhan       | |
| |                     | CK: Ngoai TQ [V]  | 18/03 14:30        | |
| |---------------------|--------------------|--------------------|  |
| | PTV phu             | BS. Le Van B       | [!] Cho xac nhan   | |
| |---------------------|--------------------|--------------------|  |
| | BS Gay me*          | BS. Pham Thi C     | [V] Xac nhan       | |
| |                     | CK: GM-HS [V]     | 18/03 15:00        | |
| |---------------------|--------------------|--------------------|  |
| | DD Dung cu*         | DD. Tran Thi D     | [V] Xac nhan       | |
| |---------------------|--------------------|--------------------|  |
| | DD Vong ngoai*      | DD. Hoang Van E    | [!] Cho xac nhan   | |
| |---------------------|--------------------|--------------------|  |
| | KTV Gay me          | KTV. Vo Van F      | [V] Xac nhan       | |
| +--------------------------------------------------------------+ |
|                                                                    |
| [V] Toi thieu: 1 PTV chinh, 1 BS Gay me, 1 DD DC, 1 DD VN      |
|                                                                    |
| [Thay doi e-kip] [Gui nhac nho] [Xem lich nhan vien]             |
+------------------------------------------------------------------+
```

---

## 6. Component Specifications

### 6.1 Surgery Card (the ca mo tren Schedule Board)

```
States: default, hover, in-progress (nhan nhay nhe), completed, cancelled, emergency
```

| Thuoc tinh | Gia tri |
|------------|---------|
| Min width | 120px |
| Height | 48px (compact), 64px (expanded) |
| Border-radius | 6px |
| Border-left | 4px solid [mau trang thai] |
| Background | [mau trang thai]-bg |
| Font ten BN | 14px semi-bold |
| Font loai PT | 12px regular |
| Font PTV | 12px regular, muted color |
| Hover | shadow-md, scale(1.02) |
| Emergency | pulse animation (opacity 0.8-1.0, 2s loop) |

### 6.2 WHO Checklist Item (dong trong checklist)

```
States: pending, completed, not-applicable, blocked
```

| Thuoc tinh | Gia tri |
|------------|---------|
| Height | 56px (lon hon thuong — touch target) |
| Checkbox size | 28px x 28px (touch area 48px) |
| Padding | 12px 16px |
| Border-bottom | 1px solid neutral-200 |
| Completed | background success-bg, checkbox xanh la, strikethrough text |
| Pending | background trang, checkbox rong |
| Blocked | background neutral-100, text muted, checkbox disabled |
| N/A | background neutral-50, text gach ngang, badge "N/A" |

### 6.3 Vital Signs Display Card

```
States: normal, warning (ngoai range nhe), critical (ngoai range nang)
```

| Thuoc tinh | Gia tri |
|------------|---------|
| Size | 100px x 80px |
| Border-radius | 8px |
| Font gia tri | 28px bold, monospace |
| Font nhan | 12px regular, muted |
| Font don vi | 12px regular, muted |
| Normal | border-left 3px xanh la, text xanh la |
| Warning | border-left 3px vang, text vang, background vang-bg |
| Critical | border-left 3px do, text do, background do-bg, pulse animation |

### 6.4 Surgical Timer Display

| Thuoc tinh | Gia tri |
|------------|---------|
| Font | JetBrains Mono |
| Size chinh | 48px (desktop), 64px (OR Display Mode) |
| Size phu | 24px |
| Color chinh | neutral-800 (light), neutral-50 (dark) |
| Color canh bao | alert-urgent khi > 100% estimated |
| Color qua han | alert-critical khi > 130% estimated |
| Background | transparent (light), dark-bg (dark mode) |

### 6.5 Instrument Count Row

```
States: default, matched (xanh la), mismatch (do, noi bat), pending
```

| Thuoc tinh | Gia tri |
|------------|---------|
| Height | 48px |
| Font ten | 14px regular |
| Font so luong | 16px bold, monospace |
| Matched | background success-bg, icon check xanh |
| Mismatch | background critical-bg, text do bold, icon X do, border do 2px |
| Count input | width 80px, text-align center, font 16px bold |

### 6.6 PACU Patient Row

```
States: monitoring, ready-to-discharge, alert
```

| Thuoc tinh | Gia tri |
|------------|---------|
| Height | 64px |
| Aldrete badge | 32px circle, font 16px bold |
| Aldrete >= 9 | badge xanh la |
| Aldrete 7-8 | badge vang |
| Aldrete < 7 | badge do, pulse animation |
| Alert row | background do-bg, border-left 4px do |

### 6.7 OR Status Badge (trang thai phong mo)

| Thuoc tinh | Gia tri |
|------------|---------|
| Size | auto x 28px |
| Border-radius | 14px (pill shape) |
| Font | 12px semi-bold |
| Available | background xanh la, text trang |
| In Use | background do, text trang |
| Cleaning | background vang, text den |
| Maintenance | background cam, text trang |
| Out of Service | background xam, text trang |

### 6.8 Emergency Badge

| Thuoc tinh | Gia tri |
|------------|---------|
| Background | --priority-emergency (#DC2626) |
| Text | trang, 12px bold, uppercase |
| Border-radius | 4px |
| Animation | pulse (box-shadow 0 0 0 4px rgba(220,38,38,0.3), 1.5s loop) |
| Icon | Tren (Lightning bolt) truoc text |

---

## 7. Interaction Patterns

### 7.1 WHO Checklist Hard-Stop Flow

```
User check item -> Ghi timestamp + userId -> Cap nhat progress bar
  |
  v
Tat ca items cua phase hien tai da check?
  |
  Yes -> Mo khoa (unlock) phase tiep theo
  |       Tab tiep theo chuyen tu "Khoa" sang "Dang thuc hien"
  |       Notification: "Sign In hoan thanh, co the tien hanh gay me"
  |
  No -> Tab tiep theo van bi khoa (disabled)
        Hien thi message: "Hoan thanh X/Y items de mo khoa [Ten phase]"
```

### 7.2 Instrument Count Mismatch Flow

```
Final Count completed -> So sanh voi Initial Count
  |
  Match -> Hien thi "SO DEM KHOP" (xanh la)
  |         Cho phep check item "Kiem dem dung cu" trong WHO Sign Out
  |
  Mismatch -> CRITICAL ALERT modal (full-screen, khong dismiss duoc)
              |
              Tim thay -> Cap nhat so dem -> Re-verify
              |
              Khong tim thay -> Chup X-quang (lien ket Module 6)
                                |
                                X-quang OK -> Ghi nhan su co
                                              Cho phep tien hanh (voi audit log)
                                |
                                X-quang phat hien -> Tiep tuc xu tri
                                                     Ghi nhan su co
                                                     Thong bao truong khoa
```

### 7.3 Emergency Override Flow

```
User click "Emergency Override" button
  |
  v
Modal xac nhan: "Day la hanh dong ngoai le chi danh cho ca cap cuu.
                  Moi override se duoc ghi nhan vao nhat ky."
  |
  v
Nhap ly do override (bat buoc, >= 20 ky tu)
  |
  v
Chon PTV chinh xac nhan (dropdown hoac quet the)
  |
  v
PTV xac nhan bang mat khau/PIN
  |
  v
Override duoc thuc hien — ghi audit log chi tiet
He thong track cac items can bo sung sau (outstanding items)
Nhac nho sau 24h neu chua bo sung
```

### 7.4 Drag-and-Drop Schedule

```
User grab Surgery Card tren Gantt chart
  |
  v
Keo den vi tri moi (phong mo khac hoac gio khac)
  |
  v
He thong kiem tra:
  - Xung dot phong mo?
  - Xung dot e-kip (PTV, BS GM)?
  - Phong mo co phu hop loai PT?
  |
  Khong xung dot -> Hien thi preview o vi tri moi (ghost card)
  |                  User tha (drop) -> Cap nhat lich
  |                  Gui notification cho e-kip
  |
  Xung dot -> Hien thi tooltip do: "Xung dot: [chi tiet]"
              Khong cho phep drop
              Goi y vi tri khac (neu co)
```

### 7.5 Vital Signs Auto-Recording

```
Moi 5 phut (configurable) HOAC tu dong tu patient monitor:
  |
  v
Gia tri moi duoc them vao chart
  |
  v
Kiem tra reference range:
  - Trong range -> Diem xanh la tren chart
  - Ngoai range nhe -> Diem vang + warning badge
  - Ngoai range nang -> Diem do + audio alert + flash card
  |
  v
Neu critical:
  - Full-screen alert (trong OR Display Mode)
  - Sound alert (configurable)
  - Ghi nhan vao anesthesia record tu dong
```

### 7.6 Keyboard Shortcuts (Power Users)

| Phim tat | Hanh dong | Man hinh |
|----------|-----------|----------|
| `Ctrl+Shift+T` | Ghi nhan timestamp tiep theo | Timer (S08) |
| `Ctrl+Shift+V` | Them sinh hieu moi | Anesthesia Record (S09) |
| `Ctrl+Shift+D` | Them thuoc gay me | Anesthesia Record (S09) |
| `Ctrl+Shift+C` | Mo WHO Checklist | Moi man hinh trong ca mo |
| `Ctrl+Shift+I` | Mo Instrument Count | Moi man hinh trong ca mo |
| `Ctrl+S` | Luu nhap | Moi form |
| `Ctrl+Enter` | Ky so & Hoan thanh | Moi form co nut ky |
| `F11` | Toggle OR Display Mode (full-screen dark) | Moi man hinh |

---

## 8. Patient Safety UI Design

### 8.1 WHO Surgical Safety Checklist — Thiet ke an toan

**Nguyen tac thiet ke**:

1. **Hard-stop enforcement qua UI**: Khong phai chi la validation backend — UI phai LAM RO rang la khong the tien hanh neu chua hoan thanh. Tab bi khoa (greyed out), nut bi disabled, message canh bao ro rang.

2. **Visual hierarchy ro rang**: Moi phase co mau rieng (Sign In = tim, Time Out = cam, Sign Out = xanh duong). Nguoi dung khong the nham phase.

3. **Progress indicator luon hien thi**: Progress bar + so dem (X/Y items) luon hien thi o dau tab. Nguoi dung biet ngay tien do.

4. **Timestamp tu dong**: Khi check item, timestamp va userId duoc ghi tu dong — khong can nhap tay. Giam thao tac, tang chinh xac.

5. **N/A phai co ly do**: Khong duoc phep check N/A ma khong ghi ly do. Modal bat buoc nhap ly do >= 10 ky tu.

6. **Emergency Override noi bat nhung KHONG de bam nham**: Nut Override o goc, mau do nhat, can 2 buoc xac nhan (nhap ly do + PTV confirm). Khong phai la nut chinh tren man hinh.

7. **Audit trail hien thi**: Nguoi dung co the xem lai ai da check item nao, luc nao. Tang trach nhiem ca nhan.

### 8.2 Time-Out Verification UI

Time Out la giai doan nguy hiem nhat — truoc khi rach da. UI phai:

1. **Full-screen confirmation**: Khi tat ca items Time Out da check, hien thi full-screen confirmation:
   ```
   +----------------------------------------------------------+
   |                                                          |
   |    === TIME OUT HOAN THANH ===                           |
   |                                                          |
   |    Benh nhan: TRAN THI B (BN-20260001)                  |
   |    Phau thuat: Cat ruot thua noi soi                     |
   |    Vi tri: Bung (khong co laterality)                    |
   |    PTV chinh: BS. Nguyen Van A                           |
   |                                                          |
   |    Toan e-kip da xac nhan.                               |
   |    Co the tien hanh rach da.                              |
   |                                                          |
   |    [XAC NHAN VA TIEN HANH]                               |
   |                                                          |
   +----------------------------------------------------------+
   ```

2. **Audio cue**: Tieng "bip" ngan khi Time Out hoan thanh (configurable)

3. **Lock lai**: Sau khi Time Out hoan thanh, khong the sua doi items (chi xem). Neu can sua, phai unlock voi ly do + audit log.

### 8.3 Wrong-Site Prevention UI

Ngan ngua mo nham vi tri (wrong-site surgery):

1. **Site Marking Verification**: Trong Sign In, item "Xac nhan vi tri da danh dau" co hinh minh hoa (body diagram). Nguoi dung phai click dung vi tri tren hinh.

2. **Laterality Display**: Neu phau thuat co laterality (trai/phai), hien thi BANG LON, MAU DO, CO ICON:
   ```
   +------------------------------------------+
   | !!! VI TRI: CHAN PHAI (RIGHT LEG) !!!    |
   | [Hinh minh hoa chan phai duoc highlight]  |
   +------------------------------------------+
   ```

3. **Triple Confirmation**: Vi tri phau thuat duoc xac nhan tai 3 thoi diem:
   - Khi tao lich mo (Surgery Request)
   - Khi Sign In (WHO Checklist item 2, 5)
   - Khi Time Out (WHO Checklist item 2)

4. **Mismatch Alert**: Neu vi tri trong lich mo KHAC voi vi tri duoc danh dau tren benh nhan -> CRITICAL ALERT, dung moi thu cho den khi giai quyet.

### 8.4 Allergy Alert trong phong mo

1. **Patient Banner luon hien thi di ung**: Mau do, icon canh bao, font dam. Khong bao gio an.

2. **Khi ke thuoc gay me**: Neu thuoc thuoc nhom di ung -> HARD-STOP:
   ```
   +----------------------------------------------------------+
   |  !!! CANH BAO DI UNG — KHONG THE THEM THUOC NAY !!!     |
   |                                                          |
   |  Thuoc: Amoxicillin                                      |
   |  Benh nhan DI UNG voi: Penicillin (nhom Beta-lactam)    |
   |  Phan ung truoc do: SOC PHAN VE                          |
   |                                                          |
   |  [Huy] [Override voi ly do — chi bac si gay me]          |
   +----------------------------------------------------------+
   ```

3. **Latex allergy**: Neu BN di ung Latex -> canh bao khi vao phong mo: "Su dung gang tay khong Latex"

### 8.5 Instrument Count Safety UI

1. **So dem KHONG KHOP = uu tien cao nhat**: Modal do full-screen, khong dismiss, khong minimize
2. **Double verification bat buoc**: Phai co 2 nguoi xac nhan (2 ten hien thi ro rang)
3. **So sanh truc quan**: Cot "Ban dau" va "Ket thuc" canh nhau, dong khong khop highlight do dam
4. **X-quang shortcut**: Nut "Chup X-quang" truc tiep lien ket voi Module 6, tao order tu dong

---

## 9. Responsive & Accessibility

### 9.1 Responsive Strategy

| Breakpoint | Thiet bi | Chien luoc |
|------------|----------|------------|
| >= 1440px | Desktop lon / Man hinh phong mo | Full layout, multi-panel, OR Display Mode |
| 1280-1439px | Desktop | Full layout, sidebar co the collapse |
| 1024-1279px | Laptop / Tablet ngang | Sidebar an, bottom navigation |
| 768-1023px | Tablet doc | Single panel, tab navigation, touch optimized |
| < 768px | Mobile | Chi xem lich mo, nhan notification, acknowledge. KHONG nhap lieu |

### 9.2 OR Display Mode (Man hinh phong mo)

- Kich hoat bang phim F11 hoac toggle button
- Dark theme (giam choi mat trong phong mo anh sang yeu)
- Font tang 50% (timer 64px, vital signs 32px, labels 16px)
- Chi hien thi thong tin thiet yeu: timer, vital signs, WHO checklist status, instrument count
- Loai bo sidebar, navigation, footer
- Touch target tang len 56px
- Auto-refresh moi 10 giay (vital signs, timer)

### 9.3 Accessibility — WCAG AA Compliance

| Tieu chi | Yeu cau | Ap dung cho Module 15 |
|----------|---------|----------------------|
| 1.1.1 Text Alternatives | Alt text cho moi hinh anh | Hinh minh hoa Mallampati, body diagram, chart |
| 1.3.1 Info and Relationships | Semantic HTML | Table cho instrument count, form labels cho assessments |
| 1.4.1 Use of Color | Khong chi dung mau de truyen dat thong tin | Trang thai phong mo co icon + text kem mau. Vital signs co icon canh bao kem mau |
| 1.4.3 Contrast | 4.5:1 minimum | Tat ca text, ke ca trong dark mode. Timer trang tren nen toi = 15:1 |
| 1.4.11 Non-text Contrast | 3:1 cho UI components | Border, icon, chart lines |
| 2.1.1 Keyboard | Keyboard navigation day du | Tab order: Patient Banner -> Sidebar -> Main Content. WHO Checklist: Space de check item |
| 2.4.3 Focus Order | Focus order hop ly | Form fields theo thu tu tu tren xuong duoi, trai sang phai |
| 2.4.7 Focus Visible | Focus ring ro rang | 2px solid primary-500, offset 2px |
| 3.3.1 Error Identification | Mo ta loi ro rang | "Ma phau thuat (ICD-9-CM) khong hop le" thay vi "Loi" |
| 3.3.2 Labels | Labels cho moi input | Tat ca form field co label hien thi, khong chi placeholder |
| 4.1.2 Name, Role, Value | ARIA labels | aria-label cho icon buttons, aria-live cho timer va vital signs |

### 9.4 Accessibility dac thu phong mo

- **Gang tay y te**: Touch target >= 48px (da tinh padding). Checkbox WHO checklist: 28px visible + 20px touch padding = 48px touch area
- **Anh sang yeu**: Dark mode voi contrast >= 7:1 cho thong tin quan trong (timer, vital signs, alerts)
- **Tieng on phong mo**: Visual alerts luon di kem text — khong chi dung audio. Canh bao co vibration pattern tren tablet
- **Nhieu nguoi dung cung luc**: Hien thi ro "Dang nhap boi: [ten]" tren moi form de tranh xung dot
- **Screen reader**:
  - Timer: `aria-live="polite"` cap nhat moi phut
  - Vital signs: `aria-live="assertive"` khi critical
  - WHO Checklist: `role="checklist"`, moi item co `aria-checked`

---

## 10. Vietnamese Localization

### 10.1 Thuat ngu chuyen nganh

| Tieng Anh | Tieng Viet (hien thi tren UI) | Ghi chu |
|------------|------------------------------|---------|
| Operating Room (OR) | Phong mo | Viet tat: PM |
| Surgery Schedule | Lich phau thuat | |
| Surgeon | Phau thuat vien | Viet tat: PTV |
| Anesthesiologist | Bac si gay me | Viet tat: BS GM |
| Scrub Nurse | Dieu duong dung cu | Viet tat: DD DC |
| Circulating Nurse | Dieu duong vong ngoai | Viet tat: DD VN |
| Pre-operative Assessment | Danh gia tien phau | |
| WHO Surgical Safety Checklist | Bang kiem an toan phau thuat WHO | |
| Sign In | Kiem tra truoc gay me | Giu "Sign In" trong ngoac |
| Time Out | Kiem tra truoc rach da | Giu "Time Out" trong ngoac |
| Sign Out | Kiem tra truoc roi phong mo | Giu "Sign Out" trong ngoac |
| Incision | Rach da | |
| Instrument Count | Kiem dem dung cu | |
| Sponge Count | Kiem dem gac | |
| Needle Count | Kiem dem kim | |
| Estimated Blood Loss (EBL) | Luong mau mat uoc tinh | |
| Anesthesia Record | Phieu gay me | |
| Operative Note | Bien ban phau thuat | |
| Post-operative Note | Ghi nhan hau phau | |
| Surgical Consent | Phieu dong y phau thuat | |
| PACU (Post-Anesthesia Care Unit) | Phong hoi suc sau mo | |
| Aldrete Score | Diem Aldrete | |
| ASA Classification | Phan loai ASA | |
| Mallampati Score | Diem Mallampati | |
| Clavien-Dindo | Phan loai Clavien-Dindo | |
| Turnover Time | Thoi gian chuyen doi giua 2 ca | |
| OR Utilization | Hieu suat su dung phong mo | |
| Elective Surgery | Mo chuong trinh | |
| Urgent Surgery | Mo khan | |
| Emergency Surgery | Mo cap cuu | |
| NPO Status | Tinh trang nhin an | |
| Intubation | Dat noi khi quan | |
| Extubation | Rut noi khi quan | |

### 10.2 Quy tac hien thi

1. **Thuat ngu quoc te giu nguyen**: ASA, WHO, PACU, NPO, ICD-10, ICD-9-CM, CPT — khong dich
2. **Ten thuoc**: Hien thi ten quoc te (generic name) truoc, ten thuong mai trong ngoac. Vi du: "Propofol (Diprivan)"
3. **Ngay gio**: DD/MM/YYYY HH:mm (format Viet Nam). Vi du: "20/03/2026 08:00"
4. **So thap phan**: Dung dau phay (,) cho thap phan theo chuan VN. Vi du: "36,5 do C". Tuy nhien, trong medical context, co the dung dau cham (.) de tranh nham lan — cau hinh duoc theo tenant
5. **Don vi do**: Hien thi ca don vi quoc te. Vi du: "120/80 mmHg", "72 bpm", "99%", "36,5°C"
6. **i18n key naming**: `surgery.schedule.title`, `surgery.who.signIn.title`, `surgery.anesthesia.drugAdd`

### 10.3 Form Labels va Placeholders

- Labels: Tieng Viet voi thuat ngu y khoa chinh xac
- Placeholders: Goi y nhap lieu bang tieng Viet. Vi du: "Nhap ten phau thuat hoac ma ICD-9-CM..."
- Validation messages: Tieng Viet ro rang. Vi du: "Vui long chon phong mo" thay vi "Required field"
- Error messages: Mo ta cu the. Vi du: "Thoi gian mo bi trung voi ca mo #2024-001 tai OR-01 (08:00-10:00)"

---

## 11. Antd Component Mapping

| Component can thiet | Antd Component | Ghi chu |
|---------------------|----------------|---------|
| Schedule Board (Gantt) | Custom component + `Calendar` | Antd Calendar khong co Gantt. Can thu vien phu (react-gantt hoac custom canvas) |
| Surgery Request Form | `Form`, `Steps`, `Select`, `DatePicker`, `TimePicker`, `Input` | Multi-step form voi Steps |
| WHO Checklist | `Tabs`, `Checkbox`, `Progress`, `Tag`, `Alert` | Custom Checkbox (lon hon mac dinh) |
| Timer Display | Custom component | Dung `useInterval` hook, font monospace |
| Vital Signs Chart | `@ant-design/charts` (Line chart) hoac Recharts | Real-time update |
| Instrument Count | `Table`, `InputNumber`, `Alert`, `Modal` | Custom row highlight |
| PACU Dashboard | `Table`, `Badge`, `Tag`, `Progress` | Color-coded rows |
| OR Status Board | Custom Grid + `Card`, `Badge` | Real-time update qua WebSocket |
| Anesthesia Record | `Form`, `Timeline`, `Descriptions`, custom chart | Split layout |
| Team Assignment | `Table`, `Select`, `Tag`, `Badge` | Availability check |
| Utilization Dashboard | `@ant-design/charts` (Bar, Line, Pie), `Card`, `Statistic` | KPI cards |
| Consent Form | `Form`, Custom signature pad (react-signature-canvas) | E-signature |
| Audit Log | `Table` (virtual scroll), `DateRangePicker`, `Select` | Pagination server-side |
| OR Configuration | `Form`, `Table`, `Switch`, `InputNumber` | Admin only |

---

## 12. Usability Testing Plan

### 12.1 Test Scenarios

| # | Scenario | Persona | Metric | Muc tieu |
|---|----------|---------|--------|----------|
| T01 | Tao lich mo moi (4 buoc) | PTV | Task completion time | <= 3 phut |
| T02 | Hoan thanh WHO Sign In (10 items) | DD phong mo | Task completion time | <= 2 phut |
| T03 | Hoan thanh WHO Time Out (7 items) | DD phong mo | Task completion time | <= 1.5 phut |
| T04 | Ghi nhan thuoc gay me va phat hien tuong tac | BS gay me | Error rate | 0% miss |
| T05 | Kiem dem dung cu (Initial Count) | DD dung cu | Task completion time | <= 5 phut cho 50 items |
| T06 | Phat hien va xu ly mismatch dung cu | DD dung cu | Error rate | 100% detection |
| T07 | Ghi nhan timestamp (7 moc) | DD vong ngoai | Task completion time | <= 5 giay/moc |
| T08 | Danh gia tien phau | BS gay me | Task completion time | <= 10 phut |
| T09 | Ghi operative note voi template | PTV | Task completion time | <= 10 phut |
| T10 | Xem OR Schedule Board va tim ca mo | Truong khoa | Task completion time | <= 10 giay |
| T11 | Emergency Override flow | PTV | Task completion time | <= 30 giay |
| T12 | PACU: Tiep nhan va theo doi BN | DD hoi suc | Task completion time | <= 5 phut |

### 12.2 Success Criteria

- SUS (System Usability Scale) score: >= 75
- WHO Checklist completion rate: 100% (hard-stop khong cho phep bo qua)
- Instrument count mismatch detection rate: 100%
- Alert override rate: < 20% (80% alert co gia tri)
- Critical task error rate: < 1%
- WCAG AA compliance: 100%

---

## 13. Design Handoff Notes

### 13.1 Cho Frontend Team

- Tech stack: Next.js 14 (App Router) + Antd + Tailwind CSS
- State management: Zustand cho local state (timer, checklist progress), TanStack Query cho server state
- Real-time: WebSocket (Socket.IO hoac native WS) cho vital signs, OR status, timer sync
- Form validation: React Hook Form + Zod
- Chart library: @ant-design/charts hoac Recharts (can danh gia performance real-time)
- Signature: react-signature-canvas cho e-signature tren consent form
- Barcode: quagga2 hoac html5-qrcode cho quet barcode dung cu/vat tu
- i18n: next-intl (vi + en)

### 13.2 Cho QA Team

- WCAG AA: Kiem tra tat ca man hinh voi axe-core va screen reader (NVDA/VoiceOver)
- Patient Safety: Kiem tra tat ca hard-stop (WHO checklist, instrument count, allergy, consent)
- Performance: Calendar view < 2s, vital signs chart < 1s update, search < 500ms
- Security: Kiem tra RBAC — PTV khong xem duoc ca mo cua PTV khac, Finance chi xem billing
- Dark mode: Kiem tra contrast >= 4.5:1 trong dark mode
- Touch target: >= 48px tren tablet
- Concurrent editing: 2 nguoi dung cung edit 1 ca mo — khong mat du lieu

### 13.3 Cho BA Team

- UX phat hien gap: Consent form can support nguoi dai dien phap ly (cho benh nhan khong the tu ky) — can BA xac nhan flow
- UX goi y: Them barcode/QR tren vong tay benh nhan de verify danh tinh khi vao phong mo (lien ket WHO Sign In item 1)
- UX goi y: Voice-to-text cho operative note — can BA danh gia kha thi va chi phi
- UX goi y: Tich hop patient monitor (HL7 v2) de tu dong ghi sinh hieu — giam tai cho BS gay me. Can BA xac nhan scope va uu tien
