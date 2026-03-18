# Module 06: Chan doan Hinh anh (Imaging / Radiology) — UX Design Specification

## Lich su thay doi

| Phien ban | Ngay | Tac gia | Mo ta |
|-----------|------|---------|-------|
| 1.0 | 2026-03-18 | UX-EMR Agent | Tao tai lieu ban dau |

---

## 1. Design System — Imaging-Specific Tokens

### 1.1 Modality Color Coding

Moi loai hinh anh (modality) co mau rieng biet giup nhan vien nhanh chong phan biet tren worklist, dashboard va patient timeline. Mau duoc chon dam bao contrast WCAG AA va khong trung lap voi alert colors.

```css
/* Modality Colors — dung cho badge, icon, border-left tren worklist row */
--modality-xray: #2563EB;         /* X-quang (CR/DX) — xanh duong */
--modality-xray-bg: #EFF6FF;
--modality-ct: #7C3AED;           /* CT Scanner — tim */
--modality-ct-bg: #F5F3FF;
--modality-mri: #0891B2;          /* MRI — cyan dam */
--modality-mri-bg: #ECFEFF;
--modality-us: #16A34A;           /* Sieu am (US) — xanh la */
--modality-us-bg: #F0FDF4;
--modality-mg: #DB2777;           /* Mammography — hong dam */
--modality-mg-bg: #FDF2F8;
--modality-rf: #EA580C;           /* Fluoroscopy (RF) — cam */
--modality-rf-bg: #FFF7ED;
--modality-xa: #DC2626;           /* Angiography (XA/DSA) — do */
--modality-xa-bg: #FEF2F2;
--modality-nm: #CA8A04;           /* Nuclear Medicine — vang dam */
--modality-nm-bg: #FEFCE8;
--modality-pt: #9333EA;           /* PET — tim dam */
--modality-pt-bg: #FAF5FF;
```

### 1.2 Exam Status Colors

Trang thai chi dinh CDHA su dung he thong mau tien toi (progressive) tu nhat den dam, phan anh tien trinh workflow.

```css
/* Order Status */
--status-draft: #94A3B8;          /* Nhap — xam */
--status-draft-bg: #F8FAFC;
--status-active: #2563EB;         /* Da gui — xanh duong */
--status-active-bg: #EFF6FF;
--status-accepted: #7C3AED;       /* Da nhan — tim */
--status-accepted-bg: #F5F3FF;
--status-in-progress: #CA8A04;    /* Dang chup — vang */
--status-in-progress-bg: #FEFCE8;
--status-completed: #0891B2;      /* Da chup, cho doc — cyan */
--status-completed-bg: #ECFEFF;
--status-reported: #16A34A;       /* Da tra ket qua — xanh la */
--status-reported-bg: #F0FDF4;
--status-cancelled: #DC2626;      /* Da huy — do */
--status-cancelled-bg: #FEF2F2;

/* Report Status */
--report-draft: #94A3B8;          /* Nhap */
--report-preliminary: #CA8A04;    /* So bo — vang */
--report-preliminary-bg: #FEFCE8;
--report-final: #16A34A;          /* Chinh thuc — xanh la */
--report-final-bg: #F0FDF4;
--report-amended: #2563EB;        /* Da sua — xanh duong */
--report-amended-bg: #EFF6FF;
```

### 1.3 Priority Colors

Phan tang uu tien cho chi dinh CDHA. Cap cuu (STAT) su dung mau do dam va animation nhap nhay de thu hut su chu y tren worklist.

```css
/* Priority */
--priority-routine: #16A34A;      /* Thuong — xanh la */
--priority-routine-bg: #F0FDF4;
--priority-urgent: #EA580C;       /* Khan — cam */
--priority-urgent-bg: #FFF7ED;
--priority-stat: #DC2626;         /* Cap cuu — do */
--priority-stat-bg: #FEF2F2;
--priority-stat-pulse: 0 0 0 3px rgba(220, 38, 38, 0.3); /* box-shadow pulse animation */
```

### 1.4 DICOM Viewer Control Tokens

```css
/* Viewer Toolbar — nen toi de giam anh huong den viec doc hinh */
--viewer-toolbar-bg: #1E293B;
--viewer-toolbar-text: #F1F5F9;
--viewer-toolbar-hover: #334155;
--viewer-toolbar-active: #3B82F6;
--viewer-toolbar-divider: #475569;

/* Viewer Viewport */
--viewer-viewport-bg: #000000;    /* Nen den cho hinh anh y te */
--viewer-overlay-text: #F1F5F9;   /* Text overlay tren hinh anh */
--viewer-overlay-shadow: 0 1px 2px rgba(0,0,0,0.8); /* Shadow cho text doc duoc tren moi nen */

/* Annotation Colors */
--annotation-measurement: #00FF00;  /* Do luong — xanh la neon (truyen thong DICOM) */
--annotation-arrow: #FFFF00;        /* Mui ten — vang neon */
--annotation-circle: #FF6600;       /* Khoanh vung — cam neon */
--annotation-text: #00FFFF;         /* Ghi chu — cyan neon */
--annotation-freehand: #FF00FF;     /* Ve tu do — hong neon */

/* Measurement Display */
--measurement-font: 'JetBrains Mono', monospace;
--measurement-size: 14px;
--measurement-bg: rgba(0, 0, 0, 0.7);
```

### 1.5 Critical Finding Alert Tokens

```css
/* Critical Finding — muc cao nhat, khong bi nham voi alert thong thuong */
--critical-finding-bg: #7F1D1D;         /* Do rat dam */
--critical-finding-text: #FFFFFF;
--critical-finding-border: #DC2626;
--critical-finding-icon: #FCA5A5;
--critical-finding-pulse: 0 0 0 4px rgba(220, 38, 38, 0.4);
--critical-finding-animation: pulse 2s ease-in-out infinite; /* Nhap nhay lien tuc cho den khi acknowledge */
```

---

## 2. User Personas

### 2.1 Bac si Lam sang (Nguoi chi dinh CDHA)

**Ho so:**
- Tuoi: 30-55
- Vai tro: Bac si noi khoa, ngoai khoa, cap cuu, chuyen khoa
- Tech proficiency: Trung binh
- Thiet bi: Desktop (phong kham), tablet (buong benh)

**Boi canh su dung:**
- Kham 20-40 benh nhan/ngay (OPD) hoac truc 24h (cap cuu)
- Chi dinh CDHA la 1 trong nhieu tac vu trong 1 luot kham (10-15 phut)
- Can xem ket qua nhanh de ra quyet dinh dieu tri
- Thuong chi dinh CDHA tu man hinh encounter (CPOE)

**Diem dau (Pain Points):**
- Phai tim kiem dich vu CDHA trong danh muc dai — mat thoi gian
- Khong nho ma dich vu hoac ten ky thuat chinh xac
- Khong biet trang thai chi dinh da gui (da chup chua? bao gio co ket qua?)
- Phai chuyen sang module CDHA de xem ket qua — mat context luot kham

**Nhu cau thiet ke:**
- Tim kiem dich vu CDHA thong minh (fuzzy search, goi y theo chan doan)
- Hien thi lich su CDHA cua benh nhan ngay tren man hinh chi dinh (tranh chup trung)
- Thong bao realtime khi co ket qua
- Xem ket qua va hinh anh ngay trong benh an (khong can chuyen module)
- Chi dinh CDHA trong 3 click (chon dich vu -> nhap ly do -> gui)

### 2.2 Ky thuat vien Chan doan Hinh anh

**Ho so:**
- Tuoi: 25-45
- Vai tro: Ky thuat vien X-quang, CT, MRI, sieu am
- Tech proficiency: Trung binh — Cao (quen voi he thong DICOM/PACS)
- Thiet bi: Desktop workstation tai phong chup, doi khi tablet

**Boi canh su dung:**
- Xu ly 20-50 chi dinh/ngay tuy loai modality
- Lam viec theo ca (sang/chieu/dem)
- Moi truong: phong chup (anh sang yeu, nhieu may chup)
- Phai xac nhan danh tinh benh nhan truoc moi ca chup (patient safety)
- Ghi nhan thong so ky thuat, lieu phong xa sau chup

**Diem dau:**
- Worklist khong cap nhat kip thoi — phai lam moi thu cong
- Nhap thong so ky thuat chup mat thoi gian
- Khong biet trang thai PACS (hinh anh da gui thanh cong chua?)
- Chi dinh cap cuu bi lan trong danh sach dai

**Nhu cau thiet ke:**
- Worklist realtime, tu dong sap xep theo uu tien (STAT len dau)
- 1-click de "Nhan chi dinh" va "Hoan thanh chup"
- Form ghi nhan thong so ky thuat nhanh (pre-filled theo loai may)
- Trang thai PACS hien thi ro rang (hinh da nhan / dang truyen / loi)
- Canh bao visual noi bat cho chi dinh cap cuu (mau do, animation)
- Xac nhan danh tinh benh nhan bai ban (hien thi anh, ten, ngay sinh)

### 2.3 Bac si Chan doan Hinh anh (Radiologist)

**Ho so:**
- Tuoi: 30-60
- Vai tro: Bac si chuyen khoa CDHA, doc va tra ket qua
- Tech proficiency: Cao (su dung DICOM viewer hang ngay)
- Thiet bi: Desktop voi man hinh lon (24-30 inch, tot nhat 2 man hinh), ban phim/chuot chuyen dung

**Boi canh su dung:**
- Doc 30-80 bao cao/ngay tuy loai (X-ray nhanh hon CT/MRI)
- Thoi gian doc: 2-5 phut/X-ray, 10-20 phut/CT-MRI
- Can tap trung cao do — bat ky distraction nao deu anh huong chat luong
- Thuong dung keyboard shortcuts va macro de tang toc do viet bao cao
- Lam viec trong phong toi (giam phan xa man hinh)

**Diem dau:**
- Viewer web cham hon viewer native (PACS workstation)
- Phai doi hinh anh tai (CT/MRI 500+ slices)
- Chuyen doi giua viewer va form bao cao mat flow
- Template bao cao khong du da dang, phai go nhieu
- Bi ngat boi alert khong quan trong (alert fatigue)

**Nhu cau thiet ke:**
- DICOM viewer hieu nang cao (progressive loading, smooth scroll >30fps)
- Split-screen: viewer ben trai, bao cao ben phai — resize duoc
- Keyboard shortcuts cho moi cong cu (W/L, zoom, scroll, measure)
- Macro/auto-text cho cum tu thuong dung (`.bt` -> template X-quang nguc binh thuong)
- Report template phong phu theo loai chup + vi tri co the
- Chi hien thi alert critical tren man hinh doc (giam alert fatigue)
- Dark mode mac dinh cho phong doc

---

## 3. Layout Architecture

### 3.1 Tong quan cau truc Module CDHA

Module CDHA co 4 khong gian lam viec chinh, moi khong gian toi uu cho 1 persona:

```
+-------------------------------------------------------------------+
| EMR Main Navigation (Top Bar / Side Bar)                          |
+-------------------------------------------------------------------+
|                                                                   |
|  [1] Imaging Order Entry          — Bac si lam sang               |
|      (Embedded trong Encounter)   — 3-click ordering              |
|                                                                   |
|  [2] Radiology Worklist           — Ky thuat vien                 |
|      (Man hinh doc lap)           — Real-time, priority-sorted    |
|                                                                   |
|  [3] Reporting Workspace          — Bac si CDHA                   |
|      (Split: Viewer + Report)     — DICOM viewer + Report editor  |
|                                                                   |
|  [4] Imaging Dashboard            — Truong khoa CDHA              |
|      (Analytics + Approval queue) — KPI, TAT, workload            |
|                                                                   |
+-------------------------------------------------------------------+
```

### 3.2 Radiology Worklist Layout (1280px+)

```
+-------------------------------------------------------------------+
| Patient Banner (neu da chon benh nhan) — sticky top               |
+-------------------------------------------------------------------+
| Filter Bar: [Ngay] [Phong] [Modality] [Priority] [Status] [Search]|
+-------------------------------------------------------------------+
| Summary: Tong: 45 | Cho: 12 | Dang chup: 3 | Da xong: 28 | Huy:2|
+-------------------------------------------------------------------+
|                                                                   |
| +---------------------------------------------------------------+ |
| | # | Thoi gian | Benh nhan      | Dich vu    |Pri|Status|Action| |
| |---|-----------|----------------|------------|---|------|------| |
| | * | 08:15     | NGUYEN VAN A   | CT So nao  |!!!| Cho  | Nhan | |  <-- STAT: row do
| |   |           | BN-001 | 45T/N | Co contrast|   |      |      | |
| |---|-----------|----------------|------------|---|------|------| |
| |   | 08:30     | TRAN THI B     | XQ Nguc    | ! | Cho  | Nhan | |  <-- Urgent: row cam
| |---|-----------|----------------|------------|---|------|------| |
| |   | 08:45     | LE VAN C       | SA Bung    |   | Chup | ...  | |  <-- Routine: row trang
| +---------------------------------------------------------------+ |
|                                                                   |
+-------------------------------------------------------------------+
```

### 3.3 Reporting Workspace Layout (1280px+)

```
+-------------------------------------------------------------------+
| Toolbar: [Back] [Prev Case] [Next Case] | Patient: NGUYEN VAN A  |
+-------------------------------------------------------------------+
|                              |                                    |
|   DICOM Viewer (60%)         |   Report Editor (40%)              |
|                              |                                    |
| +-------------------------+  | +------------------------------+  |
| | Viewer Toolbar           |  | | Template: [CT So nao v]      |  |
| | [W/L][Zoom][Pan][Measure]|  | |------------------------------|  |
| |--------------------------|  | | Thong tin chi dinh (readonly)|  |
| |                          |  | |------------------------------|  |
| |                          |  | | MO TA (Findings):            |  |
| |    [DICOM Image]         |  | | [Rich text + macro support]  |  |
| |                          |  | |                              |  |
| |                          |  | |------------------------------|  |
| |                          |  | | KET LUAN (Conclusion):       |  |
| |                          |  | | [Text area]                  |  |
| |                          |  | |------------------------------|  |
| |                          |  | | ICD-10: [Search + select]    |  |
| |                          |  | |------------------------------|  |
| |                          |  | | De xuat: [Text area]         |  |
| |                          |  | |------------------------------|  |
| |   Series Thumbnails      |  | | [x] Ket qua nguy hiem       |  |
| |   [S1][S2][S3][S4]      |  | |------------------------------|  |
| +-------------------------+  | | [Luu nhap][So bo][Ky & Tra]  |  |
|                              | +------------------------------+  |
+-------------------------------------------------------------------+
|<-- Resizable divider (drag de thay doi ti le) -->                 |
+-------------------------------------------------------------------+
```

### 3.4 DICOM Viewer Full-Screen Layout

```
+-------------------------------------------------------------------+
| Viewer Toolbar (top)                                              |
| [W/L Presets v][Zoom][Pan][Rotate][Flip][Invert]  |  [Measure v] |
| [Annotate v]  |  [Layout: 1x1|1x2|2x2]  [Sync][Cine][MPR][Full] |
+-------------------------------------------------------------------+
| Study    |                                              | DICOM   |
| Panel    |           Viewport (center)                  | Info    |
| (left    |                                              | Panel   |
| sidebar) |  +--------------------------------------+   | (right  |
|          |  | Patient: NGUYEN VAN A                 |   | sidebar)|
| [Study1] |  | Study: 2026-03-18                     |   |         |
|  [Ser.1] |  |                                       |   | Tags:   |
|  [Ser.2] |  |                                       |   | Modality|
|  [Ser.3] |  |         [DICOM IMAGE]                 |   | Body    |
|          |  |                                       |   | Part    |
| [Study2] |  |                                       |   | Slice   |
|  [Ser.1] |  |                                       |   | W/L     |
|          |  |                                       |   |         |
|          |  | Im: 125/250  W:400 L:40              |   | Measure |
|          |  +--------------------------------------+   | ments:  |
|          |  [||||||||||||||||||||| scroll bar |||||]   | [list]  |
+-------------------------------------------------------------------+
```

---

## 4. Screen Inventory

### 4.1 Phase 4A — Core Imaging (Must Have)

| # | Man hinh | Feature | Persona chinh | Do phuc tap |
|---|----------|---------|---------------|-------------|
| S01 | Imaging Order Entry (trong Encounter) | F6-01 | Bac si lam sang | Trung binh |
| S02 | Radiology Worklist — Ky thuat vien | F6-03 | Ky thuat vien | Cao |
| S03 | Patient Verification Dialog | F6-03 | Ky thuat vien | Thap |
| S04 | Exam Execution Form (ghi thong so chup) | F6-03 | Ky thuat vien | Trung binh |
| S05 | Reporting Workspace (Viewer + Report) | F6-04, F6-05 | Bac si CDHA | Rat cao |
| S06 | DICOM Viewer Full-Screen | F6-05 | Bac si CDHA, Bac si LS | Rat cao |
| S07 | Report Template Manager | F6-04 | Bac si CDHA, Admin | Trung binh |
| S08 | Imaging Results in Encounter | F6-10 | Bac si lam sang | Trung binh |
| S09 | Patient Imaging History | F6-10 | Bac si | Trung binh |
| S10 | Critical Finding Alert Dialog | F6-12 | Bac si CDHA | Trung binh |
| S11 | Critical Finding Notification | F6-12 | Bac si lam sang | Trung binh |
| S12 | Order Status Tracking Panel | F6-13 | Bac si lam sang | Thap |
| S13 | Modality Management (Admin) | F6-02 | Admin | Trung binh |
| S14 | PACS Configuration (Admin) | F6-07 | Admin | Trung binh |
| S15 | DICOM Integration Status | F6-06 | Admin | Trung binh |
| S16 | Report Export / Print (PDF) | F6-20 | Bac si CDHA, Le tan | Thap |
| S17 | Imaging Billing Summary | F6-14 | Thu ngan | Thap |
| S18 | Audit Log Viewer | F6-19 | Admin, Compliance | Trung binh |

### 4.2 Phase 4B — Enhanced Imaging (Should/Could Have)

| # | Man hinh | Feature | Persona chinh | Do phuc tap |
|---|----------|---------|---------------|-------------|
| S19 | Annotation Toolbox | F6-08 | Bac si CDHA | Cao |
| S20 | Image Comparison View | F6-09 | Bac si | Cao |
| S21 | Report Approval Queue | F6-11 | Truong khoa | Trung binh |
| S22 | Analytics Dashboard | F6-15 | Truong khoa | Cao |
| S23 | Image Archive Management | F6-16 | Admin | Trung binh |
| S24 | Image Sharing Dialog | F6-17 | Bac si | Trung binh |
| S25 | Quality Control Checklist | F6-18 | KTV, Truong khoa | Trung binh |

---

## 5. Wireframe Descriptions

### 5.1 S01 — Imaging Order Entry (Chi dinh CDHA)

**Vi tri**: Encounter screen > Tab "Chi dinh" > Button "+ Chi dinh CDHA"

**Mo sheet/dialog (slide-in panel tu ben phai, width 720px hoac full-width tren tablet):**

**Khu vuc 1 — Patient Safety Bar (top, fixed):**
- Nen do neu co di ung thuoc can quang: "[Icon canh bao] CANH BAO DI UNG: Iohexol (phan ung nang 2024-06-15)"
- Nen vang neu benh nhan nu 15-55 tuoi: "[Icon] LUU Y: Benh nhan nu [tuoi] tuoi — can xac nhan tinh trang thai ky truoc khi chup X-ray/CT"
- Neu khong co canh bao: an khu vuc nay

**Khu vuc 2 — Tim kiem dich vu (main):**
- Search input lon (height 48px), placeholder: "Tim dich vu CDHA: ten, ma, loai chup..."
- Fuzzy search ho tro: "ct so" -> "CT So nao khong can quang", "CT So nao co can quang"
- Filter chips ngang: [Tat ca] [X-quang] [CT] [MRI] [Sieu am] [Khac]
- Ket qua hien thi dang danh sach, moi item co: Icon modality (mau) + Ten dich vu + Ma BHXH + Gia
- Click chon -> them vao danh sach ben duoi

**Khu vuc 3 — Danh sach dich vu da chon:**
- Table: STT | Dich vu | Vi tri co the (dropdown SNOMED) | Ben (T/P/2 ben) | Contrast (toggle) | [Xoa]
- Khi bat "Contrast" va benh nhan co di ung: hien thi inline alert do
- Moi row co the expand de them ghi chu rieng

**Khu vuc 4 — Thong tin chi dinh:**
- Ly do chi dinh (TextArea, bat buoc, placeholder: "Chan doan lam sang / ly do chi dinh CDHA")
- Muc uu tien: Radio group — [Thuong] [Khan] [Cap cuu (STAT)]
  - Khi chon "Cap cuu": hien thi canh bao "Chi dinh Cap cuu se duoc uu tien xu ly"
- Phong CDHA dich (Select, chi hien khi co >1 phong)

**Khu vuc 5 — Xac nhan an toan (conditional):**
- Neu co dich vu contrast + benh nhan di ung: Checkbox bat buoc "Toi da doc canh bao di ung va xac nhan chi dinh nay"
- Neu benh nhan nu 15-55 + X-ray/CT: Radio bat buoc:
  - "Benh nhan xac nhan KHONG mang thai"
  - "Da thong bao rui ro cho benh nhan"
  - "Benh nhan dang mang thai — chi dinh khan/cap cuu duoc chap nhan"

**Khu vuc 6 — Lich su CDHA (collapsible panel, ben phai tren desktop):**
- Tieu de: "Lich su CDHA gan day"
- List 5 lan chup gan nhat: Ngay | Loai chup | Ket qua tom tat | Trang thai
- Link "Xem tat ca lich su CDHA"
- Highlight mau vang neu co chup tuong tu trong 7 ngay qua (canh bao trung lap)

**Footer:**
- [Huy] [Luu nhap] [Gui chi dinh] (primary button)
- "Gui chi dinh" disabled cho den khi: co it nhat 1 dich vu + ly do chi dinh + cac xac nhan an toan (neu co)

**Keyboard shortcuts:**
- `Ctrl+Enter`: Gui chi dinh
- `Escape`: Dong panel
- `/` : Focus search bar

---

### 5.2 S02 — Radiology Worklist (Ky thuat vien)

**Vi tri**: Menu chinh > CDHA > Worklist

**Layout (full page, desktop 1280px+):**

**Header:**
- Tieu de: "Worklist Chan doan Hinh anh"
- Goc phai: [Auto-refresh: Bat v] [Refresh icon] [Cau hinh cot]

**Filter Bar (sticky, duoi header):**
- Row 1: [Ngay: Today v] [Phong CDHA: Tat ca v] [Loai chup: Tat ca v] [Uu tien: Tat ca v] [Trang thai: Tat ca v]
- Row 2: [Tim kiem: Ten BN, Ma chi dinh, Ma BN...] [Bac si chi dinh: Tat ca v] [Ap dung] [Xoa bo loc]
- Filter chips hien thi cac bo loc dang active, click x de xoa

**Summary Bar:**
- 5 cards ngang:
  - Tong hom nay: 45 (icon: clipboard)
  - Dang cho: 12 (icon: clock, mau xanh duong)
  - Dang chup: 3 (icon: camera, mau vang)
  - Da hoan thanh: 28 (icon: check, mau xanh la)
  - Da huy: 2 (icon: x, mau do)

**Table Worklist:**

| Cot | Noi dung | Width | Sap xep |
|-----|----------|-------|---------|
| Uu tien | Icon: [!!!] do / [!] cam / [-] xanh | 48px | Mac dinh giam dan |
| Thoi gian | HH:mm, ngay (neu khac hom nay) | 80px | Co |
| Benh nhan | Ten (bold) + Ma BN (mono, xam) + Tuoi/Gioi | 200px | Co |
| Dich vu | Ten dich vu + ModalityBadge (vd: [CT] tim) | 220px | Co |
| Contrast | Icon neu co contrast (highlight cam) | 48px | — |
| Bac si chi dinh | Ten bac si | 150px | Co |
| Trang thai | StatusChip (mau tuong ung) | 120px | Co |
| TAT | Thoi gian tu chi dinh den hien tai (vd: "1h 23m") | 80px | Co |
| Hanh dong | Buttons tuy trang thai | 160px | — |

**Row color coding:**
- STAT (cap cuu): `bg: --priority-stat-bg` (#FEF2F2), border-left 4px do, icon nhap nhay
- Urgent (khan): `bg: --priority-urgent-bg` (#FFF7ED), border-left 4px cam
- Routine (thuong): `bg: transparent`

**Hanh dong theo trang thai:**
- ACTIVE (dang cho): [Nhan chi dinh] (primary button)
- ACCEPTED (da nhan): [Bat dau chup] (primary)
- IN_PROGRESS (dang chup): [Hoan thanh] (primary) [Chup lai] (secondary)
- COMPLETED (da chup): Hien thi "Cho doc ket qua" (text xam)

**Real-time behavior:**
- WebSocket nhan su kien `imaging.order.created` -> them row moi voi animation slide-in tu tren
- Chi dinh STAT moi: hien thi toast notification "[!!!] Chi dinh Cap cuu moi: CT So nao — NGUYEN VAN A"
- Am thanh alert cho chi dinh STAT (configurable, co the tat)

**Click row:** Mo chi tiet chi dinh (slide-in panel tu ben phai)

---

### 5.3 S03 — Patient Verification Dialog

**Vi tri**: Hien thi khi ky thuat vien nhan "Nhan chi dinh" hoac "Bat dau chup"

**Dialog (modal, 480px width):**

**Header:** "XAC NHAN DANH TINH BENH NHAN" (text do, font bold)

**Noi dung:**
- Anh benh nhan (neu co, tu ho so) — 120x120px
- Thong tin can xac nhan (font lon, ro rang):
  - Ho ten: **NGUYEN VAN A** (text-2xl, bold)
  - Ngay sinh: **15/06/1981** (text-xl)
  - Ma benh nhan: **BN-2026-001234** (mono font, text-xl)
  - Gioi tinh: **Nam** (text-xl)
- Duong ke ngang
- Dich vu: CT So nao co can quang
- Canh bao (neu co):
  - Di ung: [Icon do] "Di ung Iohexol — phan ung nang"
  - Thai ky: [Icon vang] "Da xac nhan khong mang thai"

**Footer:**
- [Huy] [Xac nhan dung benh nhan] (primary, green)
- Checkbox: "Toi da xac nhan danh tinh benh nhan qua ten, ngay sinh va ma benh nhan" (bat buoc tick truoc khi button enabled)

**Ly do thiet ke**: Xac nhan danh tinh la buoc patient safety bat buoc theo quy trinh CDHA quoc te (Joint Commission NPSG.01.01.01). Dialog modal buoc ky thuat vien dung lai va xac nhan truoc moi ca chup.

---

### 5.4 S04 — Exam Execution Form (Ghi nhan thong so chup)

**Vi tri**: Hien thi sau khi ky thuat vien nhan "Hoan thanh chup"

**Dialog hoac slide-in panel (560px):**

**Header:** "Ghi nhan thong tin chup — [Ten dich vu]"

**Section 1 — May chup:**
- Dropdown: Chon may (pre-filled neu chi dinh chi dinh phong co 1 may)
- Hien thi: AE Title, Phong

**Section 2 — Thong so ky thuat (dynamic theo modality):**

*Voi X-ray (CR/DX):*
- kV (number input, range 40-150)
- mAs (number input, range 1-500)
- Khoang cach (cm) (number input)

*Voi CT:*
- kV, mAs
- Slice thickness (mm) (select: 0.5, 1, 2, 3, 5)
- DLP (mGy.cm) — bat buoc, highlight do neu de trong
- CTDIvol (mGy) — bat buoc

*Voi MRI:*
- Tu truong (T) (select: 1.5T, 3T)
- Sequences (multi-select: T1, T2, FLAIR, DWI, ADC, Post-contrast...)

**Section 3 — Thuoc can quang (chi hien khi contrast = true):**
- Loai thuoc (autocomplete)
- The tich (ml) (number input)
- So lo (text input) — bat buoc de traceability
- Phan ung phu (checkbox): Khong co / Nhe (buon non, noi man) / Nang (kho tho, soc) → neu chon "Nang": bat buoc ghi chi tiet

**Section 4 — Chat luong hinh anh:**
- Radio: [Dat] [Khong dat — Chup lai]
- Neu "Chup lai": TextArea ly do (bat buoc)

**Section 5 — Trang thai PACS:**
- Indicator: [Spinner] "Dang truyen hinh anh den PACS..." hoac [Check xanh] "Hinh anh da nhan: 250 images" hoac [Canh bao do] "Loi truyen hinh anh — kiem tra ket noi"
- Auto-check sau 15 giay

**Footer:**
- [Huy] [Luu va hoan thanh] (primary)
- "Luu va hoan thanh" -> chuyen trang thai sang COMPLETED, gui event imaging.order.status_changed

---

### 5.5 S05 — Reporting Workspace (Viewer + Report Editor)

**Vi tri**: Menu chinh > CDHA > Worklist doc > Click case; hoac tu shortcut tren worklist

**Layout**: Split-screen (xem Section 3.3). Ky thuat vien su dung resizable divider. Mac dinh: Viewer 60% | Report 40%.

**Toolbar (top bar across full width):**
- Trai: [<- Quay lai] [<< Case truoc] [>> Case sau] (di chuyen nhanh trong worklist)
- Giua: Ten benh nhan (bold) | Ma BN (mono) | Tuoi/Gioi | Dich vu chup
- Phai: [An hien viewer] [An hien report] [Full screen viewer] [Phim tat]

**Panel trai — DICOM Viewer:**
- Tich hop OHIF Viewer (hoac Cornerstone.js)
- Toolbar viewer (xem Section 5.6 — DICOM Viewer)
- Study/Series panel (collapsible sidebar trong viewer)
- Preloading indicator: progress bar khi dang tai slices

**Panel phai — Report Editor:**

*Header (readonly):*
- Benh nhan: Ten, Ma BN, Tuoi, Gioi
- Bac si chi dinh: Ten | Ngay chi dinh: dd/mm/yyyy HH:mm
- Ly do: [Clinical indication text]
- Dich vu: [Ten dich vu + Modality badge]

*Template selector:*
- Dropdown: "Chon mau bao cao" — gom nhom theo modality va body site
- Vi du: "CT So nao khong can quang", "X-quang Nguc thang", "MRI Cot song that lung"
- Khi chon template: pre-fill cac fields Mo ta va Ket luan voi template text
- Button [Quan ly mau] (cho phep tao/sua template ca nhan)

*Findings (Mo ta):*
- Rich text editor (TipTap hoac Lexical)
- Toolbar: Bold, Italic, Underline, Bullet list, Numbered list, Insert table
- **Macro support**: Go `.` + shortcut -> hien autocomplete dropdown
  - `.bt` -> "Bong tim khong to. Phe truong hai ben sang. Khong thay ton thuong nhu mo hoat dong. Goc suon hoanh hai ben nhon. Khong tran dich mang phoi."
  - `.ctbn` -> "Nhu mo nao binh thuong, khong thay ton thuong dang occupying. He thong nao that binh thuong..."
  - Nguoi dung tu dinh nghia macro tai Settings
- **Voice-to-text** (Phase 4B): Icon microphone, nhan de dictate

*Conclusion (Ket luan):*
- TextArea (cao 80px, auto-expand)
- Placeholder: "Ket luan chan doan hinh anh..."

*ICD-10:*
- Search input voi autocomplete: tim theo ma hoac ten benh (tieng Viet + tieng Anh)
- Multi-select chips: [J18.9 Viem phoi x] [R91 Bat thuong phat hien tren CDHA nguc x]

*Recommendation (De xuat):*
- TextArea: "De xuat xet nghiem bo sung, chup them, tai kham..."

*Critical Finding toggle:*
- Switch: "Ket qua nguy hiem (Critical Finding)"
- Khi bat ON: hien thi them dropdown "Loai ket qua nguy hiem" (danh muc: Xuat huyet nao, Tran khi mang phoi, Phinh DMC, Gay xuong co di lech, Tac mach phoi, Khoi u nghi ung thu...)
- Warning text: "Bat canh bao nay se thong bao NGAY LAP TUC cho bac si dieu tri"

*Footer (sticky bottom):*
- Trai: Trang thai hien tai: [Draft] (badge xam)
- Phai: [Luu nhap] (secondary) [Ket qua so bo] (outline) [Ky so va tra ket qua] (primary, green)
- "Ky so va tra ket qua": mo dialog xac nhan chu ky so (PIN hoac USB token)
- Sau khi ky: trang thai -> FINAL, gui Kafka event, thong bao bac si lam sang

**Keyboard shortcuts (Reporting Workspace):**
- `Ctrl+S`: Luu nhap
- `Ctrl+Shift+S`: Ket qua so bo
- `Ctrl+Enter`: Ky so va tra ket qua
- `Ctrl+T`: Focus template selector
- `Ctrl+M`: Insert macro (hien danh sach)
- `F11`: Full screen viewer
- `Tab`: Chuyen giua cac field bao cao

---

### 5.6 S06 — DICOM Viewer Full-Screen

**Vi tri**: Mo tu Reporting Workspace (F11), tu Encounter (click hinh anh), hoac tu Patient Imaging History

**Layout**: Xem Section 3.4. Full-screen, dark mode mac dinh.

**Toolbar (top, nen toi #1E293B):**

*Nhom 1 — Window/Level:*
- Dropdown presets: [Auto] [Phoi (W:1500 L:-600)] [Xuong (W:2000 L:300)] [Nao (W:80 L:40)] [Bung (W:400 L:40)] [Tuy chinh...]
- Manual: Click + drag tren hinh de dieu chinh W/L
- Keyboard: Dung `1-5` de chon preset nhanh

*Nhom 2 — Navigation:*
- [Zoom] [Pan] [Scroll] (active tool highlighted xanh)
- Mouse defaults: Left-drag = W/L, Right-drag = Zoom, Middle-drag = Pan, Scroll = next/prev slice
- [Rotate CW] [Rotate CCW] [Flip H] [Flip V] [Invert]

*Nhom 3 — Measurements:*
- [Khoang cach] [Goc] [Ellipse] [Freehand ROI] [HU value]
- Ket qua do hien thi truc tiep tren hinh voi font mono, nen ban trong den

*Nhom 4 — Annotations (Phase 4B):*
- [Mui ten] [Vong tron] [Text] [Ve tu do] [Bidirectional]

*Nhom 5 — Layout & Display:*
- Layout grid: [1x1] [1x2] [2x2] [1x3]
- [Sync] toggle: dong bo W/L, zoom, scroll giua cac viewport
- [Cine] play/pause + speed slider
- [MPR] toggle: hien thi Axial/Sagittal/Coronal (CT/MRI)
- [Reset] tra ve trang thai ban dau
- [Full screen] / [Thoat full screen]

**Study Panel (left sidebar, 240px, collapsible):**
- Tieu de: "Studies cua benh nhan"
- Moi study: Ngay chup + Modality badge + Mo ta
- Expand study: danh sach series voi thumbnail nho (80x80px)
- Click series: hien thi trong viewport active
- Drag series vao viewport (khi dung layout nhieu viewport)

**Viewport:**
- Hinh anh DICOM full viewport
- Corner overlays (4 goc, text trang tren nen trong):
  - Top-left: Ten benh nhan, Ma BN
  - Top-right: Ngay chup, Institution name
  - Bottom-left: Series description, Image number (vd: 125/250)
  - Bottom-right: W: 400 L: 40, Zoom: 100%
- Scroll bar doc (CT/MRI): hien thi vi tri slice hien tai
- Crosshair reference (khi Sync bat va nhieu viewport)

**Info Panel (right sidebar, 280px, collapsible):**
- Tab "DICOM Tags": Hien thi metadata (Patient, Study, Series, Instance)
- Tab "Measurements": Danh sach cac phep do da thuc hien, click de highlight tren hinh
- Tab "Annotations": Danh sach annotations, toggle hien/an

**Performance targets:**
- CR/DX (1-5 hinh): Load < 3 giay
- CT/MRI (200-500 slices): First useful image < 5 giay, progressive loading
- Scroll FPS > 30 (smooth)
- Su dung OHIF Viewer / Cornerstone.js voi IndexedDB caching

---

### 5.7 S07 — Report Template Manager

**Vi tri**: Reporting Workspace > Button "Quan ly mau" hoac Menu > CDHA > Cau hinh > Mau bao cao

**Layout (dialog 800px hoac trang rieng):**

**Sidebar trai (240px):**
- Cay thu muc gom nhom theo Modality > Body site
  - X-quang > Nguc, Chi tren, Chi duoi, Cot song, Bung...
  - CT > So nao, Nguc, Bung, Cot song...
  - MRI > So nao, Cot song, Khop goi, Vai...
  - Sieu am > Bung, Tim, Thai, Mach mau...
- [+ Tao mau moi] (button duoi sidebar)
- Filter: [Mau cua toi] [Mau chung] [Tat ca]

**Panel phai (noi dung template):**
- Ten mau (input)
- Modality (select), Body site (select)
- La mau chung (toggle): Neu bat, cac bac si khac co the su dung
- Noi dung "Mo ta" (Rich text — pre-filled text cho phan findings)
- Noi dung "Ket luan" (Rich text — pre-filled text cho phan conclusion)
- Danh sach Macro (table):
  - Shortcut | Noi dung | [Sua] [Xoa]
  - [+ Them macro]
- [Luu] [Xoa mau]

---

### 5.8 S08 — Imaging Results in Encounter (Ket qua CDHA trong Benh an)

**Vi tri**: Encounter screen > Tab "Ket qua CDHA" hoac Section "Chan doan Hinh anh" trong timeline

**Layout (embedded trong Encounter, chiem toan bo content area):**

**Neu chua co chi dinh CDHA:**
- Empty state: Icon hinh anh + "Chua co chi dinh CDHA" + [+ Chi dinh CDHA]

**Neu co chi dinh:**
- Danh sach cards, moi card la 1 chi dinh:

```
+---------------------------------------------------------------+
| [CT badge] CT So nao co can quang          [FINAL] (green)     |
| Chi dinh: 18/03/2026 08:15 | BS. Nguyen Van A                |
| Chup: 18/03/2026 09:30 | KTV. Tran Thi B                     |
|---------------------------------------------------------------|
| Ket luan: Khong phat hien bat thuong tren CT so nao co tiem   |
| thuoc can quang tinh mach.                                     |
|---------------------------------------------------------------|
| [Thumbnail 1] [Thumbnail 2] [Thumbnail 3]  [Xem hinh anh ->] |
|---------------------------------------------------------------|
| [Xem bao cao day du] [In ket qua PDF] [Chia se]              |
+---------------------------------------------------------------+
```

- Neu trang thai PRELIMINARY: banner vang "KET QUA SO BO — CHUA DUYET CHINH THUC"
- Neu co Critical Finding: banner do "[!!!] KET QUA NGUY HIEM" + mo ta
- Click "Xem hinh anh" -> mo DICOM Viewer (new tab hoac dialog)
- Click "Xem bao cao day du" -> expand full report content
- Thumbnails: 3 key images nho (120x90px), click -> mo viewer tai image do

**Chi dinh dang cho ket qua:**
```
+---------------------------------------------------------------+
| [XQ badge] X-quang Nguc thang              [IN_PROGRESS] (yellow)|
| Chi dinh: 18/03/2026 10:00 | BS. Nguyen Van A                |
| Trang thai: Dang chup — TAT: 45 phut                          |
|---------------------------------------------------------------|
| [Xem chi tiet chi dinh]                                       |
+---------------------------------------------------------------+
```

---

### 5.9 S09 — Patient Imaging History

**Vi tri**: Patient profile > Tab "Lich su CDHA" hoac tu Encounter > Link "Xem tat ca lich su CDHA"

**Layout:**

**Filter Bar:**
- [Tat ca thoi gian v] [Tat ca loai chup v] [Tat ca trang thai v] [Tim kiem...]

**Timeline view (mac dinh):**
- Timeline doc, moi node la 1 study:
  - Date header (thang/nam)
  - Study card: Ngay | Modality badge | Mo ta | Ket qua tom tat | [Xem]
  - Critical findings highlight do

**Table view (toggle):**
- Cot: Ngay chup | Loai | Dich vu | Ket luan | Trang thai | Bac si doc | [Hanh dong]

**So sanh:**
- Checkbox tren moi study
- Khi chon 2+ study: hien thi floating bar "So sanh [2] study — [Mo so sanh]"

---

### 5.10 S10 — Critical Finding Alert Dialog (Bac si CDHA tao)

**Vi tri**: Reporting Workspace > Bat toggle "Ket qua nguy hiem"

**Dialog (modal, 520px, border do, khong dismiss duoc bang click outside):**

**Header (nen do dam):**
- Icon canh bao + "TAO CANH BAO KET QUA NGUY HIEM"

**Noi dung:**
- Benh nhan: [Ten, Ma BN] (readonly, hien thi ro)
- Loai critical finding: Dropdown (danh muc)
  - Xuat huyet nao
  - Tran khi mang phoi (Pneumothorax)
  - Phinh dong mach chu (Aortic aneurysm)
  - Gay xuong co di lech (Displaced fracture)
  - Tac mach phoi (Pulmonary embolism)
  - Khoi u nghi ung thu (Suspected malignancy)
  - Ap xe (Abscess)
  - Tac ruot (Bowel obstruction)
  - Khac: [Nhap tu do]
- Mo ta (TextArea): Ghi chi tiet phat hien
- Muc do: [CRITICAL] [HIGH] (radio, mac dinh CRITICAL)

**Thong bao se gui den:**
- Hien thi danh sach:
  - [v] BS. Nguyen Van A (bac si chi dinh) — In-app + Push notification
  - [v] DD. Tran Thi B (dieu duong phu trach) — In-app + Push notification
  - Tu dong escalate neu khong xac nhan trong 15 phut

**Footer:**
- [Huy] [Xac nhan va gui canh bao] (primary, do)
- Sau khi gui: timestamp ghi nhan, hien thi countdown escalation

---

### 5.11 S11 — Critical Finding Notification (Bac si lam sang nhan)

**Vi tri**: Hien thi bat ky dau tren EMR khi co critical finding moi

**Dang 1 — Full-screen modal (khong the dismiss bang ESC hoac click outside):**

```
+---------------------------------------------------------------+
| [!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!] |
|                                                               |
|  [Icon canh bao do, lon]                                      |
|                                                               |
|  CANH BAO KET QUA NGUY HIEM                                  |
|                                                               |
|  Benh nhan: NGUYEN VAN A (BN-2026-001234)                    |
|  Phat hien: XUAT HUYET NAO                                   |
|  Mo ta: Xuat huyet duoi mang nhen vung tran phai,            |
|         kich thuoc khoang 3x4cm...                            |
|  Bac si CDHA: BS. Le Van D                                   |
|  Thoi gian phat hien: 18/03/2026 10:45                       |
|                                                               |
|  [XEM BAO CAO DAY DU]   [XEM HINH ANH]                      |
|                                                               |
|  +-------------------------------------------------------+   |
|  | Toi da doc va xac nhan canh bao nay                    |   |
|  |                                                       |   |
|  | [XAC NHAN DA DOC] (button do, bat buoc click)         |   |
|  +-------------------------------------------------------+   |
|                                                               |
+---------------------------------------------------------------+
```

- Background: overlay den 70% opacity
- Border: animated pulse do (--critical-finding-pulse)
- Am thanh canh bao (urgent alert sound), lap lai moi 30 giay cho den khi acknowledge
- Khong the tat, khong the chuyen tab cho den khi click "Xac nhan da doc"
- Ghi nhan timestamp acknowledge

**Dang 2 — Persistent banner (sau khi acknowledge nhung chua resolve):**
- Banner do sticky top: "[!!!] Ket qua nguy hiem chua xu ly: NGUYEN VAN A — Xuat huyet nao [Xem chi tiet] [Danh dau da xu ly]"
- Banner nay hien thi tren moi trang cho den khi bac si click "Da xu ly" va ghi ghi chu xu tri

---

### 5.12 S12 — Modality Worklist (DICOM MWL)

**Vi tri**: Khong co giao dien truc tiep — day la giao tiep DICOM giua EMR va may chup

**Giao dien quan ly (Admin):**
- Menu > CDHA > Cau hinh > DICOM Modality Worklist
- Table: May chup | AE Title | Trang thai MWL | Lan truy van cuoi | So chi dinh dang cho
- Toggle: Bat/Tat MWL cho tung may
- Test button: "Gui test query" -> hien thi ket qua tra ve

**Giao dien KTV (indirect):**
- Khi may chup truy van MWL: danh sach chi dinh hien thi tren may chup (khong phai tren EMR)
- KTV chon benh nhan tren may -> DICOM header tu dong dien dung thong tin
- Sau khi chup, hinh gui ve PACS voi Accession Number khop -> EMR tu dong mapping

---

### 5.13 S13 — Modality Management (Admin)

**Vi tri**: Menu > Quan tri > CDHA > Quan ly may chup

**Layout:**

**Table danh sach may:**
- Cot: Ten may | Loai (badge mau) | Hang SX | Model | AE Title (mono) | IP:Port | Phong | Trang thai | [Hanh dong]
- Trang thai badge: [Hoat dong] xanh | [Bao tri] vang | [Ngung] do

**Form them/sua may (dialog 600px):**
- Section "Thong tin chung": Ten may, Loai modality (select), Hang SX, Model, Serial
- Section "Cau hinh DICOM": AE Title (max 16 ky tu, validate unique), IP Address (validate IPv4), Port (validate 1-65535), Transfer Syntax (select)
- Section "Vi tri": Khoa/Phong (select), Phong dat may (text)
- Section "Bao tri": Ngay bao tri gan nhat (date), Ngay bao tri tiep theo (date), Ghi chu bao tri
- [Test ket noi DICOM] -> hien thi ket qua: Thanh cong (C-ECHO OK) / That bai (timeout/connection refused)
- [Luu] [Huy]

---

### 5.14 S14 — PACS Configuration (Admin)

**Vi tri**: Menu > Quan tri > CDHA > Cau hinh PACS

**Layout (tabs):**

**Tab "Ket noi PACS":**
- PACS Type: [Orthanc v] [DCM4CHEE] [Cloud PACS] [Khac]
- URL: https://pacs.example.com
- AE Title: ORTHANC_SCP
- Port: 4242
- Authentication: [API Key] / [Username/Password] / [OAuth2]
- [Test ket noi] -> ket qua: "Ket noi thanh cong. PACS version: Orthanc 1.12.3. Storage: 2.3TB/5TB"
- Health check status: [Online] xanh (last check: 30s ago)

**Tab "DICOMweb":**
- WADO-RS Base URL
- QIDO-RS Base URL
- STOW-RS Base URL
- [Test DICOMweb] -> ket qua: "WADO-RS OK, QIDO-RS OK, STOW-RS OK"

**Tab "Luu tru":**
- Dung luong: progress bar (2.3TB / 5TB = 46%)
- Chinh sach phan tang:
  - Hot (SSD): 0-6 thang | Hien tai: 800GB
  - Warm (S3 Standard): 6-24 thang | Hien tai: 1.2TB
  - Cold (S3 Glacier): >24 thang | Hien tai: 300GB
- Canh bao dung luong: [Canh bao tai 80%] [Chon chan tai 95%]

**Tab "DICOM Router":**
- Trang thai router: [Dang chay] xanh
- So hinh anh nhan hom nay: 1,234
- So hinh anh loi: 3 [Xem chi tiet]
- Unmatched images: 2 [Xu ly]

---

### 5.15 S15 — Image Comparison View (Phase 4B)

**Vi tri**: Mo tu Patient Imaging History khi chon 2+ study, hoac tu DICOM Viewer > Layout 1x2

**Layout (full screen, dark):**

**Toolbar:**
- Trai: [Quay lai] | Layout: [1x2] [2x2] [1x3]
- Giua: [Sync W/L] [Sync Zoom] [Sync Scroll] — tat ca default ON
- Phai: [Reset] [Full screen]

**Viewport 1 (trai):**
- Study cu (earlier date)
- Header overlay: "TRUOC — 15/01/2026" (mau xanh duong)
- DICOM image voi day du controls

**Viewport 2 (phai):**
- Study moi (later date)
- Header overlay: "SAU — 18/03/2026 (2 thang 3 ngay)" (mau xanh la)
- DICOM image voi day du controls

**Sync behavior:**
- Khi scroll viewport 1: viewport 2 scroll tuong ung (crosshair reference)
- Khi thay doi W/L viewport 1: viewport 2 thay doi theo
- Co the tat sync tung loai (W/L rieng, zoom rieng, scroll rieng)

---

## 6. Component Specifications

### 6.1 ImagingOrderPanel

**Mo ta**: Panel chi dinh CDHA, nhung trong Encounter screen.

**Props**:
```typescript
interface ImagingOrderPanelProps {
  encounterId: string;
  patientId: string;
  onOrderCreated: (order: ImagingOrder) => void;
  onClose: () => void;
}
```

**States**:
- Default: Form trong, search bar focus
- Loading: Skeleton khi tai danh muc dich vu
- HasAlerts: Hien thi safety bar (di ung, thai ky)
- HasItems: Danh sach dich vu da chon, button "Gui" enabled
- Submitting: Button disabled, spinner
- Success: Toast "Chi dinh da gui thanh cong", dong panel
- Error: Inline error message, button re-enabled

**Responsive:**
- Desktop (>=1280px): Slide-in panel 720px tu phai
- Tablet (768-1279px): Full-width overlay
- Mobile: Khong ho tro (chi dinh CDHA chi tren desktop/tablet)

**Accessibility:**
- Focus trap trong panel khi mo
- Escape de dong (nhung canh bao neu co du lieu chua luu)
- Aria-live cho alert bar (screen reader thong bao ngay khi co canh bao an toan)
- Label ro rang cho moi input field
- Error messages lien ket voi field tuong ung (aria-describedby)

---

### 6.2 RadiologyWorklist

**Mo ta**: Table worklist chinh cua phong CDHA.

**Props**:
```typescript
interface RadiologyWorklistProps {
  departmentId?: string;
  defaultDate?: Date;
  userRole: 'technician' | 'radiologist';
  onOrderSelect: (orderId: string) => void;
}
```

**States**:
- Loading: Skeleton table (10 rows)
- Empty: Empty state voi message "Khong co chi dinh nao"
- HasData: Table voi du lieu, row color coding
- Refreshing: Subtle spinner tren header, du lieu cu van hien
- NewOrderArrived: Row moi slide-in tu tren, highlight 3 giay
- StatAlert: Row STAT nhap nhay, toast notification

**Row States**:
- Default: Nen trang
- Hovered: Nen xam nhat (neutral-50)
- Selected: Border-left xanh duong 3px
- STAT: Nen do nhat, border-left do 4px, icon nhap nhay
- Urgent: Nen cam nhat, border-left cam 4px
- Overdue TAT: Text TAT chuyen do, icon canh bao

**Auto-refresh**: WebSocket subscription; fallback polling 30 giay neu WebSocket mat.

**Accessibility:**
- Table co `role="grid"` voi `aria-rowcount` va `aria-colcount`
- Keyboard navigation: Arrow keys de di chuyen, Enter de chon/hanh dong
- Screen reader thong bao muc uu tien va trang thai cua moi row
- STAT orders co `aria-live="assertive"` khi moi den

---

### 6.3 DicomViewerEmbed

**Mo ta**: Component boc OHIF Viewer / Cornerstone.js, tich hop vao EMR.

**Props**:
```typescript
interface DicomViewerEmbedProps {
  studyInstanceUid: string;
  patientId: string;
  mode: 'full' | 'embedded' | 'thumbnail';
  initialLayout?: '1x1' | '1x2' | '2x2' | '1x3';
  showToolbar?: boolean;
  showStudyPanel?: boolean;
  enableAnnotations?: boolean;
  darkMode?: boolean; // default true
  onClose?: () => void;
}
```

**States**:
- Loading: Dark background + centered spinner + "Dang tai hinh anh..."
- ProgressiveLoading: First image hien thi + progress bar (125/500 slices loaded)
- Ready: Full interaction
- Error: "Khong tai duoc hinh anh. Kiem tra ket noi PACS." + [Thu lai]
- PacsOffline: "PACS dang ngoai tuyen. Bao cao text van kha dung." + Contact info

**Performance:**
- Prefetch series metadata khi hover vao study (truoc khi click)
- IndexedDB cache cho images da tai
- Web Worker cho DICOM decoding
- RequestAnimationFrame cho smooth scroll

**Accessibility:**
- Keyboard shortcuts cho tat ca tools (co the customize)
- Aria labels cho moi tool button
- High contrast mode cho measurement overlays
- Screen reader thong bao khi chuyen slice, chuyen tool

---

### 6.4 ReportEditor

**Mo ta**: Editor bao cao CDHA voi macro support va template system.

**Props**:
```typescript
interface ReportEditorProps {
  orderId: string;
  studyId: string;
  reportId?: string; // undefined = tao moi
  mode: 'create' | 'edit' | 'view' | 'amend';
  onSave: (report: ImagingReport) => void;
  onFinalize: (report: ImagingReport) => void;
}
```

**States**:
- Creating: Template selector hien, fields trong
- Editing: Fields co du lieu, auto-save moi 30 giay
- Saving: Subtle "Dang luu..." indicator
- Saved: "Da luu" voi timestamp
- Finalizing: Dialog xac nhan chu ky so
- Finalized: Fields readonly, badge [FINAL], button [Amend] hien
- ViewOnly: Tat ca fields readonly (cho bac si lam sang xem)
- Amended: Fields editable, banner "Dang sua bao cao — Phien ban [n+1]"

**Auto-save:**
- Debounce 3 giay sau moi thay doi
- IndexedDB local backup (phong truong hop mat mang)
- Indicator: "Da luu luc 10:45:23" hoac "Chua luu — co thay doi"

**Macro engine:**
- Nghe su kien keypress trong editor
- Khi gap `.` + 2+ ky tu: mo autocomplete dropdown
- Danh sach macro: shortcut + preview text
- Enter/Click: thay the `.shortcode` bang noi dung macro
- Escape: dong dropdown

**Accessibility:**
- Rich text editor accessible (TipTap voi ARIA roles)
- Macro dropdown navigable bang keyboard
- Status changes thong bao qua aria-live region

---

### 6.5 ModalityBadge

**Mo ta**: Badge nho hien thi loai modality voi mau tuong ung.

**Props**:
```typescript
interface ModalityBadgeProps {
  modality: 'CR' | 'DX' | 'CT' | 'MR' | 'US' | 'MG' | 'RF' | 'XA' | 'NM' | 'PT';
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean; // true: hien thi "X-quang", false: chi "CR"
}
```

**Render:**
- `sm` (24px height): Ma modality 2 ky tu, font 11px, padding 2px 6px
- `md` (28px height): Ma modality + icon, font 12px, padding 2px 8px
- `lg` (32px height): Ten day du (vd: "X-quang"), font 14px, padding 4px 12px

**Color mapping** (tu design tokens Section 1.1):
- CR/DX: --modality-xray / --modality-xray-bg
- CT: --modality-ct / --modality-ct-bg
- MR: --modality-mri / --modality-mri-bg
- v.v.

**Label mapping (Vietnamese):**
- CR/DX -> "X-quang"
- CT -> "CT Scanner"
- MR -> "MRI"
- US -> "Sieu am"
- MG -> "Chup vu"
- RF -> "Chieu X-quang"
- XA -> "Chup mach"
- NM -> "Y hoc hat nhan"
- PT -> "PET"

**Accessibility:**
- `role="status"`, `aria-label="Loai chup: [ten day du]"`
- Mau kem icon de khong chi dua vao mau sac (color blindness)

---

### 6.6 CriticalFindingAlert

**Mo ta**: Component canh bao ket qua nguy hiem, hien thi tren moi trang EMR cho bac si lam sang.

**Props**:
```typescript
interface CriticalFindingAlertProps {
  alert: ImagingCriticalAlert;
  mode: 'modal' | 'banner' | 'notification';
  onAcknowledge: (alertId: string) => void;
  onResolve: (alertId: string, notes: string) => void;
  onViewReport: (reportId: string) => void;
  onViewImages: (studyId: string) => void;
}
```

**Mode "modal":**
- Full-screen modal, khong dismiss duoc
- Border do animated pulse
- Am thanh canh bao (co the configurable)
- Button "Xac nhan da doc" bat buoc
- Ghi nhan timestamp acknowledge
- Xem Section 5.11

**Mode "banner":**
- Sticky top bar, nen do dam
- Hien thi sau khi acknowledge nhung chua resolve
- "KET QUA NGUY HIEM CHUA XU LY: [benh nhan] — [loai] [Xem] [Da xu ly]"
- Khong tu dong an

**Mode "notification":**
- Toast notification goc tren phai
- Khong tu dong dismiss
- Click -> mo modal

**Accessibility:**
- Modal: `role="alertdialog"`, `aria-modal="true"`, `aria-labelledby`, `aria-describedby`
- Banner: `role="alert"`, `aria-live="assertive"`
- Am thanh: ton trong `prefers-reduced-motion` (giam animation nhung van co am thanh)
- Focus trap trong modal

---

### 6.7 ImageThumbnailGrid

**Mo ta**: Grid hien thi thumbnail hinh anh cua 1 study, dung trong Encounter va Patient History.

**Props**:
```typescript
interface ImageThumbnailGridProps {
  studyId: string;
  maxThumbnails?: number; // default 4
  thumbnailSize?: 'sm' | 'md' | 'lg'; // 80px | 120px | 160px
  onThumbnailClick: (instanceUid: string) => void;
  onViewAll: (studyId: string) => void;
}
```

**Render:**
- Grid ngang: [Thumb1] [Thumb2] [Thumb3] [+12 more]
- Thumbnail: Hinh DICOM rendered nho (JPEG preview tu PACS)
- Hover: Overlay voi icon "Mo viewer"
- Click: Mo DICOM Viewer tai instance do
- "+N more" badge: Mo viewer tai series overview

**States:**
- Loading: Skeleton placeholders (gray boxes)
- Loaded: Thumbnails hien thi
- Error: Placeholder icon + "Khong tai duoc hinh anh"
- PacsOffline: Placeholder + "PACS ngoai tuyen"

**Accessibility:**
- Grid navigable bang keyboard (arrow keys)
- Alt text cho moi thumbnail: "Hinh CDHA [loai] ngay [date], hinh [n]/[total]"
- Focus visible ring tren thumbnail active

---

### 6.8 ExamStatusChip

**Mo ta**: Chip hien thi trang thai chi dinh CDHA voi mau va icon tuong ung.

**Props**:
```typescript
interface ExamStatusChipProps {
  status: 'DRAFT' | 'ACTIVE' | 'ACCEPTED' | 'IN_PROGRESS' | 'COMPLETED' | 'REPORTED' | 'CANCELLED';
  size?: 'sm' | 'md';
  showIcon?: boolean;
}
```

**Mapping:**
| Status | Label VN | Color | Icon |
|--------|----------|-------|------|
| DRAFT | Nhap | neutral-500 / neutral-100 | PencilDraft |
| ACTIVE | Da gui | primary-600 / primary-50 | Send |
| ACCEPTED | Da nhan | violet-600 / violet-50 | UserCheck |
| IN_PROGRESS | Dang chup | amber-600 / amber-50 | Camera |
| COMPLETED | Da chup | cyan-600 / cyan-50 | ImageCheck |
| REPORTED | Da tra KQ | green-600 / green-50 | FileText |
| CANCELLED | Da huy | red-600 / red-50 | XCircle |

---

### 6.9 PriorityIndicator

**Mo ta**: Hien thi muc uu tien chi dinh CDHA.

**Props**:
```typescript
interface PriorityIndicatorProps {
  priority: 'ROUTINE' | 'URGENT' | 'STAT';
  mode: 'icon' | 'badge' | 'text';
  animate?: boolean; // true cho STAT tren worklist
}
```

**Mapping:**
| Priority | Label VN | Icon | Color | Animation |
|----------|----------|------|-------|-----------|
| ROUTINE | Thuong | Minus | green-600 | Khong |
| URGENT | Khan | AlertTriangle | orange-600 | Khong |
| STAT | Cap cuu | AlertOctagon | red-600 | Pulse (neu animate=true) |

**Accessibility:**
- `aria-label="Muc uu tien: [label]"`
- Animate: ton trong `prefers-reduced-motion`

---

## 7. Interaction Patterns

### 7.1 Radiology Workflow — End-to-End

```
BAC SI LAM SANG                KY THUAT VIEN                    BAC SI CDHA
     |                              |                                |
     | [1] Tao chi dinh CDHA        |                                |
     | (ImagingOrderPanel)           |                                |
     | --- gui -------------------> |                                |
     |                              | [2] Worklist hien chi dinh moi |
     |                              | (real-time update)             |
     |                              |                                |
     |                              | [3] "Nhan chi dinh"            |
     |                              | -> Patient Verification        |
     |                              | -> Xac nhan danh tinh          |
     |                              |                                |
     |                              | [4] Chup hinh                  |
     |                              | -> May gui DICOM -> PACS       |
     |                              |                                |
     |                              | [5] "Hoan thanh"               |
     |                              | -> Exam Execution Form         |
     |                              | -> Ghi thong so, lieu xa       |
     |                              |                                |
     |                              | --- hoan thanh --------------> |
     |                              |                                | [6] Worklist doc hien case moi
     |                              |                                |
     |                              |                                | [7] Mo Reporting Workspace
     |                              |                                | -> DICOM Viewer + Report Editor
     |                              |                                |
     |                              |                                | [8] Doc hinh, viet bao cao
     |                              |                                | -> Dung template, macro
     |                              |                                |
     |                              |                                | [9] Ky so va tra ket qua
     |                              |                                | -> Digital signature
     | <--- thong bao ket qua ------------------------------------ |
     |                              |                                |
     | [10] Xem ket qua trong       |                                |
     |      Encounter                |                                |
     | -> Bao cao + Thumbnails       |                                |
     | -> Click mo DICOM Viewer     |                                |
```

### 7.2 Macro / Auto-text Insertion

**Trigger**: Nguoi dung go `.` (dau cham) trong Report Editor findings hoac conclusion.

**Flow:**
1. Sau `.` + 1 ky tu: hien dropdown autocomplete (vi tri: ngay duoi con tro)
2. Danh sach macro loc theo ky tu dang go (fuzzy match)
3. Moi item trong dropdown: [shortcut (mono, xam)] [Preview text (cat ngan)]
4. Navigate: Arrow Up/Down, Enter de chon, Escape de dong
5. Khi chon: thay the `.shortcode` bang noi dung day du cua macro
6. Focus tra ve editor, con tro o cuoi noi dung vua chen

**Vi du:**
- Go: `.bt` -> Dropdown hien:
  - `.bt` — "Bong tim khong to. Phe truong hai ben sang..."
  - `.btlon` — "Bong tim to. Chi so tim/nguc..."
- Enter -> Chen noi dung `.bt` day du vao editor

### 7.3 Voice Dictation (Phase 4B)

**Trigger**: Click icon microphone tren Report Editor toolbar, hoac phim tat `Ctrl+D`.

**Flow:**
1. Icon microphone chuyen sang do (dang ghi am)
2. Hien thi waveform animation nho ben canh icon
3. Text duoc transcribe realtime vao field dang focus
4. Click lai microphone hoac `Ctrl+D` de dung
5. Text transcribed co highlight mau xam nhat 3 giay (de phan biet voi text go tay)
6. Nguoi dung co the sua text transcribed ngay

**Ky thuat**: Web Speech API (Chrome) hoac tich hop dich vu STT (Speech-to-Text) hỗ tro tieng Viet.

### 7.4 Template Insertion

**Trigger**: Chon template tu dropdown "Chon mau bao cao" trong Report Editor.

**Flow:**
1. Chon template -> dialog xac nhan: "Ap dung mau bao cao se thay the noi dung hien tai. Tiep tuc?"
2. Neu bao cao dang trong: ap dung ngay (khong hoi)
3. Noi dung template dien vao cac field: Mo ta (Findings), Ket luan (Conclusion)
4. Cac placeholder trong template duoc highlight: `[Mo ta chi tiet]`, `[Kich thuoc]`
5. Tab de chuyen giua cac placeholder
6. Nguoi dung thay the placeholder bang noi dung cu the

### 7.5 DICOM Viewer Mouse Interaction

**Default mouse mapping (chuyen doi bang toolbar hoac right-click context menu):**

| Thao tac | Chuc nang |
|----------|-----------|
| Left-drag | Window/Level (trai-phai: Window, len-xuong: Level) |
| Right-drag | Zoom (len: zoom in, xuong: zoom out) |
| Middle-drag | Pan (di chuyen hinh) |
| Scroll | Chuyen slice (CT/MRI) |
| Double-click | Reset W/L ve default |
| Right-click | Context menu (chon tool, W/L presets) |

**Khi chon Measurement tool:**
- Left-click: dat diem bat dau
- Drag: ve duong/vung
- Release: hien ket qua do (khoang cach, goc, dien tich, HU)
- Click ra ngoai: ket thuc do, ket qua luu lai tren overlay

---

## 8. Patient Safety UI

### 8.1 Critical Finding Alert System

**Nguyen tac thiet ke:**
1. **Khong bao gio bi bo qua**: Modal bat buoc acknowledge, khong dismiss duoc bang ESC/click outside
2. **Escalation tu dong**: 15 phut -> thong bao truong khoa, 30 phut -> thong bao giam doc
3. **Audit trail day du**: Ghi nhan thoi gian phat hien -> thong bao -> acknowledge -> xu tri
4. **Am thanh canh bao**: Khac biet voi cac am thanh thong bao khac trong EMR
5. **Visual noi bat**: Mau do dam, animation pulse, icon lon — khong the nham voi thong bao thuong

**Cac moc thoi gian (configurable per tenant):**
- T+0: Bac si CDHA tao critical finding -> thong bao gui ngay lap tuc
- T+1 phut: Kiem tra: thong bao da gui? (kiem tra kenh: in-app, push, SMS)
- T+15 phut: Neu chua acknowledge: escalate den truong khoa lam sang
- T+30 phut: Neu van chua acknowledge: escalate den giam doc + ghi nhan su co

### 8.2 Wrong-Patient Prevention

**Cac diem kiem tra danh tinh (3 yeu to: Ten, Ngay sinh, Ma BN):**

1. **Khi chi dinh**: Patient Banner hien thi ro rang tren ImagingOrderPanel (ten lon, bold)
2. **Khi KTV nhan chi dinh**: Patient Verification Dialog bat buoc (xem S03)
3. **Khi chup**: Thong tin benh nhan tu MWL tu dong dien vao DICOM header -> khong phai nhap tay
4. **Sau chup**: He thong kiem tra Patient ID trong DICOM header khop voi chi dinh
   - Neu khong khop: Alert do "[!!!] KHONG KHOP DANH TINH: DICOM Patient ID [X] khac voi chi dinh [Y]"
   - Block worklist cho den khi giai quyet (KTV xac nhan hoac fix)
5. **Khi doc bao cao**: Patient Banner tren Reporting Workspace hien thi thong tin benh nhan

### 8.3 Pregnancy Screening

**Dieu kien kich hoat**: Benh nhan nu, 15-55 tuoi, chi dinh X-ray/CT/Fluoroscopy (buc xa ion hoa).

**Flow:**
1. Khi bac si chon dich vu X-ray/CT cho benh nhan nu 15-55:
   - Alert bar vang xuat hien ngay: "[Icon] CANH BAO: Benh nhan nu [tuoi] tuoi. Xac nhan tinh trang thai ky truoc khi chup."
2. Truoc khi gui chi dinh: bat buoc chon 1 trong 3 option:
   - "Benh nhan xac nhan KHONG mang thai" (voi ngay kinh cuoi)
   - "Da thong bao rui ro buc xa cho benh nhan" (benh nhan ky dong y)
   - "Benh nhan dang mang thai — Chi dinh khan cap/cap cuu can thiet" (phai co ly do)
3. Lua chon duoc ghi nhan vao truong `pregnancy_confirmed` cua ImagingOrder
4. Tren worklist: icon thai ky (hong) hien thi ben canh ten benh nhan

### 8.4 Contrast Allergy Warning

**Dieu kien kich hoat**: Chi dinh co `contrast_required = true` va benh nhan co tien su di ung thuoc can quang.

**Flow:**
1. Alert bar DO xuat hien ngay: "[!!!] CANH BAO DI UNG: Benh nhan co tien su di ung [ten thuoc] ([muc do]: nhe/nang). Ngay: [dd/mm/yyyy]."
2. Hien thi chi tiet di ung (expandable): trieu chung, bien phap xu tri da thuc hien
3. Bat buoc tick checkbox: "Toi da doc canh bao di ung va xac nhan chi dinh co can quang cho benh nhan nay"
4. Ghi nhan `contrast_allergy_acknowledged = true`
5. Tren worklist: icon di ung (do) hien thi ben canh ten benh nhan
6. KTV nhan chi dinh: alert lai lan nua tren Patient Verification Dialog

### 8.5 Radiation Dose Tracking

**Dieu kien**: Moi ca chup X-ray va CT.

**Ghi nhan:**
- X-ray: kV, mAs (co the tu dong doc tu DICOM header Radiation Dose SR neu may ho tro)
- CT: DLP (mGy.cm), CTDIvol (mGy) — bat buoc, khong cho phep bo qua
- Hien thi trong Exam Execution Form (S04) voi validation: gia tri phai trong khoang hop ly
  - DLP: 0.1 - 5000 mGy.cm
  - CTDIvol: 0.1 - 200 mGy

**Canh bao:**
- Neu DLP vuot muc tham chieu (Diagnostic Reference Level theo loai chup):
  - CT so nao: DLP > 1050 mGy.cm -> canh bao vang
  - CT bung: DLP > 1000 mGy.cm -> canh bao vang
  - CT nguc: DLP > 600 mGy.cm -> canh bao vang
- Canh bao: "Lieu phong xa vuot muc tham chieu quoc gia. Vui long xac nhan."

---

## 9. DICOM / PACS Integration UI

### 9.1 Viewer Launch Flow

**Tu Encounter (bac si lam sang):**
1. Click thumbnail hinh anh hoac "Xem hinh anh"
2. Spinner: "Dang ket noi PACS va tai hinh anh..."
3. DICOM Viewer mo trong tab moi (hoac iframe lon trong dialog)
4. Mode: embedded, toolbar giam (chi navigation + W/L), khong co annotation
5. Quay lai: dong tab/dialog

**Tu Reporting Workspace (bac si CDHA):**
1. Click case tren worklist doc -> Reporting Workspace mo
2. Viewer ben trai tu dong tai study
3. Mode: full (day du tools, annotation, MPR)
4. F11: Full-screen viewer (report editor an di)

**Tu Patient History:**
1. Click study -> Viewer mo (tab moi hoac dialog)
2. Mode: full (doc only, khong co report editor)

### 9.2 Image Availability States

**State machine cua hinh anh:**

```
[Chi dinh moi] -> [Chua co hinh] -> [Dang truyen] -> [Hoan tat] -> [Kha dung]
                                         |
                                    [Loi truyen]
                                         |
                                    [Can xu ly]
```

**UI cho tung state:**

| State | UI tren Encounter | UI tren Worklist | UI tren Viewer |
|-------|-------------------|------------------|----------------|
| Chua co hinh | Text xam "Chua chup" | Status chip "ACTIVE" | — |
| Dang truyen | Spinner + "Dang nhan hinh anh..." | Status "IN_PROGRESS" | Spinner + progress |
| Hoan tat | Thumbnails hien thi | Status "COMPLETED" | Hinh anh hien thi |
| Loi truyen | Icon canh bao vang "Loi nhan hinh anh" | Alert icon | "Loi tai hinh anh" + [Thu lai] |
| PACS offline | Banner cam "PACS tam ngung" | Banner cam phia tren table | "PACS ngoai tuyen" + [Thu lai] |

### 9.3 Study Status Indicators

**Tren Encounter (trong ImagingResultCard):**

```
+--------------------------------------------------+
| [CT] CT So nao         [Status Chip: Da tra KQ]  |
|                                                   |
| PACS: [Dot xanh] Hinh anh kha dung (250 images)  |
|       [Xem hinh anh]                              |
+--------------------------------------------------+
```

**PACS status dot:**
- Xanh la: Hinh anh kha dung, PACS online
- Vang: Hinh anh dang tai / PACS cham
- Do: Hinh anh khong kha dung / PACS offline
- Xam: Chua co hinh anh

### 9.4 Unmatched Images Queue (Admin)

**Vi tri**: PACS Configuration > Tab "DICOM Router" > "Unmatched images"

**Table:**
- Cot: Thoi gian nhan | Patient ID (DICOM) | Study Description | Modality | So hinh | [Hanh dong]
- Hanh dong: [Gan vao chi dinh] (mo dialog tim kiem chi dinh) | [Tu choi] (xoa khoi queue, ghi log)
- Canh bao: Neu co >5 unmatched images -> badge do tren menu CDHA

---

## 10. Responsive & Accessibility

### 10.1 Responsive Strategy

| Thiet bi | Man hinh ho tro | Ghi chu |
|----------|-----------------|---------|
| Desktop (>=1280px) | Tat ca man hinh | Primary device cho module CDHA |
| Tablet (768-1279px) | Worklist, Patient Verification, Exam Form, Xem ket qua, Patient History | Touch-optimized, 1-column layout |
| Mobile (<768px) | Chi xem trang thai chi dinh va ket qua (readonly) | Khong ho tro DICOM Viewer, khong ho tro tao chi dinh |

**DICOM Viewer — Desktop only:**
- Viewer yeu cau man hinh >= 1280px de hien thi du chi tiet
- Tren tablet: hien thi thumbnail + link "Mo tren may tinh de xem hinh anh day du"
- Tren mobile: chi hien thi bao cao text va key images (JPEG)
- Ly do: DICOM viewer can do phan giai cao, cong cu do luong can do chinh xac pixel, su dung chuot de navigate (khong phu hop touch)

**Worklist — Tablet optimization:**
- Chuyen tu table sang card list
- Moi card: Ten BN (lon) + Dich vu + Priority badge + Status chip + Hanh dong
- Swipe trai: "Nhan chi dinh"
- Swipe phai: "Xem chi tiet"
- Touch target toi thieu 48px (lon hon 44px chuan vi co the dung voi gang tay)

### 10.2 WCAG 2.1 AA Compliance

**Color & Contrast:**
- Tat ca text/background: contrast ratio >= 4.5:1 (normal text), >= 3:1 (large text)
- Modality badges: kem icon/text de khong chi dua vao mau sac
- Status chips: kem icon (check, clock, camera...) ngoai mau
- Critical finding: mau do + icon canh bao + text "NGUY HIEM" + border + animation

**Keyboard Navigation:**
- Tab order logic: Filter -> Table rows -> Action buttons -> Pagination
- Worklist: Arrow keys de navigate rows, Enter de open, Space de select action
- Viewer: Keyboard shortcuts cho moi tool (configurable)
- Report Editor: Tab giua cac fields, Ctrl+Enter de finalize
- Focus visible: Ring xanh duong 2px (outline-offset 2px)
- Skip navigation link cho worklist va viewer

**Screen Reader:**
- Worklist table: `role="grid"`, row headers, col headers, aria-sort
- Status changes: `aria-live="polite"` cho status update, `aria-live="assertive"` cho critical
- DICOM Viewer: Thong bao slice number, W/L values, tool active
- Forms: Label linked, error descriptions linked (aria-describedby), required fields marked

**Motion & Animation:**
- `prefers-reduced-motion: reduce`:
  - STAT row pulse -> static red border (khong nhap nhay)
  - Critical finding modal pulse -> static red border
  - New row slide-in -> instant appear
  - Am thanh canh bao van giu (khong anh huong boi motion setting)

**Touch Targets:**
- Minimum 48px x 48px cho tat ca interactive elements
- Worklist action buttons: 48px height
- Viewer toolbar buttons: 48px x 48px
- Filter dropdowns: 48px height

**Text Scaling:**
- Ho tro zoom 200% ma khong mat chuc nang
- Layout chuyen tu multi-column sang single-column tai zoom 150%+
- Worklist: chuyen tu table sang card list tai zoom 150%+

---

## 11. Vietnamese Localization

### 11.1 Ten ky thuat chup (Modality Names)

| Ma DICOM | Tieng Anh | Tieng Viet | Viet tat VN |
|----------|-----------|------------|-------------|
| CR | Computed Radiography | X-quang ky thuat so (CR) | X-quang |
| DX | Digital Radiography | X-quang ky thuat so (DR) | X-quang |
| CT | Computed Tomography | Cat lop vi tinh | CT |
| MR | Magnetic Resonance Imaging | Cong huong tu | MRI |
| US | Ultrasound | Sieu am | SA |
| MG | Mammography | Chup tuyen vu | Chup vu |
| RF | Radio Fluoroscopy | Chieu X-quang | Chieu XQ |
| XA | X-Ray Angiography | Chup mach so hoa xoa nen | DSA |
| NM | Nuclear Medicine | Y hoc hat nhan | YHHN |
| PT | Positron Emission Tomography | Chup cat lop phong xa positron | PET |

### 11.2 Vung giai phau (Body Site — Common)

| Tieng Anh | Tieng Viet | SNOMED CT Code |
|-----------|------------|----------------|
| Chest | Nguc | 51185008 |
| Abdomen | Bung | 818983003 |
| Head / Brain | Dau / So nao | 12738006 |
| Cervical spine | Cot song co | 122494005 |
| Thoracic spine | Cot song nguc | 122495006 |
| Lumbar spine | Cot song that lung | 122496007 |
| Pelvis | Chau hong | 12921003 |
| Shoulder | Vai | 16982005 |
| Knee | Goi | 72696002 |
| Hand | Ban tay | 85562004 |
| Foot | Ban chan | 56459004 |
| Hip | Hong | 24136001 |
| Breast | Tuyen vu | 76752008 |
| Liver | Gan | 10200004 |
| Kidney | Than | 64033007 |
| Heart | Tim | 80891009 |

### 11.3 Trang thai chi dinh va bao cao

| Trang thai EN | Trang thai VN | Ghi chu |
|---------------|---------------|---------|
| DRAFT | Nhap | Chi dinh/bao cao dang soan |
| ACTIVE | Da gui | Chi dinh da gui den phong CDHA |
| ACCEPTED | Da nhan | Ky thuat vien da nhan |
| IN_PROGRESS | Dang thuc hien | Dang chup |
| COMPLETED | Da hoan thanh | Chup xong, cho doc |
| REPORTED | Da tra ket qua | Co bao cao chinh thuc |
| CANCELLED | Da huy | Chi dinh bi huy |
| PRELIMINARY | Ket qua so bo | Bao cao chua duyet chinh thuc |
| FINAL | Chinh thuc | Bao cao da ky va duyet |
| AMENDED | Da sua doi | Bao cao da sua sau khi FINAL |

### 11.4 Mau bao cao (Report Templates — Vi du)

**Mau X-quang Nguc thang (XQ Nguc PA):**

```
MO TA:
- Bong tim: [binh thuong / to / khong to]
- Chi so tim nguc: [gia tri]
- Phe truong hai ben: [sang / mo / co dam / tran dich]
- Nut roi: [khong thay / co, vi tri: ...]
- Goc suon hoanh: [nhon / tu]
- Trung that: [binh thuong / lech / gian rong]
- Xuong suon: [binh thuong / gay / ...]
- Cac hinh anh khac: [...]

KET LUAN:
[Ket luan tong hop]
```

**Mau CT So nao khong can quang:**

```
MO TA:
- Nhu mo nao: [binh thuong / co ton thuong: vi tri, kich thuoc, tinh chat]
- He thong nao that: [binh thuong / gian rong / bi day]
- Duong giua: [can / lech: huong, muc do]
- Be nao: [binh thuong / ...]
- Xuong so: [binh thuong / gay / ...]
- Cac cau truc khac: [...]

KET LUAN:
[Ket luan tong hop]
```

**Mau Sieu am Bung tong quat:**

```
MO TA:
- Gan: Kich thuoc [binh thuong/to/nho], nhu mo [dong nhat/khong dong nhat], [co/khong co] ton thuong dang occupying.
- Tui mat: [binh thuong/viem/co soi: kich thuoc, so luong], ong mat chu [khong gian].
- Tuy: [binh thuong/...].
- Lach: [binh thuong/to/...].
- Than 2 ben: [binh thuong/co soi/gian dai be/...]. Than phai: [x]mm. Than trai: [x]mm.
- Bang quang: [binh thuong/...].
- Dich o bung: [khong co / co: vi tri, luong].

KET LUAN:
[Ket luan tong hop]
```

### 11.5 Danh muc Critical Findings (Vietnamese)

| Ma | Tieng Viet | Tieng Anh |
|----|------------|-----------|
| CF-01 | Xuat huyet noi so | Intracranial hemorrhage |
| CF-02 | Tran khi mang phoi | Pneumothorax |
| CF-03 | Phinh dong mach chu | Aortic aneurysm |
| CF-04 | Gay xuong co di lech | Displaced fracture |
| CF-05 | Tac mach phoi | Pulmonary embolism |
| CF-06 | Khoi u nghi ung thu | Suspected malignancy |
| CF-07 | Ap xe | Abscess |
| CF-08 | Tac ruot | Bowel obstruction |
| CF-09 | Tran dich mang phoi luong nhieu | Large pleural effusion |
| CF-10 | Nhoi mau nao | Cerebral infarction |
| CF-11 | Boc tach dong mach chu | Aortic dissection |
| CF-12 | Tran dich mang ngoai tim | Pericardial effusion |

### 11.6 i18n Implementation

Su dung `next-intl` voi namespace `imaging`:

```
/messages/
  vi/
    imaging.json      — Tat ca label, placeholder, message tieng Viet
  en/
    imaging.json      — Ban tieng Anh
```

**Quy tac:**
- Mac dinh: Tieng Viet (vi la EMR cho benh vien Viet Nam)
- Chuyen doi ngon ngu: User settings, ap dung ngay lap tuc
- Noi dung y khoa (ten dich vu, template bao cao): dung tieng Viet
- Ma ky thuat (DICOM tags, AE Title, ICD-10 code): giu nguyen tieng Anh/quoc te
- So lieu (ngay thang, tien te): theo locale Viet Nam (dd/mm/yyyy, VND)

---

## 12. Design Tokens Summary

### 12.1 Module-Specific Spacing

```css
/* Worklist row */
--worklist-row-height: 56px;        /* Du cao cho 2 dong text + padding */
--worklist-row-padding: 12px 16px;
--worklist-priority-stripe: 4px;    /* Border-left width cho priority indicator */

/* Reporting workspace */
--report-panel-min-width: 360px;
--report-panel-max-width: 600px;
--viewer-panel-min-width: 480px;
--divider-width: 8px;               /* Resizable divider grab area */
--divider-handle: 48px;             /* Handle height */

/* Thumbnail grid */
--thumbnail-sm: 80px;
--thumbnail-md: 120px;
--thumbnail-lg: 160px;
--thumbnail-gap: 8px;
--thumbnail-border-radius: 4px;

/* DICOM Viewer */
--viewer-toolbar-height: 48px;
--viewer-sidebar-width: 240px;
--viewer-overlay-font-size: 13px;
```

### 12.2 Z-Index Hierarchy

```css
--z-worklist-header: 10;            /* Sticky filter bar */
--z-viewer-toolbar: 20;             /* Viewer toolbar */
--z-viewer-overlay: 30;             /* DICOM text overlays */
--z-report-panel: 40;               /* Report editor (tren viewer sidebar) */
--z-divider: 50;                    /* Resizable divider */
--z-patient-banner: 100;            /* Patient banner (luon tren cung) */
--z-dialog: 200;                    /* Dialogs, modals */
--z-critical-alert: 300;            /* Critical finding modal (tren tat ca) */
--z-toast: 250;                     /* Toast notifications */
```

### 12.3 Animation Tokens

```css
/* STAT priority pulse */
@keyframes stat-pulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(220, 38, 38, 0.4); }
  50% { box-shadow: 0 0 0 4px rgba(220, 38, 38, 0); }
}
--animation-stat-pulse: stat-pulse 2s ease-in-out infinite;

/* Critical finding alert pulse */
@keyframes critical-pulse {
  0%, 100% { border-color: #DC2626; }
  50% { border-color: #FCA5A5; }
}
--animation-critical-pulse: critical-pulse 1.5s ease-in-out infinite;

/* New worklist row slide-in */
@keyframes row-slide-in {
  from { opacity: 0; transform: translateY(-20px); }
  to { opacity: 1; transform: translateY(0); }
}
--animation-row-enter: row-slide-in 300ms ease-out;

/* Reduced motion override */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## 13. Usability Testing Plan

### 13.1 Test Scenarios

| # | Scenario | Persona | Tieu chi thanh cong | Thoi gian muc tieu |
|---|----------|---------|---------------------|---------------------|
| T01 | Chi dinh CT So nao co can quang cho benh nhan nu 30 tuoi | Bac si LS | Hoan thanh chi dinh, xac nhan thai ky, gui thanh cong | <= 60 giay |
| T02 | Chi dinh X-quang Nguc cho benh nhan co di ung can quang | Bac si LS | Canh bao di ung hien thi, bac si acknowledge, gui | <= 45 giay |
| T03 | Nhan chi dinh STAT tu worklist, xac nhan benh nhan | KTV | Tim duoc chi dinh STAT, nhan, xac nhan danh tinh | <= 30 giay |
| T04 | Hoan thanh chup CT va ghi nhan thong so | KTV | Nhap DLP, CTDIvol, xac nhan PACS nhan hinh | <= 90 giay |
| T05 | Doc X-quang nguc binh thuong voi template va macro | BS CDHA | Mo viewer, chon template, dung macro .bt, ky tra KQ | <= 120 giay |
| T06 | Doc CT so nao bat thuong, tao critical finding | BS CDHA | Doc, viet bao cao, bat critical finding, gui canh bao | <= 180 giay |
| T07 | Xem ket qua CDHA trong encounter | Bac si LS | Tim duoc ket qua, doc bao cao, mo hinh anh | <= 15 giay |
| T08 | Acknowledge critical finding alert | Bac si LS | Nhan alert, doc, xac nhan, xem bao cao | <= 20 giay |
| T09 | So sanh 2 CT so nao cua cung benh nhan | BS CDHA | Chon 2 study, mo comparison, sync scroll | <= 30 giay |
| T10 | Cau hinh may chup moi va test DICOM | Admin | Nhap thong tin, test ket noi, luu thanh cong | <= 120 giay |

### 13.2 Metrrics do luong

| Metric | Muc tieu | Cach do |
|--------|----------|---------|
| SUS Score (System Usability Scale) | >= 75 | Khao sat sau usability test |
| Task Completion Rate | >= 95% | Quan sat nguoi dung hoan thanh task |
| Error Rate (chi dinh CDHA) | < 2% | So chi dinh phai sua / tong chi dinh |
| Critical Finding Acknowledge Time | < 5 phut | Tu luc gui den luc acknowledge |
| Time to First Useful Image (DICOM) | < 5 giay (CT/MRI) | Do tu click den hien hinh anh dau |
| Reporting Time (X-quang binh thuong) | < 2 phut | Tu mo case den ky tra ket qua |
| Alert Override Rate | < 20% | So canh bao bi override / tong canh bao |
| WCAG AA Compliance | 100% | Automated scan (axe-core) + manual check |

### 13.3 Phuong phap test

1. **Moderated usability test**: 5-8 nguoi moi persona, quan sat truc tiep
2. **Think-aloud protocol**: Nguoi dung noi y nghi khi thuc hien task
3. **Eye tracking** (neu co): Do visual attention tren worklist, viewer, report
4. **A/B testing**: So sanh layout worklist (table vs card), macro trigger (`.` vs `//`)
5. **Accessibility audit**: axe-core automated scan + manual JAWS/NVDA testing
6. **Performance testing**: Lighthouse, DICOM load time voi dataset thuc te

---

## 14. Handoff Notes

### 14.1 Cho Frontend Team

- Su dung OHIF Viewer (https://ohif.org/) hoac Cornerstone.js (https://www.cornerstonejs.org/) lam DICOM rendering engine
- OHIF co san tich hop DICOMweb — customize branding va auth layer
- Report Editor su dung TipTap (https://tiptap.dev/) — ho tro collaborative editing, macro plugin
- Worklist realtime: WebSocket subscription, fallback polling 30s
- Critical Finding modal: z-index cao nhat (300), khong dismiss duoc
- Dark mode cho Viewer la mac dinh — phan con lai theo user preference

### 14.2 Cho QA Team

- Test WCAG AA voi axe-core tren tat ca man hinh
- Test keyboard navigation: worklist, viewer toolbar, report editor
- Test screen reader (NVDA/JAWS): worklist, status changes, critical alerts
- Test responsive: worklist tren tablet 768px, xem ket qua tren mobile 375px
- Test patient safety: di ung, thai ky, wrong-patient, critical finding escalation
- Test performance: DICOM load < 3s (CR), < 5s first image (CT 500 slices)

### 14.3 Cho BA Team

- UX phat hien gap: F6-12 chua dinh nghia ro danh muc critical findings — can BA bo sung danh muc day du voi ma tham chieu
- UX goi y: F6-03 nen them tinh nang "Transfer chi dinh" khi may chup ban -> chuyen sang may khac
- UX goi y: F6-04 nen ho tro "Addendum" (them noi dung moi vao bao cao FINAL ma khong thay doi noi dung cu) ngoai AMENDED

---

> **Ghi chu**: Tai lieu nay la phien ban 1.0. Moi thay doi se duoc cap nhat va version tang. Thiet ke dua tren tai lieu BA Module 06 phien ban 1.0 (2026-03-17). Moi quyet dinh thiet ke uu tien patient safety va clinical efficiency.
