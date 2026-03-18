# Module 03: Benh an Dien tu (Clinical EMR Core) — UX Design Specification

## Lich su phien ban

| Phien ban | Ngay | Tac gia | Mo ta |
|-----------|------|---------|-------|
| 1.0 | 2026-03-17 | UX-EMR Agent | Tao tai lieu thiet ke UI/UX lan dau |

---

## Muc luc

1. [Design System — Clinical-Specific Tokens](#1-design-system--clinical-specific-tokens)
2. [User Personas](#2-user-personas)
3. [Layout Architecture](#3-layout-architecture)
4. [Screen Inventory](#4-screen-inventory)
5. [Wireframe Descriptions](#5-wireframe-descriptions)
6. [Component Specifications](#6-component-specifications)
7. [Interaction Patterns](#7-interaction-patterns)
8. [Patient Safety UI Patterns](#8-patient-safety-ui-patterns)
9. [Real-time Features](#9-real-time-features)
10. [Responsive Design](#10-responsive-design)
11. [Accessibility — WCAG 2.1 AA](#11-accessibility--wcag-21-aa)
12. [Vietnamese Localization](#12-vietnamese-localization)
13. [Usability Testing Plan](#13-usability-testing-plan)

---

## 1. Design System — Clinical-Specific Tokens

Ke thua toan bo EMR Design System chung da dinh nghia tai Module 01 (color palette, typography, spacing, border, shadow, breakpoints, animation, z-index). Duoi day bo sung cac tokens dac thu cho module EMR Core.

### 1.1 SOAP Note Color System

```css
:root {
  /* === SOAP SECTION COLORS === */
  /* Moi section SOAP co mau rieng de phan biet truc quan khi doc nhanh */

  /* Subjective — xanh duong nhat (benh nhan ke) */
  --soap-s: #2563EB;
  --soap-s-bg: #EFF6FF;
  --soap-s-border: #BFDBFE;
  --soap-s-icon: #3B82F6;

  /* Objective — xanh la nhat (bac si kham) */
  --soap-o: #16A34A;
  --soap-o-bg: #F0FDF4;
  --soap-o-border: #BBF7D0;
  --soap-o-icon: #22C55E;

  /* Assessment — tim nhat (chan doan, danh gia) */
  --soap-a: #7C3AED;
  --soap-a-bg: #F5F3FF;
  --soap-a-border: #C4B5FD;
  --soap-a-icon: #8B5CF6;

  /* Plan — cam nhat (ke hoach hanh dong) */
  --soap-p: #EA580C;
  --soap-p-bg: #FFF7ED;
  --soap-p-border: #FED7AA;
  --soap-p-icon: #F97316;
}
```

### 1.2 Vital Signs Range Colors

```css
:root {
  /* === VITAL SIGNS THRESHOLDS === */
  /* Mau hien thi gia tri sinh hieu theo nguong binh thuong/bat thuong */

  --vital-critical-high: #DC2626;   /* Do dam — nguy hiem cao */
  --vital-critical-high-bg: #FEF2F2;
  --vital-high: #EA580C;            /* Cam — cao */
  --vital-high-bg: #FFF7ED;
  --vital-normal: #16A34A;          /* Xanh la — binh thuong */
  --vital-normal-bg: #F0FDF4;
  --vital-low: #2563EB;             /* Xanh duong — thap */
  --vital-low-bg: #EFF6FF;
  --vital-critical-low: #DC2626;    /* Do dam — nguy hiem thap */
  --vital-critical-low-bg: #FEF2F2;

  /* === VITAL SIGNS CHART === */
  --vital-line-bp-systolic: #DC2626;   /* Huyet ap tam thu — do */
  --vital-line-bp-diastolic: #2563EB;  /* Huyet ap tam truong — xanh */
  --vital-line-hr: #EA580C;            /* Nhip tim — cam */
  --vital-line-temp: #CA8A04;          /* Nhiet do — vang */
  --vital-line-spo2: #7C3AED;         /* SpO2 — tim */
  --vital-line-rr: #0891B2;           /* Nhip tho — cyan */
  --vital-zone-normal: rgba(22, 163, 74, 0.08);  /* Vung binh thuong tren chart */
  --vital-zone-danger: rgba(220, 38, 38, 0.08);  /* Vung nguy hiem tren chart */
}
```

### 1.3 Encounter Status Colors

```css
:root {
  /* === ENCOUNTER STATUS === */
  --enc-planned: #6B7280;
  --enc-planned-bg: #F3F4F6;
  --enc-in-progress: #2563EB;
  --enc-in-progress-bg: #EFF6FF;
  --enc-completed: #16A34A;
  --enc-completed-bg: #F0FDF4;
  --enc-cancelled: #DC2626;
  --enc-cancelled-bg: #FEF2F2;

  /* === ENCOUNTER TYPE === */
  --enc-type-outpatient: #2563EB;    /* Ngoai tru — xanh duong */
  --enc-type-inpatient: #7C3AED;     /* Noi tru — tim */
  --enc-type-emergency: #DC2626;     /* Cap cuu — do */
  --enc-type-telemedicine: #0891B2;  /* Tu xa — cyan */

  /* === SOAP NOTE STATUS === */
  --note-draft: #CA8A04;
  --note-draft-bg: #FEFCE8;
  --note-final: #16A34A;
  --note-final-bg: #F0FDF4;
  --note-amended: #EA580C;
  --note-amended-bg: #FFF7ED;
  --note-locked: #6B7280;
  --note-locked-bg: #F3F4F6;

  /* === DIAGNOSIS CATEGORY === */
  --dx-primary: #DC2626;       /* Chan doan chinh — do */
  --dx-secondary: #2563EB;     /* Chan doan phu — xanh */
  --dx-admitting: #7C3AED;     /* Chan doan vao vien — tim */
  --dx-discharge: #16A34A;     /* Chan doan ra vien — xanh la */

  /* === PROBLEM LIST STATUS === */
  --problem-active: #DC2626;
  --problem-active-bg: #FEF2F2;
  --problem-inactive: #CA8A04;
  --problem-inactive-bg: #FEFCE8;
  --problem-resolved: #16A34A;
  --problem-resolved-bg: #F0FDF4;

  /* === CARE PLAN STATUS === */
  --careplan-draft: #6B7280;
  --careplan-active: #16A34A;
  --careplan-on-hold: #CA8A04;
  --careplan-completed: #2563EB;
  --careplan-revoked: #DC2626;
}
```

### 1.4 Clinical Workspace Layout Tokens

```css
:root {
  /* === CLINICAL WORKSPACE DIMENSIONS === */
  --workspace-sidebar-width: 320px;       /* Sidebar benh nhan/problem list */
  --workspace-sidebar-collapsed: 48px;
  --workspace-main-min-width: 640px;      /* Khu vuc SOAP chinh */
  --workspace-panel-width: 400px;         /* Panel phu (orders, results) */
  --patient-banner-height: 72px;          /* Patient banner compact */
  --patient-banner-expanded: 120px;       /* Patient banner expanded */
  --soap-tab-height: 44px;               /* Tab bar SOAP sections */
  --encounter-toolbar-height: 48px;       /* Toolbar tren encounter */
  --autosave-indicator-size: 8px;         /* Dot indicator auto-save */

  /* === EDITOR === */
  --editor-min-height: 200px;
  --editor-max-height: 600px;
  --editor-toolbar-height: 40px;
  --template-panel-width: 300px;

  /* === TIMELINE === */
  --timeline-node-size: 12px;
  --timeline-line-width: 2px;
  --timeline-card-max-width: 600px;
}
```

### 1.5 Icon System cho Clinical EMR

| Icon | Su dung | Library |
|------|---------|---------|
| `FileText` | Encounter / SOAP note | lucide-react |
| `Stethoscope` | Kham lam sang / Physical exam | lucide-react |
| `Heart` | Sinh hieu / Vital signs | lucide-react |
| `Activity` | Vital signs chart | lucide-react |
| `Thermometer` | Nhiet do | lucide-react |
| `Droplet` | SpO2, Huyet ap | lucide-react |
| `ClipboardList` | Review of Systems | lucide-react |
| `AlertTriangle` | Canh bao lam sang | lucide-react |
| `Shield` | Di ung | lucide-react |
| `Pill` | Tuong tac thuoc | lucide-react |
| `Search` | Tim kiem ICD-10 | lucide-react |
| `Tag` | Diagnosis / ICD code | lucide-react |
| `ListChecks` | Problem list | lucide-react |
| `FileSignature` | Chu ky dien tu | lucide-react |
| `Lock` | Encounter locked | lucide-react |
| `Clock` | Timeline | lucide-react |
| `History` | Tien su benh | lucide-react |
| `Save` | Auto-save indicator | lucide-react |
| `PenTool` | Rich text editor | lucide-react |
| `Layout` | Template | lucide-react |
| `Paperclip` | Dinh kem | lucide-react |
| `Printer` | In benh an | lucide-react |
| `Send` | Chuyen vien | lucide-react |
| `CalendarCheck` | Tai kham | lucide-react |
| `BookOpen` | Huong dan benh nhan | lucide-react |
| `GitBranch` | Care pathway | lucide-react |
| `Zap` | CDS suggestion | lucide-react |
| `Eye` | Audit trail (xem) | lucide-react |

---

## 2. User Personas

### 2.1 Bac si Noi khoa — Tran Van Minh, BS. CKI Noi tong quat

| Thuoc tinh | Gia tri |
|-----------|---------|
| Tuoi | 42 |
| Kinh nghiem | 15 nam |
| Tech proficiency | Trung binh |
| Thiet bi chinh | Desktop workstation trong phong kham (1920x1080) |
| Thiet bi phu | Tablet khi di buong (rounding) |

**Boi canh su dung**:
- Kham 25-40 benh nhan ngoai tru/ngay, moi benh nhan 10-15 phut
- Vua kham vua nhap lieu tren may tinh
- Bi gian doan thuong xuyen: dien thoai hoi chan, dieu duong hoi y kien
- Can xem nhanh tien su benh, ket qua xet nghiem cu, don thuoc dang dung truoc khi kham
- Cuoi ngay can ky so va hoan thanh tat ca encounter

**Diem dau (Pain Points)**:
- Nhap lieu SOAP note mat qua nhieu thoi gian — go phim cham
- Chuyen qua lai giua nhieu tab/module de xem thong tin (XN, thuoc, tien su) mat context
- Qua nhieu canh bao khong quan trong (alert fatigue) — bo qua luon ca canh bao quan trong
- Tim kiem ma ICD-10 kho — khong nho ma, phai tra cuu
- Template co san khong phu hop chuyen khoa — phai go lai tu dau

**Nhu cau thiet ke**:
- Workspace 1 man hinh: SOAP + tien su + sinh hieu + don thuoc + XN cung nhin thay
- Template SOAP theo chuyen khoa, co the tuy chinh ca nhan
- Tim ICD-10 bang tieng Viet, fuzzy search, goi y tu tien su
- Quick-text macros: `.bttx` -> "Benh nhan tinh, tiep xuc tot..."
- Auto-save moi 30s — khong mat du lieu khi mat ket noi
- Keyboard shortcuts cho cac thao tac thuong xuyen

**Thanh cong do bang**:
- Hoan thanh SOAP note cho 1 encounter: <= 5 phut
- Ke don thuoc: <= 60 giay (tich hop Module 04)
- Tim va gan ICD-10: <= 30 giay
- Tim thong tin tien su: <= 5 giay (quy tac 5 giay)

---

### 2.2 Dieu duong — Nguyen Thi Lan, CN. Dieu duong

| Thuoc tinh | Gia tri |
|-----------|---------|
| Tuoi | 28 |
| Kinh nghiem | 5 nam |
| Tech proficiency | Trung binh |
| Thiet bi chinh | Desktop tai tram dieu duong |
| Thiet bi phu | Tablet khi di buong (bedside charting) |

**Boi canh su dung**:
- Nhap sinh hieu cho 20-30 benh nhan/ca
- Ho tro bac si tao encounter, nhap ROS, upload dinh kem
- Theo doi sinh hieu real-time cho benh nhan noi tru
- Phan loai cap cuu (triage) tai phong cap cuu
- Lam viec ca dem — can dark mode

**Diem dau**:
- Nhap sinh hieu cho nhieu benh nhan lien tuc — can nhanh, it thao tac
- Nham trang thai benh nhan khi nhap nhieu nguoi lien tiep
- Khong biet khi nao sinh hieu vuot nguong nguy hiem — phai tu tinh
- Man hinh qua sang khi truc dem — moi mat

**Nhu cau thiet ke**:
- Form nhap sinh hieu toi gian: chi 6 truong chinh, tab de chuyen truong
- Patient banner luon hien thi — khong nham benh nhan
- Tu dong canh bao khi gia tri ngoai nguong — mau do noi bat
- BMI tu dong tinh — khong can may tinh
- Dark mode cho ca dem
- Touch target 48px+ cho tablet (co the deo gang tay)

**Thanh cong do bang**:
- Nhap sinh hieu cho 1 benh nhan: <= 20 giay
- Nhan biet canh bao sinh hieu bat thuong: <= 2 giay (visual)

---

### 2.3 Truong khoa — PGS.TS Nguyen Hoang Long, Truong khoa Noi

| Thuoc tinh | Gia tri |
|-----------|---------|
| Tuoi | 52 |
| Kinh nghiem | 25 nam |
| Tech proficiency | Trung binh - thap |
| Thiet bi chinh | Desktop van phong + Laptop |
| Thiet bi phu | Mobile (xem bao cao nhanh) |

**Boi canh su dung**:
- Review va co-sign benh an cua bac si trong khoa
- Xem tong quan tinh trang benh nhan trong khoa
- Phe duyet giay chuyen vien, xac nhan giay ra vien
- Theo doi chat luong lam sang: tuan thu phac do, thoi gian hoan thanh benh an
- Quan ly care pathway va template cua khoa

**Diem dau**:
- Khong co cai nhin tong quan benh nhan trong khoa — phai mo tung ho so
- Review benh an mat thoi gian — khong biet benh an nao chua hoan thanh
- Khong theo doi duoc bac si nao dang cham hoan thanh benh an

**Nhu cau thiet ke**:
- Dashboard khoa: so benh nhan, benh an chua hoan thanh, canh bao
- Danh sach benh an can review/co-sign — sap xep theo uu tien
- Xem nhanh tom tat encounter ma khong can mo toan bo
- Ky so hang loat cho cac tai lieu da review

**Thanh cong do bang**:
- Review 1 encounter summary: <= 2 phut
- Tim benh an chua hoan thanh: <= 5 giay
- Ky so 1 tai lieu: <= 10 giay

---

## 3. Layout Architecture

### 3.1 Clinical Encounter Workspace — Desktop (1280px+)

Day la man hinh QUAN TRONG NHAT cua toan bo he thong EMR. Bac si se danh 80% thoi gian tren man hinh nay. Thiet ke theo nguyen tac: **moi thong tin quan trong phai hien thi trong 1 viewport, giam toi da viec chuyen tab/trang.**

```
+------------------------------------------------------------------------+
| [App Shell — Top Navigation Bar 56px]                                   |
| Logo | Tenant Name | Global Search (Ctrl+K) | Notifications | User     |
+------------------------------------------------------------------------+
| [Patient Banner — Sticky 72px]                                          |
| [Avatar] NGUYEN VAN A | PAT001 | Nam, 36t | [!DI UNG: Penicillin]     |
| BHYT: DN495... (con han) | BS: Tran Van Minh | Khoa Noi                |
+--------+-----------------------------------------+---------------------+
|        |                                         |                     |
| Side   | Main Content Area                       | Right Panel         |
| bar    |                                         | (collapsible)       |
| 320px  | +-------------------------------------+ | 400px               |
|        | | Encounter Toolbar 48px              | |                     |
| [Tien  | | [Draft *] [Template v] [Save] [Lock]| | [Orders]            |
|  su]   | +-------------------------------------+ | [Ket qua XN]        |
|        | |                                     | | [Don thuoc]         |
| [Van   | | SOAP Editor Tabs                    | | [Dinh kem]          |
|  de]   | | [S] [O] [A] [P]  [All]             | | [Tai kham]          |
|        | |                                     | | [Huong dan BN]      |
| [Di    | | +- Active Section Content ---------+| | [Giay ra vien]      |
|  ung]  | | |                                   || | [Giay chuyen vien]  |
|        | | | Rich Text Editor                  || |                     |
| [Thuoc | | | with template support             || | +--Content--------+ |
|  dung] | | |                                   || | |                  | |
|        | | | Auto-save: Saved 10s ago [*]      || | | (Noi dung panel  | |
| [Sinh  | | |                                   || | |  thay doi theo   | |
|  hieu] | | +-----------------------------------+| | |  tab dang chon)  | |
|        | |                                     | | |                  | |
| [Chan  | | +- Structured Data (below editor) -+| | +------------------+ |
|  doan] | | | [Diagnosis cards] [Vital cards]   || |                     |
|        | | +-----------------------------------+| |                     |
+--------+-----------------------------------------+---------------------+
| [Encounter Footer — Auto-save status | Keyboard shortcuts hint]        |
+------------------------------------------------------------------------+
```

### 3.2 Giai thich Workspace Layout

**Patient Banner (72px, sticky)**:
- Luon hien thi khi scroll — khong bao gio mat thong tin benh nhan
- Compact mode (72px) khi dang lam viec, expanded (120px) khi hover/click
- Thong tin: Ten BN (bold, 20px) + Ma BN (mono) + Tuoi/Gioi + Di ung (do dam) + BHYT + BS dieu tri + Khoa
- Nut hanh dong: [In benh an] [Ket thuc kham] [...]

**Left Sidebar (320px, collapsible to 48px)**:
- Hien thi thong tin tham khao trong qua trinh kham
- Cac section collapsible: Tien su benh, Problem list, Di ung, Thuoc dang dung, Sinh hieu gan nhat, Chan doan cac luot truoc
- Thu gon bang nut hoac phim tat `Ctrl+[`
- Khi thu gon: chi hien thi icon, hover hien tooltip

**Main Content Area (linh hoat, min 640px)**:
- Encounter toolbar: trang thai encounter, chon template, nut luu/lock
- SOAP editor: 4 tab (S/O/A/P) + tab All (xem toan bo)
- Moi tab la rich text editor voi template support
- Duoi editor: structured data cards (chan doan, sinh hieu, kham the luc)

**Right Panel (400px, collapsible)**:
- Tab-based: Orders, Ket qua XN, Don thuoc, Dinh kem, Tai kham, Huong dan BN, Giay to
- Thu gon bang phim tat `Ctrl+]`
- Cho phep tao order truc tiep tu day (link sang Module 04, 05, 06)

### 3.3 Pattern: Multi-Panel thay vi Multi-Page

Ly do chon layout multi-panel:
1. **Context preservation**: Bac si luon thay thong tin benh nhan khi nhap SOAP
2. **Tham khao nhanh**: Khong can chuyen tab de xem tien su, ket qua XN
3. **Speed**: Giam page navigation, giam load time
4. **Cognitive load**: Tat ca trong 1 viewport, giam nhu cau ghi nho

### 3.4 Encounter List Layout — Desktop

```
+------------------------------------------------------------------------+
| [App Shell — Top Navigation Bar]                                        |
+------------------------------------------------------------------------+
| Breadcrumb: Trang chu > Kham benh                                      |
+------------------------------------------------------------------------+
| [H1] Danh sach luot kham                 [+ Tao luot kham moi] btn    |
| 156 luot kham hom nay                                                  |
+------------------------------------------------------------------------+
|                                                                         |
| +--------------------------------------------------------------------+ |
| | [Search] Tim theo ten BN, ma BN, ma encounter...          [Tim]   | |
| +--------------------------------------------------------------------+ |
|                                                                         |
| Bo loc: [Trang thai v] [Loai v] [Bac si v] [Khoa v] [Ngay v]        |
|                                                      [Xoa bo loc]     |
+------------------------------------------------------------------------+
|                                                                         |
| +--------------------------------------------------------------------+ |
| | Ma     | Benh nhan   | Loai    | Bac si     | Khoa   | Trang thai | |
| |--------|-------------|---------|------------|--------|------------| |
| | ENC001 | Nguyen Van A| NgoaiTr | BS. Minh   | Noi    | [DangKham] | |
| | ENC002 | Tran Thi B  | CapCuu  | BS. Hoa    | CC     | [DangKham] | |
| | ENC003 | Le Van C    | NgoaiTr | BS. Minh   | Noi    | [HoanThanh]| |
| +--------------------------------------------------------------------+ |
|                                                                         |
| Hien thi 1-20 / 156               [<] [1] [2] ... [8] [>]            |
+------------------------------------------------------------------------+
```

---

## 4. Screen Inventory

### 4.1 Danh sach man hinh MVP (25 features)

| # | Man hinh | Route | Features | Sprint | Priority |
|---|----------|-------|----------|--------|----------|
| S01 | Danh sach luot kham | `/encounters` | F3-01 | S3 | Must Have |
| S02 | Tao luot kham moi | `/encounters/new` | F3-01 | S3 | Must Have |
| S03 | Clinical Encounter Workspace | `/encounters/:id` | F3-02,03,07 | S3 | Must Have |
| S04 | SOAP Note Editor — Tab S | `/encounters/:id?tab=subjective` | F3-02,10 | S3 | Must Have |
| S05 | SOAP Note Editor — Tab O | `/encounters/:id?tab=objective` | F3-02,08,09 | S3 | Must Have |
| S06 | SOAP Note Editor — Tab A | `/encounters/:id?tab=assessment` | F3-02,05,06 | S4 | Must Have |
| S07 | SOAP Note Editor — Tab P | `/encounters/:id?tab=plan` | F3-02,15,16,17 | S4 | Must Have |
| S08 | SOAP Note Editor — Tab All | `/encounters/:id?tab=all` | F3-02 | S4 | Must Have |
| S09 | Vital Signs Entry Form | `/encounters/:id?panel=vitals` | F3-08 | S3 | Must Have |
| S10 | Vital Signs Chart | `/encounters/:id?panel=vitals-chart` | F3-08 | S4 | Should Have |
| S11 | Physical Exam Form | `/encounters/:id?tab=objective&section=pe` | F3-09 | S4 | Must Have |
| S12 | Review of Systems Form | `/encounters/:id?tab=subjective&section=ros` | F3-10 | S4 | Must Have |
| S13 | Diagnosis Entry + ICD Search | `/encounters/:id?tab=assessment&section=dx` | F3-05,06 | S4 | Must Have |
| S14 | Problem List (sidebar) | `/encounters/:id` sidebar | F3-04 | S4 | Must Have |
| S15 | Clinical Alerts Panel | Dialog/Banner overlay | F3-11,12,13 | S4 | Must Have |
| S16 | Template Browser | Dialog overlay | F3-03 | S5 | Must Have |
| S17 | Template Editor | `/admin/clinical-templates/:id` | F3-03 | S5 | Should Have |
| S18 | Care Plan View/Edit | `/encounters/:id?panel=care-plan` | F3-15 | S5 | Must Have |
| S19 | Follow-up Plan Form | `/encounters/:id?panel=follow-up` | F3-16 | S5 | Must Have |
| S20 | Patient Instructions | `/encounters/:id?panel=instructions` | F3-17 | S5 | Must Have |
| S21 | Discharge Summary Form | `/encounters/:id?panel=discharge` | F3-18 | S5 | Must Have |
| S22 | Referral Letter Form | `/encounters/:id?panel=referral` | F3-19 | S5 | Must Have |
| S23 | Clinical Attachments | `/encounters/:id?panel=attachments` | F3-20 | S5 | Should Have |
| S24 | Patient Timeline | `/patients/:id/timeline` | F3-25 | S5 | Must Have |
| S25 | Patient History View | `/patients/:id/history` | F3-26 | S5 | Must Have |
| S26 | Encounter Complete + Sign | Dialog overlay | F3-29 | S5 | Must Have |
| S27 | Care Pathway Enrollment | `/encounters/:id?panel=pathway` | F3-30 | S6 | Must Have |
| S28 | CDS Suggestions Panel | Inline panel | F3-28 | S6 | Must Have |
| S29 | Audit Trail Viewer | `/admin/audit-logs` | F3-29 | S6 | Must Have |

### 4.2 Man hinh Post-MVP

| # | Man hinh | Feature | Ly do Post-MVP |
|---|----------|---------|----------------|
| S30 | Clinical Photography | F3-21 | Can tich hop camera |
| S31 | Speech-to-Text Panel | F3-23 | Can AI/NLP |
| S32 | AI Encounter Summary | F3-24 | Can AI model |
| S33 | Medication Reconciliation | F3-27 | Phuc tap, can Module 04 |
| S34 | Clinical Protocol Browser | F3-14 | Can knowledge base |
| S35-S60 | Cac man hinh nang cao (F31-F60) | F3-31 den F3-60 | Growth features |

---

## 5. Wireframe Descriptions

### 5.1 S01 — Danh sach luot kham (`/encounters`)

**Muc dich**: Tong quan tat ca luot kham. Man hinh mac dinh khi bac si/dieu duong mo module Kham benh.

#### Layout tong the

```
+------------------------------------------------------------------+
| Breadcrumb: Trang chu > Kham benh                                |
+------------------------------------------------------------------+
| [H1] Danh sach luot kham              [+ Tao luot kham moi] btn |
| 156 luot kham hom nay                                            |
+------------------------------------------------------------------+
|                                                                   |
| +--- SUMMARY CARDS (4 cards ngang) ----------------------------+ |
| | [Dang kham]   [Cho kham]    [Hoan thanh]    [Tong hom nay]  | |
| |    12            8              28              48            | |
| +--------------------------------------------------------------+ |
|                                                                   |
| +--- SEARCH + FILTERS ----------------------------------------+ |
| | [Search icon] Tim benh nhan, ma encounter...       [Tim]    | |
| | [Trang thai v] [Loai v] [Bac si v] [Khoa v] [Ngay v]      | |
| +--------------------------------------------------------------+ |
|                                                                   |
| +--- DATA TABLE -----------------------------------------------+ |
| | [ ] | Ma ENC   | Benh nhan    | Loai   | Bac si    | Khoa   | |
| |     | Gio BĐ   |              |        |           |        | |
| |-----|----------|--------------|--------|-----------|--------| |
| | [ ] | ENC-001  | Nguyen Van A | NgoaiTr| BS. Minh  | Noi    | |
| |     | 08:30    | Nam, 36t     |[xanh]  |           |        | |
| |-----|----------|--------------|--------|-----------|--------| |
| | [ ] | ENC-002  | Tran Thi B   | CapCuu | BS. Hoa   | CC     | |
| |     | 08:45    | Nu, 45t      |[do]    |           |        | |
| +--------------------------------------------------------------+ |
|                                                                   |
| (tiep tuc cot) | Trang thai   | SOAP  | Thao tac               | |
|                | [Dang kham]  | Draft | [Mo] [...]              | |
|                | [Dang kham]  | Draft | [Mo] [...]              | |
|                                                                   |
| Hien thi 1-20 / 156          [<] [1] [2] ... [8] [>]            |
+------------------------------------------------------------------+
```

**Chi tiet table columns**:

| Column | Width | Sortable | Mo ta |
|--------|-------|----------|-------|
| Checkbox | 40px | Khong | Bulk select |
| Ma ENC + Gio BD | 120px | Co | Font mono, click copy. Gio bat dau row 2 |
| Benh nhan | 200px | Co | Ten (bold, link) + Tuoi/Gioi row 2. Icon canh bao neu co di ung |
| Loai | 100px | Co | Badge mau: NgoaiTr (xanh), NoiTru (tim), CapCuu (do), TuXa (cyan) |
| Bac si | 150px | Co | Ten bac si |
| Khoa | 120px | Co | Ten khoa viet tat |
| Trang thai | 120px | Co | Badge: Ke hoach (xam), Dang kham (xanh duong), Hoan thanh (xanh la), Huy (do) |
| SOAP | 80px | Co | Badge: Draft (vang), Final (xanh la), Chua co (xam) |
| Thao tac | 120px | Khong | [Mo] button primary + [...] dropdown (Huy, In, Xem audit) |

**Row behavior**:
- Click row -> navigate den `/encounters/:id` (Clinical Workspace)
- Row encounter dang kham: left border 3px xanh duong
- Row encounter cap cuu: left border 3px do
- Row chua co SOAP note: icon canh bao vang nho

**Keyboard shortcuts**:
- `/` — Focus search
- `n` — Tao encounter moi
- `Enter` tren row — Mo encounter
- Arrow keys — Di chuyen giua rows

---

### 5.2 S02 — Tao luot kham moi (`/encounters/new`)

**Trigger**: Click "+ Tao luot kham moi" hoac tu Module 02 (Scheduling) khi bat dau kham.

**Layout**: Side panel (440px) truot vao tu phai, giong pattern cua Module 02.

```
+--[Side Panel Header]-----------------------------------+
| Tao luot kham moi                          [X] Close   |
+--------------------------------------------------------+
|                                                         |
| BENH NHAN *                                             |
| [Tim benh nhan: ten, ma BN, SDT           ] [Scan QR] |
| +-- Ket qua dropdown --+                               |
| | [Avatar] Nguyen Van A (PAT-001) - Nam, 36t          |
| | [Avatar] Nguyen Van An (PAT-045) - Nam, 52t         |
| +----------------------+                                |
|                                                         |
| +-- Patient Info Card (sau khi chon) --+               |
| | NGUYEN VAN A | Nam, 36t | PAT-001   |               |
| | [!] DI UNG: Penicillin (do dam)      |               |
| | BHYT: DN495... (con han)             |               |
| | Thuoc dang dung: Metformin 500mg     |               |
| +--------------------------------------+               |
|                                                         |
| ---- divider ----                                       |
|                                                         |
| THONG TIN LUOT KHAM                                    |
|                                                         |
| Loai luot kham *    [Dropdown: Ngoai tru        v]    |
| Khoa/Phong *        [Dropdown: Khoa Noi         v]    |
| Bac si dieu tri *   [Dropdown: BS. Tran Van Minh v]   |
| Muc do uu tien      (o) Thuong  (o) Khan cap  (o) CC |
|                                                         |
| ---- divider ----                                       |
|                                                         |
| LY DO KHAM                                              |
| Ly do kham *        [Textarea: Dau dau 2 tuan, chong  |
|                      mat, buon non...              ]    |
| Ma ICD sơ bo        [Combobox: Tim ICD-10...       ]   |
|   (khong bat buoc luc tao, bat buoc khi complete)       |
|                                                         |
| ---- divider ----                                       |
|                                                         |
| Lien ket lich hen   [Dropdown: Hen 08:30 BS.Minh  v]  |
|   (tu dong chon neu tao tu Module 02)                   |
|                                                         |
| [x] Ap dung template SOAP theo chuyen khoa             |
|                                                         |
| ---- divider ----                                       |
|                                                         |
| [     Huy bo     ]  [====== Tao luot kham ======]      |
+--------------------------------------------------------+
```

**Validation & Business Rules UI**:
- Benh nhan da co encounter `in-progress`: Banner do "Benh nhan dang co luot kham chua hoan thanh. Vui long hoan thanh hoac huy luot kham truoc do." + Link den encounter do. CHAN tao moi (tru cap cuu).
- Truong hop cap cuu: Cho phep tao encounter moi du da co encounter in-progress. Hien thi canh bao vang.
- Sau khi tao thanh cong: Navigate den `/encounters/:id` (Clinical Workspace), tu dong load template neu da chon.

---

### 5.3 S03 — Clinical Encounter Workspace (`/encounters/:id`)

**Day la man hinh QUAN TRONG NHAT. Bac si danh 80% thoi gian tai day.**

#### Patient Banner (Sticky, 72px)

```
+------------------------------------------------------------------------+
| [Avt] NGUYEN VAN A  PAT-001 | Nam, 36t   |  [!] DI UNG: Penicillin   |
|       BS. Tran Van Minh | Khoa Noi       |  BHYT: DN495.. (con han)   |
|       Encounter: ENC-001 | Ngoai tru     |  [In] [Ket thuc kham] [...] |
+------------------------------------------------------------------------+
```

- Patient name: text-xl (20px), font-bold
- Allergy banner: inline, mau do dam, icon AlertTriangle
- Nut "Ket thuc kham": Primary button, chi hien khi encounter status = in-progress
- [...] dropdown: In benh an, Xem tien su, Huy luot kham, Xem audit log

#### Encounter Toolbar (48px)

```
+------------------------------------------------------------------------+
| Trang thai: [Draft - vang]  | Template: [Noi khoa tong quat v]        |
| [Auto-saved 10s ago *]      | [Luu] [Xem truoc] [Lock & Sign]         |
+------------------------------------------------------------------------+
```

- Trang thai SOAP: Badge (Draft vang, Final xanh la, Amended cam)
- Template dropdown: chon template, thay doi se hoi xac nhan neu da co noi dung
- Auto-save indicator: dot xanh la pulsing khi dang save, text "Da luu 10 giay truoc"
- Nut "Lock & Sign": chi enable khi tat ca section S,O,A,P da co noi dung va co it nhat 1 chan doan chinh

#### Left Sidebar (320px)

```
+--- SIDEBAR ----------------------------+
|                                         |
| v TIEN SU BENH (2)                     |
|   Dai thao duong type 2 (E11) - Active |
|   Viem da day (K29) - Resolved         |
|                                         |
| v VAN DE HIEN TAI (Problem List) (3)   |
|   [*] Tang huyet ap (I10) - Active     |
|   [*] Dai thao duong (E11) - Active    |
|   [ ] Viem da day (K29) - Resolved     |
|   [+ Them van de]                       |
|                                         |
| v DI UNG (2)                           |
|   [!!!] Penicillin — SEVERE            |
|   [!!]  Aspirin — Moderate             |
|                                         |
| v THUOC DANG DUNG (2)                  |
|   Metformin 500mg — 2 lan/ngay        |
|   Omeprazole 20mg — 1 lan/ngay        |
|                                         |
| v SINH HIEU GAN NHAT                   |
|   HA: 140/90 [!] | NT: 78 | T: 37.0  |
|   SpO2: 98% | CN: 72kg | CC: 170cm   |
|   BMI: 24.9                            |
|   Do luc: 08:35 17/03/2026            |
|   [+ Nhap sinh hieu moi]               |
|                                         |
| v CHAN DOAN CAC LUOT TRUOC (5)         |
|   10/03: Tang huyet ap (I10)          |
|   25/02: Dai thao duong (E11)         |
|   [Xem tat ca...]                       |
+------------------------------------------+
```

- Moi section co the collapse/expand, luu trang thai vao localStorage
- Section DI UNG: luon expanded neu co di ung severe/life-threatening, KHONG cho collapse
- Section SINH HIEU: highlight do neu co gia tri ngoai nguong
- Click vao item: hien thi tooltip chi tiet hoac navigate den entry tuong ung

#### SOAP Editor Tabs

```
+------------------------------------------------------------------------+
| [S - Chu quan] [O - Khach quan] [A - Danh gia] [P - Ke hoach] [All]  |
+------------------------------------------------------------------------+
```

- Tab S active: border-bottom 3px `--soap-s`, text mau `--soap-s`
- Tab O active: border-bottom 3px `--soap-o`, text mau `--soap-o`
- Tab A active: border-bottom 3px `--soap-a`, text mau `--soap-a`
- Tab P active: border-bottom 3px `--soap-p`, text mau `--soap-p`
- Tab All: hien thi tat ca 4 section doc, moi section co header mau tuong ung
- Badge tren moi tab: dot xanh la neu da co noi dung, dot xam neu trong

#### Right Panel (400px)

```
+--- RIGHT PANEL TABS --------------------+
| [Y lenh] [KQ XN] [Don thuoc] [Dinh kem]|
| [Tai kham] [HD Benh nhan] [Giay to]    |
+------------------------------------------+
|                                          |
| (Noi dung thay doi theo tab)            |
|                                          |
| Tab Y lenh:                             |
| [+ Them y lenh moi]                    |
| - XN Cong thuc mau — Cho ket qua      |
| - XN Glucose — Da co ket qua: 7.2     |
| - CDHA X-quang nguc — Cho thuc hien   |
|                                          |
| Tab Don thuoc:                          |
| [+ Ke don thuoc] (-> Module 04)        |
| Don 1 (17/03/2026) — Draft             |
| - Metformin 500mg x 60 vien            |
| - Amlodipine 5mg x 30 vien            |
|                                          |
+------------------------------------------+
```

- Tab Y lenh: Tao ServiceRequest cho XN (Module 05), CDHA (Module 06)
- Tab Don thuoc: Link sang Module 04, hien thi trang thai don thuoc
- Tab Dinh kem: Upload/xem file dinh kem
- Tab Tai kham: Tao ke hoach tai kham
- Tab HD BN: Tao/in huong dan cho benh nhan
- Tab Giay to: Giay ra vien, Giay chuyen vien

---

### 5.4 S04/S05/S06/S07 — SOAP Note Editor

#### Tab S — Subjective (Chu quan)

```
+--[Tab S Content]--------------------------------------------------+
|                                                                     |
| +--- LY DO KHAM (Chief Complaint) *------------------------------+ |
| | [Rich Text Editor - compact, 2-3 dong]                         | |
| | Dau dau 2 tuan, chong mat, buon non...                         | |
| +----------------------------------------------------------------+ |
|                                                                     |
| +--- BENH SU HIEN TAI (HPI) *-----------------------------------+ |
| | [Rich Text Editor - expanded]                                   | |
| |                                                                 | |
| | Benh nhan den kham vi dau dau vung tran va thai duong 2 tuan   | |
| | nay, tang khi cang thang. Kem theo chong mat khi thay doi tu   | |
| | the, buon non khong non. Khong sot, khong co...                | |
| |                                                                 | |
| | [B] [I] [U] [List] [Table] [Template v] [Macro /]             | |
| +----------------------------------------------------------------+ |
|                                                                     |
| +--- REVIEW OF SYSTEMS (ROS) ------------------------------------+ |
| | [Nhanh: Tat ca am tinh ngoai tru...]                           | |
| |                                                                 | |
| | Toan than:     (o) Am tinh  (o) Duong tinh: [_______]         | |
| | Mat:           (o) Am tinh  (o) Duong tinh: [_______]         | |
| | Tai-Mui-Hong:  (o) Am tinh  (o) Duong tinh: [_______]         | |
| | Tim mach:      (x) Duong tinh: Dau nguc khi gang suc          | |
| | Ho hap:        (o) Am tinh  (o) Duong tinh: [_______]         | |
| | Tieu hoa:      (x) Duong tinh: Buon non                       | |
| | Than kinh:     (x) Duong tinh: Dau dau, chong mat             | |
| | ...                                                             | |
| | [Expand tat ca he thong] [Thu gon]                             | |
| +----------------------------------------------------------------+ |
|                                                                     |
| +--- TIEN SU (Past History) — read-only, link sang Module 01 ---+ |
| | Xem tien su benh nhan: [Mo tien su ->]                         | |
| +----------------------------------------------------------------+ |
+--------------------------------------------------------------------+
```

#### Tab O — Objective (Khach quan)

```
+--[Tab O Content]--------------------------------------------------+
|                                                                     |
| +--- SINH HIEU (Vital Signs) *-----------------------------------+ |
| |                                                                 | |
| | HA        | Nhip tim  | Nhiet do  | SpO2     | Nhip tho       | |
| | [140]/[90]| [78]      | [37.0]    | [98]     | [18]           | |
| | mmHg [!]  | bpm       | degC      | %        | breaths/min    | |
| |                                                                 | |
| | Can nang   | Chieu cao  | BMI (auto)| Diem dau              | |
| | [72.0] kg  | [170] cm   | 24.9      | [3]/10                | |
| |                                                                 | |
| | Thoi diem do: [17/03/2026] [08:35]   [Luu sinh hieu]         | |
| |                                                  [Xem bieu do] | |
| +----------------------------------------------------------------+ |
|                                                                     |
| +--- KHAM THE LUC (Physical Examination) *-----------------------+ |
| | Template: [Noi khoa tong quat v]                               | |
| |                                                                 | |
| | Toan trang:    [x] Binh thuong  [ ] Bat thuong: [________]    | |
| | Tuan hoan:     [ ] Binh thuong  [x] Bat thuong:               | |
| |                Tieng tim deu, T1-T2 ro. HA 140/90 mmHg.       | |
| | Ho hap:        [x] Binh thuong  [ ] Bat thuong: [________]    | |
| | Tieu hoa:      [x] Binh thuong  [ ] Bat thuong: [________]    | |
| | Than kinh:     [ ] Binh thuong  [x] Bat thuong:               | |
| |                Tinh, GCS 15. Dau dau vung tran 2 ben.          | |
| | Co xuong khop: [x] Binh thuong  [ ] Bat thuong: [________]    | |
| | ...                                                             | |
| |                                                                 | |
| | [Tat ca binh thuong] [Them he co quan] [Thu gon]               | |
| +----------------------------------------------------------------+ |
|                                                                     |
| +--- KET QUA XET NGHIEM (tu Module 05) — read-only --------------+ |
| | Glucose: 7.2 mmol/L [CAO]    | HbA1c: 7.8% [CAO]             | |
| | Creatinine: 0.9 mg/dL [BT]   | [Xem tat ca ket qua ->]       | |
| +----------------------------------------------------------------+ |
+--------------------------------------------------------------------+
```

**Sinh hieu — UX chi tiet**:
- Moi input field co label + don vi ben duoi
- Input type number, chi nhan so va dau cham (decimal)
- Tab de chuyen giua cac truong (thu tu: HA sys -> HA dia -> NT -> Nhiet do -> SpO2 -> Nhip tho -> Can nang -> Chieu cao)
- BMI tu dong tinh khi co can nang + chieu cao, hien thi read-only
- Validation realtime: khi gia tri ngoai nguong, input border chuyen do, hien thi icon canh bao + text nguong
  - HA > 180/120 hoac < 90/60: Do dam (critical)
  - Nhip tim > 120 hoac < 50: Do dam
  - Nhiet do > 39 hoac < 35: Do dam
  - SpO2 < 92%: Do dam
  - Nguong configurable boi admin
- Khi luu sinh hieu co gia tri critical: hien thi dialog canh bao truoc khi luu

#### Tab A — Assessment (Danh gia)

```
+--[Tab A Content]--------------------------------------------------+
|                                                                     |
| +--- CHAN DOAN (Diagnosis) *-------------------------------------+ |
| |                                                                 | |
| | Chan doan chinh (Primary) *:                                   | |
| | +--[Diagnosis Card]----------------------------------------+   | |
| | | [DO] Tang huyet ap vo can, khong bien chung              |   | |
| | |      ICD-10: I10 | Primary | Confirmed                  |   | |
| | |      [Sua] [Xoa]                                        |   | |
| | +----------------------------------------------------------+   | |
| |                                                                 | |
| | Chan doan phu (Secondary):                                     | |
| | +--[Diagnosis Card]----------------------------------------+   | |
| | | [XANH] Dai thao duong type 2 khong bien chung           |   | |
| | |         ICD-10: E11.9 | Secondary | Confirmed            |   | |
| | |         [Sua] [Xoa]                                      |   | |
| | +----------------------------------------------------------+   | |
| |                                                                 | |
| | [+ Them chan doan]                                             | |
| +----------------------------------------------------------------+ |
|                                                                     |
| +--- DANH GIA LAM SANG (Clinical Assessment) -------------------+ |
| | [Rich Text Editor]                                             | |
| |                                                                 | |
| | Benh nhan nam 36 tuoi, tien su dai thao duong type 2, den     | |
| | kham vi dau dau va chong mat. Kham phat hien tang huyet ap    | |
| | 140/90 mmHg. Chan doan: Tang huyet ap vo can.                  | |
| |                                                                 | |
| +----------------------------------------------------------------+ |
|                                                                     |
| +--- CDS SUGGESTIONS (neu co) ----------------------------------+ |
| | [Zap] Goi y tu CDS:                                            | |
| | - Benh nhan nam >35t, THA -> Goi y XN Lipid panel [Ap dung]   | |
| | - THA + DTD -> Goi y kiem tra chuc nang than [Ap dung]        | |
| | [Bo qua tat ca] (yeu cau ly do)                                | |
| +----------------------------------------------------------------+ |
+--------------------------------------------------------------------+
```

**ICD-10 Search — khi nhan "+ Them chan doan"**:

```
+--[Dialog: Them chan doan]-----------------------------------+
|                                                              |
| Tim kiem chan doan:                                          |
| [Tang huyet ap_________________________] (Combobox)         |
|                                                              |
| +-- Ket qua (hien thi sau 200ms, debounce) ---------------+ |
| | I10    Tang huyet ap vo can                              | |
| | I11    Benh tim do tang huyet ap                         | |
| | I11.9  Benh tim do THA, khong dac hieu                  | |
| | I12    Benh than do tang huyet ap                        | |
| | I13    Benh tim va than do tang huyet ap                 | |
| | --- Tim kiem gan day ---                                  | |
| | E11.9  Dai thao duong type 2 (da chon 3 lan)            | |
| +-----------------------------------------------------------+ |
|                                                              |
| Phan loai *:   (o) Chan doan chinh  (o) Chan doan phu     |
| Xac minh:      [Dropdown: Da xac nhan    v]                |
| Muc do:        [Dropdown: Trung binh     v]                |
| Ngay khoi phat:[DatePicker: __/__/____    ]                |
| Mo ta them:    [Textarea: optional        ]                 |
|                                                              |
| [x] Them vao Problem list                                  |
|                                                              |
| [Huy]                          [Them chan doan]             |
+--------------------------------------------------------------+
```

- Tim kiem: fuzzy search theo ten tieng Viet, tieng Anh, ma ICD
- Index tren Elasticsearch, response < 200ms
- Hien thi ma ICD (mono font) + ten tieng Viet (bold) + ten tieng Anh (xam, nho)
- Section "Tim kiem gan day": 5 ma ICD bac si thuong dung nhat
- Khi chon xong: tu dong kiem tra trung lap voi chan doan hien co va problem list

#### Tab P — Plan (Ke hoach)

```
+--[Tab P Content]--------------------------------------------------+
|                                                                     |
| +--- KE HOACH DIEU TRI (Treatment Plan) *-----------------------+ |
| | [Rich Text Editor]                                             | |
| |                                                                 | |
| | 1. Thuoc: Amlodipine 5mg x 1 vien/ngay, uong sang             | |
| | 2. Xet nghiem: Lipid panel, chuc nang than                     | |
| | 3. Tu van: Che do an giam muoi, tap the duc 30 phut/ngay      | |
| | 4. Tai kham sau 2 tuan                                         | |
| |                                                                 | |
| +----------------------------------------------------------------+ |
|                                                                     |
| +--- DON THUOC (link Module 04) --------------------------------+ |
| | [+ Ke don thuoc moi] -> Mo Module 04 trong context encounter  | |
| | Don 1 — Draft — 2 thuoc                                        | |
| |   Amlodipine 5mg — 1v/ngay — 30 ngay                         | |
| |   Metformin 500mg — 2v/ngay — 30 ngay (tiep tuc)             | |
| +----------------------------------------------------------------+ |
|                                                                     |
| +--- CHI DINH XET NGHIEM (link Module 05) ----------------------+ |
| | [+ Chi dinh xet nghiem moi]                                   | |
| | XN Lipid panel — Cho thuc hien                                 | |
| | XN Creatinine, BUN — Cho thuc hien                            | |
| +----------------------------------------------------------------+ |
|                                                                     |
| +--- TAI KHAM --------------------------------------------------+ |
| | [+ Len lich tai kham]                                          | |
| | Tai kham sau 2 tuan — 31/03/2026 — BS. Tran Van Minh         | |
| | Chi dan: Nhin an 8 gio truoc khi xet nghiem                   | |
| +----------------------------------------------------------------+ |
|                                                                     |
| +--- HUONG DAN BENH NHAN ----------------------------------------+ |
| | [+ Tao huong dan] [Chon template: Huong dan THA v]            | |
| | - Che do an giam muoi (< 5g/ngay)                              | |
| | - Tap the duc 30 phut/ngay                                     | |
| | - Uong thuoc deu dan, khong tu y ngung                         | |
| | [In huong dan] [Gui qua Patient Portal]                       | |
| +----------------------------------------------------------------+ |
+--------------------------------------------------------------------+
```

---

### 5.5 S09 — Vital Signs Entry Form

**Trigger**: Click "[+ Nhap sinh hieu moi]" tren sidebar hoac Tab O.

**Layout**: Inline form trong Tab O, hoac dialog khi goi tu sidebar.

```
+--[Vital Signs Entry Form]------------------------------------+
|                                                               |
| Thoi diem do *:  [17/03/2026] [08:35]  [Hien tai] btn nho  |
|                                                               |
| +-- Grid 3 cot -------------------------------------------+ |
| |                                                          | |
| | Huyet ap (mmHg) *      Nhip tim (bpm) *                | |
| | [140] / [90]           [78]                              | |
| | [!] Cao (>140/90)      Binh thuong (60-100)             | |
| |                                                          | |
| | Nhiet do (degC) *      SpO2 (%) *                       | |
| | [37.0]                 [98]                              | |
| | Binh thuong (36.1-37.2) Binh thuong (>95%)              | |
| |                                                          | |
| | Nhip tho (l/ph)       Diem dau (0-10)                   | |
| | [18]                   [3] [===------- slider]           | |
| | Binh thuong (12-20)   Nhe (1-3)                         | |
| |                                                          | |
| | Can nang (kg)          Chieu cao (cm)    BMI (auto)     | |
| | [72.0]                 [170]             24.9            | |
| |                        (chi nhap 1 lan, luu profile)     | |
| |                                                          | |
| +----------------------------------------------------------+ |
|                                                               |
| Ghi chu: [Textarea: Benh nhan ngoi, tay phai              ] |
|                                                               |
| [Huy]                                   [Luu sinh hieu]     |
+---------------------------------------------------------------+
```

**UX noi bat**:
- Tab order toi uu: HA sys -> HA dia -> Tab -> NT -> Tab -> Nhiet do -> Tab -> SpO2 -> Tab -> ...
- Enter de luu form (thay vi phai click nut)
- Gia tri ngoai nguong: input border do + icon canh bao + text mo ta nguong
- Gia tri critical: input nen do nhat + bold text canh bao
- BMI auto-calculate, hien thi kem phan loai (Thieu can / Binh thuong / Thua can / Beo phi)
- "Hien tai" button: tu dong dien ngay gio hien tai vao truong thoi diem do
- Chieu cao: luu vao patient profile, lan sau tu dong dien (chi thay doi khi benh nhan tre em)

---

### 5.6 S10 — Vital Signs Chart

**Trigger**: Click "[Xem bieu do]" tu form sinh hieu.

**Layout**: Dialog lon (80% viewport) hoac full panel.

```
+--[Vital Signs Trending Chart]----------------------------------+
|                                                                 |
| Benh nhan: NGUYEN VAN A (PAT-001)          [Dong] [In] [PDF]  |
|                                                                 |
| Khung thoi gian: [24h] [48h] [7 ngay] [30 ngay] [Tuy chon]   |
|                                                                 |
| Chi so: [x]HA [x]Nhip tim [x]Nhiet do [x]SpO2 [ ]Nhip tho   |
|                                                                 |
| +--------------------------------------------------------------+|
| |                     BIEU DO SINH HIEU                         ||
| |                                                                ||
| |  mmHg/bpm                                                     ||
| |  180 |          .                                              ||
| |  160 |    .   .   .        <- HA systolic (do)                ||
| |  140 |  .   .       .  .                                      ||
| |  120 |======================  <- Nguong cao HA (vung do nhat) ||
| |  100 |  .  .  .  .  .  . .  <- Nhip tim (cam)                ||
| |   90 |    .       .                                            ||
| |   80 |  .   . .     .  .    <- HA diastolic (xanh)           ||
| |   60 |======================  <- Nguong thap NT               ||
| |      +--+--+--+--+--+--+--+--                                ||
| |        08  10  12  14  16  18  20  (gio)                      ||
| |                                                                ||
| |  degC                                                          ||
| |  39.0|======================  <- Nguong sot (vung do nhat)    ||
| |  38.0|                                                         ||
| |  37.0|  .  .  .  .  .  .    <- Nhiet do (vang)               ||
| |  36.0|                                                         ||
| |                                                                ||
| |  %                                                             ||
| |  100 |  .  .  .  .  .  .    <- SpO2 (tim)                    ||
| |   95 |                                                         ||
| |   92 |======================  <- Nguong nguy hiem SpO2        ||
| +--------------------------------------------------------------+|
|                                                                 |
| +--- BANG DU LIEU -----------------------------------------------+
| | Thoi gian | HA      | NT  | T    | SpO2 | RR  | Ghi chu     |
| |-----------|---------|-----|------|------|-----|-------------|
| | 08:35     | 140/90  | 78  | 37.0 | 98%  | 18  |             |
| | 12:00     | 135/85  | 72  | 37.1 | 97%  | 16  | Sau uong thuoc|
| +--------------------------------------------------------------+|
+------------------------------------------------------------------+
```

- Chart su dung Recharts library
- Multi-axis: HA + Nhip tim tren 1 axis, Nhiet do 1 axis, SpO2 1 axis
- Vung binh thuong: to mau xanh nhat (--vital-zone-normal)
- Vung nguy hiem: to mau do nhat (--vital-zone-danger)
- Hover data point: tooltip hien thi gia tri chinh xac + thoi gian + nguoi do
- Click data point: highlight dong tuong ung trong bang du lieu
- Print-friendly: background trang, chi mau vien va duong

---

### 5.7 S13 — Diagnosis Entry + ICD-10 Search

(Da mo ta chi tiet trong Tab A — Assessment. Bo sung them)

**ICD-10 Search Behavior**:
- Trigger: go >= 2 ky tu vao combobox
- Debounce: 200ms
- Backend: Elasticsearch full-text search tren index `icd_codes`
- Tim kiem khong dau: "tang huyet ap" tim duoc "Tang huyet ap"
- Tim theo ma: "I10" tim truc tiep
- Tim theo tieng Anh: "hypertension" tim duoc "Tang huyet ap"
- Ket qua: toi da 20 items, scroll de xem them (infinite scroll trong dropdown)
- Hien thi:
  - `I10` (mono, bold) — Tang huyet ap vo can (tieng Viet, regular)
  - Essential (primary) hypertension (tieng Anh, nho, xam)
  - [*] Da dung 5 lan (badge, hien thi neu bac si thuong dung)
- Nhom "Thuong dung boi bac si": top 10 ma ICD bac si nay hay dung nhat, hien thi dau tien
- Nhom "Thuong dung trong khoa": top 10 ma ICD phong kham/khoa nay hay dung

---

### 5.8 S15 — Clinical Alerts Panel

**3 muc do canh bao voi treatment rieng biet:**

#### Alert Level: Critical (Do dam — Life-threatening)

```
+==================================================================+
||                                                                  ||
||  [!!! Icon tam giac do]                                         ||
||                                                                  ||
||  CANH BAO: DI UNG THUOC DE DOA TINH MANG                       ||
||                                                                  ||
||  Benh nhan NGUYEN VAN A co di ung NGHIEM TRONG                 ||
||  voi Penicillin (soc phan ve).                                  ||
||                                                                  ||
||  Thuoc duoc ke: Amoxicillin (nhom Penicillin)                  ||
||                                                                  ||
||  KHONG duoc su dung thuoc nay.                                  ||
||                                                                  ||
||  [DOI THUOC KHAC]               [XEM CHI TIET DI UNG]         ||
||                                                                  ||
||  (Khong co nut dong — bac si PHAI hanh dong)                   ||
||                                                                  ||
+==================================================================+
```

- Full-screen modal, background overlay toi
- Border 4px do dam, nen do nhat
- KHONG co nut X de dong, KHONG co click outside de dong
- Chi co nut hanh dong: "Doi thuoc khac", "Xem chi tiet"
- Am thanh canh bao (configurable)
- Ghi nhan vao audit log: thoi gian hien thi, hanh dong bac si

#### Alert Level: Warning (Vang — Can xem xet)

```
+--[Banner — top of workspace]----------------------------------+
| [!! Icon] TUONG TAC THUOC: Metformin + Contrast media        |
|           Muc do: Major — Co the gay nhiem toan acid lactic   |
|           [Xem chi tiet] [Xac nhan da doc *]                 |
|                           * Yeu cau nhap ly do               |
+----------------------------------------------------------------+
```

- Banner noi bat phia tren workspace, nen vang nhat
- Khong chan workflow nhung yeu cau acknowledge
- Khi bam "Xac nhan da doc": hien thi textarea bat buoc nhap ly do
- Sau khi acknowledge: banner chuyen thanh thanh xam nho "Da xac nhan canh bao tuong tac thuoc"

#### Alert Level: Info (Xanh — Tham khao)

```
+--[Toast — goc phai tren]------+
| [i] CDS: Goi y kiem tra Lipid |
|     panel cho BN nam > 35t THA |
|     [Xem] [Bo qua]  (10s auto)|
+--------------------------------+
```

- Toast notification goc phai tren
- Tu dong dismiss sau 10 giay
- Click "Xem" de mo CDS suggestion panel
- Click "Bo qua" de dismiss ngay

---

### 5.9 S24 — Patient Timeline (`/patients/:id/timeline`)

```
+------------------------------------------------------------------+
| Breadcrumb: Trang chu > Benh nhan > Nguyen Van A > Timeline      |
+------------------------------------------------------------------+
| [Patient Banner]                                                  |
+------------------------------------------------------------------+
| [H1] Timeline lam sang                                           |
|                                                                   |
| Bo loc: [Tat ca v] [Luot kham] [XN] [Thuoc] [Thu thuat] [Khac] |
| Thoi gian: [1 nam v]  Tu: [__/__/____] Den: [__/__/____]        |
+------------------------------------------------------------------+
|                                                                   |
| 2026                                                              |
| |                                                                 |
| |-- 17/03/2026 ---- [Luot kham] [Ngoai tru] ---                 |
| |   |  Encounter ENC-001 — BS. Tran Van Minh — Khoa Noi         |
| |   |  Chan doan: Tang huyet ap (I10), DTD type 2 (E11.9)       |
| |   |  Don thuoc: Amlodipine 5mg, Metformin 500mg               |
| |   |  XN: Lipid panel, Creatinine                               |
| |   |  [Mo chi tiet ->]                                          |
| |                                                                 |
| |-- 10/03/2026 ---- [XN] [Ket qua] ---                          |
| |   |  Glucose: 7.2 mmol/L [CAO]                                |
| |   |  HbA1c: 7.8% [CAO]                                        |
| |   |  [Mo chi tiet ->]                                          |
| |                                                                 |
| |-- 25/02/2026 ---- [Luot kham] [Ngoai tru] ---                 |
| |   |  Encounter ENC-045 — BS. Tran Van Minh — Tai kham DTD     |
| |   |  [Mo chi tiet ->]                                          |
| |                                                                 |
| |-- 15/01/2026 ---- [Don thuoc] ---                              |
| |   |  Metformin 500mg — Refill 30 ngay                         |
| |   |                                                             |
| ...                                                               |
+------------------------------------------------------------------+
```

- Timeline doc, moi su kien la 1 node tren duong thoi gian
- Node icon + mau theo loai su kien: Luot kham (FileText, xanh duong), XN (TestTube, tim), Thuoc (Pill, cam), Thu thuat (Scissors, xanh la)
- Click "Mo chi tiet" -> navigate den encounter hoac ket qua tuong ung
- Scroll vo han (infinite scroll), load 20 events/lan
- Performance: < 2 giay cho 5 nam du lieu

---

### 5.10 S21 — Discharge Summary Form

```
+--[Right Panel: Giay ra vien]-----------------------------------+
|                                                                  |
| GIAY RA VIEN                                   [Xem truoc PDF] |
| Encounter: ENC-001 | Noi tru                                   |
|                                                                  |
| +--- TU DONG DIEN TU ENCOUNTER --------------------------------+|
| | Benh nhan: Nguyen Van A | PAT-001                            ||
| | Ngay vao vien: 10/03/2026                                    ||
| | Ngay ra vien: 17/03/2026 (7 ngay)                            ||
| | Khoa: Noi — Giuong 12A                                       ||
| +---------------------------------------------------------------+|
|                                                                  |
| Chan doan vao vien *:                                           |
| [Auto-fill: Tang huyet ap khong kiem soat (I10)]                |
|                                                                  |
| Tom tat qua trinh dieu tri *:                                   |
| [Rich Text Editor]                                              |
| Benh nhan nhap vien vi con tang huyet ap cap. Da dieu tri       |
| bang Amlodipine IV, chuyen uong. Huyet ap on dinh 130/80...    |
|                                                                  |
| Chan doan ra vien *:                                            |
| [Auto-fill: Tang huyet ap vo can (I10)]  [Sua]                 |
|                                                                  |
| Tinh trang ra vien *:                                           |
| [Dropdown: Khoi/Do giam/Khong thay doi/Nang hon/Tu vong v]    |
|                                                                  |
| Don thuoc ra vien:                                              |
| [Hien thi tu Module 04] Amlodipine 5mg, Metformin 500mg...    |
|                                                                  |
| Huong dieu tri tiep *:                                          |
| [Textarea: Tiep tuc uong thuoc, tai kham sau 2 tuan...]       |
|                                                                  |
| Hen tai kham: [31/03/2026] [BS. Tran Van Minh]                |
|                                                                  |
| ---- divider ----                                               |
|                                                                  |
| CHU KY DIEN TU                                                  |
| Bac si dieu tri: BS. Tran Van Minh                             |
| [=== KY SO (USB Token / Remote Signing) ===]                   |
|                                                                  |
| [Luu nhap]  [Hoan thanh va Ky]                                 |
+------------------------------------------------------------------+
```

---

### 5.11 S26 — Encounter Complete + Digital Signature

**Trigger**: Bac si nhan "Ket thuc kham" hoac "Lock & Sign".

```
+--[Dialog: Hoan thanh luot kham]-------------------------------+
|                                                                |
| HOAN THANH LUOT KHAM                                          |
| Encounter: ENC-001 | Nguyen Van A | 17/03/2026               |
|                                                                |
| +--- KIEM TRA TRUOC KHI HOAN THANH ---------------------------+|
| |                                                              ||
| | [V] SOAP Note da co noi dung tat ca 4 section              ||
| | [V] Co it nhat 1 chan doan chinh (ICD-10: I10)             ||
| | [V] Sinh hieu da duoc nhap                                  ||
| | [V] Canh bao lam sang da duoc xu ly (2/2)                  ||
| | [!] Don thuoc chua duoc ky — Khong bat buoc                ||
| | [!] Ke hoach tai kham chua tao — Khong bat buoc            ||
| +--------------------------------------------------------------+|
|                                                                |
| Trang thai SOAP: [Draft] -> [Final]                           |
| Sau khi khoa, chi co the sua bang Amendment.                  |
|                                                                |
| +--- CHU KY DIEN TU ------------------------------------------+|
| | Phuong thuc ky:                                              ||
| | (o) USB Token   (o) Remote Signing   (o) Mat khau xac nhan ||
| |                                                              ||
| | [=== XAC NHAN VA KY ===]                                    ||
| +--------------------------------------------------------------+|
|                                                                |
| [Quay lai chinh sua]           [Hoan thanh va Ky so]          |
+----------------------------------------------------------------+
```

**Blocking conditions** (khong cho hoan thanh):
- Thieu chan doan chinh (ICD-10) -> Hien thi loi do, disable nut "Hoan thanh"
- SOAP note thieu section bat buoc (S, O, A, P deu trong) -> Hien thi loi
- Canh bao critical chua xu ly -> Hien thi loi
- Encounter inpatient chua co discharge summary signed -> Hien thi loi

---

## 6. Component Specifications

### 6.1 SOAPEditor

**Mo ta**: Component chinh cho viec nhap ghi nhan lam sang theo cau truc SOAP.

```typescript
interface SOAPEditorProps {
  encounterId: string;
  soapNote: SOAPNote | null;
  activeSection: 'subjective' | 'objective' | 'assessment' | 'plan' | 'all';
  templateId?: string;
  onSectionChange: (section: string) => void;
  onAutoSave: (data: Partial<SOAPNote>) => void;
  onFinalize: () => void;
  isLocked: boolean;           // true khi note da final/locked
  isAmending: boolean;         // true khi dang tao amendment
}
```

**States**:

| State | Mo ta | Visual |
|-------|-------|--------|
| Empty | Chua co noi dung | Placeholder text voi goi y template |
| Editing | Dang nhap lieu | Editor active, auto-save indicator |
| Saving | Dang auto-save | Dot vang pulsing, text "Dang luu..." |
| Saved | Da luu thanh cong | Dot xanh, text "Da luu X giay truoc" |
| Error | Loi khi save | Dot do, text "Loi luu. Thu lai." + retry button |
| Locked | Note da finalize | Editor read-only, nen xam nhat, icon Lock |
| Amending | Dang tao amendment | Editor active, banner cam "Dang tao ban sua doi" |

**Auto-save behavior**:
- Trigger: debounce 30 giay sau thay doi cuoi cung
- Hoac: khi chuyen tab (S -> O -> A -> P)
- Hoac: khi mat focus khoi editor
- Luu draft vao API `PATCH /api/v1/soap-notes/:id`
- Dong thoi luu vao localStorage (offline fallback)
- Khi mat ket noi: luu localStorage, retry khi co lai ket noi

### 6.2 VitalSignsPanel

```typescript
interface VitalSignsPanelProps {
  encounterId: string;
  patientId: string;
  vitalSigns: VitalSign[];           // Danh sach sinh hieu cua encounter
  historicalVitals?: VitalSign[];     // Lich su (chart)
  onSave: (data: VitalSignInput) => void;
  thresholds: VitalSignThresholds;   // Nguong canh bao (configurable)
  mode: 'entry' | 'view' | 'chart';
}

interface VitalSignThresholds {
  systolicBP: { criticalHigh: 180, high: 140, low: 90, criticalLow: 70 };
  diastolicBP: { criticalHigh: 120, high: 90, low: 60, criticalLow: 40 };
  heartRate: { criticalHigh: 150, high: 120, low: 50, criticalLow: 40 };
  temperature: { criticalHigh: 40, high: 39, low: 35, criticalLow: 34 };
  spo2: { low: 92, criticalLow: 88 };
  respiratoryRate: { high: 25, low: 10 };
}
```

**States**:
| State | Visual |
|-------|--------|
| Normal value | Input border xanh la nhat, text binh thuong |
| High value | Input border cam, icon [!], text "Cao" |
| Critical high | Input border do dam, nen do nhat, icon [!!!], text "Nguy hiem" |
| Low value | Input border xanh duong, icon [!], text "Thap" |
| Critical low | Input border do dam, nen do nhat, icon [!!!], text "Nguy hiem" |

### 6.3 DiagnosisSelector

```typescript
interface DiagnosisSelectorProps {
  encounterId: string;
  patientId: string;
  existingDiagnoses: Diagnosis[];
  problemList: Problem[];
  onAdd: (diagnosis: DiagnosisInput) => void;
  onUpdate: (id: string, data: Partial<DiagnosisInput>) => void;
  onRemove: (id: string) => void;
}
```

**ICD-10 Combobox behavior**:
- Debounce 200ms, min 2 ky tu
- Elasticsearch backend, response < 200ms
- Ket qua nhom: "Thuong dung" (top) + "Ket qua tim kiem" (bottom)
- Highlight matching text trong ket qua
- Keyboard: Arrow keys de chon, Enter de xac nhan, Esc de dong

### 6.4 ClinicalAlertBanner

```typescript
interface ClinicalAlertBannerProps {
  alerts: ClinicalAlert[];
  onAcknowledge: (alertId: string) => void;
  onOverride: (alertId: string, reason: string) => void;
  onAction: (alertId: string, action: string) => void;
}

type AlertSeverity = 'critical' | 'warning' | 'info';

interface ClinicalAlert {
  id: string;
  severity: AlertSeverity;
  type: 'allergy' | 'drug_interaction' | 'critical_value' | 'vital_threshold' | 'cds_rule';
  title: string;
  detail: string;
  actions: AlertAction[];       // Danh sach hanh dong kha dung
  dismissable: boolean;          // false cho critical
  autoDissmissMs?: number;      // Chi cho info (10000ms)
}
```

**Rendering rules**:
- `critical`: Full-screen modal, khong dismiss, bat buoc hanh dong, z-index 40 (z-modal)
- `warning`: Banner sticky tren workspace, yeu cau acknowledge + ly do, z-index 50 (z-alert-banner)
- `info`: Toast notification goc phai tren, auto-dismiss 10s, z-index 60 (z-toast)

### 6.5 EncounterTimeline

```typescript
interface EncounterTimelineProps {
  patientId: string;
  events: TimelineEvent[];
  filters: {
    types: ('encounter' | 'lab' | 'medication' | 'procedure' | 'imaging')[];
    dateRange: { from: Date; to: Date };
  };
  onEventClick: (event: TimelineEvent) => void;
  onLoadMore: () => void;
  isLoading: boolean;
  hasMore: boolean;
}
```

### 6.6 PatientBannerCompact

```typescript
interface PatientBannerCompactProps {
  patient: Patient;
  encounter?: Encounter;
  allergies: Allergy[];
  insurance?: Insurance;
  onExpand: () => void;           // Expand len 120px
  actions: BannerAction[];
  isSticky: boolean;              // Luon true trong workspace
}
```

**Visual rules**:
- Height: 72px (compact), 120px (expanded khi hover/click)
- Background: white, shadow-sm phia duoi
- Allergy section: luon hien thi, mau do dam neu severe/life-threatening
- NKDA: badge xanh la nho "NKDA"
- Chua ghi nhan: badge xam "Chua ghi nhan di ung" — KHAC voi NKDA
- z-index: 20 (z-sticky)

### 6.7 ClinicalTemplateSelector

```typescript
interface ClinicalTemplateSelectorProps {
  specialty?: string;
  encounterType?: string;
  scope: ('system' | 'facility' | 'personal')[];
  onSelect: (template: ClinicalTemplate) => void;
  onPreview: (template: ClinicalTemplate) => void;
}
```

**Dialog layout**:
```
+--[Chon template SOAP]---------------------------------------+
|                                                               |
| Tim kiem: [________________________]                         |
|                                                               |
| Bo loc: [Chuyen khoa v] [Loai v] [Ca nhan / He thong / CS] |
|                                                               |
| +-- Danh sach template --+-- Xem truoc ----+                |
| | [*] Noi khoa tong quat  | SOAP Note       |                |
| |     He thong | v2.3      | S: Ly do kham.. |                |
| | [ ] Noi tiet - DTD       | O: Sinh hieu... |                |
| |     He thong | v1.5      | A: Chan doan... |                |
| | [ ] Tim mach - THA       | P: Ke hoach...  |                |
| |     Khoa | v1.0          |                 |                |
| | [ ] Mau cua toi          |                 |                |
| |     Ca nhan | v1.0       |                 |                |
| +-------------------------+-----------------+                |
|                                                               |
| [Huy]                         [Ap dung template]             |
+---------------------------------------------------------------+
```

---

## 7. Interaction Patterns

### 7.1 Clinical Workflow (Luong kham benh chinh)

```
Benh nhan den         Dieu duong              Bac si
     |                    |                      |
     |-- Check-in ------->|                      |
     |                    |-- Nhap sinh hieu --->|
     |                    |   (Form S09)         |
     |                    |                      |
     |                    |-- Tao encounter ---->|
     |                    |   (S02, neu chua co) |
     |                    |                      |
     |                    |                      |-- Mo Workspace (S03)
     |                    |                      |-- Chon template (S16)
     |                    |                      |-- Nhap S: Ly do kham, HPI, ROS
     |                    |                      |-- Nhap O: Kham the luc (auto-fill vitals)
     |                    |                      |-- Nhap A: Chan doan ICD-10 (S13)
     |                    |                      |   <- CDS goi y (S28)
     |                    |                      |   <- Allergy/Drug check (S15)
     |                    |                      |-- Nhap P: Ke don (-> M04)
     |                    |                      |           Chi dinh XN (-> M05)
     |                    |                      |           Tai kham (S19)
     |                    |                      |           Huong dan BN (S20)
     |                    |                      |
     |                    |                      |-- Lock & Sign (S26)
     |                    |                      |
     |<-- Huong dan BN ---|<-- Ket thuc ---------|
     |<-- Don thuoc ------|
```

### 7.2 Auto-save Strategy

| Trigger | Thoi diem | API call | Fallback |
|---------|-----------|----------|----------|
| Content change | Debounce 30s sau thay doi cuoi | PATCH soap-notes/:id | localStorage |
| Tab switch | Ngay khi chuyen S -> O -> A -> P | PATCH soap-notes/:id | localStorage |
| Focus lost | Khi click ra ngoai editor | PATCH soap-notes/:id | localStorage |
| Browser close | beforeunload event | navigator.sendBeacon | localStorage |
| Network reconnect | Khi co lai ket noi | POST sync endpoint | — |

**Conflict resolution**: Neu 2 nguoi cung edit (rare, nhung co the xay ra voi nurse + doctor), he thong dung **last-write-wins** voi merge strategy:
- Moi section SOAP duoc save doc lap
- Neu section khac nhau: merge
- Neu cung section: hien thi dialog "Noi dung da thay doi boi [nguoi khac]. Giu ban cua ban hay tai lai?"

### 7.3 Template Insertion Flow

1. Bac si click [Template v] tren toolbar hoac `Ctrl+T`
2. Dialog template browser mo len (S16)
3. Chon template -> Preview ben phai
4. Click "Ap dung" -> Neu editor da co noi dung: hoi "Thay the noi dung hien tai?" [Thay the] [Chen them] [Huy]
5. Template content duoc insert vao cac section tuong ung (S, O, A, P)
6. Bac si chinh sua content da insert
7. Structured fields (checkbox, dropdown) van giu nguyen interactivity

### 7.4 ICD-10 Search with Vietnamese

**Cu phap tim kiem ho tro**:
- Tieng Viet co dau: "Tang huyet ap" -> exact match
- Tieng Viet khong dau: "tang huyet ap" -> normalize diacritics match
- Tieng Anh: "hypertension" -> match display_en
- Ma ICD: "I10" -> match code (prefix)
- Fuzzy: "tang hyet" -> "Tang huyet ap" (typo tolerance)

**Ranking uu tien**:
1. Exact code match (I10)
2. Thuong dung boi bac si nay (personalized)
3. Thuong dung trong khoa/chuyen khoa nay
4. Exact name match (Vietnamese)
5. Fuzzy name match
6. English name match

### 7.5 Keyboard Shortcuts — Clinical Workspace

| Shortcut | Hanh dong | Context |
|----------|-----------|---------|
| `Ctrl+S` | Luu SOAP note (manual save) | Editor |
| `Ctrl+T` | Mo template browser | Editor |
| `Ctrl+1` | Chuyen Tab S (Subjective) | Workspace |
| `Ctrl+2` | Chuyen Tab O (Objective) | Workspace |
| `Ctrl+3` | Chuyen Tab A (Assessment) | Workspace |
| `Ctrl+4` | Chuyen Tab P (Plan) | Workspace |
| `Ctrl+5` | Tab All (xem toan bo) | Workspace |
| `Ctrl+[` | Toggle left sidebar | Workspace |
| `Ctrl+]` | Toggle right panel | Workspace |
| `Ctrl+D` | Mo dialog them chan doan | Tab A |
| `Ctrl+V` | Mo form nhap sinh hieu | Tab O |
| `Ctrl+Enter` | Hoan thanh va ky | Workspace |
| `Ctrl+P` | In benh an / Xem truoc PDF | Workspace |
| `Ctrl+K` | Global search | Global |
| `/` | Focus search (encounter list) | List |
| `Ctrl+Space` | Mo macro search | Editor |
| `.` + macro code | Insert macro text | Editor |

---

## 8. Patient Safety UI Patterns

### 8.1 Alert Fatigue Prevention

| Nguyen tac | Cach thuc hien |
|------------|----------------|
| Phan tang nghiem ngat | Chi 3 muc: Critical (modal), Warning (banner), Info (toast) |
| Chi interrupt cho critical | Modal chiem man hinh CHI cho di ung severe va tuong tac critical |
| Gop alerts cung loai | 3 tuong tac thuoc minor -> 1 banner tong hop thay vi 3 banner |
| Hoc tu hanh vi | Alert bi override > 80% -> de xuat admin review rule do |
| Context-aware | Alert chi hien khi relevant (VD: drug allergy chi khi ke don, khong khi xem tien su) |

### 8.2 Mandatory Fields Before Encounter Lock

| Truong bat buoc | Khi nao kiem tra | Hanh dong neu thieu |
|-----------------|------------------|---------------------|
| Chan doan chinh (ICD-10) | Khi click "Hoan thanh" | Block, highlight Tab A |
| SOAP note (4 sections) | Khi click "Hoan thanh" | Block, highlight section trong |
| Sinh hieu (it nhat 1 lan) | Khi click "Hoan thanh" | Warning, cho phep bo qua voi ly do |
| Xu ly canh bao critical | Moi thoi diem | Block cho den khi xu ly xong |
| Discharge summary (noi tru) | Khi click "Hoan thanh" | Block, redirect den form |
| Chu ky dien tu | Khi click "Hoan thanh" | Block, hien thi dialog ky |

### 8.3 Confirmation Dialogs cho Clinical Actions

| Hanh dong | Confirmation |
|-----------|-------------|
| Huy encounter | Dialog: "Huy luot kham se khong the hoan tac. Nhap ly do huy: [____]. [Quay lai] [Xac nhan huy]" |
| Xoa chan doan | Dialog: "Xoa chan doan [ten]? Hanh dong nay se ghi nhan vao audit trail. [Quay lai] [Xoa]" |
| Override drug alert | Textarea bat buoc: "Nhap ly do bo qua canh bao tuong tac thuoc: [____]. [Quay lai] [Xac nhan bo qua]" |
| Lock/Sign encounter | Checklist kiem tra + dialog ky (S26) |
| Thay the template | "Thay the se xoa noi dung hien tai. [Giu noi dung] [Thay the] [Huy]" |

### 8.4 Allergy Display Rules

| Muc do | Hien thi | Dismiss |
|--------|----------|---------|
| Life-threatening | Banner DO DAM trong Patient Banner, LUON hien thi, icon tam giac do + text bold | KHONG cho dismiss |
| Severe | Banner DO NHAT, luon hien thi | KHONG cho dismiss |
| Moderate | Badge cam, hien thi khi expand | Co the collapse |
| Mild | Badge vang, hien thi khi expand | Co the collapse |
| NKDA | Badge xanh la nho "NKDA" | Khong |
| Chua ghi nhan | Badge xam "Chua ghi nhan di ung" | Khong |

**Phan biet NKDA vs Chua ghi nhan**:
- NKDA (No Known Drug Allergies): Da hoi benh nhan va xac nhan KHONG co di ung -> An toan
- Chua ghi nhan: CHUA hoi benh nhan -> Khong biet co di ung hay khong -> CAN hoi

---

## 9. Real-time Features

### 9.1 Auto-save Drafts

- SOAP note auto-save moi 30 giay (debounce)
- Visual indicator: dot nho goc phai toolbar
  - Xanh la pulsing: "Dang luu..."
  - Xanh la stable: "Da luu 10 giay truoc"
  - Do: "Loi luu. [Thu lai]"
- Offline support: luu localStorage khi mat mang, sync khi co lai

### 9.2 Concurrent Editing Warning

- WebSocket channel: `ws://encounters/{encounterId}/presence`
- Khi 2 nguoi cung mo 1 encounter:
  - Banner vang: "Dieu duong Nguyen Thi Lan cung dang xem encounter nay"
  - Neu ca 2 edit cung section: Banner do: "Dieu duong Nguyen Thi Lan dang chinh sua section O. Thay doi cua ban co the bi ghi de."
- Avatar nho o goc editor hien thi nguoi dang xem/edit

### 9.3 Vital Signs Real-time Charting (Noi tru)

- WebSocket channel: `ws://patients/{patientId}/vitals`
- Khi co sinh hieu moi (tu thiet bi theo doi hoac dieu duong nhap):
  - Chart tu dong cap nhat, data point moi xuat hien voi animation
  - Neu gia tri ngoai nguong: dot do tren chart + notification cho bac si
  - Am thanh canh bao cho critical values (configurable)

### 9.4 CDS Real-time Evaluation

- Trigger khi: nhap chan doan, them thuoc, xem ket qua XN
- API: `POST /api/v1/cds/evaluate` voi context hien tai
- Response < 500ms
- Ket qua hien thi inline trong CDS panel (Tab A) hoac toast notification

---

## 10. Responsive Design

### 10.1 Desktop Workstation (1280px+) — Primary

- Full Clinical Workspace layout (3 panels)
- Keyboard shortcuts day du
- Dense information display
- Multi-panel: sidebar + main + right panel

### 10.2 Tablet (768px - 1279px) — Bedside Charting

```
+----------------------------------------------+
| [Patient Banner — compact 56px]              |
+----------------------------------------------+
| [SOAP Tabs: S | O | A | P | All]            |
+----------------------------------------------+
|                                               |
| [Single Panel — SOAP Editor]                 |
| (full width, khong co sidebar)               |
|                                               |
| [Floating Action Button]                     |
| [+] -> Menu: Sinh hieu, Chan doan, Y lenh   |
+----------------------------------------------+
```

- Single panel layout — chi hien thi 1 panel tai 1 thoi diem
- Sidebar va Right Panel: truy cap qua hamburger menu hoac FAB
- Touch target: 48px minimum (ho tro gang tay y te)
- Swipe gestures: swipe trai/phai de chuyen SOAP tab
- Vital signs form: input lon hon, keyboard numeric tu dong

### 10.3 Mobile (320px - 767px) — On-the-go

- Chi ho tro xem (read-only), khong ho tro nhap lieu day du
- Man hinh chinh: Patient summary, Vital signs view, Timeline
- Push notification cho: canh bao critical, ket qua XN bat thuong
- Quick actions: Approve/reject orders, View lab results

---

## 11. Accessibility — WCAG 2.1 AA

### 11.1 Color & Contrast

| Yeu cau | Tieu chuan | Ap dung |
|---------|------------|---------|
| Text contrast | 4.5:1 (normal text), 3:1 (large text) | Tat ca text tren moi background |
| Non-text contrast | 3:1 | Icons, borders, chart elements |
| Khong chi dung mau | Mau + icon + text | Alert levels: Do + Icon tam giac + "NGUY HIEM" |
| Focus visible | 2px outline offset | Tat ca interactive elements |

### 11.2 Keyboard Navigation

| Khu vuc | Tab order | Ghi chu |
|---------|-----------|---------|
| Patient Banner | Actions buttons | Trap focus khi expanded |
| SOAP Tabs | S -> O -> A -> P -> All | Arrow keys de chuyen tab |
| Editor | Toolbar -> Content area | Ctrl+shortcuts trong editor |
| Sidebar sections | Section headers (toggle) -> Items | Enter de toggle collapse |
| Right Panel tabs | Tab headers -> Content | Arrow keys de chuyen tab |
| Dialogs (alerts) | Trap focus trong dialog | Esc de dong (tru critical) |

### 11.3 Screen Reader Support

| Component | ARIA | Ghi chu |
|-----------|------|---------|
| Patient Banner | `role="banner"`, `aria-label="Thong tin benh nhan"` | Announce ten, tuoi, di ung |
| Allergy Banner | `role="alert"`, `aria-live="assertive"` | Tu dong doc khi xuat hien |
| SOAP Tabs | `role="tablist"`, `role="tab"`, `role="tabpanel"` | Announce section name + status |
| Vital Signs Input | `aria-label="Huyet ap tam thu"`, `aria-describedby` | Announce gia tri + nguong |
| Alert Dialog | `role="alertdialog"`, `aria-modal="true"` | Force focus, announce noi dung |
| Diagnosis List | `role="list"`, `role="listitem"` | Announce ten + ma ICD + loai |
| Auto-save status | `aria-live="polite"` | Announce "Da luu" khi save xong |

### 11.4 Healthcare-Specific A11y

| Yeu cau | Giai phap |
|---------|-----------|
| Gang tay y te | Touch target >= 48px tren tablet |
| Anh sang yeu (ICU, phong mo) | Dark mode, contrast van dam bao WCAG AA |
| Mat moi (ca dem) | Reduced motion, khong animation phuc tap |
| Nguoi dung lon tuoi | Text scaling 200% van su dung duoc |
| Co the bi gian doan bat cu luc nao | Auto-save, state preservation |

---

## 12. Vietnamese Localization

### 12.1 Thuat ngu Y khoa Viet - Anh

| Tieng Viet | Tieng Anh | Su dung trong UI |
|------------|-----------|------------------|
| Luot kham | Encounter | Tab label, page title |
| Chu quan | Subjective | SOAP tab S |
| Khach quan | Objective | SOAP tab O |
| Danh gia | Assessment | SOAP tab A |
| Ke hoach | Plan | SOAP tab P |
| Sinh hieu | Vital Signs | Section header |
| Huyet ap | Blood Pressure | Form label |
| Nhip tim | Heart Rate | Form label |
| Nhiet do | Temperature | Form label |
| Chan doan | Diagnosis | Section header |
| Chan doan chinh | Primary Diagnosis | Badge |
| Chan doan phu | Secondary Diagnosis | Badge |
| Danh sach van de | Problem List | Sidebar section |
| Di ung | Allergy | Banner, sidebar |
| Tuong tac thuoc | Drug Interaction | Alert |
| Kham the luc | Physical Examination | Section header |
| Giay ra vien | Discharge Summary | Panel tab |
| Giay chuyen vien | Referral Letter | Panel tab |
| Ke hoach dieu tri | Care Plan | Panel tab |
| Tai kham | Follow-up | Panel tab |
| Benh an | Medical Record | Page title |
| Ky so | Digital Signature | Button label |

### 12.2 ICD-10 Vietnamese

- Danh muc ICD-10 theo ban Viet hoa cua BYT (QD 4400, QD 4469)
- Moi ma ICD co: `code` + `display_vi` (tieng Viet) + `display_en` (tieng Anh)
- Tim kiem ho tro ca tieng Viet co dau va khong dau
- Hien thi mac dinh: tieng Viet. Hover/tooltip: tieng Anh

### 12.3 Date & Number Format

| Loai | Format Viet Nam | Vi du |
|------|-----------------|-------|
| Ngay thang | dd/MM/yyyy | 17/03/2026 |
| Gio | HH:mm (24h) | 08:35 |
| Ngay gio | dd/MM/yyyy HH:mm | 17/03/2026 08:35 |
| So thap phan | Dau phay | 37,0 degC (nhung input nhan ca `.` va `,`) |
| Tuoi | X tuoi | 36 tuoi |

### 12.4 i18n Implementation

- Su dung `next-intl` voi 2 locale: `vi` (mac dinh), `en`
- Medical terminology: file rieng `messages/vi/clinical.json`, `messages/en/clinical.json`
- ICD-10 display: render theo locale hien tai
- Date: su dung `date-fns/locale/vi`

---

## 13. Usability Testing Plan

### 13.1 Test Scenarios

| # | Scenario | Actor | Metric | Target |
|---|----------|-------|--------|--------|
| UT-01 | Tao encounter moi tu danh sach | Bac si | Task completion time | <= 30s |
| UT-02 | Nhap SOAP note day du (voi template) | Bac si | Task completion time | <= 5 phut |
| UT-03 | Nhap sinh hieu cho 1 benh nhan | Dieu duong | Task completion time | <= 20s |
| UT-04 | Tim va gan ma ICD-10 | Bac si | Task completion time | <= 30s |
| UT-05 | Xu ly canh bao di ung critical | Bac si | Error rate | 0% miss |
| UT-06 | Xu ly canh bao tuong tac thuoc | Bac si | Override co ly do | 100% co ly do |
| UT-07 | Xem tien su benh nhan tu sidebar | Bac si | Time to find info | <= 5s |
| UT-08 | Hoan thanh va ky so encounter | Bac si | Task completion time | <= 60s |
| UT-09 | Nhap sinh hieu tren tablet | Dieu duong | Task completion time | <= 30s |
| UT-10 | Tim benh nhan trong timeline | Bac si | Task completion time | <= 10s |

### 13.2 Success Metrics

| Metric | Target | Cach do |
|--------|--------|---------|
| SUS Score (System Usability Scale) | >= 75 | Khao sat sau test |
| Task Completion Rate | >= 95% | Quan sat |
| SOAP Note Time | <= 5 phut | Timer |
| Vital Signs Entry Time | <= 20 giay | Timer |
| ICD-10 Search Time | <= 30 giay | Timer |
| Medication Error Rate | < 2% | Review log |
| Alert Override Rate | < 30% | Analytics |
| WCAG AA Compliance | 100% | Automated + manual audit |
| Clinical User Satisfaction | >= 80% | Khao sat |

### 13.3 Phuong phap Test

1. **Moderated Usability Testing**: 5-8 nguoi dung thuc (3 bac si, 3 dieu duong, 2 truong khoa)
2. **Think-aloud Protocol**: Nguoi dung noi suy nghi khi thao tac
3. **Task-based Testing**: Thuc hien 10 scenarios tren
4. **A/B Testing**: So sanh layout workspace (2 panel vs 3 panel)
5. **Heuristic Evaluation**: 3 UX experts review theo Nielsen's 10 heuristics + healthcare-specific heuristics

### 13.4 Dot Test

| Dot | Thoi gian | Noi dung |
|-----|-----------|----------|
| Dot 1 (Sprint 4) | Sau khi hoan thanh S01-S08 | Encounter list + SOAP editor co ban |
| Dot 2 (Sprint 5) | Sau khi hoan thanh S09-S16 | Vital signs, Diagnosis, Alerts |
| Dot 3 (Sprint 6) | Sau khi hoan thanh S17-S29 | Full workflow, Care plan, Sign |

---

## Phu luc A: Design Tokens Summary

Tat ca design tokens cua Module 03 duoc to chuc trong file CSS variables, ke thua tu Module 01 va bo sung:

```
Module 01 (Base):
  --color-primary-*
  --color-neutral-*
  --alert-*
  --status-*
  --tag-*
  --font-*
  --text-*
  --space-*
  --radius-*
  --shadow-*
  --z-*
  --transition-*

Module 03 (Clinical-Specific):
  --soap-* (S/O/A/P section colors)
  --vital-* (vital signs range + chart colors)
  --enc-* (encounter status + type)
  --note-* (SOAP note status)
  --dx-* (diagnosis category)
  --problem-* (problem list status)
  --careplan-* (care plan status)
  --workspace-* (layout dimensions)
  --editor-* (editor dimensions)
  --timeline-* (timeline dimensions)
```

## Phu luc B: Component Checklist

| Component | States | Responsive | A11y | i18n | Priority |
|-----------|--------|------------|------|------|----------|
| SOAPEditor | 7 states | Desktop + Tablet | Full | Vi/En | P0 |
| VitalSignsPanel | 5 states | Desktop + Tablet | Full | Vi/En | P0 |
| DiagnosisSelector | 4 states | Desktop | Full | Vi/En + ICD | P0 |
| ClinicalAlertBanner | 3 levels | Desktop + Tablet | Full (aria-alert) | Vi/En | P0 |
| PatientBannerCompact | 2 modes | Desktop + Tablet | Full (role=banner) | Vi/En | P0 |
| EncounterTimeline | 3 states | Desktop + Tablet + Mobile | Full | Vi/En | P1 |
| ClinicalTemplateSelector | 3 states | Desktop | Partial | Vi/En | P1 |
| PhysicalExamForm | 3 states | Desktop + Tablet | Full | Vi/En | P1 |
| ReviewOfSystemsForm | 3 states | Desktop + Tablet | Full | Vi/En | P1 |
| DischargeSummaryForm | 3 states | Desktop | Full | Vi/En | P1 |
| ReferralLetterForm | 3 states | Desktop | Full | Vi/En | P1 |
| CarePlanPanel | 4 states | Desktop | Full | Vi/En | P1 |
| FollowUpForm | 2 states | Desktop | Full | Vi/En | P2 |
| PatientInstructions | 2 states | Desktop | Full | Vi/En | P2 |
| AttachmentManager | 3 states | Desktop | Partial | Vi/En | P2 |
| AuditTrailViewer | 2 states | Desktop | Partial | Vi/En | P2 |
| DigitalSignatureDialog | 3 states | Desktop | Full | Vi/En | P1 |
| CDSSuggestionPanel | 3 states | Desktop | Full | Vi/En | P1 |

---

*Tai lieu nay la co so de Frontend team implement giao dien Module 03 — EMR Core. Moi quyet dinh thiet ke deu huong den 2 muc tieu: (1) An toan benh nhan va (2) Hieu suat lam sang. De xuat thay doi can duoc review boi UX-EMR va Clinical Advisory Board.*
