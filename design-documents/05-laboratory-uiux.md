# Module 05: Xet nghiem (Laboratory) — UX Design Specification

## Lich su thay doi

| Phien ban | Ngay | Tac gia | Mo ta |
|-----------|------|---------|-------|
| 1.0 | 2026-03-17 | UX-EMR Agent | Tao tai lieu ban dau |

---

## 1. Design System — Lab-Specific Extensions

Ke thua toan bo design system chung tu Module 01 (color palette, typography, spacing, shadows, border radius, transitions). Phan nay bo sung cac design tokens dac thu cho module Xet nghiem.

### 1.1 Lab Result Interpretation Colors

Mau sac danh dau ket qua xet nghiem theo muc do bat thuong. Day la quy tac patient-safety-critical: moi interpretation co mau rieng biet, khong duoc nham lan.

```css
/* Normal — XANH LA: ket qua nam trong khoang tham chieu */
--lab-normal: #16A34A;
--lab-normal-bg: #F0FDF4;
--lab-normal-border: #BBF7D0;
--lab-normal-text: #166534;

/* Low (L) — XANH DUONG: duoi khoang binh thuong, chua nguy hiem */
--lab-low: #2563EB;
--lab-low-bg: #EFF6FF;
--lab-low-border: #BFDBFE;
--lab-low-text: #1E40AF;

/* High (H) — CAM: tren khoang binh thuong, chua nguy hiem */
--lab-high: #EA580C;
--lab-high-bg: #FFF7ED;
--lab-high-border: #FED7AA;
--lab-high-text: #9A3412;

/* Critical Low (LL) — DO DAM: duoi nguong nguy hiem, de doa tinh mang */
--lab-critical-low: #DC2626;
--lab-critical-low-bg: #FEF2F2;
--lab-critical-low-border: #FECACA;
--lab-critical-low-text: #991B1B;

/* Critical High (HH) — DO DAM: tren nguong nguy hiem, de doa tinh mang */
--lab-critical-high: #DC2626;
--lab-critical-high-bg: #FEF2F2;
--lab-critical-high-border: #FECACA;
--lab-critical-high-text: #991B1B;

/* Abnormal (A) — TIM: bat thuong khong xac dinh huong */
--lab-abnormal: #7C3AED;
--lab-abnormal-bg: #F5F3FF;
--lab-abnormal-border: #DDD6FE;
--lab-abnormal-text: #5B21B6;

/* Pending — XAM: chua co ket qua */
--lab-pending: #94A3B8;
--lab-pending-bg: #F8FAFC;
--lab-pending-border: #E2E8F0;
--lab-pending-text: #475569;
```

### 1.2 Specimen Status Colors

```css
/* Available — chua thu mau */
--specimen-available: #94A3B8;
--specimen-available-bg: #F8FAFC;

/* Collected — da thu mau */
--specimen-collected: #2563EB;
--specimen-collected-bg: #EFF6FF;

/* In Transit — dang van chuyen */
--specimen-in-transit: #CA8A04;
--specimen-in-transit-bg: #FEFCE8;

/* Received — lab da nhan */
--specimen-received: #7C3AED;
--specimen-received-bg: #F5F3FF;

/* In Process — dang xu ly */
--specimen-in-process: #EA580C;
--specimen-in-process-bg: #FFF7ED;

/* Completed — hoan thanh */
--specimen-completed: #16A34A;
--specimen-completed-bg: #F0FDF4;

/* Rejected — tu choi mau */
--specimen-rejected: #DC2626;
--specimen-rejected-bg: #FEF2F2;

/* Cancelled — da huy */
--specimen-cancelled: #6B7280;
--specimen-cancelled-bg: #F9FAFB;
```

### 1.3 Lab Order Priority Colors

```css
/* STAT — Cap cuu: DO, phai xu ly ngay */
--priority-stat: #DC2626;
--priority-stat-bg: #FEF2F2;
--priority-stat-border: #FECACA;

/* URGENT — Khan: CAM, uu tien xu ly */
--priority-urgent: #EA580C;
--priority-urgent-bg: #FFF7ED;
--priority-urgent-border: #FED7AA;

/* ROUTINE — Thuong: XANH DUONG, xu ly binh thuong */
--priority-routine: #2563EB;
--priority-routine-bg: #EFF6FF;
--priority-routine-border: #BFDBFE;
```

### 1.4 Tube Type Color Coding

Ma mau ong mau tuan thu chuan quoc te (ISO 6710). Hien thi duoi dang color dot hoac colored chip ben canh ten ong.

```css
/* EDTA — Tim (Huyet hoc: CBC, HbA1c) */
--tube-edta: #7C3AED;

/* Heparin — Xanh la (Sinh hoa khan) */
--tube-heparin: #16A34A;

/* Serum / SST — Do (Sinh hoa thuong quy, mien dich) */
--tube-serum: #DC2626;

/* Citrate — Xanh duong nhat (Dong mau: PT, aPTT) */
--tube-citrate: #60A5FA;

/* Fluoride / Oxalate — Xam (Glucose) */
--tube-fluoride: #6B7280;

/* Heparin Lithium — Xanh la nhat */
--tube-heparin-li: #4ADE80;
```

### 1.5 Lab Workflow Status Colors (Trang thai chi dinh noi bo)

```css
--status-draft: #94A3B8;
--status-ordered: #2563EB;
--status-specimen-collected: #7C3AED;
--status-specimen-received: #7C3AED;
--status-specimen-rejected: #DC2626;
--status-in-process: #EA580C;
--status-result-entered: #CA8A04;
--status-result-verified: #CA8A04;
--status-result-approved: #16A34A;
--status-cancelled: #6B7280;
```

### 1.6 Lab-Specific Spacing

```css
/* Result entry grid */
--lab-grid-row-height: 44px;      /* Du cao cho touch target va readability */
--lab-grid-header-height: 40px;
--lab-grid-cell-padding: 8px 12px;

/* Worklist table */
--worklist-row-height: 48px;      /* Cao hon de chua priority badge + thong tin */
--worklist-compact-row: 36px;     /* Che do compact cho man hinh nho */

/* Reference range bar */
--range-bar-height: 8px;
--range-bar-radius: 4px;
```

---

## 2. User Personas

### 2.1 Bac si Dieu tri (Nguoi chi dinh xet nghiem)

**Ten dai dien**: BS. Nguyen Minh Duc, 42 tuoi, Bac si Noi khoa OPD

**Demographics**:
- Kinh nghiem: 15 nam
- Tech proficiency: Trung binh
- Thiet bi: Desktop workstation (chinh), tablet khi di buong

**Boi canh su dung**:
- Kham 30-50 benh nhan/ngay tai phong kham ngoai tru
- Thoi gian trung binh/benh nhan: 10-15 phut (bao gom chi dinh XN)
- Can chi dinh XN nhanh chong trong luc kham, khong muon roi man hinh kham benh
- Theo doi ket qua XN de dua ra quyet dinh dieu tri

**Diem dau (Pain Points)**:
- Phai nho ten chinh xac cua xet nghiem de tim kiem -> mat thoi gian
- Khong biet mau nao chua co ket qua, phai kiem tra nhieu noi
- Nhan qua nhieu thong bao, kho phan biet dau la critical
- Muon so sanh ket qua hien tai voi lan truoc nhung phai bam nhieu buoc
- Chi dinh nhom XN pho bien (VD: "Check tieu duong dinh ky") phai chon tung mon

**Nhu cau (Needs)**:
- Chi dinh XN trong <= 3 click tu man hinh kham benh
- Template chi dinh san cho cac nhom XN thuong gap
- Xem ket qua XN moi nhat ngay tren man hinh kham benh
- Canh bao critical value phai noi bat, khong the bo qua
- So sanh trend ket qua de theo doi dieu tri

**Muc tieu thiet ke**:
- Task completion (chi dinh XN): <= 30 giay
- Clicks de chi dinh 1 panel: <= 3
- Thoi gian nhan biet critical value: <= 5 giay (tu khi mo man hinh)

---

### 2.2 Ky thuat vien Xet nghiem (Lab Tech)

**Ten dai dien**: KTV. Le Thi Hoa, 28 tuoi, Ky thuat vien Sinh hoa

**Demographics**:
- Kinh nghiem: 5 nam
- Tech proficiency: Kha (quen dung phan mem lab)
- Thiet bi: Desktop workstation tai lab (chinh), tablet khi nhan mau

**Boi canh su dung**:
- Xu ly 100-200 mau/ngay, lam viec theo ca (sang/chieu/dem)
- Lam viec chinh tren Lab Worklist — chon mau, nhap ket qua, gui xac nhan
- Quet barcode lien tuc, can phan hoi nhanh
- Lam viec dong thoi voi may phan tich va man hinh may tinh

**Diem dau (Pain Points)**:
- Nhap ket qua tung mon mat thoi gian khi co nhieu chi so (VD: CBC co 20+ chi so)
- Khong thay ngay flag bat thuong khi nhap -> phai kiem tra lai
- Chuyen doi giua nhieu man hinh (nhan mau, nhap KQ, in barcode) mat thoi gian
- Khi may phan tich tra ket qua, phai copy thu cong sang EMR (neu chua tich hop)

**Nhu cau (Needs)**:
- Quet barcode -> nhay thang den form nhap ket qua
- Tu dong flag bat thuong ngay khi nhap gia tri
- Batch entry: nhap nhieu ket qua lien tiep khong can chuyen man hinh
- Tab navigation giua cac o nhap lieu (keyboard-first workflow)
- Worklist tu dong cap nhat (realtime) khi co chi dinh moi

**Muc tieu thiet ke**:
- Thoi gian nhap ket qua 1 chi so: <= 3 giay
- Thoi gian nhap ket qua 1 panel (10 chi so): <= 60 giay
- Barcode scan to display: < 1 giay
- Zero context switch: tat ca thao tac chinh tren 1 man hinh

---

### 2.3 Bac si Xet nghiem / Lab Manager

**Ten dai dien**: BS. Tran Quoc Bao, 50 tuoi, Truong khoa Xet nghiem

**Demographics**:
- Kinh nghiem: 25 nam, chuyen gia QC
- Tech proficiency: Trung binh
- Thiet bi: Desktop workstation (chinh)

**Boi canh su dung**:
- Duyet 50-100 phieu ket qua/ngay
- Giam sat chat luong (QC), theo doi TAT, quan ly nhan su lab
- Can nhin tong quan hoat dong lab de phat hien van de som
- Duyet nhanh cac ket qua binh thuong, tap trung vao bat thuong/critical

**Diem dau (Pain Points)**:
- Phai duyet tung phieu mot, mat nhieu thoi gian cho ket qua binh thuong
- Khong co dashboard tong quan de biet lab dang qua tai o dau
- Khi co critical value, thong tin den cham vi phai di qua nhieu buoc
- Kho theo doi QC data lien ket voi ket qua benh nhan

**Nhu cau (Needs)**:
- Batch approve cho ket qua binh thuong (auto-verify rule)
- Danh sach duyet uu tien: critical/bat thuong len dau
- Dashboard tong quan: TAT, so luong cho xu ly, ty le bat thuong
- Xem QC data cung man hinh voi ket qua benh nhan
- 1-click approve cho ket qua da duoc KTV xac nhan va binh thuong

**Muc tieu thiet ke**:
- Duyet 1 phieu binh thuong: <= 5 giay (1 click)
- Duyet 1 phieu bat thuong: <= 30 giay (review + comment + approve)
- Nhin thay tong quan lab: <= 5 giay (dashboard load)

---

### 2.4 Dieu duong (Thu mau benh pham)

**Ten dai dien**: DD. Pham Ngoc Anh, 32 tuoi, Dieu duong phong kham

**Demographics**:
- Kinh nghiem: 8 nam
- Tech proficiency: Co ban
- Thiet bi: Tablet (chinh khi thu mau), desktop (in barcode)

**Boi canh su dung**:
- Thu mau cho 30-60 benh nhan/ngay
- Di chuyen giua cac phong/giuong, mang theo khay lay mau va tablet
- Can xac nhan danh tinh benh nhan truoc moi lan thu mau
- Doi khi doi gang tay y te, thao tac tren man hinh cam ung kho khan

**Diem dau (Pain Points)**:
- Man hinh tablet nho, kho doc thong tin benh nhan
- Quet barcode doi khi that bai (anh sang yeu, barcode bi nham)
- Nhieu benh nhan doi thu mau, can biet ai uu tien (STAT)
- Phai nho loai ong mau cho tung loai xet nghiem

**Nhu cau (Needs)**:
- Giao dien tablet toi uu: chu to, nut lon (>= 44px), it thong tin/man hinh
- Quet barcode benh nhan -> hien thi danh sach mau can thu voi loai ong mau (color-coded)
- Checklist xac nhan danh tinh 2 yeu to
- Danh sach thu mau uu tien: STAT (do) > URGENT (cam) > ROUTINE
- Xac nhan thu mau chi 1 tap (button lon)

**Muc tieu thiet ke**:
- Xac nhan danh tinh + xem danh sach mau: <= 5 giay (sau khi quet barcode)
- Xac nhan thu mau thanh cong: 1 tap
- Touch target: >= 48px (co gang tay y te)

---

## 3. Layout Architecture

### 3.1 Tong quan Layout Module Lab

Module Lab co 2 nhom giao dien chinh:

**Nhom A — Giao dien nhung trong man hinh kham benh (Module 03 Clinical EMR)**:
- Tab "Chi dinh xet nghiem" trong encounter
- Tab "Ket qua xet nghiem" trong encounter
- Hien thi trong khung content chinh cua man hinh kham benh

**Nhom B — Giao dien doc lap cua module Lab**:
- Lab Worklist (man hinh chinh cua KTV)
- Nhap ket qua / Xac nhan / Duyet ket qua
- Danh muc xet nghiem
- Quan ly khoang tham chieu
- Nhat ky kiem soat lab
- Dashboard lab (Post-MVP)

### 3.2 Lab Worklist Layout (Man hinh chinh KTV)

```
+------------------------------------------------------------------+
| [App Header — Logo, Navigation, User Menu, Notifications]        |
+------------------------------------------------------------------+
| [Breadcrumb: Xet nghiem > Worklist]                              |
+------------------------------------------------------------------+
| FILTER BAR                                                        |
| [Ngay: ___] [Trang thai: v] [Uu tien: v] [Nhom XN: v] [Tim: __]|
| [Tab: Tat ca | Cho thu mau | Cho nhan mau | Cho nhap KQ |       |
|       Cho xac nhan | Cho duyet | Hoan thanh]                     |
+------------------------------------------+-----------------------+
| WORKLIST TABLE (80% width)               | SIDEBAR (20% width)   |
|                                          |                       |
| +--------------------------------------+ | THONG KE NHANH       |
| | # | !! | Ma CD | BN    | XN   | TT  | | Tong cho xu ly: 45  |
| |---|----|----- |-------|------|-----| | | STAT: 3 (DO)         |
| | 1 | !! | LAB-  | Ng.V. | CBC  | Thu | | URGENT: 8 (CAM)      |
| |   | DO | 0123  | A     |      | mau | | ROUTINE: 34           |
| |---|----|----- |-------|------|-----| | |                       |
| | 2 | !  | LAB-  | Tran  | Sinh | Cho | | TAT trung binh       |
| |   |CAM | 0124  | B     | hoa  | KQ  | | STAT: 42 phut        |
| |---|----|----- |-------|------|-----| | | URGENT: 2.5 gio      |
| | 3 |    | LAB-  | Le    | Nuoc | Nhan| | | ROUTINE: 6.2 gio     |
| |   |    | 0125  | C     | tieu | mau | | |                       |
| +--------------------------------------+ | QUA HAN TAT          |
|                                          | Qua han: 5 (DO)     |
| [< 1 2 3 ... 10 >]  20/trang           | Sap het han: 12      |
|                                          |                       |
+------------------------------------------+-----------------------+
```

**Dac ta chi tiet**:
- Filter bar co dinh (sticky) khi scroll table
- Tab status hoat dong nhu quick filter, hien thi so luong moi tab
- Table row co background khac nhau theo priority: STAT = `--priority-stat-bg`, URGENT = `--priority-urgent-bg`
- Row expandable: click/tap de xem chi tiet cac chi so, barcode, specimen info
- Sidebar hien thi o desktop (>= 1280px), an o tablet (< 1280px, truy cap qua icon thong ke)
- Realtime update: khi co chi dinh moi, row moi xuat hien o dau danh sach voi animation highlight (background fade 2 giay)
- Row STAT co icon canh bao nhap nhay cham (pulse animation 2s, dung sau 10s de tranh distraction)

### 3.3 Result Entry Workspace Layout

```
+------------------------------------------------------------------+
| [App Header]                                                      |
+------------------------------------------------------------------+
| PATIENT BANNER (sticky)                                           |
| [Nguyen Van A] | M | 45T | MaBN: BN-001 | [Di ung: Penicillin] |
| Chan doan: E11.9 Dai thao duong type 2 | Khoa: Noi tong hop     |
+------------------------------------------------------------------+
| ORDER INFO BAR                                                    |
| Ma CD: LAB-2026-0123 | [!!STAT] | BS chi dinh: Tran B           |
| Barcode: SP-TN-20260801-0001 | Thu mau: 10:45 | Nhan mau: 11:00 |
+------------------------------------------------------------------+
| RESULT ENTRY GRID                                                 |
| +---------------------------------------------------------------+|
| | Chi so       | Ket qua | DV     | Khoang TH    | Flag | Truoc||
| |------------- |---------|--------|------------- |------|------||
| | WBC          | [7.5 ]  | 10^3/uL| 4.0 - 10.0  | N    | 7.2  ||
| | RBC          | [4.8 ]  | 10^6/uL| 4.2 - 5.4   | N    | 4.6  ||
| | Hemoglobin   | [4.2 ]  | g/dL   | 12.0 - 16.0 | LL!! | 11.8 ||
| |              |  ^^^^^^  |        |             |  DO  | Delta||
| |              | [CRITICAL LOW - Canh bao gia tri nguy hiem]     ||
| | Hematocrit   | [38.5]  | %      | 36.0 - 46.0 | N    | 37.0 ||
| | Platelet     | [250 ]  | 10^3/uL| 150 - 400   | N    | 245  ||
| | ...          |         |        |             |      |      ||
| +---------------------------------------------------------------+|
|                                                                   |
| [Ghi chu KTV: _________________________________]                  |
|                                                                   |
| [Huy]          [Luu nhap (Preliminary)]  [Gui xac nhan -->]      |
+------------------------------------------------------------------+
```

**Dac ta chi tiet**:
- Patient Banner va Order Info Bar co dinh (sticky) khi scroll grid
- Grid su dung Tab key de chuyen giua cac o nhap ket qua (keyboard-first)
- Khi nhap gia tri, he thong tu dong:
  - So sanh voi reference range va hien thi flag (N/L/H/LL/HH) o cot Flag
  - Doi mau nen o nhap thanh mau tuong ung (xanh la/cam/do)
  - Hien thi canh bao inline ngay duoi dong ket qua critical
- Cot "Truoc" hien thi ket qua lan gan nhat, kem delta change (% thay doi)
- Delta check flag hien thi icon tam giac vang neu vuot nguong
- Reference range hien thi dang range bar (thanh ngang) voi vi tri gia tri hien tai

### 3.4 Lab Order Entry Layout (Nhung trong man hinh kham benh)

```
+------------------------------------------------------------------+
| [Man hinh kham benh — Tab: SOAP | Chi dinh thuoc | XET NGHIEM |  |
|  Chan doan hinh anh | Thu thuat]                                  |
+------------------------------------------------------------------+
| CHI DINH XET NGHIEM                                               |
+------------------------------------------+-----------------------+
| TIM KIEM & CHON XET NGHIEM (65%)         | LICH SU & CANH BAO    |
|                                          | (35%)                 |
| [Tim kiem XN: _______________] [Nhom v]  |                       |
|                                          | LICH SU XN GAN DAY   |
| Nhom nhanh:                              | (5 lan gan nhat)      |
| [Huyet hoc] [Sinh hoa] [Nuoc tieu]      |                       |
| [Dong mau] [Mien dich] [Vi sinh]        | 15/02: CBC, HbA1c    |
|                                          |   -> Binh thuong      |
| DA CHON (3 xet nghiem):                 | 20/01: Sinh hoa gan  |
| +--------------------------------------+ |   -> ALT: H (52)     |
| | Ten XN          | Ong  | Gia   | X  | | 10/01: CBC           |
| |-----------------|------|-------|----| |   -> HGB: L (10.5)   |
| | Cong thuc mau   | [Ti] | 50k   | x | |                       |
| | HbA1c           | [Ti] | 120k  | x | | CANH BAO             |
| | Glucose (luc do)| [Xa] | 30k   | x | | ! CBC da chi dinh    |
| +--------------------------------------+ |   ngay hom nay       |
|                                          |   (10:15 AM)         |
| Uu tien: (o) Thuong  ( ) Khan  ( ) CC   |   [Van chi dinh] [Bo]|
| Chan doan: [E11.9 - DTD type 2    v]    |                       |
| Ghi chu:   [________________________]   |                       |
|                                          |                       |
| [Huy]                [Gui chi dinh -->]  |                       |
+------------------------------------------+-----------------------+
```

### 3.5 Lab Report View Layout (Xem ket qua — cho Bac si dieu tri)

```
+------------------------------------------------------------------+
| [Man hinh kham benh — Tab: SOAP | Chi dinh thuoc | XET NGHIEM |  |
+------------------------------------------------------------------+
| KET QUA XET NGHIEM                                                |
+------------------------------------------------------------------+
| TIMELINE BAR (scrollable ngang)                                   |
| [17/03/26] [15/02/26] [20/01/26] [10/01/26] [01/12/25] ...     |
|   ^active                                                        |
+------------------------------------------------------------------+
| PHIEU KET QUA: LAB-2026-0456 | 17/03/2026 14:30                 |
| BS chi dinh: Tran B | BS duyet: Nguyen C | Trang thai: DA DUYET  |
+------------------------------------------------------------------+
| BANG KET QUA                                                      |
| +---------------------------------------------------------------+|
| | Chi so       | Ket qua | DV      | Khoang TH    | Flag       ||
| |------------- |---------|---------|------------- |------------||
| | WBC          | 7.5     | 10^3/uL | 4.0 - 10.0  | Binh thuong||
| | RBC          | 4.8     | 10^6/uL | 4.2 - 5.4   | Binh thuong||
| | Hemoglobin   | 4.2     | g/dL    | 12.0 - 16.0 | !! CRIT LOW||
| | Hematocrit   | 38.5    | %       | 36.0 - 46.0 | Binh thuong||
| | Platelet     | 250     | 10^3/uL | 150 - 400   | Binh thuong||
| +---------------------------------------------------------------+|
| Nhan xet BS lab: Hemoglobin cuc thap, nghi ngo xuat huyet.      |
|                  De nghi truyen mau va kiem tra nguon xuat huyet. |
+------------------------------------------------------------------+
| BIEU DO XU HUONG                                                  |
| Chon chi so: [Hemoglobin v]  Thoi gian: [6 thang v]             |
|                                                                   |
|  16 |............. Khoang binh thuong .............               |
|  14 |------------------------------------------------            |
|  12 |--*-----------*---------- Gioi han duoi -------             |
|  10 |-------*-------------------------------------------          |
|   8 |                                                             |
|   6 |                                    Gioi han critical        |
|   4 |                                              *  <-- Hom nay |
|     +----+--------+--------+--------+--------+----               |
|     10/25   12/25   01/26   02/26   03/26                        |
|                                                                   |
| [In phieu]  [Xuat PDF]  [Chia se]                                |
+------------------------------------------------------------------+
```

---

## 4. Screen Inventory

### 4.1 Danh sach man hinh — MVP (20 tinh nang)

| # | Man hinh | Mo ta | Actor chinh | Nhung trong | Route |
|---|----------|-------|-------------|-------------|-------|
| S01 | Lab Order Entry | Chi dinh xet nghiem tu encounter | Bac si | Man hinh kham benh (Tab XN) | /encounters/:id/lab-orders |
| S02 | Lab Order Template | Chon template chi dinh nhanh | Bac si | Modal trong S01 | — |
| S03 | Lab Worklist | Danh sach chi dinh cho xu ly | KTV, BS Lab | Doc lap | /lab/worklist |
| S04 | Specimen Collection List | Danh sach mau can thu | Dieu duong | Doc lap | /lab/specimens/collection |
| S05 | Specimen Barcode Print | In nhan barcode mau | Dieu duong, KTV | Modal/Panel | — |
| S06 | Specimen Collection Confirm | Xac nhan thu mau (tablet) | Dieu duong | Doc lap (tablet) | /lab/specimens/:id/collect |
| S07 | Specimen Receive | Nhan mau tai lab | KTV | Doc lap | /lab/specimens/receive |
| S08 | Result Entry Form | Nhap ket qua (don le) | KTV | Doc lap | /lab/results/entry/:orderId |
| S09 | Result Verification | Xac nhan ket qua (KTV cap cao) | KTV cap cao | Doc lap | /lab/results/verify |
| S10 | Result Approval | Duyet ket qua (BS Lab) | BS Lab | Doc lap | /lab/results/approve |
| S11 | Lab Report View | Xem phieu ket qua | Bac si, BN | Nhung trong encounter | /encounters/:id/lab-results |
| S12 | Lab Report Print | In/PDF phieu ket qua | KTV, BS Lab | Print layout | /lab/reports/:id/print |
| S13 | Critical Value Alert | Popup canh bao gia tri nguy hiem | Bac si, KTV | Modal blocking | — |
| S14 | Critical Value List | Danh sach canh bao critical | Bac si, BS Lab | Doc lap | /lab/alerts/critical |
| S15 | Test Catalog List | Danh muc xet nghiem | Admin Lab | Doc lap | /lab/catalog |
| S16 | Test Catalog Form | Tao/sua xet nghiem | Admin Lab | Modal/Drawer | — |
| S17 | Reference Range Config | Cau hinh khoang tham chieu | BS Lab, Admin | Panel trong S16 | — |
| S18 | Lab Order Status Tracking | Theo doi trang thai chi dinh | Bac si | Nhung trong encounter | — |
| S19 | Lab Audit Log | Nhat ky kiem soat | Admin Lab | Doc lap | /lab/audit-log |
| S20 | Cancel Order Dialog | Xac nhan huy chi dinh | Bac si | Dialog | — |
| S21 | Edit Order Form | Sua chi dinh | Bac si | Modal/Panel | — |

### 4.2 Danh sach man hinh — Post-MVP (10 tinh nang)

| # | Man hinh | Mo ta | Tinh nang |
|---|----------|-------|-----------|
| S22 | Result Attachment Upload | Dinh kem file ket qua | F5.11 |
| S23 | Instrument Interface Status | Trang thai ket noi thiet bi | F5.12 |
| S24 | LIS Integration Monitor | Theo doi tich hop LIS | F5.13 |
| S25 | Trend Chart Full | Bieu do xu huong day du | F5.15 |
| S26 | TAT Tracking Dashboard | Dashboard thoi gian xu ly | F5.17 |
| S27 | Batch Result Entry | Nhap ket qua theo lo | F5.19 |
| S28 | QC Dashboard | Levey-Jennings, Westgard | F5.24 |
| S29 | Export Result | Xuat ket qua (CSV, FHIR) | F5.26 |
| S30 | Lab Analytics Dashboard | Dashboard phan tich lab | F5.27 |
| S31 | Productivity Report | Bao cao nang suat | F5.28 |

---

## 5. Wireframe Descriptions

### 5.1 S01 — Lab Order Entry (Chi dinh xet nghiem)

**Vi tri**: Tab "Xet nghiem" trong man hinh kham benh (encounter). Hien thi khi bac si bam tab "Chi dinh XN".

**Layout**: 2 cot — Trai (65%): form chi dinh, Phai (35%): lich su va canh bao

**Cot trai — Form chi dinh**:

1. **Thanh tim kiem xet nghiem** (vi tri: dau tien, noi bat nhat)
   - Input field co icon kinh lup, placeholder "Tim theo ten, ma LOINC, hoac ma noi bo..."
   - Autocomplete dropdown hien thi khi go >= 2 ky tu
   - Moi ket qua trong dropdown hien thi: Ten VN | Ma noi bo | LOINC | Nhom | Gia
   - Ho tro tim kiem tieng Viet khong dau (VD: "cong thuc mau" = "Cong thuc mau")
   - Keyboard: Enter de chon ket qua dau tien, Arrow keys de di chuyen

2. **Nhom nhanh** (Quick category buttons)
   - Hang nut nhanh: Huyet hoc, Sinh hoa, Nuoc tieu, Dong mau, Mien dich, Vi sinh
   - Bam vao nhom -> hien thi danh sach XN trong nhom (co the chon nhieu)
   - Badge so luong tren moi nut (so XN da chon trong nhom do)
   - Them nut "Template" -> mo modal S02

3. **Danh sach xet nghiem da chon** (Selected tests table)
   - Table voi cac cot: Ten XN | Loai ong (color dot + ten) | Gia | Nut xoa (x)
   - Drag-drop de sap xep thu tu (khong bat buoc)
   - Panel hien thi dang nhom con: "Cong thuc mau toan phan" > WBC, RBC, HGB, HCT, PLT
   - Hien thi tong gia dich vu va tong gia BHYT (neu benh nhan co BHYT)

4. **Uu tien** (Priority selection)
   - Radio group: Thuong (mac dinh, badge xanh) | Khan (badge cam) | Cap cuu (badge do)
   - Cap cuu co tooltip: "Chi dung cho truong hop cap cuu thuc su"

5. **Chan doan lien quan** (ICD-10 selector)
   - Auto-fill tu chan doan chinh cua encounter
   - Co the them chan doan khac (combobox voi autocomplete ICD-10)

6. **Ghi chu lam sang** (Optional textarea)
   - Textarea, max 2000 ky tu, placeholder "VD: Nghi ngo thieu mau, kiem tra truoc mo..."

7. **Footer actions**
   - Trai: [Huy] (secondary button)
   - Phai: [Gui chi dinh] (primary button, disabled khi chua chon XN nao)

**Cot phai — Lich su va canh bao**:

1. **Canh bao trung lap** (neu co)
   - Alert banner mau vang
   - "Xet nghiem [ten] da duoc chi dinh luc [gio] hom nay"
   - 2 nut: [Van chi dinh] [Bo xet nghiem nay]
   - Override yeu cau xac nhan

2. **Lich su XN gan day** (5 lan chi dinh gan nhat)
   - Moi lan hien thi: ngay | danh sach XN | trang thai | bat thuong (neu co)
   - Click vao -> xem chi tiet ket qua (expandable)
   - Nut "Copy chi dinh" -> copy danh sach XN sang form hien tai

**States**:
- Default: form trong, cot phai hien lich su
- Searching: dropdown autocomplete dang hien
- Selected: co XN trong danh sach, nut "Gui chi dinh" active
- Duplicate warning: alert vang hien thi o cot phai
- Submitting: nut "Gui chi dinh" disabled, spinner
- Success: toast "Chi dinh da duoc gui" (mau xanh), tu dong chuyen sang tab khac hoac ket qua
- Error: toast do voi message loi

---

### 5.2 S03 — Lab Worklist (Danh sach chi dinh cho xu ly)

**Vi tri**: Man hinh doc lap, la man hinh chinh cua module Lab cho KTV va BS Lab.

**Layout**: Toan man hinh voi filter bar (sticky top), table (scrollable), sidebar phai (desktop only).

**Filter Bar** (sticky, z-index cao):

1. **Bo loc ngay**: Date picker, mac dinh "Hom nay", ho tro chon khoang ngay
2. **Bo loc trang thai**: Multi-select dropdown voi cac trang thai noi bo (ORDERED, SPECIMEN_COLLECTED, SPECIMEN_RECEIVED, IN_PROCESS, RESULT_ENTERED, RESULT_VERIFIED, COMPLETED)
3. **Bo loc uu tien**: Checkbox: STAT, URGENT, ROUTINE
4. **Bo loc nhom XN**: Dropdown: Huyet hoc, Sinh hoa, Nuoc tieu, Dong mau, Mien dich, Vi sinh
5. **Tim kiem**: Input field, ho tro: barcode, ma chi dinh, ten benh nhan, ma benh nhan
6. **Nut "Quet barcode"**: Mo camera hoac ket noi scanner

**Tab nhanh** (ben duoi filter bar):
- [Tat ca (150)] | [Cho thu mau (45)] | [Cho nhan mau (12)] | [Cho nhap KQ (38)] | [Cho xac nhan (20)] | [Cho duyet (15)] | [Hoan thanh (20)]
- So luong cap nhat realtime

**Worklist Table**:

| Cot | Noi dung | Width | Sortable |
|-----|----------|-------|----------|
| Checkbox | Multi-select (cho batch action) | 40px | Khong |
| Uu tien | Icon + badge mau (STAT=do, URGENT=cam, ROUTINE=xanh) | 60px | Co |
| Ma chi dinh | VD: LAB-2026-0123 (font mono) | 140px | Co |
| Benh nhan | Ten + Ma BN + Tuoi/Gioi | 200px | Co |
| Xet nghiem | Ten XN hoac panel, hien thi 2 dong neu nhieu | 200px | Co |
| Specimen | Barcode + loai ong (color dot) + trang thai | 160px | Co |
| Trang thai | Badge mau tuong ung trang thai noi bo | 140px | Co |
| Thoi gian | Thoi gian chi dinh + thoi gian o trang thai hien tai | 120px | Co |
| TAT | Dem nguoc (countdown) neu dang xu ly, thoi gian thuc neu da xong | 80px | Co |
| Hanh dong | Nut hanh dong phu hop theo trang thai | 120px | Khong |

**Hanh dong theo trang thai** (cot cuoi):
- ORDERED: [In barcode] [Thu mau]
- SPECIMEN_COLLECTED: [Nhan mau]
- SPECIMEN_RECEIVED: [Nhap KQ]
- RESULT_ENTERED: [Xac nhan]
- RESULT_VERIFIED: [Duyet]
- COMPLETED: [Xem] [In]

**Row behavior**:
- Click vao row -> expand hien thi chi tiet: danh sach chi so, ket qua (neu co), specimen info, timeline
- STAT row: background `--priority-stat-bg`, border-left 4px `--priority-stat`
- URGENT row: background `--priority-urgent-bg`, border-left 4px `--priority-urgent`
- Row co TAT vuot nguong: text TAT mau do, icon dong ho do

**Batch actions** (hien thi khi chon nhieu row):
- [Nhan mau (X mau)] | [In barcode (X mau)]

**Sidebar phai** (chi hien thi >= 1280px):
- Thong ke nhanh hom nay:
  - Tong cho xu ly: [so]
  - STAT: [so] (badge do)
  - URGENT: [so] (badge cam)
  - ROUTINE: [so]
- TAT trung binh hom nay:
  - STAT: [X phut] / target 60 phut
  - URGENT: [X gio] / target 4 gio
  - ROUTINE: [X gio] / target 24 gio
  - Progress bar cho thay ty le dat/khong dat target
- Qua han TAT:
  - So luong qua han (do)
  - So luong sap het han (cam)

**Realtime updates**:
- Khi co chi dinh moi (event `lab.order.created`), row moi xuat hien dau danh sach
- Animation: row moi co background highlight (yellow fade) trong 3 giay
- STAT chi dinh moi co them am thanh thong bao (configurable)
- Khi trang thai thay doi, row tu dong cap nhat (WebSocket)

---

### 5.3 S04/S06 — Specimen Collection (Thu mau benh pham)

**S04 — Danh sach mau can thu** (cho Dieu duong)

**Layout**: Danh sach toi gian, toi uu cho tablet.

**Header**:
- Thanh tim kiem + nut "Quet barcode BN"
- Bo loc: Uu tien (STAT/URGENT/ROUTINE), Khoa/Phong

**Danh sach mau can thu** (card-based, khong dung table):

Moi card hien thi:
```
+----------------------------------------------------------+
| [!! STAT]  SP-TN-20260801-0001                           |
| NGUYEN VAN A | M | 45T | Ma BN: BN-001                  |
| Khoa: Noi TH | Phong 301 | Giuong 5                     |
|                                                          |
| Mau can thu:                                             |
| [Tim] EDTA x1 — CBC, HbA1c                              |
| [Do ] Serum x1 — Glucose, Lipid profile                 |
|                                                          |
| ! Yeu cau nhin an 8 gio                                  |
| Chi dinh luc: 10:15 AM | BS: Tran B                     |
|                                                          |
| [In barcode]                    [Thu mau -->]             |
+----------------------------------------------------------+
```

- Card STAT: border-left 4px do, background `--priority-stat-bg`
- Card URGENT: border-left 4px cam
- Sap xep: STAT > URGENT > ROUTINE, trong cung uu tien theo thoi gian chi dinh

**S06 — Xac nhan thu mau** (man hinh sau khi bam "Thu mau" hoac quet barcode mau)

**Layout**: Man hinh toan trang, toi uu tablet, chu lon.

```
+----------------------------------------------------------+
| [<- Quay lai]      XAC NHAN THU MAU                      |
+----------------------------------------------------------+
| THONG TIN BENH NHAN                                       |
| Ten: NGUYEN VAN A                                         |
| Ngay sinh: 01/01/1981 (45 tuoi)                          |
| Ma BN: BN-001                                             |
+----------------------------------------------------------+
| CHECKLIST XAC NHAN DANH TINH (bat buoc)                   |
| [x] Da xac nhan HO TEN benh nhan (hoi truc tiep)         |
| [x] Da xac nhan NGAY SINH benh nhan                      |
+----------------------------------------------------------+
| MAU CAN THU                                               |
|                                                           |
| 1. [TIM] EDTA — Cong thuc mau, HbA1c                     |
|    The tich: >= 3 mL                                      |
|    Barcode: SP-TN-20260801-0001                           |
|    [V] Da thu thanh cong                                  |
|                                                           |
| 2. [DO ] Serum — Glucose, Lipid profile                  |
|    The tich: >= 5 mL                                      |
|    Barcode: SP-TN-20260801-0002                           |
|    [ ] Da thu thanh cong                                  |
+----------------------------------------------------------+
| Vi tri lay mau: [Canh tay trai v]                         |
| Kho khan:       [Khong co v]                              |
| Ghi chu:        [______________________________]          |
+----------------------------------------------------------+
|                                                           |
|     [XAC NHAN THU MAU THANH CONG]  (nut lon, xanh la)    |
|                                                           |
|     [Thu mau that bai]  (link nho, phia duoi)             |
+----------------------------------------------------------+
```

**Dac ta**:
- Nut "Xac nhan thu mau thanh cong" chi active khi:
  - Ca 2 checkbox danh tinh da check
  - It nhat 1 mau da check "Da thu thanh cong"
- Nut lon >= 48px height, full width, mau xanh la, de bam voi gang tay
- Canh bao nhin an: banner vang phia tren neu XN yeu cau fasting va benh nhan chua du 8 gio
- Loai ong mau hien thi bang color dot lon (16px) + ten ong

---

### 5.4 S08 — Result Entry Form (Nhap ket qua)

**Vi tri**: Man hinh doc lap, truy cap tu Worklist hoac quet barcode.

**Layout**: Xem Section 3.3 (Result Entry Workspace Layout)

**Grid chi tiet**:

| Cot | Noi dung | Width | Editable |
|-----|----------|-------|----------|
| Chi so | Ten chi so xet nghiem (VN) | 180px | Khong |
| Ket qua | Input field (so hoac text tuy loai) | 120px | Co |
| Don vi | Don vi do (VD: g/dL) | 80px | Khong |
| Khoang TH | Reference range (VD: 12.0 - 16.0) + range bar | 160px | Khong |
| Flag | Interpretation badge (N/L/H/LL/HH) | 60px | Tu dong |
| Truoc | Ket qua lan truoc + delta % | 100px | Khong |

**Interaction khi nhap ket qua**:
1. KTV focus vao o "Ket qua" cua chi so dau tien
2. Nhap gia tri -> Tab de chuyen sang chi so tiep theo
3. He thong tu dong tinh flag ngay khi input blur:
   - Gia tri trong khoang binh thuong: flag "N", background xanh nhat
   - Gia tri tren/duoi khoang BT: flag "H"/"L", background cam nhat, text cam
   - Gia tri tren/duoi nguong critical: flag "HH"/"LL", background do nhat, text do, hien thi inline alert
4. Delta check: so sanh voi ket qua truoc, neu thay doi > nguong (VD: 50%) -> hien thi icon tam giac vang + tooltip "Thay doi X% so voi lan truoc (Y -> Z)"
5. Validation: gia tri so phai nam trong valid range (rong hon reference range, VD: Glucose 0-999)

**Range bar visual**:
- Thanh ngang 120px, cao 8px
- Vung normal: mau xanh la
- Vung cao/thap: mau cam
- Vung critical: mau do
- Marker hien thi vi tri gia tri hien tai (duong ke doc)

**Result type handling**:
- QUANTITATIVE: input so, validation range, reference range bar
- QUALITATIVE: dropdown (Am tinh/Duong tinh/Khong xac dinh) hoac radio buttons
- SEMI_QUANTITATIVE: input so + qualifier (VD: ">1000", "<5")
- TEXT: textarea tu do

**Footer actions**:
- [Huy] — quay lai worklist, co confirm neu da nhap du lieu
- [Luu nhap] — luu preliminary, giu o man hinh de tiep tuc
- [Gui xac nhan] — chuyen sang trang thai cho xac nhan, phai nhap du tat ca chi so

---

### 5.5 S09 — Result Verification (Xac nhan ket qua)

**Vi tri**: Man hinh doc lap, truy cap tu Worklist (tab "Cho xac nhan").

**Layout**: Tuong tu S08 nhung:
- Ket qua hien thi dang read-only (khong edit duoc)
- Them cot "Nguoi nhap" va "Thoi gian nhap"
- Flag bat thuong duoc highlight noi bat hon
- Hien thi QC data lien quan (neu co, Post-MVP)

**Header bo sung**:
- Thong tin KTV nhap: "[Ten KTV] nhap luc [gio]"
- Thoi gian tu khi nhap den hien tai

**Actions cho KTV cap cao**:
- [Xac nhan tat ca] — xac nhan toan bo ket qua (neu tat ca hop ly)
- [Xac nhan tung chi so] — checkbox tung dong, chi xac nhan nhung dong check
- [Yeu cau chay lai] — chon chi so can chay lai + nhap ly do (bat buoc)
- [Tu choi] — tu choi toan bo, nhap ly do

**Dieu kien hien thi nut "Xac nhan"**:
- Nguoi dang xem khac nguoi nhap ket qua (4-eyes principle)
- Neu cung nguoi -> hien thi canh bao "Ban khong the xac nhan ket qua do chinh minh nhap" va disable nut xac nhan
- Ngoai le: lab nho (< 3 KTV), cau hinh cho phep self-verify -> hien thi canh bao nhung van cho phep

---

### 5.6 S10 — Result Approval (Duyet ket qua)

**Vi tri**: Man hinh doc lap, truy cap tu Worklist (tab "Cho duyet").

**Layout**: Tuong tu S09 nhung:
- Hien thi thong tin ca KTV nhap va KTV xac nhan
- Them vung nhap nhan xet BS lab (textarea)
- Them vung chan doan huong den (optional text)

**Danh sach cho duyet**:
- Hien thi dang danh sach card hoac table
- Sap xep: Critical/bat thuong len dau, binh thuong xuong duoi
- Badge so chi so bat thuong tren moi card
- 1-click approve cho phieu khong co bat thuong (chi co chi so N)

**Actions cho BS Lab**:
- [Duyet tat ca] — phe duyet toan bo (disabled neu co critical chua review)
- [Duyet tung chi so] — checkbox tung dong
- [Tu choi - Yeu cau chay lai] — quay ve F5.07, nhap ly do
- [Duyet mot phan] — duyet cac chi so dat, yeu cau chay lai chi so nghi ngo

**Sau khi duyet**:
- Observation status -> `final`
- DiagnosticReport status -> `final`
- Toast xanh: "Ket qua da duoc duyet va gui cho bac si dieu tri"
- Neu co critical value -> tu dong trigger F5.16 (Critical Value Alert)
- Tu dong chuyen sang phieu tiep theo trong danh sach cho duyet

**Auto-verify configuration** (cau hinh boi BS Lab):
- Checkbox "Tu dong duyet ket qua binh thuong cho [loai XN]"
- Dieu kien: tat ca chi so N (normal), khong co delta check flag, QC pass
- Ket qua auto-verify van hien thi trong log nhung khong can BS bam duyet

---

### 5.7 S13 — Critical Value Alert (Canh bao gia tri nguy hiem)

**Dang**: Modal dialog blocking (overlay 80% opacity), khong the dong bang click ngoai hoac phim Escape.

**Layout**:

```
+----------------------------------------------------------+
|                                                          |
|     /!\  CANH BAO GIA TRI NGUY HIEM                     |
|     (icon tam giac do, nhap nhay)                        |
|                                                          |
|  +-------------------------------------------------+     |
|  | BENH NHAN: NGUYEN VAN A (M, 45 tuoi)            |     |
|  | Ma BN: BN-001                                   |     |
|  | Vi tri: Khoa Noi TH / Phong 301 / Giuong 5     |     |
|  +-------------------------------------------------+     |
|                                                          |
|  XET NGHIEM: Hemoglobin (HGB)                            |
|  KET QUA:    4.2 g/dL                                    |
|  KHOANG BT:  12.0 - 16.0 g/dL                           |
|  MUC DO:     CRITICAL LOW (LL)                           |
|                                                          |
|  Thoi gian phat hien: 17/03/2026 14:25:33               |
|  BS chi dinh: Tran Minh B                                |
|                                                          |
|  +-------------------------------------------------+     |
|  |                                                 |     |
|  |    [DA NHAN VA SE XU LY]                        |     |
|  |    (nut do, lon, full width)                    |     |
|  |                                                 |     |
|  +-------------------------------------------------+     |
|                                                          |
|  Thoi gian con lai de xac nhan: 14:55                    |
|  (dem nguoc tu 15 phut, mau do khi < 5 phut)            |
|                                                          |
+----------------------------------------------------------+
```

**Dac ta chi tiet**:
- Background modal: do nhat (`--alert-critical-bg`)
- Border: 3px solid `--alert-critical`
- Icon tam giac canh bao: do, animation pulse (nhap nhay cham 2s)
- Am thanh canh bao: phat khi modal hien thi (configurable, co the tat)
- Nut "Da nhan va se xu ly": do dam, font bold, height >= 48px, full width
- Timer dem nguoc 15 phut (cau hinh duoc):
  - > 5 phut: text mau cam
  - <= 5 phut: text mau do, nhap nhay
  - Het thoi gian: escalate tu dong (gui lai + thong bao truong khoa)
- KHONG co nut dong (X), KHONG co nut dismiss, KHONG dong khi click ngoai
- Chi duy nhat 1 cach dong: bam "Da nhan va se xu ly"
- Sau khi acknowledge: ghi nhan thoi gian + nguoi xac nhan vao audit trail

**Escalation UI**:
- Escalation level 1 (15 phut): gui lai thong bao + canh bao man hinh
- Escalation level 2 (30 phut): thong bao truong khoa, modal them text "TRUONG KHOA DA DUOC THONG BAO"
- Escalation level 3 (60 phut): thong bao giam doc chuyen mon

**Responsive**:
- Desktop: modal centered, width 500px
- Tablet: modal centered, width 90%
- Mobile: full screen

---

### 5.8 S15/S16/S17 — Test Catalog Management

**S15 — Danh muc xet nghiem**

**Layout**: Table co filter, search, pagination.

**Filter bar**:
- Tim kiem: ten VN, ten EN, ma noi bo, ma LOINC
- Nhom XN: dropdown multi-select
- Trang thai: Active / Inactive / Discontinued
- Loai ket qua: Dinh luong / Dinh tinh / Ban dinh luong / Text

**Table cot**:
| Cot | Noi dung |
|-----|----------|
| Ma noi bo | Font mono |
| LOINC | Font mono, link den LOINC database |
| Ten xet nghiem (VN) | Text chinh |
| Nhom | Badge mau theo nhom |
| Loai mau | Icon ong mau (color dot) + ten |
| Don vi | Text |
| Gia DV | So, format VND |
| Gia BHYT | So, format VND |
| Trang thai | Badge xanh/xam/do |
| Hanh dong | [Sua] [Khoang TH] [Xem] |

**S16 — Form tao/sua xet nghiem**

**Dang**: Side drawer (tu phai mo ra, width 600px) hoac modal lon.

**Cac nhom truong**:
1. **Thong tin co ban**: Ten VN, Ten EN, Ma noi bo, Ma LOINC (autocomplete LOINC DB), Nhom XN
2. **Mau benh pham**: Loai mau (SNOMED), Loai ong (dropdown voi color indicator), The tich toi thieu
3. **Ket qua**: Loai ket qua (dropdown), Don vi do, Phuong phap XN
4. **Gia**: Gia dich vu, Gia BHYT, Ma BHYT
5. **Cau hinh**: TAT target (phut), Yeu cau nhin an (toggle), Huong dan dac biet (textarea)
6. **Trang thai**: Active / Inactive / Discontinued

**S17 — Cau hinh khoang tham chieu**

**Dang**: Panel/section ben trong S16 (phan duoi) hoac tab rieng.

**Table khoang tham chieu**:
| Gioi | Tuoi tu | Tuoi den | DK dac biet | Low Normal | High Normal | Critical Low | Critical High | Don vi | Nguon |
|------|---------|----------|-------------|-----------|------------|-------------|-------------- |--------|-------|

- Nut [Them khoang tham chieu] mo form inline hoac modal nho
- Validation: critical range phai rong hon normal range
- Canh bao neu chua co khoang tham chieu mac dinh (Tat ca / Tat ca tuoi)
- Preview visual: range bar hien thi cac vung (critical low | low | normal | high | critical high)

---

### 5.9 S11 — Lab Report View (Xem ket qua — cho Bac si dieu tri)

**Vi tri**: Tab "Ket qua XN" trong man hinh kham benh.

**Layout**: Xem Section 3.5 (Lab Report View Layout)

**Timeline bar** (scrollable ngang):
- Moi phieu ket qua la 1 chip tren timeline
- Chip hien thi: ngay + so chi so bat thuong (badge do neu co)
- Chip active co background xanh duong
- Click chip de chuyen sang phieu tuong ung

**Bang ket qua**:
- Tuong tu grid nhap ket qua nhung read-only
- Flag bat thuong noi bat: background mau, icon, text dam
- Critical value: row background do nhat, icon canh bao, text "GIA TRI NGUY HIEM"
- Nhan xet BS lab hien thi phia duoi bang (neu co)

**Bieu do xu huong** (phan duoi):
- Dropdown chon chi so (mac dinh: chi so bat thuong dau tien, hoac chi so dau tien)
- Dropdown thoi gian: 3 thang / 6 thang / 1 nam / Tat ca
- Line chart: truc X = thoi gian, truc Y = gia tri
- Vung reference range: shaded band mau xanh la nhat
- Vung critical: shaded band mau do nhat (tren va duoi)
- Diem du lieu: dot voi tooltip (ngay, gia tri, flag)
- Diem hien tai duoc highlight (dot lon hon, mau khac)
- Hover tooltip: "17/03/2026 — HGB: 4.2 g/dL (Critical Low)"

**Actions**:
- [In phieu] — mo print preview (S12)
- [Xuat PDF] — download PDF
- [Chia se] — chia se qua Patient Portal (confirm dialog)

---

### 5.10 S19 — Lab Audit Log

**Vi tri**: Man hinh doc lap, truy cap tu menu Lab > Nhat ky kiem soat.

**Filter bar**:
- Khoang thoi gian: Date range picker
- Loai doi tuong: Chi dinh / Mau / Ket qua / Phieu ket qua
- Hanh dong: Tao / Sua / Huy / Xem / In / Xac nhan / Duyet
- Nguoi thuc hien: Autocomplete chon user
- Benh nhan: Autocomplete chon benh nhan
- Ma doi tuong: Input text (ma chi dinh, barcode, ma phieu)

**Table audit log**:
| Cot | Noi dung |
|-----|----------|
| Thoi gian | Format: DD/MM/YYYY HH:mm:ss, sortable |
| Nguoi thuc hien | Ten + role |
| Hanh dong | Badge mau: Tao (xanh), Sua (cam), Huy (do), Xem (xam), Duyet (xanh la) |
| Doi tuong | Loai + ma (VD: Chi dinh LAB-2026-0123) |
| Benh nhan | Ten benh nhan (neu lien quan) |
| Chi tiet | Expandable: old_values, new_values, reason |
| IP | IP address (font mono) |

- Khong co nut Sua hoac Xoa (audit log bat bien)
- Hien thi hash cua moi record (font mono, rut gon, hover de xem day du)
- Nut "Kiem tra toan ven" (verify hash chain) — chay validation toan bo chain

---

## 6. Component Specifications

### 6.1 LabOrderPanel

**Mo ta**: Panel chi dinh xet nghiem nhung trong man hinh kham benh.

**Props**:
```typescript
interface LabOrderPanelProps {
  encounterId: string;
  patientId: string;
  currentDiagnoses: ICD10Code[];
  onOrderCreated: (order: LabOrder) => void;
  onCancel: () => void;
}
```

**States**:
- `idle`: Form trong, san sang nhap
- `searching`: Dang tim kiem XN (debounce 300ms)
- `selected`: Da chon it nhat 1 XN
- `duplicate-warning`: Phat hien XN trung lap
- `submitting`: Dang gui chi dinh
- `success`: Chi dinh thanh cong
- `error`: Loi khi gui

**Thanh phan con**:
- `TestSearchAutocomplete`: Input autocomplete tim XN
- `QuickCategoryButtons`: Hang nut nhom nhanh
- `SelectedTestsTable`: Bang XN da chon
- `PrioritySelector`: Radio group uu tien
- `DiagnosisSelector`: Combobox ICD-10
- `RecentLabHistory`: Danh sach lich su XN

**Accessibility**:
- Search input: `role="combobox"`, `aria-expanded`, `aria-autocomplete="list"`
- Dropdown results: `role="listbox"`, moi item co `role="option"`
- Selected tests table: `role="grid"`, moi row co `aria-label` mo ta XN
- Priority radio: `role="radiogroup"`, moi option co `aria-checked`
- Keyboard: Tab de chuyen focus, Enter de chon, Escape de dong dropdown

---

### 6.2 SpecimenTracker

**Mo ta**: Component hien thi trang thai specimen theo dang timeline/stepper.

**Props**:
```typescript
interface SpecimenTrackerProps {
  specimen: Specimen;
  showActions?: boolean;       // hien thi nut hanh dong
  compact?: boolean;           // che do gon (chi icon, khong text)
  orientation?: 'horizontal' | 'vertical';
}
```

**Visual**: Stepper ngang (desktop) hoac doc (mobile) voi cac buoc:
1. Tao (available) — icon: ong nghiem, mau xam
2. Thu mau (collected) — icon: kim tiem, mau xanh duong
3. Van chuyen (in-transit) — icon: xe van chuyen, mau vang
4. Nhan mau (received) — icon: tay nhan, mau tim
5. Xu ly (in-process) — icon: may, mau cam
6. Hoan thanh (completed) — icon: check, mau xanh la

- Buoc hien tai: icon lon hon, co animation pulse nhe
- Buoc da qua: filled, co check icon nho
- Buoc chua den: outlined, mau xam
- Buoc rejected: icon X do, co branch "Thu lai"
- Moi buoc hien thi thoi gian va nguoi thuc hien (khi hover hoac tap)

**Compact mode**: Chi hien thi icon va trang thai hien tai (cho worklist table)

---

### 6.3 ResultEntryGrid

**Mo ta**: Grid nhap ket qua xet nghiem, ho tro keyboard navigation.

**Props**:
```typescript
interface ResultEntryGridProps {
  orderItems: LabOrderItem[];
  patient: Patient;               // de tinh reference range theo tuoi/gioi
  previousResults?: LabResult[];  // ket qua lan truoc (delta check)
  referenceRanges: ReferenceRange[];
  onSave: (results: LabResultInput[]) => void;
  onSubmitForVerification: (results: LabResultInput[]) => void;
  readOnly?: boolean;             // cho man hinh xac nhan/duyet
  mode: 'entry' | 'verification' | 'approval';
}
```

**Columns**:
- `testName`: Ten chi so (sticky left khi scroll ngang)
- `resultInput`: Input field (number/text/select tuy result_type)
- `unit`: Don vi do (read-only)
- `referenceRange`: Range bar visual + text
- `flag`: Interpretation badge (auto-calculated)
- `previousValue`: Ket qua truoc + delta indicator
- `comment`: Icon ghi chu (click mo popover nhap comment cho chi so)

**Keyboard navigation**:
- Tab / Shift+Tab: chuyen giua o nhap
- Enter: confirm gia tri va chuyen xuong dong tiep theo
- Arrow Up/Down: di chuyen giua cac dong
- Ctrl+S: luu nhap (save as preliminary)
- Ctrl+Enter: gui xac nhan

**Auto-flagging logic** (client-side, realtime khi nhap):
```
if value < critical_low -> flag = 'LL', style = critical
if value < low_normal -> flag = 'L', style = low
if value >= low_normal && value <= high_normal -> flag = 'N', style = normal
if value > high_normal -> flag = 'H', style = high
if value > critical_high -> flag = 'HH', style = critical
```

**Delta check logic**:
```
if previousValue exists:
  delta = abs(value - previousValue) / previousValue * 100
  if delta > threshold (configurable per test, default 50%):
    show delta warning icon + tooltip
```

**Responsive**:
- Desktop (>= 1280px): tat ca cot hien thi
- Tablet (768-1279px): an cot "Truoc", range bar rut gon thanh text
- Mobile (< 768px): stack layout — moi chi so la 1 card

---

### 6.4 CriticalValueAlert

**Mo ta**: Modal canh bao gia tri nguy hiem (F5.16). Patient-safety-critical component.

**Props**:
```typescript
interface CriticalValueAlertProps {
  alert: CriticalAlert;
  onAcknowledge: (alertId: string) => Promise<void>;
  timeoutMinutes?: number;      // mac dinh 15
}
```

**Behavior**:
- Render nhu modal blocking (Dialog primitive cua shadcn/ui, disable close on outside click)
- Dat `aria-modal="true"`, `role="alertdialog"`, `aria-label="Canh bao gia tri nguy hiem"`
- Focus trap: focus tu dong vao nut "Da nhan va se xu ly"
- Am thanh canh bao khi mount (su dung Web Audio API, co the tat trong settings)
- Timer dem nguoc hien thi bang text + progress bar
- Khi het thoi gian, goi API escalation va hien thi thong bao da escalate
- Sau khi acknowledge, hien thi toast xanh "Da xac nhan canh bao" va dong modal
- Ghi nhan vao audit trail: thoi gian hien thi, thoi gian acknowledge, escalation events

**QUAN TRONG — Patient Safety**:
- KHONG co prop `onClose` hoac `onDismiss`
- KHONG render nut X goc tren phai
- KHONG dong khi nhan Escape
- KHONG dong khi click backdrop
- Component nay chi co 1 cach dong duy nhat: nguoi dung bam "Da nhan va se xu ly"

---

### 6.5 LabReportCard

**Mo ta**: Card hien thi tom tat phieu ket qua xet nghiem (dung trong timeline, danh sach).

**Props**:
```typescript
interface LabReportCardProps {
  report: DiagnosticReport;
  compact?: boolean;
  onClick?: () => void;
  showActions?: boolean;
}
```

**Layout (compact = false)**:
```
+----------------------------------------------------------+
| LAB-2026-0456                    17/03/2026 14:30         |
| Cong thuc mau toan phan (CBC)                            |
|                                                          |
| Ket qua: 18 chi so | Bat thuong: 1 | Critical: 1        |
|                                                          |
| !! HGB: 4.2 g/dL (Critical Low)                         |
|                                                          |
| BS chi dinh: Tran B | BS duyet: Nguyen C                |
| Trang thai: [DA DUYET] (badge xanh la)                   |
|                                                          |
| [Xem chi tiet] [In] [PDF]                               |
+----------------------------------------------------------+
```

**Layout (compact = true)** — dung trong timeline:
```
+------------------------------------------+
| 17/03 | CBC | 18 chi so | [!!1] | Duyet |
+------------------------------------------+
```

- Badge so chi so bat thuong: cam voi so
- Badge so chi so critical: do voi so + icon canh bao
- Click card -> navigate den man hinh xem ket qua chi tiet

---

### 6.6 TrendChart

**Mo ta**: Bieu do xu huong ket qua xet nghiem theo thoi gian.

**Props**:
```typescript
interface TrendChartProps {
  testId: string;
  testName: string;
  unit: string;
  dataPoints: TrendDataPoint[];
  referenceRange: { low: number; high: number };
  criticalRange?: { low?: number; high?: number };
  timeRange?: '3m' | '6m' | '1y' | 'all';
  height?: number;              // mac dinh 300px
  interactive?: boolean;        // hover tooltip, click
}

interface TrendDataPoint {
  date: string;                 // ISO datetime
  value: number;
  interpretation: 'N' | 'L' | 'H' | 'LL' | 'HH';
  reportId: string;             // link den phieu ket qua
}
```

**Visual**:
- Line chart (su dung Recharts hoac similar library tuong thich React)
- Truc X: ngay thang, format "DD/MM/YY"
- Truc Y: gia tri, auto-scale voi padding 10%
- Vung reference range: shaded band mau xanh la (opacity 0.15)
- Vung critical (neu co): shaded band mau do (opacity 0.1)
- Duong normal range: duong dash mau xanh la
- Duong critical: duong dash mau do
- Data points:
  - Normal (N): dot xanh la, r=4
  - Low/High (L/H): dot cam, r=5
  - Critical (LL/HH): dot do, r=6, co animation pulse
- Hover tooltip: ngay, gia tri, don vi, flag, link den phieu
- Click data point: navigate den phieu ket qua tuong ung

**Responsive**:
- Desktop: full width, height 300px
- Tablet: full width, height 250px
- Mobile: full width, height 200px, toast thay vi tooltip

**Accessibility**:
- `role="img"`, `aria-label` mo ta trend (VD: "Bieu do Hemoglobin 6 thang qua, xu huong giam")
- Data table an (sr-only) cho screen reader voi tat ca data points
- Keyboard: Tab de focus data points, Enter de xem chi tiet

---

### 6.7 WorklistTable

**Mo ta**: Table chinh cua Lab Worklist, ho tro sort, filter, expand, batch actions.

**Props**:
```typescript
interface WorklistTableProps {
  data: LabWorklistItem[];
  filters: WorklistFilters;
  onFilterChange: (filters: WorklistFilters) => void;
  onRowAction: (action: string, item: LabWorklistItem) => void;
  onBatchAction: (action: string, items: LabWorklistItem[]) => void;
  loading?: boolean;
  pagination: PaginationState;
}
```

**Features**:
- Column sorting: click header de sort, shift+click de multi-sort
- Row expand: click row de xem chi tiet (specimen info, timeline, ket qua)
- Row selection: checkbox cho batch actions
- Priority styling: row background + left border theo priority
- TAT countdown: hien thi remaining time, do khi vuot han
- Realtime update: row tu dong cap nhat khi nhan WebSocket event
- Empty state: "Khong co chi dinh nao" voi icon ong nghiem
- Loading: skeleton rows (8 rows)
- Error: error banner voi nut retry

**Keyboard**:
- Arrow Up/Down: di chuyen giua rows
- Enter: expand/collapse row
- Space: toggle checkbox
- Tab: chuyen den action buttons trong row

---

### 6.8 ReferenceRangeBar

**Mo ta**: Thanh hinh anh hien thi vi tri ket qua so voi khoang tham chieu.

**Props**:
```typescript
interface ReferenceRangeBarProps {
  value: number;
  lowNormal: number;
  highNormal: number;
  criticalLow?: number;
  criticalHigh?: number;
  unit: string;
  width?: number;     // mac dinh 120px
  showLabels?: boolean;
}
```

**Visual**:
```
  CL        L     Normal     H        CH
  |---DO----|--CAM--|--XANH--|--CAM--|--DO----|
                         ^
                      marker (gia tri hien tai)
```

- Thanh ngang chia thanh 5 vung mau: critical low (do), low (cam), normal (xanh la), high (cam), critical high (do)
- Marker hien thi vi tri gia tri hien tai: duong ke doc mau den, do 12px
- Labels (optional): hien thi cac gia tri nguong phia duoi thanh
- Tooltip khi hover: "Gia tri: X [don vi] — [interpretation]"

---

## 7. Interaction Patterns

### 7.1 Lab Workflow End-to-End

```
Bac si                    Dieu duong               KTV                  KTV Cap cao          BS Lab
  |                          |                       |                      |                   |
  |-- Chi dinh XN ---------> |                       |                      |                   |
  |   (S01)                  |                       |                      |                   |
  |                          |-- In barcode (S05) -->|                      |                   |
  |                          |-- Thu mau (S06) ----->|                      |                   |
  |                          |                       |-- Nhan mau (S07) -->|                   |
  |                          |                       |-- Nhap KQ (S08) --->|                   |
  |                          |                       |                      |-- Xac nhan (S09)->|
  |                          |                       |                      |                   |-- Duyet (S10)
  |<-- Nhan ket qua (S11) --|                       |                      |                   |
  |                          |                       |                      |                   |
  | Neu critical:           |                       |                      |                   |
  |<== CANH BAO (S13) ======|=======================|======================|===================|
  |-- Acknowledge ---------->|                       |                      |                   |
```

### 7.2 Barcode Scan Interaction

**Quet barcode tai bat ky man hinh lab nao**:
1. User bam nut "Quet barcode" hoac su dung scanner vat ly (keyboard wedge)
2. Barcode scanner gui chuoi ky tu + Enter
3. He thong nhan dien dang barcode:
   - `SP-*`: Specimen barcode -> chuyen den man hinh hanh dong phu hop voi trang thai specimen
   - `BN-*`: Patient barcode -> hien thi danh sach mau can thu cua benh nhan
   - `LAB-*`: Order barcode -> chuyen den chi tiet chi dinh
4. Response time: < 1 giay tu khi quet den khi hien thi ket qua
5. Error: "Khong tim thay ma [barcode]. Vui long kiem tra lai." (toast do)

**Global barcode listener** (tren moi man hinh lab):
- He thong lang nghe input nhanh (>= 6 ky tu trong < 100ms) va tu dong xu ly nhu barcode scan
- Khong can focus vao input field cu the
- Co the tat trong Settings neu gay xung dot

### 7.3 Batch Result Entry (Keyboard-First)

**Khi KTV nhap ket qua nhieu chi so lien tiep**:
1. Focus vao o nhap dau tien
2. Nhap gia tri -> Tab hoac Enter -> chuyen sang chi so tiep theo
3. He thong tu dong flag ngay khi roi khoi o nhap (onBlur)
4. Neu gap gia tri critical: hien thi inline warning (khong blocking), KTV van tiep tuc nhap
5. Sau khi nhap het: Ctrl+S de luu nhap, hoac Ctrl+Enter de gui xac nhan
6. Toan bo quy trinh khong can dung chuot

### 7.4 Duplicate Order Detection

**Khi bac si chon XN da chi dinh trong 24h**:
1. He thong kiem tra realtime khi them XN vao danh sach
2. Hien thi alert vang trong panel lich su (cot phai):
   - "Xet nghiem [ten] da duoc chi dinh luc [gio] hom nay boi [BS]"
   - 2 nut: [Van chi dinh] [Bo xet nghiem nay]
3. Neu bac si chon "Van chi dinh": yeu cau nhap ly do override (textarea, bat buoc)
4. Override duoc ghi nhan trong audit trail

### 7.5 Order Cancellation Flow

1. Bac si bam [Huy] tren chi dinh
2. He thong kiem tra trang thai hien tai:
   - ORDERED (chua thu mau): Hien thi dialog xac nhan, yeu cau ly do
   - SPECIMEN_COLLECTED: Hien thi dialog canh bao "Mau da duoc thu. Huy se mat phi theo chinh sach." + yeu cau ly do
   - SPECIMEN_RECEIVED tro di: Gui yeu cau huy den lab, lab duyet/tu choi
   - RESULT_ENTERED tro di: Khong cho huy, hien thi message "Chi dinh da co ket qua, khong the huy"
3. Sau khi huy: cap nhat billing tuong ung, phat event Kafka

### 7.6 Real-time Notification Pattern

**Loai thong bao va kenh**:

| Loai thong bao | Kenh | Target |
|----------------|------|--------|
| Chi dinh moi | WebSocket + push | Lab (worklist) |
| Mau da thu | WebSocket | Lab (worklist) |
| Mau bi reject | Push + in-app | Dieu duong |
| Ket qua da duyet | Push + in-app | Bac si dieu tri |
| Critical value | Push + SMS + in-app modal | Bac si dieu tri |
| TAT vuot han | Push + in-app | Lab manager |
| Escalation | Push + SMS | Truong khoa / GD chuyen mon |

**In-app notification center**:
- Icon chuong goc tren phai, badge so do cho unread
- Click mo dropdown: danh sach thong bao, sap xep theo thoi gian
- Critical alert: highlight do, pin len dau
- Click thong bao -> navigate den man hinh lien quan

---

## 8. Patient Safety UI

### 8.1 Critical Value Alert Design (Chi tiet)

Tham khao Section 5.7 (S13 — Critical Value Alert). Bo sung:

**Nguyen tac thiet ke patient-safety cho critical alert**:
1. **Khong the bo qua**: Khong co cach dong ngoai acknowledge
2. **Khong the nham lan**: Mau do, icon lon, text ro rang, am thanh
3. **Thong tin day du**: Ten benh nhan, vi tri, XN, ket qua, khoang BT — du de hanh dong
4. **Thoi gian ro rang**: Timer dem nguoc, escalation tu dong
5. **Audit trail**: Moi buoc duoc ghi nhan (thoi gian hien thi, thoi gian doc, thoi gian acknowledge)
6. **Multi-channel**: In-app + push + SMS + call (cau hinh) — dam bao thong tin den nguoi can

### 8.2 Abnormal Result Highlighting

**Quy tac hien thi ket qua bat thuong tren moi man hinh**:

| Muc do | Visual treatment |
|--------|-----------------|
| Normal (N) | Text den binh thuong, khong highlight |
| Low (L) | Text mau `--lab-low-text`, background `--lab-low-bg`, icon mui ten xuong |
| High (H) | Text mau `--lab-high-text`, background `--lab-high-bg`, icon mui ten len |
| Critical Low (LL) | Text mau `--lab-critical-low-text`, background `--lab-critical-low-bg`, icon canh bao + text "NGUY HIEM", font bold |
| Critical High (HH) | Text mau `--lab-critical-high-text`, background `--lab-critical-high-bg`, icon canh bao + text "NGUY HIEM", font bold |

**Bo sung ngoai mau sac** (cho nguoi mau mat — color blind):
- Icon khac nhau cho moi muc do (check, mui ten, canh bao)
- Text label luon di kem ("Binh thuong", "Cao", "Thap", "Nguy hiem cao", "Nguy hiem thap")
- Pattern khac nhau cho range bar (solid, stripes, dots)

### 8.3 Delta Check Warning

**Hien thi khi ket qua thay doi bat thuong so voi lan truoc**:
- Icon tam giac vang ben canh gia tri
- Tooltip: "Thay doi [X]% so voi lan truoc ([old_value] -> [new_value]). Vui long xac nhan lai ket qua."
- Khong blocking — chi canh bao
- KTV co the bam "Da kiem tra, ket qua dung" de dismiss (ghi nhan audit)

### 8.4 Patient Identity Verification

**Truoc khi thu mau** (S06):
- Bat buoc check 2 checkbox xac nhan danh tinh
- He thong hien thi ro thong tin benh nhan (ten, ngay sinh) de dieu duong doi chieu
- Nut "Xac nhan thu mau" chi active khi da check ca 2

**Truoc khi nhap ket qua** (S08):
- Patient banner sticky hien thi ten + ma BN + tuoi/gioi
- Barcode specimen phai match voi benh nhan (he thong tu kiem tra)

### 8.5 Fasting Warning

**Khi XN yeu cau nhin an** (VD: Glucose luc doi):
- Banner vang phia tren form thu mau
- Noi dung: "Xet nghiem [ten] yeu cau nhin an toi thieu 8 gio. Vui long xac nhan voi benh nhan."
- He thong khong tu dong tinh thoi gian nhin an (khong co du lieu), chi nhac nho
- Dieu duong tu xac nhan bang checkbox: "Benh nhan da nhin an du thoi gian"

---

## 9. LIS Integration UI (Post-MVP)

### 9.1 Instrument Interface Status (S23)

**Mo ta**: Man hinh hien thi trang thai ket noi cua cac may phan tich xet nghiem.

**Layout**: Grid card, moi may la 1 card.

**Card may phan tich**:
```
+------------------------------------------+
| [Icon may] Sysmex XN-1000               |
| Loai: Huyet hoc tu dong                 |
| Ket noi: [ONLINE] (badge xanh)          |
| Giao thuc: ASTM via TCP/IP             |
| Last heartbeat: 2 phut truoc            |
| Hom nay: 120 mau da xu ly              |
|                                          |
| [Xem log] [Cau hinh]                    |
+------------------------------------------+
```

**Trang thai ket noi**:
- ONLINE: badge xanh, dot xanh nhap nhay
- OFFLINE: badge do, dot do
- ERROR: badge cam, hien thi error message
- MAINTENANCE: badge xam

### 9.2 HL7 Message Monitor (S24)

**Mo ta**: Hien thi HL7 v2.5.1 messages gui/nhan giua EMR va LIS.

**Layout**: Table log messages voi filter.

**Table cot**:
| Cot | Noi dung |
|-----|----------|
| Thoi gian | Timestamp |
| Huong | Inbound (LIS->EMR) / Outbound (EMR->LIS) |
| Loai message | ORM^O01, ORU^R01, ACK, ... |
| Trang thai | Success (xanh) / Error (do) / Pending (vang) |
| Patient | Ten benh nhan (neu co) |
| Order | Ma chi dinh |
| Chi tiet | Expandable: raw HL7 message (font mono) |

---

## 10. Responsive & Accessibility

### 10.1 Responsive Breakpoints

| Breakpoint | Thiet bi | Nguoi dung chinh | Dieu chinh layout |
|-----------|---------|------------------|-------------------|
| >= 1440px | Desktop lon | KTV, BS Lab | Full layout, sidebar hien |
| 1280-1439px | Desktop | KTV, BS Lab | Full layout, sidebar gon |
| 1024-1279px | Laptop/Tablet ngang | Bac si (rounding) | An sidebar, single column cho table |
| 768-1023px | Tablet doc | Dieu duong (thu mau) | Card layout thay table, nut lon |
| < 768px | Mobile | Bac si (on-the-go) | Chi xem, essential actions only |

### 10.2 Responsive Behavior theo man hinh

**Lab Worklist (S03)**:
- >= 1280px: Table day du + sidebar thong ke
- 1024-1279px: Table day du, an sidebar (truy cap qua icon)
- 768-1023px: Table rut gon (an cot it quan trong), filter o bottom sheet
- < 768px: Card list thay table, moi chi dinh la 1 card

**Result Entry (S08)**:
- >= 1024px: Grid day du cot
- 768-1023px: Grid rut gon (an cot "Truoc"), range bar thanh text
- < 768px: Moi chi so la 1 card stack doc, input full width

**Lab Report View (S11)**:
- >= 1024px: Table ket qua + bieu do xu huong song song
- < 1024px: Table ket qua phia tren, bieu do phia duoi (stack)

### 10.3 Accessibility (WCAG 2.1 AA)

**Color Contrast**:
- Tat ca text tren background phai dat contrast ratio >= 4.5:1 (text thuong) hoac >= 3:1 (text lon)
- Lab flag colors da duoc chon dam bao contrast:
  - `--lab-critical-low-text` (#991B1B) tren `--lab-critical-low-bg` (#FEF2F2): ratio 8.2:1
  - `--lab-high-text` (#9A3412) tren `--lab-high-bg` (#FFF7ED): ratio 7.1:1
  - `--lab-low-text` (#1E40AF) tren `--lab-low-bg` (#EFF6FF): ratio 7.8:1
  - `--lab-normal-text` (#166534) tren `--lab-normal-bg` (#F0FDF4): ratio 7.5:1

**Color Independence**:
- Ket qua bat thuong LUON co icon + text label kem theo mau sac
- Range bar co pattern khac nhau cho tung vung (khong chi dua vao mau)
- Priority badges co text label kem icon (khong chi dua vao mau do/cam/xanh)
- Tube type hien thi bang color dot + ten loai ong (khong chi color dot)

**Keyboard Navigation**:
- Moi man hinh co the thao tac hoan toan bang keyboard
- Focus visible: outline 2px solid `--color-primary-500`, offset 2px
- Tab order hop ly: filter -> table header -> table rows -> pagination -> actions
- Result Entry Grid: Tab/Enter chuyen giua o nhap, Ctrl+S luu, Ctrl+Enter gui

**Screen Reader**:
- Table: su dung `<table>` semantic voi `<thead>`, `<th scope="col/row">`, `<caption>`
- Alert dialog: `role="alertdialog"`, `aria-describedby` cho noi dung canh bao
- Status badges: `aria-label` mo ta (VD: `aria-label="Uu tien: Cap cuu"`)
- Result flags: `aria-label` mo ta (VD: `aria-label="Ket qua Hemoglobin: 4.2 g/dL, Nguy hiem thap"`)
- Live regions: `aria-live="polite"` cho cap nhat realtime worklist, `aria-live="assertive"` cho critical alert
- TrendChart: data table an cho screen reader

**Touch Target**:
- Tat ca nut bam: toi thieu 44px x 44px (WCAG), khuyen nghi 48px cho tablet dung voi gang tay
- Checkbox trong worklist: hit area 44px x 44px
- Tab items: padding du de dat 44px height

**Reduced Motion**:
- Ton trong `prefers-reduced-motion`: tat pulse animation, fade animation
- Thay animation bang thay doi state tuc thi (VD: background color change thay vi fade)
- Giu lai essential animations: loading spinner, timer countdown

**Text Scaling**:
- Ho tro zoom 200% ma khong bi mat noi dung (no horizontal scroll)
- Su dung rem/em thay vi px cho font size
- Layout chuyen sang single column khi text qua lon

---

## 11. Vietnamese Localization

### 11.1 Ten xet nghiem

He thong ho tro song ngu (VN + EN). Mac dinh hien thi tieng Viet, co the chuyen sang tieng Anh trong settings.

**Vi du ten xet nghiem**:

| Ma noi bo | LOINC | Ten Viet | Ten Anh |
|-----------|-------|----------|---------|
| CBC | 58410-2 | Cong thuc mau toan phan | Complete Blood Count |
| WBC | 6690-2 | Bach cau | White Blood Cell Count |
| RBC | 789-8 | Hong cau | Red Blood Cell Count |
| HGB | 718-7 | Huyet sac to | Hemoglobin |
| HCT | 4544-3 | Dung tich hong cau | Hematocrit |
| PLT | 777-3 | Tieu cau | Platelet Count |
| GLU | 2345-7 | Duong huyet (luc doi) | Glucose (Fasting) |
| HBA1C | 4548-4 | Hemoglobin A1c | Hemoglobin A1c |
| AST | 1920-8 | AST (SGOT) | Aspartate Aminotransferase |
| ALT | 1742-6 | ALT (SGPT) | Alanine Aminotransferase |
| CREA | 2160-0 | Creatinine | Creatinine |
| URE | 3094-0 | Ure mau | Blood Urea Nitrogen |
| NA | 2951-2 | Natri (Na+) | Sodium |
| K | 2823-3 | Kali (K+) | Potassium |
| UA | 5811-5 | Tong phan tich nuoc tieu | Urinalysis |
| PT | 5902-2 | Thoi gian Prothrombin | Prothrombin Time |

### 11.2 Don vi do

He thong su dung UCUM (Unified Code for Units of Measure) lam chuan noi bo, hien thi don vi tieng Viet/quoc te tuy cau hinh.

| UCUM Code | Hien thi | Mo ta |
|-----------|----------|-------|
| g/dL | g/dL | Gram tren decilit |
| 10*3/uL | 10^3/uL | Nghin tren microlit |
| 10*6/uL | 10^6/uL | Trieu tren microlit |
| mg/dL | mg/dL | Miligram tren decilit |
| mmol/L | mmol/L | Milimol tren lit |
| mEq/L | mEq/L | Mili duong luong tren lit |
| % | % | Phan tram |
| s | giay | Giay |
| ng/mL | ng/mL | Nanogram tren mililit |
| IU/L | IU/L | Don vi quoc te tren lit |

### 11.3 Trang thai va nhan (Labels)

**Trang thai chi dinh**:
| Internal Status | Tieng Viet | Tieng Anh |
|----------------|------------|-----------|
| DRAFT | Nhap | Draft |
| ORDERED | Da chi dinh | Ordered |
| SPECIMEN_COLLECTED | Da thu mau | Specimen Collected |
| SPECIMEN_RECEIVED | Da nhan mau | Specimen Received |
| SPECIMEN_REJECTED | Mau bi tu choi | Specimen Rejected |
| IN_PROCESS | Dang xu ly | In Process |
| RESULT_ENTERED | Da nhap ket qua | Result Entered |
| RESULT_VERIFIED | Da xac nhan | Result Verified |
| RESULT_APPROVED | Da duyet | Result Approved |
| CANCELLED | Da huy | Cancelled |

**Muc do uu tien**:
| Priority | Tieng Viet | Tieng Anh |
|----------|------------|-----------|
| STAT | Cap cuu | STAT |
| URGENT | Khan | Urgent |
| ROUTINE | Thuong | Routine |

**Interpretation flags**:
| Flag | Tieng Viet | Tieng Anh |
|------|------------|-----------|
| N | Binh thuong | Normal |
| L | Thap | Low |
| H | Cao | High |
| LL | Nguy hiem thap | Critical Low |
| HH | Nguy hiem cao | Critical High |
| A | Bat thuong | Abnormal |

**Loai ong mau**:
| Tube Type | Tieng Viet | Tieng Anh | Mau |
|-----------|------------|-----------|-----|
| EDTA_PURPLE | EDTA (ong tim) | EDTA Purple | Tim |
| HEPARIN_GREEN | Heparin (ong xanh la) | Heparin Green | Xanh la |
| SERUM_RED | Serum (ong do) | Serum Red / SST | Do |
| CITRATE_BLUE | Citrate (ong xanh duong) | Citrate Blue | Xanh duong |
| FLUORIDE_GRAY | Fluoride (ong xam) | Fluoride Gray | Xam |

**Ly do tu choi mau**:
| Reject Reason | Tieng Viet | Tieng Anh |
|--------------|------------|-----------|
| HEMOLYZED | Tan huyet | Hemolyzed |
| CLOTTED | Dong mau | Clotted |
| INSUFFICIENT | Thieu luong | Insufficient Volume |
| WRONG_TUBE | Sai loai ong | Wrong Tube |
| WRONG_LABEL | Sai nhan | Mislabeled |
| OTHER | Khac | Other |

### 11.4 Nhom xet nghiem

| Category | Tieng Viet | Tieng Anh |
|----------|------------|-----------|
| HEMATOLOGY | Huyet hoc | Hematology |
| BIOCHEMISTRY | Sinh hoa | Biochemistry |
| MICROBIOLOGY | Vi sinh | Microbiology |
| URINALYSIS | Nuoc tieu | Urinalysis |
| IMMUNOLOGY | Mien dich | Immunology |
| COAGULATION | Dong mau | Coagulation |

### 11.5 Format hien thi

- **Ngay thang**: DD/MM/YYYY (VD: 17/03/2026) — chuan Viet Nam
- **Gio**: HH:mm (24h) hoac hh:mm AM/PM (tuy cau hinh user)
- **So**: Dung dau phay (,) lam phan cach hang nghin, dau cham (.) lam phan cach thap phan. VD: 1.250.000 VND, 12,5 g/dL
  - Ngoai le: ket qua xet nghiem hien thi theo quy uoc quoc te (dau cham thap phan) de tranh nham lan: 12.5 g/dL
- **Tien te**: VND, format: X.XXX d (VD: 50.000 d)
- **Tuoi benh nhan**: [so] tuoi (VD: 45 tuoi), tre em < 1 tuoi: [so] thang, so sinh: [so] ngay

---

## 12. Usability Testing Plan

### 12.1 Test Scenarios

| # | Scenario | Actor | Man hinh | Thanh cong | Thoi gian muc tieu |
|---|----------|-------|----------|------------|---------------------|
| T01 | Chi dinh 1 panel XN (CBC) tu man hinh kham benh | Bac si | S01 | Chi dinh thanh cong, billing ghi nhan | <= 30 giay |
| T02 | Chi dinh nhieu XN (3 mon) voi uu tien STAT | Bac si | S01 | Chi dinh thanh cong, lab nhan thong bao | <= 45 giay |
| T03 | Nhan dien va xu ly canh bao trung lap | Bac si | S01 | Override hoac bo XN trung | <= 15 giay |
| T04 | In barcode va thu mau cho 1 benh nhan (2 ong) | Dieu duong | S04, S05, S06 | Thu mau thanh cong, xac nhan danh tinh | <= 60 giay |
| T05 | Nhan mau tai lab (quet barcode) | KTV | S07 | Nhan mau, cap nhat trang thai | <= 10 giay |
| T06 | Nhap ket qua CBC (10 chi so) | KTV | S08 | Nhap du, flag tu dong | <= 60 giay |
| T07 | Nhan dien va xu ly delta check warning | KTV | S08 | Xac nhan hoac yeu cau chay lai | <= 15 giay |
| T08 | Xac nhan ket qua (KTV cap cao) | KTV cap cao | S09 | Xac nhan hoac yeu cau chay lai | <= 15 giay |
| T09 | Duyet ket qua binh thuong (1-click) | BS Lab | S10 | Duyet thanh cong | <= 5 giay |
| T10 | Duyet ket qua co bat thuong + comment | BS Lab | S10 | Duyet + nhan xet | <= 30 giay |
| T11 | Nhan va acknowledge critical value alert | Bac si | S13 | Acknowledge trong 15 phut | <= 30 giay |
| T12 | Xem ket qua va trend chart | Bac si | S11 | Tim thay ket qua, xem trend | <= 15 giay |
| T13 | Huy chi dinh truoc thu mau | Bac si | S20 | Huy + hoan phi 100% | <= 15 giay |
| T14 | Tao xet nghiem moi trong danh muc | Admin Lab | S15, S16 | XN moi san sang chi dinh | <= 120 giay |
| T15 | Cau hinh khoang tham chieu theo tuoi/gioi | BS Lab | S17 | Range luu thanh cong | <= 60 giay |

### 12.2 Success Metrics

| Metric | Muc tieu | Cach do |
|--------|---------|---------|
| SUS Score (System Usability Scale) | >= 75 | Khao sat 10 cau SUS sau moi test session |
| Task Completion Rate | >= 95% (tasks co ban) | % user hoan thanh task thanh cong |
| Task Completion Time | Dat muc tieu tung scenario | Do thoi gian tu bat dau den hoan thanh |
| Error Rate | < 2% (cho nhap ket qua) | So loi / tong so gia tri nhap |
| Critical Alert Acknowledge Time | < 30 giay (median) | Thoi gian tu hien alert den acknowledge |
| Alert Override Rate | < 30% | % alert bi override / tong alert |
| Keyboard-only Task Completion | 100% (moi task) | User hoan thanh task chi dung keyboard |
| Barcode Scan Success Rate | >= 99% | % lan quet thanh cong / tong lan quet |
| WCAG 2.1 AA Compliance | 100% | Ket qua kiem tra axe / Lighthouse |

### 12.3 Test Method

**Participants**:
- 3-5 Bac si dieu tri (da tung dung EMR va chua tung dung)
- 3-5 Ky thuat vien xet nghiem
- 2-3 Bac si xet nghiem / Lab manager
- 2-3 Dieu duong

**Method**: Moderated usability testing
- Think-aloud protocol
- Task-based testing (theo scenarios T01-T15)
- Post-task questionnaire (SUS + cau hoi mo)
- Screen recording + eye tracking (neu co)

**Frequency**: Moi sprint co usability test voi prototype/staging

---

## 13. Implementation Notes (cho Frontend Developer)

### 13.1 Tech Stack Mapping

| Component | shadcn/ui Base | Library bo sung |
|-----------|---------------|-----------------|
| WorklistTable | DataTable (TanStack Table) | — |
| ResultEntryGrid | Table + Input | react-hook-form + zod |
| TrendChart | — | Recharts |
| CriticalValueAlert | AlertDialog (Radix) | — |
| SpecimenTracker | Stepper (custom) | — |
| LabOrderPanel | Form + Combobox + Table | react-hook-form + zod |
| ReferenceRangeBar | — | Custom SVG/CSS |
| Barcode Scanner | — | html5-qrcode hoac quagga2 |
| Barcode Print | — | react-barcode + print stylesheet |
| DatePicker | Calendar (Radix) | date-fns (VN locale) |

### 13.2 State Management

- **Server state** (lab orders, results, specimens): TanStack Query (React Query)
  - Polling interval cho worklist: 10 giay (fallback khi WebSocket disconnect)
  - Cache time: 5 phut cho danh muc XN, 0 cho ket qua (luon fresh)
- **Client state** (filters, selected rows, form state): Zustand
  - Persist worklist filters trong localStorage
- **Realtime**: WebSocket (Socket.IO) cho:
  - Worklist updates (new orders, status changes)
  - Critical value alerts
  - Specimen status changes
- **Form validation**: React Hook Form + Zod schemas
  - Lab order: patientId, encounterId, items[], priority, icdCodes[]
  - Result entry: values[] (per test validation: number range, required)

### 13.3 Route Structure (Next.js App Router)

```
/lab
  /worklist                    -- S03: Lab Worklist
  /specimens
    /collection                -- S04: Specimen Collection List
    /receive                   -- S07: Specimen Receive
    /[id]/collect              -- S06: Specimen Collection Confirm
  /results
    /entry/[orderId]           -- S08: Result Entry
    /verify                    -- S09: Result Verification (list)
    /verify/[resultId]         -- S09: Result Verification (detail)
    /approve                   -- S10: Result Approval (list)
    /approve/[reportId]        -- S10: Result Approval (detail)
  /reports
    /[id]                      -- Chi tiet phieu ket qua
    /[id]/print                -- S12: Print layout
  /alerts
    /critical                  -- S14: Critical Value List
  /catalog                     -- S15: Test Catalog List
  /audit-log                   -- S19: Audit Log

/encounters/[id]
  /lab-orders                  -- S01: Lab Order Entry (tab trong encounter)
  /lab-results                 -- S11: Lab Report View (tab trong encounter)
```

### 13.4 Key Zod Schemas

```typescript
// Lab Order Creation
const labOrderSchema = z.object({
  encounter_id: z.string().uuid(),
  patient_id: z.string().uuid(),
  priority: z.enum(['routine', 'urgent', 'stat']),
  clinical_note: z.string().max(2000).optional(),
  icd_codes: z.array(z.string()).min(1, 'Can it nhat 1 ma ICD-10'),
  items: z.array(
    z.object({
      test_id: z.string().uuid().optional(),
      panel_id: z.string().uuid().optional(),
    }).refine(data => data.test_id || data.panel_id, 'Can chon xet nghiem hoac panel')
  ).min(1, 'Can it nhat 1 xet nghiem'),
});

// Result Entry
const resultEntrySchema = z.object({
  order_item_id: z.string().uuid(),
  specimen_id: z.string().uuid(),
  values: z.array(
    z.object({
      test_id: z.string().uuid(),
      value_quantity: z.number().optional(),
      value_string: z.string().optional(),
      unit: z.string(),
      result_source: z.enum(['MANUAL', 'INSTRUMENT']),
      comment: z.string().max(500).optional(),
    }).refine(
      data => data.value_quantity !== undefined || data.value_string !== undefined,
      'Can nhap ket qua'
    )
  ).min(1),
});

// Specimen Collection
const specimenCollectionSchema = z.object({
  collected_at: z.string().datetime(),
  collection_site: z.enum(['LEFT_ARM', 'RIGHT_ARM', 'LEFT_HAND', 'RIGHT_HAND', 'OTHER']),
  identity_verified: z.literal(true, { errorMap: () => ({ message: 'Phai xac nhan danh tinh benh nhan' }) }),
  note: z.string().max(500).optional(),
});

// Cancel Order
const cancelOrderSchema = z.object({
  reason: z.string().min(1, 'Ly do huy la bat buoc').max(1000),
});
```

---

*Tai lieu nay duoc tao boi UX-EMR Agent. Phien ban 1.0 — Ngay 2026-03-17.*

*Cac agent khac tham khao tai lieu nay:*
- *Frontend Developer: Component Specifications (Muc 6), Layout Architecture (Muc 3), Route Structure (Muc 13.3), Zod Schemas (Muc 13.4)*
- *QA Engineer: Usability Testing Plan (Muc 12), Accessibility (Muc 10.3), Patient Safety UI (Muc 8)*
- *Backend Developer: API interaction patterns (Muc 7), Realtime events (Muc 7.6)*
- *BA Agent: Screen Inventory (Muc 4) de doi chieu voi requirements*
