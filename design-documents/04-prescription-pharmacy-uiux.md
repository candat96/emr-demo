# Module 04: Don thuoc & Duoc — UX Design Specification

## Lich su thay doi

| Phien ban | Ngay | Tac gia | Mo ta |
|-----------|------|---------|-------|
| 1.0 | 2026-03-17 | UX-EMR Agent | Tao tai lieu ban dau |

---

## 1. Design System — Pharmacy-Specific Tokens

### 1.1 Ke thua Design System chung

Module nay ke thua toan bo design tokens tu Design System Foundation (xem `01-patient-administration-uiux.md` Section 1):
- Color palette (primary, neutral, alert, status)
- Typography (Inter + JetBrains Mono)
- Spacing system (4px base unit)
- Shadow, border-radius, transitions
- Dark mode tokens

### 1.2 Pharmacy-Specific Color Tokens

```css
/* === DRUG INTERACTION SEVERITY === */
/* 4 muc do tuong tac thuoc — PATIENT SAFETY CRITICAL
   Moi muc do co mau rieng biet, KHONG duoc nham lan.
   Quy dinh tu BA: BR-DDI-002 */

/* Critical — Chong chi dinh tuyet doi. BLOCK, khong cho bo qua */
--drug-interaction-critical: #991B1B;
--drug-interaction-critical-bg: #FEF2F2;
--drug-interaction-critical-border: #FCA5A5;
--drug-interaction-critical-icon: #DC2626;

/* Major — Tuong tac nghiem trong. Yeu cau ly do >= 20 ky tu */
--drug-interaction-major: #9A3412;
--drug-interaction-major-bg: #FFF7ED;
--drug-interaction-major-border: #FDBA74;
--drug-interaction-major-icon: #EA580C;

/* Moderate — Tuong tac trung binh. Xac nhan "Da biet" */
--drug-interaction-moderate: #854D0E;
--drug-interaction-moderate-bg: #FEFCE8;
--drug-interaction-moderate-border: #FDE047;
--drug-interaction-moderate-icon: #CA8A04;

/* Minor — Tuong tac nhe. Hien thi thong tin, khong can hanh dong */
--drug-interaction-minor: #1E40AF;
--drug-interaction-minor-bg: #EFF6FF;
--drug-interaction-minor-border: #93C5FD;
--drug-interaction-minor-icon: #3B82F6;

/* === DRUG ALLERGY SEVERITY === */
/* 4 muc do di ung — BA: BR-ALG-004 */

/* Anaphylaxis/Severe — BLOCK tuyet doi */
--allergy-severe: #991B1B;
--allergy-severe-bg: #FEF2F2;
--allergy-severe-border: #FCA5A5;

/* Moderate — Phat ban, phu. Canh bao manh */
--allergy-moderate: #9A3412;
--allergy-moderate-bg: #FFF7ED;
--allergy-moderate-border: #FDBA74;

/* Mild — Buon non, dau dau */
--allergy-mild: #854D0E;
--allergy-mild-bg: #FEFCE8;
--allergy-mild-border: #FDE047;

/* Intolerance — Khong dung nap */
--allergy-intolerance: #1E40AF;
--allergy-intolerance-bg: #EFF6FF;
--allergy-intolerance-border: #93C5FD;

/* === DOSAGE INDICATOR === */
--dosage-within-range: #16A34A;       /* Lieu trong khoang cho phep */
--dosage-within-range-bg: #F0FDF4;
--dosage-over-max: #DC2626;           /* Vuot lieu toi da — DO */
--dosage-over-max-bg: #FEF2F2;
--dosage-sub-therapeutic: #CA8A04;    /* Duoi lieu toi thieu — VANG */
--dosage-sub-therapeutic-bg: #FEFCE8;
--dosage-adjusted: #2563EB;           /* Da dieu chinh (than/gan/tuoi) */
--dosage-adjusted-bg: #EFF6FF;

/* === PRESCRIPTION STATUS === */
--rx-status-draft: #94A3B8;
--rx-status-draft-bg: #F8FAFC;
--rx-status-active: #2563EB;
--rx-status-active-bg: #EFF6FF;
--rx-status-on-hold: #CA8A04;
--rx-status-on-hold-bg: #FEFCE8;
--rx-status-completed: #16A34A;
--rx-status-completed-bg: #F0FDF4;
--rx-status-cancelled: #DC2626;
--rx-status-cancelled-bg: #FEF2F2;

/* === PRESCRIPTION TYPE === */
--rx-type-normal: #2563EB;
--rx-type-normal-bg: #EFF6FF;
--rx-type-narcotic: #DC2626;          /* Gay nghien — DO dam */
--rx-type-narcotic-bg: #FEF2F2;
--rx-type-narcotic-border: #FCA5A5;
--rx-type-psychotropic: #7C3AED;      /* Huong than — TIM */
--rx-type-psychotropic-bg: #F5F3FF;
--rx-type-psychotropic-border: #C4B5FD;

/* === PHARMACY QUEUE STATUS === */
--queue-waiting: #CA8A04;
--queue-waiting-bg: #FEFCE8;
--queue-in-progress: #2563EB;
--queue-in-progress-bg: #EFF6FF;
--queue-ready: #16A34A;
--queue-ready-bg: #F0FDF4;
--queue-dispensed: #6B7280;
--queue-dispensed-bg: #F9FAFB;

/* === REVIEW STATUS === */
--review-pending: #CA8A04;
--review-approved: #16A34A;
--review-rejected: #DC2626;
--review-change-requested: #EA580C;

/* === INVENTORY STATUS === */
--stock-available: #16A34A;
--stock-low: #CA8A04;
--stock-out: #DC2626;
--stock-expiring: #EA580C;

/* === BHYT INDICATOR === */
--bhyt-covered: #16A34A;              /* Thuoc BHYT chi tra */
--bhyt-covered-bg: #F0FDF4;
--bhyt-partial: #CA8A04;              /* BHYT chi tra mot phan */
--bhyt-partial-bg: #FEFCE8;
--bhyt-not-covered: #6B7280;          /* Ngoai BHYT */
--bhyt-not-covered-bg: #F9FAFB;

/* === BARCODE SCAN STATUS === */
--scan-success: #16A34A;
--scan-success-bg: #F0FDF4;
--scan-mismatch: #DC2626;             /* Khong khop — CANH BAO DO */
--scan-mismatch-bg: #FEF2F2;
--scan-pending: #94A3B8;
```

### 1.3 Typography bo sung cho Duoc

| Muc dich | Size | Weight | Font | Ghi chu |
|----------|------|--------|------|---------|
| Ten thuoc (generic/INN) | text-base (16px) | semibold (600) | Inter | Ten goc quoc te |
| Ten thuoc (thuong mai) | text-sm (14px) | normal (400) | Inter | Hien thi kem ten goc |
| Ham luong | text-sm (14px) | medium (500) | JetBrains Mono | Can chinh xac |
| Lieu dung | text-base (16px) | medium (500) | Inter | Noi bat de doc nhanh |
| Ma ATC | text-xs (12px) | medium (500) | JetBrains Mono | Ma phan loai |
| Ma don thuoc (RX-xxxx) | text-sm (14px) | medium (500) | JetBrains Mono | Ma tham chieu |
| Canh bao tuong tac | text-base (16px) | semibold (600) | Inter | Noi bat |
| So luong thuoc | text-lg (18px) | bold (700) | JetBrains Mono | De doc khi cap phat |
| Huong dan su dung | text-base (16px) | normal (400) | Inter | In tren don |

### 1.4 Iconography cho Duoc

| Icon | Muc dich | Color token |
|------|----------|-------------|
| `AlertTriangle` (filled) | Tuong tac thuoc Critical/Major | --drug-interaction-critical-icon |
| `AlertTriangle` (outline) | Tuong tac thuoc Moderate | --drug-interaction-moderate-icon |
| `Info` (circle) | Tuong tac thuoc Minor | --drug-interaction-minor-icon |
| `ShieldAlert` | Di ung thuoc | --allergy-severe |
| `Pill` | Thuoc / don thuoc | --color-primary-600 |
| `Syringe` | Thuoc tiem | --color-primary-600 |
| `Droplets` | Thuoc nuoc / siro | --color-primary-600 |
| `Scan` | Quet barcode | --color-primary-600 |
| `Clock` | Hang doi nha thuoc | --queue-waiting |
| `CheckCircle` | Da duyet / Da cap phat | --review-approved |
| `XCircle` | Tu choi / Huy | --review-rejected |
| `RefreshCw` | Ke don tiep (refill) | --color-primary-600 |
| `FileText` | In don thuoc | --color-neutral-600 |
| `Lock` | Thuoc kiem soat | --rx-type-narcotic |
| `Package` | Ton kho | --color-neutral-600 |
| `TrendingDown` | Ton kho thap | --stock-low |
| `Calculator` | Tinh lieu | --color-primary-600 |

---

## 2. User Personas

### 2.1 Persona: Bac si Ke don (Prescribing Doctor)

**Demographics**
- Tuoi: 30-55
- Kinh nghiem: 5-25 nam
- Tech proficiency: Trung binh
- Thiet bi chinh: Desktop workstation (phong kham), tablet (di buong)

**Context su dung**
- Kham 30-50 benh nhan/ngay (ngoai tru), 10-20 benh nhan/ngay (noi tru)
- Thoi gian ke don trung binh: 2-5 phut/don (muc tieu: < 60 giay voi template)
- Ke don TRONG context cua encounter (khong tach roi)
- Thuong ke lai don cu cho benh nhan man tinh (refill)
- Can xem nhanh: di ung, thuoc dang dung, tien su, ket qua XN

**Pain Points**
- Nhap lieu thuoc mat thoi gian: phai go ten thuoc, lieu, cach dung
- Qua nhieu canh bao vo nghia (alert fatigue) -> bo qua ca canh bao quan trong
- Khong biet thuoc het ton kho cho den khi duoc si goi lai
- Chuyen doi giua man hinh kham va man hinh ke don -> mat context
- Khong nho lieu chinh xac cho nhi khoa, benh nhan suy than

**Needs**
- Tim thuoc nhanh bang ten Viet, ten goc, hoat chat, ma ATC
- Ke don trong <= 3 clicks voi template co san
- Chi hien thi canh bao thuc su quan trong (phan tang dung muc do)
- Xem ton kho real-time ngay khi ke don
- Tu dong tinh lieu cho nhi khoa / benh nhan dac biet
- Ke don tiep (refill) chi 1 click cho benh nhan man tinh

**Key Scenarios**
1. Ke don moi tu encounter dang mo
2. Su dung template cho benh thuong gap (viem hong, tang huyet ap)
3. Ke don tiep cho benh nhan dai thao duong tai kham
4. Xu ly canh bao tuong tac thuoc Major
5. Ke don thuoc gay nghien (mau rieng)

---

### 2.2 Persona: Duoc si Cap phat (Dispensing Pharmacist)

**Demographics**
- Tuoi: 25-50
- Kinh nghiem: 3-20 nam
- Tech proficiency: Trung binh - Kha
- Thiet bi chinh: Desktop workstation (quay phat thuoc), tablet (kiem tra kho)

**Context su dung**
- Xu ly 100-300 don thuoc/ngay (phong kham lon)
- Lam viec theo ca (sang/chieu/toi)
- Moi truong ap luc: benh nhan cho dong, nhieu don cung luc
- Kiem tra + duyet + chuan bi + phat thuoc + tu van

**Pain Points**
- Hang doi don thuoc qua dai, khong biet don nao uu tien
- Kiem tra tuong tac thuoc mat thoi gian (he thong da kiem tra nhung can re-verify)
- Thuoc het kho phai lien he bac si de xuat thay the -> mat thoi gian
- Quet barcode cham hoac khong nhan
- Ghi so thuoc kiem soat thu cong

**Needs**
- Hang doi don thuoc ro rang, uu tien hien thi (stat > urgent > routine)
- Duyet don nhanh: 1 man hinh thay het thong tin can thiet
- Quet barcode nhanh va chinh xac
- De xuat thuoc thay the khi het hang (auto-suggest)
- Giao dien cap phat toi gian, toi uu cho toc do
- Dashboard so luong don cho/da xu ly

**Key Scenarios**
1. Mo ca: xem hang doi don thuoc moi
2. Duyet don: kiem tra, phe duyet hoac tu choi
3. Chuan bi thuoc: quet barcode xac nhan tung thuoc
4. Phat thuoc: xac nhan phat, in phieu/nhan
5. Xu ly don thuoc gay nghien (quy trinh rieng)
6. Thuoc het kho: de xuat thay the

---

### 2.3 Persona: Dieu duong Theo doi thuoc (Medication Nurse)

**Demographics**
- Tuoi: 23-45
- Kinh nghiem: 1-15 nam
- Tech proficiency: Trung binh
- Thiet bi chinh: Tablet (di buong), mobile (kiem tra nhanh)

**Context su dung**
- Quan ly 5-10 benh nhan noi tru/ca
- Thuc hien y lenh thuoc theo gio (MAR — Medication Administration Record)
- Kiem tra 5 dung: dung benh nhan, dung thuoc, dung lieu, dung duong dung, dung thoi gian
- Bao cao bac si khi co bat thuong

**Pain Points**
- Nhieu benh nhan, nhieu thuoc, de nham lan
- Man hinh nho (tablet) kho doc thong tin thuoc
- Khong biet don thuoc da thay doi (bac si sua ma khong thong bao)
- Ghi nhan viec cho thuoc mat thoi gian

**Needs**
- Danh sach thuoc can cho theo gio (timeline view)
- Xac nhan cho thuoc nhanh (1-2 tap)
- Canh bao khi sai benh nhan / sai thuoc / sai lieu
- Thong bao realtime khi don thuoc thay doi
- Giao dien touch-friendly cho tablet, doc duoc voi gang tay

**Key Scenarios**
1. Xem lich cho thuoc dau ca
2. Cho thuoc theo gio: xac nhan 5 dung
3. Ghi nhan benh nhan tu choi thuoc / nom
4. Bao cao bac si khi co phan ung bat thuong

---

## 3. Layout Architecture

### 3.1 Prescription Workspace (Bac si Ke don)

```
+------------------------------------------------------------------+
| Patient Banner (sticky)                                           |
| [Ten BN] [Tuoi/Gioi] [Ma BN] [Di ung: !!!] [Chan doan] [Khoa]  |
+------------------------------------------------------------------+
| Encounter Tabs: [SOAP] [Don thuoc*] [XN] [CDHA] [Thu thuat]     |
+------------------------------------------------------------------+
|                          |                                        |
|  PRESCRIPTION EDITOR     |  CLINICAL CONTEXT PANEL               |
|  (60% width)             |  (40% width)                          |
|                          |                                        |
|  [Tim thuoc...] [Mau don]|  Tabs:                                |
|                          |  [Thuoc dang dung] [Di ung]           |
|  +--------------------+  |  [Lich su don] [BHYT]                 |
|  | Danh sach thuoc    |  |                                        |
|  | trong don hien tai |  |  +--------------------------------+   |
|  | (drag to reorder)  |  |  | Noi dung tab dang chon         |   |
|  |                    |  |  | - Thuoc dang dung: danh sach    |   |
|  | Thuoc 1 [x]        |  |  | - Di ung: danh sach + severity  |   |
|  | Thuoc 2 [x]        |  |  | - Lich su: timeline don cu      |   |
|  | Thuoc 3 [x]        |  |  | - BHYT: trang thai the          |   |
|  +--------------------+  |  +--------------------------------+   |
|                          |                                        |
|  [Ghi chu don thuoc]     |                                        |
|                          |                                        |
|  +--------------------+  |  +--------------------------------+   |
|  | SAFETY ALERTS      |  |  | DOSAGE CALCULATOR              |   |
|  | (hien thi khi co)  |  |  | (hien thi khi chon thuoc)      |   |
|  | Tuong tac: ...     |  |  | Can nang: 70kg                 |   |
|  | Di ung: ...        |  |  | Lieu de xuat: 500mg x 3        |   |
|  +--------------------+  |  | Khoang cho phep: 250-750mg     |   |
|                          |  +--------------------------------+   |
|  [Luu nhap] [Gui don]   |                                        |
+------------------------------------------------------------------+
```

**Dac diem chinh:**
- Patient Banner luon sticky o top — hien thi di ung noi bat (do) neu co
- Prescription Editor nam trong tab "Don thuoc" cua encounter workspace (Module 03)
- Layout 2 cot: 60/40 tren desktop, full-width stack tren tablet
- Clinical Context Panel o ben phai de bac si tham khao ma khong roi man hinh ke don
- Safety Alerts hien thi NGAY trong khu vuc ke don, khong bi an di
- Dosage Calculator tu dong hien thi khi bac si chon thuoc va nhap lieu

### 3.2 Pharmacy Dispensing Layout (Duoc si Cap phat)

```
+------------------------------------------------------------------+
| Pharmacy Navbar: [Hang doi] [Don dang xu ly] [Ton kho] [Bao cao] |
+------------------------------------------------------------------+
|                    |                                               |
|  PRESCRIPTION      |  DISPENSING WORKSPACE                        |
|  QUEUE             |  (70% width)                                 |
|  (30% width)       |                                               |
|                    |  +---------------------------------------+   |
|  Bo loc:           |  | Thong tin don thuoc                    |   |
|  [Tat ca] [Cho     |  | BN: Nguyen Van A | BS: Tran Thi B     |   |
|   duyet] [Da duyet]|  | Chan doan: J06.9 | Loai: Thuong        |   |
|  [Uu tien]         |  +---------------------------------------+   |
|                    |                                               |
|  +-------------+   |  +---------------------------------------+   |
|  | RX-001 STAT |   |  | DANH SACH THUOC                       |   |
|  | Nguyen V.A  |   |  | # | Thuoc | Lieu | SL | Barcode | V   |   |
|  | 3 thuoc     |   |  | 1 | Amox  | 500  | 21 | [Scan]  | [ ] |   |
|  | 2 phut ago  |   |  | 2 | Para  | 500  | 15 | [Scan]  | [ ] |   |
|  +-------------+   |  +---------------------------------------+   |
|  | RX-002      |   |                                               |
|  | Tran T.B    |   |  +---------------------------------------+   |
|  | 5 thuoc     |   |  | SAFETY PANEL (neu co canh bao)         |   |
|  | 5 phut ago  |   |  +---------------------------------------+   |
|  +-------------+   |                                               |
|  | RX-003      |   |  HANH DONG:                                  |
|  | Le V.C      |   |  [Duyet] [Tu choi] [Yeu cau sua]            |
|  | ...         |   |  [Xac nhan cap phat] [In nhan]               |
|  +-------------+   |                                               |
+------------------------------------------------------------------+
```

**Dac diem chinh:**
- Prescription Queue o ben trai: danh sach don cho xu ly, sap xep theo priority + FIFO
- Don STAT/Urgent hien thi noi bat (vien do/cam) va len dau danh sach
- Don thuoc gay nghien/huong than co icon Lock va border mau rieng
- Dispensing Workspace o ben phai: chi tiet don dang xu ly
- Barcode scan tich hop tren tung dong thuoc
- Safety Panel chi hien khi co canh bao (khong chiem cho thuong xuyen)

### 3.3 Responsive Strategy

| Breakpoint | Layout | Su dung |
|------------|--------|---------|
| Desktop >= 1280px | 2-column (60/40 hoac 30/70) | Workstation phong kham, quay thuoc |
| Tablet 768-1279px | Single column, collapsible sidebar | Di buong, bedside |
| Mobile < 768px | Single column, bottom nav | Xem nhanh, approve/reject |

**Tablet (Prescription Editor):**
- Chuyen sang single column: Editor full-width, Context Panel chuyen thanh bottom sheet (keo len)
- Drug search su dung full-width dropdown
- Safety alerts hien thi dang banner o top

**Tablet (Pharmacy Dispensing):**
- Queue chuyen thanh top carousel hoac collapsible drawer
- Dispensing workspace full-width
- Barcode scan su dung camera tablet

**Mobile (Chi xem va hanh dong nhanh):**
- Xem danh sach don thuoc
- Approve/Reject don (duoc si)
- Xem canh bao tuong tac
- KHONG ke don tren mobile (qua phuc tap, de sai)

---

## 4. Screen Inventory

### 4.1 Danh sach man hinh — MVP (15 features)

| # | Man hinh | Route | Actor | Feature |
|---|----------|-------|-------|---------|
| S01 | Prescription Editor | /encounters/:id/prescription | Doctor | F4-01 |
| S02 | Drug Search Modal | (overlay trong S01) | Doctor | F4-01 |
| S03 | Drug Interaction Alert Dialog | (dialog trong S01) | Doctor | F4-04 |
| S04 | Drug Allergy Alert Dialog | (dialog trong S01) | Doctor | F4-05 |
| S05 | Dosage Calculator Panel | (panel trong S01) | Doctor | F4-03 |
| S06 | Prescription Template Picker | (overlay trong S01) | Doctor | F4-06 |
| S07 | Prescription Refill Dialog | (dialog trong S01) | Doctor | F4-07 |
| S08 | Cancel Prescription Dialog | (dialog) | Doctor, Pharmacist | F4-08 |
| S09 | Prescription Print Preview | /prescriptions/:id/print | Doctor, Pharmacist | F4-20 |
| S10 | Pharmacy Queue | /pharmacy/queue | Pharmacist | F4-12 |
| S11 | Pharmacist Review Screen | /pharmacy/prescriptions/:id | Pharmacist | F4-09 |
| S12 | Dispensing Screen | /pharmacy/dispensing/:id | Pharmacist | F4-15 |
| S13 | Medication History | /patients/:id/medications | Doctor, Pharmacist | F4-10 |
| S14 | Medication Catalog Management | /admin/medications | Admin, Pharmacist | F4-02 |
| S15 | Formulary Management | /admin/formulary | Admin, Pharmacist(Mgr) | F4-25 |
| S16 | Inventory Status Panel | (panel trong S01, S11) | Doctor, Pharmacist | F4-13 |

### 4.2 Danh sach man hinh — Post-MVP

| # | Man hinh | Feature | Phase |
|---|----------|---------|-------|
| S17 | Barcode Scanning Screen | F4-14 | Phase 4 |
| S18 | Drug Substitution Dialog | F4-16 | Phase 4 |
| S19 | Controlled Substance Management | F4-19 | Phase 4 |
| S20 | Digital Signature Dialog | F4-21 | Phase 4 |
| S21 | BHYT Drug Verification Panel | F4-26 | Phase 4 |
| S22 | Expiry Date Alert Dashboard | F4-28 | Phase 4 |
| S23 | Batch Tracking Screen | F4-29 | Phase 4 |
| S24 | Stock Alert Dashboard | F4-30 | Phase 4 |
| S25 | Medication Order History | F4-40 | Phase 4 |
| S26 | Medication Adherence Dashboard | F4-11 | Phase 5 |
| S27 | Medication Reconciliation | F4-22 | Phase 5 |
| S28 | Counseling Documentation | F4-23 | Phase 5 |
| S29 | Prescription Analytics Dashboard | F4-24 | Phase 5 |
| S30 | Pharmacy KPI Dashboard | F4-33 | Phase 5 |
| S31 | Pharmacy Reports | F4-35 | Phase 5 |
| S32 | Drug Interaction Dashboard | F4-36 | Phase 5 |
| S33 | Antibiotic Stewardship Dashboard | F4-37 | Phase 5 |
| S34 | Drug Cost Analysis | F4-38 | Phase 6 |
| S35 | Patient Drug Education | F4-39 | Phase 6 |
| S36 | Medication Reminder Settings | F4-27 | Phase 6 |
| S37 | Treatment Protocols | F4-18 | Phase 5 |
| S38 | Drug Return Processing | F4-31 | Phase 5 |
| S39 | Drug Disposal Management | F4-32 | Phase 5 |

---

## 5. Wireframe Descriptions

### 5.1 S01 — Prescription Editor (Man hinh Ke don)

**Muc dich**: Man hinh chinh de bac si ke don thuoc dien tu trong context cua encounter.

**Vi tri trong he thong**: Tab "Don thuoc" trong Encounter Workspace (Module 03). Bac si chuyen sang tab nay sau khi ghi SOAP note va chan doan.

**Layout**: 2 cot (Desktop), 1 cot (Tablet/Mobile)

#### Cot trai — Prescription Form (60%)

**Khu vuc 1: Patient Context Bar** (cao 48px, background --color-neutral-50)
- Hien thi inline: Can nang: `70 kg` | Chieu cao: `170 cm` | BSA: `1.82 m2` | eGFR: `85 ml/min`
- Neu la nhi khoa (< 18 tuoi): hien thi them tuoi (thang) va can nang noi bat
- Neu co di ung: Badge do `Di ung: Penicillin, Aspirin` — click mo danh sach chi tiet
- Ly do: Bac si can thong tin nay NGAY khi ke don, khong phai tim o man hinh khac

**Khu vuc 2: Drug Search Bar** (cao 56px)
- Input field rong, placeholder: "Tim thuoc: ten thuoc, hoat chat, ma ATC..."
- Icon search o trai, keyboard shortcut `Ctrl+K` (hien thi o phai)
- Nut [Mau don] o ben phai search bar — mo Prescription Template Picker (S06)
- Khi go: debounce 300ms, goi Elasticsearch API, hien thi dropdown ket qua

**Khu vuc 3: Drug List Table** (phan lon dien tich)
- Table header: # | Ten thuoc | Ham luong | Lieu dung | Tan suat | So ngay | So luong | Ton kho | BHYT | Hanh dong
- Moi dong thuoc la 1 `PrescriptionItemRow` component (xem Section 6)
- Dong moi them: hien thi dang inline edit (khong mo form rieng — giam so buoc)
- Drag handle o cot # de sap xep thu tu
- Cot "Ton kho": hien thi so luong + mau (xanh/vang/do)
- Cot "BHYT": icon check xanh (trong BHYT) hoac dash xam (ngoai BHYT)
- Cot "Hanh dong": icon [Sua] [Xoa] [Tinh lieu]
- Footer: Tong so thuoc: X | Tong tien: XXX,XXX VND
- Khi table rong: hien thi empty state "Chua co thuoc nao. Tim thuoc o tren hoac chon Mau don"

**Khu vuc 4: Prescription Notes** (textarea, 3 dong mac dinh)
- Placeholder: "Ghi chu: loi dan, dieu kien dung, tai kham..."
- Optional, khong bat buoc

**Khu vuc 5: Safety Alerts Area** (AN khi khong co canh bao)
- Chi hien thi khi he thong phat hien van de sau khi bac si them thuoc
- Xem chi tiet o Section 8 — Patient Safety UI
- Thuoc tu: alert chay REALTIME sau moi lan them/sua thuoc (khong doi luu)

**Khu vuc 6: Action Bar** (sticky bottom, cao 64px, background white, shadow-md)
- Ben trai: [Luu nhap] (secondary button) — luu voi status `draft`
- Ben phai: [Gui don thuoc] (primary button) — trigger safety checks + luu voi status `active`
- Khi dang luu: button disabled, hien thi spinner
- Khi co loi: toast notification o goc tren phai

#### Cot phai — Clinical Context Panel (40%)

**Tab 1: Thuoc dang dung (Current Medications)** — mac dinh chon
- Danh sach thuoc benh nhan dang su dung (tu cac don truoc + tu bao cao)
- Moi dong: Ten thuoc | Lieu | Tu ngay | Nguon (co so / tu bao cao)
- Thuoc dang dung duoc dung de kiem tra tuong tac thuoc
- Icon canh bao neu thuoc trong don moi tuong tac voi thuoc dang dung

**Tab 2: Tien su Di ung (Allergies)**
- Danh sach di ung cua benh nhan (tu Module 01 — Patient)
- Moi dong: Chat gay di ung | Muc do (badge mau) | Phan ung | Ngay ghi nhan
- Muc do severe: dong toan bo co background --allergy-severe-bg
- Nut [+ Them di ung] o cuoi danh sach

**Tab 3: Lich su Don thuoc (Prescription History)**
- 10 don thuoc gan nhat
- Moi dong: Ngay | Ma don | So thuoc | BS ke | Trang thai
- Click mo chi tiet don -> co nut [Ke don tiep] de refill
- Bo loc nhanh: [Tat ca] [Dang dung] [Da hoan thanh]

**Tab 4: Thong tin BHYT**
- Trang thai the BHYT: hoat dong / het han / khong co
- Ma the, noi dang ky, ti le dong chi tra
- Ket qua: khi ke don, bac si biet thuoc nao BHYT chi tra

---

### 5.2 S02 — Drug Search Modal

**Trigger**: Click vao Drug Search Bar (S01 Khu vuc 2) hoac nhan `Ctrl+K`

**Layout**: Dropdown overlay, rong 100% cua cot trai (hoac modal 640px tren mobile)

**Thanh phan**:

**Search Input** (auto-focus khi mo)
- Go ten thuoc: ho tro tieng Viet co dau va khong dau
- Go hoat chat: Amoxicillin, Paracetamol
- Go ma ATC: J01CA04 (Amoxicillin)
- Go ten thuong mai: Augmentin, Hapacol

**Bo loc nhanh** (chip row ben duoi search)
- [Tat ca] [Trong Formulary] [BHYT] [Khang sinh] [Giam dau] [Tim mach]
- Moi chip la toggle, co the chon nhieu

**Ket qua** (list, toi da 10 ket qua, virtual scroll neu nhieu hon)
- Moi ket qua hien thi:
  ```
  +-------------------------------------------------------------+
  | [Pill icon]  Amoxicillin 500mg                    [BHYT v]  |
  |              Amoxicillin | Vien nang | Uong                  |
  |              ATC: J01CA04 | NSX: DHG Pharma                 |
  |              Ton kho: 1,250 vien  |  Gia: 2,500 VND/vien    |
  +-------------------------------------------------------------+
  ```
- Ten thuoc goc (INN) in dam, ten thuong mai in thuong ben duoi
- Ton kho: xanh (> 100), vang (10-100), do (< 10 hoac het)
- BHYT badge: check xanh neu trong danh muc
- Thuoc gay nghien: icon Lock + vien do
- Thuoc huong than: icon Lock + vien tim

**Click ket qua**: Mo inline form trong Drug List Table (S01) de nhap lieu dung:
- Lieu moi lan: [input so] [dropdown don vi: mg, ml, vien]
- Tan suat: [dropdown: 1 lan/ngay, 2 lan/ngay, 3 lan/ngay, 4 lan/ngay, khi can]
- Duong dung: [dropdown: uong, tiem TM, tiem BT, tiem duoi da, boi, nho mat, ...]
- Thoi diem dung: [dropdown: truoc an, sau an, truoc ngu, khi can, sang-trua-toi]
- So ngay dung: [input so, mac dinh = treatment_duration_days cua don]
- Cach dung (tu dong generate): "Uong 1 vien x 3 lan/ngay, sau an" — co the sua tay
- So luong: TU DONG TINH = lieu_moi_lan x so_lan/ngay x so_ngay / ham_luong_moi_don_vi
- Nut [Them vao don] — them thuoc vao danh sach

**Keyboard navigation**:
- Arrow up/down: di chuyen giua ket qua
- Enter: chon thuoc
- Escape: dong dropdown
- Tab: chuyen giua cac truong trong form lieu dung

---

### 5.3 S03 — Drug Interaction Alert Dialog (PATIENT SAFETY CRITICAL)

**Trigger**: Tu dong hien thi khi he thong phat hien tuong tac thuoc sau khi bac si them thuoc vao don.

**QUAN TRONG**: Dialog nay la man hinh an toan benh nhan quan trong nhat cua module. Thiet ke phai dam bao:
1. Bac si KHONG THE bo qua canh bao Critical
2. Bac si PHAI doc va hieu canh bao truoc khi hanh dong
3. Moi override PHAI duoc ghi nhan voi ly do

**Layout**: Modal dialog, rong 720px, khong cho dong bang click overlay (chi dong bang action buttons)

#### Header
- Background theo muc do cao nhat:
  - Critical: --drug-interaction-critical-bg, border-left 4px --drug-interaction-critical
  - Major: --drug-interaction-major-bg, border-left 4px --drug-interaction-major
  - Moderate: --drug-interaction-moderate-bg
  - Minor: --drug-interaction-minor-bg
- Icon AlertTriangle + Title: "CANH BAO TUONG TAC THUOC" (text-xl, semibold)
- Phu de: "Phat hien X tuong tac trong don thuoc"

#### Body — Danh sach tuong tac

Moi tuong tac hien thi dang card:

```
+-----------------------------------------------------------+
| [!] CRITICAL — Chong chi dinh tuyet doi                   |
| Warfarin (B01AA03) <---> Aspirin (N02BA01)                |
|                                                            |
| Mo ta: Tang nguy co xuat huyet nghiem trong khi dung dong |
| thoi Warfarin va Aspirin.                                  |
|                                                            |
| Tac dong lam sang: Tang INR, tang nguy co xuat huyet      |
| tieu hoa va noi so.                                        |
|                                                            |
| Xu tri: Chong chi dinh. PHAI chon thuoc thay the.          |
|                                                            |
| Nguon: Drugbank — Muc do bang chung: Established           |
+-----------------------------------------------------------+
```

```
+-----------------------------------------------------------+
| [!] MAJOR — Tuong tac nghiem trong                         |
| Metformin (A10BA02) <---> Contrast media (iodinated)       |
|                                                            |
| Mo ta: Nguy co nhiem toan lactic khi dung Metformin        |
| truoc/sau chup CT co can quang.                            |
|                                                            |
| Xu tri: Ngung Metformin 48h truoc va sau thu thuat.        |
|                                                            |
| Nguon: Drugbank — Muc do bang chung: Established           |
|                                                            |
| [  ] Toi da doc va hieu canh bao nay                       |
| Ly do tiep tuc: [________________________________]         |
|                  (Toi thieu 20 ky tu)                      |
+-----------------------------------------------------------+
```

#### Footer — Action Buttons

**Neu co Critical interaction:**
- Chi hien thi 1 nut: [Quay lai sua don] (primary button)
- KHONG co nut "Tiep tuc" hay "Bo qua" — bac si PHAI chon thuoc khac
- Text giai thich: "Tuong tac muc Critical khong the bo qua. Vui long chon thuoc thay the."

**Neu chi co Major interaction:**
- [Quay lai sua don] (primary button) | [Tiep tuc voi ly do] (secondary, chi bat khi da nhap ly do >= 20 ky tu va tick checkbox "Da doc")
- Counter hien thi so ky tu da nhap: "15/20 ky tu"

**Neu chi co Moderate interaction:**
- [Quay lai sua don] (secondary) | [Xac nhan da biet] (primary, chi bat khi tick checkbox)

**Neu chi co Minor interaction:**
- Hien thi inline trong S01 (khong mo dialog), dang info banner co the collapse

#### Accessibility
- Focus trap trong dialog khi mo
- Screen reader: announce muc do canh bao, ten thuoc tuong tac
- Keyboard: Tab di chuyen giua cac hanh dong, Escape KHONG dong dialog (neu co Critical/Major)
- Contrast: tat ca text dat WCAG AA 4.5:1 tren background mau

---

### 5.4 S04 — Drug Allergy Alert Dialog (PATIENT SAFETY CRITICAL)

**Trigger**: Tu dong khi he thong phat hien thuoc ke trung voi di ung cua benh nhan.

**Layout**: Modal dialog, tuong tu S03, nhung co design khac de phan biet voi tuong tac thuoc.

#### Header
- Icon ShieldAlert (khac voi AlertTriangle cua tuong tac thuoc)
- Title: "CANH BAO DI UNG THUOC"
- Mau: --allergy-severe (do dam) cho severe, --allergy-moderate (cam) cho moderate

#### Body

```
+-----------------------------------------------------------+
| [Shield!] ANAPHYLAXIS / DI UNG NANG                       |
|                                                            |
| Thuoc ke: Amoxicillin 500mg (J01CA04)                     |
| Di ung ghi nhan: Penicillin — Soc phan ve (2024-05-15)    |
|                                                            |
| Loai doi chieu: Cross-reactivity (nhom Beta-lactam)       |
|                                                            |
| KHONG DUOC ke thuoc nay. Benh nhan co tien su soc phan ve |
| voi nhom Penicillin. Amoxicillin thuoc nhom Beta-lactam   |
| co nguy co cross-reactivity cao.                           |
|                                                            |
| De xuat: Chon khang sinh nhom khac (VD: Macrolid,         |
| Fluoroquinolone) sau khi danh gia lam sang.               |
+-----------------------------------------------------------+
```

#### Footer — Action Buttons

**Anaphylaxis/Severe:**
- Chi hien thi: [Quay lai chon thuoc khac] — BLOCK tuyet doi, khong cho bo qua
- Background do nhat de nhan manh

**Moderate:**
- [Quay lai chon thuoc khac] | [Tiep tuc voi ly do] (can nhap ly do + tick xac nhan)

**Mild / Intolerance:**
- [Quay lai] | [Da biet, tiep tuc] (chi can tick xac nhan)

---

### 5.5 S05 — Dosage Calculator Panel

**Vi tri**: Panel nam o cot phai cua Prescription Editor (S01), tu dong hien thi khi bac si chon thuoc va nhap lieu.

**Layout**: Card trong Clinical Context Panel, hien thi ben duoi tabs

```
+-------------------------------------------+
| TINH LIEU DUNG              [x] Thu gon    |
+-------------------------------------------+
| Thuoc: Amoxicillin 500mg                   |
|                                            |
| Thong so benh nhan:                        |
| Can nang: [70] kg  | Tuoi: [45]           |
| eGFR: [85] ml/min  | BSA: 1.82 m2         |
|                                            |
| Lieu tieu chuan: 500mg x 3 lan/ngay       |
| Khoang cho phep: 750 - 3000 mg/ngay       |
| Lieu toi da/ngay: 3000 mg                  |
|                                            |
| +-------[=========|----]--------+          |
|  750mg        1500mg       3000mg          |
|               ^ Lieu hien tai              |
|                                            |
| Trang thai: TRONG KHOANG CHO PHEP  [v]    |
|                                            |
| So luong can: 21 vien (7 ngay x 3 lan)    |
+-------------------------------------------+
```

**Range bar visual**:
- Thanh ngang bieu dien khoang lieu cho phep
- Mau xanh: khoang binh thuong
- Mau vang: khoang canh bao (75-100% max)
- Mau do: vuot max
- Marker chi vi tri lieu hien tai cua bac si

**Truong hop dac biet:**
- **Nhi khoa**: Tu dong hien thi tinh theo mg/kg/ngay, hien thi ca lieu tieu chuan va lieu dieu chinh
- **Suy than (eGFR < 60)**: Hien thi canh bao vang "Can dieu chinh lieu theo chuc nang than" + lieu de xuat sau dieu chinh
- **Suy gan (Child-Pugh B/C)**: Tuong tu voi canh bao dieu chinh theo gan
- **Nguoi cao tuoi (>= 65)**: Hien thi ghi chu "Xem xet giam lieu cho nguoi cao tuoi"

**Hanh dong**:
- [Ap dung lieu de xuat]: tu dong dien lieu vao form ke don
- So luong duoc tinh tu dong va cap nhat realtime khi thay doi lieu/ngay

---

### 5.6 S06 — Prescription Template Picker

**Trigger**: Click nut [Mau don] tren S01

**Layout**: Side sheet (slide tu phai, rong 480px) hoac modal tren mobile

```
+-------------------------------------------+
| CHON MAU DON THUOC              [x] Dong   |
+-------------------------------------------+
| [Tim mau don: ten, chan doan ICD-10...]     |
|                                            |
| Tabs: [Cua toi] [Co so] [Thuong dung]      |
|                                            |
| +---------------------------------------+ |
| | Viem hong cap — J06.9                  | |
| | 3 thuoc | Dr. Nguyen (ca nhan)         | |
| | Amoxicillin 500mg, Paracetamol 500mg, | |
| | Dexamethason 0.5mg                      | |
| | Da dung: 45 lan                         | |
| | [Xem chi tiet] [Ap dung]               | |
| +---------------------------------------+ |
| | Tang huyet ap — I10                     | |
| | 2 thuoc | Co so (da duyet)             | |
| | Amlodipine 5mg, Losartan 50mg          | |
| | Da dung: 120 lan                        | |
| | [Xem chi tiet] [Ap dung]               | |
| +---------------------------------------+ |
|                                            |
| [+ Tao mau don moi tu don hien tai]        |
+-------------------------------------------+
```

**Hanh dong "Ap dung"**:
1. Dien tat ca thuoc tu template vao don thuoc hien tai
2. Bac si CO THE chinh sua lieu/so luong sau khi ap dung
3. He thong VAN chay kiem tra tuong tac va di ung (BR-TPL-003)
4. Hien thi toast: "Da ap dung mau don 'Viem hong cap' — 3 thuoc da them"

**Tab "Thuong dung"**: Sap xep theo usage_count giam dan — templates duoc su dung nhieu nhat len truoc

---

### 5.7 S07 — Prescription Refill Dialog

**Trigger**: Click [Ke don tiep] tu Lich su Don thuoc (S01 tab 3) hoac tu Medication History (S13)

**Layout**: Dialog 640px

```
+-----------------------------------------------------------+
| KE DON TIEP (REFILL)                           [x] Dong   |
+-----------------------------------------------------------+
| Don goc: RX-2026-0000892 | Ngay ke: 15/02/2026            |
| BS ke: Dr. Nguyen Van A  | Chan doan: I10 Tang huyet ap   |
| Lan refill: 2/3 (toi da 3 lan)                             |
+-----------------------------------------------------------+
| DANH SACH THUOC TU DON GOC:                               |
|                                                            |
| [v] Amlodipine 5mg — 1 vien/ngay, sang — 30 ngay — 30v   |
|     Lieu: [5] mg | Tan suat: [1 lan/ngay] | Ngay: [30]    |
|                                                            |
| [v] Losartan 50mg — 1 vien/ngay, sang — 30 ngay — 30v    |
|     Lieu: [50] mg | Tan suat: [1 lan/ngay] | Ngay: [30]   |
|                                                            |
| [ ] Hydrochlorothiazide 25mg — DA NGUNG (khong chon)      |
+-----------------------------------------------------------+
| Ghi chu: [Tai kham sau 30 ngay de danh gia HA]            |
+-----------------------------------------------------------+
| [Huy] [Tao don moi tu mau nay]                             |
+-----------------------------------------------------------+
```

**Dac diem:**
- Hien thi tat ca thuoc tu don goc, mac dinh tick chon tat ca thuoc con active
- Bac si co the bo chon thuoc, chinh sua lieu/so ngay
- Thuoc da ngung (discontinued) hien thi xam, khong chon mac dinh
- Thuoc gay nghien/huong than: KHONG cho phep refill (BR-REF-006) — hien thi thong bao
- Click [Tao don moi]: tao don moi voi `is_refill = true`, `prior_prescription_id` = don goc
- He thong VAN chay kiem tra tuong tac va di ung moi (BR-REF-003)

---

### 5.8 S08 — Cancel Prescription Dialog

**Trigger**: Click [Huy don] tu chi tiet don thuoc

**Layout**: Dialog 480px

```
+---------------------------------------------------+
| HUY DON THUOC                          [x] Dong   |
+---------------------------------------------------+
| Don thuoc: RX-2026-0001234                         |
| Benh nhan: Nguyen Van A                            |
| Ngay ke: 17/03/2026 | BS: Dr. Tran Thi B           |
| Trang thai hien tai: active                        |
+---------------------------------------------------+
| Ly do huy (*bat buoc):                             |
| [dropdown: Sai thuoc | Sai lieu | Benh nhan tu     |
|  choi | Thay doi phac do | Khac]                   |
|                                                    |
| Chi tiet ly do (*bat buoc):                        |
| [textarea: ________________________________]       |
|            Toi thieu 10 ky tu                      |
+---------------------------------------------------+
| [!] Hanh dong nay khong the hoan tac.              |
|     Don thuoc se chuyen sang trang thai "Da huy".  |
+---------------------------------------------------+
| [Giu don] [Xac nhan huy don]                       |
+---------------------------------------------------+
```

**Confirmation pattern**: Double confirmation — chon ly do + nhap chi tiet + click button
- Button [Xac nhan huy don] mau do (destructive action)
- Chi enable khi da chon ly do VA nhap >= 10 ky tu chi tiet

---

### 5.9 S09 — Prescription Print Preview

**Trigger**: Click [In don] tu chi tiet don thuoc hoac pharmacist review

**Layout**: Full-page preview, mo trong tab moi hoac dialog full-screen

**Mau in tuan thu TT 26/2025/TT-BYT:**

```
+-----------------------------------------------------------+
| CONG HOA XA HOI CHU NGHIA VIET NAM                        |
| Doc lap — Tu do — Hanh phuc                               |
|                                                            |
| [Logo co so]                                               |
| TEN CO SO KHAM BENH CHUA BENH                              |
| Dia chi: ...                                               |
| So GPHN: ...                                               |
|                                                            |
|                  DON THUOC                                  |
|        (Don thuoc [thuong/gay nghien/huong than])           |
|                                                            |
| Ho va ten: NGUYEN VAN A      Tuoi: 45    Gioi: Nam         |
| Dia chi: 123 Nguyen Trai, Q.1, TP.HCM                     |
| So CCCD: 079xxxxxxxxx                                      |
| So the BHYT: GD4 79xxxxxxxx                                |
| Chan doan: J06.9 — Nhiem trung duong ho hap tren cap      |
|                                                            |
| STT | Ten thuoc          | Lieu dung       | So luong       |
|-----|--------------------|-----------------|----------------|
| 1   | Amoxicillin 500mg  | 1v x 3 lan/ngay | 21 vien        |
|     |                    | sau an           |                |
| 2   | Paracetamol 500mg  | 1v x 3 lan/ngay | 15 vien        |
|     |                    | khi sot          |                |
|                                                            |
| Loi dan: Tai kham sau 7 ngay neu khong giam                |
|                                                            |
| Ngay ke don: 17/03/2026                                    |
|                                                            |
|                           Bac si ke don                    |
|                           (Ky, ghi ro ho ten)              |
|                           Dr. TRAN THI B                   |
|                           [Chu ky dien tu / Trong]          |
+-----------------------------------------------------------+
| [In don] [Tai PDF] [Dong]                                  |
+-----------------------------------------------------------+
```

**Dac diem:**
- Mau don gay nghien: co dong "DON THUOC GAY NGHIEN" in dam, mau do
- Mau don huong than: co dong "DON THUOC HUONG TAM THAN" in dam, mau tim
- Nut [In don]: mo hop thoai in cua trinh duyet (Ctrl+P)
- Nut [Tai PDF]: generate va download PDF
- CSS @media print: an cac nut, chi giu noi dung don thuoc, font 12pt

---

### 5.10 S10 — Pharmacy Queue (Hang doi Nha thuoc)

**Vi tri**: Trang chinh cua module Pharmacy `/pharmacy/queue`

**Layout**: Danh sach don thuoc cho xu ly, sap xep theo priority + thoi gian

```
+------------------------------------------------------------------+
| HANG DOI NHA THUOC                    Hom nay: 17/03/2026        |
| [Cho duyet: 12] [Dang xu ly: 5] [Da phat: 87] [Tu choi: 2]     |
+------------------------------------------------------------------+
| Bo loc: [Tat ca v] [Uu tien v] [Loai don v] [BS ke v] [Khoa v]  |
| Tim kiem: [Ma don, ten benh nhan...]                              |
+------------------------------------------------------------------+
|                                                                    |
| +--------------------------------------------------------------+ |
| | [!] STAT  RX-2026-1234  |  Nguyen Van A  |  3 thuoc          | |
| |          BS: Dr. Tran   |  Noi khoa      |  2 phut truoc     | |
| |          Gay nghien: Co |  [Duyet]  [Xem chi tiet]           | |
| +--------------------------------------------------------------+ |
| | URGENT   RX-2026-1235  |  Le Thi B       |  5 thuoc          | |
| |          BS: Dr. Pham  |  Tim mach       |  8 phut truoc     | |
| |                         |  [Duyet]  [Xem chi tiet]           | |
| +--------------------------------------------------------------+ |
| | ROUTINE  RX-2026-1236  |  Tran Van C     |  2 thuoc          | |
| |          BS: Dr. Hoang |  Ngoai tru      |  15 phut truoc    | |
| |                         |  [Duyet]  [Xem chi tiet]           | |
| +--------------------------------------------------------------+ |
|                                                                    |
| Hien thi 1-10 / 12 don   [<] [1] [2] [>]                         |
+------------------------------------------------------------------+
```

**Dac diem thiet ke:**
- Don STAT: border trai do 4px + background --alert-critical-bg + icon canh bao
- Don URGENT: border trai cam 4px + background --alert-urgent-bg
- Don gay nghien/huong than: icon Lock, badge rieng
- Auto-refresh moi 30 giay (hoac WebSocket realtime)
- Sound notification khi co don STAT moi (co the tat trong settings)
- Counter o header: cap nhat realtime
- Click don: mo Pharmacist Review Screen (S11)
- Double-click hoac click [Duyet]: mo truc tiep man hinh duyet

---

### 5.11 S11 — Pharmacist Review Screen (Duyet don thuoc)

**Vi tri**: `/pharmacy/prescriptions/:id`

**Layout**: Full-width, single page voi tat ca thong tin can thiet de duyet don

```
+------------------------------------------------------------------+
| < Quay lai hang doi     DUYET DON THUOC     RX-2026-0001234      |
+------------------------------------------------------------------+
|                                                                    |
| THONG TIN BENH NHAN                    THONG TIN DON THUOC        |
| Ten: Nguyen Van A | 45T | Nam          Ngay ke: 17/03/2026        |
| Ma BN: BN-00123456                      BS ke: Dr. Tran Thi B      |
| Di ung: Penicillin (Severe)             Chan doan: J06.9           |
| BHYT: GD4 79xxxxxxxx (con han)          Loai: Don thuong           |
|                                         So ngay dieu tri: 7        |
+------------------------------------------------------------------+
|                                                                    |
| DANH SACH THUOC                                                    |
| +--------------------------------------------------------------+ |
| | # | Ten thuoc        | Lieu     | Tan suat | SL  | Ton | BHYT| |
| |---|-----------------|----------|----------|-----|-----|-----| |
| | 1 | Amoxicillin 500 | 500mg    | 3x/ngay  | 21v | 1250| [v] | |
| |   | (Vien nang,uong)| Sau an   | 7 ngay   |     |     |     | |
| | 2 | Paracetamol 500 | 500mg    | 3x/ngay  | 15v | 890 | [v] | |
| |   | (Vien nen, uong)| Khi sot  | 5 ngay   |     |     |     | |
| +--------------------------------------------------------------+ |
|                                                                    |
| KIEM TRA AN TOAN (tu dong)                                        |
| [v] Tuong tac thuoc: Khong phat hien tuong tac                    |
| [v] Di ung thuoc: Khong phat hien xung dot                        |
| [v] Lieu dung: Trong khoang cho phep                               |
| [v] Ton kho: Du so luong cap phat                                  |
|                                                                    |
| GHI CHU DUOC SI:                                                   |
| [textarea: Ghi chu ve don thuoc (bat buoc khi tu choi)...]         |
|                                                                    |
+------------------------------------------------------------------+
| HANH DONG:                                                         |
| [Duyet don] (xanh)  [Yeu cau sua] (vang)  [Tu choi] (do)         |
+------------------------------------------------------------------+
```

**Logic hanh dong:**
- [Duyet don]: Chuyen review_status = `approved`, don chuyen sang Dispensing
- [Yeu cau sua]: Chuyen review_status = `change-requested`, gui notification ve BS ke
- [Tu choi]: Chuyen review_status = `rejected`, BAT BUOC nhap ghi chu ly do
- Khi co canh bao an toan: khu vuc "KIEM TRA AN TOAN" hien thi chi tiet canh bao thay vi checkmark xanh

---

### 5.12 S12 — Dispensing Screen (Man hinh Cap phat)

**Vi tri**: `/pharmacy/dispensing/:id`

**Layout**: Full-width, focus vao viec chuan bi va cap phat thuoc

```
+------------------------------------------------------------------+
| < Quay lai         CAP PHAT THUOC          RX-2026-0001234       |
+------------------------------------------------------------------+
| BN: Nguyen Van A | Ma BN: BN-00123456                             |
| Chan doan: J06.9 | BS: Dr. Tran | Da duyet: DS. Le (10:15)       |
+------------------------------------------------------------------+
|                                                                    |
| CHUAN BI THUOC                                                     |
| +--------------------------------------------------------------+ |
| | # | Ten thuoc        | SL can | Barcode  | Lo/HSD    | Trang | |
| |---|-----------------|--------|----------|-----------|-------| |
| | 1 | Amoxicillin 500 | 21 v   | [SCAN]   | [nhap]    | Chua  | |
| |   |                 |        |          |           | quet  | |
| | 2 | Paracetamol 500 | 15 v   | [da quet]| L202503   | Da    | |
| |   |                 |        | [v]      | 12/2027   | quet  | |
| +--------------------------------------------------------------+ |
|                                                                    |
| THONG TIN CAP PHAT                                                |
| So luong thuc phat: [input cho tung dong, mac dinh = SL can]      |
| Ly do phat thieu (neu co): [textarea]                              |
|                                                                    |
+------------------------------------------------------------------+
| [In nhan dan thuoc]    [Xac nhan cap phat]                         |
+------------------------------------------------------------------+
```

**Workflow cap phat:**
1. Duoc si xem danh sach thuoc can cap phat
2. Chuan bi thuoc vat ly
3. Quet barcode tung thuoc: [SCAN] mo camera hoac nhan tin hieu tu scanner USB
4. He thong doi chieu barcode voi ma thuoc trong don:
   - Khop: icon check xanh, tu dong dien so lo + han dung (neu doc duoc tu barcode)
   - Khong khop: CANH BAO DO + am thanh, hien thi dialog "THUOC KHONG KHOP DON"
5. Nhap so lo va han dung (neu barcode khong chua thong tin nay)
6. Xac nhan so luong thuc phat
7. Click [Xac nhan cap phat]: luu dispensing_record, tru ton kho, chuyen don thanh `completed`

**Cap phat mot phan (partial dispense):**
- Cho phep nhap so luong thuc phat < so luong can
- Bat buoc nhap ly do (VD: het thuoc, chi phat du 3 ngay)
- Don chuyen status `in-progress` (khong phai `completed`)

---

### 5.13 S13 — Medication History (Lich su thuoc)

**Vi tri**: `/patients/:id/medications` — truy cap tu Patient Profile hoac tu menu

**Layout**: Full-width, timeline view

```
+------------------------------------------------------------------+
| LICH SU THUOC — Nguyen Van A (BN-00123456)                        |
+------------------------------------------------------------------+
| Bo loc:                                                            |
| Thoi gian: [3 thang v] | Nhom: [Tat ca v] | Trang thai: [Tat ca] |
| Tim kiem: [Ten thuoc, hoat chat...]                                |
+------------------------------------------------------------------+
| View: [Timeline] [Bang] [Thuoc dang dung]                          |
+------------------------------------------------------------------+
|                                                                    |
| --- THUOC DANG DUNG (CURRENT) ----- background xanh nhat -------  |
| | Amlodipine 5mg    | 1v/ngay, sang  | Tu 01/01/2026 | Active   | |
| | Losartan 50mg     | 1v/ngay, sang  | Tu 01/01/2026 | Active   | |
| | Metformin 500mg   | 2v/ngay, sa-to | Tu 15/11/2025 | Active   | |
|                                                                    |
| --- THANG 03/2026 ---                                              |
| | 17/03 | RX-2026-1234 | BS Tran | 2 thuoc | Dang xu ly          | |
| |       | Amoxicillin 500mg, Paracetamol 500mg                     | |
| |       | Chan doan: J06.9 | [Xem] [Ke don tiep]                  | |
|                                                                    |
| --- THANG 02/2026 ---                                              |
| | 15/02 | RX-2026-0892 | BS Tran | 2 thuoc | Hoan thanh           | |
| |       | Amlodipine 5mg, Losartan 50mg                            | |
| |       | Chan doan: I10 | [Xem] [Ke don tiep]                    | |
|                                                                    |
| --- THANG 01/2026 ---                                              |
| | 05/01 | RX-2026-0045 | BS Nguyen | 3 thuoc | Hoan thanh         | |
| ...                                                                |
+------------------------------------------------------------------+
```

**Dac diem:**
- "THUOC DANG DUNG" luon hien thi o dau, background xanh nhat de noi bat
- Timeline nhom theo thang, moi nhat truoc
- Don da huy: hien thi xam nhat, co label "Da huy" + ly do
- [Ke don tiep]: mo Refill Dialog (S07)
- View "Bang": chuyen sang dang table truyen thong, co sort/filter
- View "Thuoc dang dung": chi hien thi thuoc active, kieu Medication List

---

### 5.14 S14 — Medication Catalog Management

**Vi tri**: `/admin/medications` — chi Admin va Pharmacist(Manager) truy cap

**Layout**: CRUD table co search, filter, pagination

**Dac diem:**
- Full-text search qua Elasticsearch (ten thuoc, hoat chat, ma ATC)
- Bo loc: Loai thuoc (hoa duoc/co truyen/sinh pham), Phan loai ke don (Rx/OTC), BHYT, Gay nghien, Huong than, Trang thai
- Table columns: Ma thuoc | Ten thuoc | Hoat chat | Ham luong | Dang bao che | ATC | NSX | BHYT | Trang thai | Hanh dong
- [Them thuoc]: mo form them thuoc moi (side sheet)
- [Import]: import tu file Excel/CSV (danh muc BYT)
- [Export]: xuat danh sach ra Excel

---

### 5.15 S15 — Formulary Management

**Vi tri**: `/admin/formulary` — chi Admin va Pharmacist(Manager) truy cap

**Layout**: Tuong tu S14, nhung focus vao danh muc thuoc cua co so

**Dac diem:**
- Hien thi thuoc TRONG formulary cua co so (tenant)
- Thong tin them: Uu tien, Ghi chu gioi han, Can phe duyet, Hieu luc tu-den
- [Them thuoc vao formulary]: chon tu medication_catalog
- [Dong bo BHYT]: cap nhat danh muc thuoc BHYT tu nguon BYT
- Thuoc uu tien: hien thi icon star vang, len dau khi bac si tim kiem

---

## 6. Component Specifications

### 6.1 DrugSearchAutocomplete

**Muc dich**: Component tim kiem thuoc nhanh, su dung trong Prescription Editor.

**Props**:
```typescript
interface DrugSearchAutocompleteProps {
  onSelect: (medication: MedicationCatalog) => void;
  formularyOnly?: boolean;        // Chi hien thi thuoc trong formulary (mac dinh: true)
  showInventory?: boolean;        // Hien thi ton kho (mac dinh: true)
  showBHYT?: boolean;             // Hien thi trang thai BHYT (mac dinh: true)
  excludeMedicationIds?: string[]; // An thuoc da co trong don
  placeholder?: string;
  autoFocus?: boolean;
}
```

**States**:

| State | Hien thi | Behavior |
|-------|----------|----------|
| Default (empty) | Input voi placeholder va icon search | Focus san sang nhap |
| Typing | Input voi text, spinner nho o phai | Debounce 300ms |
| Loading | Input + dropdown voi skeleton loading (3 dong) | Dang goi API |
| Results | Input + dropdown danh sach thuoc (max 10) | Arrow key navigate |
| No results | Input + dropdown "Khong tim thay thuoc" + [Tim ngoai formulary] | Goi y mo rong |
| Error | Input + dropdown "Loi ket noi. Thu lai." + [Thu lai] | Retry button |
| Selected | Input clear, thuoc duoc them vao table | Trigger onSelect |
| Disabled | Input xam, khong tuong tac | Khi don da gui |

**Keyboard**:
- `Ctrl+K`: Focus vao search tu bat ky dau trong Prescription Editor
- `Arrow Down/Up`: Di chuyen giua ket qua
- `Enter`: Chon thuoc dang highlight
- `Escape`: Dong dropdown, giu text
- `Ctrl+Enter`: Chon thuoc va them vao don ngay (skip form lieu dung, dung default)

**Accessibility**:
- `role="combobox"`, `aria-expanded`, `aria-activedescendant`
- Moi ket qua: `role="option"`, `aria-selected`
- Screen reader doc: "Amoxicillin 500mg, vien nang, uong, ton kho 1250 vien, BHYT"
- Live region announce so ket qua: "Tim thay 5 thuoc"

**Search algorithm (Elasticsearch)**:
- Uu tien: thuoc trong formulary > ngoai formulary
- Uu tien: thuoc uu tien (is_preferred) > thuoc thuong
- Support Vietnamese diacritics: "amoxicilin" = "Amoxicillin"
- Support khong dau: "paracetamol" = "Paracetamol"
- Fuzzy search: cho phep sai 1-2 ky tu

---

### 6.2 InteractionAlertBanner

**Muc dich**: Hien thi canh bao tuong tac thuoc inline trong Prescription Editor (cho Minor/Moderate) hoac trigger dialog (cho Major/Critical).

**Props**:
```typescript
interface InteractionAlertBannerProps {
  interactions: DrugInteraction[];
  onAcknowledge: (interactionId: string, reason?: string) => void;
  onRemoveDrug: (medicationId: string) => void;
}

interface DrugInteraction {
  id: string;
  severity: 'critical' | 'major' | 'moderate' | 'minor';
  drugA: { code: string; name: string };
  drugB: { code: string; name: string };
  description: string;
  clinicalEffect: string;
  management: string;
  evidenceLevel: 'established' | 'probable' | 'theoretical';
}
```

**Visual treatment theo severity**:

| Severity | Background | Border-left | Icon | Text color | Dismissable |
|----------|-----------|-------------|------|------------|-------------|
| Critical | --drug-interaction-critical-bg | 4px --drug-interaction-critical | AlertTriangle filled, do | --drug-interaction-critical | KHONG — phai sua don |
| Major | --drug-interaction-major-bg | 4px --drug-interaction-major | AlertTriangle filled, cam | --drug-interaction-major | Sau khi nhap ly do |
| Moderate | --drug-interaction-moderate-bg | 4px --drug-interaction-moderate | AlertTriangle outline, vang | --drug-interaction-moderate | Sau khi tick xac nhan |
| Minor | --drug-interaction-minor-bg | 4px --drug-interaction-minor | Info circle, xanh | --drug-interaction-minor | Click dismiss |

**Behavior**:
- Minor: hien thi inline, collapsible, co the dismiss
- Moderate: hien thi inline, khong collapsible, yeu cau tick "Da biet"
- Major/Critical: tu dong mo Dialog (S03) — KHONG hien thi inline
- Khi co nhieu tuong tac: sap xep theo severity giam dan (critical truoc)

---

### 6.3 DosageForm

**Muc dich**: Form nhap lieu dung cho moi thuoc trong don.

**Props**:
```typescript
interface DosageFormProps {
  medication: MedicationCatalog;
  patient: PatientContext;  // can nang, tuoi, eGFR, BSA
  onChange: (dosage: DosageInput) => void;
  defaultValues?: Partial<DosageInput>;
}

interface DosageInput {
  lieuMoiLan: number;
  lieuDonVi: string;          // mg, ml, vien
  tanSuat: string;            // 1 lan/ngay, 2 lan/ngay, ...
  tanSuatCode: string;        // QD, BID, TID, QID
  duongDung: string;          // uong, tiem TM, ...
  thoiDiemDung: string;       // truoc an, sau an, ...
  soNgayDung: number;
  cachDung: string;           // tu dong generate, co the sua
  soLuong: number;            // tu dong tinh
}
```

**Smart Defaults**:
- Lieu: lay tu medication_catalog.lieu_tieu_chuan (neu co)
- Tan suat: theo dang bao che (vien nen -> uong, ong tiem -> tiem)
- So ngay: = treatment_duration_days cua don
- Cach dung: tu dong generate tu lieu + tan suat + thoi diem
  - VD: "Uong 1 vien x 3 lan/ngay, sau an 30 phut"
- So luong: tu dong tinh = lieu_moi_lan x so_lan x so_ngay / ham_luong_moi_vien
  - Lam tron LEN don vi nguyen (BR: DS-006)

**Validation (Zod schema)**:
```typescript
const dosageSchema = z.object({
  lieuMoiLan: z.number().positive("Lieu phai > 0"),
  lieuDonVi: z.string().min(1, "Chon don vi"),
  tanSuat: z.string().min(1, "Chon tan suat"),
  duongDung: z.string().min(1, "Chon duong dung"),
  soNgayDung: z.number().int().min(1).max(90, "Toi da 90 ngay"),
  soLuong: z.number().positive("So luong phai > 0"),
  cachDung: z.string().min(1, "Nhap cach dung"),
});
```

---

### 6.4 PrescriptionCard

**Muc dich**: Hien thi thong tin tom tat mot don thuoc (dung trong Queue, History, List).

**Props**:
```typescript
interface PrescriptionCardProps {
  prescription: PrescriptionSummary;
  variant: 'queue' | 'history' | 'compact';
  onAction?: (action: 'view' | 'review' | 'dispense' | 'refill' | 'cancel' | 'print') => void;
  showActions?: boolean;
}
```

**Variant "queue"** (dung trong Pharmacy Queue):
```
+-------------------------------------------------------------+
| [!] STAT  RX-2026-1234          17/03/2026 10:05             |
| BN: Nguyen Van A (45T/Nam)     BS: Dr. Tran Thi B            |
| Chan doan: J06.9               Khoa: Noi tong hop            |
| 3 thuoc | Don thuong            [Duyet] [Xem]                 |
+-------------------------------------------------------------+
```

**Variant "history"** (dung trong Medication History):
```
+-------------------------------------------------------------+
| RX-2026-1234  |  17/03/2026  |  BS: Dr. Tran  |  [Hoan thanh]|
| Amoxicillin 500mg, Paracetamol 500mg                         |
| Chan doan: J06.9              [Xem] [Ke don tiep]             |
+-------------------------------------------------------------+
```

**Variant "compact"** (dung trong sidebar, widget):
```
+----------------------------------------+
| RX-1234 | 17/03 | 2 thuoc | [Active]  |
+----------------------------------------+
```

**Visual cues:**
- Don STAT: border-left 4px do + icon canh bao
- Don URGENT: border-left 4px cam
- Don gay nghien: icon Lock + badge "Gay nghien" do
- Don huong than: icon Lock + badge "Huong than" tim
- Status badge: mau theo --rx-status-*
- Thoi gian cho: hien thi "X phut truoc" hoac "X gio truoc"

---

### 6.5 DispensingChecklist

**Muc dich**: Danh sach kiem tra cho duoc si khi cap phat thuoc.

**Props**:
```typescript
interface DispensingChecklistProps {
  items: DispensingItem[];
  onScanBarcode: (itemId: string) => void;
  onConfirmItem: (itemId: string, data: DispenseConfirmation) => void;
  onConfirmAll: () => void;
}

interface DispensingItem {
  id: string;
  medication: MedicationCatalog;
  quantityRequired: number;
  quantityDispensed: number;
  barcodeScanned: boolean;
  barcodeMatch: boolean | null;
  batchNumber: string | null;
  expiryDate: string | null;
  status: 'pending' | 'scanned' | 'confirmed' | 'mismatch';
}
```

**Moi dong trong checklist:**
```
+-------------------------------------------------------------------+
| [1] Amoxicillin 500mg (vien nang)                                  |
|     Can: 21 vien | Phat: [21] vien                                 |
|     Barcode: [SCAN] Da quet: [v] Khop                              |
|     Lo: [L202503A] | HSD: [12/2027]                               |
|     Trang thai: [Da xac nhan] (check xanh)                         |
+-------------------------------------------------------------------+
```

**States cho tung dong:**

| State | Icon | Background | Hanh dong |
|-------|------|-----------|----------|
| Pending | Circle outline xam | --color-neutral-50 | [SCAN] button active |
| Scanned + Match | CheckCircle xanh | --scan-success-bg | Tu dong dien lo/HSD |
| Scanned + Mismatch | XCircle do | --scan-mismatch-bg | CANH BAO: "Thuoc khong khop!" |
| Confirmed | CheckCircle filled xanh | --alert-success-bg | Khong cho sua (locked) |

**Nut [Xac nhan cap phat]**: Chi enable khi TAT CA dong da duoc xac nhan (hoac bac si/duoc si da xac nhan cap phat mot phan voi ly do).

---

### 6.6 DrugInfoPanel

**Muc dich**: Panel hien thi thong tin chi tiet ve thuoc. Hien thi khi hover hoac click ten thuoc.

**Props**:
```typescript
interface DrugInfoPanelProps {
  medicationId: string;
  showInteractions?: boolean;
  showInventory?: boolean;
  trigger: 'hover' | 'click';
}
```

**Layout**: Popover 400px (hover) hoac Side sheet 480px (click)

```
+-------------------------------------------+
| THONG TIN THUOC                            |
+-------------------------------------------+
| Amoxicillin 500mg                          |
| (Vien nang cung, Uong)                     |
+-------------------------------------------+
| Ten goc (INN): Amoxicillin                 |
| Hoat chat: Amoxicillin trihydrate          |
| Ma ATC: J01CA04                            |
| Nhom: Penicillins, broad-spectrum          |
| NSX: DHG Pharma | Nuoc: Viet Nam           |
| So DK: VD-12345-18                         |
+-------------------------------------------+
| Lieu tieu chuan: 250-500mg x 3 lan/ngay   |
| Lieu toi da/ngay: 3000mg                   |
| Nhi khoa: 25-50mg/kg/ngay chia 3 lan      |
+-------------------------------------------+
| Tuong tac thuong gap:                      |
| - Warfarin (Major)                         |
| - Methotrexate (Moderate)                  |
| [Xem tat ca tuong tac]                     |
+-------------------------------------------+
| Ton kho: 1,250 vien                        |
| BHYT: Trong danh muc (tra 80%)             |
| Gia: 2,500 VND/vien                        |
+-------------------------------------------+
```

---

## 7. Interaction Patterns

### 7.1 Prescription Workflow (End-to-End)

**Luong chinh: Bac si ke don -> Duoc si duyet -> Cap phat**

```
[Bac si]                    [He thong]                  [Duoc si]
   |                            |                            |
   |-- Mo tab Don thuoc ------->|                            |
   |                            |-- Load: thuoc dang dung,   |
   |                            |   di ung, BHYT             |
   |<-- Hien thi context ------|                            |
   |                            |                            |
   |-- Tim thuoc (go ten) ---->|                            |
   |                            |-- Query Elasticsearch      |
   |<-- Hien thi ket qua -----|                            |
   |                            |                            |
   |-- Chon thuoc, nhap lieu -->|                            |
   |                            |-- REALTIME: kiem tra       |
   |                            |   tuong tac + di ung       |
   |                            |                            |
   |<-- [Neu co canh bao] -----|                            |
   |    Mo dialog tuong ung     |                            |
   |                            |                            |
   |-- Xu ly canh bao -------->|                            |
   |   (sua don / nhap ly do)   |                            |
   |                            |                            |
   |-- Them thuoc tiep ------->|                            |
   |   (lap lai)                |                            |
   |                            |                            |
   |-- Click [Gui don] ------->|                            |
   |                            |-- FINAL CHECK:             |
   |                            |   1. Drug interactions     |
   |                            |   2. Drug allergies        |
   |                            |   3. Dosage validation     |
   |                            |   4. Business rules        |
   |                            |                            |
   |                            |-- Neu PASS: luu don,       |
   |                            |   status = active,         |
   |                            |   gui vao pharmacy queue   |
   |                            |                            |
   |<-- Toast: "Don da gui" ---|                            |
   |                            |                            |
   |                            |-- Kafka: prescription      |
   |                            |   .created event           |
   |                            |                            |
   |                            |-- Notification -->         |
   |                            |                   [Duoc si]|
   |                            |                            |
   |                            |         Mo don tu queue <--|
   |                            |                            |
   |                            |         Kiem tra don    <--|
   |                            |         (thong tin, lieu,  |
   |                            |          ton kho, an toan) |
   |                            |                            |
   |                            |         [Duyet] --------<--|
   |                            |-- Chuyen sang dispensing   |
   |                            |                            |
   |                            |         Quet barcode    <--|
   |                            |         Xac nhan cap phat  |
   |                            |                            |
   |                            |-- Tru ton kho              |
   |                            |-- Kafka: prescription      |
   |                            |   .dispensed event         |
   |                            |                            |
   |<-- Notification: da phat --|                            |
```

### 7.2 Drug Search Flow voi Vietnamese Names

**Van de**: Thuoc tai Viet Nam co nhieu ten goi:
- Ten goc (INN): Amoxicillin
- Ten thuong mai: Amoxicillin 500mg DHG, Amoxil, Augmentin (phoi hop)
- Ten tieng Viet: sometimes dung ten phien am hoac ten goc

**Giai phap UX**:
1. Search bar chap nhan TAT CA dang nhap: co dau, khong dau, tieng Anh, viet tat
2. Elasticsearch cau hinh: Vietnamese analyzer + ASCII folding + fuzzy matching
3. Ket qua hien thi CA ten goc VA ten thuong mai de tranh nham lan
4. Recent searches: luu 10 thuoc gan nhat da ke de truy cap nhanh (chip row duoi search)
5. Favorites: bac si co the "ghim" thuoc hay dung (hien thi dau ket qua)

**Vi du search mapping:**
| Nhap | Tim thay |
|------|----------|
| "amox" | Amoxicillin 500mg, Amoxicillin 250mg, Amoxicillin+Clavulanic |
| "amox 500" | Amoxicillin 500mg (uu tien chinh xac) |
| "augmentin" | Amoxicillin+Clavulanic Acid (ten thuong mai Augmentin) |
| "J01CA04" | Amoxicillin (ma ATC) |
| "para" | Paracetamol 500mg, Paracetamol 325mg, Paracetamol syrup |
| "ha ap" | Khong co thuoc ten "ha ap" — hien thi goi y: "Ban muon tim nhom thuoc ha huyet ap?" |
| "khang sinh" | Hien thi nhom: Penicillins, Cephalosporins, Macrolides, ... |

### 7.3 Prescription from Template (3-click rule)

**Muc tieu: Ke don cho benh thuong gap trong <= 3 clicks**

1. Click 1: [Mau don] button -> mo Template Picker (S06)
2. Click 2: [Ap dung] tren template mong muon
3. Click 3: [Gui don thuoc] (neu khong can chinh sua)

**Tong: 3 clicks + 0 nhap lieu** (cho truong hop don gian, khong co canh bao)

Neu bac si can chinh sua lieu/ngay: them 1-2 click/nhap lieu -> van < 60 giay.

### 7.4 Keyboard Shortcuts (Power Users)

| Shortcut | Hanh dong | Context |
|----------|----------|---------|
| `Ctrl+K` | Focus Drug Search | Prescription Editor |
| `Ctrl+T` | Mo Template Picker | Prescription Editor |
| `Ctrl+S` | Luu nhap (draft) | Prescription Editor |
| `Ctrl+Enter` | Gui don thuoc | Prescription Editor |
| `Ctrl+P` | In don thuoc | Prescription detail |
| `Esc` | Dong dialog/overlay hien tai | Moi noi (tru safety dialog Critical/Major) |
| `Tab` | Chuyen truong trong form lieu dung | DosageForm |
| `Arrow Down/Up` | Navigate trong search results | DrugSearchAutocomplete |
| `Ctrl+1..4` | Chuyen tab Context Panel (1=Thuoc, 2=Di ung, 3=Lich su, 4=BHYT) | Prescription Editor |

---

## 8. Patient Safety UI (PHAN QUAN TRONG NHAT)

### 8.1 Nguyen tac thiet ke an toan

1. **Prevention over detection**: Thiet ke de NGAN loi xay ra, khong chi phat hien sau khi xay ra
2. **Graded response**: Muc do canh bao tuong ung voi muc do hanh dong yeu cau
3. **No silent dismissal**: Moi canh bao lam sang KHONG duoc bi bo qua im lang (BA: nguyen tac so 3)
4. **Audit everything**: Moi tuong tac voi canh bao duoc ghi nhan (ai, khi nao, hanh dong gi, ly do)
5. **Alert fatigue prevention**: Chi hien thi canh bao co y nghia lam sang, phan tang ro rang

### 8.2 Drug Interaction Alert Matrix

| Muc do | Visual | Behavior | User Action Required | Override Allowed |
|--------|--------|----------|---------------------|-----------------|
| Critical | Dialog modal, background do, icon filled, AM THANH CANH BAO | BLOCK — khong cho luu don | Phai chon thuoc khac | KHONG |
| Major | Dialog modal, background cam, icon filled | WARN — cho tiep tuc voi ly do | Tick "Da doc" + nhap ly do >= 20 ky tu | CO (co ly do) |
| Moderate | Inline banner vang trong Prescription Editor | INFORM + CONFIRM | Tick "Da biet" | CO (1 click) |
| Minor | Inline banner xanh nhat, collapsible | INFORM | Khong can hanh dong | Tu dong dismiss |

### 8.3 Drug Allergy Alert Matrix

| Muc do | Visual | Behavior | Override Allowed |
|--------|--------|----------|-----------------|
| Anaphylaxis/Severe | Dialog modal DO DAM, icon Shield, AM THANH | BLOCK tuyet doi | KHONG BAO GIO |
| Moderate | Dialog modal cam, icon Shield | WARN, yeu cau ly do | CO (co ly do chi tiet) |
| Mild | Inline banner vang | INFORM + CONFIRM | CO (1 click xac nhan) |
| Intolerance | Inline banner xanh | INFORM | CO (tu dong dismiss) |

### 8.4 Dosage Safety Alerts

| Tinh huong | Visual | Behavior |
|-----------|--------|----------|
| Vuot lieu toi da/ngay | Banner DO trong DosageForm, icon AlertTriangle | BLOCK — khong cho nhap lieu > max. Input field border do. |
| Duoi lieu toi thieu | Banner VANG, icon Info | WARN — hien thi "Lieu co the khong du hieu qua. Lieu de xuat: Xmg" |
| Can dieu chinh than (eGFR < 60) | Banner XANH DUONG, icon Calculator | INFO — hien thi lieu dieu chinh de xuat |
| Can dieu chinh gan (Child-Pugh B/C) | Banner XANH DUONG, icon Calculator | INFO — hien thi lieu dieu chinh de xuat |
| Nguoi cao tuoi >= 65 | Banner XANH DUONG, icon Info | INFO — "Xem xet giam lieu cho nguoi cao tuoi" |
| Nhi khoa — chua co can nang | Banner DO, icon AlertTriangle | BLOCK — "Can nhap can nang benh nhan truoc khi ke don nhi khoa" |

### 8.5 Duplicate Therapy Alert

**Trigger**: Khi bac si ke thuoc cung nhom ATC level 4 voi thuoc dang dung hoac thuoc khac trong don.

**Visual**: Banner vang trong Prescription Editor

```
+-----------------------------------------------------------+
| [!] CANH BAO TRUNG LAP LIEU TRI                           |
|                                                            |
| Ibuprofen 400mg (M01AE01) va Naproxen 250mg (M01AE02)    |
| deu thuoc nhom NSAIDs (M01AE).                             |
|                                                            |
| Su dung dong thoi 2 NSAIDs tang nguy co xuat huyet        |
| tieu hoa va ton thuong than.                               |
|                                                            |
| [ ] Toi da biet va muon tiep tuc                           |
| [Xoa 1 trong 2 thuoc]                                     |
+-----------------------------------------------------------+
```

### 8.6 Controlled Substance UI Differences

Khi ke don thuoc gay nghien hoac huong than, giao dien co nhung thay doi de nhan manh:

**Prescription Editor:**
- Header bar chuyen mau: --rx-type-narcotic-bg (do nhat) cho gay nghien, --rx-type-psychotropic-bg (tim nhat) cho huong than
- Badge noi bat: "DON THUOC GAY NGHIEN" hoac "DON THUOC HUONG TAM THAN"
- Hien thi them: So ngay toi da cho phep (7 ngay / 30 ngay)
- Hien thi them: So thuoc gay nghien trong don: "X/5 thuoc gay nghien"
- Validation: Khong cho phep refill (nut Ke don tiep disabled + tooltip giai thich)
- Ghi chu: Tu dong them "Don thuoc [gay nghien/huong than] theo TT 26/2025/TT-BYT"

**Pharmacy Queue:**
- Icon Lock tren PrescriptionCard
- Badge rieng: do cho gay nghien, tim cho huong than
- Sap xep: don thuoc kiem soat PHAI duoc duoc si duyet truoc khi phat (BR-REV-005)

**Dispensing:**
- Yeu cau duoc si nhap them: so so kiem soat, nguoi chung kien (witness)
- Nut [Xac nhan cap phat] yeu cau nhap PIN hoac mat khau lan 2

---

## 9. Barcode/QR Scanning Workflow

### 9.1 Scanning trong Dispensing (MVP: ho tro co ban, Post-MVP: nang cao)

**MVP Approach**:
- Scanner USB/Bluetooth ket noi voi may tinh/tablet
- Quet barcode -> gia tri duoc dien vao input field an (hidden input, auto-focus)
- He thong doi chieu gia tri barcode voi ma thuoc trong don

**Post-MVP Approach**:
- Camera scan (tablet/mobile)
- Ho tro nhieu dinh dang: EAN-13, GS1-128, DataMatrix, QR Code
- Tu dong doc so lo + han dung tu GS1-128/DataMatrix

### 9.2 Scanning UI Flow

```
Buoc 1: Duoc si chon dong thuoc can quet
        -> Focus vao input barcode (hidden, auto-focused)

Buoc 2: Quet barcode bang scanner
        -> Gia tri barcode duoc nhap vao input

Buoc 3: He thong doi chieu:
        -> POST /v1/dispensing/scan-barcode { barcode_value, expected_medication_id }

Buoc 4a: KHOP ->
         - Icon check xanh tren dong thuoc
         - Am thanh "beep" ngan (thanh cong)
         - Tu dong dien so lo, han dung (neu doc duoc)
         - Chuyen focus sang dong thuoc tiep theo

Buoc 4b: KHONG KHOP ->
         - CANH BAO DO: "THUOC KHONG KHOP DON!"
         - Am thanh canh bao (khac voi beep thanh cong)
         - Dialog: "Barcode [XXX] khong khop voi [Ten thuoc]. Kiem tra lai thuoc."
         - 2 nut: [Quet lai] [Nhap thu cong]
         - Ghi audit log: vu barcode mismatch
```

### 9.3 Fallback khi khong co scanner

- Nut [Nhap thu cong] cho phep duoc si nhap barcode bang tay
- Nut [Bo qua barcode] cho phep cap phat khong quet (MVP) — ghi nhan `barcode_scanned = false`
- Post-MVP: co the cau hinh bat buoc quet barcode (BR-PHR-004)

---

## 10. Responsive & Accessibility

### 10.1 Responsive Behavior

#### Desktop (>= 1280px)
- Prescription Editor: 2 cot 60/40
- Pharmacy Queue: sidebar 30% + workspace 70%
- Tat ca tinh nang day du
- Keyboard shortcuts hoat dong

#### Tablet (768 - 1279px)
- Prescription Editor: 1 cot, Clinical Context Panel thanh bottom sheet (swipe up)
- Pharmacy Queue: don list full-width, click mo don trong page moi
- Drug Search: full-width dropdown
- Safety Alerts: full-width banner, dialog toan man hinh
- Touch targets: toi thieu 44x44px
- Barcode scan: ho tro camera tablet

#### Mobile (< 768px)
- CHI HO TRO XEM va hanh dong don gian
- Xem danh sach don thuoc (PrescriptionCard compact)
- Approve/Reject don (duoc si)
- Xem canh bao tuong tac
- KHONG ho tro ke don moi tren mobile (qua nguy hiem — de sai lieu, sai thuoc)
- KHONG ho tro cap phat tren mobile

### 10.2 Accessibility (WCAG 2.1 AA)

#### Color & Contrast
- Tat ca text tren background canh bao dat contrast ratio >= 4.5:1
- Drug interaction severity KHONG chi dung mau de phan biet — co icon + text mo ta muc do
- Dosage range bar co label text ben canh (khong chi dung mau)
- Status badges co text (khong chi dung mau)

#### Keyboard Navigation
- Tat ca chuc nang truy cap duoc bang keyboard
- Focus trap trong modal dialogs (Safety Alert dialogs)
- Skip navigation cho Pharmacy Queue
- Tab order logic: Search -> Drug List -> Notes -> Actions
- Escape khong dong Safety Alert dialog (Critical/Major) — chi action buttons moi dong

#### Screen Reader
- Drug Search: `role="combobox"` voi `aria-expanded`, `aria-activedescendant`
- Safety Alerts: `role="alertdialog"` voi `aria-describedby` mo ta chi tiet
- Drug List Table: `role="table"` voi headers va row descriptions
- Prescription Status: `aria-label` mo ta trang thai ("Don thuoc dang cho duyet")
- Live regions: announce ket qua search, ket qua safety check

#### Touch & Motor
- Touch targets toi thieu 44x44px (WCAG 2.5.5 — dac biet quan trong cho dieu duong dung gang tay)
- Khoang cach giua touch targets: toi thieu 8px
- Swipe gestures co alternative buttons (khong bat buoc swipe)
- Drag-to-reorder trong Drug List co alternative: sort buttons

#### Cognitive Load
- Prescription Editor chi hien thi thong tin can thiet — thong tin bo sung o Context Panel
- Safety Alerts co cau truc nhat quan: Icon + Severity + Thuoc A <-> Thuoc B + Mo ta + Hanh dong
- Form lieu dung co smart defaults — giam so truong bac si phai nhap
- Template system giam yeu cau nho — bac si khong can nho lieu cho moi benh

---

## 11. Vietnamese Localization

### 11.1 Ten thuoc va Huong dan su dung

**Nguyen tac**: Hien thi CA tieng Viet VA tieng Anh cho ten thuoc de tranh nham lan

| Truong | Tieng Viet | Tieng Anh | Vi du |
|--------|-----------|-----------|-------|
| Ten thuoc | ten_thuoc | (derived from INN) | "Amoxicillin 500mg DHG" |
| Ten goc | ten_goc (INN) | INN name | "Amoxicillin" |
| Hoat chat | ten_hoat_chat | (English) | "Amoxicillin trihydrate" |
| Lieu dung | lieu_dung | (no translation needed) | "1 vien x 3 lan/ngay" |
| Cach dung | cach_dung | (Vietnamese only — cho benh nhan doc) | "Uong sau an 30 phut voi nhieu nuoc" |
| Duong dung | duong_dung | route | "Uong" / "Oral" |
| Dang bao che | dang_bao_che | dosage form | "Vien nang cung" / "Hard capsule" |

### 11.2 Don vi do luong (Vietnamese Standard)

| Don vi | Viet tat | English | Dung cho |
|--------|----------|---------|---------|
| Vien | v | tablet/capsule | Thuoc vien |
| Ong | o | ampoule | Thuoc tiem |
| Chai | ch | bottle | Thuoc nuoc |
| Goi | g | sachet | Thuoc bot |
| Tuyp | t | tube | Thuoc boi |
| Milligram | mg | mg | Lieu dung |
| Milliliter | ml | ml | Thuoc nuoc |
| Microgram | mcg | mcg | Lieu nho |
| Don vi quoc te | DV | IU | Vitamin, insulin |

### 11.3 Tan suat dung thuoc (Vietnamese)

| Tieng Viet | Code | English | Mo ta |
|-----------|------|---------|-------|
| 1 lan/ngay | QD | Once daily | Sang HOAC toi |
| 2 lan/ngay | BID | Twice daily | Sang - Toi |
| 3 lan/ngay | TID | Three times daily | Sang - Trua - Toi |
| 4 lan/ngay | QID | Four times daily | Sang - Trua - Chieu - Toi |
| Moi 4 gio | Q4H | Every 4 hours | |
| Moi 6 gio | Q6H | Every 6 hours | |
| Moi 8 gio | Q8H | Every 8 hours | |
| Moi 12 gio | Q12H | Every 12 hours | |
| Khi can | PRN | As needed | |
| Truoc an | AC | Before meals | |
| Sau an | PC | After meals | |
| Truoc khi ngu | HS | At bedtime | |
| Sang | AM | Morning | |
| Toi | PM | Evening | |

### 11.4 Thoi diem dung thuoc (Vietnamese — in tren don)

| Tieng Viet | Ghi tren don |
|-----------|-------------|
| Truoc an 30 phut | "Uong truoc bua an 30 phut" |
| Sau an 30 phut | "Uong sau bua an 30 phut" |
| Cung bua an | "Uong trong bua an" |
| Truoc khi ngu | "Uong truoc khi di ngu" |
| Luc doi bung | "Uong luc doi bung (cach bua an 1 gio)" |
| Khi sot >= 38.5 do | "Uong khi sot tu 38.5 do C tro len, cach moi lan 4-6 gio" |
| Khi dau | "Uong khi dau, toi da X lan/ngay" |

### 11.5 Cach dung tu dong generate

He thong tu dong tao cach dung bang tieng Viet tu cac truong lieu dung:

**Template**: `{duong_dung} {lieu_moi_lan_text} x {tan_suat}, {thoi_diem_dung}`

**Vi du:**
- Input: lieu_moi_lan=500, lieu_don_vi=mg, dang_bao_che=vien nang, tan_suat=3 lan/ngay, thoi_diem_dung=sau an
- Output: "Uong 1 vien x 3 lan/ngay, sau an 30 phut"

- Input: lieu_moi_lan=5, lieu_don_vi=ml, dang_bao_che=siro, tan_suat=3 lan/ngay, thoi_diem_dung=sau an
- Output: "Uong 5ml x 3 lan/ngay, sau bua an"

- Input: lieu_moi_lan=1, lieu_don_vi=ong, dang_bao_che=dung dich tiem, tan_suat=1 lan/ngay, duong_dung=tiem bap
- Output: "Tiem bap 1 ong/ngay"

**Bac si CO THE sua tay** sau khi he thong generate — truong cach_dung la editable textarea.

---

## 12. Design Tokens Summary

### 12.1 Spacing dac thu cho Pharmacy

| Token | Gia tri | Dung cho |
|-------|---------|---------|
| --rx-item-row-height | 64px | Chieu cao moi dong thuoc trong table |
| --rx-item-row-gap | 4px | Khoang cach giua cac dong thuoc |
| --rx-search-height | 56px | Chieu cao thanh tim kiem thuoc |
| --rx-action-bar-height | 64px | Chieu cao thanh hanh dong (sticky bottom) |
| --rx-context-panel-width | 40% | Do rong Context Panel (desktop) |
| --rx-queue-sidebar-width | 320px | Do rong sidebar Pharmacy Queue (desktop) |
| --rx-alert-padding | 16px | Padding trong cua alert banner |
| --rx-alert-border-left | 4px | Do day border trai cua alert |

### 12.2 Z-index Hierarchy

| Layer | Z-index | Component |
|-------|---------|-----------|
| Page content | 0 | Prescription Editor, Queue |
| Sticky Patient Banner | 10 | Patient Banner |
| Sticky Action Bar | 10 | Action Bar (bottom) |
| Dropdown/Popover | 50 | DrugSearchAutocomplete dropdown, DrugInfoPanel |
| Side Sheet | 100 | Template Picker, Catalog management |
| Modal Dialog | 200 | Safety Alert Dialog (Interaction, Allergy) |
| Toast Notification | 300 | Success/Error toasts |

---

## 13. Usability Testing Plan

### 13.1 Test Scenarios — Bac si Ke don

| # | Scenario | Task | Success Criteria | Thoi gian muc tieu |
|---|----------|------|-------------------|-------------------|
| T01 | Ke don moi tu encounter | Tim thuoc, nhap lieu, gui don | Hoan thanh khong loi | < 60 giay |
| T02 | Ke don tu template | Chon mau don, gui | Hoan thanh | < 20 giay (3 clicks) |
| T03 | Xu ly canh bao Critical | He thong hien thi canh bao, bac si doi thuoc | Bac si doi thuoc (khong bo qua) | < 30 giay |
| T04 | Xu ly canh bao Major | He thong hien thi, bac si nhap ly do | Nhap ly do >= 20 ky tu | < 45 giay |
| T05 | Ke don tiep (refill) | Chon don cu, chinh sua, gui | Hoan thanh | < 30 giay |
| T06 | Huy don thuoc | Chon ly do, nhap chi tiet, xac nhan | Hoan thanh voi ly do | < 20 giay |
| T07 | Ke don gay nghien | Ke don voi quy trinh dac biet | Nhan biet mau don khac, tuan thu gioi han | < 90 giay |
| T08 | Tim thuoc tieng Viet | Go ten khong dau, tim thay thuoc | Tim dung thuoc | < 10 giay |

### 13.2 Test Scenarios — Duoc si

| # | Scenario | Task | Success Criteria | Thoi gian muc tieu |
|---|----------|------|-------------------|-------------------|
| T09 | Duyet don thuoc | Mo don tu queue, kiem tra, duyet | Duyet thanh cong | < 30 giay |
| T10 | Tu choi don | Mo don, nhap ly do, tu choi | Tu choi voi ly do | < 20 giay |
| T11 | Cap phat thuoc | Quet barcode, xac nhan phat | Phat du thuoc | < 60 giay |
| T12 | Barcode khong khop | Quet sai thuoc, xu ly | Nhan biet loi, quet lai | < 15 giay |
| T13 | Cap phat mot phan | Phat thieu, nhap ly do | Phat mot phan voi ly do | < 45 giay |

### 13.3 Success Metrics

| Metric | Muc tieu | Cach do |
|--------|---------|--------|
| SUS Score | >= 75 (above average) | System Usability Scale survey |
| Task completion rate | >= 95% | Quan sat usability test |
| Ke don thoi gian | < 60 giay (don moi), < 20 giay (template) | Do thoi gian |
| Error rate (ke don) | < 2% | So don co loi / tong don |
| Alert override rate | < 30% (> 70% alert co gia tri) | Analytics dashboard |
| Alert fatigue score | < 3/10 (thap = it fatigue) | Survey bac si |
| Barcode scan success rate | >= 98% | Log scan |
| Pharmacy turnaround time | < 15 phut (tu nhan don den phat) | Tracking system |
| WCAG AA compliance | 100% | Automated + manual audit |
| Keyboard-only task completion | 100% cho tat ca MVP screens | Manual testing |

### 13.4 Usability Testing Protocol

**Doi tuong**: 5-8 nguoi cho moi vai tro (bac si, duoc si, dieu duong)
**Phuong phap**: Think-aloud protocol + task completion + post-task questionnaire
**Moi truong**: Mo phong phong kham/nha thuoc (co may tinh, scanner, tablet)
**Thoi gian**: 45-60 phut/nguoi
**Ghi nhan**: Screen recording + audio + observer notes
**Phan tich**: Task time, error count, SUS score, qualitative insights

---

## 14. Handoff Notes

### 14.1 Cho Frontend Developer (fe-emr)

- Tech stack: Next.js 14 App Router + shadcn/ui + Tailwind CSS + React Hook Form + Zod
- Component library: su dung shadcn/ui lam base, extend cho healthcare components
- State management: Zustand cho prescription draft state (giư du lieu khi chuyen tab)
- Data fetching: TanStack Query cho drug search (debounce 300ms), prescription CRUD
- Form: React Hook Form + Zod validation cho DosageForm, CancelDialog
- Realtime: WebSocket hoac polling 30s cho Pharmacy Queue
- Barcode: su dung hidden input + onBlur event cho USB scanner (MVP)
- Print: CSS @media print + react-to-print library
- i18n: next-intl cho labels, nhung ten thuoc/lieu dung su dung data tu database (khong dich)

### 14.2 Cho QA Engineer (qa-emr)

- Test WCAG AA: contrast ratios, keyboard navigation, screen reader cho TAT CA man hinh
- Test Patient Safety: drug interaction alerts KHONG THE bi bo qua khi Critical
- Test Controlled Substance: don gay nghien co gioi han 7 ngay, khong refill
- Test Barcode: ket qua khop va khong khop
- Test Responsive: desktop + tablet (prescription editor, pharmacy queue)
- Test Edge cases: ke don khi khong co di ung data, khi thuoc het kho, khi nhieu canh bao cung luc

### 14.3 Cho BA Team (ba-emr)

- UX phat hien: Can lam ro quy trinh khi he thong drug interaction KHONG KHA DUNG (downtime) — bac si co duoc ke don khong? De xuat: cho phep ke voi canh bao "He thong kiem tra tuong tac khong kha dung — vui long kiem tra thu cong"
- UX phat hien: Can dinh nghia ro "thuoc dang dung" — chi thuoc ke tai co so hay ca thuoc tu bao cao? De xuat: bao gom ca hai, nhung phan biet bang nguon (source icon)
- UX phat hien: Template cap co so can quy trinh phe duyet — ai duyet? Duoc si truong? Admin? Can lam ro workflow

---

> **Tai lieu nay phuc vu cac agent tiep theo:**
> - Frontend Developer (fe-emr): Implement UI components theo specs
> - QA Engineer (qa-emr): Test WCAG compliance va patient safety flows
> - Backend Developer (be-emr): API endpoints can thiet cho UI
>
> **Nguoi tao**: UX-EMR Agent | **Ngay**: 2026-03-17 | **Phien ban**: 1.0
