# Module 7: Thanh toan & Hoa don (Billing & Invoice)

> **Module**: 07 - Thanh toan & Hoa don
> **So luong tinh nang**: 25
> **Phan loai**: MVP (Phase 2 — Mar-Apr 2026)
> **Tac gia**: BA-EMR Agent
> **Ngay tao**: 2026-03-17
> **Phien ban**: 1.0

---

## 1. Tong quan

### 1.1. Mo ta module

Module Thanh toan & Hoa don quan ly toan bo quy trinh tai chinh lien quan den vien phi cua benh nhan, tu luc dich vu y te duoc chi dinh cho den khi hoan tat thanh toan va xuat hoa don. Day la module cot loi (core module) dam bao dong tien van hanh cua benh vien/phong kham, ket noi chat che voi cac module lam sang (Clinical EMR, Laboratory, Imaging, Prescription, Surgery) de tu dong tinh phi dich vu.

Trong mo hinh SaaS multi-tenant, moi tenant (benh vien/phong kham) co:
- **Bang gia rieng** — co the thiet lap nhieu bang gia theo doi tuong (BHYT, dich vu, VIP, quoc te)
- **Chinh sach giam gia/mien giam rieng** — tuy chinh theo quy dinh noi bo
- **Cau hinh thue rieng** — thue GTGT, thue thu nhap ap dung theo loai hinh co so y te
- **Cong thanh toan rieng** — VNPay, Momo, ngan hang doi tac khac nhau
- **Mau hoa don rieng** — theo quy dinh cua co quan thue va noi bo
- **Database rieng (DB-per-tenant)** — dam bao cach ly du lieu tai chinh tuyet doi

### 1.2. Stakeholders chinh

| Stakeholder | Vai tro | Muc quan tam | Muc anh huong | Moi quan tam chinh |
|---|---|---|---|---|
| Giam doc benh vien | Sponsor | Cao | Cao | Doanh thu, ROI, minh bach tai chinh |
| Truong phong Tai chinh | Key User | Cao | Cao | Bao cao, doi soat, kiem toan, tuan thu thue |
| Nhan vien thu ngan | End User | Cao | Trung binh | Toc do thu tien, de su dung, it loi |
| Bac si | Indirect User | Thap | Cao | Dich vu duoc tinh phi chinh xac, chia se doanh thu |
| Dieu duong | Indirect User | Thap | Thap | Dich vu dieu duong duoc ghi nhan dung |
| Ke toan truong | Key User | Cao | Trung binh | Doi soat, bao cao thue, xuat hoa don dien tu |
| Nhan vien BHYT | Key User | Cao | Trung binh | Claim BHYT, dong chi tra, giam dinh |
| Benh nhan | End User (Portal) | Cao | Thap | Minh bach chi phi, thanh toan tien loi, hoa don |
| IT Manager | Technical | Trung binh | Trung binh | Tich hop cong thanh toan, bao mat, hieu nang |

### 1.3. Muc tieu nghiep vu

1. **Tinh phi chinh xac, tu dong** — Tu dong tong hop chi phi tu cac module lam sang (kham, xet nghiem, CDHA, thuoc, thu thuat, phau thuat, giuong) vao phieu thu benh nhan
2. **Thanh toan nhanh, da kenh** — Ho tro tien mat, the, QR Pay, vi dien tu, chuyen khoan — giam thoi gian cho doi
3. **Xu ly BHYT dung quy dinh** — Tinh dong chi tra chinh xac theo ty le BHYT, tao claim gui co quan BHXH, doi soat tu dong
4. **Hoa don dien tu tuan thu** — Xuat hoa don dien tu theo quy dinh cua Tong cuc Thue, tich hop nha cung cap hoa don dien tu
5. **Bao cao tai chinh minh bach** — Dashboard doanh thu realtime, bao cao ket ca, doi soat hang ngay, bao cao thue dinh ky
6. **Kiem toan day du** — Immutable audit trail cho moi giao dich tai chinh, khong cho phep xoa du lieu — chi huy/dieu chinh co ly do
7. **Chia se doanh thu cong bang** — Tinh hoa hong/thu nhap bac si dua tren dich vu thuc hien, cong thuc cau hinh duoc

### 1.4. Pham vi module

**Trong pham vi (In scope):**
- Danh muc dich vu y te va bang gia
- Tao, sua, huy phieu thu vien phi
- Thu tien da phuong thuc (tien mat, the, QR, vi dien tu, chuyen khoan)
- Xu ly thanh toan BHYT: tinh dong chi tra, tao claim, theo doi claim
- Giam gia, mien giam theo chinh sach
- Xuat hoa don dien tu / hoa don giay
- Hoan tra tien khi huy dich vu
- Dashboard doanh thu va bao cao tai chinh
- Kiem toan vien phi (audit)
- Chia se doanh thu bac si
- Tinh thue GTGT
- Tich hop cong thanh toan (VNPay, Momo)
- Doi soat (reconciliation) hang ngay
- Xuat du lieu bao cao tai chinh

**Ngoai pham vi (Out of scope):**
- Ke toan tong hop (General Ledger, Balance Sheet) — su dung phan mem ke toan chuyen dung (MISA, SAP, Fast...)
- Quan ly cong no dai han (Accounts Receivable/Payable phuc tap) — chi ho tro muc co ban
- Quan ly luong nhan vien — thuoc HR module
- Quan ly hop dong bao hiem tu nhan phuc tap — chi ho tro muc claim co ban
- Thu phi dich vu phi y te (can tin, giu xe) — ngoai pham vi EMR

---

## 2. Tinh nang chi tiet

### F7.01 — Danh muc dich vu

**Mo ta**: Quan ly catalog toan bo dich vu y te co the tinh phi: kham benh, xet nghiem, chuan doan hinh anh, thu thuat, phau thuat, giuong benh, dieu duong, vat tu tieu hao.

**User Stories**:

**US-7.01.1**: Quan ly danh muc dich vu
- **As a** Truong phong Tai chinh
- **I want to** tao va quan ly danh sach tat ca dich vu y te co the tinh phi
- **So that** moi dich vu co ma, ten, phan loai, don gia ro rang de ap dung thong nhat

**Acceptance Criteria**:
- [ ] Moi dich vu co: ma dich vu (unique), ten dich vu, nhom dich vu, don vi tinh, ma BHXH (neu co), trang thai (active/inactive)
- [ ] Nhom dich vu: Kham benh, Xet nghiem, CDHA, Thu thuat, Phau thuat, Giuong benh, Dieu duong, Vat tu, Thuoc, Dich vu khac
- [ ] Tim kiem theo ten, ma dich vu, nhom dich vu, ma BHXH
- [ ] Import danh muc tu file Excel/CSV
- [ ] Lien ket ma dich vu voi ma BHXH (danh muc dung chung) de tu dong gui claim
- [ ] Lien ket voi CPT code (tuy chon) cho phong kham quoc te
- [ ] Khong duoc xoa dich vu da su dung — chi chuyen trang thai inactive
- [ ] Audit trail moi thay doi danh muc

**US-7.01.2**: Phan loai dich vu theo doi tuong thanh toan
- **As a** Nhan vien BHYT
- **I want to** biet dich vu nao duoc BHYT chi tra, dich vu nao benh nhan tu tra
- **So that** tinh toan chi phi chinh xac cho tung doi tuong

**Acceptance Criteria**:
- [ ] Gan nhan cho dich vu: BHYT chi tra, BHYT chi tra co dieu kien, khong BHYT
- [ ] Moi dich vu co the co nhieu muc gia: gia BHYT, gia dich vu, gia quoc te, gia noi bo
- [ ] Hien thi ty le dong chi tra BHYT (0%, 20%, 40%, 60%, 80%, 100%) theo tuyen/doi tuong
- [ ] Canh bao khi chi dinh dich vu khong thuoc danh muc BHYT cho benh nhan BHYT

---

### F7.02 — Quan ly bang gia

**Mo ta**: Thiet lap va quan ly nhieu bang gia ap dung cho cac doi tuong benh nhan khac nhau, co hieu luc theo thoi gian.

**User Stories**:

**US-7.02.1**: Tao va quan ly bang gia
- **As a** Truong phong Tai chinh
- **I want to** tao nhieu bang gia cho cac doi tuong benh nhan khac nhau
- **So that** ap dung gia chinh xac tuy theo loai benh nhan

**Acceptance Criteria**:
- [ ] Tao bang gia voi: ten bang gia, doi tuong ap dung, ngay hieu luc, ngay het hieu luc, trang thai
- [ ] Doi tuong bang gia: BHYT (theo gia tran BYT), Dich vu (tu tra), VIP, Quoc te, Noi bo (nhan vien BV), Bao hiem tu nhan
- [ ] Moi bang gia chua danh sach dich vu kem don gia tuong ung
- [ ] Ho tro tao bang gia moi bang cach sao chep tu bang gia cu va dieu chinh
- [ ] Chi 1 bang gia active cho moi doi tuong tai mot thoi diem
- [ ] Khi bang gia moi co hieu luc, bang gia cu tu dong chuyen sang inactive
- [ ] Tu dong ap dung bang gia dung cho benh nhan dua tren doi tuong (BHYT, dich vu, VIP...)
- [ ] Audit trail moi thay doi gia

**US-7.02.2**: Ap dung gia theo thoi gian
- **As a** Ke toan truong
- **I want to** len lich thay doi bang gia theo ngay hieu luc
- **So that** gia moi duoc ap dung tu dong khi den ngay chi dinh ma khong gap gian doan

**Acceptance Criteria**:
- [ ] Thiet lap ngay hieu luc trong tuong lai cho bang gia moi (scheduled activation)
- [ ] He thong tu dong chuyen bang gia luc 00:00 ngay hieu luc
- [ ] Phieu thu da tao truoc ngay thay doi gia giu nguyen gia cu
- [ ] Thong bao cho cac bo phan lien quan truoc khi gia moi co hieu luc (3 ngay, 7 ngay)

---

### F7.03 — Tao phieu thu

**Mo ta**: Lap phieu thu vien phi tong hop tat ca dich vu da su dung cua benh nhan trong mot luot kham/dot dieu tri.

**User Stories**:

**US-7.03.1**: Tu dong tong hop chi phi
- **As a** Nhan vien thu ngan
- **I want to** thay toan bo chi phi dich vu da phat sinh cua benh nhan duoc tu dong tong hop
- **So that** khong bo sot dich vu nao va tinh tien nhanh chinh xac

**Acceptance Criteria**:
- [ ] Tu dong thu thap charge items tu cac module: kham benh (encounter fee), xet nghiem (lab orders), CDHA (imaging orders), don thuoc (prescriptions), thu thuat (procedures), phau thuat (surgery), giuong benh (bed charges), vat tu (supplies)
- [ ] Moi charge item hien thi: ten dich vu, so luong, don gia, thanh tien, nguon (module nao)
- [ ] Ap dung bang gia phu hop voi doi tuong benh nhan
- [ ] Hien thi tong tien truoc giam gia, sau giam gia, BHYT chi tra, benh nhan phai tra
- [ ] Tao duoc phieu thu cho: ngoai tru (OPD), noi tru (IPD), cap cuu (ER)
- [ ] Phieu thu co so phieu tu tang, ngay tao, ten benh nhan, ma benh nhan, ten thu ngan
- [ ] Trang thai phieu thu: Draft, Confirmed, Paid, Partially Paid, Cancelled, Refunded
- [ ] Cho phep luu phieu thu nhap (Draft) de benh nhan thanh toan sau

**US-7.03.2**: Tao phieu thu tam ung (noi tru)
- **As a** Nhan vien thu ngan
- **I want to** tao phieu thu tam ung cho benh nhan noi tru
- **So that** benh nhan dong truoc mot phan chi phi du kien khi nhap vien

**Acceptance Criteria**:
- [ ] Tao phieu tam ung voi so tien du kien va so tien tam ung thuc te
- [ ] Theo doi so du tam ung cua benh nhan noi tru realtime
- [ ] Canh bao khi so du tam ung gan het (cau hinh nguong: 20%, 10%)
- [ ] Khi xuat vien, tu dong tru tam ung vao tong vien phi, tra lai hoac thu them chenh lech
- [ ] In phieu tam ung theo mau quy dinh

---

### F7.04 — Dieu chinh vien phi

**Mo ta**: Sua lai chi phi khi co sai sot: sai gia, sai so luong, sai dich vu, sai doi tuong.

**User Stories**:

**US-7.04.1**: Dieu chinh chi phi tren phieu thu
- **As a** Nhan vien thu ngan
- **I want to** dieu chinh chi phi tren phieu thu khi phat hien sai sot
- **So that** dam bao benh nhan duoc tinh phi chinh xac

**Acceptance Criteria**:
- [ ] Chi cho phep dieu chinh phieu thu o trang thai Draft hoac Confirmed (chua thanh toan)
- [ ] Phieu thu da thanh toan (Paid) — phai tao phieu dieu chinh rieng (adjustment note), khong sua truc tiep
- [ ] Noi dung dieu chinh: them/xoa dich vu, sua so luong, sua gia, doi doi tuong thanh toan
- [ ] Bat buoc nhap ly do dieu chinh
- [ ] Dieu chinh phai duoc phe duyet boi cap tren (Truong phong TC) neu vuot nguong (cau hinh: > 500,000 VND)
- [ ] Luu audit trail chi tiet: gia tri cu, gia tri moi, nguoi dieu chinh, nguoi duyet, thoi gian, ly do
- [ ] Tu dong tinh lai tong tien va phan BHYT/benh nhan tra sau dieu chinh

---

### F7.05 — Giam gia / Mien giam

**Mo ta**: Ap dung chinh sach giam gia, mien phi theo quy dinh noi bo (doi tuong chinh sach, nhan vien BV, nguoi cao tuoi, tre em duoi 6 tuoi, ho ngheo).

**User Stories**:

**US-7.05.1**: Ap dung giam gia
- **As a** Nhan vien thu ngan
- **I want to** ap dung giam gia cho benh nhan theo chinh sach cua benh vien
- **So that** benh nhan duoc huong quyen loi va BV thuc hien dung chinh sach

**Acceptance Criteria**:
- [ ] Loai giam gia: giam theo % (percentage), giam so tien co dinh (fixed amount), mien phi toan bo (waive)
- [ ] Pham vi ap dung: toan bo phieu thu, tung nhom dich vu, tung dich vu cu the
- [ ] Doi tuong giam gia cau hinh duoc: nhan vien BV, nguoi nha nhan vien, ho ngheo, can ngheo, doi tuong chinh sach, nguoi cao tuoi (>= 80), tre em (< 6 tuoi), VIP
- [ ] Giam gia co the chong (stackable) hoac khong chong (exclusive) — cau hinh
- [ ] Tong giam gia khong vuot qua % toi da cho phep (cau hinh: mac dinh 100%)
- [ ] Bat buoc nhap ly do va chon doi tuong giam gia
- [ ] Giam gia vuot nguong (cau hinh: > 1,000,000 VND) can phe duyet cap tren
- [ ] Bao cao thong ke giam gia theo thoi gian, doi tuong, nguoi ap dung

---

### F7.06 — Xuat hoa don

**Mo ta**: Tao hoa don dien tu hoac hoa don giay theo quy dinh cua Tong cuc Thue (Nghi dinh 123/2020/ND-CP, Thong tu 78/2021/TT-BTC).

**User Stories**:

**US-7.06.1**: Xuat hoa don dien tu
- **As a** Ke toan truong
- **I want to** xuat hoa don dien tu tu dong sau khi benh nhan thanh toan
- **So that** tuan thu quy dinh thue va cung cap hoa don cho benh nhan nhanh chong

**Acceptance Criteria**:
- [ ] Tu dong tao hoa don dien tu sau khi phieu thu chuyen sang trang thai Paid
- [ ] Hoa don theo dinh dang XML cua Tong cuc Thue
- [ ] Thong tin hoa don: ma so thue nguoi mua (neu co), ten nguoi mua, dia chi, dich vu, so luong, don gia, thue suat, tong tien
- [ ] Tich hop nha cung cap hoa don dien tu (VNPT, Viettel, BKAV, FPT, EasyInvoice)
- [ ] Tu dong ky so hoa don (USB token hoac HSM)
- [ ] Gui hoa don qua email/SMS cho benh nhan
- [ ] Hien thi QR code tren hoa don de tra cuu
- [ ] Ho tro hoa don thay the, hoa don dieu chinh theo quy dinh
- [ ] Luu tru hoa don toi thieu 10 nam theo quy dinh thue
- [ ] Bao cao tinh hinh su dung hoa don gui co quan thue dinh ky

**US-7.06.2**: In hoa don / phieu thu
- **As a** Nhan vien thu ngan
- **I want to** in phieu thu hoac hoa don giay cho benh nhan khi can
- **So that** benh nhan co chung tu thanh toan

**Acceptance Criteria**:
- [ ] In phieu thu theo mau noi bo cua benh vien (cau hinh template)
- [ ] In hoa don giay (truong hop du phong khi hoa don dien tu gap su co)
- [ ] Ho tro in nhieu ban (lien 1: benh nhan, lien 2: luu)
- [ ] Ho tro in tren may in nhiet (thermal printer 80mm) cho phieu thu nhanh
- [ ] Xuat PDF de gui qua email/Zalo

---

### F7.07 — Ghi nhan thanh toan

**Mo ta**: Ghi nhan viec benh nhan thanh toan vien phi, cap nhat trang thai phieu thu.

**User Stories**:

**US-7.07.1**: Thu tien va ghi nhan
- **As a** Nhan vien thu ngan
- **I want to** ghi nhan thanh toan cua benh nhan va in phieu thu
- **So that** phieu thu duoc dong va benh nhan co chung tu

**Acceptance Criteria**:
- [ ] Chon phieu thu can thanh toan, hien thi tong tien benh nhan phai tra
- [ ] Chon phuong thuc thanh toan (xem F7.08)
- [ ] Ho tro thanh toan nhieu phuong thuc cho 1 phieu thu (split payment): VD 500k tien mat + 300k chuyen khoan
- [ ] Nhap so tien khach dua, tu dong tinh tien thua (cho tien mat)
- [ ] Sau khi thanh toan: cap nhat trang thai phieu thu -> Paid, tu dong xuat hoa don (neu cau hinh)
- [ ] In phieu thu / bien lai ngay sau khi thanh toan
- [ ] Ghi nhan thoi gian thanh toan chinh xac (timestamp)
- [ ] Moi giao dich thanh toan co ma giao dich duy nhat (transaction_id)

---

### F7.08 — Phuong thuc thanh toan

**Mo ta**: Ho tro nhieu phuong thuc thanh toan da dang.

**User Stories**:

**US-7.08.1**: Cau hinh phuong thuc thanh toan
- **As a** Truong phong Tai chinh
- **I want to** cau hinh cac phuong thuc thanh toan duoc chap nhan tai benh vien
- **So that** phu hop voi dieu kien va doi tac thanh toan cua benh vien

**Acceptance Criteria**:
- [ ] Cac phuong thuc: Tien mat (Cash), The noi dia (ATM/Napas), The quoc te (Visa/MasterCard/JCB), QR Pay (VietQR), Vi dien tu (Momo, ZaloPay, VNPay), Chuyen khoan ngan hang, Cong no (ghi no — cho doanh nghiep/bao hiem tu nhan)
- [ ] Bat/tat tung phuong thuc theo tenant
- [ ] Cau hinh phi giao dich (transaction fee) cho tung phuong thuc (neu co)
- [ ] Moi phuong thuc co tai khoan ngan hang/vi tuong ung de doi soat
- [ ] Phuong thuc mac dinh co the cau hinh (VD: mac dinh la tien mat)

---

### F7.09 — Thanh toan bao hiem

**Mo ta**: Xu ly phan chi phi do BHYT chi tra, tach rieng phan benh nhan dong va phan BHYT.

**User Stories**:

**US-7.09.1**: Tinh toan phan BHYT chi tra
- **As a** Nhan vien BHYT
- **I want to** he thong tu dong tinh phan BHYT chi tra va phan benh nhan dong
- **So that** benh nhan chi phai thanh toan dung phan cua minh

**Acceptance Criteria**:
- [ ] Tu dong nhan dien benh nhan co BHYT tu module Patient Administration (thong tin the BHYT, tuyen, muc huong)
- [ ] Tinh ty le dong chi tra theo quy dinh: dung tuyen (0%-20%), trai tuyen (40%-100%), cap cuu (0%-20%)
- [ ] Ap dung tran thanh toan BHYT theo quy dinh (tran gia dich vu BHYT do BYT ban hanh)
- [ ] Tach chi phi thanh 2 phan: BHYT chi tra va benh nhan tu tra
- [ ] Xu ly cac truong hop dac biet: tre em < 6 tuoi (100% BHYT), ho ngheo (95-100%), nguoi co cong (100%), benh nang (80-100%)
- [ ] Canh bao khi dich vu khong thuoc danh muc BHYT
- [ ] Hien thi chi tiet tung dong dich vu: gia BHYT, ty le BHYT, BHYT tra, BN tra

---

### F7.10 — Tinh dong chi tra

**Mo ta**: Tu dong tinh toan so tien benh nhan phai dong them ngoai phan BHYT chi tra.

**User Stories**:

**US-7.10.1**: Tinh dong chi tra tu dong
- **As a** Nhan vien thu ngan
- **I want to** he thong tu dong tinh dung so tien benh nhan can dong
- **So that** thu tien nhanh va chinh xac, khong can tinh tay

**Acceptance Criteria**:
- [ ] Cong thuc: Benh nhan tra = Tong vien phi - BHYT chi tra - Giam gia/Mien giam - Tam ung da dong
- [ ] Xu ly lam tron theo quy dinh (lam tron den hang 1,000 VND)
- [ ] Hien thi bang ke chi tiet: tung dich vu, gia BHYT, gia dich vu, chenh lech, phan BN dong
- [ ] Xu ly truong hop vuot tran BHYT: phan vuot tran benh nhan tu tra
- [ ] Xu ly vat tu thay the: benh nhan dong phan chenh lech gia vat tu BHYT va gia thuc te
- [ ] In bang ke 01/BV (mau bang ke chi phi kham chua benh) theo quy dinh BHXH

---

### F7.11 — Tao ho so bao hiem (Claim)

**Mo ta**: Tao ho so (claim) de gui co quan BHXH de nghi thanh toan phan BHYT da chi tra.

**User Stories**:

**US-7.11.1**: Tao claim BHXH
- **As a** Nhan vien BHYT
- **I want to** tao ho so claim BHXH tu cac phieu thu da thanh toan cho benh nhan BHYT
- **So that** benh vien duoc BHXH hoan tra phan chi phi da ung truoc

**Acceptance Criteria**:
- [ ] Tu dong tong hop cac phieu thu BHYT trong ky (thang/quy) thanh ho so claim
- [ ] Du lieu claim theo chuan XML 4210 cua BHXH: thong tin benh nhan, the BHYT, chan doan (ICD-10), dich vu, thuoc, vat tu, chi phi
- [ ] Kiem tra du lieu truoc khi gui: thieu thong tin, sai ma, trung phieu
- [ ] Gui claim qua cong lien thong BHXH (API gateway)
- [ ] Ho tro gui claim bo sung (truong hop sot, sua sai)
- [ ] Luu tru ho so claim voi trang thai: Draft, Submitted, Under Review, Approved, Partially Approved, Rejected
- [ ] In bieu mau kem theo: bang ke 01/BV, bang ke 02/BV, bang ke 03/BV, bang ke 05/BV

---

### F7.12 — Theo doi claim

**Mo ta**: Theo doi trang thai xu ly claim BHXH tu khi gui den khi duoc duyet hoac tu choi.

**User Stories**:

**US-7.12.1**: Theo doi trang thai claim
- **As a** Nhan vien BHYT
- **I want to** theo doi trang thai tung claim da gui co quan BHXH
- **So that** biet claim nao da duyet, claim nao bi tu choi de xu ly kip thoi

**Acceptance Criteria**:
- [ ] Dashboard hien thi tong quan claim: so luong gui, cho duyet, da duyet, tu choi, tong gia tri
- [ ] Loc claim theo ky (thang/quy), trang thai, doi tuong, khoa
- [ ] Khi claim bi tu choi: hien thi ly do tu choi chi tiet tung dong
- [ ] Ho tro tao claim khieu nai (appeal) cho claim bi tu choi
- [ ] Thong bao tu dong khi co ket qua giam dinh tu BHXH
- [ ] Bao cao ty le duyet claim, ty le tu choi, gia tri chenh lech, aging report
- [ ] Lien ket claim voi phieu thu va encounter goc de tra cuu nguoc

---

## 3. Data Model

### 3.1. Entity Relationship

```
┌─────────────────┐     ┌──────────────────┐     ┌──────────────────────┐
│  ServiceCatalog  │────>│    PriceList      │────>│   PriceListItem      │
│  (Danh muc DV)   │     │  (Bang gia)       │     │  (Chi tiet bang gia)  │
└─────────────────┘     └──────────────────┘     └──────────────────────┘
        │
        v
┌─────────────────┐     ┌──────────────────┐     ┌──────────────────────┐
│   ChargeItem     │────>│    Invoice        │────>│   InvoiceLineItem    │
│  (Muc phi)       │     │  (Phieu thu)      │     │  (Chi tiet phieu thu) │
└─────────────────┘     └──────────────────┘     └──────────────────────┘
                                │                          │
                                v                          v
                        ┌──────────────────┐     ┌──────────────────────┐
                        │    Payment        │     │     Discount         │
                        │  (Thanh toan)     │     │  (Giam gia)          │
                        └──────────────────┘     └──────────────────────┘
                                │
                                v
                        ┌──────────────────┐     ┌──────────────────────┐
                        │ PaymentMethod     │     │   InsuranceClaim     │
                        │ (Phuong thuc TT)  │     │  (Ho so BH)         │
                        └──────────────────┘     └──────────────────────┘
                                                          │
                                                          v
                                                 ┌──────────────────────┐
                                                 │  ClaimLineItem       │
                                                 │ (Chi tiet claim)     │
                                                 └──────────────────────┘

Cac entity phu tro:
- Refund (Hoan tra)
- TaxConfig (Cau hinh thue)
- DoctorRevenue (Doanh thu bac si)
- DailyReconciliation (Doi soat ngay)
- EInvoice (Hoa don dien tu)
- AuditLog (Nhat ky kiem toan)
```

### 3.2. Data Dictionary

#### ServiceCatalog (Danh muc dich vu)

| Truong | Kieu | Bat buoc | Mo ta |
|---|---|---|---|
| id | UUID | Co | Primary key |
| tenant_id | UUID | Co | ID tenant (multi-tenant isolation) |
| code | VARCHAR(20) | Co | Ma dich vu (unique per tenant) |
| name | VARCHAR(255) | Co | Ten dich vu |
| name_en | VARCHAR(255) | Khong | Ten tieng Anh |
| category | ENUM | Co | Nhom: CONSULTATION, LAB, IMAGING, PROCEDURE, SURGERY, BED, NURSING, SUPPLY, DRUG, OTHER |
| unit | VARCHAR(50) | Co | Don vi tinh (lan, mau, phim, ngay...) |
| bhxh_code | VARCHAR(20) | Khong | Ma dich vu BHXH (danh muc dung chung) |
| cpt_code | VARCHAR(10) | Khong | Ma CPT (cho phong kham quoc te) |
| tax_rate | DECIMAL(5,2) | Co | Thue suat GTGT (0%, 5%, 8%, 10%) |
| is_bhyt_covered | BOOLEAN | Co | Co duoc BHYT chi tra khong |
| bhyt_copay_rate | DECIMAL(5,2) | Khong | Ty le dong chi tra BHYT mac dinh |
| status | ENUM | Co | ACTIVE, INACTIVE |
| created_at | TIMESTAMPTZ | Co | Ngay tao |
| updated_at | TIMESTAMPTZ | Co | Ngay cap nhat |
| created_by | UUID | Co | Nguoi tao |

#### PriceList (Bang gia)

| Truong | Kieu | Bat buoc | Mo ta |
|---|---|---|---|
| id | UUID | Co | Primary key |
| tenant_id | UUID | Co | ID tenant |
| name | VARCHAR(255) | Co | Ten bang gia |
| target_group | ENUM | Co | BHYT, SERVICE, VIP, INTERNATIONAL, INTERNAL, PRIVATE_INSURANCE |
| effective_date | DATE | Co | Ngay bat dau hieu luc |
| expiry_date | DATE | Khong | Ngay het hieu luc |
| status | ENUM | Co | DRAFT, ACTIVE, EXPIRED, CANCELLED |
| approved_by | UUID | Khong | Nguoi phe duyet |
| approved_at | TIMESTAMPTZ | Khong | Ngay phe duyet |
| created_at | TIMESTAMPTZ | Co | Ngay tao |
| created_by | UUID | Co | Nguoi tao |

#### PriceListItem (Chi tiet bang gia)

| Truong | Kieu | Bat buoc | Mo ta |
|---|---|---|---|
| id | UUID | Co | Primary key |
| price_list_id | UUID | Co | FK -> PriceList |
| service_id | UUID | Co | FK -> ServiceCatalog |
| unit_price | DECIMAL(15,2) | Co | Don gia |
| bhyt_price | DECIMAL(15,2) | Khong | Gia tran BHYT |
| min_price | DECIMAL(15,2) | Khong | Gia san (neu co) |
| max_price | DECIMAL(15,2) | Khong | Gia tran (neu co) |
| currency | VARCHAR(3) | Co | Don vi tien te (VND, USD) |

#### Invoice (Phieu thu)

| Truong | Kieu | Bat buoc | Mo ta |
|---|---|---|---|
| id | UUID | Co | Primary key |
| tenant_id | UUID | Co | ID tenant |
| invoice_number | VARCHAR(30) | Co | So phieu thu (tu tang, unique per tenant) |
| patient_id | UUID | Co | FK -> Patient |
| encounter_id | UUID | Co | FK -> Encounter (luot kham/dot dieu tri) |
| encounter_type | ENUM | Co | OPD, IPD, ER |
| total_amount | DECIMAL(15,2) | Co | Tong tien truoc giam gia |
| discount_amount | DECIMAL(15,2) | Co | Tong giam gia |
| tax_amount | DECIMAL(15,2) | Co | Tong thue |
| insurance_amount | DECIMAL(15,2) | Co | BHYT chi tra |
| patient_amount | DECIMAL(15,2) | Co | Benh nhan phai tra |
| deposit_amount | DECIMAL(15,2) | Co | Tam ung da dong (noi tru) |
| net_payable | DECIMAL(15,2) | Co | Thuc tra = patient_amount - deposit_amount |
| status | ENUM | Co | DRAFT, CONFIRMED, PAID, PARTIALLY_PAID, CANCELLED, REFUNDED |
| notes | TEXT | Khong | Ghi chu |
| created_at | TIMESTAMPTZ | Co | Ngay tao |
| created_by | UUID | Co | Nguoi tao (thu ngan) |
| paid_at | TIMESTAMPTZ | Khong | Ngay thanh toan |
| cancelled_at | TIMESTAMPTZ | Khong | Ngay huy |
| cancelled_by | UUID | Khong | Nguoi huy |
| cancel_reason | TEXT | Khong | Ly do huy |

#### InvoiceLineItem (Chi tiet phieu thu)

| Truong | Kieu | Bat buoc | Mo ta |
|---|---|---|---|
| id | UUID | Co | Primary key |
| invoice_id | UUID | Co | FK -> Invoice |
| service_id | UUID | Co | FK -> ServiceCatalog |
| source_module | ENUM | Co | ENCOUNTER, LAB, IMAGING, PRESCRIPTION, PROCEDURE, SURGERY, BED, NURSING, SUPPLY |
| source_order_id | UUID | Co | FK -> order goc (lab_order_id, imaging_order_id...) |
| quantity | DECIMAL(10,2) | Co | So luong |
| unit_price | DECIMAL(15,2) | Co | Don gia |
| total_price | DECIMAL(15,2) | Co | Thanh tien = quantity * unit_price |
| discount_amount | DECIMAL(15,2) | Co | Giam gia cho dong nay |
| tax_amount | DECIMAL(15,2) | Co | Thue cho dong nay |
| bhyt_price | DECIMAL(15,2) | Khong | Gia BHYT (neu ap dung) |
| bhyt_covered | DECIMAL(15,2) | Co | So tien BHYT chi tra |
| patient_payable | DECIMAL(15,2) | Co | So tien benh nhan tra |
| notes | TEXT | Khong | Ghi chu |

#### Payment (Giao dich thanh toan)

| Truong | Kieu | Bat buoc | Mo ta |
|---|---|---|---|
| id | UUID | Co | Primary key |
| tenant_id | UUID | Co | ID tenant |
| transaction_id | VARCHAR(50) | Co | Ma giao dich (unique) |
| invoice_id | UUID | Co | FK -> Invoice |
| payment_method | ENUM | Co | CASH, ATM_CARD, CREDIT_CARD, QR_PAY, MOMO, ZALO_PAY, VNPAY, BANK_TRANSFER, CREDIT |
| amount | DECIMAL(15,2) | Co | So tien thanh toan |
| currency | VARCHAR(3) | Co | Don vi tien te |
| gateway_transaction_id | VARCHAR(100) | Khong | Ma giao dich tu cong thanh toan |
| gateway_response | JSONB | Khong | Response tu cong thanh toan (luu de doi soat) |
| status | ENUM | Co | PENDING, SUCCESS, FAILED, CANCELLED, REFUNDED |
| paid_at | TIMESTAMPTZ | Co | Thoi diem thanh toan |
| cashier_id | UUID | Co | FK -> User (thu ngan) |
| cash_received | DECIMAL(15,2) | Khong | So tien khach dua (tien mat) |
| cash_change | DECIMAL(15,2) | Khong | Tien thua tra lai |

#### InsuranceClaim (Ho so bao hiem)

| Truong | Kieu | Bat buoc | Mo ta |
|---|---|---|---|
| id | UUID | Co | Primary key |
| tenant_id | UUID | Co | ID tenant |
| claim_number | VARCHAR(30) | Co | So ho so claim |
| claim_period | VARCHAR(7) | Co | Ky claim (YYYY-MM hoac YYYY-QN) |
| total_invoices | INTEGER | Co | Tong so phieu thu trong claim |
| total_amount | DECIMAL(15,2) | Co | Tong gia tri claim |
| approved_amount | DECIMAL(15,2) | Khong | So tien duoc duyet |
| rejected_amount | DECIMAL(15,2) | Khong | So tien bi tu choi |
| status | ENUM | Co | DRAFT, SUBMITTED, UNDER_REVIEW, APPROVED, PARTIALLY_APPROVED, REJECTED, APPEALED |
| submitted_at | TIMESTAMPTZ | Khong | Ngay gui |
| reviewed_at | TIMESTAMPTZ | Khong | Ngay giam dinh |
| bhxh_response | JSONB | Khong | Phan hoi tu BHXH |
| created_by | UUID | Co | Nguoi tao |
| created_at | TIMESTAMPTZ | Co | Ngay tao |

#### ClaimLineItem (Chi tiet claim)

| Truong | Kieu | Bat buoc | Mo ta |
|---|---|---|---|
| id | UUID | Co | Primary key |
| claim_id | UUID | Co | FK -> InsuranceClaim |
| invoice_id | UUID | Co | FK -> Invoice |
| invoice_line_item_id | UUID | Co | FK -> InvoiceLineItem |
| patient_id | UUID | Co | FK -> Patient |
| bhyt_card_number | VARCHAR(15) | Co | So the BHYT |
| icd_code | VARCHAR(10) | Co | Ma ICD-10 chan doan chinh |
| service_code | VARCHAR(20) | Co | Ma dich vu BHXH |
| amount_claimed | DECIMAL(15,2) | Co | So tien de nghi |
| amount_approved | DECIMAL(15,2) | Khong | So tien duoc duyet |
| rejection_reason | TEXT | Khong | Ly do tu choi |
| status | ENUM | Co | PENDING, APPROVED, REJECTED |

#### Refund (Hoan tra)

| Truong | Kieu | Bat buoc | Mo ta |
|---|---|---|---|
| id | UUID | Co | Primary key |
| tenant_id | UUID | Co | ID tenant |
| refund_number | VARCHAR(30) | Co | So phieu hoan tra |
| invoice_id | UUID | Co | FK -> Invoice goc |
| payment_id | UUID | Co | FK -> Payment goc |
| amount | DECIMAL(15,2) | Co | So tien hoan |
| reason | TEXT | Co | Ly do hoan tra |
| refund_method | ENUM | Co | CASH, BANK_TRANSFER, ORIGINAL_METHOD |
| status | ENUM | Co | PENDING, APPROVED, COMPLETED, REJECTED |
| approved_by | UUID | Khong | Nguoi duyet |
| approved_at | TIMESTAMPTZ | Khong | Ngay duyet |
| completed_at | TIMESTAMPTZ | Khong | Ngay hoan tra thuc te |
| created_by | UUID | Co | Nguoi tao |
| created_at | TIMESTAMPTZ | Co | Ngay tao |

#### DoctorRevenue (Chia se doanh thu bac si)

| Truong | Kieu | Bat buoc | Mo ta |
|---|---|---|---|
| id | UUID | Co | Primary key |
| tenant_id | UUID | Co | ID tenant |
| doctor_id | UUID | Co | FK -> User (bac si) |
| period | VARCHAR(7) | Co | Ky tinh (YYYY-MM) |
| encounter_id | UUID | Co | FK -> Encounter |
| invoice_line_item_id | UUID | Co | FK -> InvoiceLineItem |
| service_id | UUID | Co | FK -> ServiceCatalog |
| revenue_amount | DECIMAL(15,2) | Co | Doanh thu dich vu |
| share_rate | DECIMAL(5,2) | Co | Ty le chia se (%) |
| share_amount | DECIMAL(15,2) | Co | So tien duoc chia |
| status | ENUM | Co | CALCULATED, CONFIRMED, PAID |

#### DailyReconciliation (Doi soat ngay)

| Truong | Kieu | Bat buoc | Mo ta |
|---|---|---|---|
| id | UUID | Co | Primary key |
| tenant_id | UUID | Co | ID tenant |
| reconciliation_date | DATE | Co | Ngay doi soat |
| cashier_id | UUID | Co | FK -> User (thu ngan) |
| shift | ENUM | Co | MORNING, AFTERNOON, NIGHT, FULL_DAY |
| total_invoices | INTEGER | Co | Tong so phieu thu |
| total_cash | DECIMAL(15,2) | Co | Tong tien mat |
| total_card | DECIMAL(15,2) | Co | Tong the/chuyen khoan |
| total_e_wallet | DECIMAL(15,2) | Co | Tong vi dien tu |
| total_insurance | DECIMAL(15,2) | Co | Tong BHYT |
| grand_total | DECIMAL(15,2) | Co | Tong cong |
| actual_cash | DECIMAL(15,2) | Khong | Tien mat thuc kiem |
| difference | DECIMAL(15,2) | Khong | Chenh lech |
| status | ENUM | Co | OPEN, CLOSED, VERIFIED |
| verified_by | UUID | Khong | Nguoi xac nhan |
| verified_at | TIMESTAMPTZ | Khong | Ngay xac nhan |
| notes | TEXT | Khong | Ghi chu |

### 3.3. Database Indexes

```sql
-- ServiceCatalog
CREATE INDEX idx_service_catalog_tenant_code ON service_catalog(tenant_id, code);
CREATE INDEX idx_service_catalog_tenant_category ON service_catalog(tenant_id, category);
CREATE INDEX idx_service_catalog_bhxh_code ON service_catalog(tenant_id, bhxh_code);

-- PriceList
CREATE INDEX idx_price_list_tenant_group ON price_list(tenant_id, target_group, status);
CREATE INDEX idx_price_list_effective ON price_list(tenant_id, effective_date, expiry_date);

-- Invoice
CREATE INDEX idx_invoice_tenant_number ON invoice(tenant_id, invoice_number);
CREATE INDEX idx_invoice_patient ON invoice(tenant_id, patient_id);
CREATE INDEX idx_invoice_encounter ON invoice(tenant_id, encounter_id);
CREATE INDEX idx_invoice_status ON invoice(tenant_id, status);
CREATE INDEX idx_invoice_created_at ON invoice(tenant_id, created_at);
CREATE INDEX idx_invoice_paid_at ON invoice(tenant_id, paid_at);

-- Payment
CREATE INDEX idx_payment_tenant_txn ON payment(tenant_id, transaction_id);
CREATE INDEX idx_payment_invoice ON payment(invoice_id);
CREATE INDEX idx_payment_cashier_date ON payment(tenant_id, cashier_id, paid_at);
CREATE INDEX idx_payment_gateway_txn ON payment(gateway_transaction_id);

-- InsuranceClaim
CREATE INDEX idx_claim_tenant_period ON insurance_claim(tenant_id, claim_period);
CREATE INDEX idx_claim_status ON insurance_claim(tenant_id, status);

-- DoctorRevenue
CREATE INDEX idx_doctor_revenue_period ON doctor_revenue(tenant_id, doctor_id, period);

-- DailyReconciliation
CREATE INDEX idx_reconciliation_date ON daily_reconciliation(tenant_id, reconciliation_date, cashier_id);
```

---

## 2 (tiep theo). Tinh nang chi tiet — F7.13 den F7.25

### F7.13 — Hoan tra

**Mo ta**: Hoan tien cho benh nhan khi huy dich vu da thanh toan, huy don thuoc da mua, hoac dieu chinh giam phi.

**User Stories**:

**US-7.13.1**: Tao phieu hoan tra
- **As a** Nhan vien thu ngan
- **I want to** tao phieu hoan tra khi benh nhan huy dich vu da thanh toan
- **So that** benh nhan duoc nhan lai tien dung quy dinh

**Acceptance Criteria**:
- [ ] Chi duoc hoan tra khi phieu thu goc o trang thai Paid
- [ ] Chon cac dich vu can hoan tra (hoan toan bo hoac hoan tung phan)
- [ ] So tien hoan tra <= so tien da thanh toan cho dich vu do
- [ ] Bat buoc nhap ly do hoan tra
- [ ] Hoan tra phai duoc phe duyet boi Truong phong Tai chinh
- [ ] Phuong thuc hoan tra: tien mat tai quay, chuyen khoan, hoan ve phuong thuc thanh toan goc
- [ ] Hoan tra qua cong thanh toan (VNPay, Momo): goi API refund cua gateway
- [ ] Sau khi hoan tra hoan tat: cap nhat trang thai phieu thu goc -> Refunded (toan phan) hoac giu Paid (mot phan)
- [ ] In phieu hoan tra cho benh nhan ky xac nhan
- [ ] Neu da xuat hoa don dien tu: tao hoa don dieu chinh giam tuong ung
- [ ] Audit trail day du: ai tao, ai duyet, thoi gian, so tien, ly do

---

### F7.14 — Huy phieu thu

**Mo ta**: Huy bo phieu thu khi tao sai, benh nhan khong kham, hoac yeu cau huy tu bac si.

**User Stories**:

**US-7.14.1**: Huy phieu thu
- **As a** Nhan vien thu ngan
- **I want to** huy phieu thu khi co sai sot hoac benh nhan khong su dung dich vu
- **So that** phieu thu sai khong anh huong den bao cao doanh thu

**Acceptance Criteria**:
- [ ] Chi huy duoc phieu thu o trang thai Draft hoac Confirmed (chua thanh toan)
- [ ] Phieu thu da thanh toan (Paid) — khong duoc huy truc tiep, phai di qua quy trinh hoan tra (F7.13)
- [ ] Bat buoc nhap ly do huy
- [ ] Huy phieu thu can phe duyet neu vuot thoi gian quy dinh (VD: > 24h sau khi tao)
- [ ] Phieu thu da huy khong duoc xoa khoi he thong — chi chuyen trang thai Cancelled
- [ ] So phieu thu da huy khong duoc tai su dung
- [ ] Tu dong huy cac charge items lien quan (tra lai trang thai chua tinh phi)
- [ ] Audit trail: nguoi huy, thoi gian, ly do

---

### F7.15 — Dashboard doanh thu

**Mo ta**: Tong quan doanh thu benh vien/phong kham theo nhieu chieu: thoi gian, khoa, dich vu, bac si, doi tuong.

**User Stories**:

**US-7.15.1**: Xem dashboard doanh thu
- **As a** Giam doc benh vien
- **I want to** xem tong quan doanh thu tren dashboard truc quan
- **So that** nam bat nhanh tinh hinh tai chinh de ra quyet dinh

**Acceptance Criteria**:
- [ ] KPI cards: Tong doanh thu hom nay, doanh thu thang nay, so phieu thu hom nay, doanh thu trung binh/ngay
- [ ] Bieu do doanh thu theo ngay/tuan/thang/nam (line chart)
- [ ] Bieu do phan bo doanh thu theo nhom dich vu (pie chart): kham, xet nghiem, CDHA, thuoc, thu thuat, giuong
- [ ] Bieu do doanh thu theo doi tuong (BHYT vs dich vu vs VIP)
- [ ] Bieu do doanh thu theo khoa (bar chart)
- [ ] So sanh doanh thu ky nay vs ky truoc (YoY, MoM)
- [ ] Top 10 dich vu co doanh thu cao nhat
- [ ] Top 10 bac si co doanh thu cao nhat
- [ ] Loc theo khoang thoi gian, khoa, doi tuong, phuong thuc thanh toan
- [ ] Du lieu cap nhat realtime (hoac near realtime < 5 phut)
- [ ] Export dashboard ra PDF/image

---

### F7.16 — Kiem toan vien phi

**Mo ta**: Kiem tra va doi chieu phieu thu, hoa don, giao dich thanh toan dam bao chinh xac va tuan thu.

**User Stories**:

**US-7.16.1**: Kiem toan giao dich tai chinh
- **As a** Ke toan truong
- **I want to** kiem tra va doi chieu cac giao dich tai chinh
- **So that** phat hien sai sot, gian lan, va dam bao tinh chinh xac cua so sach

**Acceptance Criteria**:
- [ ] Danh sach tat ca giao dich voi bo loc: ngay, thu ngan, phuong thuc, trang thai, so tien
- [ ] Hien thi audit trail chi tiet cho tung phieu thu: ai tao, ai sua, ai duyet, ai huy, thoi gian, IP address
- [ ] Flag tu dong cac giao dich bat thuong: huy nhieu lan, dieu chinh lon, giam gia vuot muc, hoan tra bat thuong
- [ ] Bao cao doi soat: tong thu theo thu ngan, theo ca, theo phuong thuc
- [ ] So sanh so lieu EMR voi so lieu cong thanh toan (VNPay, Momo) — phat hien chenh lech
- [ ] Bao cao phieu thu huy: so luong, gia tri, ly do, nguoi huy — phat hien bat thuong
- [ ] Bao cao giam gia: tong giam gia theo doi tuong, nguoi ap dung — kiem soat chinh sach
- [ ] Khong cho phep chinh sua audit log (immutable)
- [ ] Export bao cao kiem toan ra Excel/PDF

---

### F7.17 — Bao cao doanh thu ngay

**Mo ta**: Bao cao ket ca cuoi ngay, doi soat tien mat va giao dich dien tu cho tung thu ngan.

**User Stories**:

**US-7.17.1**: Ket ca va doi soat cuoi ngay
- **As a** Nhan vien thu ngan
- **I want to** ket ca va doi soat doanh thu cuoi ca lam viec
- **So that** dam bao so tien thu duoc khop voi so lieu tren he thong

**Acceptance Criteria**:
- [ ] Thu ngan chon ca lam viec (sang, chieu, toi, ca ngay) de ket ca
- [ ] He thong hien thi tong hop: so phieu thu, tong tien mat, tong the, tong vi dien tu, tong chuyen khoan
- [ ] Thu ngan nhap so tien mat thuc kiem dem
- [ ] He thong tinh chenh lech giua so lieu he thong va thuc kiem
- [ ] Bat buoc giai thich ly do chenh lech (neu co)
- [ ] In bao cao ket ca (shift report)
- [ ] Truong phong Tai chinh xac nhan bao cao ket ca
- [ ] Sau khi ket ca, thu ngan khong duoc tao/sua phieu thu trong ca do nua

---

### F7.18 — Doanh thu theo khoa

**Mo ta**: Phan tich doanh thu chi tiet theo tung khoa/phong de danh gia hieu qua hoat dong.

**User Stories**:

**US-7.18.1**: Xem doanh thu theo khoa
- **As a** Truong phong Tai chinh
- **I want to** xem bao cao doanh thu chi tiet theo tung khoa
- **So that** danh gia hieu qua tai chinh va phan bo nguon luc hop ly

**Acceptance Criteria**:
- [ ] Bang doanh thu theo khoa: ten khoa, so luot kham, tong doanh thu, BHYT, dich vu, ty le
- [ ] Loc theo khoang thoi gian (ngay, tuan, thang, quy, nam)
- [ ] So sanh doanh thu giua cac khoa (bar chart)
- [ ] So sanh doanh thu ky nay vs ky truoc cua tung khoa
- [ ] Drill down tu khoa -> nhom dich vu -> dich vu cu the
- [ ] Export bao cao ra Excel/PDF

---

### F7.19 — Chia se doanh thu bac si

**Mo ta**: Tinh hoa hong, thu nhap cho bac si dua tren dich vu da thuc hien, theo cong thuc cau hinh.

**User Stories**:

**US-7.19.1**: Cau hinh ty le chia se doanh thu
- **As a** Truong phong Tai chinh
- **I want to** cau hinh ty le chia se doanh thu cho tung bac si hoac nhom bac si
- **So that** tinh thu nhap bac si tu dong va cong bang

**Acceptance Criteria**:
- [ ] Cau hinh ty le chia se (%) theo: bac si cu the, nhom bac si, loai dich vu, khoa
- [ ] Cong thuc linh hoat: % doanh thu, % loi nhuan, so tien co dinh/dich vu, ket hop
- [ ] Nguong toi thieu/toi da cho tung bac si (neu co)
- [ ] Ap dung tu dong khi phieu thu duoc thanh toan
- [ ] Bao cao thu nhap bac si theo thang: chi tiet tung dich vu, tong thu nhap
- [ ] Bang tong hop chia se doanh thu toan benh vien theo thang
- [ ] Bac si co the xem thu nhap cua minh qua portal (chi xem, khong sua)
- [ ] Phe duyet bao cao chia se doanh thu hang thang truoc khi chi tra
- [ ] Export bao cao ra Excel de chuyen ke toan luong

---

### F7.20 — Phan tich tai chinh

**Mo ta**: Cong cu phan tich xu huong doanh thu, chi phi, loi nhuan giup ban lanh dao ra quyet dinh.

**User Stories**:

**US-7.20.1**: Phan tich xu huong tai chinh
- **As a** Giam doc benh vien
- **I want to** xem phan tich xu huong doanh thu va chi phi qua cac ky
- **So that** du bao tai chinh va len ke hoach chien luoc

**Acceptance Criteria**:
- [ ] Bieu do xu huong doanh thu theo thang/quy/nam (trend line)
- [ ] Phan tich co cau doanh thu: ty trong tung nhom dich vu, doi tuong
- [ ] So sanh YoY (nam nay vs nam truoc), MoM (thang nay vs thang truoc)
- [ ] Du bao doanh thu 3-6 thang toi (forecast dua tren historical data)
- [ ] Phan tich doanh thu trung binh/benh nhan (ARPU — Average Revenue Per User)
- [ ] Phan tich ty le BHYT/dich vu: xu huong thay doi qua thoi gian
- [ ] Loc theo khoa, doi tuong, nhom dich vu
- [ ] Export bao cao phan tich ra PDF/Excel

---

### F7.21 — Tinh thue

**Mo ta**: Tu dong tinh thue GTGT va cac loai thue lien quan cho dich vu y te.

**User Stories**:

**US-7.21.1**: Cau hinh va tinh thue tu dong
- **As a** Ke toan truong
- **I want to** he thong tu dong tinh thue GTGT cho tung dich vu
- **So that** hoa don xuat ra dung thue suat va tuan thu quy dinh thue

**Acceptance Criteria**:
- [ ] Cau hinh thue suat GTGT theo nhom dich vu: dich vu kham chua benh cong lap (0% hoac mien thue), dich vu tham my (10%), dich vu khac (8%)
- [ ] Tu dong tinh thue khi tao phieu thu dua tren dich vu va loai hinh co so y te
- [ ] Co so y te cong lap: dich vu kham chua benh thuoc doi tuong khong chiu thue GTGT
- [ ] Co so y te tu nhan: dich vu kham chua benh chiu thue GTGT (thue suat cau hinh)
- [ ] Hien thi tach biet: gia truoc thue, thue, gia sau thue tren phieu thu va hoa don
- [ ] Bao cao thue GTGT dau ra dinh ky (thang/quy) de ke khai thue
- [ ] Cau hinh duoc tuy theo quy dinh thue hien hanh (lien tuc thay doi)

---

### F7.22 — Xuat du lieu

**Mo ta**: Export du lieu tai chinh ra cac dinh dang pho bien de phuc vu bao cao, ke toan, kiem toan.

**User Stories**:

**US-7.22.1**: Xuat du lieu tai chinh
- **As a** Ke toan truong
- **I want to** xuat du lieu tai chinh ra Excel, PDF, CSV
- **So that** nhap vao phan mem ke toan (MISA, SAP) hoac gui co quan thue/kiem toan

**Acceptance Criteria**:
- [ ] Xuat danh sach phieu thu theo bo loc (ngay, trang thai, doi tuong, khoa)
- [ ] Xuat danh sach giao dich thanh toan
- [ ] Xuat bao cao doanh thu (ngay, thang, quy, nam)
- [ ] Xuat bao cao BHYT (claim, doi soat)
- [ ] Xuat bao cao thue (GTGT dau ra)
- [ ] Dinh dang: Excel (.xlsx), PDF, CSV
- [ ] Template export tuy chinh theo yeu cau ke toan
- [ ] Xuat du lieu lon (> 10,000 dong) xu ly bat dong bo, thong bao khi hoan tat
- [ ] Ghi log moi lan xuat du lieu (ai xuat, thoi gian, noi dung, dinh dang)

---

### F7.23 — Bao cao tai chinh

**Mo ta**: Bao cao tai chinh tong hop dinh ky phuc vu quan ly va bao cao co quan quan ly.

**User Stories**:

**US-7.23.1**: Tao bao cao tai chinh tong hop
- **As a** Truong phong Tai chinh
- **I want to** tao bao cao tai chinh tong hop theo thang/quy/nam
- **So that** bao cao ban lanh dao va co quan quan ly

**Acceptance Criteria**:
- [ ] Bao cao doanh thu tong hop: theo thoi gian, khoa, doi tuong, nhom dich vu
- [ ] Bao cao BHYT: tong hop claim gui, duyet, tu choi, gia tri chenh lech
- [ ] Bao cao cong no: benh nhan con no, bao hiem tu nhan con no, aging report (0-30, 31-60, 61-90, >90 ngay)
- [ ] Bao cao hoan tra: so luong, gia tri, ly do
- [ ] Bao cao giam gia: tong giam gia theo doi tuong, chinh sach
- [ ] Bao cao thue: GTGT dau ra, tong hop xuat hoa don
- [ ] Bao cao chia se doanh thu bac si
- [ ] Tu dong gui bao cao dinh ky qua email (cau hinh nguoi nhan, tan suat)
- [ ] Mau bao cao tuy chinh (report template builder)
- [ ] Luu lich su bao cao da tao

---

### F7.24 — Tich hop cong thanh toan (VNPay, Momo)

**Mo ta**: Ket noi voi cac cong thanh toan dien tu de benh nhan thanh toan qua QR code, vi dien tu, internet banking.

**User Stories**:

**US-7.24.1**: Tich hop VNPay
- **As a** Benh nhan
- **I want to** thanh toan vien phi qua QR code hoac internet banking
- **So that** khong can mang tien mat, thanh toan nhanh chong

**Acceptance Criteria**:
- [ ] Tich hop VNPay Payment Gateway: QR Pay (VietQR), Internet Banking, Vi VNPay, The quoc te
- [ ] Khi benh nhan chon thanh toan dien tu: tao don hang tren VNPay, hien thi QR code / redirect den trang thanh toan
- [ ] Nhan callback (IPN — Instant Payment Notification) tu VNPay khi thanh toan thanh cong/that bai
- [ ] Tu dong cap nhat trang thai phieu thu khi nhan IPN thanh cong
- [ ] Timeout don hang: cau hinh (mac dinh 15 phut), tu dong huy neu het gio
- [ ] Xu ly refund qua VNPay API (hoan tra voi cung phuong thuc)
- [ ] Luu gateway_transaction_id va response de doi soat
- [ ] Ho tro thanh toan tu Patient Portal (thanh toan online truoc khi den BV)

**US-7.24.2**: Tich hop Momo
- **As a** Benh nhan
- **I want to** thanh toan vien phi qua vi Momo
- **So that** su dung vi dien tu quen thuoc de thanh toan nhanh

**Acceptance Criteria**:
- [ ] Tich hop Momo Payment Gateway: QR code, Deep link (mo app Momo)
- [ ] Luong tuong tu VNPay: tao don -> hien thi QR/redirect -> nhan IPN -> cap nhat trang thai
- [ ] Xu ly refund qua Momo API
- [ ] Luu transaction ID de doi soat

**US-7.24.3**: Cau hinh cong thanh toan (Admin)
- **As a** IT Manager
- **I want to** cau hinh thong tin ket noi cong thanh toan cho tung tenant
- **So that** moi benh vien/phong kham dung tai khoan VNPay/Momo rieng

**Acceptance Criteria**:
- [ ] Cau hinh per-tenant: merchant_id, secret_key, callback_url, environment (sandbox/production)
- [ ] Ho tro nhieu cong thanh toan dong thoi (VNPay + Momo + ngan hang khac)
- [ ] Kiem tra ket noi (test connection) truoc khi active
- [ ] Secret key duoc ma hoa luu tru (AES-256), khong hien thi tren UI
- [ ] Bat/tat cong thanh toan ma khong can restart he thong

---

### F7.25 — Doi soat (Reconciliation)

**Mo ta**: Doi chieu so lieu giua he thong EMR, cong thanh toan, va ngan hang hang ngay de phat hien chenh lech.

**User Stories**:

**US-7.25.1**: Doi soat tu dong hang ngay
- **As a** Ke toan truong
- **I want to** doi soat tu dong giua so lieu EMR va cong thanh toan
- **So that** phat hien sai lech va xu ly kip thoi

**Acceptance Criteria**:
- [ ] Tu dong tai du lieu giao dich tu VNPay/Momo (settlement file) hang ngay
- [ ] So sanh tung giao dich: transaction_id, so tien, thoi gian, trang thai
- [ ] Phan loai ket qua: khop (matched), chenh lech (mismatched), thieu ben EMR, thieu ben gateway
- [ ] Dashboard doi soat: tong giao dich, tong khop, tong chenh lech, gia tri chenh lech
- [ ] Danh sach giao dich chenh lech de xu ly thu cong
- [ ] Doi soat tien mat: so sanh tong thu tien mat tren he thong vs tien thuc kiem (tu F7.17)
- [ ] Doi soat BHYT: so sanh claim gui vs claim duyet (tu F7.12)
- [ ] Bao cao doi soat xuat ra Excel cho ke toan doi chieu
- [ ] Tu dong chay doi soat luc 02:00 AM hang ngay (batch job)
- [ ] Thong bao qua email/Kafka event khi phat hien chenh lech > nguong (cau hinh)

---

## 4. API Endpoints

### 4.1. Service Catalog APIs

| Method | Endpoint | Mo ta | Roles |
|---|---|---|---|
| GET | `/api/v1/billing/services` | Lay danh sach dich vu (co phan trang, loc) | All authenticated |
| GET | `/api/v1/billing/services/:id` | Chi tiet dich vu | All authenticated |
| POST | `/api/v1/billing/services` | Tao dich vu moi | ADMIN, FINANCE_MANAGER |
| PUT | `/api/v1/billing/services/:id` | Cap nhat dich vu | ADMIN, FINANCE_MANAGER |
| PATCH | `/api/v1/billing/services/:id/status` | Doi trang thai (active/inactive) | ADMIN, FINANCE_MANAGER |
| POST | `/api/v1/billing/services/import` | Import danh muc tu Excel/CSV | ADMIN, FINANCE_MANAGER |

### 4.2. Price List APIs

| Method | Endpoint | Mo ta | Roles |
|---|---|---|---|
| GET | `/api/v1/billing/price-lists` | Lay danh sach bang gia | ADMIN, FINANCE_MANAGER, CASHIER |
| GET | `/api/v1/billing/price-lists/:id` | Chi tiet bang gia (gom items) | ADMIN, FINANCE_MANAGER, CASHIER |
| POST | `/api/v1/billing/price-lists` | Tao bang gia moi | ADMIN, FINANCE_MANAGER |
| PUT | `/api/v1/billing/price-lists/:id` | Cap nhat bang gia | ADMIN, FINANCE_MANAGER |
| POST | `/api/v1/billing/price-lists/:id/clone` | Sao chep bang gia | ADMIN, FINANCE_MANAGER |
| PATCH | `/api/v1/billing/price-lists/:id/activate` | Kich hoat bang gia | ADMIN, FINANCE_MANAGER |
| GET | `/api/v1/billing/price-lists/resolve?patient_id=&service_id=` | Tra gia dich vu cho benh nhan cu the | All authenticated |

### 4.3. Invoice APIs

| Method | Endpoint | Mo ta | Roles |
|---|---|---|---|
| GET | `/api/v1/billing/invoices` | Danh sach phieu thu (phan trang, loc) | CASHIER, FINANCE_MANAGER, ADMIN |
| GET | `/api/v1/billing/invoices/:id` | Chi tiet phieu thu (gom line items) | CASHIER, FINANCE_MANAGER, ADMIN |
| POST | `/api/v1/billing/invoices` | Tao phieu thu moi | CASHIER |
| PUT | `/api/v1/billing/invoices/:id` | Cap nhat phieu thu (chi Draft) | CASHIER |
| POST | `/api/v1/billing/invoices/:id/confirm` | Xac nhan phieu thu (Draft -> Confirmed) | CASHIER |
| POST | `/api/v1/billing/invoices/:id/cancel` | Huy phieu thu | CASHIER, FINANCE_MANAGER |
| POST | `/api/v1/billing/invoices/:id/adjust` | Dieu chinh vien phi | CASHIER, FINANCE_MANAGER |
| GET | `/api/v1/billing/invoices/:id/print` | In/xuat PDF phieu thu | CASHIER |
| POST | `/api/v1/billing/invoices/generate` | Tu dong tao phieu thu tu encounter | SYSTEM, CASHIER |
| GET | `/api/v1/billing/encounters/:encounterId/charges` | Lay charge items cua encounter | CASHIER, DOCTOR |

### 4.4. Payment APIs

| Method | Endpoint | Mo ta | Roles |
|---|---|---|---|
| POST | `/api/v1/billing/payments` | Ghi nhan thanh toan | CASHIER |
| GET | `/api/v1/billing/payments/:id` | Chi tiet giao dich | CASHIER, FINANCE_MANAGER |
| GET | `/api/v1/billing/invoices/:id/payments` | Danh sach thanh toan cua phieu thu | CASHIER, FINANCE_MANAGER |
| POST | `/api/v1/billing/payments/gateway/create-order` | Tao don thanh toan tren gateway (VNPay/Momo) | CASHIER, PATIENT (portal) |
| POST | `/api/v1/billing/payments/gateway/ipn` | Nhan IPN callback tu gateway | PUBLIC (verified by signature) |
| GET | `/api/v1/billing/payments/gateway/status/:orderId` | Kiem tra trang thai don thanh toan | CASHIER, PATIENT |

### 4.5. Insurance Claim APIs

| Method | Endpoint | Mo ta | Roles |
|---|---|---|---|
| GET | `/api/v1/billing/claims` | Danh sach claim | INSURANCE_STAFF, FINANCE_MANAGER |
| GET | `/api/v1/billing/claims/:id` | Chi tiet claim (gom line items) | INSURANCE_STAFF, FINANCE_MANAGER |
| POST | `/api/v1/billing/claims` | Tao claim moi | INSURANCE_STAFF |
| POST | `/api/v1/billing/claims/:id/submit` | Gui claim len BHXH | INSURANCE_STAFF |
| POST | `/api/v1/billing/claims/:id/appeal` | Tao claim khieu nai | INSURANCE_STAFF |
| GET | `/api/v1/billing/claims/:id/status` | Kiem tra trang thai claim tu BHXH | INSURANCE_STAFF |
| GET | `/api/v1/billing/claims/dashboard` | Dashboard claim tong quan | INSURANCE_STAFF, FINANCE_MANAGER |

### 4.6. Refund APIs

| Method | Endpoint | Mo ta | Roles |
|---|---|---|---|
| POST | `/api/v1/billing/refunds` | Tao phieu hoan tra | CASHIER |
| GET | `/api/v1/billing/refunds/:id` | Chi tiet hoan tra | CASHIER, FINANCE_MANAGER |
| POST | `/api/v1/billing/refunds/:id/approve` | Phe duyet hoan tra | FINANCE_MANAGER |
| POST | `/api/v1/billing/refunds/:id/reject` | Tu choi hoan tra | FINANCE_MANAGER |
| POST | `/api/v1/billing/refunds/:id/complete` | Hoan tat hoan tra | CASHIER |

### 4.7. Discount APIs

| Method | Endpoint | Mo ta | Roles |
|---|---|---|---|
| POST | `/api/v1/billing/invoices/:id/discounts` | Ap dung giam gia | CASHIER |
| DELETE | `/api/v1/billing/invoices/:id/discounts/:discountId` | Xoa giam gia | CASHIER, FINANCE_MANAGER |
| GET | `/api/v1/billing/discount-policies` | Danh sach chinh sach giam gia | FINANCE_MANAGER |
| POST | `/api/v1/billing/discount-policies` | Tao chinh sach giam gia | FINANCE_MANAGER |

### 4.8. E-Invoice APIs

| Method | Endpoint | Mo ta | Roles |
|---|---|---|---|
| POST | `/api/v1/billing/invoices/:id/e-invoice` | Xuat hoa don dien tu | CASHIER, ACCOUNTANT |
| GET | `/api/v1/billing/e-invoices` | Danh sach hoa don dien tu | ACCOUNTANT, FINANCE_MANAGER |
| POST | `/api/v1/billing/e-invoices/:id/replace` | Thay the hoa don | ACCOUNTANT |
| POST | `/api/v1/billing/e-invoices/:id/adjust` | Dieu chinh hoa don | ACCOUNTANT |
| POST | `/api/v1/billing/e-invoices/:id/cancel` | Huy hoa don dien tu | ACCOUNTANT, FINANCE_MANAGER |

### 4.9. Reporting APIs

| Method | Endpoint | Mo ta | Roles |
|---|---|---|---|
| GET | `/api/v1/billing/reports/revenue/dashboard` | Dashboard doanh thu | FINANCE_MANAGER, ADMIN |
| GET | `/api/v1/billing/reports/revenue/daily` | Bao cao doanh thu ngay | CASHIER, FINANCE_MANAGER |
| GET | `/api/v1/billing/reports/revenue/by-department` | Doanh thu theo khoa | FINANCE_MANAGER |
| GET | `/api/v1/billing/reports/revenue/by-doctor` | Chia se doanh thu bac si | FINANCE_MANAGER, DOCTOR (chi cua minh) |
| GET | `/api/v1/billing/reports/financial` | Bao cao tai chinh tong hop | FINANCE_MANAGER |
| GET | `/api/v1/billing/reports/tax` | Bao cao thue | ACCOUNTANT, FINANCE_MANAGER |
| GET | `/api/v1/billing/reports/insurance` | Bao cao BHYT | INSURANCE_STAFF, FINANCE_MANAGER |
| POST | `/api/v1/billing/reports/export` | Xuat bao cao (async) | FINANCE_MANAGER, ACCOUNTANT |
| GET | `/api/v1/billing/reports/export/:jobId/status` | Kiem tra trang thai export | FINANCE_MANAGER, ACCOUNTANT |
| GET | `/api/v1/billing/reports/export/:jobId/download` | Tai file export | FINANCE_MANAGER, ACCOUNTANT |

### 4.10. Reconciliation APIs

| Method | Endpoint | Mo ta | Roles |
|---|---|---|---|
| POST | `/api/v1/billing/reconciliation/daily-close` | Ket ca thu ngan | CASHIER |
| GET | `/api/v1/billing/reconciliation/daily-close/:id` | Chi tiet ket ca | CASHIER, FINANCE_MANAGER |
| POST | `/api/v1/billing/reconciliation/daily-close/:id/verify` | Xac nhan ket ca | FINANCE_MANAGER |
| POST | `/api/v1/billing/reconciliation/gateway` | Doi soat cong thanh toan (trigger thu cong) | ACCOUNTANT |
| GET | `/api/v1/billing/reconciliation/gateway/results` | Ket qua doi soat gateway | ACCOUNTANT, FINANCE_MANAGER |
| GET | `/api/v1/billing/reconciliation/mismatches` | Danh sach giao dich chenh lech | ACCOUNTANT, FINANCE_MANAGER |

### 4.11. Doctor Revenue APIs

| Method | Endpoint | Mo ta | Roles |
|---|---|---|---|
| GET | `/api/v1/billing/doctor-revenue/config` | Lay cau hinh chia se doanh thu | FINANCE_MANAGER |
| POST | `/api/v1/billing/doctor-revenue/config` | Cau hinh ty le chia se | FINANCE_MANAGER |
| GET | `/api/v1/billing/doctor-revenue/summary` | Tong hop doanh thu bac si | FINANCE_MANAGER, DOCTOR (chi cua minh) |
| GET | `/api/v1/billing/doctor-revenue/:doctorId/detail` | Chi tiet doanh thu bac si | FINANCE_MANAGER, DOCTOR (chi cua minh) |
| POST | `/api/v1/billing/doctor-revenue/confirm` | Xac nhan bao cao doanh thu thang | FINANCE_MANAGER |

---

## 5. Business Rules

### 5.1. Quy tac phieu thu

| ID | Quy tac | Mo ta |
|---|---|---|
| BR-7.01 | Phieu thu khong xoa | Phieu thu da tao khong duoc xoa khoi he thong. Chi cho phep huy (Cancelled) hoac dieu chinh. |
| BR-7.02 | Sua phieu thu da thanh toan | Phieu thu o trang thai Paid khong duoc sua truc tiep. Phai tao phieu dieu chinh (adjustment) hoac hoan tra (refund). |
| BR-7.03 | So phieu thu lien tuc | So phieu thu tang lien tuc, khong bo so, ke ca khi phieu bi huy. Format: `INV-{YYYYMMDD}-{sequence}`. |
| BR-7.04 | Tam ung noi tru | Benh nhan noi tru phai tam ung toi thieu (cau hinh: mac dinh 2,000,000 VND) truoc khi nhap vien. |
| BR-7.05 | Phieu thu auto-generate | Khi encounter ket thuc (checkout), he thong tu dong tao phieu thu Draft tu cac charge items. |

### 5.2. Quy tac thanh toan

| ID | Quy tac | Mo ta |
|---|---|---|
| BR-7.06 | Split payment | Mot phieu thu co the thanh toan bang nhieu phuong thuc. Tong so tien cac phuong thuc = tong phieu thu. |
| BR-7.07 | Tien thua | Chi ap dung cho phuong thuc tien mat. Tien thua = Tien khach dua - Tong phieu thu. |
| BR-7.08 | Lam tron | So tien lam tron den 1,000 VND (lam tron xuong). VD: 1,523,500 -> 1,523,000. |
| BR-7.09 | Gateway timeout | Don thanh toan tren gateway het han sau 15 phut (cau hinh). Tu dong huy don het han. |
| BR-7.10 | Idempotency | Moi giao dich thanh toan co idempotency key de tranh tinh phi trung khi retry. |

### 5.3. Quy tac BHYT

| ID | Quy tac | Mo ta |
|---|---|---|
| BR-7.11 | Kiem tra the BHYT | Truoc khi tinh BHYT, phai kiem tra tinh hop le cua the BHYT (han the, trang thai). Tu dong goi API tra cuu BHXH. |
| BR-7.12 | Dong chi tra dung tuyen | BN kham dung tuyen: dong chi tra 20% (tuyen tinh), 0% (tu tuyen huyen tro xuong voi nguoi co cong, ho ngheo, tre < 6 tuoi). |
| BR-7.13 | Dong chi tra trai tuyen | BN kham trai tuyen: dong chi tra 40-100% tuy cap co so y te va noi dang ky KCB ban dau. |
| BR-7.14 | Tran gia BHYT | Ap dung gia tran BHYT do BYT ban hanh. Phan vuot tran benh nhan tu tra. |
| BR-7.15 | Danh muc BHXH | Chi gui claim cho dich vu/thuoc/vat tu thuoc danh muc dung chung BHXH. Dich vu ngoai danh muc BN tu tra 100%. |
| BR-7.16 | Claim deadline | Claim BHXH phai gui truoc ngay 10 cua thang tiep theo. He thong canh bao truoc 3 ngay. |

### 5.4. Quy tac hoan tra

| ID | Quy tac | Mo ta |
|---|---|---|
| BR-7.17 | Hoan tra phe duyet | Moi phieu hoan tra bat buoc phe duyet boi Truong phong Tai chinh. |
| BR-7.18 | Hoan tra khong vuot | So tien hoan tra <= so tien da thanh toan cho dich vu tuong ung. |
| BR-7.19 | Hoan tra gateway | Hoan tra qua cong thanh toan phai dung phuong thuc goc. VD: thanh toan bang Momo -> hoan qua Momo. |
| BR-7.20 | Hoan tra BHYT | Neu dich vu co BHYT chi tra, hoan tra chi ap dung phan benh nhan da dong. Phan BHYT xu ly qua claim dieu chinh. |

### 5.5. Quy tac hoa don dien tu

| ID | Quy tac | Mo ta |
|---|---|---|
| BR-7.21 | E-invoice bat buoc | Co so y te phai xuat hoa don dien tu theo Nghi dinh 123/2020/ND-CP. |
| BR-7.22 | Ky so hoa don | Hoa don dien tu phai duoc ky so truoc khi phat hanh. |
| BR-7.23 | Hoa don thay the | Khi phat hien sai sot, phai xuat hoa don thay the (khong sua truc tiep hoa don da phat hanh). |
| BR-7.24 | Luu tru 10 nam | Hoa don dien tu luu tru toi thieu 10 nam theo quy dinh thue. |

### 5.6. Quy tac giam gia

| ID | Quy tac | Mo ta |
|---|---|---|
| BR-7.25 | Giam gia bat buoc ly do | Moi lan ap dung giam gia phai co ly do va doi tuong. |
| BR-7.26 | Giam gia phe duyet | Giam gia vuot nguong (cau hinh: > 1,000,000 VND hoac > 30% tong phieu) phai duoc phe duyet. |
| BR-7.27 | Khong giam gia BHYT | Giam gia chi ap dung cho phan benh nhan tu tra, khong ap dung cho phan BHYT chi tra. |

### 5.7. Quy tac kiem toan

| ID | Quy tac | Mo ta |
|---|---|---|
| BR-7.28 | Audit trail bat bien | Moi thay doi du lieu tai chinh deu duoc ghi audit log. Audit log khong the sua, xoa. |
| BR-7.29 | Kiem toan dinh ky | He thong tu dong flag giao dich bat thuong: huy > 3 phieu/ngay/thu ngan, dieu chinh > 5 lan/phieu, giam gia > 50%. |
| BR-7.30 | Doi soat hang ngay | Ket ca va doi soat la bat buoc. Thu ngan khong duoc lam viec ngay moi neu chua ket ca ngay truoc. |

---

## 6. Wireframe Descriptions

### 6.1. Man hinh danh sach phieu thu (Invoice List)

**Layout**: Full-width table voi toolbar phia tren

**Toolbar**:
- Bo loc: Ngay (date range picker), Trang thai (dropdown multi-select), Doi tuong (BHYT/Dich vu/VIP), Khoa (dropdown), Thu ngan (dropdown)
- Tim kiem: Ma phieu thu, Ten benh nhan, Ma benh nhan
- Nut: [+ Tao phieu thu], [Xuat Excel], [Xuat PDF]

**Bang du lieu**:
| STT | Ma phieu | Ma BN | Ten benh nhan | Loai | Tong tien | BHYT tra | BN tra | Trang thai | Thu ngan | Ngay tao | Hanh dong |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | INV-20260317-001 | BN001 | Nguyen Van A | OPD | 2,500,000 | 1,800,000 | 700,000 | Paid | Thu ngan 1 | 17/03/2026 | [Xem] [In] |

**Phan trang**: 20 dong/trang, chuyen trang, hien thi tong so phieu

### 6.2. Man hinh chi tiet phieu thu (Invoice Detail)

**Layout**: 2-column layout

**Cot trai (70%)**:
- **Header**: Ma phieu thu, Trang thai (badge mau), Ngay tao
- **Thong tin benh nhan**: Ten, ma BN, ngay sinh, so the BHYT (neu co)
- **Bang chi tiet dich vu**: Ten DV, SL, Don gia, Thanh tien, BHYT tra, BN tra
- **Footer bang**: Tong cong, Giam gia, Thue, BHYT chi tra, BN phai tra, Tam ung, Thuc tra

**Cot phai (30%)**:
- **Thanh toan**: Phuong thuc da chon, so tien, trang thai tung giao dich
- **Giam gia**: Loai giam gia, gia tri, ly do
- **Lich su**: Timeline cac hanh dong (tao, sua, thanh toan, huy)
- **Hanh dong**: [Thanh toan], [Dieu chinh], [Giam gia], [Huy], [In], [Xuat HD]

### 6.3. Man hinh thanh toan (Payment)

**Layout**: Modal hoac full-page

**Thong tin**:
- Tong tien can thanh toan (so lon, noi bat)
- Chon phuong thuc thanh toan (icon buttons): Tien mat | The | QR Pay | Momo | Chuyen khoan
- Neu tien mat: Nhap so tien khach dua -> Tu dong tinh tien thua
- Neu QR/Vi dien tu: Hien thi QR code / Nut redirect
- Neu split payment: Them dong phuong thuc (nhu them line item)
- Nut: [Xac nhan thanh toan] (primary), [Huy] (secondary)

### 6.4. Dashboard doanh thu

**Layout**: Grid cards + charts

**Row 1 — KPI Cards (4 cards)**:
- Doanh thu hom nay: 125,000,000 VND (+12% vs hom qua)
- Doanh thu thang nay: 3,200,000,000 VND
- So phieu thu hom nay: 245
- Doanh thu TB/ngay: 106,000,000 VND

**Row 2 — Charts (2 charts)**:
- Trai: Line chart doanh thu 30 ngay gan nhat
- Phai: Pie chart phan bo doanh thu theo nhom dich vu

**Row 3 — Charts (2 charts)**:
- Trai: Bar chart doanh thu theo khoa (top 10)
- Phai: Bar chart so sanh BHYT vs Dich vu vs VIP

**Row 4 — Tables (2 tables)**:
- Trai: Top 10 dich vu doanh thu cao nhat
- Phai: Top 10 bac si doanh thu cao nhat

### 6.5. Man hinh doi soat ket ca (Daily Close)

**Layout**: Form + Summary

**Form**:
- Ca lam viec: [Sang] [Chieu] [Toi] [Ca ngay]
- He thong tu dong hien thi: So phieu thu, Tong tien mat, Tong the, Tong vi dien tu, Tong chuyen khoan
- Nhap: Tien mat thuc kiem (input so)
- He thong tinh: Chenh lech = Thuc kiem - He thong
- Neu chenh lech != 0: bat buoc nhap Ly do chenh lech (textarea)
- Nut: [Ket ca] (primary)

**Summary**: Bang tong hop ca da ket trong ngay (cac thu ngan khac)

### 6.6. Man hinh claim BHXH

**Layout**: Tab-based

**Tab 1 — Tao Claim**:
- Chon ky (thang/quy)
- He thong tu dong tong hop phieu thu BHYT trong ky
- Bang danh sach: Ma BN, Ten, So the, Chan doan, Dich vu, So tien de nghi
- Kiem tra du lieu (validation errors hien thi do)
- Nut: [Luu nhap], [Gui claim]

**Tab 2 — Theo doi Claim**:
- Bang danh sach claim da gui: Ma claim, Ky, Tong gia tri, Trang thai, Ngay gui, Ngay duyet
- Loc theo trang thai, ky
- Click vao claim -> xem chi tiet: tung dong duyet/tu choi, ly do

**Tab 3 — Dashboard**:
- KPI: Tong gui, tong duyet, tong tu choi, ty le duyet (%)
- Chart: Xu huong claim qua cac thang
- Aging: Claim cho xu ly theo so ngay

---

## 7. Integration Points

### 7.1. Tich hop noi bo (Inter-module)

| Module nguon | Huong | Mo ta | Su kien / Trigger |
|---|---|---|---|
| **Module 1 — Patient Administration** | <-- | Lay thong tin benh nhan, BHYT, doi tuong | Khi tao phieu thu: query patient + insurance info |
| **Module 2 — Appointment & Scheduling** | <-- | Lay thong tin luot kham (encounter) | Khi checkout: event `encounter.completed` |
| **Module 3 — Clinical EMR** | <-- | Nhan charge items tu kham benh, thu thuat | Kafka event: `charge_item.created` |
| **Module 4 — Prescription & Pharmacy** | <-- | Nhan charge items tu don thuoc da cap phat | Kafka event: `prescription.dispensed` |
| **Module 5 — Laboratory** | <-- | Nhan charge items tu xet nghiem da thuc hien | Kafka event: `lab_order.completed` |
| **Module 6 — Imaging** | <-- | Nhan charge items tu CDHA da thuc hien | Kafka event: `imaging_order.completed` |
| **Module 8 — Inventory** | <-- | Lay gia vat tu tieu hao da su dung | Kafka event: `supply.consumed` |
| **Module 9 — Reporting** | --> | Gui du lieu doanh thu de tong hop bao cao | Kafka event: `payment.completed`, `invoice.created` |
| **Module 10 — Administration** | <-- | Lay cau hinh he thong, phan quyen | REST API: Keycloak roles + system config |
| **Module 12 — Patient Portal** | --> | Hien thi hoa don, ho tro thanh toan online | FHIR API: Invoice, Payment |
| **Module 14 — Nursing & Ward** | <-- | Nhan charge items tu giuong benh, dieu duong | Kafka event: `bed_charge.daily`, `nursing_service.recorded` |
| **Module 15 — Operating Room** | <-- | Nhan charge items tu phau thuat, gay me, vat tu mo | Kafka event: `surgery.completed` |

### 7.2. Tich hop ben ngoai (External)

| He thong ngoai | Giao thuc | Mo ta | Tan suat |
|---|---|---|---|
| **Cong BHXH** | XML 4210 / REST API | Tra cuu the BHYT, gui claim, nhan ket qua giam dinh | Realtime (tra cuu), batch (claim thang) |
| **VNPay Gateway** | REST API (HMAC-SHA512) | Tao don thanh toan, nhan IPN, hoan tra, doi soat | Realtime (thanh toan), daily (doi soat) |
| **Momo Gateway** | REST API (RSA signature) | Tao don thanh toan, nhan IPN, hoan tra, doi soat | Realtime (thanh toan), daily (doi soat) |
| **Nha cung cap hoa don dien tu** | REST API / SOAP | Xuat hoa don, ky so, tra cuu, huy/thay the | Realtime (xuat HD sau thanh toan) |
| **Phan mem ke toan (MISA, SAP)** | REST API / File export | Export du lieu doanh thu, thue, cong no | Daily/Monthly (batch export) |
| **Ngan hang doi tac** | API / File SFTP | Doi soat giao dich, chuyen tien hoan tra | Daily (settlement file) |
| **Co quan thue** | XML / API | Bao cao tinh hinh su dung hoa don, ke khai thue GTGT | Monthly/Quarterly |

### 7.3. Kafka Events (Billing Module)

**Events ma Billing lang nghe (consume)**:

```
encounter.completed          -> Tu dong tao charge item cho phi kham
lab_order.completed          -> Tu dong tao charge item cho xet nghiem
imaging_order.completed      -> Tu dong tao charge item cho CDHA
prescription.dispensed       -> Tu dong tao charge item cho thuoc da cap
procedure.completed          -> Tu dong tao charge item cho thu thuat
surgery.completed            -> Tu dong tao charge item cho phau thuat
bed_charge.daily             -> Tu dong tao charge item giuong/ngay
nursing_service.recorded     -> Tu dong tao charge item dich vu dieu duong
supply.consumed              -> Tu dong tao charge item vat tu tieu hao
patient.insurance_updated    -> Cap nhat thong tin BHYT benh nhan
```

**Events ma Billing phat ra (produce)**:

```
invoice.created              -> Phieu thu moi duoc tao
invoice.confirmed            -> Phieu thu da xac nhan
invoice.paid                 -> Phieu thu da thanh toan
invoice.cancelled            -> Phieu thu da huy
payment.completed            -> Giao dich thanh toan thanh cong
payment.failed               -> Giao dich thanh toan that bai
refund.completed             -> Hoan tra hoan tat
claim.submitted              -> Claim BHXH da gui
claim.approved               -> Claim BHXH da duyet
claim.rejected               -> Claim BHXH bi tu choi
reconciliation.mismatch      -> Phat hien chenh lech doi soat
daily_close.completed        -> Ket ca hoan tat
```

---

## 8. Non-functional Requirements

### 8.1. Hieu nang (Performance)

| Metric | Yeu cau | Ghi chu |
|---|---|---|
| Thoi gian tao phieu thu | < 2 giay | Bao gom tong hop charge items tu cac module |
| Thoi gian xu ly thanh toan (tien mat) | < 1 giay | Tu luc click "Xac nhan" den cap nhat trang thai |
| Thoi gian xu ly thanh toan (gateway) | < 3 giay | Tu luc tao don den hien QR code / redirect |
| Thoi gian load dashboard | < 3 giay | Voi du lieu 1 nam, su dung materialized view hoac cache |
| Thoi gian xuat bao cao | < 10 giay (< 10k dong), async (> 10k dong) | Bao cao lon xu ly bat dong bo, thong bao khi xong |
| Thoi gian xuat hoa don dien tu | < 5 giay | Bao gom goi API nha cung cap HD va ky so |
| Concurrent users | 50+ thu ngan dong thoi / tenant | Khong bi conflict khi nhieu thu ngan tao phieu thu cung luc |
| Throughput | 100 giao dich/phut / tenant | Gio cao diem (sang 8-10h) |

### 8.2. Kha dung (Availability)

| Metric | Yeu cau |
|---|---|
| Uptime | 99.9% (downtime < 8.76h/nam) |
| RTO (Recovery Time Objective) | < 1 gio |
| RPO (Recovery Point Objective) | < 5 phut (point-in-time recovery) |
| Backup | Daily full backup + continuous WAL archiving (PostgreSQL) |
| Failover | Automatic failover cho database (primary-replica) |

### 8.3. Bao mat (Security)

| Yeu cau | Chi tiet |
|---|---|
| Authentication | Keycloak SSO, MFA bat buoc cho role FINANCE_MANAGER va ACCOUNTANT |
| Authorization | RBAC 8 roles, phan quyen chi tiet theo API endpoint va action |
| Data encryption at rest | AES-256 cho du lieu tai chinh (so tien, thong tin the, secret key gateway) |
| Data encryption in transit | TLS 1.3 cho tat ca API calls |
| PCI DSS | Khong luu thong tin the ngan hang (delegate cho payment gateway). Tuan thu PCI DSS Level 4 (< 20k giao dich/nam) |
| Audit trail | Immutable audit log cho moi thay doi du lieu tai chinh. Luu tru toi thieu 10 nam |
| IP restriction | Whitelist IP cho API callback tu payment gateway |
| Rate limiting | 100 req/min/user cho API binh thuong, 10 req/min/user cho API tao thanh toan |
| Secret management | Gateway credentials luu trong Vault hoac encrypted config, khong hardcode |
| Session timeout | 15 phut khong hoat dong -> logout tu dong (cho man hinh tai chinh) |

### 8.4. Kha nang mo rong (Scalability)

| Yeu cau | Chi tiet |
|---|---|
| Multi-tenant isolation | DB-per-tenant: moi tenant co database PostgreSQL rieng, cach ly tuyet doi du lieu tai chinh |
| Horizontal scaling | Billing service co the scale horizontally (stateless NestJS + Redis cache) |
| Database partitioning | Partition bang Invoice, Payment theo thang (monthly partitioning) de toi uu query bao cao |
| Archival | Du lieu > 3 nam chuyen sang cold storage (archive partition), van query duoc khi can |
| Cache strategy | Redis cache cho: bang gia active, danh muc dich vu, dashboard KPI (TTL 5 phut) |

### 8.5. Kha nang bao tri (Maintainability)

| Yeu cau | Chi tiet |
|---|---|
| Code structure | NestJS module rieng cho billing, tach biet: service, controller, repository, dto, event handler |
| Database migration | Flyway/TypeORM migrations, version control cho schema changes |
| Configuration | Tat ca thong so nghiep vu (nguong giam gia, thoi gian timeout, ty le BHYT) cau hinh duoc qua admin UI, khong can deploy lai |
| Logging | Structured logging (JSON) voi correlation_id de trace request xuyen suot cac service |
| Monitoring | Prometheus metrics: so phieu thu/phut, thoi gian xu ly trung binh, ty le loi gateway, queue lag |
| Alert | Alert khi: gateway error rate > 5%, queue lag > 1000 messages, disk usage > 80% |

---

## 9. FHIR Resource Mapping

Module Billing map sang cac FHIR R4 resources sau de dam bao interoperability:

### 9.1. ChargeItem (Muc phi)

| Truong EMR | FHIR Path | Mo ta |
|---|---|---|
| charge_item.id | ChargeItem.id | Ma dinh danh |
| charge_item.service_id | ChargeItem.code | Ma dich vu (co the map sang CPT) |
| charge_item.patient_id | ChargeItem.subject (Reference/Patient) | Benh nhan |
| charge_item.encounter_id | ChargeItem.context (Reference/Encounter) | Luot kham |
| charge_item.quantity | ChargeItem.quantity | So luong |
| charge_item.unit_price | ChargeItem.priceOverride | Don gia |
| charge_item.source_module | ChargeItem.service (Reference/...) | Module goc |
| charge_item.status | ChargeItem.status | planned, billable, not-billable, aborted, billed |

### 9.2. Account (Tai khoan benh nhan)

| Truong EMR | FHIR Path | Mo ta |
|---|---|---|
| patient_account.id | Account.id | Ma tai khoan |
| patient_account.patient_id | Account.subject (Reference/Patient) | Benh nhan |
| patient_account.status | Account.status | active, inactive, entered-in-error |
| patient_account.balance | Account.balance | So du (tam ung - da su dung) |
| patient_account.coverage | Account.coverage (Reference/Coverage) | Thong tin BHYT |

### 9.3. Invoice (Hoa don)

| Truong EMR | FHIR Path | Mo ta |
|---|---|---|
| invoice.id | Invoice.id | Ma phieu thu |
| invoice.invoice_number | Invoice.identifier | So phieu thu |
| invoice.patient_id | Invoice.subject (Reference/Patient) | Benh nhan |
| invoice.encounter_id | Invoice.account (Reference/Account) | Tai khoan lien ket |
| invoice.status | Invoice.status | draft, issued, balanced, cancelled |
| invoice.total_amount | Invoice.totalGross | Tong tien truoc giam gia |
| invoice.net_payable | Invoice.totalNet | Tong tien sau giam gia |
| invoice_line_items[] | Invoice.lineItem[] | Chi tiet tung dong |
| invoice_line_item.service_id | Invoice.lineItem.chargeItemReference | Reference den ChargeItem |
| invoice_line_item.unit_price | Invoice.lineItem.priceComponent.amount | Don gia |
| invoice_line_item.discount | Invoice.lineItem.priceComponent (type=deduction) | Giam gia |
| invoice_line_item.tax | Invoice.lineItem.priceComponent (type=tax) | Thue |

### 9.4. Claim (Ho so bao hiem)

| Truong EMR | FHIR Path | Mo ta |
|---|---|---|
| insurance_claim.id | Claim.id | Ma claim |
| insurance_claim.claim_number | Claim.identifier | So ho so |
| insurance_claim.patient_id | Claim.patient (Reference/Patient) | Benh nhan |
| insurance_claim.status | Claim.status | active, cancelled, draft |
| insurance_claim.created_at | Claim.created | Ngay tao |
| insurance_claim.total_amount | Claim.total | Tong gia tri |
| claim_line_item.service_code | Claim.item.productOrService | Ma dich vu |
| claim_line_item.icd_code | Claim.diagnosis.diagnosisCodeableConcept | Ma ICD-10 |
| claim_line_item.amount_claimed | Claim.item.net | So tien de nghi |
| claim_response.status | ClaimResponse.outcome | queued, complete, error |
| claim_response.amount_approved | ClaimResponse.item.adjudication.amount | So tien duyet |

### 9.5. Coverage (Bao hiem)

| Truong EMR | FHIR Path | Mo ta |
|---|---|---|
| patient_insurance.id | Coverage.id | Ma bao hiem |
| patient_insurance.patient_id | Coverage.beneficiary (Reference/Patient) | Nguoi duoc bao hiem |
| patient_insurance.bhyt_number | Coverage.identifier | So the BHYT |
| patient_insurance.insurer | Coverage.payor (Reference/Organization) | Co quan BHXH |
| patient_insurance.type | Coverage.type | BHYT, bao hiem tu nhan |
| patient_insurance.start_date | Coverage.period.start | Ngay bat dau |
| patient_insurance.end_date | Coverage.period.end | Ngay het han |
| patient_insurance.copay_rate | Coverage.costToBeneficiary.value | Ty le dong chi tra |

### 9.6. FHIR API Endpoints (cho Patient Portal va Interoperability)

| FHIR Endpoint | Mo ta | Quyen truy cap |
|---|---|---|
| GET `/fhir/r4/Invoice?patient={id}` | Lay danh sach hoa don cua benh nhan | Patient (chi cua minh), Practitioner |
| GET `/fhir/r4/Invoice/{id}` | Chi tiet hoa don | Patient, Practitioner |
| GET `/fhir/r4/Claim?patient={id}` | Lay danh sach claim | Insurance Staff, Finance Manager |
| GET `/fhir/r4/ClaimResponse?request={claimId}` | Ket qua giam dinh claim | Insurance Staff, Finance Manager |
| GET `/fhir/r4/Coverage?beneficiary={patientId}` | Thong tin bao hiem benh nhan | Patient, Practitioner, Cashier |
| GET `/fhir/r4/ChargeItem?context={encounterId}` | Charge items cua encounter | Cashier, Practitioner |
| GET `/fhir/r4/Account?subject={patientId}` | Tai khoan tai chinh benh nhan | Cashier, Finance Manager |

---

## 10. MVP vs Post-MVP Classification

### 10.1. MVP — Phase 2 (Mar-Apr 2026)

Cac tinh nang thiet yeu de van hanh thanh toan co ban:

| # | Tinh nang | ID | Ly do MVP |
|---|---|---|---|
| 1 | Danh muc dich vu | F7.01 | Co so de tinh phi — bat buoc |
| 2 | Quan ly bang gia | F7.02 | Khong co gia -> khong tinh phi duoc |
| 3 | Tao phieu thu | F7.03 | Core function — tao phieu thu vien phi |
| 4 | Dieu chinh vien phi | F7.04 | Xu ly sai sot — thuong gap |
| 5 | Ghi nhan thanh toan | F7.07 | Core function — thu tien |
| 6 | Phuong thuc thanh toan (tien mat, the) | F7.08 | Phuong thuc co ban |
| 7 | Thanh toan bao hiem | F7.09 | > 80% benh nhan co BHYT |
| 8 | Tinh dong chi tra | F7.10 | Bat buoc de thu tien BN BHYT |
| 9 | Hoan tra | F7.13 | Xu ly huy dich vu — can thiet |
| 10 | Huy phieu thu | F7.14 | Xu ly sai sot — can thiet |
| 11 | Bao cao doanh thu ngay | F7.17 | Ket ca hang ngay — bat buoc |
| 12 | Doi soat (co ban) | F7.25 | Doi soat tien mat cuoi ngay — bat buoc |
| 13 | Xuat hoa don (co ban — in phieu thu) | F7.06 | In phieu thu cho benh nhan |
| 14 | Tinh thue (co ban) | F7.21 | Tuan thu thue — bat buoc |

**Tong MVP**: 14/25 tinh nang

### 10.2. Post-MVP Phase 3 (May-Jun 2026)

Tinh nang nang cao, tich hop gateway, BHXH:

| # | Tinh nang | ID | Ly do Post-MVP |
|---|---|---|---|
| 1 | Giam gia / Mien giam | F7.05 | Chinh sach rieng — co the xu ly thu cong giai doan dau |
| 2 | Xuat hoa don dien tu (tich hop NCC) | F7.06 | Can thoi gian tich hop nha cung cap HD dien tu |
| 3 | Tao ho so bao hiem (Claim BHXH) | F7.11 | Can tich hop cong BHXH — phuc tap |
| 4 | Theo doi claim | F7.12 | Phu thuoc F7.11 |
| 5 | Dashboard doanh thu | F7.15 | Quan trong nhung khong chặn van hanh co ban |
| 6 | Kiem toan vien phi | F7.16 | Co audit trail co ban tu MVP, module nang cao them sau |
| 7 | Tich hop VNPay | F7.24 | Can thoi gian dang ky merchant, test sandbox |
| 8 | Tich hop Momo | F7.24 | Tuong tu VNPay |

### 10.3. Post-MVP Phase 4 (Jul-Aug 2026)

Tinh nang phan tich va toi uu:

| # | Tinh nang | ID | Ly do Post-MVP |
|---|---|---|---|
| 1 | Doanh thu theo khoa | F7.18 | Bao cao nang cao |
| 2 | Chia se doanh thu bac si | F7.19 | Cong thuc phuc tap, can thoa thuan voi BV |
| 3 | Phan tich tai chinh | F7.20 | BI/analytics — khong khan cap |
| 4 | Xuat du lieu (nang cao) | F7.22 | Template tuy chinh, async export |
| 5 | Bao cao tai chinh (tong hop) | F7.23 | Bao cao dinh ky nang cao |
| 6 | Doi soat gateway (tu dong) | F7.25 | Doi soat tu dong voi settlement file |

### 10.4. Dependency Map

```
F7.01 (Danh muc DV) ──> F7.02 (Bang gia) ──> F7.03 (Phieu thu) ──> F7.07 (Thanh toan)
                                                     │                      │
                                                     v                      v
                                               F7.04 (Dieu chinh)    F7.06 (Hoa don)
                                               F7.05 (Giam gia)      F7.08 (PT thanh toan)
                                               F7.14 (Huy)           F7.13 (Hoan tra)
                                                     │
                                                     v
                                    ┌──────────────────────────────┐
                                    │                              │
                              F7.09 (BHYT) ──> F7.10 (Dong chi tra) ──> F7.11 (Claim) ──> F7.12 (Theo doi)
                                    │
                              F7.17 (BC ngay) ──> F7.25 (Doi soat)
                                    │
                              F7.15 (Dashboard)
                              F7.18 (DT theo khoa)
                              F7.19 (DT bac si)
                              F7.20 (Phan tich)
                              F7.23 (BC tai chinh)
                                    │
                              F7.21 (Thue) ──> F7.22 (Xuat DL)
                                    │
                              F7.24 (Gateway VNPay/Momo)
```

---

## 11. Glossary

| Thuat ngu | Dinh nghia |
|---|---|
| Phieu thu (Invoice) | Chung tu ghi nhan toan bo chi phi dich vu y te cua benh nhan trong 1 luot kham/dot dieu tri |
| Charge Item | Muc phi don le tu 1 dich vu cu the (1 xet nghiem, 1 ngay giuong, 1 don thuoc...) |
| Dong chi tra (Copayment) | Phan chi phi benh nhan phai tra them ngoai phan BHYT chi tra |
| Claim | Ho so de nghi thanh toan gui co quan BHXH de doi phan BHYT da ung truoc |
| Giam dinh (Adjudication) | Quy trinh co quan BHXH kiem tra va phe duyet/tu choi claim |
| Doi soat (Reconciliation) | Quy trinh doi chieu so lieu giua 2 nguon (EMR vs gateway, EMR vs ngan hang) de phat hien chenh lech |
| Ket ca (Daily Close) | Thu tuc cuoi ca lam viec cua thu ngan: tong hop doanh thu, kiem tien thuc kiem, bao cao |
| IPN (Instant Payment Notification) | Callback tu cong thanh toan thong bao ket qua giao dich |
| Settlement file | File doi soat hang ngay tu cong thanh toan/ngan hang chua danh sach giao dich |
| Idempotency key | Khoa duy nhat de dam bao 1 giao dich chi duoc xu ly 1 lan, ke ca khi retry |
| Tran gia BHYT | Muc gia toi da ma BHYT chi tra cho 1 dich vu, do BYT quy dinh |
| VietQR | Chuan QR code thanh toan lien ngan hang tai Viet Nam (NAPAS) |

---

## 12. Tuan thu & Quy dinh phap luat

### 12.1. Quy dinh tai chinh — thue

| Quy dinh | Ap dung | Mo ta |
|---|---|---|
| Nghi dinh 123/2020/ND-CP | Hoa don dien tu | Quy dinh ve hoa don, chung tu dien tu |
| Thong tu 78/2021/TT-BTC | Hoa don dien tu | Huong dan thuc hien Nghi dinh 123 |
| Luat Thue GTGT | Thue | Quy dinh thue suat GTGT cho dich vu y te |

### 12.2. Quy dinh BHYT

| Quy dinh | Ap dung | Mo ta |
|---|---|---|
| Luat BHYT 2008 (sua doi 2014) | BHYT | Quyen loi, muc dong, pham vi chi tra |
| Thong tu 56/2017/TT-BYT | BHYT | Quy dinh chi tiet thi hanh ve BHYT KCB |
| Thong tu 39/2018/TT-BYT | BHYT | Muc gia dich vu y te co BHYT chi tra |
| Chuan XML 4210 | Lien thong BHXH | Dinh dang du lieu gui claim BHXH |

### 12.3. Quy dinh bao mat

| Quy dinh | Ap dung | Mo ta |
|---|---|---|
| Nghi dinh 13/2023/ND-CP (PDPD) | Du lieu ca nhan | DPIA bat buoc, thong bao vi pham 72h |
| Luat An ninh mang 2018 | Luu tru | Du lieu phai co ban sao tai Viet Nam |
| PCI DSS | Thanh toan | Khong luu du lieu the — delegate cho gateway |
| Thong tu 46/2018/TT-BYT | Ho so benh an | Hoa don la mot phan ho so benh an dien tu |

---

> **Ghi chu cuoi cung**: Tai lieu nay duoc viet boi BA-EMR Agent ngay 2026-03-17. Moi thay doi requirements can duoc ghi nhan va thong bao cho cac teams lien quan (UX, Backend, Frontend, QA) qua tagged memories.
