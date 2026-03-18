# Module 16: Tuan thu & Bao mat — UX Design Specification

## Lich su thay doi

| Phien ban | Ngay | Tac gia | Mo ta |
|-----------|------|---------|-------|
| 1.0 | 2026-03-18 | UX-EMR Agent | Tao tai lieu ban dau |

---

## 1. Design System Foundation — Security-Specific Tokens

### 1.1 Security Color Palette

Module Tuan thu & Bao mat su dung he thong mau rieng biet, bo sung cho Design System chung cua EMR. Mau sac duoc chon de truyen tai muc do nghiem trong cua su co bao mat va trang thai tuan thu mot cach truc quan, nhat quan.

#### Mau muc do su co bao mat (Security Severity)

```css
/* CRITICAL — do dam: su co can xu ly ngay lap tuc, vi pham du lieu, breach */
--security-critical: #991B1B;
--security-critical-bg: #FEF2F2;
--security-critical-border: #FECACA;
--security-critical-text: #7F1D1D;
--security-critical-icon: #DC2626;

/* HIGH — do cam: can xu ly trong SLA, lo hong nghiem trong */
--security-high: #C2410C;
--security-high-bg: #FFF7ED;
--security-high-border: #FED7AA;
--security-high-text: #9A3412;
--security-high-icon: #EA580C;

/* MEDIUM — vang: can theo doi, su co muc trung binh */
--security-medium: #A16207;
--security-medium-bg: #FEFCE8;
--security-medium-border: #FEF08A;
--security-medium-text: #854D0E;
--security-medium-icon: #CA8A04;

/* LOW — xanh duong: thong tin, su co muc thap */
--security-low: #1D4ED8;
--security-low-bg: #EFF6FF;
--security-low-border: #BFDBFE;
--security-low-text: #1E40AF;
--security-low-icon: #2563EB;
```

#### Mau trang thai tuan thu (Compliance Status)

```css
/* Compliant — xanh la: dat chuan, tuan thu day du */
--compliance-pass: #166534;
--compliance-pass-bg: #F0FDF4;
--compliance-pass-border: #BBF7D0;
--compliance-pass-icon: #16A34A;

/* Warning — vang: sap het han, can chu y */
--compliance-warning: #854D0E;
--compliance-warning-bg: #FEFCE8;
--compliance-warning-border: #FEF08A;
--compliance-warning-icon: #CA8A04;

/* Non-Compliant — do: khong dat, vi pham */
--compliance-fail: #991B1B;
--compliance-fail-bg: #FEF2F2;
--compliance-fail-border: #FECACA;
--compliance-fail-icon: #DC2626;

/* Not Assessed — xam: chua danh gia */
--compliance-na: #6B7280;
--compliance-na-bg: #F9FAFB;
--compliance-na-border: #E5E7EB;
--compliance-na-icon: #9CA3AF;
```

#### Mau countdown 72h Breach Notification

```css
/* Timer phases — thay doi theo thoi gian con lai */
--breach-timer-safe: #16A34A;       /* > 24h con lai — xanh la */
--breach-timer-caution: #CA8A04;    /* 12-24h con lai — vang */
--breach-timer-urgent: #EA580C;     /* 6-12h con lai — cam */
--breach-timer-critical: #DC2626;   /* < 6h con lai — do */
--breach-timer-expired: #7F1D1D;    /* da het 72h — do dam, nhap nhay */
```

#### Mau trang thai ma hoa (Encryption Status)

```css
--encryption-active: #16A34A;       /* Dang ma hoa — xanh la */
--encryption-rotating: #2563EB;     /* Dang rotate key — xanh duong */
--encryption-expired: #DC2626;      /* Key het han — do */
--encryption-pending: #CA8A04;      /* Cho xu ly — vang */
```

#### Mau phan loai audit log

```css
--audit-create: #16A34A;            /* Tao moi — xanh la */
--audit-read: #2563EB;              /* Doc — xanh duong */
--audit-update: #CA8A04;            /* Cap nhat — vang */
--audit-delete: #DC2626;            /* Xoa — do */
--audit-login: #7C3AED;             /* Dang nhap — tim */
--audit-logout: #6B7280;            /* Dang xuat — xam */
--audit-export: #0891B2;            /* Xuat du lieu — cyan */
--audit-break-glass: #BE123C;       /* Break-glass — do dam */
```

### 1.2 Typography bo sung cho Security Module

```css
/* Monospace cho hash values, IP addresses, session IDs */
--font-hash: 'JetBrains Mono', 'Fira Code', monospace;
--text-hash: 0.8125rem;   /* 13px — vua du doc hash truncated */

/* Countdown timer */
--text-timer-lg: 2.25rem;  /* 36px — countdown chinh tren dashboard */
--text-timer-md: 1.5rem;   /* 24px — countdown phu */
--font-weight-timer: 700;
```

### 1.3 Spacing & Layout cho Security Screens

```css
/* Dashboard grid */
--grid-security-gap: 1.5rem;          /* 24px gap giua cac card */
--card-security-padding: 1.5rem;      /* 24px padding ben trong card */
--card-security-radius: 0.5rem;       /* 8px bo goc */

/* Audit log table */
--table-row-height: 3rem;             /* 48px — du cao de doc thong tin */
--table-header-height: 3.5rem;        /* 56px */
--table-cell-padding: 0.75rem 1rem;   /* 12px 16px */

/* Sidebar filter panel */
--filter-panel-width: 20rem;          /* 320px */
--filter-group-gap: 1rem;             /* 16px */
```

### 1.4 Icon Set cho Security Module

Su dung icon tu `@ant-design/icons` va `lucide-react` (tuong thich voi antd + Tailwind).

| Chuc nang | Icon | Thu vien |
|-----------|------|---------|
| Bao mat tong quan | `ShieldCheck` | lucide-react |
| Audit log | `FileSearch` | lucide-react |
| Ma hoa | `Lock` | lucide-react |
| MFA | `Smartphone` | lucide-react |
| Vi pham du lieu | `AlertTriangle` | lucide-react |
| Dong thuan | `FileSignature` | lucide-react |
| Phien dang nhap | `Monitor` | lucide-react |
| IP rule | `Globe` | lucide-react |
| DPIA | `ClipboardCheck` | lucide-react |
| Key rotation | `KeyRound` | lucide-react |
| Tuan thu | `CheckCircle2` | lucide-react |
| Su co bao mat | `ShieldAlert` | lucide-react |
| Countdown timer | `Timer` | lucide-react |
| Break-glass | `Siren` | lucide-react |
| Chu ky so | `PenTool` | lucide-react |
| Luu tru du lieu | `Database` | lucide-react |

---

## 2. User Personas

### 2.1 Persona: Security Officer (CISO / IT Manager)

**Demographics**
- Tuoi: 35-50
- Kinh nghiem: 10+ nam trong IT/Security, 3+ nam trong y te
- Tech proficiency: Cao
- Thiet bi: Desktop workstation (primary), mobile (alerts on-the-go)

**Boi canh su dung**
- Quan ly bao mat cho 1-5 benh vien trong cung tenant group
- Giam sat audit log, security incidents, compliance status hang ngay
- Xu ly su co bao mat khi xay ra (co the bat ky luc nao, 24/7)
- Bao cao tuan thu hang thang/quy cho Ban Giam doc va co quan quan ly
- Thuc hien review break-glass access hang tuan

**Pain Points**
- Qua nhieu log, kho loc thong tin quan trong tu nhieu du lieu
- Khong duoc thong bao kip thoi khi co su co nghiem trong
- Khong co cong cu danh gia tuan thu tong hop — phai kiem tra tung hang muc
- Template bao cao vi pham khong san — mat thoi gian soan khi gap su co

**Nhu cau**
- Dashboard tong quan trang thai bao mat va tuan thu trong 1 man hinh
- Alert realtime cho su co CRITICAL (push notification + email + SMS)
- Bo loc audit log manh me, tim kiem nhanh (< 500ms)
- Workflow breach notification 72h tu dong voi countdown va template san
- Bao cao tuan thu tu dong dinh ky

**Ky nang so**
- Thanh thao Elasticsearch queries, hieu JSON, regex
- Quen voi SIEM tools (Splunk, ELK)
- Ky vong UX tuong tu cong cu DevSecOps chuyen nghiep

---

### 2.2 Persona: Compliance Manager (Can bo Phap che / Quan ly Tuan thu)

**Demographics**
- Tuoi: 40-55
- Kinh nghiem: 15+ nam trong phap che hoac quan ly chat luong benh vien
- Tech proficiency: Trung binh
- Thiet bi: Desktop (primary), tablet (hop)

**Boi canh su dung**
- Giam sat viec tuan thu cac quy dinh phap luat: ND 13/2023, TT 46/2018, TT 13/2025
- Quan ly quy trinh dong thuan benh nhan (consent)
- Thuc hien va phe duyet DPIA cho cac tinh nang moi
- Chuan bi bao cao tuan thu cho co quan quan ly khi duoc yeu cau
- Xu ly yeu cau truy cap/xoa du lieu tu benh nhan (DSAR)

**Pain Points**
- Thuat ngu ky thuat qua nhieu — can dich sang ngon ngu phap ly
- Khong biet trang thai tuan thu hien tai cua he thong la gi
- Phai doi IT cung cap so lieu khi lam bao cao
- Quy trinh DPIA thu cong, khong co template chuan

**Nhu cau**
- Compliance dashboard bang tieng Viet, dung thuat ngu phap ly VN
- Template DPIA voi checklist san, chi can dien thong tin
- Bao cao tuan thu tu dong theo mau co quan quan ly (Bo Y te, A05)
- Giao dien don gian, khong can hieu ky thuat sau
- Consent management dashboard: theo doi ty le dong thuan, het han

**Ky nang so**
- Su dung Word/Excel thanh thao, email, trinh duyet web
- Khong quen voi giao dien ky thuat, can UI truc quan
- Uu tien UI dang form/wizard hon la terminal/query

---

### 2.3 Persona: Data Protection Officer (DPO)

**Demographics**
- Tuoi: 35-45
- Kinh nghiem: 5+ nam ve bao ve du lieu ca nhan, co the kiem nhiem
- Tech proficiency: Trung binh — Cao
- Thiet bi: Desktop (primary)

**Boi canh su dung**
- Phe duyet DPIA truoc khi tinh nang moi go-live
- Giam sat viec xu ly yeu cau quyen cua benh nhan (DSAR)
- Tu van cho Ban Giam doc ve rui ro bao ve du lieu
- Lam dau moi voi co quan quan ly (Bo Cong an A05) khi co su co

**Pain Points**
- Khong co cong cu tap trung de theo doi toan bo hoat dong lien quan PDPD
- Phai review nhieu DPIA nhung khong co he thong theo doi trang thai
- Kho danh gia muc do tuan thu tong the cua benh vien

**Nhu cau**
- Inbox/queue cac DPIA can review va phe duyet
- Timeline cac su co vi pham voi trang thai xu ly
- Dashboard quyen benh nhan: yeu cau truy cap, xoa, chuyen du lieu
- Export bao cao cho co quan quan ly

---

### 2.4 Persona: System Admin (Quan tri he thong Tenant)

**Demographics**
- Tuoi: 28-40
- Kinh nghiem: 5+ nam quan tri he thong, 2+ nam trong y te
- Tech proficiency: Cao
- Thiet bi: Desktop workstation (primary)

**Boi canh su dung**
- Cau hinh RBAC, MFA policy, session timeout cho tenant
- Quan ly IP whitelist/blacklist
- Force logout user khi can
- Theo doi trang thai ma hoa, key rotation
- Review security incident log hang ngay

**Pain Points**
- Nhieu cau hinh tren Keycloak, khong co giao dien tap trung
- Khong biet user nao dang online, bao nhieu session active
- Khi co su co, phai dang nhap nhieu he thong de dieu tra

**Nhu cau**
- Trang cau hinh bao mat tap trung: MFA policy, session config, IP rules
- Session management: xem all active sessions, force logout
- Security incident log voi filter va realtime update
- Quick actions: block IP, disable user, force MFA reset

---

## 3. Layout Architecture

### 3.1 Tong quan Layout

Module Tuan thu & Bao mat su dung layout 2-panel giong cac module quan tri khac trong he thong:

```
+-----------------------------------------------------------------------+
| [EMR Top Navigation Bar]                         [User] [Notify] [?]  |
+-----------------------------------------------------------------------+
| [Side Nav]  |  [Content Area]                                         |
|             |                                                         |
| Tuan thu &  |  +---------------------------------------------------+ |
| Bao mat     |  | [Breadcrumb: Tuan thu > Security Dashboard]        | |
|             |  +---------------------------------------------------+ |
| > Dashboard |  | [Page Header: Title + Actions]                     | |
| > Audit Log |  +---------------------------------------------------+ |
|   Trail     |  |                                                   | |
| > Kiem soat |  |  [Main Content]                                   | |
|   Truy cap  |  |                                                   | |
| > Vi pham   |  |  - Dashboard cards / Table / Form                 | |
|   Du lieu    |  |  - Filter panel (collapsible)                     | |
| > Dong thuan|  |  - Detail drawer (right side)                     | |
| > PHI Log   |  |                                                   | |
| > MFA       |  |                                                   | |
| > Phien     |  |                                                   | |
| > Ma hoa    |  |                                                   | |
| > Bao cao   |  |                                                   | |
| > Chu ky so |  |                                                   | |
| > DPIA      |  |                                                   | |
| > Luu tru   |  |                                                   | |
| > Su co     |  |                                                   | |
|   Response  |  |                                                   | |
|             |  +---------------------------------------------------+ |
+-----------------------------------------------------------------------+
```

### 3.2 Navigation Structure (Side Menu)

```
Tuan thu & Bao mat
|
+-- Dashboard Tuan thu              (F12: Compliance Dashboard)
|
+-- Nhat ky & Giam sat
|   +-- Audit Trail                 (F5: Immutable Audit Trail)
|   +-- PHI Access Log              (F5 extension: PHI-specific log)
|   +-- Su co Bao mat               (F19: Security Incident Log)
|
+-- Kiem soat Truy cap
|   +-- Ma tran Quyen (RBAC)        (F1: Access Control)
|   +-- Cau hinh MFA                (F2: MFA Configuration)
|   +-- Quan ly Phien               (F17: Session Management)
|   +-- IP Whitelist/Blacklist      (F18: IP Access Rules)
|
+-- Bao ve Du lieu
|   +-- Trang thai Ma hoa           (F3+F4: Encryption Status)
|   +-- Quan ly Dong thuan          (F6: Consent Management)
|   +-- Chinh sach Luu tru          (F7: Data Retention Policy)
|   +-- Chu ky so                   (TT 46/2018: Digital Signature)
|
+-- Xu ly Su co
|   +-- Vi pham Du lieu (Breach)    (F10: Breach Notification 72h)
|   +-- Ung pho Su co               (F19: Incident Response)
|
+-- Tuan thu Phap luat
|   +-- DPIA                        (F11: Privacy Impact Assessment)
|   +-- Bao cao Tuan thu            (F13: Compliance Reports)
|   +-- Luu tru Noi dia             (F16: Data Localization)
```

### 3.3 Pattern Layout cho tung loai man hinh

**Dashboard Screen** (Security Dashboard, Compliance Dashboard):
- Grid layout 3 cot tren desktop
- KPI cards hang dau: Compliance Score, Active Incidents, MFA Coverage
- Charts hang giua: trend line, pie chart, bar chart
- Tables hang duoi: recent incidents, pending actions

**List/Table Screen** (Audit Trail, Security Incidents, Sessions):
- Filter bar/panel ben trai (collapsible) hoac filter bar ngang phia tren
- Data table full-width voi pagination
- Row click mo detail drawer ben phai (560px width)

**Form/Wizard Screen** (Breach Report, DPIA, Consent Form):
- Single-column form, max-width 720px, centered
- Step indicator cho multi-step wizard
- Sticky footer voi action buttons

**Config Screen** (MFA Config, Session Config, IP Rules, Retention Policy):
- Card-based layout, moi card la 1 nhom cau hinh
- Toggle switches cho on/off settings
- Inline editing cho gia tri so (timeout, limit)

---

## 4. Screen Inventory

### 4.1 Danh sach man hinh (20 features -> 14 screens chinh + sub-screens)

| STT | Man hinh | Feature | MVP | URL Route |
|-----|----------|---------|-----|-----------|
| S01 | Security Dashboard | F12 | Co | `/compliance/dashboard` |
| S02 | Audit Trail Viewer | F5 | Co | `/compliance/audit-trail` |
| S03 | Audit Entry Detail | F5 | Co | `/compliance/audit-trail/:id` (drawer) |
| S04 | Access Control Matrix | F1 | Co | `/compliance/access-control` |
| S05 | MFA Configuration | F2 | Co | `/compliance/mfa-config` |
| S06 | Breach Management | F10 | Co | `/compliance/breach` |
| S07 | Breach Detail & Workflow | F10 | Co | `/compliance/breach/:id` |
| S08 | Consent Management | F6 | Co | `/compliance/consent` |
| S09 | Consent Detail | F6 | Co | `/compliance/consent/:patientId` (drawer) |
| S10 | PHI Access Log | F5 ext | Co | `/compliance/phi-access-log` |
| S11 | Session Management | F17 | Co | `/compliance/sessions` |
| S12 | IP Access Rules | F18 | Co | `/compliance/ip-rules` |
| S13 | Encryption Status | F3+F4 | Co | `/compliance/encryption` |
| S14 | DPIA Management | F11 | Co | `/compliance/dpia` |
| S15 | DPIA Detail & Form | F11 | Co | `/compliance/dpia/:id` |
| S16 | Data Retention Policy | F7 | Co | `/compliance/data-retention` |
| S17 | Compliance Report Generator | F13 | Post | `/compliance/reports` |
| S18 | Digital Signature Management | TT46 | Co | `/compliance/digital-signature` |
| S19 | Security Incident Response | F19 | Co | `/compliance/incidents` |
| S20 | Data Localization Status | F16 | Co | `/compliance/data-localization` |

### 4.2 Modal / Drawer phu

| STT | Component | Trigger | Loai |
|-----|-----------|---------|------|
| M01 | Break-glass Access Dialog | Bac si truy cap ho so ngoai pham vi | Modal (blocking) |
| M02 | MFA Setup Wizard | Nguoi dung moi / Admin bat buoc | Modal (full-screen) |
| M03 | Session Timeout Warning | 5 phut truoc khi het han | Modal (overlay) |
| M04 | Force Logout Confirmation | Admin force logout user | Modal (confirmation) |
| M05 | Breach Report Form | Nut "Bao cao su co moi" | Drawer (right, 640px) |
| M06 | DPIA Approval | DPO phe duyet DPIA | Modal (confirmation + textarea) |
| M07 | Key Rotation Confirmation | Admin thuc hien rotate key | Modal (confirmation) |
| M08 | IP Rule Creation | Nut "Them quy tac IP" | Drawer (right, 480px) |
| M09 | Consent Signing | Benh nhan ky dong thuan | Modal (full-screen trn tablet) |
| M10 | Export Audit Log | Nut "Xuat bao cao" | Modal (options + progress) |

---

## 5. Wireframe Descriptions

### 5.1 S01 — Security Dashboard (Man hinh chinh)

**Muc dich**: Cung cap cai nhin tong quan ve trang thai bao mat va tuan thu cua tenant trong 1 man hinh duy nhat. Day la man hinh dau tien CISO va Admin nhin thay khi vao module.

**Layout**:
```
+-----------------------------------------------------------------------+
| Breadcrumb: Tuan thu & Bao mat > Dashboard                           |
+-----------------------------------------------------------------------+
| [H1: Dashboard Tuan thu & Bao mat]         [Lam moi] [Xuat bao cao]  |
+-----------------------------------------------------------------------+
|                                                                       |
| +-------------------+ +-------------------+ +---------------------+   |
| | COMPLIANCE SCORE  | | SU CO BAO MAT     | | MFA COVERAGE        |   |
| | [Gauge: 87/100]   | | [Badge: 2 active] | | [Progress: 94%]     |   |
| | Dat: 13/15 tieu chi| | CRITICAL: 0      | | 188/200 users       |   |
| | Canh bao: 2       | | HIGH: 1           | | 12 chua enable      |   |
| +-------------------+ +-------------------+ +---------------------+   |
|                                                                       |
| +-------------------+ +-------------------+ +---------------------+   |
| | ENCRYPTION STATUS | | AUDIT INTEGRITY   | | CONSENT COVERAGE    |   |
| | [Icon: Lock]      | | [Icon: Shield]    | | [Progress: 98%]     |   |
| | AES-256: Active   | | Hash chain: OK    | | 4,900/5,000 BN      |   |
| | Last rotate: 7d   | | Last check: 3h    | | 100 chua ky         |   |
| +-------------------+ +-------------------+ +---------------------+   |
|                                                                       |
| +-----------------------------------+ +-----------------------------+ |
| | BREACH NOTIFICATION 72H           | | SU CO BAO MAT GAN DAY      | |
| | (chi hien khi co su co active)    | | [Table]                     | |
| |                                   | | Thoi gian | Loai | Muc do  | |
| | [Timer: 48:23:15 con lai]         | | 10:23     | Login fail | M | |
| | Trang thai: ASSESSED              | | 09:45     | IP block   | H | |
| | BN anh huong: 150                 | | 09:12     | MFA fail   | L | |
| | [Xem chi tiet ->]                 | | ...                         | |
| +-----------------------------------+ +-----------------------------+ |
|                                                                       |
| +-----------------------------------+ +-----------------------------+ |
| | CHECKLIST TUAN THU                | | HOAT DONG GAN DAY           | |
| | [v] RBAC enforcement     [Pass]   | | [Timeline]                  | |
| | [v] MFA coverage >= 95%  [Pass]   | | 10:30 Key rotated - Tenant A| |
| | [!] Consent gap < 2%     [Warn]   | | 09:15 DPIA approved - F.new | |
| | [v] Hash chain integrity [Pass]   | | 08:00 Backup verified       | |
| | [v] TLS 1.3 enforced     [Pass]   | | 03:00 Hash chain check: OK  | |
| | [!] Password expiry      [Warn]   | |                             | |
| | [v] Data localization    [Pass]   | |                             | |
| +-----------------------------------+ +-----------------------------+ |
+-----------------------------------------------------------------------+
```

**Hanh vi**:
- KPI cards cap nhat realtime qua WebSocket (Kafka -> SSE/WS)
- Compliance Score duoc tinh tu checklist: moi tieu chi co trong so khac nhau
- Click vao bat ky KPI card nao se navigate den man hinh chi tiet tuong ung
- Breach Notification card chi hien khi co it nhat 1 breach incident active (status != CLOSED)
- Timer countdown hien thi bang font lon, mau thay doi theo thoi gian con lai (xem section 1.1)
- Checklist tuan thu: moi item co trang thai Pass (xanh) / Warning (vang) / Fail (do)
- Responsive: tren tablet, KPI cards xep 2 cot; tren mobile, xep 1 cot

---

### 5.2 S02 — Audit Trail Viewer

**Muc dich**: Cho phep CISO/Admin tim kiem, xem lich su moi thao tac trong he thong. Phai xu ly >1 trieu entries/tenant/nam voi toc do tim kiem < 500ms.

**Layout**:
```
+-----------------------------------------------------------------------+
| Breadcrumb: Tuan thu > Audit Trail                                    |
+-----------------------------------------------------------------------+
| [H1: Nhat ky Kiem toan]                    [Xuat PDF] [Xuat Excel]   |
+-----------------------------------------------------------------------+
| [Filter Bar - collapsible]                                            |
| +-------------------------------------------------------------------+ |
| | Thoi gian: [Date Range Picker]  Nguoi dung: [Select/Search]       | |
| | Vai tro: [Multi-select]  Module: [Multi-select]  Hanh dong: [Sel] | |
| | Muc do: [Checkbox: INFO | WARNING | CRITICAL]                     | |
| | Doi tuong: [Text search]  IP: [Text input]                        | |
| | [Tim kiem]  [Xoa bo loc]              Ket qua: 12,456 entries     | |
| +-------------------------------------------------------------------+ |
|                                                                       |
| +-------------------------------------------------------------------+ |
| | # | Thoi gian      | Nguoi dung  | Vai tro | Hanh dong | Module  | |
| |   |                | (user)      |         |           | Doi tuong| |
| |---+----------------+-------------+---------+-----------+---------| |
| | [C]| 2026-03-18    | Nguyen V A  | Doctor  | UPDATE    | EMR     | |
| |   | 10:23:45       |             |         |           | BN-0012 | |
| |---+----------------+-------------+---------+-----------+---------| |
| | [I]| 2026-03-18    | Tran T B    | Nurse   | CREATE    | Vital   | |
| |   | 10:22:30       |             |         |           | BN-0015 | |
| |---+----------------+-------------+---------+-----------+---------| |
| | [!]| 2026-03-18    | Le V C      | Doctor  | BREAK_    | Patient | |
| |   | 10:20:15       |             |         | GLASS     | BN-0099 | |
| +-------------------------------------------------------------------+ |
| [< 1 2 3 ... 250 >]  50 entries/trang                                |
+-----------------------------------------------------------------------+
```

Ghi chu:
- Cot dau tien la severity indicator: `[I]` = Info (xanh duong), `[W]` = Warning (vang), `[C]` = Critical (do), `[!]` = Break-glass (do dam)
- Click vao row mo Drawer ben phai (S03) hien thi chi tiet
- Filter bar co the collapse de tang khong gian bang du lieu
- Full-text search su dung Elasticsearch, highlight ket qua
- Date Range Picker co preset: "Hom nay", "7 ngay", "30 ngay", "Tuy chinh"
- Export gioi han 10,000 entries/lan, hien thi progress bar

---

### 5.3 S03 — Audit Entry Detail (Drawer)

**Muc dich**: Hien thi chi tiet mot audit entry, bao gom before/after diff va hash verification.

**Layout** (Drawer 560px, mo tu ben phai):
```
+---------------------------------------------------+
| [X Close]  Chi tiet Audit Entry                    |
+---------------------------------------------------+
| ID: a1b2c3d4-e5f6-...                             |
| Thoi gian: 2026-03-18 10:23:45 UTC                |
+---------------------------------------------------+
| THONG TIN NGUOI THUC HIEN                          |
| Nguoi dung: Nguyen Van A (BS-001)                  |
| Vai tro: Doctor                                    |
| IP: 192.168.1.100                                  |
| User Agent: Chrome 120 / Windows 11               |
+---------------------------------------------------+
| THONG TIN THAO TAC                                 |
| Hanh dong: UPDATE                                  |
| Module: Clinical EMR                               |
| Doi tuong: Benh an #BN-0012                        |
| Muc do: INFO                                       |
+---------------------------------------------------+
| THAY DOI DU LIEU (Before/After Diff)               |
| +-----------------------------------------------+ |
| | Truong        | Truoc        | Sau             | |
| |---------------+--------------+-----------------| |
| | chan_doan     | J06.9        | J18.9           | |
| | ghi_chu      | "Sot, ho"    | "Sot, ho, kho   | |
| |              |              |  tho, X-quang..." | |
| +-----------------------------------------------+ |
| [Xem diff day du]                                  |
+---------------------------------------------------+
| XAC MINH TOAN VEN (Hash Verification)              |
| Previous Hash: 8a3f...c21b                         |
| Current Hash:  e7d2...a9f4                         |
| Trang thai: [v] Hop le (Verified)                  |
+---------------------------------------------------+
| [In] [Xuat PDF]                                    |
+---------------------------------------------------+
```

**Hanh vi**:
- Before/After diff highlight dong thay doi bang mau: xoa (do nhat), them (xanh nhat)
- Hash verification chay realtime khi mo drawer — tinh lai hash va so sanh
- Neu hash khong khop, hien thi canh bao do: "CANH BAO: Hash khong hop le — du lieu co the da bi sua doi"
- Voi entry BREAK_GLASS, hien thi them: Ly do cap cuu, Thoi luong truy cap, Nguoi duoc thong bao

---

### 5.4 S04 — Access Control Matrix

**Muc dich**: Hien thi ma tran quyen RBAC cua tenant, cho phep Admin xem va hieu (khong sua truc tiep — sua tren Keycloak).

**Layout**:
```
+-----------------------------------------------------------------------+
| Breadcrumb: Tuan thu > Kiem soat Truy cap > Ma tran Quyen             |
+-----------------------------------------------------------------------+
| [H1: Ma tran Kiem soat Truy cap (RBAC)]        [Dong bo tu Keycloak]  |
+-----------------------------------------------------------------------+
| Tab: [Theo Vai tro] | [Theo Module] | [Theo Nguoi dung]              |
+-----------------------------------------------------------------------+
|                                                                       |
| [Tab: Theo Vai tro]                                                   |
| +-------------------------------------------------------------------+ |
| | Permission           | Doctor | Nurse | Pharm | Lab | Rad | Admin| |
| |----------------------+--------+-------+-------+-----+-----+------| |
| | patient:record:read  |  [v]   | [v]   |  [-]  | [-] | [-] | [v]  | |
| | patient:record:write |  [v]   | [v]   |  [ ]  | [ ] | [ ] | [v]  | |
| | clinical:emr:read    |  [v]   | [v]   |  [-]  | [-] | [-] | [v]  | |
| | clinical:emr:write   |  [v]   | [-]   |  [ ]  | [ ] | [ ] | [v]  | |
| | prescription:create  |  [v]   | [ ]   |  [v]  | [ ] | [ ] | [ ]  | |
| | audit:log:read       |  [ ]   | [ ]   |  [ ]  | [ ] | [ ] | [v]  | |
| | break_glass:access   |  [v]   | [ ]   |  [ ]  | [ ] | [ ] | [ ]  | |
| +-------------------------------------------------------------------+ |
|                                                                       |
| Chu thich: [v] Co quyen  [-] Chi doc  [ ] Khong co quyen             |
| Tong: 8 vai tro, 64 permissions, 512 mappings                        |
| Cap nhat lan cuoi: 2026-03-18 08:00 (tu dong dong bo)                |
+-----------------------------------------------------------------------+
```

**Hanh vi**:
- Ma tran chi doc (read-only) — thay doi quyen phai thuc hien tren Keycloak Admin Console
- Nut "Dong bo tu Keycloak" fetch RBAC config moi nhat tu Keycloak REST API
- Tab "Theo Module" nhom permissions theo module (Patient, Clinical, Pharmacy...)
- Tab "Theo Nguoi dung" cho phep tim 1 user cu the va xem toan bo quyen cua user do
- Hover vao cell hien tooltip: "Doctor co quyen patient:record:read (granted via role Doctor)"
- Export ma tran ra Excel cho muc dich audit

---

### 5.5 S05 — MFA Configuration

**Muc dich**: Cho phep Admin cau hinh chinh sach MFA cho tenant.

**Layout**:
```
+-----------------------------------------------------------------------+
| Breadcrumb: Tuan thu > Kiem soat Truy cap > Cau hinh MFA             |
+-----------------------------------------------------------------------+
| [H1: Cau hinh Xac thuc Da yeu to (MFA)]                             |
+-----------------------------------------------------------------------+
|                                                                       |
| +----------------------------------+  +-----------------------------+ |
| | CHINH SACH MFA                   |  | THONG KE MFA                | |
| | +------------------------------+ |  |                             | |
| | | Bat buoc MFA: [Toggle ON]    | |  | Tong nguoi dung: 200        | |
| | | Ap dung cho:                 | |  | Da enable MFA: 188 (94%)    | |
| | |   [v] Doctor                 | |  | Chua enable: 12 (6%)        | |
| | |   [v] Nurse                  | |  |                             | |
| | |   [v] Pharmacist             | |  | [Progress bar: 94%]         | |
| | |   [v] Lab Tech               | |  |                             | |
| | |   [v] Radiologist            | |  | Phuong thuc dang dung:      | |
| | |   [v] Admin                  | |  |   TOTP: 150 (80%)           | |
| | |   [v] Manager                | |  |   SMS OTP: 30 (16%)         | |
| | |   [v] Director               | |  |   Email OTP: 8 (4%)         | |
| | +------------------------------+ |  +-----------------------------+ |
| |                                  |                                  |
| | PHUONG THUC DUOC PHEP           |  +-----------------------------+ |
| | +------------------------------+ |  | DANH SACH CHUA ENABLE MFA   | |
| | | [v] TOTP App                 | |  | [Table]                     | |
| | | [v] SMS OTP                  | |  | Ten | Vai tro | Ngay tao   | |
| | | [v] Email OTP                | |  | Le V D | Nurse | 2026-03-15 | |
| | | [ ] WebAuthn/FIDO2 (post-MVP)| |  | Pham T E| Lab  | 2026-03-16 | |
| | +------------------------------+ |  | ...                         | |
| |                                  |  | [Gui nhac nho tat ca]       | |
| | CAU HINH NANG CAO               |  +-----------------------------+ |
| | +------------------------------+ |                                  |
| | | So lan sai toi da: [5]       | |                                  |
| | | Thoi gian khoa: [30] phut    | |                                  |
| | | So recovery codes: [10]     | |                                  |
| | +------------------------------+ |                                  |
| |                                  |                                  |
| | [Luu cau hinh]                   |                                  |
| +----------------------------------+                                  |
+-----------------------------------------------------------------------+
```

**Hanh vi**:
- Toggle "Bat buoc MFA" dong bo voi Keycloak Authentication Flow cua tenant
- Khi bat MFA cho vai tro moi, user cua vai tro do se bi yeu cau setup MFA lan dang nhap tiep
- "Gui nhac nho tat ca" gui email + in-app notification cho 12 user chua enable
- Cau hinh nang cao anh huong Keycloak Brute Force Detection policy
- Thong ke MFA cap nhat realtime

---

### 5.6 S06 — Breach Management (Danh sach vi pham du lieu)

**Muc dich**: Quan ly toan bo su co vi pham du lieu, theo doi workflow 72h.

**Layout**:
```
+-----------------------------------------------------------------------+
| Breadcrumb: Tuan thu > Vi pham Du lieu                                |
+-----------------------------------------------------------------------+
| [H1: Quan ly Vi pham Du lieu]               [+ Bao cao Su co Moi]    |
+-----------------------------------------------------------------------+
| Tab: [Dang xu ly (2)] | [Da dong (15)] | [Tat ca (17)]               |
+-----------------------------------------------------------------------+
|                                                                       |
| +-------------------------------------------------------------------+ |
| | CANH BAO: 1 su co sap het han thong bao 72h                      | |
| | Su co #BR-003: Con 18:45:30 — [Xem chi tiet]                     | |
| +-------------------------------------------------------------------+ |
|                                                                       |
| +-------------------------------------------------------------------+ |
| | # | Ngay phat hien | Loai | BN anh huong | Trang thai | 72h     | |
| |---+----------------+------+--------------+------------+---------| |
| | 3 | 2026-03-17     | DATA | 150          | ASSESSED   | 18:45   | |
| |   | 14:15          | LEAK |              |            | [cam]   | |
| |---+----------------+------+--------------+------------+---------| |
| | 2 | 2026-03-15     | UNAU | 3            | REMEDIATED | --      | |
| |   | 09:30          | THORIZED|            |            |         | |
| +-------------------------------------------------------------------+ |
+-----------------------------------------------------------------------+
```

**Hanh vi**:
- Banner canh bao chi hien khi co su co sap het han 72h (con < 24h)
- Cot "72h" hien thi countdown timer voi mau theo breach-timer tokens
- Click vao row navigate den S07 (Breach Detail)
- Nut "+ Bao cao Su co Moi" mo Drawer M05 voi form bao cao
- Tab "Dang xu ly" chi hien su co chua CLOSED
- Khi countdown ve 0 va chua NOTIFIED_AUTHORITY, dong do nhap nhay va escalate

---

### 5.7 S07 — Breach Detail & Workflow

**Muc dich**: Hien thi chi tiet su co vi pham va dieu huong qua cac buoc workflow 72h.

**Layout**:
```
+-----------------------------------------------------------------------+
| Breadcrumb: Tuan thu > Vi pham Du lieu > Su co #BR-003                |
+-----------------------------------------------------------------------+
| [H1: Su co Vi pham #BR-003]                         [In bao cao]     |
+-----------------------------------------------------------------------+
|                                                                       |
| +-------------------------------------------------------------------+ |
| | COUNTDOWN 72H                                                     | |
| | [  18 : 45 : 30  ]  (font lon, mau cam vi < 24h)                | |
| | Han thong bao co quan: 2026-03-20 14:15 UTC                      | |
| +-------------------------------------------------------------------+ |
|                                                                       |
| +-------------------------------------------------------------------+ |
| | WORKFLOW TRANG THAI (horizontal stepper)                           | |
| |                                                                   | |
| | [v]Phat hien > [v]Danh gia > [*]Ngam chan > [ ]TBao NoiBo >     | |
| | [ ]TBao CoQuan > [ ]TBao BenhNhan > [ ]Khac phuc > [ ]Dong      | |
| +-------------------------------------------------------------------+ |
|                                                                       |
| +----------------------------------+ +-----------------------------+  |
| | THONG TIN SU CO                  | | THONG TIN XU LY             |  |
| |                                  | |                             |  |
| | Loai: Ro ri du lieu              | | Nguoi chiu trach nhiem:     |  |
| | Phat hien: 2026-03-17 14:15     | |   CISO - Tran Van B         |  |
| | BN anh huong: ~150              | |                             |  |
| | Du lieu bi anh huong:           | | Ghi chu cac buoc:           |  |
| |   - Ho ten benh nhan            | | [Timeline ghi chu]          |  |
| |   - So dien thoai               | |                             |  |
| |   - Chan doan                   | | Buoc 1 (14:15): Phat hien   |  |
| | Nguyen nhan: SQL injection      | |   ro ri qua log monitoring  |  |
| |   chua xac dinh day du          | | Buoc 2 (16:30): Xac dinh    |  |
| |                                  | |   150 BN, du lieu PII       |  |
| +----------------------------------+ +-----------------------------+  |
|                                                                       |
| +-------------------------------------------------------------------+ |
| | HANH DONG TIEP THEO                                               | |
| | Buoc hien tai: NGAM CHAN                                          | |
| | [Textarea: Nhap mo ta bien phap ngam chan...]                     | |
| | [Dinh kem tai lieu]                                               | |
| | [Hoan thanh buoc nay va chuyen tiep ->]                          | |
| +-------------------------------------------------------------------+ |
|                                                                       |
| +-------------------------------------------------------------------+ |
| | TAI LIEU DINH KEM                                                 | |
| | [Icon] Bao_cao_danh_gia.pdf (2.3 MB) — Upload 2026-03-17 16:30  | |
| | [Icon] Screenshot_log.png (540 KB) — Upload 2026-03-17 14:20     | |
| +-------------------------------------------------------------------+ |
|                                                                       |
| +-------------------------------------------------------------------+ |
| | BAO CAO CHO CO QUAN QUAN LY                                      | |
| | [Tao bao cao theo mau A05]  [Tao bao cao theo mau Bo Y te]      | |
| | Template tu dong dien san thong tin tu su co                      | |
| +-------------------------------------------------------------------+ |
+-----------------------------------------------------------------------+
```

**Hanh vi**:
- Countdown timer cap nhat realtime (moi giay)
- Horizontal stepper hien thi trang thai workflow: buoc hoan thanh (xanh + check), buoc hien tai (xanh duong + dot), buoc chua lam (xam)
- Moi buoc yeu cau nhap ghi chu (bat buoc) va co the dinh kem file
- "Hoan thanh buoc nay" chuyen trang thai trong database va gui notification cho nguoi lien quan
- Nut "Tao bao cao theo mau A05" generate PDF voi template san (section 10.4 cua BA doc), tu dong dien thong tin
- Khi den buoc NOTIFIED_AUTHORITY, he thong ngung countdown va ghi authority_notified_at
- Toan bo thao tac tren man hinh nay deu duoc ghi audit log

---

### 5.8 S08 — Consent Management

**Muc dich**: Quan ly dong thuan benh nhan, theo doi ty le, xu ly rut dong thuan.

**Layout**:
```
+-----------------------------------------------------------------------+
| Breadcrumb: Tuan thu > Quan ly Dong thuan                             |
+-----------------------------------------------------------------------+
| [H1: Quan ly Dong thuan Benh nhan]                [Xuat bao cao]     |
+-----------------------------------------------------------------------+
|                                                                       |
| +-------------------+ +-------------------+ +---------------------+   |
| | TONG DONG THUAN   | | CHUA KY           | | SAP HET HAN         |   |
| | 4,900/5,000 BN    | | 100 benh nhan     | | 45 (trong 30 ngay)  |   |
| | [98%]             | | [Xem danh sach]   | | [Xem danh sach]     |   |
| +-------------------+ +-------------------+ +---------------------+   |
|                                                                       |
| +-------------------------------------------------------------------+ |
| | Filter: [Search BN]  Loai: [All|Dieu tri|Chia se|N.cuu|T.bao]   | |
| |         Trang thai: [All|Active|Withdrawn|Expired]                | |
| +-------------------------------------------------------------------+ |
|                                                                       |
| +-------------------------------------------------------------------+ |
| | Ma BN    | Ho ten      | Dieu tri | Chia se | N.cuu  | T.bao    | |
| |----------+-------------+----------+---------+--------+----------| |
| | BN-0001  | Nguyen V A  | [v] Act  | [v] Act | [ ] No | [v] Act  | |
| | BN-0002  | Tran T B    | [v] Act  | [x] Wdr | [v] Act| [ ] No   | |
| | BN-0003  | Le V C      | [!] Exp  | [ ] No  | [ ] No | [ ] No   | |
| +-------------------------------------------------------------------+ |
| [< 1 2 3 ... >]                                                      |
+-----------------------------------------------------------------------+
```

**Chu thich trang thai**:
- `[v] Act` = Active (xanh la)
- `[x] Wdr` = Withdrawn (do, gach ngang)
- `[!] Exp` = Expired (vang)
- `[ ] No` = Chua ky (xam)

**Hanh vi**:
- Click vao row mo Drawer S09 hien thi chi tiet consent cua benh nhan
- KPI cards click duoc — navigate den danh sach loc san
- Tab loai consent cho phep xem tung loai rieng
- "Xuat bao cao" tao PDF thong ke consent cho bao cao tuan thu

---

### 5.9 S10 — PHI Access Log

**Muc dich**: Ghi nhan va hien thi log truy cap du lieu PHI. Tach rieng khoi audit trail chung de CISO de dang theo doi ai da xem/sua du lieu nhay cam.

**Layout**: Tuong tu S02 (Audit Trail) nhung chi loc cac events lien quan PHI:
- Chi hien thi events co resource_type thuoc: patient, prescription, lab_result, imaging, encounter
- Bo sung cot "PHI Fields Accessed" hien thi truong du lieu cu the duoc truy cap
- Filter bo sung: "Loai PHI" (ho_ten, cccd, chan_doan, don_thuoc...)
- Highlight dac biet cho truy cap ngoai gio lam viec (19:00 - 06:00) va break-glass

---

### 5.10 S11 — Session Management

**Muc dich**: Cho phep Admin xem toan bo phien dang nhap active va quan ly (force logout).

**Layout**:
```
+-----------------------------------------------------------------------+
| Breadcrumb: Tuan thu > Quan ly Phien                                  |
+-----------------------------------------------------------------------+
| [H1: Quan ly Phien Dang nhap]          [Ket thuc tat ca phien]       |
+-----------------------------------------------------------------------+
|                                                                       |
| +-------------------+ +-------------------+ +---------------------+   |
| | PHIEN ACTIVE      | | THIET BI TB/USER  | | SESSION HET HAN    |   |
| | 145 phien         | | 1.8 devices       | | 23 (hom nay)       |   |
| +-------------------+ +-------------------+ +---------------------+   |
|                                                                       |
| +-------------------------------------------------------------------+ |
| | CAU HINH PHIEN                                                    | |
| | Idle timeout (web): [30] phut    Idle timeout (mobile): [60] phut | |
| | Absolute timeout: [12] gio      Max devices/user: [3]            | |
| | [Luu thay doi]                                                    | |
| +-------------------------------------------------------------------+ |
|                                                                       |
| +-------------------------------------------------------------------+ |
| | Filter: [Search user]  Trang thai: [Active|Expired]  Device: [All]| |
| +-------------------------------------------------------------------+ |
| | Nguoi dung    | Vai tro | IP          | Device    | Login   | Act | |
| |---------------+---------+-------------+-----------+---------+-----| |
| | Nguyen V A    | Doctor  | 192.168.1.5 | Chrome/W  | 08:30   | [X] | |
| | Nguyen V A    | Doctor  | 10.0.0.12   | iPad/Saf  | 09:15   | [X] | |
| | Tran T B      | Nurse   | 192.168.1.8 | Chrome/W  | 07:45   | [X] | |
| +-------------------------------------------------------------------+ |
|                                                                       |
| Ghi chu: [X] = Ket thuc phien (force logout)                         |
+-----------------------------------------------------------------------+
```

**Hanh vi**:
- Nut [X] (force logout) yeu cau confirmation modal M04
- "Ket thuc tat ca phien" yeu cau nhap ly do + MFA xac nhan (vi la hanh dong nguy hiem)
- Cau hinh session duoc dong bo voi Keycloak realm settings
- Highlight row mau vang khi user co nhieu device vuot qua gioi han (>3)
- Realtime update khi co session moi/het han qua WebSocket

---

### 5.11 S12 — IP Access Rules

**Muc dich**: Quan ly whitelist/blacklist IP cho tenant.

**Layout**:
```
+-----------------------------------------------------------------------+
| Breadcrumb: Tuan thu > IP Whitelist/Blacklist                         |
+-----------------------------------------------------------------------+
| [H1: Quy tac Truy cap IP]                     [+ Them quy tac]      |
+-----------------------------------------------------------------------+
| Tab: [Whitelist (5)] | [Blacklist (12)] | [Tu dong Block (8)]         |
+-----------------------------------------------------------------------+
|                                                                       |
| +-------------------------------------------------------------------+ |
| | TRANG THAI                                                        | |
| | Whitelist: [Toggle OFF] (tat ca IP duoc phep khi OFF)             | |
| | Auto-block: [Toggle ON] (block sau 10 lan login fail / 15 phut)  | |
| +-------------------------------------------------------------------+ |
|                                                                       |
| +-------------------------------------------------------------------+ |
| | IP/CIDR         | Mo ta              | Het han    | Trang thai | X | |
| |-----------------+--------------------+------------+------------+---| |
| | 192.168.1.0/24  | Mang LAN benh vien | Vinh vien  | Active     | E | |
| | 10.0.0.0/8      | VPN noi bo         | Vinh vien  | Active     | E | |
| | 203.0.113.50    | BS Nguyen - remote | 2026-03-25 | Active     | E | |
| +-------------------------------------------------------------------+ |
+-----------------------------------------------------------------------+
```

**Hanh vi**:
- Toggle Whitelist: khi bat, chi IP trong danh sach moi truy cap duoc tenant
- "Them quy tac" mo Drawer M08: nhap IP/CIDR, mo ta, het han (optional), loai (whitelist/blacklist)
- Tab "Tu dong Block" hien thi IP bi block tu dong boi brute-force detection
- Admin co the unblock IP tu dong block
- Moi thay doi duoc ghi audit log

---

### 5.12 S13 — Encryption Status

**Muc dich**: Hien thi trang thai ma hoa du lieu cua tenant: key hierarchy, key rotation status, PHI encryption coverage.

**Layout**:
```
+-----------------------------------------------------------------------+
| Breadcrumb: Tuan thu > Trang thai Ma hoa                              |
+-----------------------------------------------------------------------+
| [H1: Trang thai Ma hoa Du lieu]                                      |
+-----------------------------------------------------------------------+
|                                                                       |
| +-------------------------------------------------------------------+ |
| | KEY HIERARCHY                                                     | |
| | Master Key (Vault): [v] Active — Managed by Platform              | |
| |   +-- Tenant Key (TEK v3): [v] Active — Rotated 2026-03-11       | |
| |       +-- DEK v15: [v] Active — 12,450 records                   | |
| |       +-- DEK v14: [-] Archived — 8,200 records (re-encrypt: 60%)| |
| |       +-- DEK v13: [-] Archived — 5,100 records (re-encrypt: 100%)| |
| +-------------------------------------------------------------------+ |
|                                                                       |
| +----------------------------------+ +-----------------------------+  |
| | MA HOA LUU TRU (At-Rest)        | | MA HOA TRUYEN TAI (Transit) |  |
| |                                  | |                             |  |
| | Thuat toan: AES-256-GCM         | | TLS Version: 1.3            |  |
| | PHI fields ma hoa: 100%         | | mTLS inter-service: Active  |  |
| | Tong truong PHI: 24             | | HSTS: max-age=31536000      |  |
| | Records da ma hoa: 25,750       | | SSL cert het han: 89 ngay   |  |
| |                                  | | SSL Grade: A+               |  |
| | [Chi tiet theo module v]        | |                             |  |
| | Patient Admin: 6 fields [v]     | | [Kiem tra SSL ngay]         |  |
| | Clinical EMR: 3 fields [v]      | |                             |  |
| | Prescription: 1 field [v]       | |                             |  |
| | Laboratory: 2 fields [v]        | |                             |  |
| +----------------------------------+ +-----------------------------+  |
|                                                                       |
| +-------------------------------------------------------------------+ |
| | KEY ROTATION                                                      | |
| | Rotate cuoi: 2026-03-11 (7 ngay truoc)                           | |
| | Chinh sach: Tu dong rotate moi 90 ngay                           | |
| | Lan rotate tiep: 2026-06-09 (83 ngay nua)                        | |
| | [Rotate Key ngay]  (yeu cau MFA xac nhan)                        | |
| +-------------------------------------------------------------------+ |
|                                                                       |
| +-------------------------------------------------------------------+ |
| | BACKUP MA HOA                                                     | |
| | Backup cuoi: 2026-03-18 03:00                                    | |
| | Ma hoa backup: AES-256 [v]                                       | |
| | Tong backup: 45 (rolling 90 ngay)                                | |
| +-------------------------------------------------------------------+ |
+-----------------------------------------------------------------------+
```

**Hanh vi**:
- Key hierarchy hien thi dang tree, expand/collapse
- "Rotate Key ngay" yeu cau MFA confirmation modal M07
- Chi Platform Operator co quyen rotate Master Key (khong hien thi nut cho Tenant Admin)
- PHI encryption coverage hien thi progress bar cho tung module
- SSL cert expiry hien thi canh bao vang khi con < 30 ngay, do khi con < 7 ngay

---

### 5.13 S14 — DPIA Management

**Muc dich**: Quan ly danh sach DPIA (Data Protection Impact Assessment), tao moi va theo doi phe duyet.

**Layout**:
```
+-----------------------------------------------------------------------+
| Breadcrumb: Tuan thu > Danh gia DPIA                                  |
+-----------------------------------------------------------------------+
| [H1: Danh gia Tac dong Bao ve Du lieu (DPIA)]     [+ Tao DPIA moi]  |
+-----------------------------------------------------------------------+
| Tab: [Cho phe duyet (3)] | [Da duyet (12)] | [Tu choi (1)] | [Tat ca]|
+-----------------------------------------------------------------------+
|                                                                       |
| +-------------------------------------------------------------------+ |
| | # | Ten hoat dong        | Rui ro | Trang thai    | Ngay tao     | |
| |---+----------------------+--------+---------------+--------------| |
| | 16| Tinh nang AI suggest | 75/100 | CHO PHE DUYET | 2026-03-17   | |
| | 15| Chia se du lieu BH   | 45/100 | DA DUYET      | 2026-03-10   | |
| | 14| Lien thong CSDL BYT  | 60/100 | DA DUYET      | 2026-03-05   | |
| +-------------------------------------------------------------------+ |
+-----------------------------------------------------------------------+
```

**Hanh vi**:
- "+ Tao DPIA moi" navigate den S15 (DPIA Form) voi template san
- Risk score hien thi bang mau: 0-30 (xanh), 31-60 (vang), 61-100 (do)
- Tab "Cho phe duyet" co badge so luong — noi bat cho DPO
- Click row navigate den S15 voi du lieu da dien

---

### 5.14 S15 — DPIA Detail & Form

**Muc dich**: Form tao/xem chi tiet DPIA voi checklist rui ro.

**Layout** (Single-column form, max-width 720px):
```
+-----------------------------------------------------------------------+
| Breadcrumb: Tuan thu > DPIA > Tao moi / Chi tiet #16                 |
+-----------------------------------------------------------------------+
| [H1: Danh gia Tac dong Bao ve Du lieu]        [Luu nhap] [Gui duyet] |
+-----------------------------------------------------------------------+
|                                                                       |
| THONG TIN CO BAN                                                      |
| Ten hoat dong: [____________________________________]                 |
| Muc dich xu ly du lieu: [Textarea______________________]              |
| Loai du lieu xu ly: [Multi-select: Ho ten, CCCD, Chan doan, ...]     |
| Doi tuong bi anh huong: [Textarea: Benh nhan ngoai tru, ...]        |
|                                                                       |
| DANH GIA RUI RO (Checklist template)                                  |
| +-------------------------------------------------------------------+ |
| | Rui ro                    | Kha nang | Tac dong | Diem | B.phap  | |
| |---------------------------+---------+----------+------+---------| |
| | Truy cap trai phep PHI    | [3/5]   | [5/5]    | 15   | [Text]  | |
| | Ro ri du lieu ra ngoai    | [2/5]   | [5/5]    | 10   | [Text]  | |
| | Mat tinh toan ven du lieu | [1/5]   | [4/5]    | 4    | [Text]  | |
| | Vi pham quyen benh nhan   | [2/5]   | [3/5]    | 6    | [Text]  | |
| | [+ Them rui ro]                                                   | |
| +-------------------------------------------------------------------+ |
| Tong diem rui ro: 35/100                                              |
|                                                                       |
| KET LUAN                                                              |
| [Textarea: Ket luan va khuyen nghi________________________]          |
|                                                                       |
| PHE DUYET (chi hien khi trang thai UNDER_REVIEW)                     |
| +-------------------------------------------------------------------+ |
| | Nguoi phe duyet: DPO - Le Van F                                   | |
| | [Phe duyet]  [Tu choi + Ly do]                                    | |
| +-------------------------------------------------------------------+ |
+-----------------------------------------------------------------------+
```

**Hanh vi**:
- Risk score tinh tu dong = SUM(kha_nang x tac_dong) cho moi rui ro
- Template co san 10 rui ro pho bien cho EMR, co the them/xoa
- "Luu nhap" luu trang thai DRAFT, "Gui duyet" chuyen sang UNDER_REVIEW va notify DPO
- DPO thay nut "Phe duyet" / "Tu choi" — tu choi yeu cau nhap ly do
- Moi DPIA duoc ghi audit log khi tao, sua, gui duyet, phe duyet, tu choi

---

### 5.15 S16 — Data Retention Policy

**Muc dich**: Hien thi va cau hinh chinh sach luu tru du lieu theo quy dinh phap luat.

**Layout**:
```
+-----------------------------------------------------------------------+
| Breadcrumb: Tuan thu > Chinh sach Luu tru Du lieu                     |
+-----------------------------------------------------------------------+
| [H1: Chinh sach Luu tru Du lieu]                                     |
+-----------------------------------------------------------------------+
|                                                                       |
| +-------------------------------------------------------------------+ |
| | Loai du lieu           | Toi thieu  | Cau hinh   | Can cu        | |
| |                        | (phap ly)  | (tenant)   | phap ly       | |
| |------------------------+------------+------------+---------------| |
| | Benh an noi tru        | 20 nam     | [20] nam   | TT 46/2018   | |
| | Benh an ngoai tru      | 10 nam     | [15] nam   | TT 46/2018   | |
| | Don thuoc dien tu      | 10 nam     | [10] nam   | TT 46 + Duoc | |
| | Ket qua xet nghiem     | 10-20 nam  | [20] nam   | TT 46/2018   | |
| | Hinh anh DICOM         | 10-20 nam  | [20] nam   | TT 46/2018   | |
| | Audit log lam sang     | 20 nam     | [20] nam   | TT 46 + ND13 | |
| | Audit log hanh chinh   | 5 nam      | [5] nam    | ISO 27001    | |
| | Consent records        | 15 nam     | [15] nam   | ND 13/2023   | |
| | Su co bao mat          | 5 nam      | [5] nam    | ND 13 + ISO  | |
| | Session logs           | 1 nam      | [1] nam    | Noi bo       | |
| +-------------------------------------------------------------------+ |
| Ghi chu: Gia tri cau hinh khong duoc nho hon gia tri toi thieu       |
| [Luu thay doi]                                                        |
|                                                                       |
| +-------------------------------------------------------------------+ |
| | DU LIEU SAP DEN HAN ARCHIVE (trong 6 thang toi)                  | |
| | Benh an ngoai tru: 234 ho so (het han 2026-09)                   | |
| | Session logs: 1,200 records (het han 2026-04)                     | |
| | [Xem chi tiet]                                                    | |
| +-------------------------------------------------------------------+ |
|                                                                       |
| +-------------------------------------------------------------------+ |
| | TRANG THAI ARCHIVE                                                | |
| | Da archive: 5,600 ho so                                          | |
| | Cold storage: 45 GB                                               | |
| | Archive job cuoi: 2026-03-01 03:00 — Thanh cong                  | |
| +-------------------------------------------------------------------+ |
+-----------------------------------------------------------------------+
```

**Hanh vi**:
- Input cau hinh tenant co validation: gia tri >= gia tri toi thieu (phap ly)
- Neu Admin nhap gia tri < toi thieu, hien thi error inline: "Khong duoc nho hon 20 nam (TT 46/2018)"
- "Du lieu sap den han" giup Admin chuan bi truoc khi archive job chay
- Archive job chay tu dong theo lich (scheduler), nhung Admin co the trigger thu cong

---

### 5.16 S17 — Compliance Report Generator (Post-MVP)

**Muc dich**: Tao bao cao tuan thu dinh ky cho co quan quan ly.

**Layout**: Form wizard 3 buoc:
1. Chon loai bao cao (Bo Y te / A05 / ISO 27001 / Tong hop)
2. Chon ky bao cao (thang/quy/nam) va pham vi
3. Preview va xuat (PDF/Excel)

---

### 5.17 S18 — Digital Signature Management

**Muc dich**: Quan ly chu ky so cho benh an dien tu theo TT 46/2018.

**Layout**:
```
+-----------------------------------------------------------------------+
| Breadcrumb: Tuan thu > Chu ky so                                      |
+-----------------------------------------------------------------------+
| [H1: Quan ly Chu ky so]                                              |
+-----------------------------------------------------------------------+
|                                                                       |
| +-------------------------------------------------------------------+ |
| | THONG KE                                                          | |
| | Tong nguoi dung co USB token: 45/200                              | |
| | Chung thu so con han: 40   Het han: 3   Sap het han: 2           | |
| +-------------------------------------------------------------------+ |
|                                                                       |
| +-------------------------------------------------------------------+ |
| | Nguoi dung    | Vai tro | Nha cung cap | Het han    | Trang thai  | |
| |---------------+---------+--------------+------------+-------------| |
| | Nguyen V A    | Doctor  | VNPT-CA      | 2027-03-15 | [v] Active  | |
| | Tran T B      | Doctor  | Viettel-CA   | 2026-04-01 | [!] 14 ngay | |
| | Le V C        | Admin   | FPT-CA       | 2026-02-28 | [x] Het han | |
| +-------------------------------------------------------------------+ |
|                                                                       |
| [Huong dan cai dat USB token]  [Kiem tra chung thu]                  |
+-----------------------------------------------------------------------+
```

---

### 5.18 S19 — Security Incident Response

**Muc dich**: Ghi nhan va xu ly cac su co bao mat (khac voi breach — day la su co ky thuat: login fail, brute force, anomaly).

**Layout**: Tuong tu S02 (Audit Trail) nhung du lieu tu bang `security_incidents`:
- Filter theo: muc do (LOW/MEDIUM/HIGH/CRITICAL), loai su co, user, IP, thoi gian
- Tab rieng cho CRITICAL va HIGH de uu tien xu ly
- Moi su co co nut "Danh dau da xu ly" voi ghi chu
- Dashboard mini o dau trang: so su co theo muc do (4 KPI cards)
- Rule-based detection: hien thi pattern bat thuong (vd: 1 user xem >50 ho so/gio)

---

### 5.19 S20 — Data Localization Status

**Muc dich**: Hien thi trang thai luu tru du lieu noi dia theo ND 53/2022.

**Layout**:
```
+-----------------------------------------------------------------------+
| Breadcrumb: Tuan thu > Luu tru Noi dia                                |
+-----------------------------------------------------------------------+
| [H1: Trang thai Luu tru Du lieu Noi dia]                             |
+-----------------------------------------------------------------------+
|                                                                       |
| +-------------------------------------------------------------------+ |
| | TRANG THAI TONG QUAN: [v] TUAN THU                                | |
| | Tat ca du lieu PHI/PII dang luu tru tai data center Viet Nam      | |
| +-------------------------------------------------------------------+ |
|                                                                       |
| +-------------------------------------------------------------------+ |
| | Thanh phan        | Vi tri         | IP/Region    | Trang thai    | |
| |-------------------+----------------+--------------+---------------| |
| | PostgreSQL Primary| Viettel IDC HN | 103.xx.xx.xx | [v] Viet Nam  | |
| | PostgreSQL Replica| Viettel IDC HCM| 103.xx.xx.yy | [v] Viet Nam  | |
| | Elasticsearch     | Viettel IDC HN | 103.xx.xx.zz | [v] Viet Nam  | |
| | Redis Cluster     | Viettel IDC HN | 103.xx.xx.ww | [v] Viet Nam  | |
| | Kafka Broker      | Viettel IDC HN | 103.xx.xx.vv | [v] Viet Nam  | |
| | Object Storage    | FPT Cloud      | 103.yy.yy.xx | [v] Viet Nam  | |
| | Backup Storage    | VNPT IDC HCM   | 113.xx.xx.xx | [v] Viet Nam  | |
| +-------------------------------------------------------------------+ |
|                                                                       |
| +-------------------------------------------------------------------+ |
| | GIAM SAT TRAFFIC                                                  | |
| | Canh bao traffic PHI ra nuoc ngoai: 0 (30 ngay qua)              | |
| | Kiem tra cuoi: 2026-03-18 06:00 — Khong phat hien bat thuong     | |
| +-------------------------------------------------------------------+ |
+-----------------------------------------------------------------------+
```

---

## 6. Component Specifications

### 6.1 SecurityKPICard

Card hien thi 1 chi so bao mat/tuan thu tren dashboard.

**Props**:
```typescript
interface SecurityKPICardProps {
  title: string;                    // "MFA Coverage"
  value: string | number;           // "94%" hoac 188
  subtitle?: string;                // "188/200 users"
  status: 'success' | 'warning' | 'danger' | 'neutral';
  icon: React.ReactNode;           // <ShieldCheck />
  onClick?: () => void;            // Navigate to detail
  trend?: {                        // So sanh voi ky truoc
    direction: 'up' | 'down' | 'stable';
    value: string;                 // "+2%"
  };
}
```

**States**:
- Default: background trang, border-left 4px theo status color
- Hover: shadow-md, cursor pointer (neu co onClick)
- Loading: skeleton placeholder
- Error: hien thi icon error + "Khong tai duoc du lieu"

**Responsive**:
- Desktop: 3 cards/hang trong grid
- Tablet: 2 cards/hang
- Mobile: 1 card/hang, full-width

---

### 6.2 BreachCountdownTimer

Timer dem nguoc 72h cho su co vi pham du lieu. Day la component critical — phai chinh xac tung giay.

**Props**:
```typescript
interface BreachCountdownTimerProps {
  deadline: Date;                   // authority_notification_deadline
  status: BreachStatus;            // Trang thai hien tai cua breach
  onExpired?: () => void;          // Callback khi het 72h
  size: 'large' | 'medium' | 'small';
}
```

**Visual behavior**:
- `> 24h`: Mau xanh la (`--breach-timer-safe`), font binh thuong
- `12-24h`: Mau vang (`--breach-timer-caution`), font bold
- `6-12h`: Mau cam (`--breach-timer-urgent`), font bold + icon warning
- `< 6h`: Mau do (`--breach-timer-critical`), font bold + nhap nhay nhe (animation pulse 2s)
- `0h (het han)`: Mau do dam (`--breach-timer-expired`), text "DA QUA HAN", nhap nhay manh hon
- Khi status = NOTIFIED_AUTHORITY: hien thi "Da thong bao" thay vi countdown

**Accessibility**:
- `role="timer"`, `aria-live="polite"` (cap nhat moi 60s cho screen reader)
- `aria-label="Con 18 gio 45 phut 30 giay de thong bao co quan chuc nang"`
- Khi < 6h: `aria-live="assertive"` de thong bao khan cap
- Mau sac kem theo icon (khong chi dung mau de phan biet)

---

### 6.3 ComplianceChecklist

Danh sach cac tieu chi tuan thu voi trang thai.

**Props**:
```typescript
interface ComplianceChecklistProps {
  items: ComplianceCheckItem[];
}

interface ComplianceCheckItem {
  id: string;
  label: string;                   // "RBAC enforcement"
  description?: string;            // "100% API endpoints duoc bao ve"
  status: 'pass' | 'warning' | 'fail' | 'not-assessed';
  regulation?: string;             // "TT 46/2018 Dieu 9"
  lastChecked?: Date;
  onClick?: () => void;            // Navigate to detail
}
```

**Visual**:
- Pass: Icon check xanh la + text binh thuong
- Warning: Icon warning vang + text bold
- Fail: Icon X do + text bold + background do nhat
- Not assessed: Icon dash xam + text italic

---

### 6.4 AuditLogTable

Bang du lieu chuyen dung cho audit trail voi virtual scrolling (antd `Table` + infinite scroll).

**Props**:
```typescript
interface AuditLogTableProps {
  filters: AuditLogFilters;
  onRowClick: (entry: AuditLogEntry) => void;
  onExport: (format: 'pdf' | 'excel') => void;
  pageSize?: number;               // Default 50
}

interface AuditLogFilters {
  dateRange?: [Date, Date];
  userId?: string;
  roles?: string[];
  modules?: string[];
  actions?: AuditAction[];
  severities?: AuditSeverity[];
  resourceId?: string;
  ipAddress?: string;
  searchText?: string;             // Full-text search via Elasticsearch
}
```

**Columns**:
1. Severity indicator (color dot, 8px)
2. Timestamp (format: `DD/MM/YYYY HH:mm:ss`)
3. User (ten + ma nhan vien)
4. Role (badge mau)
5. Action (badge: CREATE xanh, UPDATE vang, DELETE do, BREAK_GLASS do dam)
6. Module (text)
7. Resource (link clickable)
8. IP Address (monospace font)

**Hanh vi**:
- Sort theo timestamp (mac dinh moi nhat truoc)
- Virtual scrolling cho performance voi >10k rows
- Row hover: highlight nhe
- Row click: mo detail drawer (S03)
- Severity filter: multi-checkbox, default tat ca
- Keyboard: Arrow Up/Down di chuyen giua rows, Enter mo detail

---

### 6.5 BreachWorkflowStepper

Horizontal stepper hien thi trang thai workflow 72h.

**Props**:
```typescript
interface BreachWorkflowStepperProps {
  currentStatus: BreachStatus;
  steps: BreachWorkflowStep[];
  onStepComplete: (step: BreachStatus, note: string, attachments?: File[]) => void;
}

type BreachStatus =
  | 'DETECTED'
  | 'ASSESSED'
  | 'CONTAINED'
  | 'NOTIFIED_INTERNAL'
  | 'NOTIFIED_AUTHORITY'
  | 'NOTIFIED_PATIENTS'
  | 'REMEDIATED'
  | 'CLOSED';
```

**Visual**:
- Buoc hoan thanh: circle xanh la + check icon + ten buoc
- Buoc hien tai: circle xanh duong + dot animation + ten buoc bold
- Buoc chua lam: circle xam + so thu tu + ten buoc xam
- Line giua cac buoc: xanh khi hoan thanh, xam khi chua
- Responsive: tren mobile, chuyen sang vertical stepper

---

### 6.6 SessionTimeoutModal

Modal canh bao khi phien sap het han.

**Props**:
```typescript
interface SessionTimeoutModalProps {
  remainingSeconds: number;        // 300 (5 phut)
  onExtend: () => void;           // Gia han phien
  onLogout: () => void;           // Dang xuat ngay
}
```

**Layout**:
```
+------------------------------------------+
|        Phien sap het han                  |
|                                          |
|   Phien dang nhap cua ban se het        |
|   han trong:                            |
|                                          |
|          [  4:32  ]                      |
|                                          |
|   Du lieu dang nhap se duoc luu         |
|   tu dong.                              |
|                                          |
|   [Gia han phien]    [Dang xuat]        |
+------------------------------------------+
```

**Hanh vi**:
- Hien thi 5 phut truoc khi idle timeout (configurable)
- Countdown cap nhat moi giay
- "Gia han phien" gui silent request gia han token
- Khi countdown = 0: tu dong save drafts, revoke token, redirect login
- Khong block interaction voi trang phia sau (overlay semi-transparent)
- Screen reader: `aria-live="assertive"` khi modal hien thi

---

### 6.7 BreakGlassAccessDialog

Modal blocking khi bac si truy cap ho so ngoai pham vi.

**Props**:
```typescript
interface BreakGlassAccessDialogProps {
  patientInfo: { id: string; name: string; };
  doctorInfo: { id: string; name: string; };
  onConfirm: (reason: string, mfaCode: string) => void;
  onCancel: () => void;
}
```

**Layout**:
```
+---------------------------------------------------+
| [!] TRUY CAP KHAN CAP (Break-Glass)               |
+---------------------------------------------------+
|                                                   |
| Ban dang yeu cau truy cap ho so benh nhan         |
| ngoai pham vi binh thuong cua ban.                |
|                                                   |
| Benh nhan: Nguyen Van X (BN-0099)                 |
| Bac si: Le Van C (BS-045)                         |
|                                                   |
| HANH DONG NAY SE:                                 |
| - Duoc ghi nhat ky muc CRITICAL                   |
| - Thong bao ngay cho Truong khoa va CISO          |
| - Cap quyen tam thoi 4 gio, sau do tu dong thu hoi|
|                                                   |
| Ly do cap cuu (bat buoc, toi thieu 20 ky tu):    |
| [Textarea_____________________________________]   |
| [0/20 ky tu toi thieu]                           |
|                                                   |
| Xac thuc MFA:                                     |
| [______] (Nhap ma 6 so tu ung dung xac thuc)     |
|                                                   |
| [Huy]                    [Xac nhan Truy cap]      |
+---------------------------------------------------+
```

**Hanh vi**:
- Modal blocking: khong the tuong tac voi trang phia sau
- Nut "Xac nhan" chi enable khi ly do >= 20 ky tu VA ma MFA da nhap
- Sau khi xac nhan: cap quyen tam thoi, ghi audit CRITICAL, gui notification
- Neu MFA sai: hien thi loi, dem so lan sai (toi da 3 lan, sau do huy yeu cau)
- Khong co nut "Khong hien thi lai" — luon hien thi cho moi lan break-glass

---

### 6.8 ConsentStatusBadge

Badge nho hien thi trang thai dong thuan.

```typescript
interface ConsentStatusBadgeProps {
  status: 'active' | 'withdrawn' | 'expired' | 'not-signed';
  consentType: 'treatment' | 'data-sharing' | 'research' | 'marketing';
}
```

**Visual**:
- Active: Badge xanh la, icon check, text "Da dong thuan"
- Withdrawn: Badge do, icon X, text "Da rut", gach ngang
- Expired: Badge vang, icon clock, text "Het han"
- Not-signed: Badge xam, icon dash, text "Chua ky"

---

## 7. Interaction Patterns

### 7.1 MFA Setup Flow (Modal Full-screen M02)

```
Buoc 1: Chon phuong thuc
  [Card] TOTP App (Google Authenticator, Authy) — Khuyen dung
  [Card] SMS OTP — Gui ma qua tin nhan
  [Card] Email OTP — Gui ma qua email

Buoc 2a (TOTP): Quet QR Code
  [QR Code] ← Nguoi dung quet bang app
  [Secret Key: XXXX-XXXX-XXXX] ← Backup thu cong
  Nhap ma xac nhan tu app: [______]
  [Xac nhan]

Buoc 2b (SMS): Xac nhan so dien thoai
  So dien thoai: 0912-xxx-xxx
  [Gui ma OTP]
  Nhap ma OTP: [______]
  [Xac nhan]

Buoc 3: Recovery Codes
  He thong tao 10 recovery codes:
  [xxxx-xxxx]  [xxxx-xxxx]  [xxxx-xxxx]  [xxxx-xxxx]  [xxxx-xxxx]
  [xxxx-xxxx]  [xxxx-xxxx]  [xxxx-xxxx]  [xxxx-xxxx]  [xxxx-xxxx]

  [!] Hay luu tru cac ma nay o noi an toan. Moi ma chi dung duoc 1 lan.
  [Tai xuong (.txt)]  [Sao chep tat ca]

  [v] Toi da luu tru cac ma recovery o noi an toan
  [Hoan thanh thiet lap]
```

### 7.2 PHI Access Justification Flow

Khi mot user truy cap du lieu PHI ngoai pham vi binh thuong (VD: bac si khoa Noi xem benh nhan khoa Ngoai):

```
1. User click vao ho so benh nhan
2. Backend kiem tra: user co quyen truy cap benh nhan nay khong?
3. Neu KHONG:
   a. Neu user la Doctor: hien thi Break-Glass Dialog (M01)
   b. Neu user khac: hien thi thong bao "Ban khong co quyen truy cap ho so nay"
4. Neu CO nhung benh nhan CHUA dong thuan cho muc dich nay:
   a. Hien thi canh bao: "Benh nhan chua dong thuan [loai]. Vui long thu thap dong thuan truoc."
   b. Link den form consent
```

### 7.3 Breach Notification Quick Action

Khi he thong phat hien su co bao mat muc CRITICAL:

```
1. Push notification (bell icon do) + Toast notification (goc tren phai)
2. Dong thoi gui email + SMS cho CISO va Giam doc
3. Toast co nut "Xem chi tiet" navigate den S07
4. Neu la data breach: tu dong tao breach_incident record va bat dau countdown 72h
5. Dashboard (S01) cap nhat realtime: Breach card hien thi voi countdown
```

### 7.4 Session Timeout Auto-Save

```
1. Sau 25 phut khong tuong tac: hien thi SessionTimeoutModal (M03)
2. Modal hien thi countdown 5 phut
3. Neu user click "Gia han": gui POST /auth/refresh, dong modal, reset timer
4. Neu countdown = 0:
   a. Thu thap tat ca form data dang mo (React state)
   b. Luu vao localStorage voi key `draft_{userId}_{route}_{timestamp}`
   c. Revoke refresh token (POST /auth/logout)
   d. Redirect ve /login voi query param `?session=expired`
5. Sau khi dang nhap lai:
   a. Kiem tra localStorage co draft khong
   b. Neu co: hien thi notification "Phien da het han. Du lieu nhap do da duoc khoi phuc."
   c. Tu dong restore form data
   d. Xoa draft khoi localStorage sau 24h
```

### 7.5 Keyboard Shortcuts cho Security Module

| Phim tat | Hanh dong | Man hinh |
|----------|-----------|----------|
| `Ctrl+Shift+A` | Mo Audit Trail | Toan module |
| `Ctrl+Shift+B` | Mo Breach Management | Toan module |
| `Ctrl+Shift+S` | Mo Security Dashboard | Toan module |
| `Ctrl+F` | Focus vao o tim kiem | Audit Trail, Incidents |
| `Ctrl+E` | Xuat bao cao (PDF) | Audit Trail, Reports |
| `Esc` | Dong drawer/modal hien tai | Toan module |
| `Enter` | Mo chi tiet row dang chon | Tables |
| `Arrow Up/Down` | Di chuyen giua rows | Tables |

---

## 8. Security UX Patterns

### 8.1 Multi-Factor Authentication (MFA) UX

**Nguyen tac thiet ke**:
- MFA khong duoc la "rao can" qua lon cho nhan vien y te dang gap ap luc thoi gian
- Nhung MFA phai bat buoc cho truy cap PHI — day la yeu cau phap ly va patient safety
- Can bang: MFA chi yeu cau khi dang nhap (khong yeu cau lai trong phien), tru khi truy cap break-glass

**Thinh hanh vi**:
1. Dang nhap binh thuong: Username + Password -> MFA code -> Done (toi da 30 giay)
2. Mat thiet bi MFA: Recovery code (1 lan dung) -> Lien he Admin reset
3. Admin bat buoc MFA moi: User thay man hinh setup khi dang nhap lan toi
4. TOTP duoc khuyen dung vi nhanh nhat (khong doi tin nhan)

### 8.2 PHI Access Justification UX

**Nguyen tac**:
- Khong block truy cap trong truong hop cap cuu (patient safety > security friction)
- Nhung moi truy cap ngoai pham vi deu phai co ly do va duoc ghi log
- Break-glass la "cua kinh khong duoc mo": bac si BIET la hanh dong nay se bi review

**Anti-patterns can tranh**:
- KHONG hien thi confirm dialog cho moi lan xem ho so binh thuong (alert fatigue)
- KHONG yeu cau ly do cho truy cap TRONG pham vi quyen binh thuong
- KHONG cho phep "Bo qua" break-glass dialog ma khong nhap ly do

### 8.3 Breach Notification 72h UX

**Nguyen tac**:
- Countdown phai luon hien thi (khong duoc an)
- Moi buoc workflow phai RO RANG nguoi chiu trach nhiem la ai
- Template bao cao PHAI san sang — khong de CISO phai soan tu dau khi dang hoang loat
- Escalation tu dong khi sap het han — khong phu thuoc vao 1 nguoi

### 8.4 Consent Collection UX

**Nguyen tac**:
- Dong thuan phai "rieng biet cho tung muc dich" (ND 13/2023 Dieu 11)
- Benh nhan co the dong y loai nay, tu choi loai khac
- Ngon ngu consent form phai DE HIEU cho benh nhan (khong dung thuat ngu phap ly kho)
- Phuong thuc ky: chu ky dien tu tren tablet (finger/stylus) hoac USB token

---

## 9. Tuan thu ND 13/2023/ND-CP (PDPD) — Yeu cau UI

### 9.1 Quyen cua Chu the Du lieu (Dieu 9) — UI Support

| Quyen | UI Component | Man hinh |
|-------|-------------|----------|
| Quyen biet | Consent form hien thi muc dich xu ly du lieu | S08 Consent |
| Quyen dong thuan | Form ky dong thuan tung loai | S08 Consent |
| Quyen truy cap | DSAR workflow (Post-MVP) | S17 Reports |
| Quyen rut dong thuan | Nut "Rut dong thuan" tren Patient Portal | S08 Consent |
| Quyen xoa | Data erasure workflow (Post-MVP) | S17 Reports |
| Quyen han che xu ly | Consent cho tung muc dich rieng biet | S08 Consent |
| Quyen di chuyen du lieu | FHIR Bundle export (Post-MVP) | S17 Reports |

### 9.2 Thong bao Vi pham 72h (Dieu 26) — UI Flow

Toan bo workflow duoc ho tro boi S06 + S07 voi:
- Timer countdown chinh xac
- Template bao cao theo mau A05
- Escalation tu dong
- Audit trail bat bien cho moi buoc

### 9.3 DPIA bat buoc (Dieu 24) — UI Flow

S14 + S15 cung cap:
- Template DPIA voi checklist rui ro san
- Workflow phe duyet (DRAFT -> UNDER_REVIEW -> APPROVED/REJECTED)
- Luu tru lich su DPIA cho kiem tra

---

## 10. Responsive & Accessibility

### 10.1 Responsive Strategy

**Desktop (>= 1280px)** — Primary device cho Security/Compliance team:
- Full-featured, multi-panel layout
- Dashboard 3-column grid
- Side navigation luon hien thi
- Tables hien thi day du cac cot
- Keyboard shortcuts active

**Tablet (768px - 1279px)** — Secondary, dung khi di hop/review:
- Dashboard 2-column grid
- Side navigation collapse thanh hamburger menu
- Tables an cot it quan trong (IP, User Agent)
- Drawers full-width thay vi 560px

**Mobile (< 768px)** — Hien gioi, chi alerts va quick actions:
- Dashboard 1-column, chi KPI cards va breach countdown
- Tables chuyen sang card layout
- Chi hien thi man hinh quan trong: Dashboard, Breach, Incidents
- Push notification cho CRITICAL alerts
- Khong ho tro full audit trail search (chuyen sang desktop)

### 10.2 Accessibility (WCAG 2.2 AA)

| Tieu chi | Yeu cau | Ap dung |
|----------|---------|---------|
| Color Contrast | 4.5:1 (text binh thuong), 3:1 (text lon) | Toan module — tat ca severity colors da kiem tra |
| Color + Icon | Moi trang thai deu co icon kem theo mau sac | Severity badges, compliance status, consent status |
| Touch Target | 44x44px minimum | Nut tren mobile/tablet, toggle switches |
| Keyboard Nav | Tab order logic, Enter/Space activate, Esc close | Tables, modals, drawers, forms |
| Screen Reader | aria-label, aria-live, role attributes | Timer (role="timer"), tables, forms |
| Focus Visible | Outline 2px solid xanh duong khi focus | Tat ca interactive elements |
| Text Scaling | Ho tro zoom 200% khong bi mat layout | Responsive layout tu dieu chinh |
| Reduced Motion | Tat animation khi `prefers-reduced-motion: reduce` | Countdown pulse, stepper animation |
| Error Messages | Inline, ro rang, goi y cach sua | Form validation, MFA errors |
| Language | `lang="vi"` tren HTML root | Toan module |

### 10.3 Cac truong hop Accessibility dac biet

**Countdown Timer (BreachCountdownTimer)**:
- Screen reader doc gia tri moi 60 giay (khong doc moi giay — tranh spam)
- Khi < 6h: doc moi 15 phut + aria-live="assertive"
- Khi het han: doc 1 lan "Countdown da het. Hay thong bao co quan chuc nang ngay."

**Audit Log Table**:
- `role="table"` voi `aria-label="Bang nhat ky kiem toan"`
- Moi row co `aria-label` tom tat: "Nguyen Van A, Doctor, cap nhat benh an BN-0012, luc 10:23"
- Filter thay doi -> `aria-live="polite"` thong bao "Ket qua: 12,456 entries"

**Break-Glass Dialog**:
- `role="alertdialog"` voi `aria-describedby` mo ta hau qua
- Focus trap trong modal
- Screen reader doc: "Canh bao: Ban dang yeu cau truy cap khan cap. Hanh dong nay se duoc ghi nhat ky."

---

## 11. Vietnamese Localization

### 11.1 Thuat ngu chuyen nganh (Glossary UI Labels)

| Tieng Anh | Tieng Viet (UI) | Ghi chu |
|-----------|-----------------|---------|
| Compliance & Security | Tuan thu & Bao mat | Tieu de module |
| Audit Trail | Nhat ky Kiem toan | Menu + header |
| Immutable Audit Log | Nhat ky bat bien | Tooltip giai thich |
| Access Control | Kiem soat Truy cap | Menu |
| RBAC Matrix | Ma tran Quyen | |
| Multi-Factor Authentication | Xac thuc Da yeu to | |
| Breach Notification | Thong bao Vi pham Du lieu | |
| Consent Management | Quan ly Dong thuan | |
| Data Retention | Luu tru Du lieu | |
| Encryption | Ma hoa | |
| Session Management | Quan ly Phien | |
| Digital Signature | Chu ky so | |
| DPIA | Danh gia Tac dong BVDL | Viet tat: Bao Ve Du Lieu |
| Data Localization | Luu tru Noi dia | |
| Break-glass Access | Truy cap Khan cap | |
| Hash Chain | Chuoi bam | |
| Key Rotation | Xoay khoa ma hoa | |
| Tenant Isolation | Cach ly du lieu tenant | |
| PHI | Thong tin suc khoe duoc bao ve | |
| PII | Thong tin ca nhan dinh danh | |
| Recovery Code | Ma khoi phuc | |
| Force Logout | Buoc dang xuat | |
| Compliance Score | Diem tuan thu | |

### 11.2 Format du lieu

| Loai | Format | Vi du |
|------|--------|-------|
| Ngay thang | DD/MM/YYYY | 18/03/2026 |
| Gio | HH:mm:ss | 10:23:45 |
| Ngay gio day du | DD/MM/YYYY HH:mm:ss | 18/03/2026 10:23:45 |
| Countdown | HH:mm:ss | 48:23:15 |
| Ty le | XX% | 94% |
| So luong | Dau cham phan cach hang nghin | 12.456 |
| IP Address | Giu nguyen (khong localize) | 192.168.1.100 |
| Hash | Giu nguyen, monospace font | 8a3f...c21b |

### 11.3 Messages va Thong bao

**Error messages** (tieng Viet, ro rang, goi y hanh dong):
```
- "Ma MFA khong chinh xac. Vui long kiem tra lai. Con {n} lan thu."
- "Phien dang nhap da het han. Du lieu nhap do da duoc luu tu dong."
- "Ban khong co quyen truy cap ho so nay. Lien he quan tri vien."
- "Ly do truy cap khan cap phai co it nhat 20 ky tu."
- "Thoi han luu tru khong duoc nho hon {n} nam theo quy dinh {ten_quy_dinh}."
```

**Success messages**:
```
- "Dong thuan da duoc ghi nhan thanh cong."
- "Phien dang nhap da duoc gia han."
- "Bao cao vi pham da duoc tao va luu tru."
- "DPIA da duoc gui de phe duyet."
- "Khoa ma hoa da duoc xoay thanh cong."
```

**Warning messages**:
```
- "Canh bao: Benh nhan chua dong thuan cho muc dich {muc_dich}."
- "Canh bao: Phien dang nhap se het han trong {n} phut."
- "Canh bao: Con {n} gio de thong bao co quan chuc nang ve su co vi pham."
- "Canh bao: Chung thu so cua ban se het han trong {n} ngay."
```

---

## 12. Usability Testing Plan

### 12.1 Test Scenarios

| STT | Scenario | Persona | Metric |
|-----|----------|---------|--------|
| T01 | Tim kiem audit log cua 1 benh nhan cu the trong 7 ngay qua | CISO | Task time < 30s |
| T02 | Bao cao su co vi pham du lieu moi va bat dau workflow 72h | CISO | Task time < 120s, Error rate 0% |
| T03 | Chuyen buoc workflow breach tu ASSESSED sang CONTAINED | CISO | Task time < 60s |
| T04 | Xem compliance score va xac dinh hang muc khong dat | Compliance Mgr | Task time < 15s |
| T05 | Tao DPIA cho tinh nang moi voi template san | Compliance Mgr | Task time < 300s |
| T06 | Force logout 1 user cu the | System Admin | Task time < 20s |
| T07 | Them IP vao whitelist voi het han 7 ngay | System Admin | Task time < 30s |
| T08 | Thiet lap MFA (TOTP) lan dau | Nhan vien moi | Task time < 120s, Error rate < 5% |
| T09 | Thuc hien break-glass access voi ly do va MFA | Bac si cap cuu | Task time < 45s |
| T10 | Gia han phien khi thay session timeout warning | Bac si | Task time < 5s |

### 12.2 Success Metrics tong the

| Metric | Muc tieu |
|--------|----------|
| SUS Score | >= 75 (above average) |
| Task completion rate | >= 95% |
| Error rate (MFA setup) | < 5% |
| Error rate (breach report) | 0% (critical workflow) |
| Time to find audit entry | < 30 giay |
| Time to report breach | < 2 phut |
| Compliance dashboard comprehension | >= 90% hieu dung trang thai |
| WCAG AA compliance | 100% |
| Keyboard-only task completion | >= 95% cac tac vu |

---

## 13. Design Tokens Summary (antd + Tailwind CSS)

### 13.1 antd Theme Token Override

```typescript
// theme/security-module.ts
import type { ThemeConfig } from 'antd';

export const securityModuleTheme: ThemeConfig = {
  token: {
    colorPrimary: '#2563EB',
    colorSuccess: '#16A34A',
    colorWarning: '#CA8A04',
    colorError: '#DC2626',
    colorInfo: '#2563EB',
    borderRadius: 6,
    fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif",
    fontFamilyCode: "'JetBrains Mono', 'Fira Code', monospace",
    fontSize: 14,
  },
  components: {
    Table: {
      headerBg: '#F8FAFC',
      headerColor: '#334155',
      rowHoverBg: '#F1F5F9',
      cellPaddingBlock: 12,
      cellPaddingInline: 16,
    },
    Badge: {
      statusSize: 8,
    },
    Modal: {
      titleFontSize: 18,
    },
    Steps: {
      iconSize: 32,
      iconFontSize: 14,
    },
  },
};
```

### 13.2 Tailwind CSS Extend

```javascript
// tailwind.config.js (extend)
module.exports = {
  theme: {
    extend: {
      colors: {
        security: {
          critical: '#991B1B',
          'critical-bg': '#FEF2F2',
          high: '#C2410C',
          'high-bg': '#FFF7ED',
          medium: '#A16207',
          'medium-bg': '#FEFCE8',
          low: '#1D4ED8',
          'low-bg': '#EFF6FF',
        },
        compliance: {
          pass: '#166534',
          'pass-bg': '#F0FDF4',
          warning: '#854D0E',
          'warning-bg': '#FEFCE8',
          fail: '#991B1B',
          'fail-bg': '#FEF2F2',
          na: '#6B7280',
          'na-bg': '#F9FAFB',
        },
        breach: {
          safe: '#16A34A',
          caution: '#CA8A04',
          urgent: '#EA580C',
          critical: '#DC2626',
          expired: '#7F1D1D',
        },
        audit: {
          create: '#16A34A',
          read: '#2563EB',
          update: '#CA8A04',
          delete: '#DC2626',
          login: '#7C3AED',
          logout: '#6B7280',
          export: '#0891B2',
          'break-glass': '#BE123C',
        },
      },
      animation: {
        'pulse-slow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'pulse-fast': 'pulse 1s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
};
```

---

## 14. Handoff Notes cho Frontend Team

### 14.1 Tech Stack Specifics

- **Framework**: Next.js 14 (App Router) + TypeScript strict
- **UI Library**: antd (Ant Design) — dung cho Table, Steps, Modal, Form, Badge, Progress, Timeline, DatePicker
- **Styling**: Tailwind CSS — dung cho layout, spacing, custom colors, responsive
- **State**: Zustand cho global state (session countdown, breach timers)
- **Data Fetching**: TanStack Query cho API calls (audit log search, dashboard data)
- **Form**: React Hook Form + Zod validation (DPIA form, breach report form, IP rule form)
- **Charts**: Recharts hoac antd Charts cho dashboard visualizations
- **Realtime**: WebSocket (hoac SSE) cho dashboard realtime update, session countdown
- **i18n**: next-intl voi Vietnamese labels (section 11)

### 14.2 API Endpoints can thiet (tham chieu BA doc section 7)

| Screen | Primary API | Method |
|--------|------------|--------|
| S01 Dashboard | `/v1/compliance/dashboard` | GET |
| S02 Audit Trail | `/v1/audit-logs/search` | POST (Elasticsearch) |
| S03 Audit Detail | `/v1/audit-logs/:id` | GET |
| S04 RBAC Matrix | `/v1/rbac/matrix` | GET |
| S05 MFA Config | `/v1/mfa/policy` | GET/PUT |
| S06 Breach List | `/v1/breach-incidents` | GET |
| S07 Breach Detail | `/v1/breach-incidents/:id` | GET/PUT |
| S08 Consent | `/v1/consent-records` | GET/POST |
| S11 Sessions | `/v1/sessions/active` | GET |
| S12 IP Rules | `/v1/ip-access-rules` | GET/POST/PUT/DELETE |
| S13 Encryption | `/v1/encryption/status` | GET |
| S14 DPIA List | `/v1/dpia-records` | GET |
| S15 DPIA Detail | `/v1/dpia-records/:id` | GET/POST/PUT |
| S16 Retention | `/v1/data-retention/policy` | GET/PUT |

### 14.3 Priority Implementation Order (MVP)

1. **Sprint 1-2 (Phase 0)**: MFA Setup Flow (M02), Session Timeout Modal (M03), Break-Glass Dialog (M01)
2. **Sprint 3-5 (Phase 1)**: Audit Trail Viewer (S02+S03), RBAC Matrix (S04), MFA Config (S05)
3. **Sprint 6-8 (Phase 2)**: Security Dashboard (S01), Breach Management (S06+S07), Consent Management (S08)
4. **Sprint 9-10 (Phase 3)**: Encryption Status (S13), DPIA (S14+S15), Data Retention (S16), IP Rules (S12)

---

> **Tong ket**: Tai lieu nay dinh nghia UX Design cho Module 16 — Tuan thu & Bao mat voi 20 man hinh/component chinh, 10 modal/drawer, security-specific design tokens, 4 user personas, va interaction patterns cho cac tinh huong security-critical (MFA, break-glass, breach 72h, session timeout). Moi quyet dinh thiet ke deu can nhac: (1) patient safety, (2) regulatory compliance (ND 13/2023, TT 46/2018), (3) clinical efficiency, va (4) accessibility (WCAG 2.2 AA).
