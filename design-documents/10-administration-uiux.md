# Module 10: Quan tri He thong — UX Design Specification

## Lich su thay doi

| Phien ban | Ngay | Tac gia | Mo ta |
|-----------|------|---------|-------|
| 1.0 | 2026-03-17 | UX-EMR Agent | Tao tai lieu ban dau |

---

## 1. Design System — Admin-Specific Tokens

Ke thua toan bo design system chung cua EMR (xem `01-patient-administration-uiux.md` Section 1). Duoi day la cac tokens bo sung danh rieng cho giao dien quan tri he thong.

### 1.1 Admin Color Palette

```css
/* === Admin-specific semantic colors === */

/* Role Badge Colors — phan biet 8 built-in roles */
--role-doctor: #2563EB;          /* Bac si — xanh duong */
--role-doctor-bg: #EFF6FF;
--role-nurse: #16A34A;           /* Dieu duong — xanh la */
--role-nurse-bg: #F0FDF4;
--role-pharmacist: #7C3AED;      /* Duoc si — tim */
--role-pharmacist-bg: #F5F3FF;
--role-lab-tech: #EA580C;        /* Ky thuat vien XN — cam */
--role-lab-tech-bg: #FFF7ED;
--role-radiologist: #0891B2;     /* Bac si CDHA — cyan */
--role-radiologist-bg: #ECFEFF;
--role-admin: #DC2626;           /* Quan tri — do */
--role-admin-bg: #FEF2F2;
--role-manager: #CA8A04;         /* Truong khoa — vang */
--role-manager-bg: #FEFCE8;
--role-director: #1E293B;        /* Giam doc — den dam */
--role-director-bg: #F1F5F9;

/* Permission Status */
--perm-granted: #16A34A;         /* Quyen duoc cap */
--perm-granted-bg: #F0FDF4;
--perm-denied: #DC2626;          /* Quyen bi tu choi */
--perm-denied-bg: #FEF2F2;
--perm-inherited: #2563EB;       /* Quyen ke thua tu role */
--perm-inherited-bg: #EFF6FF;
--perm-custom: #7C3AED;          /* Quyen tuy chinh */
--perm-custom-bg: #F5F3FF;

/* Service Health Status */
--health-healthy: #16A34A;       /* Service hoat dong binh thuong */
--health-healthy-bg: #F0FDF4;
--health-degraded: #CA8A04;      /* Service giam hieu nang */
--health-degraded-bg: #FEFCE8;
--health-down: #DC2626;          /* Service ngung hoat dong */
--health-down-bg: #FEF2F2;
--health-unknown: #94A3B8;       /* Khong xac dinh */
--health-unknown-bg: #F8FAFC;

/* License Plan Colors */
--plan-basic: #64748B;           /* Goi Basic — xam */
--plan-basic-bg: #F8FAFC;
--plan-standard: #2563EB;        /* Goi Standard — xanh */
--plan-standard-bg: #EFF6FF;
--plan-premium: #F59E0B;         /* Goi Premium — vang gold */
--plan-premium-bg: #FFFBEB;

/* Audit Action Colors */
--audit-create: #16A34A;         /* Tao moi */
--audit-read: #2563EB;           /* Doc */
--audit-update: #CA8A04;         /* Cap nhat */
--audit-delete: #DC2626;         /* Xoa */
--audit-login: #7C3AED;          /* Dang nhap */
--audit-logout: #94A3B8;         /* Dang xuat */
--audit-config: #0891B2;         /* Thay doi cau hinh */
--audit-denied: #DC2626;         /* Bi tu choi quyen */

/* Tenant Status */
--tenant-active: #16A34A;
--tenant-active-bg: #F0FDF4;
--tenant-suspended: #CA8A04;
--tenant-suspended-bg: #FEFCE8;
--tenant-terminated: #DC2626;
--tenant-terminated-bg: #FEF2F2;

/* Config Override Indicator */
--config-default: #94A3B8;       /* Gia tri mac dinh cua platform */
--config-overridden: #7C3AED;    /* Gia tri da duoc tenant tuy chinh */
```

### 1.2 Admin-Specific Spacing & Layout

```css
/* Admin Sidebar */
--sidebar-width-collapsed: 64px;
--sidebar-width-expanded: 260px;
--sidebar-transition: 200ms ease;

/* Admin Content Area */
--admin-header-height: 64px;
--admin-breadcrumb-height: 40px;
--admin-content-padding: var(--space-6);  /* 24px */
--admin-content-max-width: 1440px;

/* DataTable */
--table-row-height: 48px;
--table-row-height-dense: 40px;
--table-header-height: 44px;
--table-cell-padding-x: var(--space-4);   /* 16px */
--table-cell-padding-y: var(--space-3);   /* 12px */

/* Permission Matrix Cell */
--matrix-cell-size: 40px;
--matrix-header-width: 240px;
```

### 1.3 Admin Typography Additions

| Muc dich | Size | Weight | Font |
|----------|------|--------|------|
| Sidebar menu item | text-sm (14px) | medium (500) | Inter |
| Sidebar section label | text-xs (12px) | semibold (600) | Inter, uppercase |
| Stat number (dashboard) | text-3xl (30px) | bold (700) | Inter |
| Stat label | text-sm (14px) | normal (400) | Inter |
| Config key | text-sm (14px) | medium (500) | JetBrains Mono |
| Audit timestamp | text-xs (12px) | normal (400) | JetBrains Mono |
| Permission code | text-xs (12px) | medium (500) | JetBrains Mono |
| Badge text | text-xs (12px) | semibold (600) | Inter |

### 1.4 Admin Icons

Su dung icon set tu Lucide (tich hop san trong shadcn/ui):

| Muc dich | Icon | Ly do |
|----------|------|-------|
| Quan ly nguoi dung | `Users` | Nhan dien nhanh nhat module user management |
| Vai tro & Quyen | `Shield` | Bieu tuong bao mat/quyen truy cap |
| Nhat ky he thong | `ScrollText` | Bieu tuong log/nhat ky |
| To chuc | `Building2` | Bieu tuong benh vien/to chuc |
| Khoa phong | `Network` | Cau truc phan cap |
| Cau hinh | `Settings` | Bieu tuong universal cho settings |
| Mau bieu | `FileText` | Bieu tuong tai lieu/form |
| Danh muc goc | `Database` | Bieu tuong du lieu goc |
| Thong bao | `Bell` | Bieu tuong notification |
| Tich hop | `Plug` | Bieu tuong ket noi |
| Sao luu | `HardDrive` | Bieu tuong luu tru |
| Giam sat | `Activity` | Bieu tuong monitoring/pulse |
| Giay phep | `Key` | Bieu tuong license/key |

---

## 2. User Personas

### 2.1 Persona: Platform Operator (Super Admin)

**Demographics**
- Tuoi: 28-40
- Kinh nghiem IT: 5+ nam, chuyen ve SaaS operations
- Tech proficiency: Cao
- Thiet bi: Desktop workstation (primary), laptop

**Context su dung**
- Quan ly 10-100+ tenant (benh vien/phong kham)
- Lam viec 8-10 tieng/ngay, co the truc ngoai gio khi co su co
- Can theo doi trang thai nhieu tenant cung luc
- Xu ly incident va escalation tu Tenant Admin
- Provision tenant moi 2-5 lan/thang

**Pain Points**
- Theo doi trang thai nhieu tenant mat thoi gian neu khong co tong quan
- Provision tenant moi qua nhieu buoc thu cong
- Debug van de giua cac service (Keycloak, DB, Redis, Kafka) phuc tap
- Khong biet tenant nao sap het license cho den khi bi bao loi

**Needs**
- Dashboard tong quan toan bo he thong trong 1 man hinh
- Wizard provision tenant tu dong nhieu buoc nhat co the
- Health check realtime cua tat ca service
- Canh bao proactive truoc khi su co xay ra
- Truy cap nhanh vao tenant cu the de debug

**Design Implications**
- Dashboard thong tin day du, dense layout chap nhan duoc
- Keyboard shortcuts cho power user
- Color-coded status cho moi service va tenant
- Quick actions tu dashboard (provision, debug, restart)

### 2.2 Persona: Tenant Admin (Admin benh vien)

**Demographics**
- Tuoi: 30-50
- Kinh nghiem IT: Trung binh — co the la IT staff hoac admin van phong
- Tech proficiency: Trung binh
- Thiet bi: Desktop workstation (primary)

**Context su dung**
- Quan ly 20-500 nguoi dung tuy quy mo benh vien
- Xu ly yeu cau tao tai khoan, reset mat khau, thay doi quyen 5-15 lan/ngay
- Cau hinh he thong theo yeu cau cua ban giam doc
- Bao cao audit log khi co yeu cau kiem tra
- Xu ly van de truy cap cua nhan vien khi gap loi permission

**Pain Points**
- Nhan vien quen mat khau lien tuc, mat thoi gian reset
- Khong ro quyen nao duoc cap cho role nao — phai thu tung cai
- Cau hinh he thong nhieu tham so, khong biet tham so nao anh huong gi
- Audit log qua nhieu, kho tim thong tin can thiet

**Needs**
- User management don gian: tao, khoa, reset password nhanh
- Ma tran quyen truc quan de hieu va tuy chinh
- Cau hinh co mo ta ro rang va preview ket qua
- Audit log voi bo loc manh va ket qua tim kiem nhanh
- Bulk operations cho nhieu nguoi dung cung luc

**Design Implications**
- UI don gian, ro rang, mo ta bang tieng Viet
- Wizard/step-by-step cho cac thao tac phuc tap
- Inline help text cho moi truong cau hinh
- Confirmation dialog cho moi hanh dong nguy hiem
- Template va smart defaults de giam sai sot

### 2.3 Persona: Director (Giam doc benh vien)

**Demographics**
- Tuoi: 45-60
- Kinh nghiem IT: Thap — su dung may tinh co ban
- Tech proficiency: Thap
- Thiet bi: Desktop (tai van phong), iPad (khi hop/di chuyen)

**Context su dung**
- Xem bao cao tong quan hoat dong benh vien
- Duyet yeu cau phan quyen dac biet
- Kiem tra audit log khi co yeu cau tu co quan thanh tra
- Xem trang thai giay phep va chi phi
- Su dung 30-60 phut/ngay cho module quan tri

**Pain Points**
- Giao dien qua phuc tap, qua nhieu menu va option
- Khong biet bat dau tu dau khi can kiem tra nhat ky
- Font chu nho kho doc
- Khong hieu cac thuat ngu ky thuat

**Needs**
- Dashboard truc quan voi bieu do va so lieu tong hop
- Chi xem nhung gi can thiet (read-only cho phan lon)
- Font chu lon, contrast cao
- Ngon ngu tieng Viet, tranh thuat ngu ky thuat
- Export bao cao PDF de nop cho co quan chuc nang

**Design Implications**
- Dashboard voi card layout va so lieu lon
- Navigation don gian, giau cac menu ky thuat
- Typography lon hon cho role nay (responsive to user preferences)
- Export PDF/Excel noi bat tren moi trang bao cao
- Gioi han menu theo permission — chi hien thi nhung gi duoc phep

---

## 3. Layout Architecture

### 3.1 Admin Panel Layout — Desktop (1280px+)

```
+------------------------------------------------------------------+
| [Logo] EMR Admin     [Tenant: BV Da khoa A]  [Bell] [Avatar v]  |
+----------+---------------------------------------------------+---+
|          |  Breadcrumb: Quan tri > Nguoi dung > Danh sach    |   |
| SIDEBAR  +---------------------------------------------------+   |
|          |                                                   |   |
| [icon] Dashboard     |   MAIN CONTENT AREA                  |   |
| [icon] Nguoi dung    |                                       |   |
| [icon] Vai tro       |   - Page header + Actions             |   |
| [icon] Nhat ky       |   - Filters / Search bar              |   |
| [icon] To chuc       |   - DataTable / Form / Dashboard      |   |
| [icon] Khoa phong    |   - Pagination                        |   |
| [icon] Cau hinh      |                                       |   |
| [icon] Mau bieu      |                                       |   |
| [icon] Danh muc      |                                       |   |
| [icon] Thong bao     |                                       |   |
| [icon] Tich hop      |                                       |   |
| [icon] Sao luu       |                                       |   |
| [icon] Giam sat      |                                       |   |
| [icon] Giay phep     |                                       |   |
|          |                                                   |   |
+----------+---------------------------------------------------+---+
```

**Chi tiet layout:**

- **Top Header (64px)**: Logo ben trai, tenant name o giua (chi hien thi cho Platform Operator khi xem tenant cu the), notification bell + user avatar menu ben phai
- **Sidebar (260px expanded / 64px collapsed)**: Navigation chinh, co the collapse bang nut hamburger hoac phim tat `[`
- **Breadcrumb bar (40px)**: Duong dan vi tri hien tai, giup navigation nguoc
- **Main Content**: Padding 24px, max-width 1440px, can giua khi man hinh lon hon
- **Sticky elements**: Header va sidebar luon dinh (fixed), breadcrumb sticky khi scroll

**Sidebar behavior:**
- Default expanded tren desktop >= 1440px
- Default collapsed tren desktop 1280-1439px
- Hover tren collapsed sidebar hien tooltip ten menu
- Phan nhom menu co section divider va label (uppercase, text-xs)

**Sidebar menu groups:**

```
QUAN LY
  - Dashboard
  - Nguoi dung
  - Vai tro & Quyen

HE THONG
  - Nhat ky he thong
  - Cau hinh
  - Thong bao
  - Tich hop

TO CHUC
  - Thong tin to chuc
  - Khoa phong
  - Mau bieu
  - Danh muc goc

VAN HANH (chi Platform Operator)
  - Giam sat
  - Sao luu
  - Giay phep
```

### 3.2 Admin Panel Layout — Tablet (768px - 1279px)

- Sidebar chuyen thanh overlay drawer (mo bang nut hamburger)
- Main content chiem toan bo chieu rong
- DataTable responsive: an cot it quan trong, hien thi card view cho mobile
- Action buttons: stack theo chieu doc

### 3.3 Admin Panel Layout — Mobile (< 768px)

- Sidebar thanh bottom navigation bar voi 5 muc chinh: Dashboard, Nguoi dung, Nhat ky, Cau hinh, Menu (...)
- Menu (...) mo full-screen navigation
- DataTable chuyen sang card/list view
- Form input full-width, stack theo chieu doc

### 3.4 Platform Operator Layout

Platform Operator co giao dien rieng biet voi Tenant Admin, truy cap qua URL rieng (`platform.emr.vn`):

```
+------------------------------------------------------------------+
| [Logo] EMR Platform Admin            [Bell] [Super Admin v]      |
+----------+---------------------------------------------------+---+
|          |                                                   |   |
| SIDEBAR  |   MAIN CONTENT AREA                              |   |
|          |                                                   |   |
| Dashboard|   - Platform-level dashboard                      |   |
| Tenants  |   - Tenant management                             |   |
| Giam sat |   - System monitoring (all services)              |   |
| Sao luu  |   - Backup management (all tenants)               |   |
| License  |   - License management                            |   |
| Danh muc |   - Master data management (platform level)       |   |
| Cau hinh |   - Platform default configs                      |   |
|          |                                                   |   |
+----------+---------------------------------------------------+---+
```

**Phan biet visual giua Platform Admin va Tenant Admin:**
- Platform Admin: header mau `--color-neutral-900` (den dam), badge "PLATFORM" ben canh logo
- Tenant Admin: header mau `--color-primary-700` (xanh dam), hien thi ten tenant

Ly do: Tranh nham lan giua 2 giao dien, dac biet khi Platform Operator co the truy cap ca 2.

---

## 4. Screen Inventory

### 4.1 Danh sach man hinh va phan loai MVP

| # | Man hinh | URL Route | Vai tro truy cap | MVP | Phan loai |
|---|----------|-----------|------------------|-----|-----------|
| 1 | Admin Dashboard | `/admin` | Admin, Manager, Director | Co | Dashboard |
| 2 | Danh sach nguoi dung | `/admin/users` | Admin, Director | Co | CRUD List |
| 3 | Tao nguoi dung | `/admin/users/new` | Admin, Director | Co | Form |
| 4 | Chi tiet nguoi dung | `/admin/users/[id]` | Admin, Director | Co | Detail + Edit |
| 5 | Import nguoi dung | `/admin/users/import` | Admin | Co | Wizard |
| 6 | Danh sach vai tro | `/admin/roles` | Admin, Director | Co | CRUD List |
| 7 | Chi tiet vai tro + Permission Matrix | `/admin/roles/[id]` | Admin, Director | Co | Matrix |
| 8 | Nhat ky he thong | `/admin/audit-logs` | Admin, Manager, Director | Co | Log Viewer |
| 9 | Chi tiet audit log entry | `/admin/audit-logs/[id]` | Admin, Manager, Director | Co | Detail |
| 10 | Thong tin to chuc | `/admin/organization` | Admin, Director | Co | Form |
| 11 | Quan ly khoa phong | `/admin/departments` | Admin, Director | Co | Tree + CRUD |
| 12 | Cau hinh he thong | `/admin/settings` | Admin, Director | Co | Settings Form |
| 13 | Cau hinh he thong — theo nhom | `/admin/settings/[category]` | Admin, Director | Co | Settings Form |
| 14 | Danh sach mau bieu | `/admin/templates` | Admin | Co | CRUD List |
| 15 | Chi tiet mau bieu | `/admin/templates/[id]` | Admin | Co | Editor |
| 16 | Danh muc goc | `/admin/master-data` | Admin | Co | Tabbed List |
| 17 | Chi tiet danh muc | `/admin/master-data/[category]` | Admin | Co | CRUD List |
| 18 | Import danh muc | `/admin/master-data/[category]/import` | Admin | Co | Wizard |
| 19 | Cau hinh thong bao | `/admin/notifications` | Admin | Co | Settings Form |
| 20 | Cau hinh tich hop | `/admin/integrations` | Admin | Co | Card List |
| 21 | Chi tiet tich hop | `/admin/integrations/[id]` | Admin | Co | Form |
| 22 | Platform Dashboard | `/platform` | Platform Operator | Co | Dashboard |
| 23 | Quan ly tenant | `/platform/tenants` | Platform Operator | Co | CRUD List |
| 24 | Tao tenant moi | `/platform/tenants/new` | Platform Operator | Co | Wizard |
| 25 | Chi tiet tenant | `/platform/tenants/[id]` | Platform Operator | Co | Detail |
| 26 | Giam sat he thong | `/platform/monitoring` | Platform Operator | Co | Dashboard |
| 27 | Quan ly sao luu | `/platform/backups` | Platform Operator | Co | List + Action |
| 28 | Quan ly giay phep | `/platform/licenses` | Platform Operator | Co | CRUD List |
| 29 | Lich su dang nhap nguoi dung | `/admin/users/[id]/login-history` | Admin | Khong | List |
| 30 | Tao vai tro tuy chinh | `/admin/roles/new` | Admin | Khong | Form |
| 31 | Row-level security config | `/admin/security/row-level` | Admin | Khong | Form |
| 32 | Department-level access config | `/admin/security/department-access` | Admin | Khong | Form |
| 33 | Xuat bao cao audit log | `/admin/audit-logs/export` | Admin, Director | Khong | Form |
| 34 | Multi-facility config | `/admin/organization/facilities` | Admin | Khong | CRUD List |
| 35 | Template editor nang cao | `/admin/templates/[id]/editor` | Admin | Khong | Rich Editor |
| 36 | Anomaly detection alerts | `/platform/security/anomalies` | Platform Operator | Khong | Alert List |
| 37 | Usage metrics / Metered billing | `/platform/tenants/[id]/usage` | Platform Operator | Khong | Dashboard |

**Tong ket:** 28 man hinh MVP, 9 man hinh Post-MVP.

---

## 5. Wireframe Descriptions

### 5.1 Admin Dashboard (`/admin`)

**Muc dich:** Cung cap cai nhin tong quan ve trang thai he thong va hoat dong quan tri cho Tenant Admin, Manager, Director.

**Layout:**

```
+------------------------------------------------------------------+
| ADMIN DASHBOARD                              [Xuat bao cao PDF]  |
+------------------------------------------------------------------+
|                                                                  |
| +-- STAT CARDS (4 cot, gap 16px) ----------------------------+  |
| |                                                              |  |
| | [icon Users]    [icon Shield]   [icon Activity] [icon Bell]  |  |
| | Nguoi dung      Vai tro         Truy cap hom    Thong bao   |  |
| | 127 Active      8 roles         nay: 89         5 chua doc  |  |
| | 3 Disabled      24 permissions  users           2 quan trong |  |
| |              modified                                        |  |
| +--------------------------------------------------------------+  |
|                                                                  |
| +-- HOAT DONG GAN DAY (2/3 width) -+ +-- CANH BAO (1/3) -----+ |
| |                                    | |                        | |
| | [Timeline list]                    | | [!] License sap het   | |
| | 14:32 - Dr. Nguyen dang nhap      | |     han (28 ngay)     | |
| | 14:28 - Admin tao user moi:       | |                        | |
| |         bs.tran@bvA.vn            | | [!] 3 user bi khoa    | |
| | 14:15 - Thay doi cau hinh:        | |     do login that bai | |
| |         appointment.duration=20    | |                        | |
| | 13:50 - Backup thanh cong         | | [i] Danh muc ICD-10   | |
| | ...                                | |     co ban cap nhat   | |
| | [Xem tat ca nhat ky ->]           | |                        | |
| +------------------------------------+ +------------------------+ |
|                                                                  |
| +-- THONG KE TRUY CAP (full width) ---------------------------+ |
| |                                                              | |
| | [Bar chart: So luong dang nhap 7 ngay gan nhat]             | |
| | X-axis: Ngay | Y-axis: So luong                            | |
| | Hover tooltip: "Ngay 15/03: 89 luot dang nhap"             | |
| |                                                              | |
| +--------------------------------------------------------------+ |
+------------------------------------------------------------------+
```

**Stat Cards Detail:**
- Moi card co: icon tren cung (mau primary), so lieu lon (text-3xl, bold), label mo ta (text-sm), trend indicator (mui ten len/xuong + % so voi tuan truoc)
- Click vao card navigate den trang tuong ung
- Background: white, border-radius: --radius-lg, shadow: --shadow-sm
- Hover: shadow tang len --shadow-md, cursor pointer

**Hoat dong gan day:**
- Timeline dang danh sach, moi entry co: timestamp (mono font), icon hanh dong (color theo audit action), mo ta ngan
- Toi da 10 entry gan nhat
- Link "Xem tat ca nhat ky" navigate den `/admin/audit-logs`

**Canh bao:**
- Card rieng ben phai, highlight mau theo muc do
- Critical: vien trai 4px mau `--alert-critical`
- Warning: vien trai 4px mau `--alert-warning`
- Info: vien trai 4px mau `--alert-info`
- Click vao canh bao navigate den trang lien quan

**Director view:** Chi hien thi Stat Cards va Hoat dong gan day, an phan ky thuat.

### 5.2 Quan ly Nguoi dung — Danh sach (`/admin/users`)

**Layout:**

```
+------------------------------------------------------------------+
| Nguoi dung                    [Import Excel] [+ Tao nguoi dung]  |
+------------------------------------------------------------------+
|                                                                  |
| +-- SEARCH & FILTER BAR ------------------------------------+   |
| | [Search icon] Tim kiem theo ten, email...    [Loc] [Reset] |   |
| +------------------------------------------------------------+   |
|                                                                  |
| +-- ACTIVE FILTERS (hien thi khi co filter) ----------------+   |
| | Vai tro: [Bac si x] [Dieu duong x]  Trang thai: [Active x]|   |
| +------------------------------------------------------------+   |
|                                                                  |
| +-- DATA TABLE -----------------------------------------------+  |
| | [ ] | Avatar | Ho ten      | Email        | Vai tro    |     |  |
| |     |        |             |              |            |Khoa  |  |
| |     |        |             |              |            |phong |  |
| |     |        |             |              |            |      |  |
| | Trang thai | Ngay tao     | Hanh dong                       |  |
| +--------------------------------------------------------------+  |
| | [ ] | [AV]  | Nguyen V A  | a@bv.vn      | [Bac si]   |     |  |
| |     |       |             |              | [Truong khoa]|Noi |  |
| |     |       |             |              |            |khoa  |  |
| |     | [dot xanh] Active  | 01/03/2026   | [...] menu |      |  |
| +--------------------------------------------------------------+  |
| | [ ] | [AV]  | Tran T B    | b@bv.vn      | [Dieu duong]|     |  |
| |     |       |             |              |            |Noi   |  |
| |     |       |             |              |            |khoa  |  |
| |     | [dot xam] Disabled | 15/02/2026   | [...] menu |      |  |
| +--------------------------------------------------------------+  |
| |                                                              |  |
| | Hien thi 1-20 / 127 nguoi dung   [<] [1] [2] [3] ... [>]  |  |
| +--------------------------------------------------------------+  |
|                                                                  |
| +-- BULK ACTIONS BAR (hien khi chon checkbox) ---------------+  |
| | Da chon 3 nguoi dung: [Khoa tai khoan] [Doi khoa phong]    |  |
| |                       [Xuat Excel] [Bo chon]                |  |
| +------------------------------------------------------------+  |
+------------------------------------------------------------------+
```

**Chi tiet:**

- **Search bar:** Debounce 300ms, tim kiem theo ho ten va email. Placeholder: "Tim kiem theo ten, email..."
- **Filter panel:** Mo khi click nut "Loc", hien thi dropdown filters:
  - Vai tro: Multi-select dropdown voi 8 role badges
  - Khoa phong: Dropdown co search
  - Trang thai: Radio buttons (Tat ca / Active / Disabled / Locked)
- **DataTable columns:**
  - Checkbox (cho bulk operations)
  - Avatar + Ho ten (primary column, bold, text-base)
  - Email (text-sm, mono font)
  - Vai tro (hien thi bang badges, moi role 1 mau rieng)
  - Khoa phong (text-sm)
  - Trang thai (dot indicator + text)
  - Ngay tao (format DD/MM/YYYY)
  - Hanh dong: Dropdown menu (icon `...`) voi cac option:
    - Xem chi tiet
    - Sua thong tin
    - Doi mat khau
    - Khoa tai khoan / Mo khoa tai khoan
- **Sorting:** Click header cot de sap xep (ten, email, ngay tao, trang thai)
- **Pagination:** 20 items/trang, hien thi tong so, page numbers
- **Bulk actions bar:** Sticky bottom, hien thi khi co >= 1 checkbox duoc chon
- **Empty state:** Khi khong co ket qua tim kiem, hien thi illustration + "Khong tim thay nguoi dung phu hop" + nut "Xoa bo loc"

### 5.3 Tao Nguoi dung (`/admin/users/new`)

**Layout:**

```
+------------------------------------------------------------------+
| < Quay lai danh sach     Tao nguoi dung moi                     |
+------------------------------------------------------------------+
|                                                                  |
| +-- FORM CARD (max-width 720px, center) ---------------------+  |
| |                                                              |  |
| | THONG TIN CA NHAN                                           |  |
| | +--------------------------------------------------------+  |  |
| | | Ho va ten *            [                              ] |  |  |
| | | Email *                [                              ] |  |  |
| | | So dien thoai          [                              ] |  |  |
| | | Chuc danh              [Dropdown: Bac si CKI, CKII...] |  |  |
| | | So GPHN                [                              ] |  |  |
| | +--------------------------------------------------------+  |  |
| |                                                              |  |
| | VAI TRO *                                                    |  |
| | +--------------------------------------------------------+  |  |
| | | Chon mot hoac nhieu vai tro:                            |  |  |
| | |                                                          |  |  |
| | | [x] Bac si        [ ] Dieu duong    [ ] Duoc si         |  |  |
| | | [ ] KTV Xet nghiem [ ] BS CDHA       [ ] Quan tri       |  |  |
| | | [ ] Truong khoa    [ ] Giam doc                          |  |  |
| | |                                                          |  |  |
| | | [i] Nguoi dung se nhan quyen cua tat ca vai tro duoc    |  |  |
| | |     chon (UNION of permissions)                          |  |  |
| | +--------------------------------------------------------+  |  |
| |                                                              |  |
| | KHOA PHONG *                                                 |  |
| | +--------------------------------------------------------+  |  |
| | | Khoa phong chinh *     [Dropdown co search: Noi khoa]   |  |  |
| | | Khoa phong phu (opt)   [Multi-select: + Them khoa]      |  |  |
| | +--------------------------------------------------------+  |  |
| |                                                              |  |
| | +--------------------------------------------------------+  |  |
| | |           [Huy bo]                  [Tao tai khoan]     |  |  |
| | +--------------------------------------------------------+  |  |
| +--------------------------------------------------------------+  |
+------------------------------------------------------------------+
```

**Validation rules (Zod schema):**
- Ho ten: bat buoc, 2-255 ky tu
- Email: bat buoc, format email hop le, unique trong tenant (check realtime khi blur)
- So dien thoai: optional, format VN (10 so, bat dau 0)
- Vai tro: bat buoc chon it nhat 1
- Khoa phong: bat buoc chon it nhat 1 khoa chinh

**Interaction:**
- Nut "Tao tai khoan" disabled cho den khi form hop le
- Khi submit: hien thi loading state tren nut, disable form
- Thanh cong: Toast "Da tao tai khoan thanh cong. Email dat mat khau da duoc gui den [email]" + redirect ve danh sach
- That bai: Hien thi error message cu the (email trung, dat gioi han license...)
- Email trung: Hien thi inline error ngay khi blur khoi truong email

**Canh bao dac biet:**
- Khi chon role Admin: Hien thi warning banner "Ban dang cap quyen Quan tri vien. Nguoi dung nay se co quyen quan ly toan bo he thong."
- Khi chon role Director: Hien thi info "Nguoi dung nay se co quyen xem bao cao toan benh vien va nhat ky he thong."

### 5.4 Chi tiet Nguoi dung (`/admin/users/[id]`)

**Layout:**

```
+------------------------------------------------------------------+
| < Quay lai     Nguyen Van A                    [Khoa] [Sua]     |
+------------------------------------------------------------------+
|                                                                  |
| +-- USER HEADER CARD ----------------------------------------+  |
| |                                                              |  |
| | [Avatar 80px]  Nguyen Van A                                 |  |
| |                bs.nguyen@benhvienA.vn                       |  |
| |                [Badge: Bac si] [Badge: Truong khoa]         |  |
| |                Khoa Noi tong hop                             |  |
| |                [dot xanh] Active | Tao: 01/01/2026          |  |
| |                Dang nhap cuoi: 17/03/2026 luc 08:15         |  |
| +--------------------------------------------------------------+  |
|                                                                  |
| +-- TABS: [Thong tin] [Vai tro & Quyen] [Nhat ky] ----------+  |
|                                                                  |
| TAB: Thong tin                                                   |
| +--------------------------------------------------------------+  |
| | Ho ten:           Nguyen Van A                               |  |
| | Email:            bs.nguyen@benhvienA.vn                     |  |
| | Dien thoai:       0912 345 678                               |  |
| | Chuc danh:        Bac si chuyen khoa I - Noi tong hop        |  |
| | So GPHN:          012345/BYT                                 |  |
| | Khoa chinh:       Noi tong hop                               |  |
| | Khoa phu:         Cap cuu, ICU                               |  |
| | Trang thai:       [dot xanh] Active                          |  |
| +--------------------------------------------------------------+  |
|                                                                  |
| TAB: Vai tro & Quyen                                             |
| +--------------------------------------------------------------+  |
| | Vai tro hien tai: [Bac si x] [Truong khoa x] [+ Them]       |  |
| |                                                              |  |
| | Quyen hien hanh (Union cua tat ca roles):                    |  |
| | +-- Patient -------+  +-- Clinical ------+  +-- Admin --+   |  |
| | | [v] record:read   |  | [v] encounter:   |  | [v] audit |   |  |
| | | [v] record:create |  |     create       |  |     :read |   |  |
| | | [v] record:update |  | [v] encounter:   |  | [ ] user  |   |  |
| | | [ ] record:delete |  |     read         |  |     :manage  |  |
| | +------------------+  +------------------+  +-----------+   |  |
| | [Read-only, hien thi quyen thuc te cua user nay]             |  |
| +--------------------------------------------------------------+  |
|                                                                  |
| TAB: Nhat ky                                                     |
| +--------------------------------------------------------------+  |
| | [Audit log entries cua user nay, voi bo loc thoi gian]       |  |
| +--------------------------------------------------------------+  |
+------------------------------------------------------------------+
```

**Interaction:**
- Tab "Vai tro & Quyen" cho phep Admin them/go role truc tiep tren trang nay
- Khi go role: confirm dialog "Ban co chac chan muon go vai tro [Truong khoa] cua nguoi dung nay? Nguoi dung se mat quyen: [list quyen]"
- Nut "Khoa" o header: Confirm dialog voi truong "Ly do khoa" bat buoc
- Quyen hien thi dang read-only: Admin muon tuy chinh quyen thi phai vao trang Role detail

### 5.5 Vai tro & Permission Matrix (`/admin/roles/[id]`)

**Day la man hinh quan trong nhat cua module RBAC.** Thiet ke phai truc quan de Tenant Admin hieu va tuy chinh duoc.

**Layout:**

```
+------------------------------------------------------------------+
| < Quay lai     Vai tro: Bac si (Doctor)           [Luu thay doi] |
+------------------------------------------------------------------+
|                                                                  |
| +-- ROLE INFO CARD ------------------------------------------+  |
| | Ten: Bac si (Doctor)                                        |  |
| | Loai: Built-in (khong the xoa)                              |  |
| | So nguoi dung: 45 nguoi                                     |  |
| | Mo ta: Bac si kham benh, ke don, chi dinh xet nghiem        |  |
| +--------------------------------------------------------------+  |
|                                                                  |
| +-- PERMISSION MATRIX ----------------------------------------+  |
| |                                                              |  |
| | [Search: Tim quyen...]  [Hien thi: Tat ca / Da tuy chinh]  |  |
| |                                                              |  |
| | MODULE           | Create | Read | Update | Delete |Export  |  |
| | =============================================================|  |
| | BENH NHAN (Patient)                                          |  |
| |   Ho so benh nhan |  [v]   | [v]  |  [v]   |  [ ]  | [ ]   |  |
| |   The BHYT        |  [ ]   | [v]  |  [ ]   |  [ ]  | [ ]   |  |
| |                                                              |  |
| | LICH HEN (Appointment)                                       |  |
| |   Lich kham       |  [v]   | [v]  |  [v]   |  [ ]  | [ ]   |  |
| |                                                              |  |
| | LAM SANG (Clinical)                                          |  |
| |   Luot kham       |  [v]   | [v]  |  [v]   |  [ ]  | [ ]   |  |
| |   SOAP note       |  [v]   | [v]  |  [v]   |  [ ]  | [ ]   |  |
| |                                                              |  |
| | DON THUOC (Prescription)                                     |  |
| |   Ke don thuoc    |  [v*]  | [v]  |  [v*]  |  [ ]  | [ ]   |  |
| |   Cap phat thuoc  |  [ ]   | [v]  |  [ ]   |  [ ]  | [ ]   |  |
| |                                                              |  |
| | XET NGHIEM (Lab)                                             |  |
| |   Chi dinh XN     |  [v]   | [v]  |  [v]   |  [ ]  | [ ]   |  |
| |   Ket qua XN      |  [ ]   | [v]  |  [ ]   |  [ ]  | [ ]   |  |
| |                                                              |  |
| | CHAN DOAN HINH ANH (Imaging)                                 |  |
| |   Chi dinh CDHA   |  [v]   | [v]  |  [v]   |  [ ]  | [ ]   |  |
| |   Doc ket qua CDHA|  [ ]   | [v]  |  [ ]   |  [ ]  | [ ]   |  |
| |                                                              |  |
| | THANH TOAN (Billing)                                         |  |
| |   Hoa don         |  [ ]   | [v]  |  [ ]   |  [ ]  | [ ]   |  |
| |                                                              |  |
| | QUAN TRI (Admin)                                             |  |
| |   Nhat ky         |  [ ]   | [ ]  |  [ ]   |  [ ]  | [ ]   |  |
| |   Nguoi dung      |  [ ]   | [ ]  |  [ ]   |  [ ]  | [ ]   |  |
| |                                                              |  |
| +--------------------------------------------------------------+  |
|                                                                  |
| [v] = Quyen mac dinh (mau xanh la)                              |
| [v*] = Quyen da tuy chinh (mau tim, co dau * de phan biet)      |
| [ ] = Khong co quyen                                             |
|                                                                  |
| +-- CANH BAO (hien khi co thay doi nguy hiem) ---------------+  |
| | [!] Ban dang cap quyen "Xoa ho so benh nhan" cho vai tro    |  |
| |     Bac si. Hanh dong nay co the anh huong den patient       |  |
| |     safety. Ban co chac chan?                                 |  |
| +--------------------------------------------------------------+  |
|                                                                  |
| +-- SO SANH VOI MAC DINH ------------------------------------+  |
| | Quyen da tuy chinh (khac mac dinh): 3                       |  |
| | [Xem chi tiet] [Reset ve mac dinh]                          |  |
| +--------------------------------------------------------------+  |
+------------------------------------------------------------------+
```

**Interaction design:**
- Click checkbox de toggle permission. Checked = granted (xanh), unchecked = denied (xam)
- Permission da bi tuy chinh (khac mac dinh) hien thi bang mau tim va icon `*`
- Khi toggle mot permission nguy hiem (vi du: cap delete cho role khong nen co delete), hien thi canh bao inline mau vang/cam
- Nut "Reset ve mac dinh": Confirm dialog, reset tat ca permission ve trang thai mac dinh cua role
- Nut "Luu thay doi": Validate, luu xuong Keycloak + DB + invalidate Redis cache. Toast thanh cong.
- Search: Loc permission theo ten, chi hien thi module/resource phu hop
- Filter "Da tuy chinh": Chi hien thi nhung permission da bi thay doi so voi mac dinh

**Visual treatment cho checkbox:**
- Checked (mac dinh): Background `--perm-granted-bg`, icon check mau `--perm-granted`
- Checked (tuy chinh): Background `--perm-custom-bg`, icon check mau `--perm-custom`, co dau `*`
- Unchecked: Background `--color-neutral-100`, border `--color-neutral-300`
- Disabled (khong the thay doi): Background `--color-neutral-50`, opacity 0.5

### 5.6 Nhat ky He thong — Audit Log Viewer (`/admin/audit-logs`)

**Layout:**

```
+------------------------------------------------------------------+
| Nhat ky he thong                             [Xuat bao cao v]    |
+------------------------------------------------------------------+
|                                                                  |
| +-- FILTER BAR (always visible) ---------------------------------|
| | Thoi gian: [Hom nay v] hoac [Tu ngay] - [Den ngay]            |
| | Nguoi dung: [Chon... v]  Module: [Tat ca v]                   |
| | Hanh dong: [Tat ca v]   Ket qua: [Tat ca v]                   |
| | [Tim kiem noi dung...]              [Loc] [Reset]              |
| +----------------------------------------------------------------|
|                                                                  |
| +-- STAT SUMMARY (4 cards nho) ----------------------------------+
| | Tong: 1,247 | Tao: 342 | Cap nhat: 612 | Loi: 23 | Denied: 5 |
| +----------------------------------------------------------------+
|                                                                  |
| +-- AUDIT LOG TABLE ---------------------------------------------+
| | Thoi gian       | Nguoi dung    | Hanh dong | Module    |     |
| | (timestamp)     | (ten + role)  | (badge)   |           |     |
| | Doi tuong       | Ket qua       | IP        | Chi tiet  |     |
| +================================================================+
| | 17/03 14:32:15  | Dr. Nguyen    | [LOGIN]   | Auth      |     |
| | (mono, text-xs) | Bac si        | (tim)     |           |     |
| |                 |               | [v] OK    | 192.168.. | [>] |
| +----------------------------------------------------------------+
| | 17/03 14:28:03  | Admin Tran    | [CREATE]  | Admin     |     |
| |                 | Quan tri      | (xanh la) |           |     |
| | User: bs.le     |               | [v] OK    | 192.168.. | [>] |
| +----------------------------------------------------------------+
| | 17/03 14:15:00  | Admin Tran    | [CONFIG]  | Admin     |     |
| |                 | Quan tri      | (cyan)    |           |     |
| | appointment.    |               | [v] OK    | 192.168.. | [>] |
| | duration=20     |               |           |           |     |
| +----------------------------------------------------------------+
| | 17/03 13:02:00  | Unknown       | [LOGIN]   | Auth      |     |
| |                 |               | (do)      |           |     |
| | Failed login    |               | [x] FAIL  | 10.0.1.5  | [>] |
| +----------------------------------------------------------------+
|                                                                  |
| Hien thi 1-50 / 1,247       [<] [1] [2] [3] ... [25] [>]       |
+------------------------------------------------------------------+
```

**Chi tiet audit log entry (khi click [>]):**

```
+------------------------------------------------------------------+
| < Quay lai nhat ky                                               |
+------------------------------------------------------------------+
|                                                                  |
| +-- ENTRY HEADER --------------------------------------------+  |
| | Thoi gian: 17/03/2026 14:15:00 UTC+7                       |  |
| | Nguoi dung: Admin Tran (admin.tran@benhvienA.vn)            |  |
| | Vai tro: Quan tri (Admin)                                   |  |
| | IP: 192.168.1.100                                           |  |
| | Trinh duyet: Chrome 120 / Windows 11                        |  |
| | Session: kc-session-abc123...                                |  |
| +--------------------------------------------------------------+  |
|                                                                  |
| +-- HANH DONG ------------------------------------------------+  |
| | Loai: CONFIG_CHANGE                                          |  |
| | Module: Admin — Cau hinh he thong                            |  |
| | Doi tuong: SystemConfig (appointment.default_duration)       |  |
| | Ket qua: [v] Thanh cong                                     |  |
| +--------------------------------------------------------------+  |
|                                                                  |
| +-- GIA TRI CU vs GIA TRI MOI (diff view) -------------------+  |
| |                                                              |  |
| | Truong                | Gia tri cu      | Gia tri moi       |  |
| | ============================================================|  |
| | appointment.          | 15              | 20                |  |
| | default_duration_     | (mac dinh)      | (tuy chinh)       |  |
| | minutes               |                 |                   |  |
| |                                                              |  |
| | [Mau do nhat]          [Mau xanh nhat]                      |  |
| +--------------------------------------------------------------+  |
+------------------------------------------------------------------+
```

**Interaction:**
- Filter bar luon hien thi (sticky duoi breadcrumb)
- Quick time filters: "Hom nay", "7 ngay", "30 ngay", "Tuy chinh"
- Pagination 50 items/trang voi lazy loading (load them khi scroll xuong cuoi)
- Click row de expand inline hoac navigate den trang chi tiet
- Badge hanh dong color-coded theo `--audit-*` tokens
- Ket qua: SUCCESS (xanh), FAILURE (do), DENIED (do dam, bieu tuong khoa)
- Diff view: Gia tri cu highlight do nhat, gia tri moi highlight xanh nhat (git diff style)
- Nut "Xuat bao cao": Dropdown voi PDF va Excel option. Mo dialog chon khoang thoi gian va bo loc

**Khong co nut Xoa hoac Sua** — day la thiet ke co y (audit log bat bien theo BRL-10.15).

### 5.7 Thong tin To chuc (`/admin/organization`)

**Layout:**

```
+------------------------------------------------------------------+
| Thong tin to chuc                                       [Luu]    |
+------------------------------------------------------------------+
|                                                                  |
| +-- LOGO & BASIC INFO ---------------------------------------+  |
| |                                                              |  |
| | [Logo upload area 200x200]     Ten to chuc *                 |  |
| | [Click de upload]              [Benh vien Da khoa A        ] |  |
| | PNG/JPG, toi da 2MB           Ten viet tat                   |  |
| |                                [BV-A                       ] |  |
| +--------------------------------------------------------------+  |
|                                                                  |
| +-- THONG TIN PHAP LY ---------------------------------------+  |
| | Ma co so KCB *    [01234                                   ] |  |
| | Ma so thue         [0123456789                             ] |  |
| | Nguoi dai dien     [Nguyen Van X                           ] |  |
| | So GP hoat dong    [123/BYT-GPHD                           ] |  |
| +--------------------------------------------------------------+  |
|                                                                  |
| +-- DIA CHI & LIEN HE ---------------------------------------+  |
| | Dia chi *          [123 Nguyen Trai, Quan 5                ] |  |
| | Tinh/Thanh pho *   [TP. Ho Chi Minh               v       ] |  |
| | Quan/Huyen *       [Quan 5                         v       ] |  |
| | Phuong/Xa          [Phuong 8                       v       ] |  |
| | So dien thoai *    [028 1234 5678                          ] |  |
| | Email *            [info@benhvienA.vn                      ] |  |
| | Website            [https://benhvienA.vn                   ] |  |
| +--------------------------------------------------------------+  |
|                                                                  |
| +-- PREVIEW --------------------------------------------------+  |
| | Xem truoc header tai lieu in:                                |  |
| | +----------------------------------------------------------+ |  |
| | | [Logo]  BENH VIEN DA KHOA A                              | |  |
| | |         123 Nguyen Trai, Quan 5, TP.HCM                  | |  |
| | |         DT: 028 1234 5678 | Email: info@benhvienA.vn    | |  |
| | |         Ma CSKB: 01234 | MST: 0123456789                | |  |
| | +----------------------------------------------------------+ |  |
| +--------------------------------------------------------------+  |
+------------------------------------------------------------------+
```

**Diem dac biet:**
- Preview realtime: Khi thay doi bat ky truong nao, preview o duoi cap nhat ngay de admin thay ket qua
- Tinh/Thanh pho, Quan/Huyen, Phuong/Xa: Cascade dropdown (chon tinh -> load quan -> load phuong)
- Logo upload: Drag & drop hoac click de chon file. Crop/resize truoc khi upload. Xoa logo hien tai.
- Nut "Luu" chi active khi co thay doi. Confirm dialog: "Thay doi thong tin to chuc se anh huong den tat ca tai lieu in an moi tao. Ban co chac chan?"

### 5.8 Quan ly Khoa phong (`/admin/departments`)

**Layout:**

```
+------------------------------------------------------------------+
| Cau truc khoa phong                              [+ Them khoa]   |
+------------------------------------------------------------------+
|                                                                  |
| +-- TREE VIEW (2/3 width) -------+ +-- DETAIL (1/3 width) ---+ |
| |                                  | |                          | |
| | [v] Benh vien Da khoa A         | | KHOA NOI TONG HOP        | |
| |   [v] Khoi Noi                   | | Ma: NOI-TH               | |
| |     [*] Khoa Noi tong hop        | | Truong khoa:              | |
| |     [ ] Khoa Tim mach            | |   Dr. Nguyen Van A       | |
| |     [ ] Khoa Noi tiet             | | SĐT: 028-xxxx-xxxx     | |
| |   [v] Khoi Ngoai                 | | Email: noi@bvA.vn        | |
| |     [ ] Khoa Ngoai tong hop      | | Tang: Tang 3             | |
| |     [ ] Khoa Chan thuong          | | Trang thai:              | |
| |   [v] Khoi Can lam sang          | |   [dot xanh] Hoat dong   | |
| |     [ ] Khoa Xet nghiem          | | So nhan vien: 23         | |
| |     [ ] Khoa CDHA                | |                          | |
| |   [ ] Khoa Cap cuu              | | [Sua]  [Vo hieu hoa]    | |
| |   [ ] Khoa Duoc                 | |                          | |
| |                                  | |                          | |
| +----------------------------------+ +--------------------------+ |
|                                                                  |
+------------------------------------------------------------------+
```

**Interaction:**
- Tree view voi expand/collapse. Click vao node de hien chi tiet ben phai
- Click "+ Them khoa" de mo form tao khoa moi (inline hoac modal)
- Drag & drop de sap xep thu tu (chi tren desktop)
- "Vo hieu hoa" khoa: Confirm dialog "Khoa [Ten] co 23 nhan vien. Khi vo hieu hoa, nhan vien se can duoc gan lai khoa moi. Ban co chac chan?"
- Node bi vo hieu hoa hien thi mau xam, co label "(Ngung hoat dong)"
- Them node con: Right-click context menu hoac nut "+" xuat hien khi hover vao node

### 5.9 Cau hinh He thong (`/admin/settings`)

**Layout:**

```
+------------------------------------------------------------------+
| Cau hinh he thong                                                |
+------------------------------------------------------------------+
|                                                                  |
| +-- CATEGORY TABS -------------------------------------------+  |
| | [Chung] [Lich hen] [Lam sang] [Don thuoc] [Thanh toan]     |  |
| | [Thong bao] [Bao mat]                                       |  |
| +--------------------------------------------------------------+  |
|                                                                  |
| TAB: Lich hen                                                    |
| +--------------------------------------------------------------+  |
| |                                                              |  |
| | Thoi luong kham mac dinh (phut)                              |  |
| | Mo ta: Thoi luong mac dinh cho moi luot kham benh            |  |
| | Mac dinh platform: 15                                        |  |
| | +------------------------------------------+                 |  |
| | | [20                              ] phut  |  [Reset]        |  |
| | +------------------------------------------+                 |  |
| | [Badge: Da tuy chinh]                                        |  |
| |                                                              |  |
| | So slot toi da moi ngay                                      |  |
| | Mo ta: So luot kham toi da moi ngay cho moi bac si           |  |
| | Mac dinh platform: 40                                        |  |
| | +------------------------------------------+                 |  |
| | | [40                              ] slot  |                 |  |
| | +------------------------------------------+                 |  |
| | [Badge: Mac dinh]                                            |  |
| |                                                              |  |
| | Nhac hen truoc (gio)                                         |  |
| | Mo ta: Gui thong bao nhac hen truoc gio kham                 |  |
| | Mac dinh platform: 24                                        |  |
| | +------------------------------------------+                 |  |
| | | [24                              ] gio   |                 |  |
| | +------------------------------------------+                 |  |
| |                                                              |  |
| | Cho phep dat lich online                                     |  |
| | Mo ta: Benh nhan co the tu dat lich kham qua portal          |  |
| | Mac dinh platform: Bat                                       |  |
| | +------+                                                     |  |
| | | [ON] |                                                     |  |
| | +------+                                                     |  |
| |                                                              |  |
| +--------------------------------------------------------------+  |
|                                                                  |
| [Luu thay doi]                                                   |
+------------------------------------------------------------------+
```

**Interaction:**
- Moi config item hien thi: label (text-base, bold), mo ta (text-sm, mau neutral-500), gia tri mac dinh (text-xs, mau neutral-400), input field, badge "Mac dinh" hoac "Da tuy chinh"
- Badge "Da tuy chinh": Mau `--config-overridden` (tim), chi ra cau hinh da bi tenant override
- Badge "Mac dinh": Mau `--config-default` (xam)
- Nut "Reset" (icon undo, chi hien thi khi da tuy chinh): Reset gia tri ve mac dinh platform
- Input type tuong ung voi data_type: text, number (co don vi), toggle (boolean), dropdown, time picker
- "Luu thay doi" chi active khi co thay doi. Luu xong: Toast thanh cong, invalidate cache
- Moi thay doi duoc ghi audit log voi old_value va new_value

### 5.10 Danh muc goc (`/admin/master-data`)

**Layout:**

```
+------------------------------------------------------------------+
| Danh muc goc                                     [Import Excel]  |
+------------------------------------------------------------------+
|                                                                  |
| +-- CATEGORY TABS -------------------------------------------+  |
| | [Benh ICD-10] [Thuoc] [Dich vu ky thuat] [Vat tu y te]    |  |
| +--------------------------------------------------------------+  |
|                                                                  |
| TAB: Benh ICD-10                                                 |
| +--------------------------------------------------------------+  |
| | [Search: Tim theo ma hoac ten benh...]                       |  |
| | Trang thai: [Tat ca v]  Nguon: [Tat ca v]                   |  |
| +--------------------------------------------------------------+  |
|                                                                  |
| | Ma (mono)  | Ten benh             | Ten EN         | Nguon   | |
| | =============================================================| |
| | J18.9      | Viem phoi, ko dac hieu| Pneumonia,     | Platform| |
| |            |                      | unspecified     |         | |
| | J06.9      | NK ho hap tren cap,  | Acute upper    | Platform| |
| |            | khong dac hieu       | respiratory    |         | |
| |            |                      | infection      |         | |
| | Z99.99     | Ma benh vien rieng   | (custom)       | Tenant  | |
| |            | (tuy chinh)          |                |[Badge]  | |
| +--------------------------------------------------------------+  |
|                                                                  |
| Hien thi 1-50 / 12,458                 [<] [1] ... [250] [>]    |
+------------------------------------------------------------------+
```

**Diem dac biet:**
- Ma ICD-10 hien thi bang `JetBrains Mono`, bold
- Badge "Platform" (xam) va "Tenant" (tim) de phan biet nguon goc
- Items tu Platform: chi doc (read-only), khong the sua/xoa
- Items tu Tenant: co the sua va vo hieu hoa (an nut `...` menu)
- Search: Full-text search debounce 300ms, tim theo ma va ten (tieng Viet co dau va khong dau)
- Import Excel: Wizard 3 buoc: Upload file -> Preview & Map cot -> Confirm import
- Export: Xuat danh muc hien tai ra Excel

### 5.11 Cau hinh Tich hop (`/admin/integrations`)

**Layout:**

```
+------------------------------------------------------------------+
| Cau hinh tich hop                            [+ Them ket noi]    |
+------------------------------------------------------------------+
|                                                                  |
| +-- INTEGRATION CARDS (grid 2 cot) --------------------------+  |
| |                                                              |  |
| | +-- BHXH Gateway ---------------+ +-- LIS (Xet nghiem) ---+ |  |
| | | [icon BHXH]                    | | [icon Lab]              | |  |
| | | URL: https://gdbhxh.gov.vn    | | URL: https://lis.bvA.vn | |  |
| | | Auth: Certificate              | | Auth: API Key           | |  |
| | | [dot xanh] Da ket noi         | | [dot xam] Chua ket noi  | |  |
| | | Test cuoi: 17/03 OK           | | Chua test               | |  |
| | |                                | |                          | |  |
| | | [Test] [Sua]                   | | [Test] [Sua]            | |  |
| | +--------------------------------+ +--------------------------+ |  |
| |                                                              |  |
| | +-- Email SMTP ---------------+ +-- SMS Gateway -----------+ |  |
| | | [icon Mail]                  | | [icon Phone]             | |  |
| | | URL: smtp.gmail.com:587      | | URL: api.sms.vn          | |  |
| | | Auth: OAuth2                 | | Auth: API Key            | |  |
| | | [dot xanh] Da ket noi       | | [dot do] Loi ket noi     | |  |
| | | Test cuoi: 16/03 OK         | | Test cuoi: 15/03 FAIL    | |  |
| | |                              | |                          | |  |
| | | [Test] [Sua]                 | | [Test] [Sua]             | |  |
| | +------------------------------+ +--------------------------+ |  |
| |                                                              |  |
| +--------------------------------------------------------------+  |
+------------------------------------------------------------------+
```

**Interaction:**
- Moi integration hien thi dang card voi: icon, ten, URL (truncated), auth type, trang thai (dot color-coded), ket qua test cuoi cung
- Nut "Test": Click de test connection. Hien thi loading spinner tren nut. Ket qua: thanh cong (dot xanh + "OK") hoac that bai (dot do + error message)
- Nut "Sua": Navigate den form chi tiet cau hinh
- Trang thai dot: Xanh = Da ket noi (test thanh cong), Do = Loi (test that bai), Xam = Chua test
- Form chi tiet cau hinh:
  - URL, Auth type (dropdown), Credentials (password field, masked), Timeout, Retry count
  - Truong credentials duoc mask (*****), chi hien thi khi click "Hien thi"
  - Nut "Test Connection" truoc khi luu

### 5.12 Platform Dashboard (`/platform`)

**Chi danh cho Platform Operator.**

**Layout:**

```
+------------------------------------------------------------------+
| PLATFORM DASHBOARD                                               |
+------------------------------------------------------------------+
|                                                                  |
| +-- STAT CARDS (5 cards) ------------------------------------+  |
| | Tong Tenant | Active | User | Request/min | Error rate     |  |
| | 45          | 42     | 3,280| 1,250       | 0.3%           |  |
| +--------------------------------------------------------------+  |
|                                                                  |
| +-- SERVICE HEALTH (full width) ------------------------------+  |
| | Service          | Status      | Response | Uptime  | Info  |  |
| | ================================================================|
| | API (NestJS)     | [v] Healthy | 45ms     | 99.98%  | [>]   |  |
| | PostgreSQL       | [v] Healthy | 12ms     | 99.99%  | [>]   |  |
| | Redis            | [v] Healthy | 2ms      | 99.99%  | [>]   |  |
| | Kafka            | [!] Degraded| 150ms    | 99.90%  | [>]   |  |
| | Elasticsearch    | [v] Healthy | 35ms     | 99.95%  | [>]   |  |
| | Keycloak         | [v] Healthy | 80ms     | 99.97%  | [>]   |  |
| +--------------------------------------------------------------+  |
|                                                                  |
| +-- RESOURCE USAGE (2 charts) --------------------------------+  |
| | [Line chart: CPU & Memory   ] [Line chart: Disk I/O &      ] |  |
| | [24h timeline               ] [Network throughput 24h      ] |  |
| +--------------------------------------------------------------+  |
|                                                                  |
| +-- TENANT LIST (sortable table) -----------------------------+  |
| | Ten tenant    | Goi  | Users | Active | Het han  | Status  |  |
| | ================================================================|
| | BV Da khoa A  |[Prem]| 127   | 89     |30/06/27  |[Active] |  |
| | PK Sai Gon    |[Std] | 45    | 32     |15/04/26  |[Active] |  |
| | BV Nhi dong   |[Std] | 230   | 156    |28/03/26  |[!] 11d  |  |
| | PK Minh Tam   |[Bsc] | 18    | 12     |01/03/26  |[Exp]    |  |
| +--------------------------------------------------------------+  |
|                                                                  |
+------------------------------------------------------------------+
```

**Diem dac biet:**
- Service Health: Color-coded rows (xanh = healthy, vang = degraded, do = down)
- Degraded/Down services hien thi tren cung (sort by severity)
- Tenant sap het han: Highlight hang vang, hien thi "11 ngay" (so ngay con lai) voi icon canh bao
- Tenant da het han: Highlight hang do, badge "Het han"
- License plan: Badge color-coded (Basic = xam, Standard = xanh, Premium = vang gold)
- Charts su dung Recharts library (tuong thich tot voi Next.js)

### 5.13 Quan ly Sao luu (`/platform/backups`)

**Layout:**

```
+------------------------------------------------------------------+
| Quan ly sao luu                              [+ Sao luu thu cong]|
+------------------------------------------------------------------+
|                                                                  |
| +-- BACKUP POLICY ------------------------------------------+   |
| | Lich sao luu tu dong: Hang ngay luc 02:00 AM              |   |
| | Luu tru: 30 ngay gan nhat | Ma hoa: AES-256               |   |
| | Luu tru tai: Server Viet Nam                [Sua chinh sach]|   |
| +------------------------------------------------------------+   |
|                                                                  |
| +-- BACKUP HISTORY (table) -----------------------------------+  |
| | Tenant         | Thoi gian      | Kich thuoc | Status | Act |  |
| | ================================================================|
| | BV Da khoa A   | 17/03 02:00    | 2.3 GB     | [v] OK | ... |  |
| | PK Sai Gon     | 17/03 02:15    | 850 MB     | [v] OK | ... |  |
| | BV Nhi dong    | 17/03 02:30    | 3.1 GB     | [v] OK | ... |  |
| | PK Minh Tam    | 17/03 02:45    | 320 MB     | [x] FAIL| ...|  |
| |                | Loi: Disk full                          |     |  |
| +--------------------------------------------------------------+  |
|                                                                  |
| Action menu (...):                                               |
| - Tai ve (download)                                              |
| - Phuc hoi tu ban backup nay                                     |
| - Xem chi tiet                                                   |
+------------------------------------------------------------------+
```

**Hanh dong "Phuc hoi" (Restore):**
- Confirm dialog 2 buoc:
  1. Buoc 1: "Ban co chac chan muon phuc hoi tenant [Ten] tu ban backup ngay [Ngay/Gio]? Toan bo du lieu hien tai se bi thay the boi du lieu tai thoi diem backup."
  2. Buoc 2: Nhap ten tenant de xac nhan (kieu GitHub delete repo confirmation)
- Ly do 2 buoc: Day la hanh dong nguy hiem nhat trong he thong — co the mat du lieu. Thiet ke phai maximize friction de tranh nham.
- Trong qua trinh restore: Hien thi progress bar va trang thai tung buoc

### 5.14 Quan ly Giay phep (`/platform/licenses`)

**Layout:**

```
+------------------------------------------------------------------+
| Quan ly giay phep                            [+ Cap giay phep]   |
+------------------------------------------------------------------+
|                                                                  |
| +-- SUMMARY CARDS --------------------------------------------+  |
| | Active: 42 | Sap het han (30d): 5 | Da het han: 3          |  |
| +--------------------------------------------------------------+  |
|                                                                  |
| +-- LICENSE TABLE ---------------------------------------------+  |
| | Tenant       | Goi      | Users  | Modules | Het han  | Act  |  |
| |              |          | (dung/ |         |          |      |  |
| |              |          |  max)  |         |          |      |  |
| | ================================================================|
| | BV Da khoa A | [Premium]| 127/500| 16/16   | 30/06/27 | ...  |  |
| | PK Sai Gon   | [Std]    | 45/100 | 12/16   | 15/04/26 | ...  |  |
| | BV Nhi dong  | [Std]    | 230/200| 12/16   | 28/03/26 | ...  |  |
| |              |          |[!] Vuot|         | [!]11 ngay       |  |
| | PK Minh Tam  | [Basic]  | 18/20  | 6/16    | 01/03/26 | ...  |  |
| |              |          |        |         | [HET HAN]        |  |
| +--------------------------------------------------------------+  |
+------------------------------------------------------------------+
```

**Diem dac biet:**
- Users vuot gioi han: Hien thi do va canh bao icon. Tenant nay khong the tao them user.
- Sap het han (<=30 ngay): Highlight vang
- Da het han: Highlight do, badge "HET HAN"
- Action menu: Gia han, Nang cap, Ha cap, Xem chi tiet
- Form cap/sua giay phep: Tenant, goi (radio: Basic/Standard/Premium), ngay bat dau/ket thuc, max users, chon modules (checkbox grid)

---

## 6. Component Specifications

### 6.1 AdminDataTable

Component bang du lieu dung chung trong toan bo Admin module. Dua tren shadcn/ui `Table` + TanStack Table.

**Props:**

```typescript
interface AdminDataTableProps<T> {
  columns: ColumnDef<T>[];
  data: T[];
  isLoading: boolean;
  // Search
  searchPlaceholder?: string;
  onSearch?: (query: string) => void;
  searchDebounceMs?: number; // default 300
  // Pagination
  pagination: {
    page: number;
    pageSize: number;
    total: number;
  };
  onPaginationChange: (page: number, pageSize: number) => void;
  // Sorting
  sorting?: SortingState;
  onSortingChange?: (sorting: SortingState) => void;
  // Selection (for bulk operations)
  enableSelection?: boolean;
  onSelectionChange?: (selectedRows: T[]) => void;
  // Bulk actions
  bulkActions?: BulkAction[];
  // Empty state
  emptyStateTitle?: string;
  emptyStateDescription?: string;
  emptyStateAction?: { label: string; onClick: () => void };
  // Dense mode
  dense?: boolean;
}

interface BulkAction {
  label: string;
  icon: LucideIcon;
  variant: 'default' | 'destructive';
  onClick: (selectedRows: any[]) => void;
  confirmMessage?: string; // hien thi confirm dialog truoc khi thuc hien
}
```

**States:**

| State | Visual |
|-------|--------|
| Loading | Skeleton rows (8 rows), pulse animation |
| Empty | Illustration + title + description + optional CTA button |
| Empty (filtered) | "Khong tim thay ket qua" + "Xoa bo loc" button |
| Data | Table rows voi hover highlight |
| Row hover | Background `--color-neutral-50` |
| Row selected | Background `--color-primary-50`, checkbox checked |
| Sorting active | Header text bold + sort icon (arrow up/down) |
| Error | Error banner o tren table + retry button |

**Responsive:**
- Desktop >= 1280px: Full table
- Tablet 768-1279px: An cot it quan trong (scroll horizontal hoac responsive columns)
- Mobile < 768px: Card view, moi row thanh 1 card

### 6.2 RolePermissionMatrix

Component ma tran quyen cho trang chi tiet vai tro.

**Props:**

```typescript
interface RolePermissionMatrixProps {
  roleId: string;
  roleName: string;
  isBuiltIn: boolean;
  permissions: PermissionGroup[];
  defaultPermissions: string[]; // permission codes mac dinh
  currentPermissions: string[]; // permission codes hien tai
  onPermissionToggle: (permissionCode: string, granted: boolean) => void;
  onReset: () => void;
  onSave: (permissions: string[]) => Promise<void>;
  readOnly?: boolean; // true khi Director xem, khong phai Admin
}

interface PermissionGroup {
  module: string;
  moduleName: string; // ten tieng Viet
  resources: PermissionResource[];
}

interface PermissionResource {
  resource: string;
  resourceName: string; // ten tieng Viet
  actions: PermissionAction[];
}

interface PermissionAction {
  action: string; // create, read, update, delete, export, approve
  code: string;   // vi du: patient:record:create
  name: string;   // ten tieng Viet
}
```

**Visual States cua moi checkbox:**

| State | Background | Icon | Border | Label |
|-------|-----------|------|--------|-------|
| Granted (mac dinh) | `--perm-granted-bg` | Check (xanh) | `--perm-granted` | — |
| Granted (tuy chinh) | `--perm-custom-bg` | Check (tim) + `*` | `--perm-custom` | "Da tuy chinh" |
| Denied | `--color-neutral-100` | — | `--color-neutral-300` | — |
| Disabled | `--color-neutral-50` | Lock icon | — | Tooltip: "Quyen nay khong the thay doi" |

**Dangerous permission warning:**
- Khi toggle ON mot permission thuoc nhom "nguy hiem" (delete clinical data, manage admin), hien thi inline warning banner mau cam ngay duoi row do
- Danh sach dangerous permissions: `*:*:delete`, `admin:user:manage`, `admin:role:manage`, `admin:config:manage`

### 6.3 AuditLogViewer

Component xem nhat ky he thong, voi filter manh va diff view.

**Props:**

```typescript
interface AuditLogViewerProps {
  // Filter
  filters: AuditLogFilters;
  onFilterChange: (filters: AuditLogFilters) => void;
  // Data
  entries: AuditLogEntry[];
  isLoading: boolean;
  // Pagination
  pagination: PaginationState;
  onPaginationChange: (state: PaginationState) => void;
  // Export
  onExport?: (format: 'pdf' | 'excel', filters: AuditLogFilters) => void;
  // Detail view
  onEntryClick: (entry: AuditLogEntry) => void;
}

interface AuditLogFilters {
  dateRange: { from: Date; to: Date };
  userId?: string;
  module?: string;
  action?: AuditAction;
  result?: 'SUCCESS' | 'FAILURE' | 'DENIED';
  searchText?: string;
}

interface AuditLogEntry {
  id: string;
  timestamp: string;
  userId: string;
  userName: string;
  userRole: string;
  action: AuditAction;
  module: string;
  resourceType: string;
  resourceId?: string;
  description: string;
  oldValue?: Record<string, any>;
  newValue?: Record<string, any>;
  ipAddress: string;
  userAgent?: string;
  result: 'SUCCESS' | 'FAILURE' | 'DENIED';
  errorMessage?: string;
}
```

**DiffViewer sub-component:**
- Hien thi old_value va new_value dang side-by-side
- Truong thay doi: Highlight do nhat (old) va xanh nhat (new)
- Truong khong thay doi: Hien thi binh thuong, mau xam
- Truong bi xoa: Highlight do, gach ngang
- Truong moi them: Highlight xanh la

### 6.4 SettingsForm

Component form cau hinh, render dong theo data_type cua tung config item.

**Props:**

```typescript
interface SettingsFormProps {
  category: string;
  categoryName: string;
  configs: SystemConfigItem[];
  onSave: (changes: ConfigChange[]) => Promise<void>;
  onReset: (key: string) => Promise<void>;
}

interface SystemConfigItem {
  key: string;
  label: string;
  description: string;
  dataType: 'STRING' | 'NUMBER' | 'BOOLEAN' | 'JSON' | 'TIME';
  currentValue: string;
  defaultValue: string;
  isOverridden: boolean;
  validation?: {
    min?: number;
    max?: number;
    pattern?: string;
    options?: { value: string; label: string }[];
  };
  unit?: string; // vi du: "phut", "gio", "slot"
}
```

**Render rules theo data_type:**

| data_type | Component | Interaction |
|-----------|-----------|-------------|
| STRING | `Input` (shadcn) | Text input, optional regex validation |
| NUMBER | `Input type="number"` | Number input voi min/max, hien thi unit |
| BOOLEAN | `Switch` (shadcn) | Toggle ON/OFF |
| JSON | `Textarea` + JSON validator | Code editor nho, validate JSON truoc khi luu |
| TIME | `TimePicker` | Chon gio:phut |
| STRING (co options) | `Select` (shadcn) | Dropdown voi options |

**Moi config item layout:**

```
+--------------------------------------------------------------+
| Thoi luong kham mac dinh                            [Reset]  |
| Mo ta: Thoi luong mac dinh cho moi luot kham benh            |
| Mac dinh platform: 15 phut                                   |
| +--------------------------------------------+               |
| | [20                                 ] phut |               |
| +--------------------------------------------+               |
| [Badge: Da tuy chinh]                                        |
+--------------------------------------------------------------+
```

### 6.5 TenantConfigPanel

Component quan ly thong tin tenant cho Platform Operator.

**Props:**

```typescript
interface TenantConfigPanelProps {
  tenant: TenantInfo;
  license: LicenseInfo;
  stats: TenantStats;
  onUpdateLicense: (license: Partial<LicenseInfo>) => Promise<void>;
  onSuspend: (reason: string) => Promise<void>;
  onActivate: () => Promise<void>;
  onProvision: (config: ProvisionConfig) => Promise<void>;
}

interface TenantInfo {
  id: string;
  name: string;
  shortName: string;
  facilityCode: string;
  status: 'ACTIVE' | 'SUSPENDED' | 'TERMINATED';
  databaseName: string;
  keycloakRealm: string;
  createdAt: string;
}

interface TenantStats {
  totalUsers: number;
  activeUsers: number;
  totalPatients: number;
  storageUsedGB: number;
  lastBackupAt: string;
  lastBackupStatus: 'SUCCESS' | 'FAILURE';
}
```

### 6.6 DepartmentTree

Component hien thi cau truc khoa phong dang cay phan cap.

**Props:**

```typescript
interface DepartmentTreeProps {
  departments: DepartmentNode[];
  selectedId?: string;
  onSelect: (department: DepartmentNode) => void;
  onReorder?: (id: string, newParentId: string, sortOrder: number) => void;
  onAdd: (parentId: string) => void;
  editable?: boolean;
}

interface DepartmentNode {
  id: string;
  name: string;
  code: string;
  type: 'FACILITY' | 'DEPARTMENT' | 'UNIT' | 'ROOM';
  isActive: boolean;
  headUserName?: string;
  staffCount: number;
  children: DepartmentNode[];
}
```

**Visual:**
- Node active: Text den, icon folder mau primary
- Node inactive: Text xam, icon folder xam, label "(Ngung HD)"
- Node selected: Background primary-50, vien trai 3px mau primary
- Expand/collapse: Icon chevron truoc ten node
- Hover: Hien thi nut "+" (them con) va "..." (menu) ben phai

### 6.7 ServiceHealthCard

Component hien thi trang thai health check cua 1 service.

**Props:**

```typescript
interface ServiceHealthCardProps {
  name: string;
  icon: LucideIcon;
  status: 'healthy' | 'degraded' | 'down' | 'unknown';
  responseTimeMs: number;
  uptimePercent: number;
  lastCheckedAt: string;
  details?: string;
}
```

**Visual:**
- Healthy: Dot xanh, text "Hoat dong", response time mau xanh
- Degraded: Dot vang, text "Giam hieu nang", response time mau vang
- Down: Dot do nhap nhay (pulse animation), text "Ngung hoat dong", background do nhat
- Uptime < 99.9%: Highlight do

---

## 7. Interaction Patterns

### 7.1 Bulk Operations

**Ap dung cho:** Danh sach nguoi dung, danh muc goc.

**Flow:**
1. User click checkbox tren 1+ rows
2. Bulk action bar xuat hien (sticky bottom bar, slide up animation 200ms)
3. Bar hien thi: so luong da chon, cac nut hanh dong
4. Click hanh dong -> Confirm dialog (neu la hanh dong nguy hiem)
5. Xu ly -> Progress indicator -> Ket qua (X thanh cong, Y that bai)
6. Bo chon tat ca hoac user click "Bo chon"

**Keyboard shortcut:**
- `Ctrl+A`: Chon tat ca tren trang hien tai
- `Escape`: Bo chon tat ca
- `Space` tren row duoc focus: Toggle checkbox

### 7.2 Search & Filter Pattern

**Ap dung cho:** Moi trang danh sach (users, audit logs, master data).

**Search:**
- Debounce 300ms, bat dau tim tu ky tu thu 2
- Highlight ket qua trung khop trong text
- Loading spinner trong search bar khi dang goi API
- "X" button de xoa search text
- Tim kiem khong dau: "nguyen" tim duoc "Nguyen"

**Filter:**
- Filter bar luon hien thi voi cac dropdown chinh
- Nut "Loc" apply filters
- Nut "Reset" xoa tat ca filters
- Active filters hien thi dang chips/tags phia duoi search bar, click "x" de xoa tung filter
- Filter state duoc luu tren URL (query params) de co the bookmark va share

### 7.3 Confirmation Dialogs

**3 cap do confirmation:**

| Cap do | Ap dung khi | UI |
|--------|------------|-----|
| Basic | Xoa item thong thuong, reset cau hinh | Dialog: "Ban co chac chan?" + [Huy] [Xac nhan] |
| Enhanced | Khoa tai khoan, thay doi quyen, vo hieu hoa khoa phong | Dialog: Mo ta hau qua + truong "Ly do" (bat buoc) + [Huy] [Xac nhan] |
| Critical | Restore backup, xoa tenant, thay doi license | Dialog 2 buoc: Mo ta hau qua chi tiet + Nhap ten doi tuong de xac nhan + [Huy] [Xac nhan] |

**Visual cua confirmation dialog:**
- Basic: Border top mau `--alert-warning`
- Enhanced: Border top mau `--alert-urgent`
- Critical: Border top mau `--alert-critical`, nut xac nhan mau do

### 7.4 Form Validation Pattern

**Su dung Zod + React Hook Form.**

- Validate on blur (khi roi khoi truong)
- Validate on submit (toan bo form)
- Inline error message ngay duoi truong bi loi (text-sm, mau do)
- Truong bi loi: Border do, icon canh bao trong input
- Submit button disabled khi form chua hop le (tru truong hop can thong bao loi toan form)
- Realtime validation cho email (check unique qua API khi blur)

### 7.5 Toast Notifications

**Su dung shadcn/ui `Sonner` toast.**

| Loai | Visual | Duration | Vi du |
|------|--------|----------|-------|
| Success | Icon check xanh, vien trai xanh | 5s auto-dismiss | "Da tao tai khoan thanh cong" |
| Error | Icon X do, vien trai do | Khong auto-dismiss | "Khong the tao tai khoan: Email da ton tai" |
| Warning | Icon canh bao vang, vien trai vang | 8s auto-dismiss | "Giay phep sap het han trong 28 ngay" |
| Info | Icon info xanh, vien trai xanh | 5s auto-dismiss | "Danh muc ICD-10 da duoc cap nhat" |

**Vi tri:** Top-right corner, stack tu tren xuong, toi da 3 toast cung luc.

### 7.6 Loading States

| Context | Loading UI |
|---------|-----------|
| Page load | Full page skeleton (layout giong trang that, noi dung la skeleton) |
| Table load | Skeleton rows (8 rows) giong table that |
| Button action | Button hien spinner + disabled, text doi thanh "Dang xu ly..." |
| Inline load | Spinner nho (16px) ben canh element dang load |
| Background | Toast "Dang xu ly..." + progress bar (cho import/export) |

---

## 8. Security UI

### 8.1 Role-Based Menu Visibility

Menu sidebar va cac nut hanh dong duoc an/hien dua tren permission cua user hien tai.

**Mapping permission -> menu:**

| Menu item | Permission required | Roles mac dinh |
|-----------|-------------------|----------------|
| Dashboard | (luon hien thi cho admin module users) | Admin, Manager, Director |
| Nguoi dung | `admin:user:manage` | Admin, Director |
| Vai tro & Quyen | `admin:role:manage` | Admin, Director |
| Nhat ky he thong | `admin:audit:read` | Admin, Manager, Director |
| Thong tin to chuc | `admin:org:manage` | Admin, Director |
| Khoa phong | `admin:org:manage` | Admin, Director |
| Cau hinh | `admin:config:manage` | Admin, Director |
| Mau bieu | `admin:config:manage` | Admin |
| Danh muc goc | `admin:config:manage` | Admin |
| Thong bao | `admin:config:manage` | Admin |
| Tich hop | `admin:config:manage` | Admin |
| Giay phep (view) | `admin:license:view` | Admin, Manager, Director |

**Nguyen tac:** Menu bi an hoan toan neu user khong co permission. Khong hien thi menu roi disable — de tranh tiet lo cau truc he thong.

**Backend enforcement:** Moi API endpoint co `@RequirePermission()` decorator. Frontend check permission chi la UX optimization, khong phai security boundary.

### 8.2 Sensitive Action Confirmations

Cac hanh dong sau BAT BUOC co confirmation dialog:

| Hanh dong | Cap do | Confirmation |
|-----------|--------|-------------|
| Khoa tai khoan | Enhanced | "Tai khoan [Ten] se bi khoa. Nguoi dung se bi dang xuat ngay lap tuc va khong the dang nhap lai." + Ly do |
| Go vai tro | Enhanced | "Khi go vai tro [Role], nguoi dung se mat [X] quyen truy cap." + Ly do |
| Thay doi permission nguy hiem | Enhanced | "Ban dang cap quyen [Permission] cho vai tro [Role]. Hanh dong nay anh huong [N] nguoi dung." |
| Vo hieu hoa khoa phong | Enhanced | "[N] nhan vien thuoc khoa nay. Ho can duoc gan lai khoa moi." + Ly do |
| Thay doi cau hinh lam sang | Enhanced | "Thay doi cau hinh nay anh huong den quy trinh lam sang cua toan benh vien." |
| Restore backup | Critical | 2 buoc: Mo ta hau qua + Nhap ten tenant |
| Thay doi license | Enhanced | "Thay doi nay co hieu luc ngay. [Ha cap] se an cac module khong thuoc goi moi." |
| Suspend tenant | Critical | 2 buoc: Mo ta hau qua + Nhap ten tenant |

### 8.3 Audit Trail UI Indicators

Moi trang chinh dinh kem trong he thong quan tri deu hien thi:

```
+-- FOOTER METADATA (bottom of every admin page) ------------------+
| Cap nhat lan cuoi: 17/03/2026 14:15 boi Admin Tran              |
| [Xem lich su thay doi]                                           |
+------------------------------------------------------------------+
```

- Link "Xem lich su thay doi" navigate den audit log da filter san theo doi tuong hien tai
- Muc dich: Minh bach hoa — admin luon biet ai da thay doi gi va khi nao

### 8.4 Session Timeout UI

- Warning dialog xuat hien 5 phut truoc khi session het han: "Phien lam viec cua ban sap het han trong 5 phut. [Gia han] [Dang xuat]"
- Khi session het han: Redirect ve trang dang nhap voi message "Phien lam viec da het han. Vui long dang nhap lai."
- Toan bo form data chua luu duoc giu trong localStorage de khoi phuc sau khi dang nhap lai
- Session timeout cau hinh tai `/admin/settings` nhom "Bao mat"

---

## 9. Multi-Tenant UI

### 9.1 Tenant Context Indicator

**Luc nao cung hien thi tenant hien tai** tren header de tranh nham lan:

```
+------------------------------------------------------------------+
| [Logo] EMR Admin   |  BV Da khoa A  |        [Bell] [Avatar v]  |
|                    | (clinic-a.emr.vn)       |                    |
+------------------------------------------------------------------+
```

- Ten tenant hien thi o giua header, font medium, mau primary
- Subdomain hien thi phia duoi ten tenant, font mono, text-xs, mau neutral-400
- Platform Operator khi xem tenant cu the: Them banner vang phia tren: "Ban dang xem quan tri cua tenant [Ten]. [Quay lai Platform Dashboard]"

### 9.2 Data Isolation Visual Cues

**Mau sac phan biet:**
- Platform data: Badge "Platform" mau xam, icon globe
- Tenant data: Badge "Tenant" mau tim, icon building

**Ap dung tai:**
- Danh muc goc: Phan biet item tu platform vs tenant tao
- Cau hinh: Phan biet gia tri mac dinh (platform) vs da tuy chinh (tenant)
- Mau bieu: Phan biet mau mac dinh vs mau tuy chinh

### 9.3 Tenant Switching (Platform Operator)

Platform Operator co the chuyen doi giua cac tenant de ho tro:

```
+-- TENANT SWITCHER (dropdown tren header) -------------------------+
| [Search: Tim tenant...]                                           |
|                                                                   |
| GAN DAY                                                           |
| [Building] BV Da khoa A — clinic-a.emr.vn            [Active]    |
| [Building] PK Sai Gon — pk-saigon.emr.vn             [Active]    |
|                                                                   |
| TAT CA TENANT                                                     |
| [Building] BV Nhi dong — bv-nhidong.emr.vn           [Active]    |
| [Building] PK Minh Tam — pk-minhtam.emr.vn           [Expired]   |
| ...                                                               |
+-------------------------------------------------------------------+
```

- Search de loc tenant theo ten hoac subdomain
- Hien thi "Gan day" (3 tenant truy cap gan nhat)
- Status badge cho moi tenant
- Click vao tenant: Chuyen sang giao dien Admin cua tenant do, voi banner vang de nhan biet

### 9.4 License Enforcement UI

Khi tenant bi gioi han boi license:

| Tinh huong | UI Treatment |
|------------|-------------|
| Module khong thuoc goi | Menu item bi an hoan toan, API tra 403 |
| Dat gioi han user | Nut "Tao nguoi dung" disabled + tooltip "Da dat gioi han [X/Y] nguoi dung theo giay phep" |
| License sap het han (<=30 ngay) | Banner vang tren dau trang admin: "Giay phep he thong se het han vao [Ngay]. Lien he nha cung cap de gia han." |
| License da het han | Banner do: "Giay phep da het han. He thong dang o che do chi doc." + Toan bo nut tao/sua bi disabled |

---

## 10. Responsive & Accessibility

### 10.1 Responsive Breakpoints

| Breakpoint | Device | Layout |
|-----------|--------|--------|
| >= 1440px | Desktop lon | Sidebar expanded + Content area rong |
| 1280-1439px | Desktop | Sidebar collapsed (icon only) + Content area |
| 768-1279px | Tablet | Sidebar overlay (drawer) + Content full width |
| < 768px | Mobile | Bottom nav + Content full width + Card views |

### 10.2 Responsive Table Strategy

**Desktop (>= 1280px):** Full table voi tat ca cot.

**Tablet (768-1279px):** An cot it quan trong. Thu tu uu tien an (tu it quan trong nhat):
1. Ngay tao
2. IP address
3. Email (giu ten)
4. Khoa phong

**Mobile (< 768px):** Chuyen sang card view:

```
+--------------------------------------+
| [Avatar] Nguyen Van A                |
|          bs.nguyen@bvA.vn            |
|          [Badge: Bac si] [Active]    |
|          Khoa Noi tong hop           |
|                              [...] > |
+--------------------------------------+
```

### 10.3 WCAG 2.1 AA Compliance Checklist

| Tieu chi | WCAG Ref | Ap dung |
|----------|----------|---------|
| Color contrast text >= 4.5:1 | 1.4.3 | Tat ca text, bao gom badge text va status text |
| Color contrast large text >= 3:1 | 1.4.3 | Headings, stat numbers |
| Khong dung mau la phuong tien duy nhat | 1.4.1 | Tat ca status deu co icon + text kem theo, khong chi mau dot |
| Focus visible | 2.4.7 | Outline 2px mau primary khi focus bang keyboard |
| Focus order logic | 2.4.3 | Tab order theo document flow, sidebar -> content |
| Touch target >= 44x44px | 2.5.5 | Buttons, checkboxes, links trong mobile/tablet |
| Text resize 200% | 1.4.4 | Layout khong bi vo khi zoom 200% |
| Keyboard navigable | 2.1.1 | Moi chuc nang truy cap duoc bang keyboard |
| Skip navigation | 2.4.1 | Link "Chuyen den noi dung chinh" an vi an cho den khi focus |
| ARIA labels | 4.1.2 | Tat ca interactive elements co accessible name |
| Error identification | 3.3.1 | Loi form duoc mo ta ro bang text, khong chi mau do |
| Reduced motion | 2.3.3 | `prefers-reduced-motion: reduce` — tat animation |

### 10.4 Keyboard Shortcuts (Power Users)

| Shortcut | Hanh dong | Context |
|----------|-----------|---------|
| `[` | Toggle sidebar collapse/expand | Global |
| `/` | Focus search bar | Moi trang co search |
| `Ctrl+K` | Quick search (command palette) | Global |
| `Ctrl+S` | Save form | Moi trang co form |
| `Escape` | Dong dialog / Bo chon | Global |
| `Ctrl+A` | Chon tat ca rows | Table view |
| `Arrow Up/Down` | Di chuyen giua rows | Table view |
| `Enter` | Mo chi tiet row dang focus | Table view |
| `N` | Tao moi (New) | Danh sach view |

**Keyboard shortcut help:** Nhan `?` de hien thi danh sach shortcuts (modal).

### 10.5 Screen Reader Considerations

- Sidebar navigation: `<nav aria-label="Menu quan tri">`
- DataTable: `<table role="grid">` voi `aria-sort` tren header cells
- Permission matrix: `<table role="grid">` voi `aria-label="Ma tran phan quyen cho vai tro [Ten]"`
- Checkbox trong matrix: `aria-label="[Quyen] cho [Module] - [Tai nguyen]"`
- Status dots: `<span role="status" aria-label="Trang thai: Hoat dong">`
- Confirmation dialogs: `role="alertdialog"` voi `aria-describedby` tro den noi dung canh bao
- Toast notifications: `role="alert"` de screen reader doc ngay
- Tree view (khoa phong): `role="tree"` va `role="treeitem"` voi `aria-expanded`

---

## 11. Vietnamese Localization

### 11.1 Ngon ngu va Terminology

Su dung `next-intl` voi 2 locale: `vi` (mac dinh) va `en`.

**Quy tac dich:**

| English | Tieng Viet | Ghi chu |
|---------|------------|---------|
| User Management | Quan ly nguoi dung | Khong dung "Quan ly user" |
| Role | Vai tro | Khong dung "Role" |
| Permission | Quyen truy cap / Quyen | Tuy ngu canh |
| Audit Log | Nhat ky he thong | Khong dung "Log kiem toan" |
| Organization | To chuc | Khong dung "Organization" |
| Department | Khoa phong | Dung "Khoa" cho department, "Phong" cho room |
| Configuration | Cau hinh | Khong dung "Config" |
| Template | Mau bieu | |
| Master Data | Danh muc goc | |
| Integration | Tich hop | |
| Backup | Sao luu | |
| Restore | Phuc hoi | |
| License | Giay phep | |
| Monitoring | Giam sat | |
| Tenant | To chuc / Benh vien | Tuy ngu canh, tranh dung "Tenant" cho end user |
| Active | Hoat dong | |
| Disabled | Bi khoa | |
| Locked | Tam khoa | Phan biet voi Disabled |
| Built-in | Mac dinh | Khong dung "Tich hop san" |
| Custom | Tuy chinh | |
| Override | Tuy chinh / Ghi de | |
| Provision | Khoi tao | |
| Health Check | Kiem tra suc khoe he thong | |
| Healthy | Binh thuong | |
| Degraded | Giam hieu nang | |
| Down | Ngung hoat dong | |

### 11.2 Date/Time Format

- Date: `DD/MM/YYYY` (vi du: 17/03/2026)
- Time: `HH:mm` 24h format (vi du: 14:32)
- DateTime: `DD/MM/YYYY HH:mm` (vi du: 17/03/2026 14:32)
- Relative time: "5 phut truoc", "2 gio truoc", "Hom qua luc 14:32"
- Duration: "15 phut", "2 gio 30 phut"

### 11.3 Number Format

- So nguyen: `1.247` (dau cham phan nghin — theo VN convention)
- Tien te: `15.000.000 VND` hoac `15.000.000 d`
- Phan tram: `99,9%` (dau phay thap phan)
- Kich thuoc: `2,3 GB`, `850 MB`

### 11.4 i18n Message Files Structure

```
/messages
  /vi
    admin.json          // Menu, labels chung
    admin-users.json    // Trang nguoi dung
    admin-roles.json    // Trang vai tro
    admin-audit.json    // Trang nhat ky
    admin-org.json      // Trang to chuc
    admin-settings.json // Trang cau hinh
    admin-master.json   // Trang danh muc
    admin-platform.json // Trang platform
    admin-backup.json   // Trang sao luu
    admin-license.json  // Trang giay phep
  /en
    (cung cau truc nhu /vi)
```

### 11.5 Validation Messages (Tieng Viet)

```json
{
  "validation": {
    "required": "{field} khong duoc de trong",
    "email": "Dia chi email khong hop le",
    "minLength": "{field} phai co it nhat {min} ky tu",
    "maxLength": "{field} khong duoc vuot qua {max} ky tu",
    "unique": "{field} da ton tai trong he thong",
    "phone": "So dien thoai khong hop le (10 so, bat dau bang 0)",
    "min": "{field} phai lon hon hoac bang {min}",
    "max": "{field} phai nho hon hoac bang {max}",
    "pattern": "{field} khong dung dinh dang",
    "fileSize": "Kich thuoc file khong duoc vuot qua {max}",
    "fileType": "Chi chap nhan file dinh dang: {types}"
  }
}
```

---

## 12. Usability Testing Plan

### 12.1 Test Scenarios

| # | Scenario | Persona | Menh de thanh cong | Thoi gian muc tieu |
|---|----------|---------|-------------------|-------------------|
| 1 | Tao tai khoan moi cho bac si | Tenant Admin | User duoc tao, email gui thanh cong | <=60s |
| 2 | Tim nguoi dung theo ten va khoa phong | Tenant Admin | Tim dung nguoi trong <=3 click | <=15s |
| 3 | Khoa tai khoan nhan vien nghi viec | Tenant Admin | Tai khoan bi khoa, session revoked | <=30s |
| 4 | Xem va tuy chinh quyen cua role Bac si | Tenant Admin | Hieu duoc ma tran va toggle permission | <=120s |
| 5 | Tim audit log cua 1 su kien cu the | Tenant Admin | Tim dung entry voi bo loc | <=30s |
| 6 | Thay doi cau hinh thoi luong kham | Tenant Admin | Cau hinh duoc luu, co hieu luc | <=30s |
| 7 | Them danh muc thuoc tu file Excel | Tenant Admin | Import thanh cong, du lieu dung | <=120s |
| 8 | Xem dashboard toan he thong | Platform Operator | Nhan dien service co van de | <=10s |
| 9 | Provision tenant moi | Platform Operator | Tenant moi hoat dong | <=180s |
| 10 | Restore backup cho tenant | Platform Operator | Du lieu duoc phuc hoi | <=300s |

### 12.2 Success Metrics

| Metric | Muc tieu | Cach do |
|--------|---------|--------|
| SUS Score | >= 75 | System Usability Scale survey sau usability test |
| Task completion rate | >= 95% | So task hoan thanh / tong so task |
| Task completion time | Dat muc tieu tren | Do thoi gian bang timer |
| Error rate | < 5% | So loi / tong so thao tac |
| Time to first action | < 10s | Thoi gian tu mo trang den thao tac dau tien |
| Learnability | Giam 30% thoi gian o lan thu 2 | So sanh thoi gian lan 1 va lan 2 |

### 12.3 Test Protocol

1. **Chuan bi:** 5-8 nguoi tham gia (2 Tenant Admin, 2 IT staff, 1 Director, 1-2 Platform Operator)
2. **Phuong phap:** Think-aloud protocol + task-based testing
3. **Cong cu:** Maze hoac UserTesting.com cho remote testing
4. **Du lieu:** Su dung tenant test voi 100+ users, 10,000+ audit log entries, 12,000+ master data items
5. **Record:** Screen recording + audio + eye tracking (neu co)
6. **Phan tich:** Affinity mapping cho qualitative data, statistics cho quantitative data

---

## 13. Design Handoff Notes

### 13.1 Cho Frontend Team

- Tat ca components dua tren shadcn/ui, customize theo design tokens da dinh nghia
- State management: Zustand cho global state (user permissions, tenant context), TanStack Query cho server state
- Form: React Hook Form + Zod validation
- Table: TanStack Table voi server-side pagination, sorting, filtering
- Charts: Recharts (dashboard, monitoring)
- Tree view: Custom component hoac `react-arborist`
- i18n: `next-intl` voi message files tai `/messages/{locale}/`
- Permission check tren frontend: Custom hook `usePermission('admin:user:manage')` return boolean

### 13.2 Cho QA Team

- Kiem tra WCAG 2.1 AA compliance bang axe-core va Lighthouse
- Kiem tra responsive tren: Desktop (1920px, 1440px, 1280px), Tablet (1024px, 768px), Mobile (375px)
- Kiem tra keyboard navigation toan bo flow
- Kiem tra permission enforcement: User khong co quyen khong the thay menu va khong the goi API
- Kiem tra multi-tenant isolation: Du lieu tenant A khong xuat hien khi dang nhap tenant B
- Kiem tra confirmation dialogs: Moi hanh dong nguy hiem phai co confirm
- Kiem tra audit log: Moi thao tac CRUD phai co audit entry

### 13.3 Outstanding Questions

1. Template editor: Su dung WYSIWYG editor nao cho mau bieu? (TipTap, CKEditor, hoac custom?)
2. Dark mode: Co can ho tro dark mode cho admin panel? (Hien tai chi dinh nghia tokens, chua implement)
3. Real-time updates: Dashboard giam sat co can WebSocket cho realtime? Hay polling 30s la du?
4. Multi-facility: Khi ho tro multi-facility (post-MVP), UI can thay doi gi?
5. Break-the-glass: UI cho tinh nang truy cap khan cap (BRL-10.09) chua duoc thiet ke — can lam o iteration sau

---

> **Trang thai tai lieu:** Hoan thanh ban dau
> **Ngay tao:** 2026-03-17
> **Tac gia:** UX-EMR Agent
> **Phien ban:** 1.0
> **So man hinh MVP:** 28 / 37
> **Can review boi:** Frontend Tech Lead, Tenant Admin (user testing), Platform Operator (user testing)
