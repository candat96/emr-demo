# Module 08: Ton kho (Inventory Management) — UX Design Specification

## Lich su thay doi

| Phien ban | Ngay | Tac gia | Mo ta |
|-----------|------|---------|-------|
| 1.0 | 2026-03-17 | UX-EMR Agent | Tao tai lieu ban dau |

---

## 1. Design System — Inventory-Specific Tokens

Ke thua toan bo design system chung tu Module 01 (colors, typography, spacing, shadows, breakpoints, z-index, animations). Phan nay chi bo sung cac design tokens dac thu cho Module Ton kho.

### 1.1 Mau muc ton kho (Stock Level Colors)

Phan tang muc ton kho theo mau sac de thu kho va duoc si nhan biet nhanh trang thai ton kho trong 1-2 giay. Mau sac KHONG phai phuong tien duy nhat — luon kem theo text label va icon.

```css
/* Ton kho du — XANH LA: ton >= reorder point */
--stock-sufficient: #16A34A;
--stock-sufficient-bg: #F0FDF4;
--stock-sufficient-border: #BBF7D0;
--stock-sufficient-text: #166534;
--stock-sufficient-icon: CheckCircle;

/* Ton thap — CAM: ton < reorder point va > safety stock */
--stock-low: #EA580C;
--stock-low-bg: #FFF7ED;
--stock-low-border: #FED7AA;
--stock-low-text: #9A3412;
--stock-low-icon: AlertTriangle;

/* Ton rat thap — DO: ton <= safety stock va > 0 */
--stock-critical: #DC2626;
--stock-critical-bg: #FEF2F2;
--stock-critical-border: #FECACA;
--stock-critical-text: #991B1B;
--stock-critical-icon: AlertOctagon;

/* Het hang — DEN/XAM DAM: ton = 0 */
--stock-out: #1E293B;
--stock-out-bg: #F1F5F9;
--stock-out-border: #CBD5E1;
--stock-out-text: #1E293B;
--stock-out-icon: XCircle;

/* Ton vuot muc — TIM: ton > max stock */
--stock-over: #7C3AED;
--stock-over-bg: #F5F3FF;
--stock-over-border: #DDD6FE;
--stock-over-text: #5B21B6;
--stock-over-icon: ArrowUpCircle;
```

### 1.2 Mau han dung (Expiry Warning Colors)

Canh bao han dung phan cap theo do khan cap. Ap dung cho ca thuoc va vat tu y te.

```css
/* Da het han — DO DAM: expiry_date < today */
--expiry-expired: #DC2626;
--expiry-expired-bg: #FEF2F2;
--expiry-expired-border: #FECACA;
--expiry-expired-text: #991B1B;
--expiry-expired-icon: XOctagon;

/* Sap het han (< 30 ngay) — DO: critical warning */
--expiry-critical: #EF4444;
--expiry-critical-bg: #FEF2F2;
--expiry-critical-border: #FECACA;
--expiry-critical-text: #991B1B;
--expiry-critical-icon: AlertOctagon;

/* Gan het han (30-90 ngay) — CAM: urgent warning */
--expiry-warning: #EA580C;
--expiry-warning-bg: #FFF7ED;
--expiry-warning-border: #FED7AA;
--expiry-warning-text: #9A3412;
--expiry-warning-icon: AlertTriangle;

/* Canh bao som (90-180 ngay) — VANG: early warning */
--expiry-notice: #CA8A04;
--expiry-notice-bg: #FEFCE8;
--expiry-notice-border: #FEF08A;
--expiry-notice-text: #854D0E;
--expiry-notice-icon: Clock;

/* Con han lau (> 180 ngay) — XANH: binh thuong */
--expiry-ok: #16A34A;
--expiry-ok-bg: #F0FDF4;
--expiry-ok-border: #BBF7D0;
--expiry-ok-text: #166534;
--expiry-ok-icon: CheckCircle;
```

### 1.3 Mau loai phieu / loai giao dich (Movement Type Colors)

Phan biet truc quan cac loai giao dich kho bang mau sac va icon.

```css
/* Nhap kho — XANH DUONG: hang vao kho */
--movement-receipt: #2563EB;
--movement-receipt-bg: #EFF6FF;
--movement-receipt-border: #BFDBFE;
--movement-receipt-icon: ArrowDownToLine;  /* Lucide icon */

/* Xuat kho — CAM: hang ra khoi kho */
--movement-issue: #EA580C;
--movement-issue-bg: #FFF7ED;
--movement-issue-border: #FED7AA;
--movement-issue-icon: ArrowUpFromLine;

/* Chuyen kho — TIM: dieu chuyen giua cac kho */
--movement-transfer: #7C3AED;
--movement-transfer-bg: #F5F3FF;
--movement-transfer-border: #DDD6FE;
--movement-transfer-icon: ArrowLeftRight;

/* Dieu chinh tang — XANH LA: tang ton kho */
--movement-adjust-up: #16A34A;
--movement-adjust-up-bg: #F0FDF4;
--movement-adjust-up-border: #BBF7D0;
--movement-adjust-up-icon: PlusCircle;

/* Dieu chinh giam — DO: giam ton kho */
--movement-adjust-down: #DC2626;
--movement-adjust-down-bg: #FEF2F2;
--movement-adjust-down-border: #FECACA;
--movement-adjust-down-icon: MinusCircle;

/* Huy — XAM DAM: thuoc/vat tu bi huy */
--movement-disposal: #6B7280;
--movement-disposal-bg: #F9FAFB;
--movement-disposal-border: #D1D5DB;
--movement-disposal-icon: Trash2;
```

### 1.4 Mau trang thai phieu (Document Status Colors)

Dung chung cho tat ca loai phieu: nhap kho, xuat kho, chuyen kho, PO, dieu chinh, kiem ke.

```css
/* Draft — XAM: phieu nhap */
--doc-draft: #6B7280;
--doc-draft-bg: #F9FAFB;

/* Pending / Cho duyet — VANG: dang cho phe duyet */
--doc-pending: #CA8A04;
--doc-pending-bg: #FEFCE8;

/* Approved / Da duyet — XANH LA: da phe duyet */
--doc-approved: #16A34A;
--doc-approved-bg: #F0FDF4;

/* Rejected / Tu choi — DO: bi tu choi */
--doc-rejected: #DC2626;
--doc-rejected-bg: #FEF2F2;

/* In Transit / Dang van chuyen — XANH DUONG: dang di chuyen */
--doc-in-transit: #2563EB;
--doc-in-transit-bg: #EFF6FF;

/* Completed / Hoan thanh — XANH DAM: da xong */
--doc-completed: #059669;
--doc-completed-bg: #ECFDF5;

/* Cancelled / Da huy — XAM NHAT: da huy */
--doc-cancelled: #94A3B8;
--doc-cancelled-bg: #F8FAFC;
```

### 1.5 Mau loai kho (Warehouse Type Colors)

```css
/* Kho chinh — XANH DUONG DAM */
--wh-main: #1D4ED8;
--wh-main-bg: #EFF6FF;

/* Kho nha thuoc — XANH LA */
--wh-pharmacy: #16A34A;
--wh-pharmacy-bg: #F0FDF4;

/* Kho khoa — TIM */
--wh-department: #7C3AED;
--wh-department-bg: #F5F3FF;

/* Kho cap cuu — DO */
--wh-emergency: #DC2626;
--wh-emergency-bg: #FEF2F2;
```

### 1.6 Inventory-Specific Typography

| Muc dich | Size | Weight | Font | Ghi chu |
|----------|------|--------|------|---------|
| So luong ton kho (lon) | text-2xl (24px) | bold (700) | Inter | Dashboard KPI cards |
| So luong ton kho (table) | text-sm (14px) | semibold (600) | JetBrains Mono | Do chinh xac so lieu |
| Don gia / Thanh tien | text-sm (14px) | medium (500) | JetBrains Mono | Dinh dang tien VND |
| Ma phieu (PN-2603001) | text-sm (14px) | medium (500) | JetBrains Mono | Ma tu dong sinh |
| Lot number | text-xs (12px) | medium (500) | JetBrains Mono | Ma lo san xuat |
| Han dung | text-sm (14px) | medium (500) | Inter | Format: dd/MM/yyyy |
| Barcode text | text-xs (12px) | normal (400) | JetBrains Mono | Hien thi duoi barcode |

### 1.7 Dinh dang so lieu dac thu

| Loai du lieu | Format | Vi du |
|--------------|--------|-------|
| So luong ton | #,##0 + don vi | 1.250 vien, 85 hop |
| Don gia nhap | #,##0 d | 12.500 d |
| Thanh tien | #,##0 d | 15.625.000 d |
| Ty le chenh lech | #0.00% | -2.35% |
| Ma phieu nhap | PN-YYMM-XXXX | PN-2603-0001 |
| Ma phieu xuat | PX-YYMM-XXXX | PX-2603-0015 |
| Ma phieu chuyen | CK-YYMM-XXXX | CK-2603-0003 |
| Ma don dat hang | PO-YYMM-XXXX | PO-2603-0002 |
| Han dung | dd/MM/yyyy | 15/09/2027 |
| Ngay con lai | "Con X ngay" | Con 45 ngay |

---

## 2. User Personas

### 2.1 Persona: Thu kho (StoreKeeper)

**Demographics**
- Tuoi: 25-40
- Hoc van: Trung cap / Cao dang Duoc
- Kinh nghiem CNTT: Trung binh-thap
- Thiet bi: Desktop workstation (chinh), may scan barcode cam tay

**Context su dung**
- Lam viec tai kho chinh hoac kho le
- Nhan hang tu nha cung cap 2-5 lan/tuan
- Xuat hang cho cac khoa 10-30 phieu/ngay
- Kiem ke dinh ky hang thang
- Thuong xuyen di chuyen giua kho va noi nhan hang

**Pain Points**
- Nhap lieu nhieu: ten thuoc, lo, han dung, so luong cho moi dong nhap kho
- Sai sot khi nhap bang tay (sai lot number, sai so luong, sai han dung)
- Cham tre khi cho duyet phieu nhap/xuat
- Kho tim kiem nhanh thuoc/vat tu khi co nhieu danh muc

**Needs**
- Scan barcode de tu dong dien thong tin thuoc, lo, han dung
- Form nhap lieu don gian, toi thieu truong bat buoc
- Trang thai phieu ro rang de biet phieu nao dang cho duyet
- Tim kiem nhanh bang barcode hoac ten thuoc (< 3 giay)
- In phieu nhap/xuat nhanh (1 click)

**Keyboard Shortcuts mong muon**
- `Ctrl+N`: Tao phieu moi
- `F2`: Focus vao o scan barcode
- `Ctrl+P`: In phieu hien tai
- `Enter`: Them dong moi sau khi nhap xong 1 dong

---

### 2.2 Persona: Duoc si (Pharmacist)

**Demographics**
- Tuoi: 28-45
- Hoc van: Dai hoc Duoc tro len
- Kinh nghiem CNTT: Trung binh
- Thiet bi: Desktop (chinh), tablet (kiem kho)

**Context su dung**
- Kiem tra ton kho truoc khi cap phat thuoc cho benh nhan
- Cap phat thuoc theo don tu bac si (Module 4 lien ket)
- Theo doi thuoc sap het han de xu ly kip thoi
- Xuat/nhap kho nha thuoc
- Tham gia kiem ke

**Pain Points**
- Khong biet thuoc het hay con khi benh nhan doi cho o nha thuoc
- Thuoc sap het han nhung khong duoc canh bao som
- Phai chuyen nhieu man hinh de xem ton kho khac kho
- Don thuoc bac si ke nhung nha thuoc het thuoc — gay phien ha benh nhan

**Needs**
- Xem ton kho realtime tai nha thuoc trong 1 cai nhin
- Canh bao het han hien thi ngay tren danh sach thuoc
- Nut "Yeu cau cap phat tu kho chinh" nhanh khi thuoc sap het
- Lien ket tot voi Module 4 (Prescription) — khi cap phat thuoc, tu dong giam ton
- Dashboard don gian voi top thuoc sap het han va thuoc duoi muc toi thieu

**Keyboard Shortcuts mong muon**
- `F2`: Scan barcode de cap phat
- `Ctrl+K`: Tim nhanh thuoc
- `Ctrl+Shift+T`: Xem ton kho theo kho

---

### 2.3 Persona: Truong khoa Duoc / Quan ly mua sam (Department Head / Procurement Manager)

**Demographics**
- Tuoi: 40-55
- Hoc van: Dai hoc Duoc / Sau dai hoc
- Kinh nghiem CNTT: Trung binh
- Thiet bi: Desktop (chinh), laptop (hop)

**Context su dung**
- Phe duyet phieu nhap/xuat/chuyen/dieu chinh kho
- Quan ly nha cung cap, hop dong, bang gia
- Dat hang bo sung khi ton kho thap
- Xem bao cao nhap xuat ton, phan tich ABC-VEN
- Bao cao len ban giam doc ve tinh hinh ton kho

**Pain Points**
- Qua nhieu phieu can duyet — de bi ton dong
- Khong nam duoc tong quan ton kho khi co nhieu kho
- Kho phan tich thuoc nao ton dong, thuoc nao can mua them
- Bao cao mat thoi gian tong hop thu cong
- Hop dong NCC het han ma khong biet

**Needs**
- Dashboard tong quan voi cac KPI: gia tri ton, thuoc duoi muc, thuoc het han, PO dang cho
- Danh sach phieu cho duyet noi bat, co the duyet nhanh (bulk approve)
- Bao cao tu dong, xuat Excel/PDF
- Goi y dat hang tu dong dua tren muc ton va tieu thu
- Canh bao hop dong NCC sap het han

**Keyboard Shortcuts mong muon**
- `Ctrl+D`: Mo dashboard
- `Ctrl+A`: Duyet phieu dang chon (confirm dialog)

---

## 3. Layout Architecture

### 3.1 Inventory Module Shell

Module Ton kho su dung App Shell chung (Top Bar + Sidebar). Trong sidebar, muc "Kho" (Package icon) khi click se mo ra sub-navigation:

```
+--------+------------------------------------------------------+
| Side   | Inventory Sub-Navigation (Tab bar phia tren)         |
| Nav    |                                                      |
| (chung)|  [Dashboard] [Ton kho] [Nhap kho] [Xuat kho]       |
|        |  [Chuyen kho] [Kiem ke] [Dat hang] [NCC] [Bao cao]  |
| ...    |                                                      |
| [Kho]  |  +------------------------------------------------+ |
| (actv) |  | Page Content                                    | |
|        |  |                                                  | |
|        |  |                                                  | |
|        |  |                                                  | |
|        |  +------------------------------------------------+ |
+--------+------------------------------------------------------+
```

### 3.2 Sub-Navigation Tabs

Vi module Ton kho co nhieu man hinh con, su dung horizontal tab bar ngay duoi breadcrumb de chuyen doi nhanh giua cac phan.

| Tab | Route | Icon | Permission |
|-----|-------|------|------------|
| Dashboard | `/inventory` | LayoutDashboard | inventory:read |
| Ton kho | `/inventory/stock` | Package | inventory:read |
| Nhap kho | `/inventory/receipts` | ArrowDownToLine | inventory:receipt:read |
| Xuat kho | `/inventory/issues` | ArrowUpFromLine | inventory:issue:read |
| Chuyen kho | `/inventory/transfers` | ArrowLeftRight | inventory:transfer:read |
| Kiem ke | `/inventory/stocktakes` | ClipboardCheck | inventory:stocktake:read |
| Dat hang | `/inventory/purchase-orders` | ShoppingCart | inventory:po:read |
| NCC | `/inventory/suppliers` | Building2 | inventory:supplier:read |
| Bao cao | `/inventory/reports` | BarChart3 | inventory:report:read |

**Tab bar behavior:**
- Horizontal scroll khi khong du khong gian (mobile/tablet)
- Active tab: border-bottom 2px primary-500, font-weight semibold
- Badge tren tab "Nhap kho" va "Dat hang" hien thi so phieu cho duyet
- Tab "Dashboard" la tab mac dinh khi vao module

### 3.3 Inventory Dashboard Layout

Dashboard la man hinh chinh khi vao module Ton kho. Thiet ke theo dang grid cards.

```
+------------------------------------------------------------------+
| Breadcrumb: Trang chu > Kho                                      |
+------------------------------------------------------------------+
| [Dashboard] [Ton kho] [Nhap kho] [Xuat kho] ...                 |
+------------------------------------------------------------------+
| Page Header: Dashboard Ton kho          [Kho: ___v] [Ky: ___v]  |
+------------------------------------------------------------------+
|                                                                   |
| +------------+ +------------+ +------------+ +------------+      |
| | Tong gia   | | Thuoc duoi | | Thuoc sap  | | PO dang    |      |
| | tri ton    | | muc toi    | | het han    | | cho nhan   |      |
| | 2.5 ty VND | | thieu: 23  | | (<90d): 45 | | 5 don      |      |
| +------------+ +------------+ +------------+ +------------+      |
|                                                                   |
| +------------------------------+ +-----------------------------+ |
| | Bieu do nhap-xuat-ton        | | Top 10 tieu thu             | |
| | (Line chart, 12 thang)       | | (Horizontal bar chart)      | |
| |                               | |                             | |
| |                               | |                             | |
| +------------------------------+ +-----------------------------+ |
|                                                                   |
| +------------------------------+ +-----------------------------+ |
| | Thuoc sap het han            | | Thuoc duoi muc toi thieu    | |
| | (Table: ten, lo, han dung,   | | (Table: ten, ton hien tai,  | |
| |  so luong, kho)              | |  reorder point, % con lai)  | |
| |                               | |                             | |
| +------------------------------+ +-----------------------------+ |
|                                                                   |
| +--------------------------------------------------------------+ |
| | Giao dich gan day                                            | |
| | (Table: thoi gian, loai, ma phieu, thuoc, so luong, kho,    | |
| |  nguoi thuc hien)                                            | |
| +--------------------------------------------------------------+ |
+------------------------------------------------------------------+
```

### 3.4 Stock Management Workspace Layout

Khi xem ton kho chi tiet, su dung layout master-detail:

```
+------------------------------------------------------------------+
| Breadcrumb: Trang chu > Kho > Ton kho                            |
+------------------------------------------------------------------+
| [Dashboard] [Ton kho*] [Nhap kho] ...                           |
+------------------------------------------------------------------+
| Page Header: Danh sach ton kho          [+ Them thuoc vao kho]   |
+------------------------------------------------------------------+
| Filter Bar:                                                       |
| [Kho: ___v] [Nhom: ___v] [Trang thai: ___v] [Tim kiem...    ]   |
+------------------------------------------------------------------+
|                                                                   |
| +--------------------------------------------------------------+ |
| | Table: Ton kho                                     [Export]  | |
| |--------------------------------------------------------------|  |
| | [] | Ma    | Ten thuoc      | Nhom    | Don vi | Ton  | Min  | |
| |    |       |                |         |        | kho  | Max  | |
| |----|-------|----------------|---------|--------|------|------| |
| | [] | T001  | Paracetamol    | Giam    | Vien   | 5000 | 500  | |
| |    |       | 500mg          | dau     |        | [==] | 8000 | |
| |----|-------|----------------|---------|--------|------|------| |
| | [] | T002  | Amoxicillin    | Khang   | Vien   | 120  | 1000 | |
| |    |       | 500mg          | sinh    |        | [!!] | 5000 | |
| |----|-------|----------------|---------|--------|------|------| |
| | [] | V015  | Bom tiem 5ml   | Vat tu  | Cai    | 0    | 200  | |
| |    |       |                | tieu hao|        | [XX] | 2000 | |
| +--------------------------------------------------------------+ |
|                                                                   |
| Pagination: < 1 2 3 ... 45 >      Hien thi 1-20 / 892 muc      |
+------------------------------------------------------------------+
```

**Ghi chu wireframe:**
- `[==]` = StockLevelIndicator mau xanh (du)
- `[!!]` = StockLevelIndicator mau cam/do (thap)
- `[XX]` = StockLevelIndicator mau den (het hang)
- Click vao dong de mo detail panel (slide-over tu ben phai)

---

## 4. Screen Inventory

### 4.1 Danh sach man hinh — Phan loai Post-MVP (Module 08 la Post-MVP Phase 5)

Toan bo module 08 la Post-MVP nhung van phan loai noi bo theo muc uu tien khi trien khai Phase 5:

| STT | Man hinh | Route | Priority | Mo ta |
|-----|----------|-------|----------|-------|
| 1 | Dashboard ton kho | `/inventory` | P0 — Core | Tong quan ton kho, KPI, bieu do |
| 2 | Danh sach ton kho | `/inventory/stock` | P0 — Core | Xem ton kho tat ca thuoc/vat tu |
| 3 | Chi tiet ton kho thuoc | `/inventory/stock/:id` | P0 — Core | Ton theo lo, lich su giao dich |
| 4 | Cau hinh thuoc trong kho | `/inventory/stock/:id/config` | P0 — Core | Reorder point, min/max stock |
| 5 | Danh sach phieu nhap kho | `/inventory/receipts` | P0 — Core | Danh sach phieu nhap, loc trang thai |
| 6 | Tao/Sua phieu nhap kho | `/inventory/receipts/new` | P0 — Core | Form nhap kho voi scan barcode |
| 7 | Chi tiet phieu nhap kho | `/inventory/receipts/:id` | P0 — Core | Xem chi tiet, duyet, in |
| 8 | Danh sach phieu xuat kho | `/inventory/issues` | P0 — Core | Danh sach phieu xuat |
| 9 | Tao/Sua phieu xuat kho | `/inventory/issues/new` | P0 — Core | Form xuat kho, FEFO tu dong |
| 10 | Chi tiet phieu xuat kho | `/inventory/issues/:id` | P0 — Core | Xem chi tiet, duyet, in |
| 11 | Danh sach phieu chuyen kho | `/inventory/transfers` | P1 — Important | Phieu chuyen giua cac kho |
| 12 | Tao/Sua phieu chuyen kho | `/inventory/transfers/new` | P1 — Important | Form chuyen kho |
| 13 | Chi tiet phieu chuyen kho | `/inventory/transfers/:id` | P1 — Important | Trang thai In Transit |
| 14 | Kiem ke — Danh sach dot | `/inventory/stocktakes` | P1 — Important | Danh sach dot kiem ke |
| 15 | Kiem ke — Nhap ket qua | `/inventory/stocktakes/:id` | P1 — Important | Nhap so luong thuc te |
| 16 | Kiem ke — Ket qua chenh lech | `/inventory/stocktakes/:id/variance` | P1 — Important | So sanh he thong vs thuc te |
| 17 | Dieu chinh ton kho | `/inventory/adjustments` | P1 — Important | Phieu dieu chinh tang/giam |
| 18 | Dat hang — Danh sach PO | `/inventory/purchase-orders` | P1 — Important | Danh sach don dat hang |
| 19 | Dat hang — Tao/Sua PO | `/inventory/purchase-orders/new` | P1 — Important | Form dat hang NCC |
| 20 | Dat hang — Chi tiet PO | `/inventory/purchase-orders/:id` | P1 — Important | Trang thai, doi chieu nhan hang |
| 21 | Goi y dat hang | `/inventory/reorder-suggestions` | P2 — Nice to have | Tu dong goi y dat hang |
| 22 | NCC — Danh sach | `/inventory/suppliers` | P1 — Important | Quan ly nha cung cap |
| 23 | NCC — Chi tiet | `/inventory/suppliers/:id` | P1 — Important | Thong tin, hop dong, bang gia |
| 24 | NCC — Tao/Sua | `/inventory/suppliers/new` | P1 — Important | Form thong tin NCC |
| 25 | Quan ly han dung | `/inventory/expiry-management` | P0 — Core | Thuoc sap het han, da het han |
| 26 | Theo doi lo (Batch) | `/inventory/lots` | P1 — Important | Truy xuat lo thuoc |
| 27 | Chi tiet lo | `/inventory/lots/:id` | P1 — Important | Truy xuat nguoc/xuoi |
| 28 | Bao cao NXT | `/inventory/reports/stock-movement` | P1 — Important | Bao cao nhap xuat ton |
| 29 | Bao cao gia tri ton | `/inventory/reports/valuation` | P2 — Nice to have | Gia tri ton kho FIFO/WAC |
| 30 | Bao cao tieu thu | `/inventory/reports/consumption` | P2 — Nice to have | Thong ke tieu thu |
| 31 | Phan tich ABC-VEN | `/inventory/reports/abc-ven` | P2 — Nice to have | Phan loai ton kho |
| 32 | Bao cao het han | `/inventory/reports/expiry` | P1 — Important | Thuoc het han theo ky |
| 33 | Cai dat kho | `/inventory/settings/warehouses` | P0 — Core | Thiet lap he thong kho |
| 34 | Cai dat kho — Tao/Sua | `/inventory/settings/warehouses/new` | P0 — Core | Form tao kho |
| 35 | Dinh gia ton kho | `/inventory/reports/valuation-method` | P2 — Nice to have | Cau hinh FIFO/WAC |
| 36 | Canh bao ton kho | `/inventory/alerts` | P0 — Core | Tat ca canh bao dang hoat dong |

**Tong: 36 man hinh (bao gom sub-pages)**

- P0 — Core: 14 man hinh (nhap kho, xuat kho, ton kho, dashboard, han dung, cai dat)
- P1 — Important: 15 man hinh (chuyen kho, kiem ke, dat hang, NCC, bao cao co ban)
- P2 — Nice to have: 7 man hinh (goi y dat hang, phan tich nang cao, dinh gia)

---

## 5. Wireframe Descriptions

### 5.1 Inventory Dashboard (Man hinh 1 — `/inventory`)

**Muc dich**: Cho Truong khoa Duoc va Duoc si nam bat tinh hinh ton kho trong 5 giay.

**Layout**: Grid 4 cot tren desktop, 2 cot tren tablet, 1 cot tren mobile.

#### KPI Cards Row (4 cards)

| Card | Noi dung | Mau | Icon | Click action |
|------|----------|-----|------|--------------|
| Tong gia tri ton kho | So tien VND (format: X.X ty) | Primary (blue) | Warehouse | Mo bao cao gia tri ton |
| Thuoc duoi muc toi thieu | So luong items (vd: 23) | alert-urgent (cam) | AlertTriangle | Mo danh sach thuoc ton thap |
| Thuoc sap het han (<90d) | So luong lots (vd: 45) | alert-warning (vang) | Clock | Mo quan ly han dung |
| Don dat hang cho nhan | So PO pending (vd: 5) | Primary (blue) | ShoppingCart | Mo danh sach PO |

Moi card co:
- Icon o goc trai tren, mau nen nhat
- So lon (text-2xl, bold) o giua
- Label mo ta (text-sm, mau neutral-500) o duoi
- Trend indicator: mui ten len/xuong + % thay doi so voi ky truoc (text-xs)
- Hover: shadow-md, cursor pointer
- Click: navigate den man hinh lien quan

#### Charts Row (2 charts)

**Chart trai — Bieu do Nhap-Xuat-Ton (Line Chart)**
- Truc X: 12 thang gan nhat
- Truc Y: Gia tri (VND)
- 3 duong: Nhap (xanh duong), Xuat (cam), Ton cuoi ky (xanh la)
- Tooltip khi hover tren data point
- Legend o phia tren chart
- shadcn/ui Chart component (Recharts underneath)

**Chart phai — Top 10 Tieu thu (Horizontal Bar Chart)**
- 10 thuoc/vat tu tieu thu nhieu nhat (theo gia tri hoac so luong — toggle)
- Bar mau primary gradient
- Hien thi ten thuoc + gia tri ben canh bar
- Ky bao cao co the chon: thang nay, quy nay

#### Alert Tables Row (2 tables)

**Table trai — Thuoc sap het han**

| Cot | Width | Mo ta |
|-----|-------|-------|
| Ten thuoc | 30% | Ten generic + brand |
| Lo | 15% | Lot number (mono font) |
| Han dung | 15% | dd/MM/yyyy + ExpiryWarningBadge |
| So luong | 10% | So + don vi |
| Kho | 15% | Ten kho |
| Hanh dong | 15% | Button: "Xu ly" → dropdown: Chuyen dung, Tra NCC, Huy |

- Hien thi 5 dong, link "Xem tat ca" o cuoi
- Sap xep theo han dung tang dan (sap het han o tren)
- ExpiryWarningBadge mau theo nguong (do/cam/vang)

**Table phai — Thuoc duoi muc toi thieu**

| Cot | Width | Mo ta |
|-----|-------|-------|
| Ten thuoc | 30% | Ten generic |
| Ton hien tai | 15% | So luong hien co |
| Reorder point | 15% | Muc dat lai |
| Trang thai | 15% | StockLevelIndicator |
| Kho | 15% | Ten kho |
| Hanh dong | 10% | Button: "Dat hang" → tao PO draft |

- Hien thi 5 dong, link "Xem tat ca"
- Sap xep theo muc do khan cap (het hang > rat thap > thap)

#### Recent Transactions Table

| Cot | Mo ta |
|-----|-------|
| Thoi gian | dd/MM/yyyy HH:mm |
| Loai | Badge mau theo movement type (Nhap/Xuat/Chuyen/Dieu chinh) |
| Ma phieu | Link den chi tiet phieu |
| Thuoc/Vat tu | Ten + ma |
| So luong | +/- so luong |
| Kho | Ten kho |
| Nguoi thuc hien | Ten user |

- Hien thi 10 dong gan nhat
- Realtime update qua WebSocket (hoac polling 30s)

---

### 5.2 Stock List — Danh sach ton kho (Man hinh 2 — `/inventory/stock`)

**Muc dich**: Xem toan bo thuoc/vat tu voi muc ton hien tai, loc va tim kiem nhanh.

#### Filter Bar

```
+------------------------------------------------------------------+
| Kho: [Tat ca kho      v] | Nhom: [Tat ca nhom    v] |           |
| Loai: [Thuoc/VT  v]      | Trang thai: [Tat ca    v] |           |
| [  Tim kiem ten, ma, barcode...                    ] [Scan icon] |
+------------------------------------------------------------------+
```

- **Kho**: Dropdown chon kho (Tat ca, Kho chinh, Kho nha thuoc, Kho khoa A...)
- **Nhom**: Dropdown nhom duoc ly (ATC level 1) hoac nhom vat tu
- **Loai**: Thuoc / Vat tu y te / Tat ca
- **Trang thai ton**: Tat ca / Con hang / Ton thap / Het hang / Vuot muc
- **Tim kiem**: Autocomplete, ho tro ten thuoc, ma thuoc, barcode, ten generic
- **Scan icon**: Click mo camera/ket noi scanner de tim theo barcode

#### Data Table

| Cot | Width | Sortable | Mo ta |
|-----|-------|----------|-------|
| Checkbox | 40px | — | Chon nhieu de bulk actions |
| Ma thuoc | 80px | Co | Ma noi bo (mono font) |
| Ten thuoc | flex | Co | Ten generic (bold) + ten thuong mai (text-sm, neutral-500) |
| Nhom | 120px | Co | Nhom duoc ly / Nhom vat tu |
| Don vi | 60px | — | Vien, hop, chai, cai... |
| Ton kho | 100px | Co | So luong + StockLevelIndicator |
| Gia tri ton | 120px | Co | Thanh tien VND (mono font) |
| Min / Max | 100px | — | Reorder point / Max stock |
| So lo | 60px | — | So luong lo dang co |
| Han dung gan nhat | 120px | Co | Han dung lo gan nhat + ExpiryWarningBadge |
| Hanh dong | 80px | — | Icon buttons: Xem, Sua, More (...) |

**Table behavior:**
- Default sort: Ten thuoc A-Z
- Row click: Mo slide-over panel chi tiet
- Row hover: background neutral-50
- Thuoc het hang: row co left border 3px mau --stock-out
- Thuoc ton thap: row co left border 3px mau --stock-low
- Pagination: 20 items/page, co the thay doi (20, 50, 100)
- Bulk actions (khi chon nhieu): Xuat bao cao, Tao PO, In nhan barcode

#### Detail Slide-Over Panel (khi click 1 thuoc)

Slide-over panel tu ben phai (width 480px), khong navigate khoi trang.

```
+------------------------------------------+
| [X]  Chi tiet ton kho: Paracetamol 500mg |
+------------------------------------------+
| Ma: T001  |  ATC: N02BE01                |
| Nhom: Giam dau, ha sot                    |
| Don vi co ban: Vien                        |
| Don vi quy doi: 1 hop = 100 vien          |
| Nha san xuat: Domesco                      |
| Ma BHXH: 123456789                         |
+------------------------------------------+
| Tabs: [Ton kho] [Lo] [Lich su] [Cau hinh]|
+------------------------------------------+
|                                           |
| [Tab: Ton kho]                            |
| +---------------------------------------+ |
| | Kho         | Ton  | Reserved | Avail | |
| |-------------|------|----------|-------| |
| | Kho chinh   | 3000 | 200      | 2800  | |
| | NT Ngoai tru| 1500 | 50       | 1450  | |
| | NT Noi tru  | 500  | 0        | 500   | |
| | Kho Cap cuu | 0    | 0        | 0 [!] | |
| +---------------------------------------+ |
| Tong ton: 5000 vien                       |
| Gia tri: 25.000.000d                      |
|                                           |
| [Tab: Lo]                                 |
| +---------------------------------------+ |
| | Lot number | Han dung | SL  | Kho    | |
| |------------|----------|-----|--------| |
| | LOT-A001   | 15/09/27 | 2000| KC     | |
| | LOT-A002   | 01/03/27 | 1800| KC     | |
| | LOT-A003   | 20/01/27 |  700| NT-NT  | |[!cam]
| | LOT-A004   | 15/12/26 |  500| NT-NoT | |[!do]
| +---------------------------------------+ |
|                                           |
| [Tab: Lich su] — 20 giao dich gan nhat   |
| [Tab: Cau hinh] — Reorder point, Min/Max |
+------------------------------------------+
```

---

### 5.3 Goods Receipt — Nhap kho (Man hinh 5-7)

#### 5.3.1 Danh sach phieu nhap kho (`/inventory/receipts`)

**Filter Bar:**
- Kho nhap: dropdown
- Trang thai: Tat ca / Draft / Pending / Approved / Rejected / Cancelled
- NCC: dropdown/autocomplete
- Khoang thoi gian: date range picker
- Tim kiem: ma phieu, so hoa don

**Data Table:**

| Cot | Mo ta |
|-----|-------|
| Ma phieu | PN-YYMM-XXXX (mono font, link) |
| Ngay nhap | dd/MM/yyyy |
| Kho nhap | Ten kho |
| NCC | Ten nha cung cap |
| So hoa don | So hoa don NCC |
| So dong | So dong chi tiet |
| Tong tien | VND format |
| Trang thai | StatusBadge (Draft/Pending/Approved/Rejected/Cancelled) |
| Nguoi tao | Ten user |
| Hanh dong | Xem / Sua (neu Draft) / Duyet (neu Pending + co quyen) |

**Nut hanh dong:**
- `[+ Tao phieu nhap]` — goc phai page header — primary button

#### 5.3.2 Form tao phieu nhap kho (`/inventory/receipts/new`)

**Layout**: Form 2 phan — Header (thong tin chung) + Detail (dong chi tiet)

```
+------------------------------------------------------------------+
| Breadcrumb: Trang chu > Kho > Nhap kho > Tao phieu nhap          |
+------------------------------------------------------------------+
| Page Header: Tao phieu nhap kho       [Luu nhap] [Gui duyet]     |
+------------------------------------------------------------------+
|                                                                   |
| THONG TIN CHUNG                                                   |
| +--------------------------------------------------------------+ |
| | Ma phieu: PN-2603-0015 (tu dong)  | Ngay nhap: [dd/MM/yyyy]  | |
| | Kho nhap: [Kho chinh         v]   | NCC: [Tim NCC...      ]  | |
| | So hoa don NCC: [____________]    | Don dat hang: [PO-... v]  | |
| | Ghi chu: [_________________________________]                   | |
| +--------------------------------------------------------------+ |
|                                                                   |
| CHI TIET NHAP KHO                                                |
| +--------------------------------------------------------------+ |
| | [Scan barcode (F2)] [Tim thuoc/VT (Ctrl+K)]                  | |
| |--------------------------------------------------------------| |
| | # | Thuoc/VT    | Lo      | NSX     | HSD     | SL  | DG   | |
| |   |             |         |         |         |     | Nhap | |
| |---|-------------|---------|---------|---------|-----|------| |
| | 1 | Paracetam.. | LOT-001 | 01/2026 | 09/2027 | 500 | 250  | |
| |   | 500mg       |         |         |  [OK]   |     |      | |
| |---|-------------|---------|---------|---------|-----|------| |
| | 2 | Amoxicill.. | LOT-002 | 02/2026 | 06/2026 | 200 | 3500 | |
| |   | 500mg       |         |         | [!!]    |     |      | |
| |   | [!] Han dung con lai < 6 thang. Xac nhan nhap?           | |
| |---|-------------|---------|---------|---------|-----|------| |
| | + | [Them dong moi]                                          | |
| +--------------------------------------------------------------+ |
|                                                                   |
| TONG KET                                                          |
| +--------------------------------------------------------------+ |
| | Tong so dong: 2     | Tong so luong: 700                     | |
| | Tong tien:  825.000d                                          | |
| +--------------------------------------------------------------+ |
|                                                                   |
| [Huy] [Luu nhap (Draft)] [Gui duyet]                            |
+------------------------------------------------------------------+
```

**Interaction chi tiet — Them dong nhap kho:**

1. **Cach 1 — Scan barcode (F2)**:
   - Nhan F2 hoac click nut "Scan barcode"
   - Camera hoac scanner ket noi
   - Scan barcode thuoc → tu dong dien: ten thuoc, ma thuoc, don vi
   - Neu barcode GS1 DataMatrix: tu dong dien them lot number, han dung
   - Con lai user nhap: so luong, don gia, lot (neu barcode khong co)
   - Focus tu dong chuyen sang truong tiep theo (tab order)

2. **Cach 2 — Tim kiem (Ctrl+K)**:
   - Mo search dialog
   - Nhap ten thuoc/ma thuoc — autocomplete dropdown
   - Chon thuoc → them dong moi voi thong tin thuoc da dien
   - Focus vao truong "Lot number"

3. **Cach 3 — Tu PO (Don dat hang)**:
   - Chon PO tu dropdown "Don dat hang"
   - Tu dong dien tat ca dong tu PO: thuoc, so luong dat, don gia
   - User chi can nhap: lot number, han dung, so luong thuc nhan
   - Highlight chenh lech so luong dat vs nhan

**Validation realtime:**
- Han dung < 6 thang (hoac nguong cau hinh): canh bao vang trong dong, cho phep override voi ly do
- Han dung < today: loi do, khong cho nhap
- Thuoc khong co trong danh muc kho: loi do
- So luong <= 0: loi do
- Don gia <= 0: loi do
- Lot number trung voi lo da ton tai: canh bao, co the merge

**Luu va Gui duyet:**
- "Luu nhap" → trang thai Draft, co the sua
- "Gui duyet" → trang thai Pending, khong sua duoc, gui notification cho Truong khoa Duoc
- Xac nhan truoc khi gui duyet: dialog "Ban chac chan gui duyet phieu PN-2603-0015?"

#### 5.3.3 Chi tiet phieu nhap kho (`/inventory/receipts/:id`)

Hien thi phieu nhap kho dang read-only voi thong tin day du.

**Header Section:**
- Ma phieu (lon, bold) + StatusBadge
- Timeline nho: Tao → Gui duyet → Duyet/Tu choi (hien thi ngay, nguoi thuc hien)

**Action Buttons (tuy theo trang thai va quyen):**
- Draft: [Sua] [Gui duyet] [Xoa]
- Pending (Truong khoa Duoc): [Duyet] [Tu choi] [Tra lai sua]
- Approved: [In phieu] (PDF download)
- Rejected: [Sua va gui lai]

**Noi dung**: Giong form tao nhung read-only, them cot "Thanh tien" (SL x DG).

---

### 5.4 Goods Issue — Xuat kho (Man hinh 8-10)

#### 5.4.1 Form tao phieu xuat kho (`/inventory/issues/new`)

```
+------------------------------------------------------------------+
| Breadcrumb: Trang chu > Kho > Xuat kho > Tao phieu xuat          |
+------------------------------------------------------------------+
| Page Header: Tao phieu xuat kho       [Luu nhap] [Xac nhan xuat] |
+------------------------------------------------------------------+
|                                                                   |
| THONG TIN CHUNG                                                   |
| +--------------------------------------------------------------+ |
| | Ma phieu: PX-2603-0015 (tu dong)                              | |
| | Kho xuat: [Kho nha thuoc   v]  | Ngay xuat: [dd/MM/yyyy]    | |
| | Loai xuat: [Cap phat BN    v]  | Lien ket don thuoc: [DT-..] | |
| | Noi nhan:  [Khoa Noi A     v]  | (hien thi khi xuat noi bo)  | |
| | Ghi chu: [_________________________________]                   | |
| +--------------------------------------------------------------+ |
|                                                                   |
| CHI TIET XUAT KHO                                                |
| +--------------------------------------------------------------+ |
| | [Scan barcode (F2)] [Tim thuoc (Ctrl+K)] [Tu don thuoc]       | |
| |--------------------------------------------------------------| |
| | # | Thuoc/VT    | Lo (FEFO) | HSD     | Ton  | SL   | DG   | |
| |   |             |           |         | kha  | Xuat |      | |
| |---|-------------|-----------|---------|------|------|------| |
| | 1 | Paracetam.. | LOT-A004  | 15/12/26| 500  | 30   | 250  | |
| |   | 500mg       | (tu dong) | [!cam]  |      |      |      | |
| |---|-------------|-----------|---------|------|------|------| |
| | 2 | Amoxicill.. | LOT-B002  | 01/03/27| 120  | 21   | 3500 | |
| |   | 500mg       | (tu dong) |  [OK]   |      |      |      | |
| +--------------------------------------------------------------+ |
|                                                                   |
| TONG KET                                                          |
| +--------------------------------------------------------------+ |
| | Tong so dong: 2  | Tong so luong: 51                          | |
| | Tong tien: 81.000d                                             | |
| +--------------------------------------------------------------+ |
+------------------------------------------------------------------+
```

**FEFO tu dong:**
- Khi chon thuoc, he thong tu dong chon lo co han dung gan nhat (First Expired First Out)
- Hien thi lot number + han dung + ton kha dung
- Neu so luong xuat > ton cua 1 lo, tu dong split sang lo tiep theo (FEFO)
- User co the thay doi lo thu cong nhung phai giai thich ly do (override FEFO)

**Loai phieu xuat va logic:**
- Cap phat benh nhan: bat buoc lien ket don thuoc (prescription_id), tu dong dien thuoc tu don
- Xuat noi bo (khoa): bat buoc chon bo phan nhan
- Xuat tra NCC: bat buoc chon NCC, ly do tra
- Xuat huy: bat buoc ly do, phe duyet cap cao hon (Truong khoa Duoc + Ke toan)

**Validation:**
- So luong xuat > ton kha dung: loi do, chặn submit
- Lo het han (expired): khong cho chon, hien thi gach ngang mau do
- Lo da thu hoi (recalled): khong cho chon, hien thi nhan "Da thu hoi"

---

### 5.5 Stock Transfer — Chuyen kho (Man hinh 11-13)

#### 5.5.1 Form chuyen kho (`/inventory/transfers/new`)

Tuong tu form xuat kho nhung co them:
- Kho nguon (source): dropdown
- Kho dich (destination): dropdown
- Ly do chuyen: text field bat buoc

**Trang thai quy trinh (hien thi dang timeline):**

```
[Tao phieu] → [Cho duyet] → [Da duyet] → [Dang van chuyen] → [Da nhan]
   Draft        Pending       Approved      In Transit        Received
```

- Moi buoc hien thi: ngay, nguoi thuc hien
- "Dang van chuyen": ton kho kho xuat da giam, ton kho kho nhan chua tang (goods in transit)
- "Da nhan": thu kho kho nhan xac nhan → tang ton kho kho nhan

**Dac biet:**
- Khi trang thai "In Transit", hien thi icon xe tai (Truck) mau xanh duong giua 2 kho tren timeline
- Nut "Xac nhan da nhan" chi hien thi voi user co quyen tai kho dich

---

### 5.6 Stock Take / Inventory Count (Man hinh 14-16)

#### 5.6.1 Tao dot kiem ke (`/inventory/stocktakes` — dialog tao)

Form tao dot kiem ke trong dialog (khong navigate khoi trang):

```
+------------------------------------------+
| Tao dot kiem ke moi                  [X] |
+------------------------------------------+
| Loai: ( ) Dinh ky   ( ) Dot xuat        |
| Kho:  [Kho chinh                  v]     |
| Pham vi:                                  |
|   ( ) Toan kho                            |
|   ( ) Theo nhom: [Chon nhom...    v]     |
|   ( ) Thuoc cu the: [Chon thuoc...]      |
| An ton he thong: [x] (blind count)       |
| Nguoi kiem ke: [Chon nhieu nguoi...]     |
| Ghi chu: [_________________________]     |
+------------------------------------------+
| [Huy]                     [Tao dot kiem ke] |
+------------------------------------------+
```

#### 5.6.2 Man hinh nhap ket qua kiem ke (`/inventory/stocktakes/:id`)

```
+------------------------------------------------------------------+
| Breadcrumb: Trang chu > Kho > Kiem ke > KK-2603-001               |
+------------------------------------------------------------------+
| Page Header: Kiem ke KK-2603-001        Trang thai: [Dang kiem ke]|
| Kho: Kho chinh | Loai: Dinh ky | Ngay: 17/03/2026               |
+------------------------------------------------------------------+
| Progress: ===========================-------- 75% (150/200 muc)   |
+------------------------------------------------------------------+
| [Scan barcode (F2)]  | Tim kiem: [__________________]            |
+------------------------------------------------------------------+
|                                                                   |
| | # | Thuoc/VT      | Lo      | Ton HT  | SL thuc | Chenh  |   |
| |   |               |         | (an/hien)|  te     | lech   |   |
| |---|---------------|---------|---------|---------|--------|   |
| | 1 | Paracetamol   | LOT-001 |  ----   | [500 ]  |  ---   |   |
| |   | 500mg         |         | (blind) |         |        |   |
| |---|---------------|---------|---------|---------|--------|   |
| | 2 | Amoxicillin   | LOT-002 |  ----   | [118 ]  |  ---   |   |
| |   | 500mg         |         | (blind) |         |        |   |
| |---|---------------|---------|---------|---------|--------|   |
| | 3 | Bom tiem 5ml  | LOT-010 |  ----   | [    ]  |  ---   |   |
| |   |               |         | (blind) | (chua)  |        |   |
| +--------------------------------------------------------------+ |
|                                                                   |
| [Luu tam]               [Hoan thanh kiem ke]                      |
+------------------------------------------------------------------+
```

**Blind count mode:**
- Khi bat "An ton he thong": cot "Ton HT" hien thi "----" thay vi so
- Sau khi "Hoan thanh kiem ke", he thong moi hien thi chenh lech
- Muc dich: kiem ke khach quan, khong bi anh huong boi so lieu he thong

**Scan barcode trong kiem ke:**
- Scan barcode thuoc → tim dong tuong ung trong danh sach → focus vao o nhap "SL thuc te"
- Neu thuoc khong co trong danh sach kiem ke → canh bao "Thuoc nay khong thuoc pham vi kiem ke"

#### 5.6.3 Man hinh ket qua chenh lech (`/inventory/stocktakes/:id/variance`)

```
+------------------------------------------------------------------+
| Ket qua kiem ke KK-2603-001              Trang thai: [Da hoan thanh]|
+------------------------------------------------------------------+
| Tong quan:                                                        |
| +----------+ +----------+ +----------+ +----------+              |
| | Tong muc  | | Khop     | | Thua     | | Thieu    |              |
| | 200       | | 185      | | 5        | | 10       |              |
| +----------+ +----------+ +----------+ +----------+              |
+------------------------------------------------------------------+
| Loc: [Chi hien chenh lech v]                                     |
+------------------------------------------------------------------+
| | # | Thuoc/VT    | Lo      | Ton HT | Thuc te | Chenh lech |   |
| |---|-------------|---------|--------|---------|------------|   |
| | 1 | Amoxicillin | LOT-002 | 120    | 118     | -2 [do]    |   |
| |   | 500mg       |         |        |         | (-1.67%)   |   |
| |---|-------------|---------|--------|---------|------------|   |
| | 2 | Gac y te    | LOT-050 | 300    | 305     | +5 [xanh]  |   |
| |   | 10x10cm     |         |        |         | (+1.67%)   |   |
| +--------------------------------------------------------------+ |
|                                                                   |
| Tong gia tri chenh lech: -350.000d                                |
|                                                                   |
| [In bien ban kiem ke]  [Tao phieu dieu chinh]  [Duyet ket qua]   |
+------------------------------------------------------------------+
```

- Chenh lech am (thieu): mau do, icon MinusCircle
- Chenh lech duong (thua): mau xanh la, icon PlusCircle
- Chenh lech 0 (khop): mau xam, an khi loc "Chi hien chenh lech"
- Nut "Tao phieu dieu chinh": tu dong tao StockAdjustment tu ket qua chenh lech

---

### 5.7 Expiry Management — Quan ly han dung (Man hinh 25)

```
+------------------------------------------------------------------+
| Breadcrumb: Trang chu > Kho > Quan ly han dung                    |
+------------------------------------------------------------------+
| Page Header: Quan ly han dung           [Xuat bao cao]            |
+------------------------------------------------------------------+
| Filter:                                                           |
| [Kho: ___v] [Nhom: ___v] [Nguong: 30d / 60d / 90d / 180d v]    |
+------------------------------------------------------------------+
| Tabs: [Da het han (12)] [< 30 ngay (8)] [30-90 ngay (25)]       |
|       [90-180 ngay (45)]                                          |
+------------------------------------------------------------------+
|                                                                   |
| [Tab: Da het han]                                                 |
| +--------------------------------------------------------------+ |
| | [] | Thuoc/VT    | Lo      | Han dung | SL  | Gia tri | Kho | |
| |----|-------------|---------|----------|-----|---------|-----| |
| | [] | Metformin   | LOT-X01 | 01/03/26 | 200 | 600.000 | KC  | |
| |    | 500mg       |         | [HET HAN]|     |   d     |     | |
| |----|-------------|---------|----------|-----|---------|-----| |
| | [] | Gang tay    | LOT-Y05 | 15/02/26 | 50  | 250.000 | KC  | |
| |    | size M      |         | [HET HAN]|     |   d     |     | |
| +--------------------------------------------------------------+ |
| Tong gia tri thuoc het han: 850.000d                              |
| [Tao phieu huy] [Tao phieu tra NCC]                              |
+------------------------------------------------------------------+
```

**Behavior:**
- Tab badge hien thi so luong items trong moi nhom
- Tab "Da het han" co badge mau do
- Tab "< 30 ngay" co badge mau cam
- Thuoc da het han: khong cho xuat, hien thi nhan "HET HAN" mau do
- Bulk select + "Tao phieu huy": tu dong tao StockAdjustment loai EXPIRED
- Bulk select + "Tao phieu tra NCC": tu dong tao StockIssue loai RETURN_SUPPLIER

---

### 5.8 Low Stock Alerts (Man hinh 36 — `/inventory/alerts`)

```
+------------------------------------------------------------------+
| Breadcrumb: Trang chu > Kho > Canh bao                            |
+------------------------------------------------------------------+
| Page Header: Canh bao ton kho                                     |
+------------------------------------------------------------------+
| Tabs: [Ton thap (23)] [Het hang (5)] [Sap het han (45)]         |
|       [Vuot muc (3)] [Thu hoi lo (1)]                             |
+------------------------------------------------------------------+
|                                                                   |
| [Tab: Ton thap]                                                   |
| +--------------------------------------------------------------+ |
| | [!!] Amoxicillin 500mg — Kho chinh                            | |
| |     Ton: 120 vien | Reorder point: 1000 | Safety stock: 500  | |
| |     [Tao PO]  [Yeu cau cap phat]  [Bo qua]                   | |
| |--------------------------------------------------------------| |
| | [!!] Metformin 850mg — Kho nha thuoc ngoai tru                | |
| |     Ton: 45 vien  | Reorder point: 500  | Safety stock: 200  | |
| |     [Tao PO]  [Yeu cau cap phat]  [Bo qua]                   | |
| +--------------------------------------------------------------+ |
+------------------------------------------------------------------+
```

**Alert card design:**
- Left border 4px mau theo muc do (cam: thap, do: rat thap, den: het hang)
- Icon AlertTriangle/AlertOctagon/XCircle
- Thong tin thuoc, ton hien tai, nguong
- Action buttons inline: tao PO, yeu cau cap phat (chuyen kho tu kho chinh), bo qua (dismiss voi ly do)

---

### 5.9 Purchase Order Management (Man hinh 18-21)

#### 5.9.1 Danh sach PO (`/inventory/purchase-orders`)

**Filter Bar:** Trang thai, NCC, kho nhan, khoang thoi gian, tim kiem ma PO.

**Data Table:**

| Cot | Mo ta |
|-----|-------|
| Ma PO | PO-YYMM-XXXX (link) |
| Ngay dat | dd/MM/yyyy |
| NCC | Ten nha cung cap |
| Kho nhan | Ten kho |
| So dong | So loai thuoc/VT |
| Tong tien | VND format |
| Ngay giao du kien | dd/MM/yyyy + canh bao neu qua han |
| Trang thai | StatusBadge (Draft → Submitted → Approved → Sent → Partially Received → Fully Received → Cancelled) |
| Hanh dong | Xem, Sua, Duyet, Gui NCC, Tao phieu nhap |

**Dac biet:**
- PO qua han giao: highlight row mau vang, icon canh bao
- Badge tren tab "Dat hang" = so PO trang thai Sent + Partially Received (dang cho nhan hang)

#### 5.9.2 Form tao PO (`/inventory/purchase-orders/new`)

```
+------------------------------------------------------------------+
| THONG TIN DON HANG                                                |
| +--------------------------------------------------------------+ |
| | Ma PO: PO-2603-0002 (tu dong)                                 | |
| | NCC: [Tim nha cung cap...              ]                       | |
| | Kho nhan: [Kho chinh              v]                           | |
| | Ngay giao du kien: [dd/MM/yyyy        ]                       | |
| | Ghi chu: [_________________________________]                   | |
| +--------------------------------------------------------------+ |
|                                                                   |
| CHI TIET DAT HANG                                                |
| +--------------------------------------------------------------+ |
| | [Tim thuoc (Ctrl+K)] [Tu goi y dat hang]                      | |
| |--------------------------------------------------------------| |
| | # | Thuoc/VT     | Don vi | SL dat | Don gia  | Thanh tien  | |
| |---|--------------|--------|--------|----------|-------------| |
| | 1 | Paracetamol  | Hop    | 50     | 125.000  | 6.250.000   | |
| |   | 500mg (100v) |        |        | (tu HD)  |             | |
| |---|--------------|--------|--------|----------|-------------| |
| | 2 | Amoxicillin  | Hop    | 30     | 350.000  | 10.500.000  | |
| |   | 500mg (50v)  |        |        |          |             | |
| +--------------------------------------------------------------+ |
| Tong tien: 16.750.000d                                           |
+------------------------------------------------------------------+
```

**Tu goi y dat hang:**
- Click "Tu goi y dat hang" → lay danh sach tu `/inventory/reorder-suggestions`
- Tu dong dien thuoc, so luong goi y, don gia tu hop dong
- User chinh sua so luong truoc khi luu

**Don gia tu dong:**
- Khi chon NCC va thuoc, he thong tu dong dien don gia tu SupplierPriceList (hop dong con hieu luc)
- Neu khong co hop dong: o don gia trong, user nhap tay
- Don gia vuot gia tran BHXH: canh bao vang (khong chan)

---

### 5.10 Supplier Management (Man hinh 22-24)

#### 5.10.1 Danh sach NCC (`/inventory/suppliers`)

**Data Table:**

| Cot | Mo ta |
|-----|-------|
| Ma NCC | Ma noi bo |
| Ten NCC | Ten day du |
| MST | Ma so thue (mono font) |
| SDT | So dien thoai |
| So hop dong | So hop dong hien tai |
| Hop dong gan nhat | Ngay het han + canh bao neu sap het |
| Rating | Star rating 1-5 |
| Trang thai | StatusBadge (Hoat dong / Tam ngung / Da cham dut) |
| Hanh dong | Xem, Sua |

#### 5.10.2 Chi tiet NCC (`/inventory/suppliers/:id`)

Layout tab-based:

**Tabs:** [Thong tin] [Hop dong] [Bang gia] [Lich su giao dich] [Danh gia]

**Tab Thong tin:** Form read-only voi cac truong: ten, MST, dia chi, nguoi lien he, SDT, email, TKNH, giay phep (file dinh kem preview).

**Tab Hop dong:** Danh sach hop dong voi trang thai, ngay het han. Click mo chi tiet hop dong (dialog hoac sub-page). Canh bao hop dong sap het han (< 30 ngay) bang ExpiryWarningBadge.

**Tab Bang gia:** Table thuoc/VT + don gia + chiet khau + dieu kien giao hang. Filter theo hop dong.

**Tab Lich su giao dich:** Danh sach PO va phieu nhap tu NCC nay. Chart gia tri mua hang theo thang.

**Tab Danh gia:** Rating tu 1-5 cho: thoi gian giao hang, chat luong, gia ca, dich vu. Comment tu cac dot giao dich.

---

### 5.11 Batch/Lot Tracking (Man hinh 26-27)

#### 5.11.1 Danh sach lo (`/inventory/lots`)

**Filter:** Thuoc/VT, kho, trang thai lo (Active/Expired/Recalled/Depleted), han dung.

**Data Table:**

| Cot | Mo ta |
|-----|-------|
| Lot number | Ma lo (mono font) |
| Thuoc/VT | Ten thuoc |
| NSX | Ngay san xuat |
| Han dung | dd/MM/yyyy + ExpiryWarningBadge |
| NCC | Ten NCC |
| So dang ky | So dang ky thuoc |
| Ton kho | So luong con lai |
| Trang thai | Active / Expired / Recalled / Depleted |
| Hanh dong | Xem chi tiet, Thu hoi lo |

#### 5.11.2 Chi tiet lo — Truy xuat (`/inventory/lots/:id`)

```
+------------------------------------------------------------------+
| THONG TIN LO                                                     |
| +--------------------------------------------------------------+ |
| | Lot: LOT-A001  | Thuoc: Paracetamol 500mg                    | |
| | NSX: 01/01/2026 | Han dung: 15/09/2027 | Trang thai: Active  | |
| | NCC: Cty Duoc Hau Giang  | So DK: VD-12345-16               | |
| | NHA SAN XUAT: Domesco                                          | |
| +--------------------------------------------------------------+ |
|                                                                   |
| TRUY XUAT LO (Lot Traceability)                                 |
| +--------------------------------------------------------------+ |
| | [Timeline truc quan]                                          | |
| |                                                                | |
| | NHAP KHO (nguon goc)                                          | |
| | 15/01/2026 — PN-2601-0003 — NCC: Hau Giang — SL: 5000 vien  | |
| |     ↓                                                          | |
| | XUAT KHO (phan phoi)                                          | |
| | 20/01/2026 — PX-2601-0010 — Kho NT Ngoai tru — SL: 2000     | |
| | 25/01/2026 — PX-2601-0018 — Kho NT Noi tru — SL: 500        | |
| | 01/02/2026 — PX-2602-0005 — Cap phat BN: Nguyen Van A — 30  | |
| | 05/02/2026 — PX-2602-0012 — Cap phat BN: Tran Thi B — 20    | |
| |     ↓                                                          | |
| | TON KHO HIEN TAI                                               | |
| | Kho chinh: 2000 | NT Ngoai tru: 450 | NT Noi tru: 0          | |
| +--------------------------------------------------------------+ |
|                                                                   |
| [Thu hoi lo] [Xuat bao cao truy xuat]                            |
+------------------------------------------------------------------+
```

**Thu hoi lo (Lot Recall):**
- Click "Thu hoi lo" → dialog xac nhan voi ly do
- He thong:
  - Danh dau lo is_recalled = true
  - Liet ke tat ca benh nhan da nhan thuoc tu lo nay
  - Gui notification cho cac khoa lien quan
  - Chan xuat kho tu lo nay
  - Tao bao cao thu hoi

---

### 5.12 Stock Movement History

Man hinh xem lich su toan bo giao dich nhap/xuat/chuyen/dieu chinh. Truy cap tu nhieu noi:
- Dashboard > "Giao dich gan day" > "Xem tat ca"
- Chi tiet thuoc > Tab "Lich su"
- Bao cao > "Lich su giao dich"

**Filter:** Kho, loai giao dich, thuoc/VT, khoang thoi gian, nguoi thuc hien.

**Data Table:**

| Cot | Mo ta |
|-----|-------|
| Thoi gian | dd/MM/yyyy HH:mm:ss |
| Loai | Badge mau: Nhap (xanh), Xuat (cam), Chuyen (tim), Dieu chinh (+) (xanh la), Dieu chinh (-) (do) |
| Ma phieu | Link den phieu goc |
| Thuoc/VT | Ten + ma |
| Lo | Lot number |
| So luong | +500 (xanh) hoac -30 (do) |
| Don gia | VND |
| Kho | Ten kho |
| Nguoi thuc hien | Ten user |
| Ghi chu | Noi dung ghi chu |

---

## 6. Component Specifications

### 6.1 StockLevelIndicator

**Muc dich**: Hien thi truc quan muc ton kho cua 1 thuoc/VT so voi reorder point va max stock.

**Visual Design:**

```
Variant A — Progress Bar (dung trong table):
+----------------------------------------+
| [=========>          ] 65%  1300/2000   |
+----------------------------------------+
Mau bar thay doi theo muc:
- Xanh la: >= reorder point
- Cam: < reorder point, > safety stock
- Do: <= safety stock
- Den: = 0

Variant B — Badge (dung trong card, compact):
[Du hang]     — badge xanh la, icon CheckCircle
[Ton thap]    — badge cam, icon AlertTriangle
[Gan het]     — badge do, icon AlertOctagon
[Het hang]    — badge den, icon XCircle
[Vuot muc]    — badge tim, icon ArrowUpCircle
```

**Props (React component):**

```typescript
interface StockLevelIndicatorProps {
  currentStock: number;
  reorderPoint: number;
  safetyStock: number;
  maxStock: number;
  unit: string;                    // "vien", "hop", "chai"
  variant: 'bar' | 'badge';       // hien thi dang bar hoac badge
  showLabel?: boolean;             // hien thi text label
  showNumbers?: boolean;           // hien thi so lieu
  size?: 'sm' | 'md' | 'lg';
}
```

**States:**
- Default: hien thi bar/badge binh thuong
- Hover (variant bar): tooltip hien thi chi tiet (Ton: X, Reorder: Y, Max: Z)
- Loading: skeleton pulse
- Error: icon loi + "Khong the tai du lieu"

**Accessibility:**
- aria-label: "Muc ton kho: 1300 tren 2000 don vi, trang thai du hang"
- aria-valuenow, aria-valuemin, aria-valuemax cho progress bar
- Mau sac kem text label (khong chi dua vao mau)

---

### 6.2 ExpiryWarningBadge

**Muc dich**: Hien thi trang thai han dung cua lo thuoc/VT.

**Visual Design:**

```
[HET HAN]        — badge do dam, icon XOctagon, text "Het han"
[Con 15 ngay]     — badge do, icon AlertOctagon, text "Con 15 ngay"
[Con 45 ngay]     — badge cam, icon AlertTriangle, text "Con 45 ngay"
[Con 120 ngay]    — badge vang, icon Clock, text "Con 120 ngay"
[Con 8 thang]     — badge xanh, icon CheckCircle, text "Con 8 thang"
```

**Props:**

```typescript
interface ExpiryWarningBadgeProps {
  expiryDate: Date;
  thresholds?: {
    critical: number;    // mac dinh 30 ngay
    warning: number;     // mac dinh 90 ngay
    notice: number;      // mac dinh 180 ngay
  };
  showDaysRemaining?: boolean;  // hien thi "Con X ngay"
  showDate?: boolean;           // hien thi dd/MM/yyyy
  size?: 'sm' | 'md';
}
```

**Logic tinh toan:**
- days = expiryDate - today (tinh bang ngay)
- days < 0: HET HAN (expired)
- days <= critical (30): SAP HET HAN (critical)
- days <= warning (90): GAN HET HAN (warning)
- days <= notice (180): CANH BAO SOM (notice)
- days > notice: BINH THUONG (ok)

**Accessibility:**
- aria-label: "Han dung: 15/09/2027, con 540 ngay, trang thai binh thuong"
- Role: status

---

### 6.3 MovementForm (Composite Component)

**Muc dich**: Form chung cho phieu nhap/xuat/chuyen kho. Dung chung cau truc, khac biet o loai va truong bat buoc.

**Cau truc:**

```
MovementForm
├── MovementHeader          // Thong tin chung (kho, NCC, loai, ngay...)
├── MovementLineItems       // Table chi tiet dong
│   ├── BarcodeScanInput    // O scan barcode
│   ├── ItemSearchInput     // O tim kiem thuoc/VT
│   └── MovementLineRow[]   // Tung dong chi tiet
│       ├── ItemInfo        // Ten thuoc, ma
│       ├── LotSelector     // Chon lo (FEFO tu dong cho xuat)
│       ├── QuantityInput   // So luong
│       ├── PriceInput      // Don gia (nhap kho)
│       └── LineActions     // Xoa dong, ghi chu
├── MovementSummary         // Tong ket (so dong, so luong, tong tien)
└── MovementActions         // Nut: Luu nhap, Gui duyet, Huy
```

**Shared behaviors:**
- Tab order: field 1 → field 2 → ... → Enter (them dong moi)
- Ctrl+Z: Undo dong vua xoa
- Auto-save draft moi 30 giay (local storage backup)
- Form dirty check: canh bao khi navigate khoi trang chua luu
- Responsive: table chuyen thanh card layout tren tablet

---

### 6.4 BatchTracker

**Muc dich**: Hien thi truc quan hanh trinh cua 1 lo thuoc tu nhap kho den cap phat.

**Visual Design**: Timeline doc (vertical timeline) voi cac node:

```
[Node type] — [Thoi gian] — [Mo ta] — [So luong] — [Link phieu]

● NHAP KHO — 15/01/2026 — PN-2601-0003 — +5000 vien — NCC: Hau Giang
│
├─● CHUYEN KHO — 20/01/2026 — CK-2601-001 — -2000 → NT Ngoai tru
│
├─● XUAT KHO — 01/02/2026 — PX-2602-005 — -30 → BN: Nguyen Van A
│
├─● XUAT KHO — 05/02/2026 — PX-2602-012 — -20 → BN: Tran Thi B
│
└─ TON HIEN TAI: 2450 vien (tai Kho chinh)
```

**Node colors:**
- Nhap kho: xanh duong (--movement-receipt)
- Xuat kho: cam (--movement-issue)
- Chuyen kho: tim (--movement-transfer)
- Dieu chinh: xanh la (+) hoac do (-)
- Ton hien tai: xanh la (--stock-sufficient)

**Props:**

```typescript
interface BatchTrackerProps {
  lotId: string;
  transactions: StockTransaction[];
  currentStock: {
    warehouseId: string;
    warehouseName: string;
    quantity: number;
  }[];
  showPatientLinks?: boolean;  // Hien thi ten BN (can quyen PHI)
}
```

---

### 6.5 SupplierCard

**Muc dich**: Card hien thi thong tin tom tat NCC, dung trong danh sach va khi chon NCC trong form.

**Visual Design:**

```
+------------------------------------------+
| [Building icon]  Cty Duoc Hau Giang      |
|                  MST: 1234567890          |
|                  SDT: 028-1234-5678       |
+------------------------------------------+
| Hop dong: HD-2025-001 (con 45 ngay) [!]  |
| Rating: ★★★★☆ (4.2/5)                   |
| Tong GD 12 thang: 1.2 ty VND             |
+------------------------------------------+
| [Xem chi tiet]  [Tao PO]                 |
+------------------------------------------+
```

**States:**
- Default: border neutral-200
- Hover: shadow-md, border primary-300
- Selected (trong form chon NCC): border primary-500, background primary-50
- Hop dong sap het: canh bao vang goc phai

---

### 6.6 StockChart

**Muc dich**: Bieu do xu huong ton kho cua 1 thuoc/VT theo thoi gian.

**Visual Design:** Line chart voi:
- Truc X: Thoi gian (ngay/tuan/thang — toggle)
- Truc Y: So luong
- Duong chinh: So luong ton kho (xanh duong)
- Duong ngang: Reorder point (cam, dashed)
- Duong ngang: Safety stock (do, dashed)
- Duong ngang: Max stock (tim, dashed)
- Vung to mau: duoi reorder point (cam nhat), duoi safety stock (do nhat)
- Tooltip: ngay, so luong, su kien (nhap/xuat)

**Time range selector:** 7 ngay, 30 ngay, 90 ngay, 6 thang, 1 nam.

**Props:**

```typescript
interface StockChartProps {
  itemId: string;
  warehouseId?: string;  // null = tat ca kho
  timeRange: '7d' | '30d' | '90d' | '6m' | '1y';
  reorderPoint: number;
  safetyStock: number;
  maxStock: number;
  data: {
    date: string;
    quantity: number;
    event?: string;      // "Nhap 500 tu NCC Hau Giang"
  }[];
}
```

**Implementation:** Su dung Recharts (shadcn/ui chart component), responsive, animation on load.

---

## 7. Interaction Patterns

### 7.1 Inventory Workflow — Luong chinh

```
[Phat hien ton thap]
       │
       ▼
[Goi y dat hang] ──────── tu dong hoac thu cong
       │
       ▼
[Tao PO] → [Gui duyet] → [Truong khoa Duoc duyet] → [Gui NCC]
       │
       ▼
[NCC giao hang]
       │
       ▼
[Thu kho nhan hang] → [Scan barcode] → [Tao phieu nhap kho]
       │                                       │
       ▼                                       ▼
[Doi chieu PO vs thuc nhan]            [Gui duyet phieu nhap]
       │                                       │
       ▼                                       ▼
[Ghi nhan chenh lech (neu co)]         [Truong khoa Duoc duyet]
                                               │
                                               ▼
                                       [Cap nhat ton kho]
                                               │
                                               ▼
                                       [Luu tru tai kho]
                                               │
                                               ▼
[Bac si ke don] → [Don thuoc] → [Duoc si cap phat]
                                       │
                                       ▼
                               [Tao phieu xuat (tu dong FEFO)]
                                       │
                                       ▼
                               [Giam ton kho nha thuoc]
                                       │
                                       ▼
                               [Ton thap → Vong lap lai]
```

### 7.2 Barcode Scanning Flow

**Thiet bi ho tro:**
1. May scan barcode cam tay (USB/Bluetooth) — pho bien nhat trong y te
2. Camera thiet bi (tablet/mobile) — fallback khi khong co scanner

**Interaction:**

1. User nhan `F2` hoac click icon scan → focus vao hidden input field
2. Scanner cam tay: tu dong "type" ky tu barcode vao field → trigger search
3. Camera: mo camera overlay, user dua barcode vao vung nhan dien
4. He thong decode barcode:
   - EAN-13 / Code128: tim ma thuoc trong danh muc → dien thong tin co ban
   - GS1 DataMatrix: decode GTIN (01) + Lot (10) + Expiry (17) → dien day du thong tin
5. Neu tim thay: tu dong them dong vao form, focus sang truong tiep theo (so luong)
6. Neu khong tim thay: toast canh bao "Khong tim thay thuoc voi barcode: XXXX", focus o tim kiem thu cong

**Barcode trong kiem ke:**
- Scan → tim dong trong danh sach kiem ke → highlight dong → focus o nhap so luong thuc te
- Scan lien tuc: moi lan scan = +1 vao so luong (dem mode)
- Toggle giua "Tim kiem" mode va "Dem" mode

**In nhan barcode:**
- Chuc nang phu: in nhan barcode/QR cho thuoc/VT khong co san ma vach
- Template: ma barcode (Code128), ten thuoc, lo, han dung, kho
- In hang loat: chon nhieu thuoc → chon template → preview → in

### 7.3 Batch Operations (Thao tac hang loat)

**Ap dung cho:** danh sach ton kho, danh sach phieu, danh sach lot, danh sach NCC.

**Flow:**
1. User check checkbox tren tung dong (hoac "Chon tat ca" header checkbox)
2. Floating action bar xuat hien o cuoi man hinh:
```
+------------------------------------------------------------------+
| Da chon: 5 muc    [Xuat bao cao] [Tao PO] [In nhan] [Huy chon] |
+------------------------------------------------------------------+
```
3. Click action → confirm dialog → thuc hien
4. Progress indicator neu thao tac mat thoi gian
5. Ket qua: toast thanh cong hoac dialog bao loi tu tung muc

### 7.4 Approval Workflow (Quy trinh phe duyet)

Ap dung cho phieu nhap kho, xuat kho, chuyen kho, PO, dieu chinh.

**Tren form phieu:**
- StatusBadge o header thay doi theo trang thai
- Timeline phe duyet hien thi o phan tren: ai tao, ai duyet, khi nao

**Tren danh sach:**
- Phieu "Cho duyet" co dot mau vang truoc ma phieu
- Filter "Cho toi duyet" de loc phieu can minh phe duyet

**Notification:**
- Khi phieu gui duyet: notification in-app + email den nguoi co quyen duyet
- Khi phieu duoc duyet/tu choi: notification den nguoi tao

**Quick Approve (duyet nhanh):**
- Truong khoa Duoc co the duyet truc tiep tu danh sach (khong can mo chi tiet)
- Click "Duyet" tren dong → dialog xac nhan → nhap ghi chu (tuy chon) → Xac nhan
- Bulk approve: chon nhieu phieu → "Duyet tat ca" → dialog xac nhan

### 7.5 Search & Filter Pattern

**Global Search trong module (Ctrl+K):**
- Command palette hien thi khi nhan Ctrl+K trong module Inventory
- Tim kiem: ten thuoc, ma thuoc, barcode, ma phieu, ten NCC, lot number
- Ket qua nhom theo loai: Thuoc/VT, Phieu, NCC, Lo
- Click ket qua → navigate den man hinh tuong ung

**Filter Bar Pattern (chung cho moi danh sach):**
- Filter o tren table, layout ngang
- Nut "Loc nang cao" mo panel voi nhieu tieu chi hon
- Applied filters hien thi dang chips duoi filter bar: "Kho: Kho chinh × | Trang thai: Ton thap ×"
- Nut "Xoa bo loc" de reset tat ca
- Filter state luu vao URL params (co the bookmark, share)
- Debounce 300ms cho text search

### 7.6 Print Pattern

Tat ca phieu (nhap/xuat/chuyen/PO/kiem ke/dieu chinh) co chuc nang in:

1. Click "In phieu" → mo tab moi voi preview PDF
2. PDF tao tu server (API endpoint `/print`)
3. Template theo mau quy dinh Bo Y te
4. Thong tin bat buoc tren phieu in: ten benh vien (tenant), ma phieu, ngay, nguoi tao, nguoi duyet, chi tiet dong, tong cong, chu ky
5. Nut "Tai PDF" va "In truc tiep" tren preview

---

## 8. Alert System

### 8.1 Low Stock Alerts

| Muc do | Dieu kien | Hien thi | Hanh dong |
|--------|-----------|----------|-----------|
| Het hang | quantity_available = 0 | Banner do o dau dashboard + notification | Tao PO khan |
| Rat thap | quantity_available <= safety_stock | Banner do nhat + notification | Tao PO |
| Thap | quantity_available <= reorder_point | Banner cam + notification | Goi y dat hang |
| Vuot muc | quantity_on_hand > max_stock | Banner tim (chi khi nhap kho) | Canh bao, khong chan |

**Trigger:** Sau moi giao dich xuat kho (realtime) + job chay hang ngay (daily check).

**Notification channels:**
- In-app: bell icon badge + alert list
- Email: gui cho nguoi phu trach kho va Truong khoa Duoc
- Dashboard widget: cap nhat realtime

**Dismiss behavior:**
- Alert "Het hang" va "Rat thap": khong tu dong dismiss, phai co hanh dong (tao PO hoac dismiss thu cong voi ly do)
- Alert "Thap": tu dong dismiss khi ton ve tren reorder point
- Alert "Vuot muc": dismiss sau khi acknowledge

### 8.2 Expiry Alerts

| Muc do | Dieu kien | Hien thi | Hanh dong |
|--------|-----------|----------|-----------|
| Da het han | expiry_date < today | Banner do + block xuat | Huy hoac tra NCC |
| Sap het han | expiry_date trong 30 ngay | Banner do nhat + notification | Uu tien xuat, chuyen dung |
| Gan het han | expiry_date trong 90 ngay | Banner cam + notification | Lap ke hoach xu ly |
| Canh bao som | expiry_date trong 180 ngay | Danh sach tren dashboard | Theo doi |

**Trigger:** Scheduled job chay moi 6:00 sang hang ngay.

**Dac biet:**
- Thuoc da het han: tu dong chuyen trang thai lot = EXPIRED, khong cho xuat
- FEFO enforcement: khi xuat kho, he thong tu dong chon lo gan het han nhat — nguoi dung khong can nho

### 8.3 Purchase Order Alerts

| Muc do | Dieu kien | Hien thi |
|--------|-----------|----------|
| PO qua han giao | expected_delivery_date < today va status = SENT | Banner cam tren PO list |
| Hop dong NCC sap het | contract.end_date trong 30 ngay | Notification + danh sach NCC |
| PO cho duyet lau | PO status = SUBMITTED > 3 ngay | Notification nhac Truong khoa |

### 8.4 Alert Design — Visual Treatment

Moi alert tren dashboard hien thi dang card voi cau truc:

```
+------------------------------------------------------------------+
| [Icon] [Muc do badge]                              [Thoi gian]   |
| Noi dung canh bao ngan gon (1 dong)                              |
| Chi tiet: ten thuoc, so luong, kho                                |
| [Action button 1] [Action button 2]        [Dismiss voi ly do]  |
+------------------------------------------------------------------+
```

- Left border 4px mau theo muc do
- Background mau nhat theo muc do
- Icon theo muc do (AlertTriangle, AlertOctagon, XCircle, Clock)
- Action buttons: "Tao PO", "Xem chi tiet", "Yeu cau cap phat", "Huy lo"
- Dismiss: yeu cau ly do cho alert muc Critical va Urgent

---

## 9. Barcode/QR Integration

### 9.1 Barcode Standards ho tro

| Standard | Dung cho | Mo ta |
|----------|----------|-------|
| EAN-13 | Ma thuoc thuong mai | 13 chu so, ma thuoc quoc te |
| Code 128 | Ma noi bo | Ma thuoc/VT noi bo benh vien |
| GS1 DataMatrix | Duoc pham quoc te | Chua GTIN (01) + Lot (10) + Expiry (17) + Serial (21) |
| QR Code | Ma tong hop | Chua nhieu thong tin: ma thuoc, ten, lo, han dung |

### 9.2 Scan UI Component

```
+------------------------------------------+
| [Barcode icon]  Scan barcode         [X] |
+------------------------------------------+
| Mode: ( ) Scanner cam tay  ( ) Camera    |
+------------------------------------------+
|                                           |
| (Scanner mode)                            |
| O nhap tu dong (hidden, auto-focus)       |
| "Dua barcode vao may scan..."             |
|                                           |
| (Camera mode)                             |
| +---------------------------------------+|
| |                                       ||
| |        [Camera viewfinder]            ||
| |        Dua ma vach vao khung          ||
| |                                       ||
| +---------------------------------------+|
|                                           |
| Ket qua scan: T001 — Paracetamol 500mg   |
| Lo: LOT-A001 | HSD: 15/09/2027           |
+------------------------------------------+
| [Them vao form]              [Scan tiep]  |
+------------------------------------------+
```

**Camera scan:**
- Su dung thu vien: `html5-qrcode` hoac `zxing-js`
- Viewfinder voi khung nhan dien (rectangle overlay)
- Feedback khi scan thanh cong: beep sound + vibrate (mobile) + green flash
- Auto-close sau khi scan thanh cong (configurable)

**Scanner cam tay:**
- Khong can UI dac biet — scanner "type" ky tu vao hidden input
- Phat hien scan: chuoi ky tu dai nhap nhanh (< 100ms giua cac ky tu) + ky tu ket thuc (Enter)
- Xu ly: decode → tim thuoc → tu dong dien form

### 9.3 In nhan Barcode

**Khi nao can in:**
- Thuoc/VT nhap kho khong co san barcode
- Can in nhan cho kho noi bo
- In nhan cho tung lo/batch

**Template nhan:**

```
+---------------------------+
| [|||||||||||||||||||||||]  |
|  T001-LOT-A001            |
|---------------------------+
| Paracetamol 500mg         |
| Lo: LOT-A001              |
| HSD: 15/09/2027           |
| Kho: Kho chinh            |
+---------------------------+
Kich thuoc: 50x30mm (mac dinh, cau hinh duoc)
```

**Flow in:**
1. Chon thuoc/VT (1 hoac nhieu)
2. Chon template nhan
3. Nhap so luong nhan moi loai
4. Preview
5. In (may in nhan chuyen dung hoac may in thuong)

---

## 10. Responsive & Accessibility

### 10.1 Responsive Strategy

Module Ton kho la **desktop-primary** vi:
- Thu kho va duoc si lam viec chu yeu tai workstation co dinh
- Form nhap/xuat kho phuc tap can man hinh rong
- Data table nhieu cot can khong gian

| Breakpoint | Layout | Dac diem |
|------------|--------|----------|
| Desktop (>=1280px) | Full layout | Table day du cot, side panel, multi-column forms |
| Tablet (768-1279px) | Simplified | Table giam cot (an cot phu), form 1 cot, cards thay table cho dashboard |
| Mobile (320-767px) | Essential only | Dashboard KPI cards, xem ton kho co ban, xem canh bao, duyet phieu (khong tao phieu) |

**Desktop (>=1280px):**
- Table day du tat ca cot
- Slide-over panel cho chi tiet (khong navigate)
- Dashboard grid 4 cot
- Form 2 cot cho header, table cho chi tiet dong

**Tablet (768-1279px):**
- Table giam cot: an Don gia, Gia tri ton, So lo; hien thi trong expandable row
- Dashboard grid 2 cot
- Form 1 cot
- Kiem ke: form nhap ket qua toi uu cho tablet (input lon, touch friendly)
- Scan barcode qua camera tablet

**Mobile (320-767px):**
- Dashboard: 4 KPI cards (1 cot), bieu do full width, table chuyen card layout
- Ton kho: card list (ten thuoc, ton, trang thai) thay vi table
- Khong ho tro tao phieu (form qua phuc tap cho mobile)
- Ho tro: xem ton kho, xem canh bao, duyet phieu (simple approve/reject), scan barcode

### 10.2 WCAG 2.1 AA Compliance

#### Color Contrast
- Tat ca text-on-background dat contrast ratio >= 4.5:1
- Large text (>= 18px bold hoac >= 24px) dat >= 3:1
- StockLevelIndicator: mau bar + text label (khong chi mau)
- ExpiryWarningBadge: icon + text + mau (triple redundancy)

#### Keyboard Navigation
- Tab order logic tu trai sang phai, tren xuong duoi
- Focus ring 2px primary-500 tren moi interactive element
- Skip links o dau trang: "Chuyen den noi dung chinh"
- Escape dong modal/dialog/slide-over
- Arrow keys navigate trong table rows
- Enter hoac Space activate button/link

**Keyboard shortcuts toan module:**

| Phim tat | Hanh dong |
|----------|-----------|
| Ctrl+K | Tim kiem nhanh (command palette) |
| Ctrl+N | Tao phieu moi (context-aware: dang o tab nao tao phieu do) |
| F2 | Focus vao scan barcode input |
| Ctrl+P | In phieu hien tai |
| Ctrl+S | Luu nhap (Draft) |
| Ctrl+Enter | Gui duyet |
| Ctrl+D | Mo dashboard |
| Escape | Dong dialog/panel/dropdown |

#### Screen Reader
- Tat ca table co proper `<thead>`, `<th scope="col">`, `<th scope="row">`
- StockLevelIndicator: `aria-label` mo ta trang thai bang text
- ExpiryWarningBadge: `aria-label` mo ta han dung va so ngay con lai
- StatusBadge: `role="status"` + `aria-label`
- Form fields: `<label>` lien ket voi `htmlFor` hoac `aria-labelledby`
- Error messages: `aria-describedby` lien ket voi input, `role="alert"` cho loi moi
- Loading states: `aria-busy="true"` + `aria-live="polite"` cho async content
- Bieu do: `aria-label` tom tat noi dung bieu do + bang du lieu thay the (hidden, accessible)

#### Touch Targets
- Tat ca button, link, icon button: min 44x44px touch target
- Table row actions: icon button 44x44px (click area lon hon visual)
- Checkbox trong table: 44x44px click area
- Quan trong cho kiem ke tren tablet: input fields va buttons du lon de thao tac nhanh

#### Reduced Motion
- Tat ca animation ton trong `prefers-reduced-motion: reduce`
- Chart animation: tat khi reduced motion
- Transitions: giam ve 0.01ms

#### Text Scaling
- Layout khong bi vo khi zoom 200%
- Table responsive khi text lon hon (horizontal scroll thay vi cut text)
- Dashboard cards stack thanh 1 cot khi text scaling lon

---

## 11. Vietnamese Localization

### 11.1 Thuat ngu kho duoc

| Tieng Anh | Tieng Viet | Viet tat | Su dung tai |
|------------|------------|----------|-------------|
| Inventory | Ton kho | TK | Menu, breadcrumb |
| Warehouse | Kho | — | Filter, form |
| Main Warehouse | Kho chinh | KC | Dropdown, badge |
| Pharmacy Store | Kho nha thuoc | KNT | Dropdown, badge |
| Department Store | Kho khoa | KK | Dropdown, badge |
| Emergency Store | Kho cap cuu | KCC | Dropdown, badge |
| Stock Receipt | Phieu nhap kho | PN | Ma phieu |
| Stock Issue | Phieu xuat kho | PX | Ma phieu |
| Stock Transfer | Phieu chuyen kho | CK | Ma phieu |
| Purchase Order | Don dat hang | PO | Ma phieu |
| Stock Adjustment | Phieu dieu chinh | DC | Ma phieu |
| Stocktake | Kiem ke | KK | Ma dot |
| Lot / Batch | Lo | — | Truong form |
| Expiry Date | Han dung / Han su dung | HSD | Truong form, badge |
| Manufacture Date | Ngay san xuat | NSX | Truong form |
| Reorder Point | Muc dat lai | — | Cai dat |
| Safety Stock | Ton an toan | — | Cai dat |
| Maximum Stock | Ton toi da | — | Cai dat |
| FEFO | Xuat truoc het han truoc | FEFO | Tooltip, help text |
| FIFO | Nhap truoc xuat truoc | FIFO | Cai dat dinh gia |
| Weighted Average Cost | Binh quan gia quyen | BQ | Cai dat dinh gia |
| Supplier | Nha cung cap | NCC | Menu, form |
| Generic Name | Ten goc / Hoat chat | — | Danh muc thuoc |
| Brand Name | Ten thuong mai | — | Danh muc thuoc |
| Drug | Thuoc | — | Phan loai |
| Medical Supply | Vat tu y te | VTYT | Phan loai |
| Consumable | Vat tu tieu hao | — | Phan loai |
| Barcode | Ma vach | — | Truong form |
| Goods In Transit | Hang dang chuyen | — | Trang thai |
| Dead Stock | Hang ton dong | — | Bao cao |
| ABC Analysis | Phan tich ABC | — | Bao cao |
| VEN Analysis | Phan tich VEN | — | Bao cao |
| Inventory Turnover | Vong quay ton kho | — | Bao cao |
| Lot Recall | Thu hoi lo | — | An toan duoc |

### 11.2 Don vi do luong

| Don vi | Viet tat | Ap dung cho |
|--------|----------|-------------|
| Vien | v | Thuoc vien nen, vien nang |
| Vi | vi | Vi thuoc |
| Hop | hop | Hop thuoc (100 vien, 50 vien...) |
| Chai | chai | Thuoc nuoc, dung dich |
| Lo | lo | Lo tiem, lo thuoc tiem |
| Ong | ong | Ong tiem, ong thuoc |
| Goi | goi | Goi thuoc bot, goi vat tu |
| Cuon | cuon | Bang keo, gac cuon |
| Cai | cai | Bom tiem, gang tay (doi), kim tiem |
| Doi | doi | Gang tay |
| Bo | bo | Bo dung cu phau thuat, bo truyen dich |
| Tui | tui | Tui mau, tui dung dich |
| ml | ml | The tich thuoc nuoc |
| mg | mg | Ham luong thuoc |

**Quy doi don vi:**
- Hien thi don vi quy doi trong ngoac: "500 vien (5 hop)"
- Form nhap: chon don vi nhap (hop) → he thong tu dong tinh ra don vi co ban (vien)
- Cong thuc: 1 hop = X vien (cau hinh trong danh muc thuoc)

### 11.3 Dinh dang so va ngay gio

| Loai | Format | Vi du |
|------|--------|-------|
| So luong | #.##0 (dau cham ngan, khong thap phan) | 1.250, 85, 10.000 |
| Tien VND | #.##0 d (hoac #.##0 VND) | 12.500 d, 1.250.000 d |
| Ngay | dd/MM/yyyy | 17/03/2026 |
| Ngay gio | dd/MM/yyyy HH:mm | 17/03/2026 14:30 |
| Phan tram | #0,00% (dau phay thap phan) | 2,35%, -1,67% |

**Ghi chu:** Tieng Viet dung dau cham (.) lam phan cach hang ngan va dau phay (,) lam phan cach thap phan. Day la nguoc voi tieng Anh. He thong phai tuan theo locale vi-VN.

### 11.4 i18n Implementation

Su dung `next-intl` theo CLAUDE.md:

```
/messages
  /vi
    inventory.json       // Tat ca chuoi tieng Viet cua module Inventory
  /en
    inventory.json       // Ban tieng Anh
```

Cau truc key:

```json
{
  "inventory": {
    "nav": {
      "dashboard": "Dashboard",
      "stock": "Ton kho",
      "receipts": "Nhap kho",
      "issues": "Xuat kho",
      "transfers": "Chuyen kho",
      "stocktakes": "Kiem ke",
      "purchaseOrders": "Dat hang",
      "suppliers": "Nha cung cap",
      "reports": "Bao cao"
    },
    "stock": {
      "title": "Danh sach ton kho",
      "levels": {
        "sufficient": "Du hang",
        "low": "Ton thap",
        "critical": "Gan het",
        "outOfStock": "Het hang",
        "overstock": "Vuot muc"
      }
    },
    "expiry": {
      "expired": "Da het han",
      "critical": "Sap het han",
      "warning": "Gan het han",
      "notice": "Canh bao som",
      "ok": "Con han"
    },
    "receipt": {
      "title": "Phieu nhap kho",
      "create": "Tao phieu nhap kho",
      "fields": {
        "receiptNumber": "Ma phieu",
        "receiptDate": "Ngay nhap",
        "warehouse": "Kho nhap",
        "supplier": "Nha cung cap",
        "invoiceNumber": "So hoa don",
        "purchaseOrder": "Don dat hang"
      }
    }
  }
}
```

---

## 12. Usability Testing Plan

### 12.1 Test Scenarios

| # | Scenario | Persona | Task | Success Criteria |
|---|----------|---------|------|------------------|
| 1 | Nhap kho tu NCC | Thu kho | Tao phieu nhap kho 5 dong, scan barcode, luu va gui duyet | Hoan thanh < 3 phut, 0 loi nhap lieu |
| 2 | Xuat kho cap phat | Duoc si | Xuat 3 loai thuoc tu don thuoc, kiem tra FEFO | Hoan thanh < 2 phut, lo chon dung FEFO |
| 3 | Tim thuoc ton thap | Truong khoa Duoc | Tu dashboard, tim danh sach thuoc duoi muc toi thieu | Tim duoc trong < 10 giay, 2 clicks |
| 4 | Tao PO tu goi y | Truong khoa Duoc | Xem goi y dat hang, chinh so luong, tao PO | Hoan thanh < 2 phut |
| 5 | Kiem ke blind count | Thu kho | Nhap ket qua kiem ke 20 muc bang scan barcode | Hoan thanh < 10 phut, accuracy 100% |
| 6 | Truy xuat lo | Truong khoa Duoc | Tim tat ca benh nhan da nhan thuoc tu lo LOT-X | Tim duoc trong < 30 giay |
| 7 | Xu ly thuoc het han | Duoc si | Tim thuoc het han, tao phieu huy | Hoan thanh < 2 phut |
| 8 | Duyet phieu nhanh | Truong khoa Duoc | Duyet 5 phieu nhap kho tu danh sach | Hoan thanh < 1 phut (bulk approve) |

### 12.2 Success Metrics

| Metric | Target | Phuong phap do |
|--------|--------|----------------|
| SUS Score | >= 75 (above average) | Khao sat sau testing |
| Task completion rate | >= 95% | Quan sat testing |
| Nhap kho 5 dong (scan) | < 3 phut | Do thoi gian |
| Xuat kho 3 dong | < 2 phut | Do thoi gian |
| Tim thuoc ton thap tu dashboard | < 10 giay | Do thoi gian |
| Duyet phieu (single) | < 15 giay | Do thoi gian |
| Duyet phieu (bulk 5 phieu) | < 30 giay | Do thoi gian |
| Error rate nhap lieu | < 1% | Dem loi |
| Barcode scan success rate | >= 98% | Dem scan |
| WCAG AA compliance | 100% | Kiem tra tu dong + thu cong |
| Alert override rate | < 20% | Thong ke he thong |

### 12.3 Testing Environment

- Thiet bi: Desktop workstation + may scan barcode Honeywell/Zebra + tablet Samsung
- Du lieu: 500+ thuoc, 200+ vat tu, 5 kho, 50+ NCC, 1000+ giao dich mau
- Users: 2 thu kho, 2 duoc si, 1 truong khoa duoc (thuc te hoac mo phong)
- Sessions: 60 phut/session, ghi hinh man hinh + facial expression

---

## 13. Design Handoff Notes

### 13.1 Cho Frontend Team (tag: fe-emr)

**Component library can xay dung (thu tu uu tien):**
1. StockLevelIndicator (bar + badge variants)
2. ExpiryWarningBadge
3. StatusBadge (dung chung, da co tu Module 01 — extend them trang thai kho)
4. MovementForm (composite: header + line items + summary + actions)
5. BarcodeScanInput (wrapper cho scanner cam tay + camera)
6. BatchTracker (vertical timeline)
7. SupplierCard
8. StockChart (Recharts wrapper)
9. DocumentStatusTimeline (timeline phe duyet)
10. BulkActionBar (floating bottom bar)

**shadcn/ui components su dung:**
- Table (DataTable voi sorting, filtering, pagination)
- Dialog (confirm dialogs, form dialogs)
- Sheet (slide-over panel chi tiet)
- Command (command palette Ctrl+K)
- Select, Combobox (dropdown filters)
- DatePicker, DateRangePicker
- Tabs (sub-navigation)
- Badge (trang thai, alert levels)
- Card (dashboard KPI, supplier)
- Chart (Recharts via shadcn)
- Form (React Hook Form + Zod)
- Toast (thanh cong, loi, canh bao)
- Progress (kiem ke progress)
- Tooltip

**State management (Zustand stores):**
- `useInventoryStore`: kho hien tai, filter state, selected items
- `useReceiptFormStore`: phieu nhap kho dang tao/sua (complex form state)
- `useIssueFormStore`: phieu xuat kho dang tao/sua
- `useScannerStore`: trang thai scanner (mode, ket qua scan cuoi)

**API integration (TanStack Query):**
- Realtime stock updates: WebSocket hoac polling 30s cho dashboard
- Optimistic updates cho duyet phieu
- Infinite scroll cho lich su giao dich
- Prefetch chi tiet khi hover tren ma phieu

### 13.2 Cho QA Team (tag: qa-emr)

**Accessibility test checklist:**
- [ ] Tat ca table co proper heading scope
- [ ] StockLevelIndicator doc duoc bang screen reader
- [ ] ExpiryWarningBadge doc duoc bang screen reader
- [ ] Form errors thong bao qua aria-live region
- [ ] Keyboard navigation hoat dong cho tat ca workflows
- [ ] Color contrast >= 4.5:1 cho tat ca text
- [ ] Touch targets >= 44px cho tablet mode
- [ ] Reduced motion ton trong prefers-reduced-motion
- [ ] Text scaling 200% khong lam vo layout
- [ ] Barcode scan accessible qua keyboard (F2)

**Critical flow tests:**
- [ ] FEFO enforcement: xuat kho luon chon lo gan het han nhat
- [ ] Ton kho khong am: xuat > ton bi chan
- [ ] Lo het han khong cho xuat
- [ ] Lo thu hoi khong cho xuat
- [ ] Phieu da duyet khong sua duoc
- [ ] Han dung < nguong canh bao khi nhap kho
- [ ] Chuyen kho: goods in transit duoc theo doi rieng
- [ ] Kiem ke blind count: an ton he thong dung

### 13.3 Cho BA Team (tag: ba-emr)

**UX gaps phat hien khi thiet ke:**
1. F8.12 (Dinh gia ton kho): Can lam ro khi nao user cau hinh FIFO vs WAC — chi 1 lan khi setup hay co the doi? Doi giua ky anh huong bao cao the nao?
2. F8.17 (Tich hop nha thuoc): Can lam ro flow khi nhieu nha thuoc cung het thuoc — kho chinh uu tien cap phat cho nha thuoc nao?
3. F8.15 (Kiem ke): "Dong bang giao dich khi kiem ke" (BR-8.17) — can lam ro muc do: cam hoan toan hay chi canh bao? Neu cam → anh huong cap phat thuoc cho benh nhan?
4. F8.09 (Dieu chinh): Nguong phe duyet "X trieu" — can xac dinh con so cu the cho tung loai tenant (phong kham nho vs benh vien lon)?
5. F8.14 (Barcode): Can xac nhan danh sach thiet bi barcode scanner ma benh vien Viet Nam pho bien su dung (Honeywell, Zebra, Datalogic?) de test tuong thich.

---

## 14. Dark Mode Considerations

Module Ton kho khong yeu cau dark mode o muc uu tien cao (khac voi Module 03 EMR Core dung trong ICU/phong mo). Tuy nhien, ho tro dark mode cho:

- Thu kho lam ca dem
- Consistency voi he thong tong the

**Luu y dark mode:**
- Stock level colors: dieu chinh sang hon tren nen toi
- Expiry warning colors: dieu chinh tuong tu
- Chart colors: tang do tuong phan tren nen toi
- Table row highlight: su dung mau nen toi hon thay vi sang hon
- StatusBadge: nen toi hon, text sang hon

```css
[data-theme="dark"] {
  --stock-sufficient: #22C55E;      /* Sang hon tren nen toi */
  --stock-sufficient-bg: #052E16;
  --stock-low: #FB923C;
  --stock-low-bg: #431407;
  --stock-critical: #EF4444;
  --stock-critical-bg: #450A0A;
  --stock-out: #94A3B8;
  --stock-out-bg: #1E293B;

  --expiry-expired: #EF4444;
  --expiry-expired-bg: #450A0A;
  --expiry-critical: #F87171;
  --expiry-critical-bg: #450A0A;
  --expiry-warning: #FB923C;
  --expiry-warning-bg: #431407;
  --expiry-notice: #FACC15;
  --expiry-notice-bg: #422006;
  --expiry-ok: #22C55E;
  --expiry-ok-bg: #052E16;
}
```
