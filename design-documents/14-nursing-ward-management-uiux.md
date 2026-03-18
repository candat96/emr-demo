# Module 14: Dieu duong & Quan ly Buong benh — UX Design Specification

## Lich su thay doi

| Phien ban | Ngay | Tac gia | Mo ta |
|-----------|------|---------|-------|
| 1.0 | 2026-03-18 | UX-EMR Agent | Tao tai lieu ban dau |

---

## 1. Design System Foundation

### 1.1 Color Palette (Ke thua tu Design System chung)

#### Mau trang thai giuong benh (Bed Status Colors)

```css
/* Trang thai giuong — color-coded tren Bed Board */
--bed-available: #16A34A;        /* Trong — xanh la */
--bed-available-bg: #F0FDF4;
--bed-occupied: #DC2626;         /* Co benh nhan — do */
--bed-occupied-bg: #FEF2F2;
--bed-reserved: #CA8A04;         /* Dat truoc — vang */
--bed-reserved-bg: #FEFCE8;
--bed-cleaning: #2563EB;         /* Dang ve sinh — xanh duong */
--bed-cleaning-bg: #EFF6FF;
--bed-maintenance: #6B7280;      /* Bao tri — xam */
--bed-maintenance-bg: #F9FAFB;
--bed-isolation: #7C3AED;        /* Cach ly — tim */
--bed-isolation-bg: #F5F3FF;
--bed-blocked: #1E293B;          /* Tam khoa — den */
--bed-blocked-bg: #F1F5F9;
```

#### Mau ca truc (Shift Colors)

```css
/* Shift indicators */
--shift-morning: #F59E0B;       /* Ca sang 7:00-15:00 — vang */
--shift-afternoon: #3B82F6;     /* Ca chieu 15:00-23:00 — xanh */
--shift-night: #6366F1;         /* Ca dem 23:00-7:00 — indigo */
```

#### Mau muc do uu tien task (Task Priority)

```css
--task-urgent: #DC2626;          /* Khan — do */
--task-high: #EA580C;            /* Cao — cam */
--task-normal: #2563EB;          /* Thuong — xanh */
--task-low: #6B7280;             /* Thap — xam */
```

#### Mau nguy co te nga (Fall Risk)

```css
--fall-low: #16A34A;             /* Thap (0-24) — xanh la */
--fall-moderate: #CA8A04;        /* Trung binh (25-50) — vang */
--fall-high: #DC2626;            /* Cao (>=51) — do */
```

#### Mau loai cach ly (Isolation Types)

```css
--iso-contact: #EA580C;          /* Tiep xuc — cam */
--iso-droplet: #2563EB;          /* Giot ban — xanh */
--iso-airborne: #DC2626;         /* Duong khi — do */
--iso-protective: #7C3AED;       /* Bao ve — tim */
```

#### Mau NEWS Score

```css
--news-low: #16A34A;             /* 0-4: Nguy co thap — xanh */
--news-low-medium: #CA8A04;      /* 5-6: Nguy co trung binh — vang */
--news-medium: #EA580C;          /* 5-6 (single param 3): Trung binh — cam */
--news-high: #DC2626;            /* >=7: Nguy co cao — do */
```

#### Mau trang thai MAR (Medication Administration)

```css
--mar-scheduled: #94A3B8;        /* Chua cho — xam */
--mar-given: #16A34A;            /* Da cho — xanh la */
--mar-held: #CA8A04;             /* Tam giu — vang */
--mar-refused: #EA580C;          /* BN tu choi — cam */
--mar-omitted: #6B7280;          /* Bo qua — xam dam */
--mar-late: #DC2626;             /* Tre — do */
```

#### Mau vong tay benh nhan (Wristband Colors)

```css
--wristband-normal: #E2E8F0;     /* Thuong — trang/xam nhat */
--wristband-allergy: #DC2626;    /* Di ung — do */
--wristband-fall-risk: #CA8A04;  /* Nguy co te nga — vang */
--wristband-isolation: #7C3AED;  /* Cach ly — tim */
--wristband-dnr: #EC4899;        /* DNR — hong */
```

#### Dark Mode (ICU, phong mo, ca dem)

Ke thua tu design system chung (Module 01). Dac biet quan trong cho Module 14 vi dieu duong ca dem su dung tablet tai giuong benh trong dieu kien anh sang yeu.

```css
[data-theme="dark"] {
  --bg-primary: #0F172A;
  --bg-secondary: #1E293B;
  --bg-surface: #334155;
  --bg-elevated: #475569;
  --text-primary: #F1F5F9;
  --text-secondary: #94A3B8;
  --text-muted: #64748B;
  --border-default: #475569;
  --border-light: #334155;

  /* Bed status colors giu nguyen vi can do tuong phan cao */
  /* Alert colors giu nguyen vi patient-safety-critical */
}
```

### 1.2 Typography

Ke thua tu design system chung. Bo sung quy tac dac thu cho Module 14:

| Thanh phan | Font | Size | Weight | Ghi chu |
|------------|------|------|--------|---------|
| Ten benh nhan tren bed card | Inter | 16px (text-base) | 600 (semibold) | Uu tien do doc tren card nho |
| Ma giuong | JetBrains Mono | 14px (text-sm) | 500 (medium) | Mono font cho do chinh xac |
| Sinh hieu gia tri | Inter | 20px (text-xl) | 700 (bold) | Lon, ro rang cho doc nhanh tai giuong |
| Sinh hieu nhan | Inter | 12px (text-xs) | 400 (regular) | Label nho phia tren gia tri |
| Ten thuoc tren MAR | Inter | 14px (text-sm) | 600 (semibold) | Generic name, bold |
| Lieu thuoc tren MAR | Inter | 14px (text-sm) | 400 (regular) | Kem theo ten thuoc |
| SBAR heading | Inter | 14px (text-sm) | 700 (bold) | S, B, A, R labels |
| Timestamp | JetBrains Mono | 12px (text-xs) | 400 (regular) | Thoi gian chinh xac |
| NEWS score | Inter | 24px (text-2xl) | 700 (bold) | Noi bat tren vital signs panel |
| Morse score | Inter | 20px (text-xl) | 700 (bold) | Noi bat tren fall risk card |

### 1.3 Spacing & Layout

```css
/* Module 14 specific spacing */
--bed-card-padding: var(--space-3);        /* 12px — compact card */
--bed-card-gap: var(--space-2);            /* 8px — khoang cach giua cards */
--vital-input-height: 48px;               /* Touch target cho tablet */
--mar-cell-min-width: 80px;               /* O thoi gian tren MAR grid */
--mar-cell-height: 48px;                  /* Touch target cho MAR cell */
--task-item-padding: var(--space-3);       /* 12px */
--sbar-section-gap: var(--space-4);        /* 16px giua cac section SBAR */
```

### 1.4 Icons (Lucide Icons — nhat quan voi antd)

| Icon | Su dung | Mau |
|------|---------|-----|
| `Bed` | Giuong benh | Theo trang thai giuong |
| `Heart` / `HeartPulse` | Sinh hieu | --alert-critical khi bat thuong |
| `Pill` | Thuoc / MAR | --color-primary-500 |
| `ClipboardList` | Task list | Theo priority |
| `ArrowRightLeft` | Ban giao ca | --shift-* |
| `ShieldAlert` | Cach ly | --iso-* theo loai |
| `AlertTriangle` | Nguy co te nga | --fall-* theo muc |
| `Thermometer` | Nhiet do | Dynamic theo gia tri |
| `Activity` | NEWS score | Dynamic theo muc |
| `Droplets` | I/O tracking | --color-primary-500 |
| `FileText` | Ghi chu dieu duong | --color-neutral-600 |
| `UserCheck` | Xac nhan danh tinh | --alert-success |
| `ScanBarcode` | Quet barcode | --color-primary-500 |
| `Camera` | Chup anh vet thuong | --color-neutral-600 |
| `Printer` | In vong tay | --color-neutral-600 |
| `LogOut` | Xuat vien | --status-discharged |

---

## 2. User Personas

### 2.1 Persona 1: Dieu duong lam sang (Staff Nurse) — End User chinh

| Thuoc tinh | Chi tiet |
|------------|----------|
| **Ten dai dien** | Chi Lan — Dieu duong lam sang |
| **Tuoi** | 28-40 |
| **Kinh nghiem** | 5-15 nam |
| **Tech proficiency** | Trung binh — quen dung dien thoai, tablet, nhung chua quen phan mem y te |
| **Thiet bi chinh** | Tablet (bedside charting) + Desktop (tram dieu duong) |
| **Boi canh su dung** | Di chuyen lien tuc giua cac giuong, tay thuong cam tablet hoac dung gap tay, doi khi deo gang tay y te |
| **So benh nhan/ca** | 6-8 benh nhan (noi thuong), 2 benh nhan (ICU) |
| **Ap luc** | Thoi gian han che, nhieu task song song, nhieu interruption (chuong goi, dien thoai, bac si hoi) |

**Pain Points:**
- Phai ghi chep nhieu — mat thoi gian cham soc truc tiep benh nhan
- Chuyen doi giua nhieu man hinh de hoan thanh 1 task (VD: cho thuoc phai mo 3-4 man hinh)
- Quen ghi sinh hieu dung gio vi qua ban
- Ban giao ca mat thoi gian, de sot thong tin
- Alert qua nhieu, khong biet cai nao thuc su quan trong

**Needs:**
- Nhap lieu nhanh tren tablet tai giuong (1 tay thao tac)
- Quet barcode thay vi nhap thu cong
- Nhac nho thong minh khi den gio do sinh hieu, cho thuoc
- Tong quan nhanh tat ca benh nhan dang phu trach trong 1 man hinh
- Ban giao ca tu dong dien thong tin, chi can bo sung nhan dinh

### 2.2 Persona 2: Dieu duong truong khoa (Head Nurse)

| Thuoc tinh | Chi tiet |
|------------|----------|
| **Ten dai dien** | Chi Huong — Dieu duong truong |
| **Tuoi** | 35-50 |
| **Kinh nghiem** | 15+ nam |
| **Tech proficiency** | Trung binh kha — da dung Excel bao cao, quen phan mem co ban |
| **Thiet bi chinh** | Desktop (van phong) + Tablet (di buong kiem tra) |
| **Boi canh su dung** | Quan ly 15-30 giuong, 5-10 dieu duong/ca, giam sat chat luong, bao cao KPI |

**Pain Points:**
- Kho biet dieu duong nao dang qua tai, dieu duong nao ranh
- Phan cong cong viec bang giay, kho theo doi tien do
- Bao cao KPI phai lam thu cong tren Excel — mat thoi gian, de sai
- Khong biet ngay khi co task bi tre hoac sinh hieu nguy hiem

**Needs:**
- Dashboard tong quan: giuong, benh nhan, dieu duong, task, canh bao
- Phan cong va theo doi cong viec truc quan (keo tha)
- Canh bao tu dong khi co van de (task tre, NEWS cao, te nga)
- KPI tu dong tinh, bao cao san sang export

### 2.3 Persona 3: Bac si dieu tri (Attending Doctor)

| Thuoc tinh | Chi tiet |
|------------|----------|
| **Ten dai dien** | BS Minh — Bac si noi khoa |
| **Tuoi** | 35-55 |
| **Kinh nghiem** | 10+ nam |
| **Tech proficiency** | Trung binh |
| **Thiet bi chinh** | Desktop (phong kham) + Tablet (di buong) |
| **Boi canh su dung** | Di buong 1-2 lan/ngay, review sinh hieu va ghi chu dieu duong, ra y lenh moi neu can |

**Pain Points:**
- Can xem nhanh tinh trang benh nhan khi di buong — khong muon mo nhieu tab
- Khong biet sinh hieu benh nhan da thay doi the nao tu lan xem truoc
- Muon biet dieu duong da thuc hien y lenh chua

**Needs:**
- Patient summary 1 man hinh: sinh hieu, thuoc, ghi chu DD, XN gan nhat
- Bieu do xu huong sinh hieu ro rang
- Trang thai y lenh (da thuc hien / chua)
- Nhan thong bao khi NEWS >= 7 hoac sinh hieu critical

### 2.4 Persona 4: Ho ly / Nhan vien ho tro (Nurse Aid)

| Thuoc tinh | Chi tiet |
|------------|----------|
| **Ten dai dien** | Chi Mai — Ho ly |
| **Tuoi** | 25-45 |
| **Kinh nghiem** | 2-10 nam |
| **Tech proficiency** | Thap — chi quen dien thoai co ban |
| **Thiet bi chinh** | Tablet (don gian hoa) |

**Pain Points:**
- Giao dien phuc tap, nhieu nut bam — so bam nham
- Khong doc duoc tieng Anh, thuoc chuyen mon kho hieu

**Needs:**
- Giao dien don gian chi hien thi task duoc phan cong
- Tieng Viet 100%, icon truc quan
- Nut bam lon, ro rang
- Chi co chuc nang: ghi nhan di buong, I/O don gian

---

## 3. Layout Architecture

### 3.1 Cau truc tong the Module 14

```
+------------------------------------------------------------------+
| GLOBAL HEADER (ke thua)                                           |
| Logo | Module Nav | Khoa: [Noi TH ▼] | Ca: [Sang ▼] | User     |
+------------------------------------------------------------------+
| PATIENT BANNER (khi da chon benh nhan — sticky top)              |
| [Avatar] Nguyen Van A | BN-001234 | Nam, 65T | P301-B02         |
| Di ung: Penicillin [!] | CD: Viem phoi | BS: Tran Van B         |
| [Te nga: CAO] [Cach ly: Droplet] [NEWS: 6]                      |
+------------------------------------------------------------------+
|  SIDEBAR (left)     |  MAIN CONTENT AREA                         |
|  +--------------+   |  +--------------------------------------+  |
|  | Bed Board    |   |  | Tab/Content area thay doi theo       |  |
|  | Task List    |   |  | menu item duoc chon                  |  |
|  | MAR          |   |  |                                      |  |
|  | Sinh hieu    |   |  | Desktop: co the split 2 panel        |  |
|  | I/O          |   |  | Tablet: full width 1 panel           |  |
|  | Danh gia     |   |  |                                      |  |
|  | Care Plan    |   |  |                                      |  |
|  | Ban giao     |   |  |                                      |  |
|  | Vet thuong   |   |  |                                      |  |
|  | Ghi chu      |   |  |                                      |  |
|  | Xuat vien    |   |  |                                      |  |
|  | KPI          |   |  |                                      |  |
|  +--------------+   |  +--------------------------------------+  |
+------------------------------------------------------------------+
| FOOTER: Thong bao nhanh | Phien ban | Hotline                    |
+------------------------------------------------------------------+
```

### 3.2 Navigation Structure

**Level 1 — Module Tabs (top navigation trong Module 14):**

| Tab | Icon | Muc dich | Quyen truy cap |
|-----|------|----------|----------------|
| Bed Board | `LayoutGrid` | Dashboard giuong benh | All nursing roles |
| Benh nhan | `Users` | Danh sach BN noi tru | All nursing roles |
| Task List | `ClipboardList` | Cong viec ca truc | Staff Nurse, Head Nurse |
| MAR | `Pill` | Phieu theo doi thuoc | Staff Nurse, Head Nurse |
| Sinh hieu | `HeartPulse` | Bieu do sinh hieu | All roles |
| Danh gia | `FileSearch` | Danh gia DD, te nga, dau | Staff Nurse, Head Nurse |
| Care Plan | `FileHeart` | Ke hoach cham soc | Staff Nurse, Head Nurse |
| Ban giao | `ArrowRightLeft` | Ban giao ca truc | Staff Nurse, Head Nurse |
| Xuat vien | `LogOut` | Ke hoach xuat vien | Staff Nurse, Head Nurse |
| Bao cao | `BarChart3` | KPI & Analytics | Head Nurse, Dept Head |

**Level 2 — Contextual Sub-tabs (trong moi tab chinh):**

- **Danh gia**: Danh gia tong hop | Te nga (Morse) | Dau | Vet thuong | Braden
- **Ban giao**: Ban giao ca | Phieu SBAR | Lich su ban giao
- **Bao cao**: KPI Dashboard | Ward Analytics | Export

### 3.3 Responsive Breakpoints

| Breakpoint | Thiet bi | Layout | Ghi chu |
|------------|----------|--------|---------|
| >= 1440px | Desktop lon / Man hinh treo tuong | 3-column: sidebar + main + detail panel | Tram dieu duong, phong truc |
| 1024-1439px | Desktop / Laptop | 2-column: sidebar collapsible + main | Workstation dieu duong |
| 768-1023px | **Tablet (uu tien thiet ke)** | 1-column + bottom tab bar + slide panels | Bedside charting — su dung chinh |
| < 768px | Mobile | 1-column + bottom tab bar (essential only) | Xem nhanh, nhan notification |

**TABLET-FIRST DESIGN PRINCIPLE**: Module 14 uu tien thiet ke cho tablet 10" (1024x768) vi dieu duong su dung tablet tai giuong benh la use case chinh. Desktop la man hinh phu (tram dieu duong). Mobile chi ho tro xem va nhan canh bao.

---

## 4. Screen Inventory

### 4.1 Danh sach man hinh

| ID | Man hinh | Feature | Priority | Thiet bi chinh |
|----|----------|---------|----------|----------------|
| S14-01 | Bed Board — Board View | F14-01, F14-02 | P0 | Desktop + Tablet |
| S14-02 | Bed Board — List View | F14-02 | P1 | Desktop |
| S14-03 | Bed Board — Floor Plan View | F14-02 | P2 | Desktop (man hinh lon) |
| S14-04 | Phan giuong Dialog | F14-03 | P0 | Tablet + Desktop |
| S14-05 | Chuyen giuong Dialog | F14-04 | P0 | Desktop + Tablet |
| S14-06 | Ward Census Dashboard | F14-05 | P1 | Desktop |
| S14-07 | Nursing Assessment Form | F14-06 | P0 | Tablet |
| S14-08 | Nursing Care Plan | F14-07 | P0 | Tablet + Desktop |
| S14-09 | MAR — Timeline View | F14-08 | P0 | Tablet |
| S14-10 | MAR — Medication Admin Dialog | F14-08 | P0 | Tablet |
| S14-11 | Vital Signs Entry Form | F14-09 | P0 | Tablet |
| S14-12 | Vital Signs Chart | F14-09 | P0 | Desktop + Tablet |
| S14-13 | I/O Tracking Panel | F14-10 | P0 | Tablet |
| S14-14 | Fall Risk Assessment (Morse) | F14-11 | P0 | Tablet |
| S14-15 | Pain Assessment | F14-12 | P0 | Tablet |
| S14-16 | Wound Care Documentation | F14-13 | P1 | Tablet |
| S14-17 | SBAR Handoff Report | F14-14 | P0 | Desktop + Tablet |
| S14-18 | Shift Handover Screen | F14-15 | P0 | Desktop + Tablet |
| S14-19 | Nursing Task List | F14-16 | P0 | Tablet + Desktop |
| S14-20 | Rounding Schedule | F14-17 | P1 | Tablet |
| S14-21 | Isolation Alert Panel | F14-18 | P0 | Desktop + Tablet |
| S14-22 | Wristband Print Dialog | F14-19 | P1 | Desktop |
| S14-23 | Workload Dashboard | F14-20 | P1 | Desktop |
| S14-24 | Discharge Planning | F14-21 | P0 | Desktop + Tablet |
| S14-25 | Patient Education | F14-22 | P1 | Tablet |
| S14-26 | KPI Dashboard | F14-23 | P1 | Desktop |
| S14-27 | Nursing Notes | F14-24 | P0 | Tablet + Desktop |
| S14-28 | Ward Analytics | F14-25 | P1 | Desktop |

---

## 5. Wireframe Descriptions

### 5.1 S14-01: Bed Board — Board View (Dashboard giuong benh)

**Muc dich**: Man hinh chinh cua Module 14. Hien thi tong quan toan bo giuong benh trong khoa, trang thai real-time, va thong tin benh nhan tom tat.

**Layout (Desktop 1440px):**

```
+------------------------------------------------------------------+
| HEADER BAR                                                        |
| [Bed Board] [List] [Floor Plan]    Khoa: [Noi TH ▼]   Ca: Sang  |
| Tong: 30 giuong | Trong: 5 | Co BN: 22 | Dat truoc: 2 | BT: 1  |
+------------------------------------------------------------------+
| FILTER BAR                                                        |
| Trang thai: [Tat ca ▼] Loai: [Tat ca ▼] Tim kiem: [________]    |
+------------------------------------------------------------------+
|                                                                    |
| PHONG 301 (4 giuong)                             PHONG 302        |
| +----------+ +----------+ +----------+ +------+  +----------+     |
| | B01      | | B02      | | B03      | | B04  |  | B01      |     |
| | [Trong]  | | Nguyen A | | Tran B   | |[Trong]| | Le C     |     |
| |          | | Nam,65T  | | Nu, 45T  | |       | | Nu, 72T  |     |
| | xanh la  | | Ngay 3   | | Ngay 1   | |xanh la| | Ngay 5   |     |
| |          | | [!Te nga] | | [Cach ly]| |       | | [NEWS:6] |     |
| |          | | NEWS: 4  | | NEWS: 2  | |       | | [Di ung] |     |
| +----------+ +----------+ +----------+ +------+  +----------+     |
|                                                                    |
| PHONG 303 (ICU — 2 giuong)                                       |
| +----------------+ +----------------+                              |
| | B01 [ICU]      | | B02 [ICU]      |                              |
| | Pham D         | | Hoang E        |                              |
| | Nam, 58T       | | Nam, 70T       |                              |
| | Ngay 7         | | Ngay 2         |                              |
| | [!NEWS:8][!VT] | | [May tho]      |                              |
| | SpO2: 91%      | | SpO2: 95%      |                              |
| +----------------+ +----------------+                              |
|                                                                    |
+------------------------------------------------------------------+
```

**Chi tiet Bed Card:**

Moi giuong benh hien thi duoi dang card (antd `Card` component) voi noi dung thay doi theo trang thai:

**Card giuong trong (Available):**
- Background: `--bed-available-bg`
- Left border 4px: `--bed-available`
- Noi dung: Ma giuong, loai giuong (icon thiet bi: oxy, monitor), nut [Phan giuong]

**Card giuong co benh nhan (Occupied):**
- Background: `--bg-surface` (trang)
- Left border 4px: `--bed-occupied`
- Dong 1: Ma giuong + So ngay nam (badge)
- Dong 2: Ten benh nhan (semibold, 16px) + Gioi tinh/Tuoi
- Dong 3: Chan doan chinh (truncate 1 dong)
- Dong 4: Badges canh bao: [Di ung — do] [Te nga: CAO — vang] [Cach ly — tim] [NEWS: 7 — do]
- Dong 5 (optional): Sinh hieu bat thuong noi bat (SpO2, HA)
- Click -> mo Quick View panel (slide-in tu phai)

**Card giuong cach ly (Isolation):**
- Background: `--bed-isolation-bg`
- Left border 4px: `--bed-isolation`
- Icon khien bao ve (`ShieldAlert`) + Loai cach ly
- Cac thong tin BN nhu tren

**Card giuong bao tri (Maintenance):**
- Background: `--bed-maintenance-bg`
- Left border 4px: `--bed-maintenance`
- Noi dung: Ma giuong + "Dang bao tri" + Ly do + Du kien hoan thanh

**Quick View Panel (Slide-in tu phai, 400px width):**

Khi click vao bed card co benh nhan, panel truot ra tu phai hien thi:

```
+----------------------------------+
| QUICK VIEW — P301-B02           X|
+----------------------------------+
| [Patient Banner compact]          |
| Nguyen Van A | BN-001234         |
| Nam, 65T | Vao: 15/03/2026       |
| Di ung: Penicillin [!]           |
| CD: J18.9 — Viem phoi            |
+----------------------------------+
| SINH HIEU GAN NHAT (10:00)      |
| Nhiet do: 37.8 [!]  Mach: 92    |
| HA: 130/85     SpO2: 94%        |
| Nhip tho: 20   NEWS: 4          |
+----------------------------------+
| THUOC SAP CHO                    |
| - Amoxicillin 500mg — 12:00     |
| - Paracetamol 500mg — 14:00     |
+----------------------------------+
| TASK DANG PENDING                |
| - Do sinh hieu (14:00)          |
| - Thay bang vet mo (15:00)      |
+----------------------------------+
| [Xem chi tiet] [Cho thuoc] [VS] |
+----------------------------------+
```

**Real-time Updates (WebSocket):**
- Khi trang thai giuong thay doi: card animation (fade transition 300ms) cap nhat mau va noi dung
- Khi sinh hieu moi duoc ghi: cap nhat dong sinh hieu tren card va Quick View
- Khi co canh bao moi: badge canh bao xuat hien voi pulse animation (chi 3 lan roi dung)
- Indicator "Live" (cham xanh nhap nhay) goc tren phai cua Bed Board

**Tablet Layout (768-1023px):**
- Cards xep 2 cot thay vi 3-4 cot
- Phong duoc thu gon thanh Accordion — tap vao ten phong de mo rong
- Quick View thanh full-screen modal thay vi slide-in
- Bottom tab bar thay the sidebar

**Accessibility:**
- Moi bed card co `role="button"` va `aria-label` day du: "Giuong P301-B02, benh nhan Nguyen Van A, nam 65 tuoi, ngay nam thu 3, nguy co te nga cao"
- Color coding luon kem theo text label (khong chi dung mau de truyen tai thong tin)
- Keyboard navigation: Tab di chuyen giua cards, Enter mo Quick View, Escape dong
- Focus ring 2px offset ro rang

### 5.2 S14-09: MAR — Timeline View (Phieu theo doi thuoc)

**Muc dich**: Hien thi toan bo y lenh thuoc cua benh nhan theo luoi thoi gian (time grid). Dieu duong nhin vao biet ngay thuoc nao can cho, luc nao, va trang thai tung lan cho.

**Layout (Tablet — man hinh chinh):**

```
+------------------------------------------------------------------+
| PATIENT BANNER (sticky)                                           |
| Nguyen Van A | BN-001234 | P301-B02 | Di ung: Penicillin [!]    |
+------------------------------------------------------------------+
| MAR — 18/03/2026                        [< Hom qua] [Hom nay >]  |
+------------------------------------------------------------------+
| THUOC             | 06:00 | 08:00 | 12:00 | 14:00 | 18:00 |22:00|
+-------------------+-------+-------+-------+-------+-------+------+
| Amoxicillin       |       | [V]   | [V]   |       | [--]  |      |
| 500mg PO q8h      |       | 08:05 | 12:10 |       | 18:00 |      |
|                   |       | xanh  | xanh  |       | xam   |      |
+-------------------+-------+-------+-------+-------+-------+------+
| Paracetamol       |       | [V]   |       | [V]   |       |[--]  |
| 500mg PO q6h PRN  |       | 08:15 |       | 14:00 |       |22:00 |
|                   |       | xanh  |       | xanh  |       |xam   |
+-------------------+-------+-------+-------+-------+-------+------+
| NaCl 0.9%         | [>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>]     |
| 1000ml IV 40ml/h  | 06:00 ——————————————————————— dang truyen    |
|                   | xanh duong — continuous infusion              |
+-------------------+-------+-------+-------+-------+-------+------+
| Enoxaparin        |       |       |       |       | [!]   |      |
| 40mg SC q24h      |       |       |       |       | 18:00 |      |
|                   |       |       |       |       | DO-TRE|      |
+-------------------+-------+-------+-------+-------+-------+------+
```

**Chi tiet MAR Cell (moi o thoi gian):**

| Trang thai | Hien thi | Mau nen | Icon |
|------------|----------|---------|------|
| SCHEDULED | Gio hen | `--mar-scheduled` (xam nhat) | Cham tron rong |
| GIVEN | Checkmark + gio thuc te | `--mar-given` (xanh nhat) | `Check` xanh |
| HELD | "H" + tooltip ly do | `--mar-held` (vang nhat) | `Pause` vang |
| REFUSED | "R" + tooltip ly do | `--mar-refused` (cam nhat) | `X` cam |
| OMITTED | "O" + tooltip ly do | `--mar-omitted` (xam) | `Minus` xam |
| LATE (qua gio chua cho) | Gio + "TRE" | `--mar-late` (do nhat) + pulse border | `AlertTriangle` do |

**Tuong tac:**
- Tap vao cell SCHEDULED -> mo Medication Admin Dialog (S14-10)
- Tap vao cell da ghi nhan -> mo chi tiet: ai cho, luc nao, ghi chu
- Long press cell -> menu: Held, Refused, Omitted (voi form nhap ly do)
- Swipe ngang de xem cac gio khac (tablet)
- Dong thuoc co canh bao di ung: highlight do toan dong + icon `AlertTriangle`

**Dich truyen (Continuous Infusion):**
- Hien thi duoi dang thanh ngang (progress bar) trai dai qua cac cot thoi gian
- Mau xanh duong (--color-primary-500)
- Tooltip: loai dich, toc do, thoi gian bat dau, du kien het

### 5.3 S14-10: MAR — Medication Administration Dialog (5 Rights)

**Muc dich**: Quy trinh cho thuoc an toan voi xac minh 5 Rights. Day la man hinh patient-safety-critical.

**Layout (Tablet — full screen modal):**

```
+------------------------------------------------------------------+
| CHO THUOC — 5 Rights Verification                           [X]  |
+------------------------------------------------------------------+
|                                                                    |
| BUOC 1: RIGHT PATIENT                              [V] DA XAC NHAN|
| +--------------------------------------------------------------+ |
| | [Scan Icon] Quet ma vong tay benh nhan                        | |
| | ________________________________________________________      | |
| | Ket qua: Nguyen Van A — BN-001234 — KHOP [V]                | |
| +--------------------------------------------------------------+ |
|                                                                    |
| BUOC 2: RIGHT DRUG                                 [V] DA XAC NHAN|
| +--------------------------------------------------------------+ |
| | [Scan Icon] Quet barcode thuoc                                | |
| | ________________________________________________________      | |
| | Don thuoc: Amoxicillin 500mg — KHOP [V]                      | |
| +--------------------------------------------------------------+ |
|                                                                    |
| BUOC 3: RIGHT DOSE                                 [V] DA XAC NHAN|
| +--------------------------------------------------------------+ |
| | Lieu chi dinh: 500mg                                          | |
| | Lieu thuc te:  500mg    [V] KHOP                             | |
| +--------------------------------------------------------------+ |
|                                                                    |
| BUOC 4: RIGHT ROUTE                                [V] DA XAC NHAN|
| +--------------------------------------------------------------+ |
| | Duong dung chi dinh: Uong (PO)                               | |
| | Xac nhan: [V] Uong (PO)                                      | |
| +--------------------------------------------------------------+ |
|                                                                    |
| BUOC 5: RIGHT TIME                                 [!] CANH BAO  |
| +--------------------------------------------------------------+ |
| | Gio chi dinh: 18:00                                           | |
| | Gio hien tai:  18:35    [!] TRE 35 PHUT                     | |
| | (Trong cua so cho phep: 17:30 — 18:30)                       | |
| +--------------------------------------------------------------+ |
|                                                                    |
| DI UNG CHECK: Khong phat hien di ung [V]                         |
|                                                                    |
| Ghi chu: [_________________________________________________]     |
|                                                                    |
| +----------------------------+ +-------------------------------+  |
| | [Huy bo]                   | | [XAC NHAN CHO THUOC]         |  |
| +----------------------------+ +-------------------------------+  |
|                                                                    |
+------------------------------------------------------------------+
```

**Patient Safety Rules:**
- Nut "Xac nhan cho thuoc" chi ENABLE khi tat ca 5 Rights da xac nhan (xanh) VA di ung check PASS
- Neu di ung phat hien: FULL SCREEN CRITICAL ALERT (do), khong cho phep tiep tuc, bat buoc bao bac si
- Neu thoi gian ngoai cua so: Warning vang, van cho phep nhung ghi nhan "LATE"
- Neu barcode thuoc khong khop: DO STOP, hien thi ten thuoc chi dinh vs thuoc quet duoc, bat buoc kiem tra lai
- Moi buoc hoan thanh: animation check xanh + sound feedback (optional, configurable)
- Khong co nut "Bo qua" cho buoc 1 (Patient) va buoc 2 (Drug) — day la hard-stop

### 5.4 S14-11: Vital Signs Entry Form (Nhap sinh hieu)

**Muc dich**: Form nhap nhanh sinh hieu tai giuong benh. Toi uu cho tablet, 1 tay thao tac.

**Layout (Tablet — optimized):**

```
+------------------------------------------------------------------+
| NHAP SINH HIEU                                              [X]  |
| Nguyen Van A | BN-001234 | P301-B02 | 18/03/2026 14:00         |
+------------------------------------------------------------------+
| [Scan vong tay BN] — BN-001234 DA XAC NHAN [V]                  |
+------------------------------------------------------------------+
|                                                                    |
| +---------------------------+ +---------------------------+       |
| | NHIET DO (C)              | | MACH (bpm)                |       |
| | +-----+-----+-----+----+ | | +-----+-----+-----+----+ |       |
| | | 36  | 36.5|*37* | 37.5| | | | 60  | 70  |*80* | 90  | |       |
| | +-----+-----+-----+----+ | | +-----+-----+-----+----+ |       |
| | | 38  | 38.5| 39  | >39 | | | | 100 | 110 | 120 | >120| |       |
| | +-----+-----+-----+----+ | | +-----+-----+-----+----+ |       |
| | Chinh xac: [37.2___]     | | | Chinh xac: [82____]     |       |
| +---------------------------+ +---------------------------+       |
|                                                                    |
| +---------------------------+ +---------------------------+       |
| | HA TAM THU (mmHg)        | | HA TAM TRUONG (mmHg)      |       |
| | +-----+-----+-----+----+ | | +-----+-----+-----+----+ |       |
| | | <90 | 100 | 110 |*120*| | | | <60 | 60  | 70  |*80* | |       |
| | +-----+-----+-----+----+ | | +-----+-----+-----+----+ |       |
| | | 130 | 140 | 150 | >150| | | | 85  | 90  | 95  | >100| |       |
| | +-----+-----+-----+----+ | | +-----+-----+-----+----+ |       |
| | Chinh xac: [125___]      | | | Chinh xac: [78____]     |       |
| +---------------------------+ +---------------------------+       |
|                                                                    |
| +---------------------------+ +---------------------------+       |
| | NHIP THO (lan/phut)      | | SpO2 (%)                  |       |
| | +-----+-----+-----+----+ | | +-----+-----+-----+----+ |       |
| | | 12  | 14  | 16  |*18* | | | | <90 | 92  | 94  |*96* | |       |
| | +-----+-----+-----+----+ | | +-----+-----+-----+----+ |       |
| | | 20  | 22  | 24  | >24 | | | | 97  | 98  | 99  | 100 | |       |
| | +-----+-----+-----+----+ | | +-----+-----+-----+----+ |       |
| | Chinh xac: [18____]      | | | Chinh xac: [96____]     |       |
| +---------------------------+ +---------------------------+       |
|                                                                    |
| +---------------------------+                                     |
| | CAN NANG (kg) — optional  |                                     |
| | [65.5_____]               |                                     |
| +---------------------------+                                     |
|                                                                    |
+------------------------------------------------------------------+
| NEWS SCORE: [4] — NGUY CO THAP-TRUNG BINH          [xanh/vang]  |
| Chi tiet: Nhiet do +1, Mach +0, HA +1, SpO2 +0, Nhip tho +0,   |
|           Y thuc +0, Oxy +2                                       |
+------------------------------------------------------------------+
| Ghi chu: [_________________________________________________]     |
|                                                                    |
| +----------------------------+ +-------------------------------+  |
| | [Huy bo]                   | | [LUU SINH HIEU]              |  |
| +----------------------------+ +-------------------------------+  |
+------------------------------------------------------------------+
```

**Thiet ke Quick-Tap Grid:**
- Moi chi so sinh hieu co grid 2x4 cac gia tri thuong gap
- Tap nhanh 1 lan de chon gia tri gan dung -> tu dong dien vao o "Chinh xac"
- Neu can chinh xac hon: nhap truc tiep vao o text (so ban phim so hien len)
- Grid cell highlight theo mau: xanh (binh thuong), vang (bat thuong), do (nguy hiem)
- Gia tri bat thuong: cell co border do va icon `AlertTriangle`

**NEWS Auto-calculation:**
- Tu dong tinh ngay khi nhap du cac chi so
- Hien thi o cuoi form voi background color theo muc: xanh (0-4), vang (5-6), do (>=7)
- Neu NEWS >= 7: popup CANH BAO bat buoc — "Can thong bao bac si dieu tri ngay. Da thong bao? [Co, da thong bao BS ___] [Chua, goi ngay]"
- Ghi nhan thoi diem canh bao va thoi diem phan hoi cua bac si

**Accessibility:**
- Input type="number" voi step phu hop (0.1 cho nhiet do, 1 cho mach/HA)
- `aria-live="polite"` cho vung NEWS score — screen reader doc khi thay doi
- Quick-tap grid: `role="radiogroup"` voi `role="radio"` cho tung cell
- Tab order: tu tren xuong duoi, trai sang phai, ket thuc o nut Luu

### 5.5 S14-14: Fall Risk Assessment — Morse Fall Scale

**Muc dich**: Danh gia nguy co te nga benh nhan bang thang Morse Fall Scale (6 tieu chi).

**Layout (Tablet):**

```
+------------------------------------------------------------------+
| DANH GIA NGUY CO TE NGA — Morse Fall Scale                 [X]  |
| Nguyen Van A | BN-001234 | P301-B02                             |
| Lan danh gia truoc: 17/03 14:00 — Diem: 45 — TRUNG BINH        |
+------------------------------------------------------------------+
|                                                                    |
| 1. TIEN SU TE NGA (trong lan nhap vien nay hoac 3 thang qua)    |
|    ( ) Khong — 0 diem                                            |
|    (*) Co — 25 diem                                              |
|                                                                    |
| 2. CHAN DOAN PHU (>= 2 chan doan hien tai)                       |
|    ( ) Khong — 0 diem                                            |
|    (*) Co — 15 diem                                              |
|                                                                    |
| 3. DUNG CU HO TRO DI LAI                                         |
|    (*) Khong / Nam giuong / DD ho tro — 0 diem                   |
|    ( ) Nang / Gay / Khung tap di — 15 diem                       |
|    ( ) Bam vao do vat de di — 30 diem                            |
|                                                                    |
| 4. TRUYEN TINH MACH / HEPARIN LOCK                               |
|    (*) Khong — 0 diem                                            |
|    ( ) Co — 20 diem                                              |
|                                                                    |
| 5. DANG DI (GAIT)                                                 |
|    (*) Binh thuong / Nam giuong / Xe lan — 0 diem               |
|    ( ) Yeu ot — 10 diem                                          |
|    ( ) Suy giam (bat thuong) — 20 diem                           |
|                                                                    |
| 6. TINH TRANG NHAN THUC                                          |
|    (*) Nhan biet kha nang cua minh — 0 diem                     |
|    ( ) Quen gioi han cua minh — 15 diem                         |
|                                                                    |
+------------------------------------------------------------------+
| TONG DIEM: [45]                                                   |
| PHAN LOAI: [NGUY CO TRUNG BINH]                    [vang badge] |
|                                                                    |
| CAN THIEP DE XUAT (tu dong):                                     |
| [V] Giao duc benh nhan ve phong te nga                           |
| [V] Giu lan can giuong luon o vi tri nang len                    |
| [V] Trai ga chong truot                                          |
| [V] Bat den ngu dem                                              |
| [V] Ho tro benh nhan khi di lai                                  |
| [ ] Ha giuong thap nhat (ap dung khi >= 51)                     |
| [ ] Tang tan suat di buong (ap dung khi >= 51)                  |
|                                                                    |
| Ghi chu DD: [_________________________________________________]  |
|                                                                    |
| +----------------------------+ +-------------------------------+  |
| | [Huy bo]                   | | [LUU DANH GIA]               |  |
| +----------------------------+ +-------------------------------+  |
+------------------------------------------------------------------+
```

**Tuong tac:**
- Radio buttons lon (48px touch target) de de chon tren tablet
- Tong diem tu dong tinh khi chon bat ky tieu chi nao
- Phan loai va mau tu dong thay doi: Thap (xanh), Trung binh (vang), Cao (do)
- Can thiep de xuat tu dong check dua tren muc nguy co — DD co the them/bo tuy tinh trang cu the
- Sau khi luu: tu dong cap nhat icon canh bao tren Bed Board va Patient Banner
- Neu muc do thay doi tu Thap -> Trung binh/Cao: popup xac nhan in nhan dan giuong va cap nhat vong tay

### 5.6 S14-15: Pain Assessment (Danh gia dau)

**Muc dich**: Danh gia muc do dau benh nhan bang thang diem phu hop theo doi tuong.

**Layout (Tablet):**

```
+------------------------------------------------------------------+
| DANH GIA DAU                                                [X]  |
| Nguyen Van A | BN-001234 | P301-B02                             |
+------------------------------------------------------------------+
| Thang diem: [NRS (0-10) ▼]  (Tu dong chon theo doi tuong BN)    |
+------------------------------------------------------------------+
|                                                                    |
| MUC DO DAU (NRS — Numeric Rating Scale)                          |
|                                                                    |
| 0    1    2    3    4    5    6    7    8    9    10              |
| [  ] [  ] [  ] [  ] [  ] [  ] [  ] [**] [  ] [  ] [  ]         |
| Khong                Trung binh           Dau           Dau      |
| dau                                       nang          khong    |
|                                                                   |
|                                            chiu noi              |
|                                                                    |
| VI TRI DAU (tap vao body map):                                   |
| +--------------------+                                            |
| |    [Body Map]       |  Vi tri da chon: Nguc phai               |
| |   hinh nguoi        |                                          |
| |   (truoc + sau)     |                                          |
| |   tap de danh dau   |                                          |
| +--------------------+                                            |
|                                                                    |
| TINH CHAT DAU: [Am i ▼] (Am i / Nhoi / Ran / Bong rat / Khac)  |
| YEU TO TANG: [Ho, hit sau____________]                           |
| YEU TO GIAM: [Nghi ngoi, thuoc_______]                           |
|                                                                    |
| CAN THIEP DA THUC HIEN:                                          |
| [V] Da cho thuoc giam dau: Paracetamol 500mg PO luc 13:30       |
| [ ] Chua can thiep                                               |
|                                                                    |
| DANH GIA SAU CAN THIEP (30 phut sau):                            |
| Diem dau sau: [4___]   Thoi gian: [14:00___]                    |
|                                                                    |
| +----------------------------+ +-------------------------------+  |
| | [Huy bo]                   | | [LUU DANH GIA]               |  |
| +----------------------------+ +-------------------------------+  |
+------------------------------------------------------------------+
```

**Thang diem dong (Dynamic Scale):**
- NRS (0-10): Nguoi lon tinh tao — slider hoac tap tung so
- Wong-Baker FACES: Tre 3-8 tuoi — hien thi 6 khuon mat (tu cuoi -> khoc)
- FLACC: Tre < 3 tuoi — form 5 tieu chi voi radio button
- BPS: BN ICU tho may — form 3 tieu chi
- He thong tu dong chon thang diem phu hop theo tuoi va tinh trang BN, DD co the doi

**Patient Safety:**
- Dau >= 7: Highlight do, nhac "Benh nhan dau nang, can thong bao bac si de xem xet giam dau"
- Dau tang sau can thiep: Canh bao cam, ghi nhan va tu dong thong bao BS

### 5.7 S14-18: Shift Handover Screen (Ban giao ca truc)

**Muc dich**: Man hinh ban giao ca truc giua hai dieu duong. Tu dong dien thong tin SBAR, dieu duong chi bo sung nhan dinh.

**Layout (Desktop + Tablet):**

```
+------------------------------------------------------------------+
| BAN GIAO CA TRUC                                                  |
| Ca: SANG -> CHIEU | Ngay: 18/03/2026                             |
| DD Giao: Nguyen Thi Lan | DD Nhan: Tran Thi Hoa                 |
| Tong benh nhan: 6                                                 |
+------------------------------------------------------------------+
| DANH SACH BENH NHAN BAN GIAO                                     |
+------------------------------------------------------------------+
|                                                                    |
| [1/6] P301-B02 — NGUYEN VAN A (Nam, 65T)          [V] Da review |
| +--------------------------------------------------------------+ |
| | S — TINH HUONG                                                | |
| | BN nam, 65 tuoi, ngay nam thu 3, CD: Viem phoi (J18.9)      | |
| | Ly do nhap vien: kho tho, sot cao                            | |
| +--------------------------------------------------------------+ |
| | B — TIEN SU                                                   | |
| | Tien su: THA, DTD type 2. Di ung: Penicillin.               | |
| | Thuoc dang dung: Amoxicillin, Paracetamol, Metformin         | |
| | XN gan nhat: BC 12.5, CRP 45 (18/03 08:00)                  | |
| +--------------------------------------------------------------+ |
| | A — NHAN DINH                                                 | |
| | Sinh hieu 10:00: T 37.8, M 92, HA 130/85, SpO2 94%, NEWS 4 | |
| | [Tu dong] Tinh trang on dinh, con sot nhe                    | |
| | [DD bo sung]: ____________________________________            | |
| +--------------------------------------------------------------+ |
| | R — KHUYEN NGHI                                               | |
| | [Tu dong] Tiep tuc KS, theo doi nhiet do moi 4h              | |
| | [Tu dong] Cho Paracetamol 14:00 neu con sot                  | |
| | [DD bo sung]: Can theo doi SpO2 sat, BN than kho tho hon     | |
| +--------------------------------------------------------------+ |
| | HIGHLIGHT:                                                     | |
| | [!] Thuoc chua cho: Amoxicillin 18:00                        | |
| | [!] Task chua lam: Do sinh hieu 14:00                        | |
| +--------------------------------------------------------------+ |
|                                                                    |
| [2/6] P301-B03 — TRAN THI B ... (thu gon, tap de mo rong)       |
| [3/6] P302-B01 — LE VAN C ...                                    |
| ...                                                               |
+------------------------------------------------------------------+
| CHECKLIST BAN GIAO                                                |
| [V] Da review toan bo benh nhan (6/6)                            |
| [V] Y lenh chua thuc hien da ban giao                           |
| [V] Thuoc chua cho da ban giao                                   |
| [ ] Van de dac biet da thong bao                                 |
| [ ] Thiet bi y te da kiem tra                                    |
+------------------------------------------------------------------+
| GHI CHU CHUNG: [______________________________________________]  |
|                                                                    |
| DD GIAO CA:  [Ky so — Nguyen Thi Lan]    [V] DA KY  14:55      |
| DD NHAN CA:  [Ky so — Tran Thi Hoa]      [ ] CHUA KY            |
|                                                                    |
| +--------------------------------------------------------------+ |
| | [HOAN THANH BAN GIAO]  (chi enable khi ca 2 da ky va         | |
| |  checklist hoan thanh)                                        | |
| +--------------------------------------------------------------+ |
+------------------------------------------------------------------+
```

**Tuong tac:**
- SBAR tu dong dien 80% thong tin tu he thong — DD chi can bo sung nhan dinh va khuyen nghi
- Moi BN la 1 accordion card — tap de mo rong/thu gon
- Badge "Da review" xuat hien khi DD mo va doc qua noi dung BN do
- Tat ca BN phai "Da review" truoc khi checklist item 1 duoc check
- Checklist item 2-5 phai check thu cong
- Chu ky so: xac nhan bang PIN hoac van tay (neu tablet ho tro)
- Nut "Hoan thanh" chi enable khi: tat ca BN da review + checklist done + ca 2 ky
- Sau khi hoan thanh: task list tu dong chuyen ownership sang DD nhan ca

**Canh bao:**
- 30 phut truoc ket thuc ca: notification "Ban chua bat dau ban giao ca"
- 15 phut truoc: notification khan cap
- Khi ca ket thuc ma chua ban giao: alert do "Ca truc da ket thuc, ban giao chua hoan thanh"

### 5.8 S14-19: Nursing Task List (Danh sach cong viec dieu duong)

**Muc dich**: Danh sach tat ca cong viec cua dieu duong trong ca truc hien tai. La man hinh "to-do list" chinh.

**Layout (Tablet — man hinh chinh):**

```
+------------------------------------------------------------------+
| CONG VIEC CA TRUC — SANG 18/03/2026                              |
| DD: Nguyen Thi Lan | Tong: 24 task | Hoan thanh: 15 | Tre: 2    |
+------------------------------------------------------------------+
| [Tat ca] [Dang cho] [Tre han!2] [Dang lam] [Hoan thanh]         |
| Nhom theo: [Benh nhan ▼]    Sap xep: [Uu tien ▼]               |
+------------------------------------------------------------------+
|                                                                    |
| P301-B02 — NGUYEN VAN A                                          |
| +--------------------------------------------------------------+ |
| | [!] 14:00 Do sinh hieu            URGENT   [Tre 35p]    [ ]  | |
| |     Nguon: Y lenh BS                              [Bat dau]  | |
| +--------------------------------------------------------------+ |
| | [ ] 14:00 Cho thuoc Paracetamol   HIGH     Dung gio     [ ]  | |
| |     Nguon: MAR                               [Cho thuoc]     | |
| +--------------------------------------------------------------+ |
| | [ ] 15:00 Thay bang vet mo        NORMAL   Con 25p       [ ]  | |
| |     Nguon: Y lenh BS                          [Bat dau]      | |
| +--------------------------------------------------------------+ |
| | [V] 10:00 Do sinh hieu            NORMAL   Xong 10:05   [V]  | |
| |     Nguon: Y lenh BS                                         | |
| +--------------------------------------------------------------+ |
|                                                                    |
| P302-B01 — LE VAN C                                              |
| +--------------------------------------------------------------+ |
| | [ ] 14:30 Di buong kiem tra 4P    NORMAL   Con 55p       [ ]  | |
| |     Nguon: Lich di buong                      [Bat dau]      | |
| +--------------------------------------------------------------+ |
| ...                                                               |
+------------------------------------------------------------------+
| PROGRESS BAR: [===============-------] 15/24 (62.5%)             |
+------------------------------------------------------------------+
```

**Task Card chi tiet:**
- Left border 4px: mau theo priority (do/cam/xanh/xam)
- Icon trang thai: checkbox rong (pending), spinner (in progress), check xanh (done), `AlertTriangle` do (overdue)
- Thong tin: gio, mo ta task, priority badge, thoi gian con lai / tre bao lau
- Nut hanh dong: [Bat dau] -> [Hoan thanh] (workflow 2 buoc)
- Task tre: background do nhat + pulse animation nhe
- Task da xong: text gach ngang (strikethrough), opacity 60%

**Nhom & Sap xep:**
- Nhom theo: Benh nhan (mac dinh), Loai task, Gio, Priority
- Sap xep: Uu tien (Urgent > High > Normal > Low), Thoi gian (gan nhat truoc)
- Filter nhanh: tab bar o tren — tap "Tre han" de chi xem task overdue

**Drag & Drop (Desktop — chi Head Nurse):**
- Dieu duong truong co the keo task tu DD nay sang DD khac de phan cong lai
- Hien thi workload indicator cua tung DD khi o che do phan cong

### 5.9 S14-13: I/O Tracking Panel (Theo doi vao/ra)

**Muc dich**: Ghi nhan va theo doi can bang dich benh nhan (Intake vs Output).

**Layout (Tablet):**

```
+------------------------------------------------------------------+
| THEO DOI VAO/RA (I/O)                                            |
| Nguyen Van A | BN-001234 | P301-B02 | 18/03/2026                |
+------------------------------------------------------------------+
| TONG HOP 24H (00:00 — hien tai)                                 |
| +---------------------------+ +---------------------------+       |
| | INTAKE (VAO)              | | OUTPUT (RA)               |       |
| | 2,150 ml                  | | 1,800 ml                  |       |
| | [xanh duong]              | | [cam]                     |       |
| +---------------------------+ +---------------------------+       |
| CAN BANG: +350 ml [BINH THUONG — xanh la]                       |
+------------------------------------------------------------------+
| TONG HOP CA TRUC (SANG 07:00 — 15:00)                           |
| Intake: 850 ml | Output: 600 ml | Balance: +250 ml              |
+------------------------------------------------------------------+
|                                                                    |
| CHI TIET INTAKE                            [+ Them ghi nhan]     |
| +--------------------------------------------------------------+ |
| | 07:00 | NaCl 0.9% 1000ml IV | Dang truyen | 40ml/h | DD Lan | |
| | 10:00 | Nuoc uong            | 200ml       |        | DD Lan | |
| | 12:00 | Com + canh           | ~300ml      |        | DD Lan | |
| | 13:30 | Amoxicillin IV       | 100ml       |        | DD Lan | |
| +--------------------------------------------------------------+ |
|                                                                    |
| CHI TIET OUTPUT                            [+ Them ghi nhan]     |
| +--------------------------------------------------------------+ |
| | 08:00 | Nuoc tieu (catheter) | 400ml | Vang trong  | DD Lan  | |
| | 12:00 | Nuoc tieu (catheter) | 350ml | Vang trong  | DD Lan  | |
| | 14:00 | Nuoc tieu (catheter) | 250ml | Vang dam    | DD Lan  | |
| +--------------------------------------------------------------+ |
|                                                                    |
| BIEU DO I/O 24H                                                  |
| [Bar chart: intake (xanh) vs output (cam) theo gio]             |
| [Line: cumulative balance]                                        |
+------------------------------------------------------------------+
```

**Canh bao I/O:**
- Positive balance > 1000ml/24h: Banner vang "Can bang dich duong. Can bao bac si?"
- Nuoc tieu < 0.5ml/kg/h x 6h: Banner do "Thieu nieu. Thong bao bac si ngay."
- Negative balance > 500ml/24h: Banner cam "Mat nuoc. Can bao bac si?"

### 5.10 S14-08: Nursing Care Plan (Ke hoach cham soc)

**Muc dich**: Tao va quan ly ke hoach cham soc ca the hoa theo cau truc NANDA-NIC-NOC.

**Layout (Desktop + Tablet):**

```
+------------------------------------------------------------------+
| KE HOACH CHAM SOC                                                 |
| Nguyen Van A | BN-001234 | P301-B02                             |
| Trang thai: DANG HOAT DONG | Cap nhat: 18/03 10:00 boi DD Lan   |
+------------------------------------------------------------------+
|                                                                    |
| VAN DE 1: Suy giam trao doi khi (NANDA: 00030)      [HOAT DONG] |
| +--------------------------------------------------------------+ |
| | Muc tieu: BN duy tri SpO2 >= 95% trong 48h                   | |
| | Ket qua (NOC): Trang thai ho hap: Trao doi khi (0402)        | |
| | Ngay bat dau: 15/03 | Danh gia tiep: 19/03                   | |
| |                                                                | |
| | CAN THIEP (NIC):                                              | |
| | 1. Theo doi SpO2 moi 4h (NIC: 3350) — [V] Dang thuc hien    | |
| | 2. Ho tro oxy qua cannula 3L/phut (NIC: 3320) — [V]         | |
| | 3. Dat tu the Fowler 30-45 do (NIC: 0840) — [V]             | |
| | 4. Huong dan BN ho va hit sau (NIC: 3230) — [V]             | |
| |                                                                | |
| | DANH GIA GAN NHAT (18/03 10:00 — DD Lan):                    | |
| | SpO2 duy tri 94-96%. BN van kho tho khi gang suc.            | |
| | -> CHUA DAT muc tieu. Tiep tuc ke hoach.                     | |
| +--------------------------------------------------------------+ |
|                                                                    |
| VAN DE 2: Nguy co te nga (NANDA: 00155)              [HOAT DONG] |
| +--------------------------------------------------------------+ |
| | Muc tieu: BN khong bi te nga trong suot thoi gian nam vien    | |
| | Morse Score: 45 — Trung binh                                  | |
| | CAN THIEP: [Thu gon — tap de xem]                             | |
| +--------------------------------------------------------------+ |
|                                                                    |
| [+ Them van de dieu duong]                                        |
|                                                                    |
+------------------------------------------------------------------+
```

### 5.11 S14-07: Nursing Assessment Form (Phieu danh gia dieu duong)

**Muc dich**: Form danh gia toan dien tinh trang benh nhan, su dung khi nhap vien va dinh ky moi ca truc.

**Layout (Tablet — form dai, scroll doc):**

Form chia thanh cac section (antd `Collapse` / Accordion):

1. **Y thuc (Consciousness)**: GCS hoac AVPU — radio buttons
2. **Ho hap (Respiratory)**: Nhip tho, kieu tho, ho tro oxy — radio + number input
3. **Tuan hoan (Circulatory)**: Mau da, refill mao mach, phu — radio buttons
4. **Dinh duong (Nutrition)**: BMI (tu dong tinh), kha nang an uong, MST score — radio + number
5. **Da (Skin)**: Braden Scale (6 tieu chi), vet thuong hien co — radio + link sang S14-16
6. **Tu cham soc (Self-care)**: Barthel Index (10 tieu chi) — radio buttons
7. **Tam ly (Psychological)**: Lo au, tram cam, mat ngu — radio buttons
8. **Nguy co te nga**: Link den Morse Fall Scale (S14-14) — hien thi diem hien tai
9. **Dau**: Link den Pain Assessment (S14-15) — hien thi diem hien tai

- Moi section co nut "Sao chep tu lan truoc" de so sanh va chi sua doi thay
- Progress indicator o tren: "Hoan thanh 6/9 section"
- Nut "Luu nhap" de ghi tam khi chua xong
- Nut "Hoan thanh va ky" khi da dien du — yeu cau chu ky so

### 5.12 S14-16: Wound Care Documentation (Ghi nhan cham soc vet thuong)

**Layout (Tablet):**

```
+------------------------------------------------------------------+
| CHAM SOC VET THUONG                                         [X]  |
| Nguyen Van A | BN-001234 | P301-B02                             |
+------------------------------------------------------------------+
|                                                                    |
| VET THUONG #1: Vet mo bung phai         Lan cham soc thu: 4     |
|                                                                    |
| VI TRI (body map):          HINH ANH:                             |
| +------------------+        +------------------+                  |
| | [Body map]       |        | [Camera icon]    |                  |
| | Diem danh dau    |        | Chup anh moi     |                  |
| | bung phai        |        |                  |                  |
| +------------------+        | [Anh lan truoc]  |                  |
|                              | 16/03  17/03     |                  |
|                              +------------------+                  |
|                                                                    |
| KICH THUOC:                                                       |
| Dai: [5.0] cm  x  Rong: [2.0] cm  x  Sau: [0.5] cm             |
| (Lan truoc: 5.5 x 2.5 x 0.8 — GIAM [V])                        |
|                                                                    |
| MO TRAI GIUONG: [Do (mo hat) ▼]                                  |
| DICH TIET: Loai [Thanh dich ▼]  Luong [It ▼]                    |
| MUI: ( ) Khong  (*) Co — [Mo ta: _______________]               |
|                                                                    |
| PHUONG PHAP CHAM SOC:                                            |
| [V] Rua bang NaCl 0.9%                                           |
| [V] Sat trung Betadine                                           |
| [V] Dap bang vo trung                                            |
| [ ] VAC therapy                                                   |
|                                                                    |
| VAT TU SU DUNG: (tu dong tru kho Module 8)                       |
| - Gac vo trung 10x10: [2] goi                                   |
| - Betadine 10%: [10] ml                                          |
| - Bang dinh y te: [1] cuon                                       |
|                                                                    |
| Ghi chu: [Vet mo tien trien tot, giam kich thuoc, mo hat do tot] |
|                                                                    |
| LAN CHAM SOC TIEP THEO: [19/03/2026]                             |
|                                                                    |
| +----------------------------+ +-------------------------------+  |
| | [Huy bo]                   | | [LUU VA KY]                  |  |
| +----------------------------+ +-------------------------------+  |
+------------------------------------------------------------------+
```

### 5.13 S14-24: Discharge Planning (Ke hoach xuat vien)

**Layout (Desktop + Tablet):**

```
+------------------------------------------------------------------+
| KE HOACH XUAT VIEN                                               |
| Nguyen Van A | BN-001234 | P301-B02                             |
| Ngay nhap vien: 15/03/2026 | Ngay du kien xuat: 20/03/2026     |
+------------------------------------------------------------------+
|                                                                    |
| CHECKLIST XUAT VIEN                              Tien do: 4/8    |
|                                                                    |
| [V] 1. Bac si ky ghi xuat vien        — BS Minh, 18/03 09:00   |
| [V] 2. Don thuoc xuat vien da ke       — Module 4 lien thong    |
| [!] 3. Don thuoc da cap phat           — CHUA (dang cho duoc)   |
| [V] 4. Giao duc benh nhan hoan thanh   — DD Lan, 18/03 10:00   |
| [ ] 5. Hen tai kham da dat             — CHUA                    |
| [V] 6. Thanh toan vien phi hoan tat    — Module 7 lien thong    |
| [ ] 7. Tom tat xuat vien hoan thanh    — CHUA                    |
| [ ] 8. Thiet bi y te da thu hoi        — CHUA                    |
|                                                                    |
| [!] Canh bao: 4 hang muc chua hoan thanh. Chua the xuat vien.  |
|                                                                    |
| LOAI XUAT: ( ) Xuat vien thuong  ( ) Chuyen vien                |
|            ( ) Tron vien          ( ) Tu vong                     |
|                                                                    |
| +--------------------------------------------------------------+ |
| | [XAC NHAN XUAT VIEN]  — chi enable khi 8/8 hoan thanh       | |
| |                         (tru truong hop tron vien / tu vong)  | |
| +--------------------------------------------------------------+ |
+------------------------------------------------------------------+
```

### 5.14 S14-04: Bed Management — Phan giuong Dialog

**Layout (Tablet + Desktop):**

```
+------------------------------------------------------------------+
| PHAN GIUONG CHO BENH NHAN                                  [X]  |
+------------------------------------------------------------------+
| BENH NHAN: Nguyen Van A | BN-001234 | Nam, 65T                  |
| Chan doan: Viem phoi (J18.9) | Khoa chi dinh: Noi tong hop      |
| Di ung: Penicillin | Yeu cau dac biet: Khong                    |
+------------------------------------------------------------------+
|                                                                    |
| GIUONG TRONG PHU HOP (tu dong loc):                              |
| Khoa: Noi tong hop | Gioi tinh phong: Nam | Loai: Tat ca        |
|                                                                    |
| +--------------------------------------------------------------+ |
| | (*) P301-B01 | Phong 301 (Nam) | Giuong thuong | Co oxy      | |
| |     Con 1 giuong trong trong phong | De xuat [V]             | |
| +--------------------------------------------------------------+ |
| | ( ) P301-B04 | Phong 301 (Nam) | Giuong thuong | Khong oxy   | |
| |     Con 1 giuong trong trong phong                            | |
| +--------------------------------------------------------------+ |
| | ( ) P305-B02 | Phong 305 (Nam) | Giuong uu tien | Co monitor | |
| |     Phong trong (chua co benh nhan)                           | |
| +--------------------------------------------------------------+ |
|                                                                    |
| [V] In vong tay ngay sau khi phan giuong                        |
| [V] Tao encounter noi tru tu dong                                |
|                                                                    |
| +----------------------------+ +-------------------------------+  |
| | [Huy bo]                   | | [XAC NHAN PHAN GIUONG]       |  |
| +----------------------------+ +-------------------------------+  |
+------------------------------------------------------------------+
```

**Logic goi y giuong:**
- Loc theo khoa chi dinh
- Loc theo gioi tinh phong (nam chi xep phong nam, tru ICU/ER/Nhi < 12)
- Sap xep: de xuat giuong cung phong co benh nhan (giam co don), uu tien giuong co thiet bi phu hop
- Canh bao: neu chon phong cach ly cho BN khong can cach ly, hoac nguoc lai
- Canh bao xung dot: giuong da duoc DD khac chon trong khi dang thao tac (optimistic locking)

---

## 6. Component Specifications

### 6.1 Bed Card Component

```
Component: BedCard
Framework: antd Card + custom styling
Props:
  - bed: Bed (data object)
  - patient?: Patient (neu co benh nhan)
  - alerts: Alert[] (di ung, te nga, cach ly, NEWS)
  - onClick: () => void
  - size: 'compact' | 'normal' | 'large'

States:
  - Available: border-left xanh la, background xanh nhat, chi hien ma giuong + loai + [Phan giuong]
  - Occupied: border-left do, background trang, hien day du thong tin BN
  - Reserved: border-left vang, background vang nhat, hien ten BN dat truoc + thoi gian
  - Cleaning: border-left xanh duong, background xanh nhat, hien "Dang ve sinh" + timer dem nguoc
  - Maintenance: border-left xam, background xam nhat, hien ly do + du kien
  - Isolation: border-left tim, background tim nhat, hien loai cach ly + thong tin BN

Responsive:
  - Desktop: 200px width, grid 4-5 columns
  - Tablet: 48% width, grid 2 columns
  - Mobile: 100% width, list view

Accessibility:
  - role="button"
  - aria-label dong: "[Trang thai] — Giuong [Ma] — [Ten BN hoac Trong] — [Canh bao]"
  - tabIndex={0}, onKeyDown Enter/Space = onClick
  - Focus ring: 2px solid --color-primary-500, offset 2px
```

### 6.2 MAR Cell Component

```
Component: MARCell
Framework: antd custom + Tailwind
Props:
  - medication: MedicationAdministration
  - onAdminister: () => void
  - onHold: (reason: string) => void
  - onRefuse: (reason: string) => void

States:
  - Scheduled: bg xam nhat, icon cham rong, tap de mo Admin Dialog
  - Given: bg xanh nhat, icon check xanh, hien gio thuc te
  - Held: bg vang nhat, icon pause vang, tooltip ly do
  - Refused: bg cam nhat, icon X cam, tooltip ly do
  - Omitted: bg xam, icon minus xam, tooltip ly do
  - Late: bg do nhat, icon canh bao do, pulse border animation

Touch target: 48x48px minimum (tablet)
Long press (500ms): hien context menu (Held, Refused, Omitted)
```

### 6.3 Vital Signs Display Component

```
Component: VitalSignsDisplay
Framework: antd Statistic + custom
Props:
  - vitalSigns: VitalSign
  - showTrend: boolean
  - showNEWS: boolean
  - compact: boolean

Layout:
  - 2x3 grid cac chi so
  - Moi chi so: label (12px, xam) + gia tri (20px, bold) + don vi (12px, xam)
  - Mau gia tri: binh thuong (den), bat thuong (cam), nguy hiem (do bold)
  - Trend arrow: ↑ (tang), ↓ (giam), → (on dinh) so voi lan do truoc
  - NEWS badge: goc phai tren, background theo muc

Responsive:
  - Desktop/Tablet: 2x3 grid
  - Mobile: 3x2 grid (nho hon)
```

### 6.4 SBAR Card Component

```
Component: SBARCard
Framework: antd Card + Collapse
Props:
  - patient: Patient
  - handoff: PatientHandoff
  - isReviewed: boolean
  - onReview: () => void
  - onEditNote: (section: 'A' | 'R', note: string) => void

Layout:
  - Header: Ten BN, giuong, badge "Da review" (neu co)
  - 4 section S-B-A-R, moi section co:
    - Label bold (S, B, A, R) voi mau rieng (S: xanh, B: xam, A: cam, R: tim)
    - Noi dung tu dong dien (khong sua duoc — hien thi nhu readonly)
    - O "DD bo sung" (editable textarea) cho phan A va R
  - Footer: Highlight items (thuoc tre, task chua lam, XN bat thuong)
```

### 6.5 NEWS Score Badge Component

```
Component: NEWSBadge
Props:
  - score: number
  - size: 'sm' | 'md' | 'lg'

Logic:
  - 0-4: bg xanh la, text "NEWS: {score}", label "Nguy co thap"
  - 5-6: bg vang, text "NEWS: {score}", label "Trung binh"
  - 5-6 (single param 3): bg cam, text "NEWS: {score}", label "Trung binh-cao"
  - >=7: bg do, text "NEWS: {score}", label "CAO", pulse animation

Accessibility:
  - aria-label: "Diem canh bao som NEWS: {score}, muc nguy co: {level}"
```

### 6.6 Task Card Component

```
Component: NursingTaskCard
Props:
  - task: NursingTask
  - onStart: () => void
  - onComplete: (result: string) => void
  - onViewDetail: () => void
  - draggable: boolean (chi Head Nurse)

States:
  - Pending: border-left theo priority, bg trang, nut [Bat dau]
  - In Progress: border-left xanh, bg xanh nhat, spinner, nut [Hoan thanh]
  - Completed: border-left xanh dam, bg xam nhat, text strikethrough
  - Overdue: border-left do, bg do nhat, pulse animation, icon canh bao
  - Cancelled: border-left xam, bg xam nhat, text gach ngang + "Da huy"

Touch target: toan card co the tap (48px min height)
Swipe right (tablet): quick complete
Swipe left (tablet): quick hold/skip (voi ly do)
```

### 6.7 Fluid Balance Chart Component

```
Component: FluidBalanceChart
Framework: antd + echarts/recharts
Props:
  - intakeData: IntakeOutput[]
  - outputData: IntakeOutput[]
  - timeRange: '8h' | '12h' | '24h'
  - patientWeight: number (de tinh ml/kg/h)

Layout:
  - Stacked bar chart: Intake (xanh duong) va Output (cam) theo gio
  - Line overlay: Cumulative balance
  - Reference lines: +1000ml (canh bao), -500ml (canh bao)
  - Summary cards phia tren: Total Intake, Total Output, Balance

Accessibility:
  - aria-label tren chart: "Bieu do can bang dich 24 gio, tong vao {x}ml, tong ra {y}ml, can bang {z}ml"
  - Data table alternative cho screen reader
```

---

## 7. Interaction Patterns

### 7.1 Barcode Scanning Flow

Su dung trong: MAR (5 Rights), Vital Signs entry, bat ky can thiep nao tai giuong.

```
1. DD tap nut [Scan] hoac icon camera/barcode
2. Camera tablet kich hoat (overlay viewfinder)
3. DD dua camera den vong tay BN hoac barcode thuoc
4. He thong doc ma:
   - Thanh cong: hien ten BN / ten thuoc + check xanh + sound "beep"
   - That bai: hien "Khong doc duoc, thu lai" + sound loi
   - Sai BN/thuoc: hien CANH BAO DO "Khong khop! [Chi tiet]"
5. Tu dong dien thong tin va chuyen sang buoc tiep theo
```

**Fallback**: Neu khong quet duoc (vong tay hu, barcode mo), cho phep nhap thu cong ma BN / ma thuoc + bat buoc ghi ly do khong quet duoc. Ghi vao audit log.

### 7.2 Quick-Tap Pattern (Vital Signs, Assessment)

Thay vi nhap so bang ban phim, su dung grid cac gia tri thuong gap:

```
1. DD nhin grid 2x4 cac gia tri (VD: nhiet do 36.0 — 39.5)
2. Tap 1 lan vao gia tri gan dung nhat
3. Gia tri tu dong dien vao o input
4. Neu can chinh xac: tap vao o input, ban phim so hien len, nhap gia tri
5. Tu dong chuyen focus sang chi so tiep theo
```

**Ly do**: Giam thoi gian nhap lieu tu 3-5 giay (go phim) xuong 1 giay (tap). Voi 6 chi so sinh hieu, tiet kiem 12-24 giay/lan do. Voi 6-8 benh nhan x 3-4 lan do/ca = tiet kiem 4-13 phut/ca.

### 7.3 Shift-Aware Navigation

```
1. Khi DD dang nhap he thong, he thong tu dong xac dinh ca truc hien tai
2. Header luon hien thi: Ca [Sang/Chieu/Dem] + Gio bat dau/ket thuc
3. Danh sach BN, task list, MAR tu dong loc theo ca truc hien tai
4. 30 phut truoc het ca: notification nhac ban giao
5. Khi DD nhan ca dang nhap: he thong tu dong hien thi man hinh Ban giao
6. Sau ban giao: task list tu dong chuyen sang DD nhan ca
```

### 7.4 Context Preservation Pattern

```
1. DD dang nhap sinh hieu cho BN A
2. Chuong goi tu BN B -> DD phai chuyen sang BN B
3. He thong tu dong luu nhap (auto-save draft) du lieu BN A
4. DD chuyen sang BN B, xu ly xong
5. DD quay lai BN A: du lieu da nhap truoc do van con (draft)
6. DD tiep tuc nhap va luu
```

- Auto-save moi 10 giay khi dang nhap lieu
- Draft luu tren client (localStorage + sync server)
- Badge "Co du lieu chua luu" tren tab/card BN

### 7.5 Alert Hierarchy & Behavior

| Muc | Trigger | Hien thi | Dismiss | Escalation |
|-----|---------|----------|---------|------------|
| **Critical** | SpO2<90%, HA<80/50, Di ung thuoc | Full-screen modal do, am thanh canh bao | Bat buoc acknowledge + ghi nhan hanh dong | Tu dong thong bao BS + DD truong |
| **Urgent** | NEWS>=7, Thuoc tre >60p, Te nga xay ra | Banner do sticky top, am thanh | Bat buoc acknowledge | Tu dong thong bao DD truong |
| **Warning** | NEWS 5-6, Thuoc tre >30p, I/O bat thuong | Banner vang, khong am thanh | Tap de dismiss, ghi nhan | Sau 30p khong xu ly -> escalate |
| **Info** | Task moi, Nhac do sinh hieu, Gio cho thuoc | Toast notification 10s, hoac badge | Tu dong an sau 10s | Khong |

**Alert Fatigue Prevention:**
- Chi interrupt (full-screen/sound) cho muc Critical
- Urgent: banner sticky nhung khong block thao tac
- Warning va Info: khong block, khong sound
- Aggregate alerts: neu 3+ warning cung loai -> nhom thanh 1 notification voi badge so luong
- DD co the tat sound cho Warning/Info (khong cho tat Critical)

---

## 8. Patient Safety UI Patterns

### 8.1 Patient Identification (IPSG.1)

Moi man hinh thao tac lam sang tren benh nhan PHAI co:

1. **Patient Banner sticky o top**: Ten, ma BN, tuoi, gioi, giuong — luon hien thi
2. **Quet vong tay truoc moi can thiep**: MAR, sinh hieu, cham soc vet thuong, lay mau
3. **Photo ID** (neu co): anh benh nhan tren Patient Banner de DD doi chieu bang mat

### 8.2 Allergy Display (Luon hien thi)

- Patient Banner: Badge do "Di ung: [ten thuoc/chat]" — luon hien thi, khong an duoc
- MAR: Dong thuoc co di ung highlight do toan dong
- Bed Card: Icon di ung (tam giac do) tren card giuong
- Khi cho thuoc: tu dong kiem tra di ung truoc khi enable nut "Xac nhan"

### 8.3 Fall Risk Visual Indicators

| Vi tri | MFS Thap (0-24) | MFS Trung binh (25-50) | MFS Cao (>=51) |
|--------|----------------|----------------------|----------------|
| Bed Board card | Khong icon | Badge vang "Te nga: TB" | Badge do "Te nga: CAO" + pulse |
| Patient Banner | Khong | Tag vang | Tag do |
| Vong tay | Trang | Vang | Vang (giong TB nhung co them bien phap) |
| Cua phong | Khong | Nhan vang | Nhan do |
| Task list | Khong | Khong | Task di buong tang tan suat |

### 8.4 Isolation Visual Indicators

- Bed Card: Background tim nhat, icon `ShieldAlert`, loai cach ly text
- Patient Banner: Badge tim "Cach ly: [loai]"
- Phong: Toan bo phong highlight tim tren Bed Board
- Truoc khi vao phong: Popup PPE checklist bat buoc (ghi nhan hoan thanh truoc khi cho phep thao tac tren BN)

### 8.5 Medication Safety (5 Rights)

- Khong cho phep bypass buoc scan vong tay va scan thuoc (hard-stop)
- Thuoc high-alert (VD: insulin, heparin, morphine): yeu cau nguoi chung kien (witness) ky xac nhan
- Thuoc co di ung: STOP toan bo quy trinh, khong cho phep override
- Thuoc tre: highlight do tren MAR, notification push, escalate sau 60 phut

---

## 9. Tablet-First Design Guidelines

### 9.1 Touch Target Standards

| Thanh phan | Kich thuoc toi thieu | Ly do |
|------------|---------------------|-------|
| Button chinh (CTA) | 48x48px | WCAG 2.2 + gang tay y te |
| Radio/Checkbox | 44x44px | De tap chinh xac |
| MAR cell | 48x48px | Tap nhanh khi cho thuoc |
| Quick-tap grid cell | 56x48px | Tap 1 tay khi cam tablet |
| List item / Task card | 100% width x 56px min | De tap khi di chuyen |
| Close button (X) | 44x44px | Goc tren phai |
| Tab bar item | 48x48px | Bottom tab bar |

### 9.2 One-Handed Operation

- Bottom tab bar cho navigation chinh (thay vi sidebar tren tablet)
- Cac nut hanh dong chinh dat o nua duoi man hinh (thumb zone)
- Swipe gestures:
  - Swipe right tren task card: quick complete
  - Swipe left tren task card: hold/skip
  - Swipe down tu top: refresh data
  - Pull from right edge: mo Quick View panel

### 9.3 Offline Capability (Future)

- Cache danh sach BN va thuoc tren tablet
- Cho phep ghi sinh hieu, MAR offline — sync khi co mang
- Visual indicator "Offline" o header khi mat ket noi
- Queue thao tac va sync khi online

---

## 10. Responsive & Accessibility

### 10.1 Responsive Design Matrix

| Component | Desktop (>=1440) | Laptop (1024-1439) | Tablet (768-1023) | Mobile (<768) |
|-----------|-------------------|--------------------|--------------------|----------------|
| Bed Board | Grid 4-5 col, sidebar + main | Grid 3-4 col, sidebar collapsible | Grid 2 col, accordion rooms | List view, 1 col |
| MAR | Full timeline grid | Full grid, scroll horizontal | Grid voi horizontal scroll | List view theo thuoc |
| Vital Signs | 2x3 grid + chart ben canh | 2x3 grid + chart phia duoi | 2x3 grid + chart phia duoi | 3x2 grid, chart full width |
| Task List | 2 columns (BN list + task detail) | 1 column voi slide-in detail | 1 column + swipe actions | 1 column, essential only |
| Shift Handover | Full SBAR expanded | SBAR expanded | SBAR accordion | SBAR accordion |
| Care Plan | 2 columns (list + detail) | 1 column | 1 column | Read-only summary |
| KPI Dashboard | 4 KPI cards/row + charts | 3 cards/row + charts | 2 cards/row + charts | 1 card/row, charts full |

### 10.2 WCAG AA Compliance Checklist

| Tieu chi | Yeu cau | Ap dung Module 14 |
|----------|---------|-------------------|
| 1.1.1 Text alternatives | Alt text cho moi hinh anh | Body map, wound photos, chart co aria-label |
| 1.3.1 Info & relationships | Semantic HTML | Table cho MAR grid, heading hierarchy, landmark roles |
| 1.4.1 Use of color | Khong chi dung mau | Bed status: mau + text label + icon. Alert: mau + icon + text |
| 1.4.3 Contrast | 4.5:1 text, 3:1 UI | Kiem tra tat ca bed status colors, alert colors, MAR cells |
| 1.4.4 Resize text | 200% zoom | Layout khong bi vo khi zoom 200% |
| 2.1.1 Keyboard | Toan bo thao tac bang keyboard | Tab navigation qua bed cards, MAR cells, form fields |
| 2.4.3 Focus order | Logic | Tab order tu trai -> phai, tren -> duoi, theo flow lam sang |
| 2.4.7 Focus visible | Ring 2px | Focus ring ro rang tren tat ca interactive elements |
| 3.3.1 Error identification | Mo ta loi ro | "Sinh hieu nhiet do phai tu 30.0 den 45.0" thay vi "Gia tri khong hop le" |
| 3.3.3 Error suggestion | Goi y sua | "Nhiet do 42.5 la bat thuong. Ban co chac chan? [Co] [Sua lai]" |
| 4.1.2 Name, role, value | ARIA | aria-label cho bed cards, MAR cells, chart elements |

### 10.3 Screen Reader Considerations

- Bed Board: moi card doc duoi dang "Giuong [ma], [trang thai], benh nhan [ten], [tuoi], ngay nam thu [x], canh bao: [danh sach]"
- MAR: grid role voi column/row headers, moi cell doc "[ten thuoc], [gio], trang thai [trang thai]"
- Vital Signs: moi chi so doc "[ten]: [gia tri] [don vi], [binh thuong/bat thuong]"
- NEWS Score: "Diem canh bao som NEWS: [diem], muc nguy co: [muc]"
- Charts: cung cap data table alternative (an mac dinh, hien khi screen reader hoac nut "Xem dang bang")

### 10.4 Keyboard Shortcuts (Power Users — Desktop)

| Phim tat | Hanh dong | Man hinh |
|----------|----------|----------|
| `B` | Mo Bed Board | Global |
| `T` | Mo Task List | Global |
| `M` | Mo MAR | Khi da chon BN |
| `V` | Mo Vital Signs entry | Khi da chon BN |
| `H` | Mo Shift Handover | Global |
| `N` | Them ghi chu moi | Khi da chon BN |
| `Ctrl+S` | Luu form hien tai | Bat ky form nao |
| `Esc` | Dong dialog/panel | Bat ky dialog |
| `1-9` | Chon BN thu 1-9 trong danh sach | Task List, Handover |
| `?` | Hien thi huong dan phim tat | Global |

---

## 11. Vietnamese Localization (Ban dia hoa)

### 11.1 Thuat ngu y khoa Viet Nam

| Thuat ngu tieng Anh | Tieng Viet hien thi | Ghi chu |
|---------------------|---------------------|---------|
| Bed Board | Bang giuong benh | Tieu de man hinh |
| Vital Signs | Sinh hieu | Dung trong tieu de va label |
| MAR (Medication Administration Record) | Phieu theo doi thuoc | Khong dung viet tat MAR tren UI chinh |
| NEWS (National Early Warning Score) | Diem canh bao som | Giu "NEWS" trong ngoac vi bac si quen |
| Morse Fall Scale | Thang diem te nga Morse | Giu "Morse" vi la ten rieng |
| SBAR | SBAR (Tinh huong-Tien su-Nhan dinh-Khuyen nghi) | Giu viet tat SBAR, giai thich trong tooltip |
| Care Plan | Ke hoach cham soc | |
| Nursing Assessment | Danh gia dieu duong | |
| Shift Handover | Ban giao ca truc | |
| Discharge Planning | Ke hoach xuat vien | |
| Intake/Output | Vao/Ra (I/O) | Giu "I/O" trong ngoac |
| Pain Assessment | Danh gia dau | |
| Wound Care | Cham soc vet thuong | |
| Isolation | Cach ly | |
| Wristband | Vong tay (dinh danh) | |
| Task | Cong viec / Nhiem vu | "Task" co the dung xen ke |
| Rounding | Di buong | Thuat ngu dieu duong VN |
| Braden Scale | Thang diem Braden | Giu "Braden" vi la ten rieng |
| NANDA-I | NANDA-I | Giu nguyen vi la ten to chuc |
| NIC / NOC | NIC / NOC | Giu viet tat, giai thich khi hover |

### 11.2 Dinh dang du lieu Viet Nam

| Loai du lieu | Dinh dang | Vi du |
|--------------|-----------|-------|
| Ngay thang | DD/MM/YYYY | 18/03/2026 |
| Gio | HH:mm (24h) | 14:30 |
| Nhiet do | ##.# °C | 37.2 °C |
| Huyet ap | ###/## mmHg | 130/85 mmHg |
| Can nang | ##.# kg | 65.5 kg |
| The tich | #### ml | 1500 ml |
| Kich thuoc vet thuong | #.# cm | 5.0 x 2.0 x 0.5 cm |

### 11.3 Ngon ngu giao dien

- Mac dinh: Tieng Viet (vi-VN)
- Ho tro: Tieng Anh (en-US) — chuyen doi qua nut tren header
- i18n framework: `next-intl`
- File ngon ngu: `/messages/vi/nursing.json`, `/messages/en/nursing.json`
- Thuat ngu y khoa giu nguyen tieng Anh trong ngoac khi can thiet (VD: "Diem canh bao som (NEWS)")
- Label form: Tieng Viet chinh, tieng Anh phu ben duoi (optional, configurable)

---

## 12. Usability Testing Plan

### 12.1 Test Scenarios

| ID | Scenario | Persona | Thoi gian muc tieu | Metric |
|----|----------|---------|---------------------|--------|
| UT-01 | Nhap sinh hieu cho 1 BN (tablet) | DD lam sang | <= 20 giay | Task completion time |
| UT-02 | Cho thuoc qua MAR voi 5 Rights (tablet) | DD lam sang | <= 60 giay | Time + error rate |
| UT-03 | Tim giuong trong va phan giuong | DD tiep nhan | <= 45 giay | Time + click count |
| UT-04 | Hoan thanh ban giao ca (6 BN) | DD lam sang | <= 10 phut | Time + completeness |
| UT-05 | Danh gia te nga Morse | DD lam sang | <= 30 giay | Time + accuracy |
| UT-06 | Tim BN co NEWS cao tren Bed Board | DD truong | <= 5 giay | Time (5-second rule) |
| UT-07 | Phan cong lai task cho DD khac | DD truong | <= 15 giay | Time + click count |
| UT-08 | Ghi nhan I/O 1 lan | DD lam sang | <= 15 giay | Time |
| UT-09 | Xem KPI te nga khoa Noi | DD truong | <= 30 giay | Time + task success |
| UT-10 | Hoan thanh checklist xuat vien | DD lam sang | <= 3 phut | Completeness |

### 12.2 Success Metrics

| Metric | Muc tieu | Phuong phap do |
|--------|----------|----------------|
| SUS Score | >= 75 (above average) | SUS questionnaire sau moi session |
| Task Completion Rate | >= 95% | Quan sat truc tiep |
| Error Rate (MAR) | < 2% | So lan chon sai thuoc/BN / tong lan cho thuoc |
| Alert Override Rate | < 30% | Log he thong |
| Vital Signs Entry Time | <= 20s/BN | Timestamp log |
| MAR Administration Time | <= 60s/thuoc | Timestamp log |
| Shift Handover Time | <= 10 phut / 6 BN | Timestamp log |
| WCAG AA Compliance | 100% | Axe/Lighthouse audit |

---

## 13. Design Tokens Summary (Module 14 Specific)

```css
:root {
  /* === BED STATUS === */
  --bed-available: #16A34A;
  --bed-available-bg: #F0FDF4;
  --bed-occupied: #DC2626;
  --bed-occupied-bg: #FEF2F2;
  --bed-reserved: #CA8A04;
  --bed-reserved-bg: #FEFCE8;
  --bed-cleaning: #2563EB;
  --bed-cleaning-bg: #EFF6FF;
  --bed-maintenance: #6B7280;
  --bed-maintenance-bg: #F9FAFB;
  --bed-isolation: #7C3AED;
  --bed-isolation-bg: #F5F3FF;
  --bed-blocked: #1E293B;
  --bed-blocked-bg: #F1F5F9;

  /* === SHIFT === */
  --shift-morning: #F59E0B;
  --shift-afternoon: #3B82F6;
  --shift-night: #6366F1;

  /* === TASK PRIORITY === */
  --task-urgent: #DC2626;
  --task-high: #EA580C;
  --task-normal: #2563EB;
  --task-low: #6B7280;

  /* === FALL RISK === */
  --fall-low: #16A34A;
  --fall-moderate: #CA8A04;
  --fall-high: #DC2626;

  /* === ISOLATION TYPE === */
  --iso-contact: #EA580C;
  --iso-droplet: #2563EB;
  --iso-airborne: #DC2626;
  --iso-protective: #7C3AED;

  /* === NEWS SCORE === */
  --news-low: #16A34A;
  --news-low-medium: #CA8A04;
  --news-medium: #EA580C;
  --news-high: #DC2626;

  /* === MAR STATUS === */
  --mar-scheduled: #94A3B8;
  --mar-given: #16A34A;
  --mar-held: #CA8A04;
  --mar-refused: #EA580C;
  --mar-omitted: #6B7280;
  --mar-late: #DC2626;

  /* === WRISTBAND === */
  --wristband-normal: #E2E8F0;
  --wristband-allergy: #DC2626;
  --wristband-fall-risk: #CA8A04;
  --wristband-isolation: #7C3AED;
  --wristband-dnr: #EC4899;

  /* === MODULE 14 SPACING === */
  --bed-card-padding: 12px;
  --bed-card-gap: 8px;
  --vital-input-height: 48px;
  --mar-cell-min-width: 80px;
  --mar-cell-height: 48px;
  --task-item-min-height: 56px;
  --touch-target-min: 44px;
  --touch-target-preferred: 48px;
}
```

---

## 14. Handoff Notes cho Frontend Team

### 14.1 Tech Stack cu the

- **Framework**: Next.js 14 (App Router) + TypeScript strict
- **UI Library**: antd (Ant Design) — su dung cac component: Card, Table, Form, Modal, Drawer, Collapse, Badge, Tag, Tabs, Statistic, Timeline, Tooltip, notification, message
- **Styling**: Tailwind CSS — bo sung custom utility cho bed status, alert colors
- **State Management**: Zustand — store cho: bed board state, current shift, selected patient, task list
- **Data Fetching**: TanStack Query — polling 30s cho bed board, WebSocket cho real-time updates
- **Charts**: echarts (voi antd Charts wrapper) hoac Recharts — vital signs chart, I/O chart, KPI charts
- **Forms**: React Hook Form + Zod — validation cho vital signs, assessment forms, MAR
- **i18n**: next-intl — file `/messages/vi/nursing.json`
- **Real-time**: WebSocket (Socket.IO) — bed status, vital signs alerts, task updates
- **Barcode**: html5-qrcode hoac quagga2 — scan wristband va medication barcode

### 14.2 Route Structure (App Router)

```
/nursing/
  /bed-board          — S14-01, S14-02, S14-03
  /patients           — Danh sach BN noi tru
  /patients/[id]/
    /vitals           — S14-11, S14-12
    /mar              — S14-09, S14-10
    /assessment       — S14-07
    /care-plan        — S14-08
    /fall-risk        — S14-14
    /pain             — S14-15
    /wound            — S14-16
    /io               — S14-13
    /notes            — S14-27
    /discharge        — S14-24
    /education        — S14-25
  /tasks              — S14-19
  /handover           — S14-17, S14-18
  /rounding           — S14-20
  /workload           — S14-23
  /reports/
    /kpi              — S14-26
    /analytics        — S14-28
    /census           — S14-06
  /settings/
    /beds             — Cau hinh giuong/phong/khoa
    /wristband        — S14-22
```

### 14.3 Key Implementation Notes

1. **WebSocket channels**: Subscribe theo `ward:{wardId}` va `shift:{shiftId}` de nhan updates real-time
2. **Optimistic Locking cho Bed Assignment**: GUI phai gui `version` field khi phan giuong, xu ly 409 Conflict gracefully (hien thong bao "Giuong da duoc phan cho BN khac, vui long chon giuong khac")
3. **5 Rights MAR**: Khong render nut "Xac nhan cho thuoc" cho den khi tat ca 5 buoc PASS. Khong co workaround/bypass tren frontend.
4. **Auto-save Draft**: Su dung `localStorage` key `nursing_draft_{patientId}_{formType}` + debounce 10s sync len server
5. **Dark Mode**: Su dung `data-theme="dark"` attribute tren `<html>`, toggle qua Zustand store, persist preference
6. **Tablet Detection**: Su dung `navigator.maxTouchPoints > 0` va screen width 768-1023 de enable tablet-specific UI (bottom tab bar, larger touch targets, swipe gestures)

---

*Tai lieu nay duoc tao boi UX-EMR Agent ngay 18/03/2026. Moi thay doi can duoc review boi UX Lead va Clinical Stakeholder truoc khi chuyen sang Frontend implementation.*
