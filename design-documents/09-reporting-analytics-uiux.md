# Module 09: Bao cao & Phan tich — UX Design Specification

## Lich su thay doi

| Phien ban | Ngay | Tac gia | Mo ta |
|-----------|------|---------|-------|
| 1.0 | 2026-03-17 | UX-EMR Agent | Tao tai lieu ban dau |

---

## 1. Design System — Analytics Extensions

### 1.1 Ke thua Design System chung

Module 09 ke thua toan bo design tokens tu Design System Foundation (xem `01-patient-administration-uiux.md` Section 1): color palette, typography, spacing, shadows, border radius, transitions, dark mode. Phan nay chi bo sung cac tokens dac thu cho analytics va data visualization.

### 1.2 Analytics Color Palette

#### Mau bieu do (Chart Series Colors)

Chon 8 mau co do tuong phan WCAG AA voi nen trang va nen toi, phan biet duoc boi nguoi bi color blindness (deuteranopia, protanopia). Thu tu uu tien: mau dau tien dung cho series chinh.

```css
/* Chart Series — 8 mau chinh */
--chart-series-1: #2563EB;   /* Xanh duong — primary series */
--chart-series-2: #16A34A;   /* Xanh la */
--chart-series-3: #EA580C;   /* Cam */
--chart-series-4: #7C3AED;   /* Tim */
--chart-series-5: #DB2777;   /* Hong */
--chart-series-6: #CA8A04;   /* Vang dam */
--chart-series-7: #0891B2;   /* Cyan */
--chart-series-8: #4B5563;   /* Xam dam */

/* Chart Series — Dark mode */
[data-theme="dark"] {
  --chart-series-1: #60A5FA;
  --chart-series-2: #4ADE80;
  --chart-series-3: #FB923C;
  --chart-series-4: #A78BFA;
  --chart-series-5: #F472B6;
  --chart-series-6: #FACC15;
  --chart-series-7: #22D3EE;
  --chart-series-8: #9CA3AF;
}
```

**Quy tac su dung chart colors:**
- Luon dung pattern (dashed, dotted, hatched) kem mau de ho tro color blindness
- Khi chi co 2 series: dung series-1 va series-3 (xanh vs cam — phan biet tot nhat)
- Khi hien thi actual vs target: actual = series-1 (solid), target = neutral-400 (dashed)
- Khi hien thi actual vs forecast: actual = series-1 (solid), forecast = series-1 (dashed + confidence band opacity 0.15)

#### Mau trang thai KPI (KPI Status Colors)

```css
/* KPI tren muc tieu — tot */
--kpi-positive: #16A34A;
--kpi-positive-bg: #F0FDF4;
--kpi-positive-icon: 'trending-up';     /* Lucide icon */

/* KPI dat muc tieu — binh thuong */
--kpi-neutral: #6B7280;
--kpi-neutral-bg: #F9FAFB;
--kpi-neutral-icon: 'minus';

/* KPI duoi muc tieu — can chu y */
--kpi-negative: #DC2626;
--kpi-negative-bg: #FEF2F2;
--kpi-negative-icon: 'trending-down';

/* KPI canh bao — gan nguong */
--kpi-warning: #CA8A04;
--kpi-warning-bg: #FEFCE8;
--kpi-warning-icon: 'alert-triangle';
```

#### Mau Heatmap

```css
/* Heatmap gradient — tu thap den cao */
--heatmap-0: #F1F5F9;     /* Khong co du lieu / gia tri 0 */
--heatmap-1: #DBEAFE;     /* Thap */
--heatmap-2: #93C5FD;
--heatmap-3: #60A5FA;
--heatmap-4: #3B82F6;     /* Trung binh */
--heatmap-5: #2563EB;
--heatmap-6: #1D4ED8;
--heatmap-7: #1E40AF;     /* Cao */

/* Diverging heatmap (VD: so sanh voi ky truoc: giam — khong doi — tang) */
--heatmap-neg-3: #DC2626;
--heatmap-neg-2: #F87171;
--heatmap-neg-1: #FCA5A5;
--heatmap-zero: #F1F5F9;
--heatmap-pos-1: #86EFAC;
--heatmap-pos-2: #4ADE80;
--heatmap-pos-3: #16A34A;
```

#### Mau Funnel & Waterfall

```css
/* Funnel chart — gradient tu dam den nhat */
--funnel-1: #1E40AF;
--funnel-2: #2563EB;
--funnel-3: #3B82F6;
--funnel-4: #60A5FA;
--funnel-5: #93C5FD;

/* Waterfall chart */
--waterfall-increase: #16A34A;
--waterfall-decrease: #DC2626;
--waterfall-total: #2563EB;
--waterfall-subtotal: #7C3AED;
```

### 1.3 Analytics Typography bo sung

```css
/* So lieu lon (KPI card value) */
--text-kpi-value: 2.25rem;      /* 36px — so lon tren KPI card */
--text-kpi-value-sm: 1.5rem;    /* 24px — KPI card thu gon */
--font-kpi-value: 700;          /* Bold */
--font-kpi-value-family: 'Inter', system-ui, sans-serif;  /* Tabular nums */

/* Chart labels */
--text-chart-label: 0.6875rem;  /* 11px — axis labels, legend */
--text-chart-tooltip: 0.8125rem; /* 13px — tooltip content */

/* So tien VND */
--font-currency: 'JetBrains Mono', monospace;  /* Dam bao canh hang so */
```

**Quy tac hien thi so:**
- So tien VND: `font-variant-numeric: tabular-nums;` de cac chu so canh hang
- So lon: rut gon voi don vi (1.25 ty, 125.5 tr, 12.5 tr) — tooltip hien thi day du
- Phan tram: 1 chu so thap phan (85.2%), tooltip hien thi 2 chu so
- Thoi gian: "25 phut", "1g 30p", "2 ngay"
- Ngay thang: dd/MM/yyyy (Viet Nam format), "17/03/2026"

### 1.4 Spacing & Layout cho Dashboard

```css
/* Dashboard grid */
--dashboard-grid-cols: 12;
--dashboard-grid-gap: 16px;        /* Khoang cach giua widgets */
--dashboard-widget-padding: 20px;  /* Padding trong widget */
--dashboard-widget-radius: 8px;    /* Bo goc widget */
--dashboard-header-height: 64px;   /* Header co dinh */
--dashboard-filter-height: 48px;   /* Filter bar */

/* KPI card */
--kpi-card-min-width: 200px;
--kpi-card-height: 120px;
--kpi-card-padding: 16px;

/* Chart widget */
--chart-min-height: 280px;
--chart-header-height: 44px;      /* Ten bieu do + actions */
--chart-legend-height: 32px;
```

### 1.5 Animation & Transitions

```css
/* So lieu thay doi — count up animation */
--animation-count-up: 800ms ease-out;

/* Chart appear — fade + slide up */
--animation-chart-enter: 400ms ease-out;

/* KPI sparkline — draw animation */
--animation-sparkline-draw: 600ms ease-in-out;

/* Widget loading — skeleton pulse */
--animation-skeleton: 1.5s ease-in-out infinite;

/* Refresh indicator */
--animation-refresh-spin: 1s linear infinite;

/* Drill-down transition */
--transition-drill-down: 300ms ease;
```

**Quy tac animation:**
- Tat ca animation ton trong `prefers-reduced-motion: reduce` — chuyen sang instant transition
- Count-up animation chi chay khi widget vua load, khong chay khi auto-refresh (de tranh distraction)
- Chart animations chi chay lan dau, khong chay khi data update (chi update values)

---

## 2. User Personas

### 2.1 Persona: Giam doc benh vien

| Thuoc tinh | Chi tiet |
|------------|----------|
| **Ten dai dien** | PGS.TS. Tran Minh Duc, 55 tuoi |
| **Vai tro** | Giam doc Benh vien Da khoa |
| **Kinh nghiem** | 25 nam lam sang, 8 nam quan ly |
| **Tech proficiency** | Thap-Trung binh (quen dung Excel, PowerPoint) |
| **Thiet bi** | Laptop (80%), iPad (15%), dien thoai (5%) |
| **Tan suat dung M09** | Hang ngay sang som (7:00-7:30), hop giao ban |

**Boi canh su dung:**
- Xem tong quan hoat dong benh vien truoc hop giao ban sang
- So sanh hieu suat cac khoa trong hop ban giam doc hang thang
- Trinh bay so lieu cho Hoi dong quan tri, So Y te
- Xem xu huong doanh thu de ra quyet dinh dau tu

**Nhu cau chinh:**
- Dashboard tong quan 1 man hinh, khong can click nhieu
- So lieu lon, ro rang, xem duoc tu xa (trinh chieu TV)
- So sanh ky truoc (thang nay vs thang truoc, nam nay vs nam truoc)
- Xuat PDF dep de trinh bay trong hop
- Tieng Viet hoan toan, thuat ngu quen thuoc

**Diem dau (Pain Points):**
- Khong quen voi bieu do phuc tap (scatter, cohort)
- Khong muon phai chon nhieu bo loc de co so lieu
- Can so lieu chinh xac — khong chap nhan sai lech lon
- Thuong xem tren iPad khi di round — man hinh nho

**Thiet ke can dap ung:**
- Pre-built executive dashboard khong can cau hinh
- KPI cards voi so lieu lon (36px), contrast cao
- Default date range hop ly (hom nay, thang nay, nam nay)
- Export PDF 1-click voi logo benh vien
- Responsive tot tren iPad landscape

---

### 2.2 Persona: Truong khoa lam sang

| Thuoc tinh | Chi tiet |
|------------|----------|
| **Ten dai dien** | TS.BS. Nguyen Thi Lan, 42 tuoi |
| **Vai tro** | Truong khoa Noi tong hop |
| **Kinh nghiem** | 15 nam lam sang, 5 nam quan ly khoa |
| **Tech proficiency** | Trung binh (dung EMR hang ngay) |
| **Thiet bi** | Desktop workstation (90%), tablet (10%) |
| **Tan suat dung M09** | Hang ngay (cuoi ngay), hang tuan (bao cao khoa) |

**Boi canh su dung:**
- Theo doi KPI lam sang cua khoa: thoi gian cho, TAT xet nghiem, ty le hoan thanh benh an
- Danh gia hieu suat bac si trong khoa de phan cong
- Phan tich benh tat de chuan bi bao cao SYT
- Theo doi xu huong ke don khang sinh (antibiotic stewardship)

**Nhu cau chinh:**
- Loc theo khoa cua minh la default
- So sanh hieu suat giua cac bac si (nhung bao mat, khong de bac si thay cua nhau)
- Canh bao khi KPI vuot nguong
- Drill-down tu tong quan xuong chi tiet

**Diem dau (Pain Points):**
- Qua nhieu so lieu nhung khong biet so nao quan trong
- Khong co thoi gian tao bao cao tu dau — can pre-built
- Can biet nhanh "khoa toi co van de gi khong" trong 30 giay

**Thiet ke can dap ung:**
- Department-scoped view mac dinh (tu filter theo khoa)
- KPI dashboard voi nguong canh bao ro rang (xanh/vang/do)
- Alert panel hien thi cac KPI dang vuot nguong
- Quick drill-down: click KPI card -> chi tiet

---

### 2.3 Persona: Ke toan truong / Truong phong Tai chinh

| Thuoc tinh | Chi tiet |
|------------|----------|
| **Ten dai dien** | CN. Pham Hoang Nam, 48 tuoi |
| **Vai tro** | Truong phong Tai chinh - Ke toan |
| **Kinh nghiem** | 20 nam ke toan benh vien |
| **Tech proficiency** | Trung binh-Cao (thanh thao Excel, phan mem ke toan) |
| **Thiet bi** | Desktop (95%), laptop (5%) |
| **Tan suat dung M09** | Hang ngay (doanh thu), hang thang (bao cao tai chinh) |

**Boi canh su dung:**
- Theo doi doanh thu hang ngay theo nguon (vien phi, BHYT, dich vu)
- Kiem soat cong no phai thu, phan tich aging
- Lap bao cao tai chinh hang thang cho Ban giam doc
- Doi chieu doanh thu BHYT voi du lieu giam dinh
- Du toan ngan sach dua tren xu huong

**Nhu cau chinh:**
- So lieu chinh xac tuyet doi (khong lam tron qua muc)
- Xuat Excel de tiep tuc xu ly trong phan mem ke toan
- So sanh YoY, MoM de phat hien bat thuong
- Bao cao theo mau ke toan Viet Nam

**Diem dau (Pain Points):**
- Phai tu tinh toan lai so lieu tu nhieu nguon
- Format so VND khong nhat quan giua cac man hinh
- Can chi tiet giao dich (drill-down den tung hoa don)

**Thiet ke can dap ung:**
- DataTable voi full precision (khong rut gon so tien)
- Export Excel giu nguyen format so, co header benh vien
- Drill-down: tong doanh thu -> khoa -> bac si -> giao dich
- Currency format nhat quan: 1.250.000 d (dung dau cham phan cach hang nghin)

---

### 2.4 Persona: Quan ly chat luong

| Thuoc tinh | Chi tiet |
|------------|----------|
| **Ten dai dien** | ThS. Le Thi Huong, 38 tuoi |
| **Vai tro** | Phong Quan ly chat luong benh vien |
| **Kinh nghiem** | 10 nam quan ly chat luong y te |
| **Tech proficiency** | Trung binh (quen dung phan mem QLCL) |
| **Thiet bi** | Desktop (85%), laptop (15%) |
| **Tan suat dung M09** | Hang tuan (KPI), hang quy (bao cao BYT) |

**Boi canh su dung:**
- Thu thap chi so chat luong cho bo tieu chi BYT (Thong tu 54/2017)
- Tong hop khao sat hai long benh nhan
- Phan tich benh tat de bao cao CDC/SYT
- Theo doi chi so NPS va xu ly phan hoi tieu cuc

**Nhu cau chinh:**
- Bao cao san theo mau BYT, SYT
- Xuat PDF co header benh vien, chu ky dien tu
- So sanh chi so voi muc tieu BYT
- Canh bao khi diem hai long giam

**Thiet ke can dap ung:**
- Pre-built regulatory report templates (mau BYT, CDC)
- Export PDF voi dinh dang chinh thuc
- KPI comparison voi muc tieu quoc gia
- Satisfaction trend voi NPS score noi bat

---

## 3. Layout Architecture

### 3.1 Cau truc tong the Module 09

```
+------------------------------------------------------------------+
| GLOBAL HEADER (64px)                                              |
| [Logo] [Module Nav] [Notifications] [User Menu]                   |
+------------------------------------------------------------------+
| SIDEBAR (240px, collapsible)  | MAIN CONTENT AREA                |
|                                |                                   |
| Dashboard                      | +-------------------------------+ |
|   Van hanh (F09-01)           | | FILTER BAR (48px)             | |
|   Lam sang (F09-02)           | | [Date Range] [Khoa] [Co so]   | |
|   Tai chinh (F09-03)          | +-------------------------------+ |
|                                |                                   |
| Phan tich                      | +-------------------------------+ |
|   Benh nhan (F09-04)          | | DASHBOARD / REPORT CONTENT    | |
|   Bac si (F09-05)             | |                               | |
|   Benh tat (F09-06)           | | [KPI Cards Row]               | |
|   Don thuoc (F09-07)          | |                               | |
|   Lich hen (F09-08)           | | [Chart Widget] [Chart Widget] | |
|   Doanh thu (F09-09)          | |                               | |
|   Ton kho (F09-10)            | | [Chart Widget] [DataTable]    | |
|   Xet nghiem (F09-11)         | |                               | |
|   CDHA (F09-12)               | +-------------------------------+ |
|                                |                                   |
| Nang cao                       | +-------------------------------+ |
|   Cohort (F09-13)             | | FOOTER BAR                    | |
|   Luu giu BN (F09-14)         | | Last updated: 5s ago [Refresh]| |
|   Hai long (F09-15)           | | [Export PDF] [Export Excel]    | |
|   Du bao (F09-16)             | +-------------------------------+ |
|                                |                                   |
| Cong cu                        |                                   |
|   Report Builder (F09-19)      |                                   |
|   Lich gui BC (F09-20)         |                                   |
|   Xuat du lieu (F09-18)        |                                   |
|   Tich hop BI (F09-17)         |                                   |
+------------------------------------------------------------------+
```

### 3.2 Responsive Breakpoints

| Breakpoint | Chieu rong | Layout | Doi tuong |
|------------|-----------|--------|-----------|
| Desktop XL | >= 1440px | Sidebar + 3-col grid | Workstation, TV dashboard |
| Desktop | 1024-1439px | Sidebar + 2-col grid | Laptop |
| Tablet | 768-1023px | Collapsible sidebar + 1-2 col | iPad bedside |
| Mobile | < 768px | Bottom nav + 1 col, stacked KPIs | Dien thoai (limited) |

### 3.3 Dashboard Grid System

- Grid 12 cot, gap 16px
- Widget sizes (cols x rows):
  - KPI Card: 2x1 (small), 3x1 (medium), 4x1 (large)
  - Chart Widget: 4x2 (small), 6x2 (medium), 6x3 (large), 12x3 (full-width)
  - DataTable: 6x3 (half), 12x3 (full-width)
  - Alert Panel: 3x2 (sidebar), 12x1 (banner)

### 3.4 Page Layout Patterns

**Pattern A: KPI Dashboard** (dung cho F09-01, F09-02, F09-03)
```
[Filter Bar                                                    ]
[KPI][KPI][KPI][KPI][KPI][KPI]          <- Row 1: 6 KPI cards
[====== Chart ======][====== Chart ======] <- Row 2: 2 charts
[====== Chart ======][==== DataTable ====] <- Row 3: chart + table
[============ Alert / Notification Panel ============]  <- Row 4
```

**Pattern B: Analysis Deep-dive** (dung cho F09-04 den F09-12)
```
[Filter Bar                                                    ]
[KPI][KPI][KPI][KPI]                    <- Row 1: 4 KPI summary
[============ Primary Chart (full width) ============]  <- Row 2
[====== Chart ======][====== Chart ======] <- Row 3: 2 charts
[=================== DataTable (full width) ==================] <- Row 4
```

**Pattern C: Report Builder** (dung cho F09-19)
```
[====== Config Panel (left 40%) ======][== Preview (right 60%) ==]
```

---

## 4. Screen Inventory

### 4.1 Danh sach man hinh

| # | Man hinh | Feature | Phase | Priority | Roles |
|---|----------|---------|-------|----------|-------|
| S01 | Dashboard van hanh | F09-01 | 5A | P0 | Admin, DeptHead, Doctor |
| S02 | KPI lam sang | F09-02 | 5A | P0 | Admin, DeptHead, Doctor |
| S03 | KPI tai chinh | F09-03 | 5A | P0 | Admin, Finance |
| S04 | Phan tich benh nhan | F09-04 | 5A | P1 | Admin, DeptHead |
| S05 | Hieu suat bac si | F09-05 | 5A | P1 | Admin, DeptHead |
| S05b | Hieu suat ca nhan (self-view) | F09-05 | 5A | P1 | Doctor |
| S06 | Thong ke benh tat | F09-06 | 5A | P1 | Admin, DeptHead, Doctor |
| S07 | Phan tich don thuoc | F09-07 | 5B | P2 | Admin, DeptHead, Pharmacist |
| S08 | Phan tich lich hen | F09-08 | 5B | P2 | Admin, DeptHead, Receptionist |
| S09 | Phan tich doanh thu | F09-09 | 5B | P2 | Admin, Finance |
| S10 | Phan tich ton kho | F09-10 | 5B | P2 | Admin, Pharmacist |
| S11 | Phan tich xet nghiem | F09-11 | 5B | P2 | Admin, DeptHead, LabTech |
| S12 | Phan tich CDHA | F09-12 | 5B | P2 | Admin, DeptHead |
| S13 | Phan tich cohort | F09-13 | 6+ | P3 | Admin, DeptHead |
| S14 | Phan tich luu giu BN | F09-14 | 6+ | P3 | Admin |
| S15 | Phan tich hai long | F09-15 | 6+ | P3 | Admin, QualityMgr |
| S16 | Phan tich du bao | F09-16 | 6+ | P3 | Admin, Finance, DeptHead |
| S17 | Report Builder | F09-19 | 5B | P2 | Admin, DeptHead, Doctor |
| S18 | Lich gui bao cao | F09-20 | 5B | P2 | Admin, DeptHead |
| S19 | Trung tam xuat du lieu | F09-18 | 5A | P0 | All (theo quyen) |
| S20 | Quan ly BI connections | F09-17 | 6+ | P3 | Admin |
| S21 | Drill-down detail view | All | 5A | P0 | Theo role cha |
| S22 | Print / PDF preview | F09-18 | 5A | P1 | All (theo quyen) |

### 4.2 Phan loai MVP

**Phase 5A (Sprint 11-12, Sep 2026) — 9 man hinh:**
S01, S02, S03, S04, S05, S05b, S06, S19, S21, S22

**Phase 5B (Sprint 13-14, Oct 2026) — 7 man hinh:**
S07, S08, S09, S10, S11, S12, S17, S18

**Phase 6+ (Nov-Dec 2026) — 5 man hinh:**
S13, S14, S15, S16, S20

---

## 5. Wireframe Descriptions

### 5.1 S01 — Dashboard van hanh (F09-01)

**Muc dich**: Tong quan hoat dong benh vien theo ngay, real-time, xem duoc trong 5 giay.

**Layout (Pattern A):**

```
+------------------------------------------------------------------+
| Dashboard Van hanh                                                |
| [Co so: v Tat ca co so] [Ngay: v Hom nay 17/03/2026] [Refresh]  |
+------------------------------------------------------------------+
| [KPI-1]      [KPI-2]      [KPI-3]      [KPI-4]      [KPI-5]     |
| Luot kham    Dang cho     Doanh thu    Cong suat    Don thuoc     |
|   324         28           125.5tr     giuong 85%     280        |
| +12% vs hqua  real-time   +8% vs hqua  170/200     -5% vs hqua  |
| [sparkline]               [sparkline]               [sparkline]   |
+------------------------------------------------------------------+
|                                                                    |
| +--- Doanh thu tich luy (6 col) ---+ +-- Luot kham/khoa (6c) --+ |
| | Line chart                        | | Horizontal bar chart     | |
| | X: gio (7h-17h)                   | | Khoa Noi:     ████ 85   | |
| | Y: trieu VND                      | | Khoa Ngoai:   ███ 72    | |
| | Series: Hom nay vs Hom qua        | | Khoa Nhi:     ██ 45     | |
| | (dashed line for hom qua)         | | Cap cuu:      ██ 38     | |
| |                                    | | Khoa San:     █ 28      | |
| +------------------------------------+ +--------------------------+ |
|                                                                    |
| +--- Hang doi & Xu ly (6 col) -----+ +-- Lich hen sap toi (6c)-+ |
| | XN dang cho:  45  [===----] 75%   | | 09:30 Nguyen Van A - Noi | |
| | CDHA dang cho: 12 [==-----] 40%   | | 09:45 Tran Thi B - Ngoai | |
| | Thuoc chua phat: 15 [=----] 20%   | | 10:00 Le Van C - Nhi     | |
| |                                    | | 10:15 Pham Thi D - San   | |
| | [Xem chi tiet ->]                  | | 10:30 Hoang Van E - Noi  | |
| +------------------------------------+ +--------------------------+ |
|                                                                    |
| Cap nhat luc: 09:15:30 (5 giay truoc)  [Xuat PDF] [Xuat Excel]  |
+------------------------------------------------------------------+
```

**Dac ta tuong tac:**

1. **KPI Cards** (5 cards, moi card 2.4 col):
   - Hien thi: ten chi so, gia tri hien tai (text-kpi-value, 36px bold), sparkline 7 ngay, % thay doi vs ky truoc
   - Mau % thay doi: xanh la (tang tot), do (giam xau), xam (khong doi)
   - Click vao KPI card -> drill-down den man hinh chi tiet tuong ung
   - KPI "Dang cho" co dot nhap mau cam khi > 20 nguoi, do khi > 40 nguoi
   - Auto-refresh moi 30 giay cho "Dang cho", moi 60 giay cho cac KPI khac

2. **Filter Bar**:
   - Co so: dropdown cac chi nhanh cua tenant, mac dinh "Tat ca co so"
   - Ngay: date picker, mac dinh "Hom nay", cho phep chon ngay khac
   - Refresh: icon button, click de refresh thu cong, hover hien thi "Cap nhat luc..."
   - Auto-refresh indicator: icon xoay nhe khi dang refresh

3. **Charts**:
   - Hover tren data point -> tooltip hien thi gia tri chinh xac
   - Click tren bar chart (khoa) -> drill-down den dashboard cua khoa do
   - Chart co "View more" link o goc phai de chuyen sang man hinh chi tiet

4. **Hang doi & Xu ly**:
   - Progress bar: xanh la < 50%, vang 50-80%, do > 80%
   - Click "Xem chi tiet" -> chuyen sang module tuong ung (M05, M06, M04)

5. **Responsive (tablet)**:
   - KPI cards: 3 + 2 (2 hang)
   - Charts: stacked 1 col
   - Hang doi: thu gon thanh summary bar

---

### 5.2 S02 — KPI lam sang (F09-02)

**Muc dich**: Chi so chat luong kham chua benh, theo doi xu huong va phat hien bat thuong.

```
+------------------------------------------------------------------+
| KPI Lam sang                                                      |
| [Khoa: v Tat ca] [Ky: v Thang nay] [So sanh: v Thang truoc]     |
+------------------------------------------------------------------+
| [KPI]         [KPI]         [KPI]          [KPI]                  |
| TG cho kham   TG kham TB   Tai kham 30d   Hoan thanh BA          |
|   25 phut       18 phut       8.5%           92%                  |
| Giam 10%      Khong doi     Tang 2%        Muc tieu: 95%         |
| Muc tieu <30  Target 15-25  Target <10%    [progress bar: 92%]   |
+------------------------------------------------------------------+
| [KPI]         [KPI]         [KPI]          [KPI]                  |
| Pathway       Xu ly canh    TAT XN        TAT CDHA               |
| Compliance    bao           TB             TB                     |
|   78%           96%          45 phut        90 phut               |
| Target: 85%   Target >95%   SLA: 60p      SLA: 120p              |
| [warn: vang]  [ok: xanh]   [ok: xanh]    [ok: xanh]             |
+------------------------------------------------------------------+
|                                                                    |
| +--- Xu huong KPI theo thoi gian (12 col) ---------------------+ |
| | Multi-line chart                                               | |
| | X: ngay trong thang (1-17/03)                                 | |
| | Y: gia tri (auto-scale)                                       | |
| | Toggle legend: [x]TG cho [x]TG kham [ ]TAT XN [ ]TAT CDHA   | |
| | Duong muc tieu: dashed horizontal line                        | |
| | Hover: tooltip voi gia tri tat ca series tai diem do           | |
| +---------------------------------------------------------------+ |
|                                                                    |
| +--- KPI theo khoa (Heatmap, 6c) --+ +-- Canh bao KPI (6c) ---+ |
| | Rows: cac khoa                     | | ! Khoa Nhi: TG cho     | |
| | Cols: 8 KPIs                       | |   42 phut (> 30p)      | |
| | Cell: mau theo muc dat/khong dat   | |   [Xem chi tiet ->]    | |
| | Xanh = dat, Vang = gan, Do = miss  | |                        | |
| |                                     | | ! Khoa Ngoai: Pathway  | |
| | Click cell -> drill-down            | |   65% (< 85% target)  | |
| |                                     | |   [Xem chi tiet ->]    | |
| +-------------------------------------+ +------------------------+ |
|                                                                    |
|                              [Xuat PDF mau BYT] [Xuat Excel]     |
+------------------------------------------------------------------+
```

**Dac ta tuong tac:**

1. **KPI Cards (2 hang x 4 cards)**:
   - Moi KPI card hien thi: ten, gia tri, thay doi vs ky truoc, muc tieu
   - Mau trang thai: xanh la (dat target), vang (gan target, trong 10%), do (miss target)
   - Progress bar cho KPI dang ty le %
   - Click -> drill-down hien thi trend chi tiet cua KPI do

2. **Heatmap "KPI theo khoa"**:
   - Ma mau 3 cap: xanh (dat), vang (80-100% target), do (< 80% target)
   - Hover cell -> tooltip: "Khoa Nhi - TAT XN: 72 phut (SLA: 60 phut)"
   - Click cell -> chuyen sang trang chi tiet cua khoa do + KPI do

3. **Canh bao KPI** (Alert Panel):
   - Chi hien thi KPI dang vuot nguong (violation)
   - Sap xep theo muc do nghiem trong (do truoc, vang sau)
   - "Xem chi tiet" -> drill-down

---

### 5.3 S03 — KPI tai chinh (F09-03)

```
+------------------------------------------------------------------+
| KPI Tai chinh                                                     |
| [Ky: v Thang 03/2026] [So sanh: v Thang 02/2026] [Co so: v All] |
+------------------------------------------------------------------+
| [KPI]           [KPI]          [KPI]          [KPI]               |
| Doanh thu thang Thu hoi CN     BHYT/Tong DT  Claim tu choi       |
|   2.85 ty        94.2%          62%            3.8%               |
| +12% MoM       Target >95%    (tham khao)    Target <5%          |
+------------------------------------------------------------------+
| [KPI]           [KPI]          [KPI]                              |
| DT TB/luot      CP thuoc/luot  AR >90 ngay                       |
|   450.000d       125.000d       320 tr                            |
| +5% MoM        -3% MoM        < 5% tong AR                      |
+------------------------------------------------------------------+
|                                                                    |
| +--- Doanh thu theo nguon (Stacked bar, 6c) --+                  |
| | X: ngay/tuan/thang (tuy chon)                |                  |
| | Y: trieu VND                                  |                  |
| | Stacks: Vien phi | BHYT | Dich vu | Thuoc    |                  |
| | Toggle: [x]Vien phi [x]BHYT [x]DV [x]Thuoc   |                  |
| +-----------------------------------------------+                  |
|                                                                    |
| +--- Cong no Aging (Horizontal stacked, 6c) ---+                 |
| | 0-30 ngay:   ████████████████ 850tr (65%)     |                 |
| | 31-60 ngay:  █████████ 250tr (19%)            |                 |
| | 61-90 ngay:  ████ 130tr (10%)                  |                 |
| | >90 ngay:    ██ 70tr (5%)   [Canh bao!]       |                 |
| +-----------------------------------------------+                  |
|                                                                    |
| +--- Top 10 dich vu DT cao nhat (6c) --+ +- Waterfall (6c) ----+ |
| | 1. Kham noi tong quat    320tr        | | Doanh thu gop 2.85ty | |
| | 2. Sieu am bung          185tr        | | - Chi phi thuoc 800tr | |
| | 3. XN sinh hoa           165tr        | | - Chi phi VT   200tr  | |
| | 4. CT Scanner            150tr        | | - Nhan cong    1.2ty  | |
| | ...                                    | | = Loi nhuan    650tr  | |
| +----------------------------------------+ +----------------------+ |
|                                                                    |
|                              [Xuat PDF ke toan] [Xuat Excel]     |
+------------------------------------------------------------------+
```

---

### 5.4 S04 — Phan tich benh nhan (F09-04)

```
+------------------------------------------------------------------+
| Phan tich Benh nhan                                               |
| [Ky: v Quy 1/2026] [Doi tuong: v Tat ca] [Khoa: v Tat ca]      |
+------------------------------------------------------------------+
| [KPI]         [KPI]         [KPI]         [KPI]                   |
| Tong BN moi   BN ngoai tru  BN noi tru    BN cap cuu             |
|   4,520        3,800 (84%)   520 (12%)     200 (4%)              |
| +15% QoQ                                                         |
+------------------------------------------------------------------+
|                                                                    |
| +--- Phan bo tuoi & Gioi (Pyramid, 6c) -+ +- Dia ly (Map/bar,6)+|
| | Nam (left)    |    Nu (right)           | | TP.HCM:    ████ 65%| |
| | 60+    ███    |    ████                 | | Binh Duong: ██ 12% | |
| | 40-59  █████  |    ██████               | | Dong Nai:   █ 8%   | |
| | 18-39  ████   |    █████                | | Long An:    █ 5%   | |
| | 6-17   ██     |    ██                   | | Khac:       █ 10%  | |
| | 0-5    █      |    █                    | |                     | |
| +----------------------------------------+ +---------------------+ |
|                                                                    |
| +--- BN moi theo thoi gian (Line, 12c) -------------------------+|
| | X: tuan/thang                                                   ||
| | Y: so benh nhan moi                                            ||
| | Series: Tong | BHYT | Vien phi | BH tu nhan                    ||
| +----------------------------------------------------------------+|
|                                                                    |
| +--- Heatmap: luot kham theo thu & gio (6c) -+ +- Top 10 ICD(6)+|
| | Rows: Thu 2 - CN                            | | J06.9  ███ 340 | |
| | Cols: 7h - 20h                               | | I10    ██ 285  | |
| | Color: so luot kham                          | | E11    ██ 220  | |
| | -> Phat hien peak hours                      | | K29    █ 180   | |
| +----------------------------------------------+ +----------------+ |
|                                                                    |
|                              [Xuat CSV] [Xuat Excel] [Xuat PDF]  |
+------------------------------------------------------------------+
```

---

### 5.5 S05 — Hieu suat bac si (F09-05)

**Luu y RBAC**: Truong khoa chi xem bac si trong khoa. Bac si chi xem ban than (S05b).

```
+------------------------------------------------------------------+
| Hieu suat Bac si                                                  |
| [Khoa: v Khoa Noi] [Ky: v Thang 03/2026] [Sap xep: v Luot kham]|
+------------------------------------------------------------------+
|                                                                    |
| +--- Bang xep hang (DataTable, 12 col, sortable) ---------------+|
| | # | Bac si        | Luot  | DT truc  | TG kham | Retention |  ||
| |   |               | kham  | tiep (tr)| TB (p)  | rate (%)  |  ||
| |---|---------------|-------|----------|---------|-----------|  ||
| | 1 | BS. Nguyen A  |  185  |   83.2   |   18    |   72%     |  ||
| | 2 | BS. Tran B    |  162  |   72.9   |   22    |   68%     |  ||
| | 3 | BS. Le C      |  148  |   66.6   |   15    |   75%     |  ||
| | 4 | BS. Pham D    |  130  |   58.5   |   25    |   60%     |  ||
| | ... (click row -> chi tiet BS)                                  ||
| +----------------------------------------------------------------+|
|                                                                    |
| +--- So sanh bac si (Bar chart, 6c) -+ +- Chi tiet BS (6c) ----+|
| | Grouped bar: 4 BS x 3 chi so       | | (Hien thi khi click    | |
| | [Luot kham] [Doanh thu] [TG kham]  | |  1 row trong table)    | |
| |                                      | | Trend 6 thang          | |
| |                                      | | Don thuoc TB: 3.2/luot | |
| |                                      | | CP thuoc TB: 95k/luot  | |
| |                                      | | Pathway comply: 82%    | |
| +--------------------------------------+ +------------------------+ |
|                                                                    |
| [CHU Y: Du lieu nay chi hien thi cho Truong khoa va Giam doc]    |
|                              [Xuat Excel (an ten)] [Xuat PDF]    |
+------------------------------------------------------------------+
```

**S05b — Self-view (Doctor xem hieu suat ca nhan):**
- Chi hien thi du lieu cua chinh bac si do
- Khong co bang xep hang, khong so sanh voi bac si khac
- Hien thi: trend ca nhan 6 thang, KPI cards, goi y cai thien

---

### 5.6 S06 — Thong ke benh tat (F09-06)

```
+------------------------------------------------------------------+
| Thong ke Benh tat                                                 |
| [Khoa: v Tat ca] [Ky: v Quy 1/2026] [Loai BN: v Tat ca]        |
+------------------------------------------------------------------+
| +--- Top 20 ICD-10 (Horizontal bar chart, 12 col) ---------------+|
| | J06.9  Nhiem trung ho hap tren         ███████████████ 2,340    ||
| | I10    Tang huyet ap                   ██████████ 1,850          ||
| | E11    Dai thao duong type 2           ████████ 1,520            ||
| | K29    Viem da day - ta trang          ██████ 1,200              ||
| | M54    Dau lung                        █████ 1,050               ||
| | (hover -> tooltip: ICD code, ten Viet + Anh, so ca, % tong)     ||
| +----------------------------------------------------------------+|
|                                                                    |
| +--- Phan bo nhom ICD-10 (Donut, 6c) -+ +- Xu huong (Line, 6c)+|
| | [Donut chart]                         | | Multi-line: top 5     | |
| | Nhiem trung: 28%                     | | nhom benh              | |
| | Tuan hoan: 22%                       | | X: thang              | |
| | Noi tiet: 15%                        | | Y: so ca              | |
| | Co xuong khop: 12%                   | |                        | |
| | Tieu hoa: 10%                        | | Hover: tooltip chi tiet| |
| | Khac: 13%                            | |                        | |
| +---------------------------------------+ +------------------------+ |
|                                                                    |
| +--- Heatmap: ICD vs Thang (12 col) ----------------------------+|
| | Rows: Top 10 ICD codes                                         ||
| | Cols: 12 thang (hoac 4 quy)                                    ||
| | Color: so ca (gradient heatmap-0 -> heatmap-7)                 ||
| | -> Phat hien tinh mua vu cua benh                              ||
| | Click cell -> drill-down: danh sach benh nhan (de-identified)  ||
| +----------------------------------------------------------------+|
|                                                                    |
| ! Canh bao: J09 (Cum) tang 150% trong 2 tuan — co the la o dich |
|                                                                    |
|                     [Xuat mau BYT] [Xuat mau CDC] [Xuat Excel]   |
+------------------------------------------------------------------+
```

---

### 5.7 S17 — Report Builder (F09-19)

**Muc dich**: Cho phep nguoi dung tu tao bao cao tuy chinh voi giao dien drag & drop.

```
+------------------------------------------------------------------+
| Tao bao cao moi                              [Luu nhap] [Huy]    |
| Ten bao cao: [Doanh thu theo khoa Q1/2026________________]       |
+------------------------------------------------------------------+
| +--- Config Panel (5 col) ----+ +--- Preview (7 col) ----------+|
| |                              | |                               ||
| | BUOC 1: Nguon du lieu        | | [Preview se hien thi o day    ||
| | ( ) Luot kham                | |  khi ban chon du cac buoc]    ||
| | (o) Doanh thu                | |                               ||
| | ( ) Don thuoc                | | [Empty state illustration]    ||
| | ( ) Xet nghiem              | | "Chon nguon du lieu va cac    ||
| | ( ) Benh nhan               | |  truong de bat dau"           ||
| | ( ) Lich hen                | |                               ||
| | ( ) Ton kho                  | |                               ||
| |                              | |                               ||
| | BUOC 2: Truong du lieu       | |                               ||
| | [Keo tha tu danh sach]       | |                               ||
| |                              | |                               ||
| | Cot (Columns):               | |                               ||
| | [x] payment_date    [x]     | |                               ||
| | [x] department_name [x]     | |                               ||
| |                              | |                               ||
| | Gia tri (Values):           | |                               ||
| | [x] SUM(amount)     [x]    | |                               ||
| | [x] COUNT(*)         [x]    | |                               ||
| |                              | |                               ||
| | Nhom theo (Group by):       | |                               ||
| | [x] department_name  [x]   | |                               ||
| | [x] MONTH(date)      [x]   | |                               ||
| |                              | |                               ||
| | BUOC 3: Bo loc               | |                               ||
| | Ngay: [01/01/2026]-[31/03]  | |                               ||
| | Khoa: [v Tat ca]            | |                               ||
| | Trang thai: [v Hoan thanh]  | |                               ||
| |                              | |                               ||
| | BUOC 4: Hien thi            | |                               ||
| | (o) Bang    ( ) Bar chart   | |                               ||
| | ( ) Line    ( ) Pie chart   | |                               ||
| |                              | |                               ||
| | [Xem truoc >>]              | |                               ||
| +------------------------------+ +-------------------------------+|
|                                                                    |
| Chia se: (o) Chi minh toi  ( ) Chia se voi role: [v Truong khoa] |
| [Xuat CSV] [Xuat Excel] [Xuat PDF]          [Luu bao cao]       |
+------------------------------------------------------------------+
```

**Dac ta tuong tac:**

1. **Buoc 1 — Nguon du lieu**: Radio button, chi chon 1 nguon chinh. Khi doi nguon, reset buoc 2.
2. **Buoc 2 — Truong du lieu**: Drag & drop tu danh sach truong kha dung vao 3 vung (Cot, Gia tri, Nhom). Moi truong co icon kieu du lieu (text, number, date). Gia tri cho phep chon aggregation (SUM, COUNT, AVG, MIN, MAX).
3. **Buoc 3 — Bo loc**: Tu dong hien thi bo loc phu hop voi nguon du lieu. Date range bat buoc.
4. **Buoc 4 — Hien thi**: Chon loai chart. "Bang" la mac dinh. Mot so chart type bi disable neu du lieu khong phu hop (VD: Pie chart can dung 1 gia tri va 1 nhom).
5. **Preview**: Click "Xem truoc" hoac tu dong cap nhat khi thay doi cau hinh. Hien thi loading skeleton khi dang query. Hien thi loi neu query timeout (> 30s).
6. **Luu**: Validate ten bao cao bat buoc. Gioi han 50 bao cao / tenant.

---

### 5.8 S18 — Lich gui bao cao tu dong (F09-20)

```
+------------------------------------------------------------------+
| Quan ly lich gui bao cao                        [+ Tao lich moi] |
+------------------------------------------------------------------+
| +--- Danh sach lich gui (DataTable, 12 col) --------------------+|
| | Ten            | Bao cao         | Tan suat   | Trang thai    ||
| |----------------|-----------------|------------|---------------||
| | BC sang GD     | Dashboard VH    | 7:00 h.ngay| [v] Hoat dong ||
| | Tong ket tuan  | KPI Lam sang    | T2 8:00    | [v] Hoat dong ||
| | BC tai chinh   | KPI Tai chinh   | Ngay 1 9:00| [ ] Tam dung  ||
| |                                                                 ||
| | [Sua] [Xoa] [Gui thu]  (actions khi hover row)                ||
| +----------------------------------------------------------------+|
|                                                                    |
| +--- Form tao lich moi (modal hoac inline expand) ---------------+|
| |                                                                  |
| | Ten lich gui: [_______________________________________]         |
| |                                                                  |
| | Chon bao cao:  [v Dashboard van hanh              ]             |
| |                                                                  |
| | Dinh dang gui: (o) PDF dinh kem   ( ) Link truy cap            |
| |                                                                  |
| | Tan suat:                                                       |
| | (o) Hang ngay  ( ) Hang tuan  ( ) Hang thang                   |
| |                                                                  |
| | Gio gui: [07] : [00]  (timezone: Asia/Ho_Chi_Minh)             |
| |                                                                  |
| | (Neu hang tuan) Ngay gui:                                       |
| | [ ] T2  [x] T3  [ ] T4  [ ] T5  [ ] T6  [ ] T7  [ ] CN       |
| |                                                                  |
| | (Neu hang thang) Ngay trong thang: [1]  (1-28)                 |
| |                                                                  |
| | Nguoi nhan (toi da 10):                                         |
| | [Search user...                    ]                             |
| | [x] BS. Nguyen Van A (a@bv.vn)   [Xoa]                        |
| | [x] BS. Tran Thi B (b@bv.vn)     [Xoa]                        |
| | [+ Them email ngoai he thong]                                   |
| |                                                                  |
| | [Preview email]           [Luu & Kich hoat]  [Huy]             |
| +----------------------------------------------------------------+|
+------------------------------------------------------------------+
```

---

### 5.9 S19 — Trung tam xuat du lieu (F09-18)

```
+------------------------------------------------------------------+
| Trung tam Xuat du lieu                                            |
+------------------------------------------------------------------+
| +--- Tab: [Xuat moi] [Lich su xuat] ----------------------------+|
|                                                                    |
| TAB: Xuat moi                                                    |
| +----------------------------------------------------------------+|
| | Chon bao cao:  [v KPI Tai chinh thang 03/2026    ]             ||
| |                                                                  |
| | Dinh dang:     (o) CSV   ( ) Excel (.xlsx)   ( ) PDF           ||
| |                                                                  |
| | Tuy chon CSV:                                                   ||
| |   [x] Bao gom header                                           ||
| |   [x] UTF-8 BOM (tuong thich Excel tieng Viet)                ||
| |                                                                  |
| | Tuy chon Excel:                                                 ||
| |   [x] Bao gom logo benh vien                                   ||
| |   [x] Dinh dang bang (borders, header colors)                  ||
| |   [x] Bao gom footer (ngay xuat, nguoi xuat)                  ||
| |                                                                  |
| | Tuy chon PDF:                                                   ||
| |   [x] Header benh vien                                         ||
| |   [x] Trang ngay ky                                            ||
| |   [ ] Watermark "MAT" (confidential)                           ||
| |   Huong giay: (o) Doc  ( ) Ngang                               ||
| |                                                                  |
| | [Xuat du lieu]                                                  ||
| +----------------------------------------------------------------+|
|                                                                    |
| TAB: Lich su xuat                                                 |
| +----------------------------------------------------------------+|
| | Thoi gian         | Bao cao        | Dinh dang | Trang thai    ||
| |-------------------|----------------|-----------|---------------||
| | 17/03 09:15       | KPI Tai chinh  | Excel     | [Tai xuong]   ||
| | 16/03 14:30       | Benh tat Q1    | PDF       | [Tai xuong]   ||
| | 15/03 10:00       | Doanh thu      | CSV       | Het han       ||
| | (file luu tam 24 gio)                                           ||
| +----------------------------------------------------------------+|
+------------------------------------------------------------------+
```

---

### 5.10 S09 — Phan tich doanh thu chi tiet (F09-09)

```
+------------------------------------------------------------------+
| Phan tich Doanh thu                                               |
| [Ky: v Nam 2026] [Khoa: v Tat ca] [Doi tuong: v Tat ca]        |
+------------------------------------------------------------------+
| [KPI] Tong DT    [KPI] DT TB/luot  [KPI] YoY Growth  [KPI] MoM |
|   28.5 ty          450k              +15%              +8%       |
+------------------------------------------------------------------+
|                                                                    |
| +--- Xu huong doanh thu (Line, 12c) ----------------------------+|
| | X: thang (01-03/2026)                                          ||
| | Y: ty VND                                                      ||
| | Series: Actual (solid) + Moving Avg 30d (dashed)               ||
| | + Nam truoc (dotted, mau nhat) de so sanh YoY                 ||
| +----------------------------------------------------------------+|
|                                                                    |
| +--- DT theo danh muc (Stacked, 6c) -+ +- Pareto 80/20 (6c) --+|
| | Stacked bar: thang x danh muc       | | Bar + cumulative line  ||
| | Kham benh | XN | CDHA | Thuoc | Khac | | 20% DV -> 80% DT      ||
| +--------------------------------------+ +------------------------+|
|                                                                    |
| +--- Drill-down Table (12c) ------------------------------------+|
| | Khoa         | DT thang 1 | DT thang 2 | DT thang 3 | Tong   ||
| |--------------|------------|------------|------------|--------||
| | Khoa Noi     | 850tr      | 920tr      | 880tr      | 2.65ty ||
| | > BS.Nguyen  | 320tr      | 350tr      | 340tr      | 1.01ty ||
| | > BS.Tran    | 280tr      | 300tr      | 290tr      | 870tr  ||
| | Khoa Ngoai   | 720tr      | 680tr      | 750tr      | 2.15ty ||
| | (expandable rows: click khoa -> hien thi bac si)              ||
| +----------------------------------------------------------------+|
+------------------------------------------------------------------+
```

---

### 5.11 S16 — Phan tich du bao (F09-16)

```
+------------------------------------------------------------------+
| Phan tich Du bao                                                  |
| [Chi so: v Luot kham] [Khoa: v Tat ca] [Tam nhin: v 30 ngay]   |
+------------------------------------------------------------------+
|                                                                    |
| ! Luu y: Du bao mang tinh tham khao. Ket qua thuc te co the    |
|   khac biet. Do chinh xac mo hinh (MAPE): 12.5%                 |
|                                                                    |
| +--- Bieu do du bao (Line + Confidence band, 12c) ---------------+|
| | X: ngay                                                         ||
| | Y: luot kham                                                    ||
| | Series 1: Du lieu thuc te (solid blue, bold)                   ||
| | Series 2: Du bao (dashed blue)                                 ||
| | Band: Khoang tin cay 95% (blue fill, opacity 15%)              ||
| |                                                                  |
| | [------ Thuc te ------][------- Du bao 30 ngay --------]       ||
| | Vertical line: "Hom nay"                                        ||
| +----------------------------------------------------------------+|
|                                                                    |
| +--- Thong so mo hinh (4c) ---+ +- Dieu chinh (4c) -+ +- (4c) -+|
| | Mo hinh: Prophet v2.1       | | Gia dinh:          | | Du bao ||
| | MAPE: 12.5%                 | | [ ] Mua dich benh  | | 7 ngay:||
| | Train data: 180 ngay        | | [ ] Le tet          | |  ~350  ||
| | Last retrain: 15/03/2026    | | [ ] Su kien BV     | | 30 ngay||
| | Accuracy trend: [sparkline] | | [Cap nhat du bao]  | |  ~340  ||
| +-----------------------------+ +--------------------+ +--------+|
|                                                                    |
|                              [Xuat du bao Excel] [Xuat PDF]      |
+------------------------------------------------------------------+
```

---

### 5.12 S21 — Drill-down Detail View

**Muc dich**: Khi click vao bat ky KPI card, chart data point, hoac table row, hien thi chi tiet.

**Pattern drill-down:**

1. **Level 1 (Summary)**: KPI card / chart tren dashboard -> Click
2. **Level 2 (Breakdown)**: Chi tiet theo 1 chieu (VD: doanh thu theo khoa)
3. **Level 3 (Detail)**: Chi tiet theo ca nhan/giao dich (VD: tung giao dich cua 1 BS)

```
+------------------------------------------------------------------+
| [< Quay lai Dashboard VH] > Doanh thu > Khoa Noi > BS. Nguyen A |
| (Breadcrumb navigation)                                           |
+------------------------------------------------------------------+
| BS. Nguyen Van A — Doanh thu thang 03/2026                       |
+------------------------------------------------------------------+
| [KPI] Tong DT    [KPI] So luot    [KPI] DT TB/luot              |
|   340 tr           185              1.84 tr                       |
+------------------------------------------------------------------+
| +--- Trend (Line, 12c) -----------------------------------------+|
| | DT theo ngay trong thang                                        ||
| +----------------------------------------------------------------+|
| +--- Chi tiet giao dich (DataTable, 12c) -----------------------+|
| | Ngay       | Ma luot kham | Dich vu           | So tien        ||
| |------------|-------------|-------------------|----------------||
| | 17/03 09:25| ENC-2026-001| Kham noi tong quat| 450.000 d      ||
| | 17/03 10:40| ENC-2026-002| Kham + Sieu am    | 750.000 d      ||
| | (pagination: 20 dong / trang)                                   ||
| +----------------------------------------------------------------+|
+------------------------------------------------------------------+
```

**Tuong tac:**
- Breadcrumb cho phep nhay bat ky level nao
- Back button (< Quay lai) tro ve level truoc
- URL thay doi theo drill path de ho tro bookmark va share link
- Keyboard: Escape = quay lai level truoc

---

### 5.13 S22 — Print / PDF Preview

```
+------------------------------------------------------------------+
| Xem truoc ban in                          [In] [Tai PDF] [Dong]  |
+------------------------------------------------------------------+
| +--- Preview (center, A4 proportion) ---------------------------+|
| |                                                                  |
| | [LOGO]  BENH VIEN DA KHOA ABC                                  |
| |         123 Nguyen Trai, Q.1, TP.HCM                           |
| |                                                                  |
| | ==========================================                      |
| | BAO CAO VAN HANH BENH VIEN                                     |
| | Ngay: 17/03/2026                                                |
| | ==========================================                      |
| |                                                                  |
| | 1. Tong quan                                                    |
| |    Luot kham: 324 (+12% so voi hom qua)                       |
| |    Doanh thu: 125.500.000 VND                                  |
| |    Cong suat giuong: 85% (170/200)                             |
| |                                                                  |
| | 2. Doanh thu theo gio                                          |
| |    [Chart rendered as image]                                    |
| |                                                                  |
| | 3. Luot kham theo khoa                                         |
| |    [Table rendered]                                             |
| |                                                                  |
| |                                                                  |
| | ------------------------------------------                      |
| | Nguoi lap: Admin                Ngay: 17/03/2026               |
| | Ky ten: _____________                                          |
| |                                                                  |
| +----------------------------------------------------------------+|
|                                                                    |
| Trang 1/3   [<] [1] [2] [3] [>]                                 |
+------------------------------------------------------------------+
```

---

## 6. Component Specifications

### 6.1 KPICard

**Mo ta**: The hien thi mot chi so KPI chinh voi gia tri, trend va so sanh.

**Props:**
| Prop | Type | Required | Mo ta |
|------|------|----------|-------|
| title | string | Co | Ten KPI (VD: "Luot kham") |
| value | number/string | Co | Gia tri hien tai |
| unit | string | Khong | Don vi (VD: "phut", "tr", "%") |
| trend | 'up' / 'down' / 'neutral' | Khong | Xu huong |
| trendValue | string | Khong | Gia tri thay doi (VD: "+12%") |
| trendContext | string | Khong | Boi canh so sanh (VD: "vs hom qua") |
| target | number | Khong | Muc tieu |
| status | 'positive' / 'negative' / 'warning' / 'neutral' | Khong | Trang thai KPI |
| sparklineData | number[] | Khong | Mang gia tri 7 ngay cho sparkline |
| isRealTime | boolean | Khong | Hien thi dot nhap real-time |
| onClick | () => void | Khong | Handler khi click (drill-down) |
| isLoading | boolean | Khong | Trang thai loading |

**States:**
- **Default**: Nen trang, border neutral-200, shadow-sm
- **Hover**: shadow-md, border primary-200, cursor pointer (neu co onClick)
- **Loading**: Skeleton animation thay the gia tri va sparkline
- **Status positive**: Left border 3px xanh la, trend icon trending-up xanh la
- **Status negative**: Left border 3px do, trend icon trending-down do
- **Status warning**: Left border 3px vang, trend icon alert-triangle vang
- **Real-time**: Dot nhap (pulse) o goc tren phai, mau theo muc do

**Layout noi bo:**
```
+------------------------------------------+
| [Icon]  Ten KPI                    [dot] |
|                                          |
|    36px bold                             |
|    125.5 tr                              |
|    +12% vs hom qua  [trend-up icon]     |
|                                          |
| [======= sparkline 7 ngay =========]    |
| Target: 100 tr  ████████░░ 85%          |
+------------------------------------------+
```

**Accessibility:**
- role="article", aria-label="[Ten KPI]: [Gia tri] [Don vi], [Trend]"
- Sparkline co aria-hidden="true" (decorative), thong tin trend da co trong text
- Focus visible khi tab (outline primary-500)
- Contrast: gia tri text va nen >= 7:1 (AAA)

---

### 6.2 ChartWidget

**Mo ta**: Container bao quanh bieu do, cung cap header, actions, va responsive behavior.

**Props:**
| Prop | Type | Required | Mo ta |
|------|------|----------|-------|
| title | string | Co | Ten bieu do |
| subtitle | string | Khong | Mo ta phu |
| chartType | 'bar' / 'line' / 'pie' / 'donut' / 'scatter' / 'heatmap' / 'funnel' / 'waterfall' | Co | Loai bieu do |
| data | ChartData | Co | Du lieu bieu do |
| config | ChartConfig | Khong | Cau hinh (colors, axes, legend) |
| isLoading | boolean | Khong | Loading state |
| isEmpty | boolean | Khong | Khong co du lieu |
| refreshInterval | number | Khong | Auto-refresh (giay) |
| onDrillDown | (dataPoint) => void | Khong | Handler drill-down |
| exportable | boolean | Khong | Hien thi nut export |
| height | number | Khong | Chieu cao co dinh (px) |

**Layout noi bo:**
```
+------------------------------------------+
| Ten bieu do        [Expand] [More (...)] |
| Mo ta phu                                |
+------------------------------------------+
|                                          |
|         [CHART AREA]                     |
|         (Recharts / Nivo)                |
|                                          |
+------------------------------------------+
| [Legend: Series 1] [Series 2] [Series 3] |
+------------------------------------------+
```

**States:**
- **Default**: Card voi shadow-sm, border neutral-200, nen trang
- **Loading**: Skeleton animation trong chart area (wave effect)
- **Empty**: Illustration + text "Chua co du lieu cho khoang thoi gian nay"
- **Error**: Icon loi + "Khong the tai du lieu. [Thu lai]"
- **Expanded**: Full-screen overlay (modal) voi chart lon hon

**Menu "More" (...) gom:**
- Xuat anh (PNG)
- Xuat du lieu (CSV)
- Xem bang du lieu (toggle table view)
- Cau hinh (doi mau, doi chart type)

**Accessibility:**
- Chart co aria-label mo ta tong quan du lieu
- Cung cap "Xem bang du lieu" cho screen reader va nguoi khong doc duoc chart
- Keyboard: Tab qua cac data points, Enter de drill-down
- Mau sac kem pattern (stripes, dots) cho color blindness

---

### 6.3 DateRangeSelector

**Mo ta**: Component chon khoang thoi gian, ho tro presets va custom range.

**Presets:**
- Hom nay
- Hom qua
- 7 ngay qua
- 30 ngay qua
- Thang nay
- Thang truoc
- Quy nay
- Quy truoc
- Nam nay
- Nam truoc
- Tuy chinh...

**Layout:**
```
+------------------------------------------+
| [v] Thang nay (01/03 - 17/03/2026)      |
+------------------------------------------+
| Dropdown expanded:                        |
| [Hom nay        ]                        |
| [Hom qua        ]                        |
| [7 ngay qua     ]                        |
| [Thang nay      ]  <- highlighted        |
| [Quy nay        ]                        |
| [Nam nay        ]                        |
| [--Tuy chinh--  ]                        |
|                                          |
| Tu: [01/03/2026] Den: [17/03/2026]      |
| [Ap dung]                                |
+------------------------------------------+
```

**So sanh ky truoc:**
- Checkbox "So sanh voi ky truoc"
- Tu dong tinh ky truoc tuong ung (VD: thang nay -> thang truoc)
- Cho phep chon ky so sanh tuy chinh

---

### 6.4 FilterPanel

**Mo ta**: Panel bo loc chung cho tat ca dashboards va bao cao.

**Props:**
| Prop | Type | Mo ta |
|------|------|-------|
| filters | FilterConfig[] | Danh sach bo loc kha dung |
| values | Record<string, any> | Gia tri hien tai |
| onChange | (values) => void | Callback khi thay doi |
| onReset | () => void | Reset ve mac dinh |

**Layout (inline, 1 row):**
```
[Date Range: v Thang nay] [Khoa: v Tat ca] [Co so: v Tat ca] [Loc] [Xoa loc]
```

**Layout (expanded, dung cho man hinh nhieu bo loc):**
```
+------------------------------------------+
| Bo loc                          [Thu gon] |
| Khoang thoi gian: [v Thang nay         ] |
| Khoa:              [v Tat ca            ] |
| Co so:             [v Tat ca            ] |
| Bac si:            [v Tat ca            ] |
| Doi tuong BN:      [v Tat ca            ] |
| Trang thai:        [v Tat ca            ] |
|                    [Ap dung] [Xoa tat ca] |
+------------------------------------------+
```

**Tuong tac:**
- Bo loc "dinh" (sticky) khi scroll
- Thay doi bo loc -> tu dong reload du lieu (co debounce 300ms)
- Badge hien thi so bo loc dang active
- "Xoa tat ca" reset ve default

---

### 6.5 DataTable (Analytics)

**Mo ta**: Bang du lieu voi sap xep, nhom, phan trang, va export. Mo rong tu shadcn/ui Table.

**Tinh nang:**
- Sort: Click header de sap xep ASC/DESC, multi-sort voi Shift+Click
- Group: Nhom theo 1 hoac nhieu cot (expandable rows)
- Pagination: 10/20/50/100 dong/trang
- Column resize: Keo duong phan cach header
- Column visibility: Toggle hien/an cot
- Pin columns: Ghim cot dau (ten) khi scroll ngang
- Highlight: Dong co gia tri bat thuong (VD: do cho > target)
- Export: Xuat du lieu hien thi ra CSV/Excel

**Layout:**
```
+------------------------------------------------------------------+
| [Search...      ] Hien thi: [v 20] dong  Trang 1/5 [<][1][2][>] |
+------------------------------------------------------------------+
| # | Ten          | Thang 1  | Thang 2  | Thang 3  | Tong    | ^ |
|---|--------------|----------|----------|----------|---------|---|
| 1 | Khoa Noi     | 850 tr   | 920 tr   | 880 tr   | 2.65 ty |   |
|   | > BS.Nguyen  | 320 tr   | 350 tr   | 340 tr   | 1.01 ty |   |
|   | > BS.Tran    | 280 tr   | 300 tr   | 290 tr   | 870 tr  |   |
| 2 | Khoa Ngoai   | 720 tr   | 680 tr   | 750 tr   | 2.15 ty |   |
|---|--------------|----------|----------|----------|---------|   |
| TONG CONG        | 1.57 ty  | 1.60 ty  | 1.63 ty  | 4.80 ty |   |
+------------------------------------------------------------------+
| Hien thi 1-20 / 85 dong                    [Xuat CSV] [Xuat XLS]|
+------------------------------------------------------------------+
```

**Accessibility:**
- Semantic table (thead, tbody, tfoot, th scope)
- aria-sort tren header columns
- Keyboard: Arrow keys de navigate cells, Enter de expand group
- Role="grid" cho interactive table

---

### 6.6 ExportButton

**Mo ta**: Nut xuat du lieu voi dropdown chon dinh dang.

```
+------------------+
| [Xuat v]         |
|------------------|
| CSV (.csv)       |
| Excel (.xlsx)    |
| PDF (.pdf)       |
| Anh (.png)       |  <- chi cho chart
+------------------+
```

**Tuong tac:**
- Click "Xuat" -> dropdown chon dinh dang
- Chon dinh dang -> bat dau xuat
- File nho (< 1MB): tai truc tiep
- File lon (> 1MB): hien thi progress bar, notification khi xong
- File rat lon (> 10MB): chuyen sang async job, gui notification/email khi xong

---

## 7. Interaction Patterns

### 7.1 Dashboard Navigation

**Sidebar Navigation:**
- Sidebar 240px, collapsible xuong 64px (chi icon)
- 4 nhom: Dashboard (3), Phan tich (9), Nang cao (5), Cong cu (4)
- Active item: nen primary-50, text primary-700, left border 3px primary-500
- Hover: nen neutral-50
- Collapse animation: 200ms ease

**Chuyen dashboard:**
- Click sidebar item -> load dashboard moi
- Giu nguyen filter context (date range, khoa) khi chuyen giua dashboards
- URL routing: `/analytics/dashboard/operational`, `/analytics/analysis/patients`

### 7.2 Drill-down Pattern

**3 cap drill-down:**

```
Level 1: Dashboard (Summary KPIs)
   |
   | Click KPI card hoac chart element
   v
Level 2: Breakdown (theo 1 chieu: khoa, bac si, dich vu)
   |
   | Click row trong table hoac bar trong chart
   v
Level 3: Detail (giao dich cu the, chi tiet ca nhan)
```

**Tuong tac drill-down:**
- Click element co cursor pointer -> transition slide-left 300ms
- Breadcrumb update: "Dashboard > Doanh thu > Khoa Noi > BS. Nguyen"
- Back button (< Quay lai) hoac click breadcrumb
- URL update (deep-linkable): `/analytics/revenue/dept/khoa-noi/doctor/nguyen-a`
- Keyboard: Escape = back 1 level

### 7.3 Date Range Selection

- Chon preset -> apply ngay, reload data
- Chon "Tuy chinh" -> hien thi date picker voi 2 calendar
- Click "So sanh" toggle -> hien thi series ky truoc tren cung chart (mau nhat, dashed)
- Date range duoc giu nguyen khi chuyen trang trong module 09

### 7.4 Report Scheduling

1. Click [+ Tao lich moi] -> open modal
2. Dien form (ten, chon bao cao, tan suat, nguoi nhan)
3. Click [Preview email] -> hien thi preview email se gui (read-only)
4. Click [Luu & Kich hoat] -> tao lich, dong modal, refresh danh sach
5. Trong danh sach: toggle switch de bat/tat, hover row hien thi actions

### 7.5 Auto-refresh

- Dashboard van hanh: auto-refresh moi 60 giay (configurable)
- Refresh indicator: small spinning icon o goc header
- Khi dang refresh: KPI values fade out 50% -> fade in voi gia tri moi (khong count-up animation)
- Click refresh icon de thu cong refresh
- Khi user dang hover tren chart -> tam dung refresh chart do (de khong mat tooltip)
- Notification nho (toast) khi co du lieu thay doi lon: "Luot kham tang 20% trong 30 phut qua"

### 7.6 Empty & Error States

**Empty state (chua co du lieu):**
```
+------------------------------------------+
|                                          |
|     [illustration: chart skeleton]       |
|                                          |
|  Chua co du lieu cho khoang thoi gian    |
|  nay. He thong can it nhat 7 ngay du     |
|  lieu de hien thi bieu do xu huong.      |
|                                          |
|  [Thu chon khoang thoi gian khac]        |
+------------------------------------------+
```

**Error state:**
```
+------------------------------------------+
|                                          |
|     [illustration: error cloud]          |
|                                          |
|  Khong the tai du lieu                   |
|  Loi ket noi den may chu analytics.      |
|                                          |
|  [Thu lai]   [Bao cao su co]            |
+------------------------------------------+
```

**Timeout state (query > 30s):**
```
+------------------------------------------+
|                                          |
|     [illustration: hourglass]            |
|                                          |
|  Truy van mat qua nhieu thoi gian       |
|  Thu thu hep khoang thoi gian hoac bo   |
|  loc de giam luong du lieu.             |
|                                          |
|  [Thu lai voi bo loc hep hon]            |
+------------------------------------------+
```

---

## 8. Data Visualization

### 8.1 Chart Types va Use Cases

| Chart Type | Use Case trong M09 | Library | Man hinh |
|------------|-------------------|---------|----------|
| Line | Xu huong theo thoi gian (doanh thu, KPI, luot kham) | Recharts `<LineChart>` | S01, S02, S03, S09 |
| Bar (vertical) | So sanh giua cac nhom (khoa, bac si) | Recharts `<BarChart>` | S01, S05, S09 |
| Bar (horizontal) | Ranking (top 10 ICD, top dich vu) | Recharts `<BarChart layout="vertical">` | S06, S03 |
| Stacked Bar | Phan bo thanh phan (DT theo nguon, BN theo doi tuong) | Recharts `<BarChart>` stacked | S03, S04, S09 |
| Pie / Donut | Ty le phan bo (nhom benh, doi tuong BN) | Recharts `<PieChart>` | S04, S06 |
| Heatmap | Ma tran 2 chieu (benh vs thang, thu vs gio) | Nivo `<HeatMap>` | S02, S04, S06 |
| Sparkline | Trend nho trong KPI card (7 diem) | Recharts `<LineChart>` minimal | S01, S02, S03 |
| Funnel | Chuyen doi (dang ky -> kham 1 -> kham 2) | Nivo `<Funnel>` | S14 |
| Waterfall | Phan tich loi nhuan (DT - chi phi) | Custom Recharts | S03 |
| Scatter | Tuong quan 2 bien (luot kham vs doanh thu) | Recharts `<ScatterChart>` | S05, S13 |
| Area (confidence) | Du bao + khoang tin cay | Recharts `<AreaChart>` | S16 |
| Population Pyramid | Phan bo tuoi-gioi | Custom Recharts | S04 |

### 8.2 Chart Accessibility

**WCAG 2.1 AA cho bieu do:**

1. **Color + Pattern**: Moi series co pattern (solid, dashed, dotted, dash-dot) kem mau. Dung cho line chart va bar chart.

2. **Alternative text view**: Moi chart co nut "Xem bang du lieu" -> chuyen sang DataTable voi cung du lieu. Screen reader doc duoc table.

3. **Tooltip keyboard accessible**: Tab qua data points, tooltip hien thi khi focus.

4. **High contrast mode**: Khi he dieu hanh bat high contrast, chart chuyen sang black/white voi patterns dam hon.

5. **Minimum font size**: Chart labels >= 11px (--text-chart-label). Axis labels khong nho hon 10px.

6. **Interactive legend**: Click legend item de toggle series on/off. Keyboard accessible.

### 8.3 Chart Configuration chung

```typescript
// Cau hinh chung cho tat ca charts trong M09
const defaultChartConfig = {
  // Margins
  margin: { top: 20, right: 20, bottom: 40, left: 60 },

  // Tooltip
  tooltip: {
    background: 'var(--color-neutral-800)',
    color: 'var(--color-neutral-0)',
    borderRadius: 'var(--radius-md)',
    fontSize: 'var(--text-chart-tooltip)',
    padding: '8px 12px',
  },

  // Axis
  axis: {
    tickFontSize: 11,
    tickColor: 'var(--color-neutral-500)',
    gridColor: 'var(--color-neutral-200)',
    gridDasharray: '3 3',  // dashed grid lines
  },

  // Legend
  legend: {
    position: 'bottom',
    fontSize: 12,
    iconSize: 12,
    gap: 16,
  },

  // Animation
  animation: {
    duration: 400,
    easing: 'ease-out',
  },

  // Responsive
  responsive: true,
  maintainAspectRatio: false,
};
```

### 8.4 Number Formatting (Viet Nam)

```typescript
// Quy tac format so cho M09
const formatConfig = {
  // Tien VND
  currency: {
    locale: 'vi-VN',
    style: 'decimal',      // Khong dung currency symbol trong chart
    unit: 'd',             // Suffix "d" (dong)
    groupSeparator: '.',   // 1.250.000
    decimalSeparator: ',', // 1.250.000,50
    // Rut gon: ty, tr, ng, k
    abbreviations: [
      { value: 1e9, unit: ' ty' },
      { value: 1e6, unit: ' tr' },
      { value: 1e3, unit: 'k' },
    ],
  },

  // Phan tram
  percent: {
    decimals: 1,           // 85.2%
    suffix: '%',
  },

  // Thoi gian
  duration: {
    formats: [
      { threshold: 60, unit: ' phut' },       // < 60 phut
      { threshold: 1440, unit: 'g', sub: 'p' }, // "1g 30p"
      { threshold: Infinity, unit: ' ngay' },   // "> 1 ngay"
    ],
  },

  // Ngay thang
  date: {
    short: 'dd/MM',         // 17/03
    medium: 'dd/MM/yyyy',   // 17/03/2026
    long: 'dd thang MM, yyyy', // 17 thang 03, 2026
    monthYear: 'MM/yyyy',   // 03/2026
  },
};
```

---

## 9. Export & Print

### 9.1 PDF Generation

**Thu vien**: `@react-pdf/renderer` hoac `puppeteer` (server-side rendering)

**Layout PDF:**
- Kich thuoc: A4 (210x297mm), ho tro ngang (landscape) cho bao cao nhieu cot
- Header moi trang: logo benh vien (trai), ten benh vien (giua), ma bao cao (phai)
- Footer moi trang: ngay xuat + nguoi xuat (trai), so trang "Trang X/Y" (phai)
- Margin: 20mm tren/duoi, 15mm trai/phai
- Font: Inter (embedded), ho tro day du tieng Viet co dau
- Chart: render thanh SVG/PNG truoc khi nhung vao PDF (do Recharts la SVG-based)
- Table: tu dong ngat trang, header lap lai moi trang

**Trang bia (cho bao cao chinh thuc):**
```
BENH VIEN DA KHOA ABC
------
BAO CAO [TEN BAO CAO]
Ky bao cao: [Tu ngay] den [Den ngay]
------
Nguoi lap: [Ten user]
Ngay lap: [dd/MM/yyyy]
------
[Logo benh vien centered]
```

**Watermark**: "MAT" (CONFIDENTIAL) — optional, in cheo goc 45 do, opacity 10%, kich thuoc lon.

### 9.2 Excel Export

**Thu vien**: `exceljs` (server-side)

**Format:**
- Sheet 1: "Bao cao" — du lieu chinh voi dinh dang
- Sheet 2: "Du lieu goc" — raw data khong dinh dang (cho phan tich them)
- Header: Merge cells cho ten benh vien va ten bao cao, bold, center
- Column headers: Bold, background primary-100, freeze pane
- So tien: format `#,##0` (khong hien thi thap phan cho VND)
- Phan tram: format `0.0%`
- Ngay: format `dd/MM/yyyy`
- Footer: "Xuat tu he thong EMR luc [datetime] boi [user]"
- UTF-8 BOM cho CSV de Excel Viet Nam doc dung

### 9.3 Print-optimized Layout

**CSS Print Styles:**
```css
@media print {
  /* An cac thanh phan khong can in */
  .sidebar, .header-nav, .filter-bar,
  .export-buttons, .refresh-indicator { display: none; }

  /* Dieu chinh layout */
  .main-content { margin: 0; padding: 0; width: 100%; }
  .dashboard-grid { grid-template-columns: repeat(2, 1fr); }
  .kpi-card { break-inside: avoid; }
  .chart-widget { break-inside: avoid; page-break-after: auto; }

  /* Dieu chinh mau */
  * { color: #000 !important; }
  .kpi-card { border: 1px solid #000; }

  /* Chart: dam bao in duoc */
  svg { max-width: 100%; }
}
```

---

## 10. Responsive & Accessibility

### 10.1 Responsive Strategy

| Breakpoint | KPI Cards | Charts | DataTable | Sidebar |
|------------|-----------|--------|-----------|---------|
| XL (>=1440) | 6 cards / row | 2 col grid | Full columns | Open (240px) |
| LG (1024-1439) | 4 cards / row | 2 col grid | Horizontal scroll | Collapsed (64px) |
| MD (768-1023) | 3 cards / row | 1 col stack | Horizontal scroll | Drawer overlay |
| SM (<768) | 2 cards / row | 1 col stack | Card view | Bottom nav |

**Tablet (iPad) considerations:**
- Dashboard van hanh la man hinh duoc dung nhieu nhat tren tablet
- Touch targets: 44px minimum cho tat ca interactive elements
- Swipe left/right de chuyen giua dashboards
- Pull-to-refresh de reload data

**TV Dashboard mode** (F09-01):
- URL parameter `?mode=tv` -> full-screen, an sidebar, an filter bar
- Font size tang 150%
- Auto-rotate giua cac dashboard panels moi 15 giay
- KPI cards lon hon (3 cards / row thay vi 6)

### 10.2 WCAG 2.1 AA Compliance

| Tieu chi | Yeu cau | Ap dung cho M09 |
|----------|---------|-----------------|
| 1.1.1 Non-text Content | Alt text cho chart | Moi chart co aria-label mo ta tong quan + nut "Xem bang" |
| 1.3.1 Info and Relationships | Semantic structure | Table dung thead/tbody/th, heading hierarchy h1-h4 |
| 1.4.1 Use of Color | Khong chi dung mau | KPI status: mau + icon + text. Chart: mau + pattern |
| 1.4.3 Contrast (AA) | 4.5:1 text, 3:1 UI | Tat ca text, chart labels, KPI values |
| 1.4.4 Resize Text | 200% zoom | Layout khong bi vo, text khong bi cat |
| 1.4.11 Non-text Contrast | 3:1 cho UI components | Chart bars, lines, pie segments vs background |
| 2.1.1 Keyboard | Tat ca chuc nang | Navigate dashboard, interact charts, drill-down, export |
| 2.4.1 Bypass Blocks | Skip navigation | "Skip to main content" link |
| 2.4.3 Focus Order | Logical tab order | Filter bar -> KPI cards -> Charts -> Actions |
| 2.4.7 Focus Visible | Focus indicator | Outline 2px primary-500, offset 2px |
| 4.1.2 Name, Role, Value | ARIA cho custom widgets | Chart: role="img" + aria-label. KPI: role="article" |

### 10.3 Keyboard Shortcuts (Power Users)

| Phim tat | Hanh dong |
|----------|-----------|
| `R` | Refresh dashboard |
| `F` | Focus vao filter bar |
| `E` | Mo menu export |
| `1-9` | Chuyen nhanh giua dashboards (1=Van hanh, 2=Lam sang...) |
| `Escape` | Dong modal / Quay lai level truoc (drill-down) |
| `?` | Hien thi bang phim tat |

---

## 11. Vietnamese Localization

### 11.1 Thuat ngu bao cao y te

| Tieng Anh | Tieng Viet | Ghi chu |
|------------|-----------|---------|
| Dashboard | Tong quan / Bang dieu khien | Dung "Tong quan" cho user-facing |
| KPI | Chi so | Hoac giu "KPI" vi da pho bien |
| Revenue | Doanh thu | |
| Accounts Receivable | Cong no phai thu | |
| Aging | Phan tich tuoi no | |
| Turnaround Time (TAT) | Thoi gian xu ly | |
| Occupancy Rate | Ty le su dung / Cong suat | "Cong suat giuong" |
| Readmission | Tai nhap vien | |
| No-show | Vang mat | |
| Retention Rate | Ty le giu chan | Hoac "Ty le benh nhan quay lai" |
| Cohort | Nhom doi tuong | |
| Forecast | Du bao | |
| Drill-down | Chi tiet | Hoac "Di sau" |
| Export | Xuat du lieu | |
| Filter | Bo loc | |
| Trend | Xu huong | |
| Compliance | Tuan thu | |
| Claim Rejection | Tu choi thanh toan BHYT | |
| Burn Rate | Toc do tieu thu | |
| Inventory Turnover | Vong quay ton kho | |
| YoY (Year-over-Year) | So voi cung ky nam truoc | |
| MoM (Month-over-Month) | So voi thang truoc | |
| Moving Average | Trung binh truot | |
| Confidence Interval | Khoang tin cay | |

### 11.2 Ten bao cao BYT / CDC

| Ma bao cao | Ten bao cao | Mau |
|------------|------------|-----|
| BC-01/BYT | Bao cao hoat dong kham chua benh | Theo mau Thong tu 46/2018 |
| BC-02/BYT | Bao cao chi so chat luong benh vien | Theo mau Thong tu 54/2017 |
| BC-03/SYT | Bao cao tinh hinh benh truyen nhiem | Theo mau So Y te |
| BC-04/CDC | Bao cao giam sat dich te | Theo mau Trung tam KSBT |
| BC-05/BHXH | Bao cao tong hop thanh toan BHYT | Theo mau XML 4210 |

### 11.3 Format so va ngay Viet Nam

| Loai | Format | Vi du |
|------|--------|-------|
| So nguyen | Phan cach hang nghin bang dau cham | 1.250.000 |
| So thap phan | Dau phay | 85,2% |
| Tien VND | So + "d" hoac "VND" | 1.250.000 d |
| Tien rut gon | So + don vi | 1,25 ty / 125,5 tr |
| Ngay | dd/MM/yyyy | 17/03/2026 |
| Gio | HH:mm | 09:30 |
| Ngay gio | dd/MM/yyyy HH:mm | 17/03/2026 09:30 |
| Khoang ngay | dd/MM - dd/MM/yyyy | 01/03 - 17/03/2026 |
| Thang | Thang MM/yyyy | Thang 03/2026 |
| Quy | Quy Q/yyyy | Quy 1/2026 |

---

## 12. Usability Testing Plan

### 12.1 Test Scenarios

| # | Scenario | Persona | Man hinh | Thanh cong khi | Thoi gian muc tieu |
|---|----------|---------|----------|----------------|---------------------|
| T1 | Xem tong quan hoat dong benh vien hom nay | Giam doc BV | S01 | Tim duoc luot kham, doanh thu, cong suat giuong | < 10 giay |
| T2 | Tim KPI lam sang cua 1 khoa cu the | Truong khoa | S02 | Loc theo khoa, doc duoc 3 KPI chinh | < 15 giay |
| T3 | Xuat bao cao tai chinh thang ra Excel | Ke toan truong | S03 + S19 | Tao file Excel co header BV, so lieu chinh xac | < 60 giay |
| T4 | Phat hien khoa co KPI vuot nguong | Truong khoa | S02 | Nhan ra alert, click xem chi tiet | < 20 giay |
| T5 | Tao bao cao tuy chinh don gian | Truong khoa | S17 | Chon nguon, truong, bieu do, luu thanh cong | < 3 phut |
| T6 | Cau hinh lich gui bao cao hang tuan | Giam doc BV | S18 | Tao lich, chon nguoi nhan, preview email | < 2 phut |
| T7 | Drill-down tu doanh thu tong -> khoa -> BS | Ke toan truong | S01 -> S21 | Navigate 3 cap, quay lai duoc | < 30 giay |
| T8 | Xem hieu suat ca nhan (self-view) | Bac si | S05b | Tim duoc so luot kham, trend | < 10 giay |
| T9 | Xem du bao luot kham 30 ngay toi | Giam doc BV | S16 | Doc duoc du bao, hieu khoang tin cay | < 15 giay |
| T10 | Tim ma benh pho bien nhat quy nay | Truong khoa | S06 | Tim duoc top 5 ICD, doc duoc ten Viet | < 15 giay |

### 12.2 Metrics do luong

| Metric | Muc tieu | Cong cu do |
|--------|----------|-----------|
| SUS Score | > 75 (above average) | System Usability Scale questionnaire |
| Task Completion Rate | > 90% | Observation |
| Task Completion Time | Theo muc tieu tren | Timer |
| Error Rate | < 5% | Observation |
| Time to First Insight | < 10 giay (Dashboard VH) | Timer |
| Learnability | Hoan thanh T5 (Report Builder) khong can huong dan | Observation |
| Satisfaction (1-5) | > 4.0 | Post-task questionnaire |

### 12.3 Test Protocol

1. **Doi tuong**: 4 nguoi / persona (tong 16 nguoi), tuyen tu benh vien pilot
2. **Phuong phap**: Think-aloud protocol, ghi hinh man hinh + giong noi
3. **Moi truong**: Phong lam viec thuc te cua nguoi dung (khong lab)
4. **Thiet bi**: Desktop (workstation) cho tat ca, them iPad cho Giam doc
5. **Thoi gian**: 45 phut / nguoi (5 phut warm-up, 30 phut tasks, 10 phut debrief)
6. **Lap lai**: 2 vong — truoc khi code (prototype) va sau khi code (staging)

---

## 13. Technical Implementation Notes

### 13.1 Frontend Stack

| Thanh phan | Thu vien | Phien ban | Ghi chu |
|------------|---------|-----------|---------|
| Framework | Next.js 14 (App Router) | 14.x | SSR cho SEO khong can, nhung dung cho initial load performance |
| UI Components | shadcn/ui | Latest | Extend voi analytics components |
| Styling | Tailwind CSS | 3.x | Custom design tokens qua tailwind.config |
| Charts | Recharts | 2.x | Primary — Line, Bar, Pie, Area, Scatter |
| Charts (advanced) | Nivo | 0.84+ | Heatmap, Funnel, Calendar |
| State Management | Zustand | 4.x | Dashboard state, filter state |
| Data Fetching | TanStack Query | 5.x | Cache, polling (refetchInterval), pagination |
| Forms | React Hook Form + Zod | Latest | Report Builder form, Schedule form |
| Date Picker | react-day-picker | 8.x | Date range selection (tieng Viet locale) |
| Table | TanStack Table | 8.x | Sorting, grouping, pagination, column resize |
| DnD | @dnd-kit | 6.x | Report Builder drag & drop |
| PDF | @react-pdf/renderer | 3.x | Client-side PDF preview |
| i18n | next-intl | Latest | Vietnamese + English |

### 13.2 Route Structure

```
/analytics
  /dashboard
    /operational          -> S01: Dashboard van hanh
    /clinical             -> S02: KPI lam sang
    /financial            -> S03: KPI tai chinh
  /analysis
    /patients             -> S04: Phan tich benh nhan
    /doctors              -> S05: Hieu suat bac si
    /doctors/me           -> S05b: Self-view
    /diseases             -> S06: Thong ke benh tat
    /prescriptions        -> S07: Phan tich don thuoc
    /appointments         -> S08: Phan tich lich hen
    /revenue              -> S09: Phan tich doanh thu
    /inventory            -> S10: Phan tich ton kho
    /laboratory           -> S11: Phan tich xet nghiem
    /imaging              -> S12: Phan tich CDHA
  /advanced
    /cohort               -> S13: Phan tich cohort
    /retention            -> S14: Luu giu benh nhan
    /satisfaction         -> S15: Hai long
    /forecast             -> S16: Du bao
  /tools
    /report-builder       -> S17: Report Builder
    /report-builder/new   -> Tao bao cao moi
    /report-builder/:id   -> Sua bao cao
    /schedules            -> S18: Lich gui bao cao
    /exports              -> S19: Trung tam xuat du lieu
    /bi-connections       -> S20: Quan ly BI
```

### 13.3 State Management

```typescript
// Zustand store cho analytics module
interface AnalyticsState {
  // Global filters — shared across all dashboards
  globalFilters: {
    dateRange: { from: Date; to: Date; preset: string };
    departmentId: string | null;
    facilityId: string | null;
    comparePrevious: boolean;
  };

  // Active dashboard
  activeDashboard: string;

  // Drill-down stack
  drillDownPath: DrillDownLevel[];

  // User preferences
  preferences: {
    refreshInterval: number;  // seconds, 0 = off
    defaultDateRange: string; // preset name
    chartAnimations: boolean;
    tvMode: boolean;
  };

  // Actions
  setDateRange: (range: DateRange) => void;
  setDepartment: (id: string | null) => void;
  pushDrillDown: (level: DrillDownLevel) => void;
  popDrillDown: () => void;
  resetDrillDown: () => void;
}
```

---

> **Tai lieu nay duoc tao boi UX-EMR Agent. Cac agent khac tham chieu:**
> - **FE-EMR**: Doc Section 6 (Component Specs), Section 8 (Data Viz), Section 13 (Tech Notes) de implement
> - **BE-EMR**: Doc Section 9 (Export) de implement PDF/Excel generation server-side
> - **QA-EMR**: Doc Section 10 (Accessibility), Section 12 (Usability Testing) de viet test cases
> - **BA-EMR**: Doc Section 5 (Wireframes) de xac nhan coverage voi requirements trong `09-reporting-analytics.md`
