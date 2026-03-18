# Module 10: Quan tri he thong (Administration)

## 1. Overview

### Mo ta tong quan
Module Quan tri he thong la nen tang van hanh cua toan bo EMR SaaS multi-tenant. Day la module cung cap cac cong cu de quan ly nguoi dung, phan quyen, cau hinh to chuc, giam sat he thong, va dam bao tinh nhat quan cua du lieu goc (master data) tren toan he thong. Trong kien truc multi-tenant, module nay dac biet quan trong vi moi tenant (benh vien/phong kham) can duoc cach ly hoan toan ve du lieu va cau hinh, dong thoi platform operator can kha nang quan ly tap trung.

### So luong tinh nang: 15

### Stakeholders chinh

| Stakeholder | Vai tro | Muc do quan tam | Anh huong | Moi quan tam chinh |
|-------------|---------|-----------------|-----------|---------------------|
| Platform Operator (SaaS Admin) | Super Admin | Cao | Cao | Quan ly tenant, license, giam sat toan he thong |
| Admin benh vien | Tenant Admin | Cao | Cao | Quan ly user, role, cau hinh to chuc |
| Giam doc benh vien | Director | Trung binh | Cao | Bao mat, phan quyen, bao cao audit |
| Truong khoa | Manager | Trung binh | Trung binh | Phan quyen nhan vien trong khoa |
| IT Manager | Technical Lead | Cao | Trung binh | Tich hop, sao luu, giam sat, bao mat |
| Bac si / Dieu duong / Duoc si | End User | Thap | Thap | Tai khoan hoat dong, quyen truy cap dung |

### Phan biet vai tro quan tri trong multi-tenant

```
Platform Level (Super Admin - SaaS Operator)
  |
  +-- Tenant 1: Benh vien A
  |     +-- Tenant Admin (Admin benh vien A)
  |     +-- Manager (Truong khoa)
  |     +-- Doctor, Nurse, Pharmacist, Lab Tech, Radiologist
  |
  +-- Tenant 2: Phong kham B
  |     +-- Tenant Admin (Admin phong kham B)
  |     +-- Doctor, Nurse, Pharmacist
  |
  +-- Tenant N: ...
```

### Nguyen tac thiet ke cot loi
1. **Tenant isolation tuyet doi**: Moi tenant co database rieng (database-per-tenant), khong bao gio truy cap cheo du lieu
2. **Keycloak la nguon chan ly (source of truth)** cho authentication va authorization
3. **Audit moi thao tac**: Moi hanh dong quan tri deu duoc ghi log bat bien
4. **Cau hinh linh hoat**: Moi tenant co the tuy chinh cau hinh ma khong anh huong tenant khac
5. **Separation of concerns**: Platform admin va Tenant admin co giao dien va quyen rieng biet

---

## 2. Business Requirements

### BR-10.01: Quan ly nguoi dung (User Management)

| ID | Yeu cau | Do uu tien | MVP |
|----|---------|------------|-----|
| BR-10.01.01 | He thong phai cho phep Tenant Admin tao tai khoan nhan vien moi voi thong tin: ho ten, email, so dien thoai, chuc danh, khoa/phong, vai tro | Must Have | Co |
| BR-10.01.02 | Tai khoan moi duoc tao dong thoi tren Keycloak (authentication) va database tenant (profile) trong mot transaction | Must Have | Co |
| BR-10.01.03 | He thong phai cho phep cap nhat thong tin nguoi dung: doi mat khau, cap nhat profile, thay doi vai tro | Must Have | Co |
| BR-10.01.04 | He thong phai cho phep khoa/mo khoa tai khoan ma khong xoa du lieu (soft disable trong Keycloak) | Must Have | Co |
| BR-10.01.05 | He thong phai tu dong khoa tai khoan sau N lan dang nhap that bai lien tiep (cau hinh duoc, mac dinh 5 lan) | Must Have | Co |
| BR-10.01.06 | He thong phai cho phep tim kiem nguoi dung theo ten, email, vai tro, khoa phong, trang thai | Must Have | Co |
| BR-10.01.07 | He thong phai cho phep dat lai mat khau va gui link reset qua email | Must Have | Co |
| BR-10.01.08 | He thong phai cho phep import danh sach nguoi dung tu file Excel/CSV khi trien khai ban dau | Should Have | Co |
| BR-10.01.09 | Moi nguoi dung phai thuoc duy nhat mot tenant; khong duoc chia se tai khoan giua cac tenant | Must Have | Co |
| BR-10.01.10 | He thong phai hien thi lich su dang nhap cua nguoi dung (thoi gian, IP, device, ket qua) | Should Have | Khong |

### BR-10.02: Quan ly vai tro (Role Management)

| ID | Yeu cau | Do uu tien | MVP |
|----|---------|------------|-----|
| BR-10.02.01 | He thong phai cung cap 8 vai tro mac dinh (built-in roles): Doctor, Nurse, Pharmacist, Lab Tech, Radiologist, Admin, Manager, Director | Must Have | Co |
| BR-10.02.02 | Cac vai tro mac dinh khong duoc xoa hoac sua doi ten, chi duoc tuy chinh quyen | Must Have | Co |
| BR-10.02.03 | He thong phai cho phep Tenant Admin tao vai tro tuy chinh (custom roles) ngoai 8 vai tro mac dinh | Should Have | Khong |
| BR-10.02.04 | Moi vai tro duoc dinh nghia dong thoi tren Keycloak (realm role) va mapping voi permission set trong ung dung | Must Have | Co |
| BR-10.02.05 | He thong phai ho tro gan nhieu vai tro cho mot nguoi dung (vi du: Doctor + Manager) | Must Have | Co |
| BR-10.02.06 | Thay doi vai tro phai co hieu luc ngay lap tuc ma khong can dang nhap lai (thong qua Keycloak token refresh) | Must Have | Co |
| BR-10.02.07 | He thong phai ghi audit log khi vai tro cua nguoi dung bi thay doi | Must Have | Co |

### BR-10.03: Quan ly quyen (Permission Management)

| ID | Yeu cau | Do uu tien | MVP |
|----|---------|------------|-----|
| BR-10.03.01 | He thong phai su dung mo hinh RBAC (Role-Based Access Control) voi 3 cap: Role > Permission Group > Permission | Must Have | Co |
| BR-10.03.02 | Permission duoc dinh nghia theo format: `module:resource:action` (vi du: `patient:record:read`, `prescription:order:create`) | Must Have | Co |
| BR-10.03.03 | He thong phai cung cap permission set mac dinh cho moi built-in role tuong ung voi workflow lam sang | Must Have | Co |
| BR-10.03.04 | Tenant Admin co the tuy chinh permission cua tung role trong pham vi tenant cua minh | Must Have | Co |
| BR-10.03.05 | He thong phai enforce permission o ca 2 tang: Frontend (an/hien UI element) va Backend (API middleware) | Must Have | Co |
| BR-10.03.06 | He thong phai ho tro row-level security: bac si chi xem duoc benh nhan cua minh (cau hinh duoc) | Should Have | Khong |
| BR-10.03.07 | He thong phai ho tro department-level access: nhan vien chi truy cap du lieu trong khoa cua minh (cau hinh duoc) | Should Have | Khong |
| BR-10.03.08 | Permission cache phai duoc luu trong Redis voi TTL cau hinh duoc, invalidate khi co thay doi | Must Have | Co |

### BR-10.04: Nhat ky he thong (Audit Log)

| ID | Yeu cau | Do uu tien | MVP |
|----|---------|------------|-----|
| BR-10.04.01 | Moi thao tac trong he thong phai duoc ghi nhat ky voi thong tin: who, what, when, where (IP), result | Must Have | Co |
| BR-10.04.02 | Audit log phai bat bien (immutable) - khong the sua doi hoac xoa sau khi ghi | Must Have | Co |
| BR-10.04.03 | He thong phai cho phep tim kiem va loc audit log theo: nguoi dung, hanh dong, module, thoi gian, doi tuong | Must Have | Co |
| BR-10.04.04 | Audit log cua du lieu lam sang (benh an, don thuoc) phai ghi chi tiet gia tri cu va gia tri moi (before/after) | Must Have | Co |
| BR-10.04.05 | Audit log phai duoc luu tru toi thieu 5 nam theo quy dinh cua Thong tu 46/2018/TT-BYT | Must Have | Co |
| BR-10.04.06 | He thong phai ho tro xuat bao cao audit log theo dinh dang PDF, Excel de phuc vu kiem tra | Should Have | Khong |
| BR-10.04.07 | Audit log phai duoc index trong Elasticsearch de ho tro truy van nhanh voi volume lon | Must Have | Co |
| BR-10.04.08 | He thong phai phat hien va canh bao cac hanh vi bat thuong (vi du: truy cap ngoai gio lam viec, truy cap hang loat ho so benh nhan) | Could Have | Khong |

### BR-10.05: Quan ly to chuc (Organization Management)

| ID | Yeu cau | Do uu tien | MVP |
|----|---------|------------|-----|
| BR-10.05.01 | Moi tenant phai co thong tin to chuc: ten benh vien/phong kham, ma co so KCB, giay phep hoat dong, logo | Must Have | Co |
| BR-10.05.02 | He thong phai luu tru thong tin phap ly: ma so thue, nguoi dai dien phap luat, giay phep hanh nghe | Must Have | Co |
| BR-10.05.03 | Thong tin to chuc duoc su dung tren toan he thong: header don thuoc, phieu ket qua, hoa don | Must Have | Co |
| BR-10.05.04 | Platform Operator co the tao tenant moi (provision) voi database rieng va Keycloak realm rieng | Must Have | Co |
| BR-10.05.05 | He thong phai ho tro cau hinh da co so (multi-facility) trong cung mot tenant | Should Have | Khong |

### BR-10.06: Quan ly phong kham (Clinic/Facility Management)

| ID | Yeu cau | Do uu tien | MVP |
|----|---------|------------|-----|
| BR-10.06.01 | He thong phai cho phep cau hinh thong tin co so: ten, dia chi, so dien thoai, email, gio lam viec | Must Have | Co |
| BR-10.06.02 | He thong phai ho tro cau hinh nhieu co so trong cung mot to chuc (vi du: co so 1, co so 2) | Should Have | Khong |
| BR-10.06.03 | Moi co so co the co lich lam viec, gia dich vu, va cau hinh rieng | Should Have | Khong |
| BR-10.06.04 | He thong phai luu tru toa do GPS de ho tro hien thi tren ban do (cho patient portal) | Could Have | Khong |

### BR-10.07: Quan ly khoa phong (Department Management)

| ID | Yeu cau | Do uu tien | MVP |
|----|---------|------------|-----|
| BR-10.07.01 | He thong phai cho phep tao cau truc to chuc theo phan cap: Co so > Khoa > Phong > Don vi | Must Have | Co |
| BR-10.07.02 | Moi khoa phong co thong tin: ten, ma, truong khoa, so dien thoai, vi tri | Must Have | Co |
| BR-10.07.03 | He thong phai cho phep gan nhan vien vao khoa phong va ho tro nhan vien lam viec tai nhieu khoa | Must Have | Co |
| BR-10.07.04 | Cau truc khoa phong duoc su dung lam co so cho phan quyen (department-level access) va bao cao | Must Have | Co |
| BR-10.07.05 | He thong phai cho phep vo hieu hoa khoa phong ma khong xoa du lieu lich su | Must Have | Co |

### BR-10.08: Quan ly cau hinh (System Configuration)

| ID | Yeu cau | Do uu tien | MVP |
|----|---------|------------|-----|
| BR-10.08.01 | He thong phai cung cap giao dien cau hinh cho cac tham so: gio lam viec, thoi luong kham mac dinh, so slot toi da/ngay | Must Have | Co |
| BR-10.08.02 | He thong phai cho phep cau hinh thong bao: email SMTP, SMS gateway, push notification | Should Have | Co |
| BR-10.08.03 | He thong phai cho phep cau hinh format: dinh dang ngay/gio, don vi do luong, ngon ngu (vi/en) | Should Have | Co |
| BR-10.08.04 | Moi cau hinh co gia tri mac dinh (platform default) va gia tri tuy chinh cua tenant (tenant override) | Must Have | Co |
| BR-10.08.05 | Thay doi cau hinh phai co hieu luc ngay (hoac sau khi clear cache) ma khong can restart he thong | Must Have | Co |
| BR-10.08.06 | Moi thay doi cau hinh phai duoc ghi audit log voi gia tri cu va gia tri moi | Must Have | Co |

### BR-10.09: Quan ly mau bieu (Template Management)

| ID | Yeu cau | Do uu tien | MVP |
|----|---------|------------|-----|
| BR-10.09.01 | He thong phai cung cap bo mau bieu mac dinh theo quy dinh Bo Y te: don thuoc, giay ra vien, giay chuyen tuyen, phieu ket qua xet nghiem | Must Have | Co |
| BR-10.09.02 | Tenant Admin co the tuy chinh mau bieu: them logo, thay doi bo cuc, them truong thong tin | Should Have | Khong |
| BR-10.09.03 | Mau bieu phai ho tro placeholder dong: {patient_name}, {doctor_name}, {diagnosis}, {date} | Must Have | Co |
| BR-10.09.04 | He thong phai ho tro xuat mau bieu ra PDF va in truc tiep | Must Have | Co |
| BR-10.09.05 | He thong phai ho tro version control cho mau bieu: luu tru lich su phien ban | Should Have | Khong |

### BR-10.10: Quan ly danh muc goc (Master Data Management)

| ID | Yeu cau | Do uu tien | MVP |
|----|---------|------------|-----|
| BR-10.10.01 | He thong phai cung cap danh muc ICD-10 (benh) duoc import san voi tim kiem nhanh theo ma va ten | Must Have | Co |
| BR-10.10.02 | He thong phai cung cap danh muc thuoc theo danh muc BHXH voi thong tin: ten goc, ten thuong mai, hoat chat, ATC code, dang bao che, don vi tinh | Must Have | Co |
| BR-10.10.03 | He thong phai cung cap danh muc dich vu ky thuat theo BHXH | Must Have | Co |
| BR-10.10.04 | He thong phai cung cap danh muc vat tu y te theo BHXH | Should Have | Khong |
| BR-10.10.05 | Platform Operator co the cap nhat danh muc goc toan platform; Tenant Admin co the bo sung danh muc rieng cua tenant | Must Have | Co |
| BR-10.10.06 | Khi danh muc goc duoc cap nhat o platform level, tenant phai duoc thong bao va co the chon ap dung | Should Have | Khong |
| BR-10.10.07 | Moi item trong danh muc phai co trang thai Active/Inactive va khong duoc xoa cung (soft delete) | Must Have | Co |
| BR-10.10.08 | He thong phai ho tro import/export danh muc qua file Excel/CSV | Should Have | Co |

### BR-10.11: Cau hinh thong bao (Notification Configuration)

| ID | Yeu cau | Do uu tien | MVP |
|----|---------|------------|-----|
| BR-10.11.01 | He thong phai cho phep cau hinh cac kenh thong bao: Email, SMS, Push Notification, In-App | Must Have | Co |
| BR-10.11.02 | He thong phai cho phep cau hinh noi dung template thong bao cho tung su kien (nhac hen, ket qua XN, xac nhan thanh toan) | Should Have | Khong |
| BR-10.11.03 | He thong phai cho phep bat/tat tung loai thong bao theo su kien va kenh | Must Have | Co |
| BR-10.11.04 | He thong phai cho phep cau hinh gio gui thong bao (vi du: khong gui SMS sau 22h) | Should Have | Khong |
| BR-10.11.05 | Thong bao duoc xu ly bat dong bo qua Kafka message queue de khong anh huong hieu nang he thong | Must Have | Co |

### BR-10.12: Cau hinh tich hop (Integration Configuration)

| ID | Yeu cau | Do uu tien | MVP |
|----|---------|------------|-----|
| BR-10.12.01 | He thong phai cung cap giao dien cau hinh ket noi API ben ngoai: URL, API key, certificate, timeout | Must Have | Co |
| BR-10.12.02 | He thong phai ho tro cau hinh ket noi: BHXH gateway, LIS, PACS, SMS gateway, Email SMTP, Payment gateway | Must Have | Co |
| BR-10.12.03 | He thong phai co nut "Test Connection" de kiem tra ket noi truoc khi luu | Must Have | Co |
| BR-10.12.04 | He thong phai hien thi trang thai ket noi cua tung tich hop (Connected/Disconnected/Error) | Should Have | Khong |
| BR-10.12.05 | He thong phai ghi log moi giao dich tich hop voi thong tin: thoi gian, request, response, status code | Should Have | Co |

### BR-10.13: Sao luu du lieu (Data Backup)

| ID | Yeu cau | Do uu tien | MVP |
|----|---------|------------|-----|
| BR-10.13.01 | He thong phai thuc hien backup tu dong database cua moi tenant theo lich cau hinh (mac dinh: hang ngay luc 2:00 AM) | Must Have | Co |
| BR-10.13.02 | He thong phai luu tru backup toi thieu 30 ngay gan nhat (retention policy cau hinh duoc) | Must Have | Co |
| BR-10.13.03 | He thong phai ho tro phuc hoi (restore) database tu mot ban backup cu cho tung tenant rieng le | Must Have | Co |
| BR-10.13.04 | He thong phai thong bao (email/alert) khi backup that bai hoac dung luong luu tru vuot nguong | Must Have | Co |
| BR-10.13.05 | Ban backup phai duoc ma hoa (AES-256) truoc khi luu tru | Must Have | Co |
| BR-10.13.06 | He thong phai ho tro backup theo yeu cau (on-demand backup) truoc cac thay doi lon (upgrade, migration) | Should Have | Khong |
| BR-10.13.07 | Du lieu backup phai duoc luu tru tren server tai Viet Nam theo Nghi dinh 53/2022/ND-CP | Must Have | Co |

### BR-10.14: Giam sat he thong (System Monitoring)

| ID | Yeu cau | Do uu tien | MVP |
|----|---------|------------|-----|
| BR-10.14.01 | He thong phai cung cap dashboard giam sat realtime: CPU, RAM, disk, network cua cac service | Must Have | Co |
| BR-10.14.02 | He thong phai giam sat health check cua tat ca cac service: NestJS API, PostgreSQL, Redis, Kafka, Elasticsearch, Keycloak | Must Have | Co |
| BR-10.14.03 | He thong phai theo doi API response time va canh bao khi vuot nguong (mac dinh: >2s) | Must Have | Co |
| BR-10.14.04 | He thong phai theo doi so luong active users, concurrent connections theo tung tenant | Should Have | Khong |
| BR-10.14.05 | He thong phai canh bao qua email/Slack khi co service down hoac loi nghiem trong | Must Have | Co |
| BR-10.14.06 | He thong phai cung cap uptime report theo ngay/tuan/thang cho tung tenant | Should Have | Khong |
| BR-10.14.07 | He thong phai tich hop voi Prometheus + Grafana de thu thap va hien thi metrics | Must Have | Co |

### BR-10.15: Quan ly giay phep (License Management)

| ID | Yeu cau | Do uu tien | MVP |
|----|---------|------------|-----|
| BR-10.15.01 | He thong phai quan ly giay phep su dung cho tung tenant: goi dich vu (Basic/Standard/Premium), ngay bat dau, ngay het han | Must Have | Co |
| BR-10.15.02 | He thong phai gioi han so luong nguoi dung dong thoi (concurrent users) theo goi giay phep | Must Have | Co |
| BR-10.15.03 | He thong phai gioi han cac module duoc su dung theo goi giay phep | Must Have | Co |
| BR-10.15.04 | He thong phai canh bao truoc 30 ngay khi giay phep sap het han | Must Have | Co |
| BR-10.15.05 | He thong phai tu dong chuyen che do chi doc (read-only) khi giay phep het han qua 7 ngay | Should Have | Khong |
| BR-10.15.06 | Platform Operator co the gia han, nang cap, hoac ha cap giay phep cua tenant | Must Have | Co |
| BR-10.15.07 | He thong phai ghi nhan usage metrics theo tenant de ho tro tinh phi theo luong su dung (metered billing) | Could Have | Khong |

---

## 3. User Stories

### US-10.01: Quan ly nguoi dung

**US-10.01.01: Tao tai khoan nhan vien**
- **As a** Tenant Admin
- **I want to** tao tai khoan moi cho nhan vien y te trong he thong
- **So that** nhan vien co the dang nhap va su dung EMR theo vai tro cua ho

**Acceptance Criteria:**
- [ ] Form tao tai khoan bao gom: ho ten, email (bat buoc, duy nhat trong tenant), so dien thoai, chuc danh, khoa phong
- [ ] Admin chon mot hoac nhieu vai tro tu danh sach (Doctor, Nurse, Pharmacist, Lab Tech, Radiologist, Admin, Manager, Director)
- [ ] Khi nhan "Luu", he thong tao dong thoi user tren Keycloak va profile tren tenant database
- [ ] Neu tao Keycloak thanh cong nhung database that bai (hoac nguoc lai), toan bo thao tac phai rollback
- [ ] He thong gui email moi nhan vien chua link dat mat khau lan dau
- [ ] Tai khoan moi co trang thai "Active" mac dinh
- [ ] Mot audit log entry duoc ghi voi thong tin: admin nao tao, tai khoan nao, thoi gian, IP

**US-10.01.02: Khoa tai khoan nhan vien**
- **As a** Tenant Admin
- **I want to** khoa tai khoan cua nhan vien da nghi viec hoac bi dinh chi
- **So that** nhan vien khong the truy cap he thong nhung du lieu ho da tao van duoc bao toan

**Acceptance Criteria:**
- [ ] Admin chon nguoi dung va nhan "Khoa tai khoan" voi ly do bat buoc
- [ ] He thong disable user tren Keycloak (revoke tat ca session hien tai) va dat trang thai "Disabled" tren database
- [ ] Nguoi dung bi khoa khong the dang nhap, cac session dang hoat dong bi ket thuc ngay lap tuc
- [ ] Du lieu benh an, don thuoc ma nguoi dung da tao truoc do khong bi anh huong
- [ ] Admin co the mo khoa (re-enable) tai khoan bat ky luc nao
- [ ] Audit log ghi nhan thao tac khoa/mo khoa voi ly do

**US-10.01.03: Tim kiem va loc nguoi dung**
- **As a** Tenant Admin
- **I want to** tim kiem nhan vien theo ten, email, vai tro, hoac khoa phong
- **So that** toi co the nhanh chong tim va quan ly tai khoan can thao tac

**Acceptance Criteria:**
- [ ] Trang danh sach nguoi dung hien thi: avatar, ho ten, email, vai tro, khoa phong, trang thai, ngay tao
- [ ] Tim kiem realtime (debounced 300ms) theo ten hoac email
- [ ] Bo loc theo: vai tro, khoa phong, trang thai (Active/Disabled)
- [ ] Ho tro phan trang (20 nguoi/trang) va sap xep theo cot
- [ ] Export danh sach nguoi dung ra Excel

---

### US-10.02: Quan ly vai tro va quyen

**US-10.02.01: Xem va tuy chinh quyen cua vai tro**
- **As a** Tenant Admin
- **I want to** xem danh sach quyen cua tung vai tro va tuy chinh cho phu hop voi quy trinh cua benh vien
- **So that** moi nhan vien chi co quyen truy cap dung nhung gi ho can cho cong viec

**Acceptance Criteria:**
- [ ] Trang quan ly vai tro hien thi danh sach 8 built-in roles voi so luong nguoi dung gan cho moi role
- [ ] Khi chon mot role, hien thi ma tran permission dang nhom theo module: Patient, Appointment, Clinical, Prescription, Lab, Imaging, Billing, Admin
- [ ] Moi permission hien thi dang checkbox voi cac action: Create, Read, Update, Delete, Export, Approve
- [ ] Admin co the tick/untick tung permission rieng le
- [ ] He thong canh bao khi admin tuy chinh permission lech nhieu so voi mac dinh (vi du: cho Nurse quyen xoa benh an)
- [ ] Khi luu, permission duoc cap nhat tren Keycloak va invalidate cache Redis
- [ ] Thay doi co hieu luc cho tat ca user co role do tai lan request tiep theo (khong can re-login)

**US-10.02.02: Gan vai tro cho nguoi dung**
- **As a** Tenant Admin
- **I want to** gan hoac go vai tro cua nhan vien
- **So that** quyen truy cap cua nhan vien phu hop khi ho thay doi vi tri lam viec

**Acceptance Criteria:**
- [ ] Tai trang chi tiet nguoi dung, admin co the them/xoa vai tro tu dropdown multi-select
- [ ] Khi them vai tro, he thong tu dong cap nhat Keycloak realm role va permission cache
- [ ] Khi go vai tro, he thong xac nhan lai va canh bao neu nguoi dung se mat quyen truy cap module quan trong
- [ ] Khong cho phep go het tat ca vai tro — nguoi dung phai co it nhat 1 vai tro
- [ ] Audit log ghi nhan chi tiet: role cu, role moi, admin thuc hien, ly do (truong khong bat buoc)

---

### US-10.03: Nhat ky he thong

**US-10.03.01: Xem va truy van audit log**
- **As a** Tenant Admin hoac Director
- **I want to** xem nhat ky moi thao tac trong he thong
- **So that** toi co the giam sat hoat dong, dieu tra su co, va dap ung yeu cau kiem tra

**Acceptance Criteria:**
- [ ] Trang audit log hien thi dang bang voi cot: thoi gian, nguoi dung, hanh dong, module, doi tuong, ket qua (thanh cong/that bai), IP
- [ ] Ho tro loc theo: khoang thoi gian, nguoi dung, module, loai hanh dong (Create/Read/Update/Delete/Login/Logout)
- [ ] Ho tro tim kiem full-text tren noi dung chi tiet cua log entry
- [ ] Khi click vao mot entry, hien thi chi tiet bao gom gia tri cu va gia tri moi (cho Update actions)
- [ ] Phan trang voi lazy loading, load 50 entries/trang
- [ ] Ho tro xuat bao cao audit log theo khoang thoi gian ra PDF hoac Excel
- [ ] Audit log khong co nut xoa hoac sua — chi doc (read-only)

---

### US-10.04: Quan ly to chuc va khoa phong

**US-10.04.01: Cau hinh thong tin to chuc**
- **As a** Tenant Admin
- **I want to** cau hinh thong tin benh vien/phong kham: ten, dia chi, logo, ma co so KCB
- **So that** thong tin nay duoc hien thi chinh xac tren tat ca tai lieu, don thuoc, hoa don

**Acceptance Criteria:**
- [ ] Form cau hinh bao gom: ten to chuc, ten viet tat, dia chi, so dien thoai, email, website, ma so thue, ma co so KCB
- [ ] Ho tro upload logo (PNG/JPG, toi da 2MB) va favicon
- [ ] Thong tin to chuc duoc cache va su dung tren header cua moi tai lieu in an
- [ ] Thay doi thong tin phai co hieu luc ngay tren cac tai lieu moi tao
- [ ] Audit log ghi nhan moi thay doi thong tin to chuc

**US-10.04.02: Quan ly cau truc khoa phong**
- **As a** Tenant Admin
- **I want to** tao va quan ly cau truc khoa phong cua benh vien
- **So that** he thong phan anh dung to chuc thuc te va ho tro phan quyen theo khoa

**Acceptance Criteria:**
- [ ] Hien thi cau truc to chuc dang cay (tree view): Co so > Khoa > Phong > Don vi
- [ ] Moi node co thong tin: ten, ma, truong don vi, so dien thoai, email, trang thai (Active/Inactive)
- [ ] Ho tro keo tha (drag & drop) de sap xep lai cau truc (truong hop tai to chuc)
- [ ] Khi vo hieu hoa mot khoa, tat ca nhan vien thuoc khoa do van con tai khoan nhung can duoc gan lai khoa moi
- [ ] Cau truc khoa phong duoc su dung lam bo loc trong cac bao cao va dashboard

---

### US-10.05: Quan ly cau hinh he thong

**US-10.05.01: Cau hinh tham so he thong**
- **As a** Tenant Admin
- **I want to** cau hinh cac tham so hoat dong cua he thong cho phu hop voi benh vien cua toi
- **So that** he thong hoat dong dung theo quy trinh cua toi ma khong can lap trinh tuy chinh

**Acceptance Criteria:**
- [ ] Giao dien cau hinh chia theo nhom: Chung, Lich hen, Lam sang, Don thuoc, Thanh toan, Thong bao
- [ ] Moi cau hinh hien thi: ten, mo ta, gia tri mac dinh (platform), gia tri hien tai (tenant), loai du lieu
- [ ] Ho tro cac loai cau hinh: text, number, boolean (toggle), dropdown, time, JSON
- [ ] Khi sua cau hinh, hien thi gia tri mac dinh de tham chieu, co nut "Reset ve mac dinh"
- [ ] Thay doi cau hinh co hieu luc ngay sau khi luu (invalidate Redis cache)
- [ ] Lich su thay doi cau hinh duoc luu tru va xem lai duoc

---

### US-10.06: Giam sat he thong (Platform Operator)

**US-10.06.01: Dashboard giam sat toan he thong**
- **As a** Platform Operator (Super Admin)
- **I want to** giam sat trang thai cua toan bo he thong va cac tenant
- **So that** toi co the phat hien va xu ly su co nhanh chong, dam bao SLA

**Acceptance Criteria:**
- [ ] Dashboard hien thi trang thai health check cua cac service: API (NestJS), Database (PostgreSQL), Cache (Redis), Message Queue (Kafka), Search (Elasticsearch), Auth (Keycloak)
- [ ] Moi service hien thi: trang thai (Healthy/Degraded/Down), response time, uptime percentage
- [ ] Hien thi thong so he thong: tong so tenant, tong so user active, so request/phut, error rate
- [ ] Bieu do realtime: CPU usage, memory usage, disk I/O, network throughput
- [ ] Bang danh sach tenant voi thong tin: ten, goi license, so user, trang thai, ngay het han
- [ ] Canh bao realtime khi service degraded hoac down (hien thi tren dashboard + gui notification)

---

### US-10.07: Quan ly giay phep

**US-10.07.01: Cap va quan ly giay phep tenant**
- **As a** Platform Operator (Super Admin)
- **I want to** cap, gia han, va quan ly giay phep su dung cho tung tenant
- **So that** toi co the kiem soat quyen su dung va tinh phi chinh xac

**Acceptance Criteria:**
- [ ] Form cap giay phep bao gom: tenant, goi dich vu (Basic/Standard/Premium), ngay bat dau, ngay het han, so user toi da, danh sach module duoc phep
- [ ] He thong tu dong kiem tra va enforce gioi han: khi tenant dat so user toi da, khong cho tao them
- [ ] He thong tu dong kiem tra va an cac module khong thuoc goi giay phep
- [ ] Canh bao email gui den Tenant Admin truoc 30, 15, va 7 ngay khi giay phep sap het han
- [ ] Dashboard hien thi danh sach tenant sap het han giay phep (trong 30 ngay toi)
- [ ] Audit log ghi nhan moi thay doi giay phep

---

## 4. Business Rules

### Quy tac xac thuc va uy quyen

| ID | Quy tac | Mo ta chi tiet |
|----|---------|---------------|
| BRL-10.01 | Mat khau phai dat do phuc tap toi thieu | Toi thieu 8 ky tu, bao gom chu hoa, chu thuong, so, ky tu dac biet. Duoc enforce boi Keycloak password policy |
| BRL-10.02 | Session timeout sau thoi gian khong hoat dong | Mac dinh 30 phut idle timeout, cau hinh duoc theo tenant. Keycloak SSO session toi da 10 gio |
| BRL-10.03 | Khoa tai khoan sau dang nhap that bai | 5 lan dang nhap that bai lien tiep => khoa 15 phut. Sau 10 lan => khoa vinh vien (can Admin mo) |
| BRL-10.04 | Khong duoc xoa tai khoan co du lieu lam sang | Tai khoan da tao benh an, don thuoc, ket qua xet nghiem chi duoc khoa (disable), khong duoc xoa |
| BRL-10.05 | Mot nguoi dung chi thuoc mot tenant | Khong ho tro tai khoan lam viec tren nhieu tenant. Neu can, tao tai khoan rieng cho moi tenant |
| BRL-10.06 | Tenant Admin khong the tu khoa chinh minh | Phai co it nhat 1 Tenant Admin active trong moi tenant |

### Quy tac phan quyen

| ID | Quy tac | Mo ta chi tiet |
|----|---------|---------------|
| BRL-10.07 | Permission kiem tra 2 lop | Frontend an/hien UI element dua tren permission. Backend kiem tra lai o API middleware — khong tin tuong frontend |
| BRL-10.08 | Quyen thap nhat can thiet (Least Privilege) | Moi role chi co quyen toi thieu can cho cong viec. Mac dinh: deny all, chi cap nhung gi can |
| BRL-10.09 | Break-the-glass cho tinh huong khan cap | Bac si co the yeu cau quyen truy cap khan cap (ngoai pham vi binh thuong) voi ly do, duoc ghi log dac biet. Can Admin duyet hau ky |
| BRL-10.10 | Separation of duties | Nguoi ke don (Doctor) khong phai nguoi cap phat thuoc (Pharmacist). Nguoi tao phieu thu khong phai nguoi duyet |
| BRL-10.11 | Quyen thay doi cau hinh chi cho Admin va Director | Cac vai tro khac khong duoc truy cap trang quan tri he thong |

### Quy tac danh muc goc

| ID | Quy tac | Mo ta chi tiet |
|----|---------|---------------|
| BRL-10.12 | Danh muc goc khong duoc xoa cung | Chi duoc danh dau Inactive. Du lieu lam sang da tham chieu danh muc van hop le |
| BRL-10.13 | Cap nhat danh muc goc khong anh huong du lieu cu | Khi thay doi ten thuoc trong danh muc, don thuoc cu van giu ten tai thoi diem ke |
| BRL-10.14 | Danh muc BHXH phai dong bo | Khi BHXH cap nhat danh muc thuoc/dich vu, he thong phai co quy trinh cap nhat va thong bao tenant |

### Quy tac audit va luu tru

| ID | Quy tac | Mo ta chi tiet |
|----|---------|---------------|
| BRL-10.15 | Audit log bat bien | Sau khi ghi, khong the sua doi hoac xoa. Su dung append-only storage (Elasticsearch) |
| BRL-10.16 | Luu tru audit log 5 nam | Theo Thong tu 46/2018/TT-BYT va Nghi dinh 13/2023/ND-CP |
| BRL-10.17 | Backup ma hoa va luu tai Viet Nam | Backup phai duoc ma hoa AES-256, luu tru tren server tai Viet Nam (Nghi dinh 53/2022/ND-CP) |
| BRL-10.18 | Backup phai kiem tra kha nang phuc hoi | Kiem tra restore tu backup it nhat 1 lan/quy de dam bao tinh hop le |

### Quy tac multi-tenant

| ID | Quy tac | Mo ta chi tiet |
|----|---------|---------------|
| BRL-10.19 | Database-per-tenant isolation | Moi tenant co PostgreSQL database rieng. Middleware kiem tra tenant_id trong moi request |
| BRL-10.20 | Keycloak realm-per-tenant | Moi tenant co Keycloak realm rieng, dam bao user pool va SSO session tach biet |
| BRL-10.21 | Cau hinh ke thua | Tenant ke thua cau hinh mac dinh tu platform, co the override. Khi platform thay doi default, chi anh huong tenant chua override |
| BRL-10.22 | License enforcement realtime | Kiem tra license o middleware: so user, module access, ngay het han. Cache license tren Redis voi TTL 5 phut |

---

## 5. Data Requirements

### 5.1 Entity Relationship Overview

```
Organization (1) --- (*) Facility
Organization (1) --- (*) Department
Department (1) --- (*) SubDepartment
Organization (1) --- (*) User
User (*) --- (*) Role (through UserRole)
Role (*) --- (*) Permission (through RolePermission)
User (*) --- (*) Department (through UserDepartment)
Organization (1) --- (*) SystemConfig
Organization (1) --- (*) Template
Organization (1) --- (*) MasterDataItem
Organization (1) --- (1) License
AuditLog --- references User, any entity
```

### 5.2 Data Dictionary

#### Entity: User (Keycloak + Tenant DB)

| Truong | Kieu | Bat buoc | Mo ta | Luu tai |
|--------|------|----------|-------|---------|
| id | UUID | Co | Dinh danh duy nhat, dong bo voi Keycloak user ID | Ca hai |
| keycloak_id | UUID | Co | ID user tren Keycloak | Tenant DB |
| email | VARCHAR(255) | Co | Email dang nhap, duy nhat trong tenant | Ca hai |
| full_name | VARCHAR(255) | Co | Ho va ten day du | Ca hai |
| phone | VARCHAR(20) | Khong | So dien thoai | Tenant DB |
| avatar_url | VARCHAR(500) | Khong | URL anh dai dien | Tenant DB |
| job_title | VARCHAR(255) | Khong | Chuc danh (vi du: Bac si chuyen khoa I) | Tenant DB |
| license_number | VARCHAR(50) | Khong | So giay phep hanh nghe (cho bac si, duoc si) | Tenant DB |
| status | ENUM | Co | ACTIVE, DISABLED, LOCKED | Ca hai |
| last_login_at | TIMESTAMP | Khong | Thoi diem dang nhap gan nhat | Tenant DB |
| failed_login_count | INT | Co | So lan dang nhap that bai lien tiep (default 0) | Keycloak |
| created_at | TIMESTAMP | Co | Thoi diem tao | Tenant DB |
| updated_at | TIMESTAMP | Co | Thoi diem cap nhat gan nhat | Tenant DB |
| created_by | UUID | Co | Nguoi tao tai khoan | Tenant DB |

#### Entity: Role

| Truong | Kieu | Bat buoc | Mo ta |
|--------|------|----------|-------|
| id | UUID | Co | Dinh danh duy nhat |
| code | VARCHAR(50) | Co | Ma role: DOCTOR, NURSE, PHARMACIST, LAB_TECH, RADIOLOGIST, ADMIN, MANAGER, DIRECTOR |
| name | VARCHAR(100) | Co | Ten hien thi: Bac si, Dieu duong, Duoc si, Ky thuat vien XN, Bac si CDHA, Quan tri, Truong khoa, Giam doc |
| description | TEXT | Khong | Mo ta vai tro |
| is_builtin | BOOLEAN | Co | true = vai tro mac dinh (khong xoa duoc), false = vai tro tuy chinh |
| is_active | BOOLEAN | Co | Trang thai hoat dong |
| keycloak_role_name | VARCHAR(100) | Co | Ten role tren Keycloak realm |
| created_at | TIMESTAMP | Co | Thoi diem tao |

#### Entity: Permission

| Truong | Kieu | Bat buoc | Mo ta |
|--------|------|----------|-------|
| id | UUID | Co | Dinh danh duy nhat |
| module | VARCHAR(50) | Co | Ten module: patient, appointment, clinical, prescription, lab, imaging, billing, admin |
| resource | VARCHAR(50) | Co | Tai nguyen: record, order, report, config, user, role |
| action | VARCHAR(20) | Co | Hanh dong: create, read, update, delete, export, approve |
| code | VARCHAR(100) | Co | Ma day du: patient:record:read (auto-generated tu module:resource:action) |
| name | VARCHAR(200) | Co | Ten hien thi tieng Viet |
| description | TEXT | Khong | Mo ta chi tiet quyen |

#### Entity: Organization

| Truong | Kieu | Bat buoc | Mo ta |
|--------|------|----------|-------|
| id | UUID | Co | Dinh danh duy nhat (cung la tenant_id) |
| name | VARCHAR(255) | Co | Ten benh vien/phong kham |
| short_name | VARCHAR(50) | Khong | Ten viet tat |
| facility_code | VARCHAR(20) | Co | Ma co so KCB (theo Bo Y te) |
| tax_code | VARCHAR(20) | Khong | Ma so thue |
| address | TEXT | Co | Dia chi day du |
| province_code | VARCHAR(10) | Co | Ma tinh/thanh pho |
| district_code | VARCHAR(10) | Co | Ma quan/huyen |
| ward_code | VARCHAR(10) | Khong | Ma phuong/xa |
| phone | VARCHAR(20) | Co | So dien thoai |
| email | VARCHAR(255) | Co | Email lien he |
| website | VARCHAR(255) | Khong | Dia chi website |
| logo_url | VARCHAR(500) | Khong | URL logo |
| legal_representative | VARCHAR(255) | Khong | Nguoi dai dien phap luat |
| license_number | VARCHAR(50) | Khong | So giay phep hoat dong |
| keycloak_realm | VARCHAR(100) | Co | Ten Keycloak realm cua tenant |
| database_name | VARCHAR(100) | Co | Ten database cua tenant |
| status | ENUM | Co | ACTIVE, SUSPENDED, TERMINATED |
| created_at | TIMESTAMP | Co | Thoi diem tao |

#### Entity: Department

| Truong | Kieu | Bat buoc | Mo ta |
|--------|------|----------|-------|
| id | UUID | Co | Dinh danh duy nhat |
| parent_id | UUID | Khong | ID khoa/phong cha (cho cau truc phan cap) |
| name | VARCHAR(255) | Co | Ten khoa/phong |
| code | VARCHAR(20) | Co | Ma khoa/phong |
| type | ENUM | Co | FACILITY, DEPARTMENT, UNIT, ROOM |
| head_user_id | UUID | Khong | FK den User — truong khoa/phong |
| phone | VARCHAR(20) | Khong | So dien thoai |
| email | VARCHAR(255) | Khong | Email |
| floor | VARCHAR(20) | Khong | Tang (vi du: Tang 3) |
| is_active | BOOLEAN | Co | Trang thai hoat dong |
| sort_order | INT | Co | Thu tu sap xep |
| created_at | TIMESTAMP | Co | Thoi diem tao |

#### Entity: SystemConfig

| Truong | Kieu | Bat buoc | Mo ta |
|--------|------|----------|-------|
| id | UUID | Co | Dinh danh duy nhat |
| category | VARCHAR(50) | Co | Nhom: general, appointment, clinical, prescription, billing, notification |
| key | VARCHAR(100) | Co | Khoa cau hinh (duy nhat trong tenant) |
| value | TEXT | Co | Gia tri cau hinh (JSON serialized) |
| data_type | ENUM | Co | STRING, NUMBER, BOOLEAN, JSON, TIME |
| default_value | TEXT | Co | Gia tri mac dinh cua platform |
| description | TEXT | Co | Mo ta cau hinh |
| is_overridden | BOOLEAN | Co | true = tenant da tuy chinh, false = dung mac dinh |
| updated_at | TIMESTAMP | Co | Thoi diem cap nhat |
| updated_by | UUID | Khong | Nguoi cap nhat |

#### Entity: AuditLog (Elasticsearch Document)

| Truong | Kieu | Bat buoc | Mo ta |
|--------|------|----------|-------|
| id | UUID | Co | Dinh danh duy nhat |
| tenant_id | UUID | Co | ID tenant |
| user_id | UUID | Co | Nguoi thuc hien |
| user_name | VARCHAR(255) | Co | Ten nguoi thuc hien (de-normalized) |
| user_role | VARCHAR(50) | Co | Vai tro tai thoi diem thao tac |
| action | ENUM | Co | CREATE, READ, UPDATE, DELETE, LOGIN, LOGOUT, EXPORT, APPROVE, CONFIG_CHANGE |
| module | VARCHAR(50) | Co | Module: patient, appointment, clinical, admin... |
| resource_type | VARCHAR(50) | Co | Loai tai nguyen: User, Patient, Encounter, Prescription... |
| resource_id | UUID | Khong | ID tai nguyen bi tac dong |
| description | TEXT | Co | Mo ta hanh dong |
| old_value | JSON | Khong | Gia tri truoc khi thay doi |
| new_value | JSON | Khong | Gia tri sau khi thay doi |
| ip_address | VARCHAR(45) | Co | IP cua nguoi dung (IPv4/IPv6) |
| user_agent | VARCHAR(500) | Khong | Trinh duyet/thiet bi |
| result | ENUM | Co | SUCCESS, FAILURE, DENIED |
| error_message | TEXT | Khong | Thong bao loi (neu that bai) |
| timestamp | TIMESTAMP | Co | Thoi diem thao tac (UTC) |
| session_id | VARCHAR(255) | Khong | Keycloak session ID |

#### Entity: License

| Truong | Kieu | Bat buoc | Mo ta |
|--------|------|----------|-------|
| id | UUID | Co | Dinh danh duy nhat |
| tenant_id | UUID | Co | FK den Organization |
| plan | ENUM | Co | BASIC, STANDARD, PREMIUM |
| max_users | INT | Co | So luong nguoi dung toi da |
| max_concurrent_users | INT | Co | So luong nguoi dung dong thoi toi da |
| allowed_modules | JSON | Co | Danh sach module duoc su dung (vi du: ["patient","appointment","clinical","prescription","billing","admin"]) |
| start_date | DATE | Co | Ngay bat dau |
| end_date | DATE | Co | Ngay ket thuc |
| status | ENUM | Co | ACTIVE, EXPIRED, SUSPENDED |
| issued_by | UUID | Co | Platform Operator da cap |
| created_at | TIMESTAMP | Co | Thoi diem tao |
| updated_at | TIMESTAMP | Co | Thoi diem cap nhat |

#### Entity: MasterDataCategory

| Truong | Kieu | Bat buoc | Mo ta |
|--------|------|----------|-------|
| id | UUID | Co | Dinh danh duy nhat |
| code | VARCHAR(50) | Co | Ma danh muc: ICD10, DRUG, SERVICE, SUPPLY |
| name | VARCHAR(255) | Co | Ten danh muc |
| source | ENUM | Co | PLATFORM (do SaaS Operator quan ly), TENANT (do benh vien tu them) |
| version | VARCHAR(20) | Khong | Phien ban danh muc |
| last_synced_at | TIMESTAMP | Khong | Lan dong bo gan nhat |

#### Entity: MasterDataItem

| Truong | Kieu | Bat buoc | Mo ta |
|--------|------|----------|-------|
| id | UUID | Co | Dinh danh duy nhat |
| category_id | UUID | Co | FK den MasterDataCategory |
| code | VARCHAR(50) | Co | Ma item (vi du: J18.9 — ICD-10 code) |
| name | VARCHAR(500) | Co | Ten (vi du: Viem phoi, khong dac hieu) |
| name_en | VARCHAR(500) | Khong | Ten tieng Anh |
| metadata | JSON | Khong | Du lieu bo sung (vi du: hoat chat, dang bao che, don vi tinh cho thuoc) |
| is_active | BOOLEAN | Co | Trang thai hoat dong |
| source | ENUM | Co | PLATFORM hoac TENANT |
| bhxh_code | VARCHAR(50) | Khong | Ma BHXH tuong ung |
| sort_order | INT | Khong | Thu tu sap xep |
| created_at | TIMESTAMP | Co | Thoi diem tao |

#### Entity: Template

| Truong | Kieu | Bat buoc | Mo ta |
|--------|------|----------|-------|
| id | UUID | Co | Dinh danh duy nhat |
| code | VARCHAR(50) | Co | Ma mau bieu: PRESCRIPTION, DISCHARGE_SUMMARY, REFERRAL, LAB_RESULT |
| name | VARCHAR(255) | Co | Ten mau bieu |
| content | TEXT | Co | Noi dung HTML/template voi placeholder |
| format | ENUM | Co | HTML, PDF_TEMPLATE |
| version | INT | Co | So phien ban (tang tu dong khi cap nhat) |
| is_default | BOOLEAN | Co | true = mau mac dinh cua platform |
| is_active | BOOLEAN | Co | Trang thai hoat dong |
| created_at | TIMESTAMP | Co | Thoi diem tao |
| updated_at | TIMESTAMP | Co | Thoi diem cap nhat |
| updated_by | UUID | Khong | Nguoi cap nhat |

#### Entity: IntegrationConfig

| Truong | Kieu | Bat buoc | Mo ta |
|--------|------|----------|-------|
| id | UUID | Co | Dinh danh duy nhat |
| type | ENUM | Co | BHXH, LIS, PACS, SMS, EMAIL, PAYMENT, FHIR |
| name | VARCHAR(255) | Co | Ten ket noi (vi du: "BHXH Gateway - Co so 1") |
| base_url | VARCHAR(500) | Co | URL endpoint |
| auth_type | ENUM | Co | API_KEY, OAUTH2, BASIC, CERTIFICATE |
| credentials | TEXT | Co | Thong tin xac thuc (ma hoa AES-256 truoc khi luu) |
| timeout_ms | INT | Co | Thoi gian timeout (mac dinh: 30000ms) |
| retry_count | INT | Co | So lan thu lai khi loi (mac dinh: 3) |
| status | ENUM | Co | ACTIVE, INACTIVE, ERROR |
| last_tested_at | TIMESTAMP | Khong | Lan test ket noi gan nhat |
| last_test_result | ENUM | Khong | SUCCESS, FAILURE |
| created_at | TIMESTAMP | Co | Thoi diem tao |

---

## 6. Workflow / Process Flow

### 6.1 Tenant Provisioning Flow (Platform Operator)

```
[Platform Operator tao tenant moi]
    |
    v
[Nhap thong tin to chuc: ten, ma co so, dia chi, goi license]
    |
    v
[He thong tao PostgreSQL database moi cho tenant]
    |
    v
[He thong chay migration: tao tables, seed data mac dinh]
    |
    v
[He thong tao Keycloak realm moi cho tenant]
    |--- Cau hinh realm: password policy, session timeout, MFA
    |--- Tao built-in roles (8 roles) tren realm
    |--- Tao Tenant Admin user dau tien tren Keycloak
    |
    v
[He thong tao record Organization, License tren platform database]
    |
    v
[He thong seed danh muc goc (ICD-10, Thuoc, Dich vu) vao tenant database]
    |
    v
[He thong seed cau hinh mac dinh (SystemConfig) vao tenant database]
    |
    v
[He thong seed mau bieu mac dinh (Template) vao tenant database]
    |
    v
[Gui email cho Tenant Admin voi link dat mat khau]
    |
    v
[Tenant san sang su dung]
```

### 6.2 User Creation Flow (Tenant Admin)

```
[Tenant Admin mo trang Quan ly nguoi dung > Tao moi]
    |
    v
[Nhap thong tin: ho ten, email, SĐT, chuc danh, khoa phong]
    |
    v
[Chon vai tro: Doctor, Nurse, Pharmacist...]
    |
    v
[Nhan "Tao tai khoan"]
    |
    v
[Backend bat dau transaction]
    |
    +----> [1. Kiem tra license: so user hien tai < max_users?]
    |         |
    |         +-- Khong --> [Bao loi: "Da dat gioi han user theo giay phep"]
    |         +-- Co ----> [Tiep tuc]
    |
    +----> [2. Kiem tra email trung trong tenant]
    |         |
    |         +-- Trung --> [Bao loi: "Email da ton tai"]
    |         +-- Khong trung --> [Tiep tuc]
    |
    +----> [3. Tao user tren Keycloak]
    |         |--- POST /admin/realms/{realm}/users
    |         |--- Gan realm roles tuong ung
    |         |--- Gui email "Reset Password" tu Keycloak
    |         |
    |         +-- That bai --> [Rollback, bao loi]
    |         +-- Thanh cong --> [Lay keycloak_id]
    |
    +----> [4. Tao User record tren tenant database]
    |         |--- Luu profile, keycloak_id, department mapping
    |         |
    |         +-- That bai --> [Xoa user tren Keycloak, rollback DB, bao loi]
    |         +-- Thanh cong --> [Tiep tuc]
    |
    +----> [5. Invalidate permission cache (Redis)]
    |
    +----> [6. Ghi audit log]
    |
    v
[Hien thi thong bao thanh cong + thong tin tai khoan moi]
```

### 6.3 Permission Check Flow (Moi API Request)

```
[Client gui HTTP Request voi Bearer Token (JWT)]
    |
    v
[NestJS Auth Guard: Verify JWT voi Keycloak]
    |
    +-- Token khong hop le / het han --> [401 Unauthorized]
    |
    +-- Token hop le --> [Extract: user_id, tenant_id, roles]
    |
    v
[Tenant Middleware: Xac dinh tenant database tu tenant_id trong token]
    |
    +-- Tenant khong ton tai / bi suspend --> [403 Forbidden]
    |
    v
[License Middleware: Kiem tra license con hieu luc va module duoc phep]
    |
    +-- License het han --> [403 + message "License expired"]
    +-- Module khong duoc phep --> [403 + message "Module not available"]
    |
    v
[Permission Guard: Kiem tra user co quyen cho API endpoint nay khong]
    |
    +-- Lay permission cua user tu Redis cache
    |     +-- Cache miss --> Query Keycloak/DB, luu vao Redis (TTL 5 phut)
    |
    +-- So sanh required permission (tu decorator @RequirePermission('patient:record:read'))
    |     voi user permission set
    |
    +-- Khong co quyen --> [403 Forbidden + ghi audit log (DENIED)]
    +-- Co quyen --> [Chuyen den Controller xu ly request]
    |
    v
[Controller xu ly business logic]
    |
    v
[AuditLog Interceptor: Ghi audit log ket qua (SUCCESS/FAILURE)]
    |
    v
[Tra ve Response]
```

### 6.4 System Configuration Change Flow

```
[Admin vao trang Cau hinh he thong]
    |
    v
[Chon nhom cau hinh: Chung / Lich hen / Lam sang / Don thuoc / Thanh toan / Thong bao]
    |
    v
[He thong hien thi danh sach cau hinh voi gia tri hien tai va gia tri mac dinh]
    |
    v
[Admin thay doi gia tri cau hinh]
    |
    v
[Frontend validation: kieu du lieu, khoang gia tri hop le]
    |
    v
[Nhan "Luu thay doi"]
    |
    v
[Backend validation: kiem tra gia tri hop le, kieu du lieu phu hop]
    |
    +-- Khong hop le --> [Bao loi validation]
    |
    v
[Luu gia tri moi vao SystemConfig table, dat is_overridden = true]
    |
    v
[Publish event CONFIG_CHANGED len Kafka]
    |
    v
[Cac service lang nghe event va invalidate Redis cache tuong ung]
    |
    v
[Ghi audit log: old_value, new_value, admin, timestamp]
    |
    v
[Cau hinh moi co hieu luc ngay cho tat ca request tiep theo]
```

### 6.5 Audit Log Query Flow

```
[Admin/Director vao trang Nhat ky he thong]
    |
    v
[Chon bo loc: khoang thoi gian, nguoi dung, module, hanh dong]
    |
    v
[Frontend gui query den Backend API]
    |
    v
[Backend chuyen query thanh Elasticsearch DSL query]
    |--- Bool query voi filter clauses cho tung dieu kien
    |--- Sort by timestamp DESC
    |--- Pagination: from + size
    |
    v
[Elasticsearch tra ve ket qua]
    |
    v
[Backend format va tra ve cho Frontend]
    |
    v
[Frontend hien thi bang ket qua voi pagination]
    |
    v
[Click vao entry --> hien thi chi tiet bao gom old_value/new_value diff]
```

---

## 7. Integration Points

### 7.1 Tich hop noi bo (giua cac module EMR)

| Module tich hop | Diem tich hop | Mo ta |
|-----------------|---------------|-------|
| Module 1: Patient Administration | User context | Thong tin nguoi dung (bac si dieu tri) duoc gan vao ho so benh nhan |
| Module 2: Appointment | Department, Doctor schedule | Lich hen tham chieu khoa phong va bac si tu User/Department |
| Module 3: Clinical EMR | User permission, Audit log | Kiem tra quyen truoc khi doc/ghi benh an; ghi audit cho moi thay doi lam sang |
| Module 4: Prescription | User role (Doctor/Pharmacist), Audit log | Chi Doctor moi ke don, chi Pharmacist moi cap phat; ghi audit |
| Module 5: Laboratory | User role (Lab Tech), Audit log | Chi Lab Tech nhap ket qua; ghi audit |
| Module 7: Billing | Organization info, Service catalog | Thong tin to chuc tren hoa don; danh muc dich vu tu master data |
| Module 9: Reporting | User, Department, Organization | Bo loc bao cao theo khoa phong, nguoi dung; header bao cao tu Organization |
| Module 13: Integration | Integration config | Cau hinh ket noi API ben ngoai duoc quan ly tai Module 10 |
| Module 16: Compliance | RBAC, Audit log, Encryption | Module 10 cung cap co che RBAC va audit — Module 16 dinh nghia chinh sach |

### 7.2 Tich hop ben ngoai

| He thong | Giao thuc | Mo ta |
|----------|-----------|-------|
| **Keycloak** | REST API (Admin Client) | Tao/sua/xoa user, quan ly realm, role, session. Su dung Keycloak Admin REST API |
| **PostgreSQL** | Database-per-tenant | Moi tenant co database rieng; connection pool quan ly boi NestJS + TypeORM |
| **Redis** | Cache protocol | Cache permission set (TTL 5 phut), system config (TTL 10 phut), license info (TTL 5 phut) |
| **Elasticsearch** | REST API | Luu tru va truy van audit log. Index pattern: `audit-log-{tenant_id}-{yyyy.MM}` |
| **Kafka** | Message protocol | Event: USER_CREATED, USER_DISABLED, ROLE_CHANGED, CONFIG_CHANGED, LICENSE_UPDATED. Topic pattern: `{tenant_id}.admin.events` |
| **Prometheus + Grafana** | Metrics endpoint | NestJS expose /metrics endpoint; Prometheus scrape; Grafana dashboard |

### 7.3 Keycloak Integration Architecture

```
+------------------+     +------------------+     +------------------+
|   Next.js FE     |     |   NestJS BE      |     |   Keycloak       |
|                  |     |                  |     |                  |
| 1. Login form    |---->| 2. Proxy to KC   |---->| 3. Authenticate  |
|                  |     |                  |     |    + Issue JWT    |
| 4. Store token   |<----| Return JWT       |<----| Return tokens    |
|                  |     |                  |     |                  |
| 5. API calls     |---->| 6. Verify JWT    |     | 7. Token verify  |
|    w/ Bearer     |     |    + Permission  |---->|    endpoint      |
|                  |     |    check         |     |                  |
+------------------+     +------------------+     +------------------+

Keycloak Realm Structure (per tenant):
  Realm: tenant_{org_id}
    |-- Clients: emr-web, emr-api
    |-- Realm Roles: DOCTOR, NURSE, PHARMACIST, LAB_TECH, RADIOLOGIST, ADMIN, MANAGER, DIRECTOR
    |-- Users: nhan vien cua tenant
    |-- Authentication Flows: password + OTP (MFA)
    |-- Password Policy: minLength(8), upperCase(1), lowerCase(1), digit(1), specialChar(1)
    |-- Session Settings: SSO Session Idle 30min, SSO Session Max 10h
```

### 7.4 Multi-tenant Database Architecture

```
Platform Database (shared):
  - organizations (tenant registry)
  - licenses
  - platform_configs (default values)
  - platform_master_data (ICD-10, Drug catalog goc)

Tenant Database (per tenant):
  tenant_{org_id}_db:
    - users (profile, khong co password)
    - roles
    - permissions
    - role_permissions
    - user_roles
    - user_departments
    - departments
    - system_configs (tenant overrides)
    - templates
    - master_data_categories
    - master_data_items
    - integration_configs
    - ... (cac table lam sang khac)

Connection Resolution:
  JWT token --> extract tenant_id --> lookup database connection string --> use tenant DB
  Connection pool: 1 pool per tenant, managed by NestJS custom provider
```

---

## 8. Compliance & Regulations

### 8.1 Thong tu 46/2018/TT-BYT (Ho so benh an dien tu)

| Yeu cau | Module 10 dap ung |
|---------|-------------------|
| Ho so benh an dien tu phai co chu ky so | Module 10 quan ly user co thong tin chung thu so (digital certificate) |
| Luu tru ho so toi thieu 10 nam (ngoai tru, 15 nam noi tru, 20 nam nghien cuu) | Audit log luu tru 5 nam; du lieu lam sang theo chinh sach retention rieng |
| Kiem soat truy cap theo vai tro | RBAC voi 8 built-in roles, permission chi tiet theo module:resource:action |
| Nhat ky truy cap va thay doi | Audit log bat bien ghi moi thao tac voi before/after values |

### 8.2 Nghi dinh 13/2023/ND-CP (Bao ve du lieu ca nhan - PDPD)

| Yeu cau | Module 10 dap ung |
|---------|-------------------|
| DPIA bat buoc cho he thong xu ly du lieu y te | Cung cap audit trail de ho tro danh gia tac dong |
| Dang ky xu ly du lieu voi Bo Cong an (A05) | Luu tru thong tin xu ly du lieu (data processing records) trong audit log |
| Thong bao vi pham du lieu trong 72 gio | Audit log phat hien bat thuong, tich hop workflow thong bao vi pham (Module 16) |
| Dong y rik rang cho tung muc dich xu ly | Quan ly consent theo vai tro truy cap du lieu |

### 8.3 Nghi dinh 53/2022/ND-CP (Luu tru du lieu noi dia)

| Yeu cau | Module 10 dap ung |
|---------|-------------------|
| Du lieu benh nhan Viet Nam phai co ban sao tren server tai Viet Nam | Backup luu tru tren server Viet Nam, cau hinh trong backup policy |
| Kiem soat chuyen du lieu xuyen bien gioi | Cau hinh tich hop chi cho phep API ket noi trong nuoc hoac co DPIA |

### 8.4 Luat An ninh mang 2018

| Yeu cau | Module 10 dap ung |
|---------|-------------------|
| Luu tru du lieu trong nuoc | Database-per-tenant tren server Viet Nam |
| Kiem soat truy cap | RBAC + MFA qua Keycloak |
| Ghi nhat ky truy cap | Audit log bat bien |

### 8.5 HIPAA Compliance (Tham chieu cho khach hang quoc te)

| Yeu cau | Module 10 dap ung |
|---------|-------------------|
| Access Control (45 CFR 164.312(a)) | RBAC, MFA, session timeout, automatic logoff |
| Audit Controls (45 CFR 164.312(b)) | Immutable audit log, access monitoring |
| Person/Entity Authentication (45 CFR 164.312(d)) | Keycloak authentication, MFA |
| Unique User Identification (45 CFR 164.312(a)(2)(i)) | UUID per user, khong chia se tai khoan |
| Emergency Access (45 CFR 164.312(a)(2)(ii)) | Break-the-glass mechanism (BRL-10.09) |
| Workforce Security (45 CFR 164.308(a)(3)) | User provisioning/de-provisioning, role management |

---

## 9. Acceptance Criteria

### 9.1 Tieu chi nghiem thu tong the Module 10

#### Quan ly nguoi dung (Feature 1)
- [ ] Tao tai khoan moi dong bo thanh cong tren ca Keycloak va tenant database
- [ ] Rollback hoan toan khi mot buoc that bai (Keycloak thanh cong nhung DB loi => xoa user Keycloak)
- [ ] Khoa tai khoan revoke tat ca session dang hoat dong trong vong 5 giay
- [ ] Tim kiem nguoi dung tra ve ket qua trong vong 500ms voi 1000+ users
- [ ] Import 500 nguoi dung tu Excel hoan thanh trong vong 60 giay

#### Quan ly vai tro va quyen (Feature 2-3)
- [ ] 8 built-in roles duoc tao tu dong khi provision tenant moi
- [ ] Thay doi permission cua role co hieu luc cho tat ca user thuoc role do tai request tiep theo (khong can re-login)
- [ ] Permission duoc enforce o ca Frontend (an/hien UI) va Backend (API guard)
- [ ] Mot user co the co nhieu role va permission la UNION cua tat ca roles
- [ ] Khong the xoa built-in role hoac de user khong co role nao

#### Nhat ky he thong (Feature 4)
- [ ] Moi thao tac CREATE/UPDATE/DELETE deu co audit log entry
- [ ] Audit log khong the sua hoac xoa qua bat ky giao dien nao
- [ ] Tim kiem audit log trong 1 trieu entries tra ve ket qua trong vong 2 giay
- [ ] Audit log cho UPDATE action hien thi dung old_value va new_value
- [ ] Xuat bao cao audit log 30 ngay ra PDF trong vong 30 giay

#### Quan ly to chuc va khoa phong (Feature 5-7)
- [ ] Thong tin to chuc hien thi dung tren header don thuoc, phieu ket qua, hoa don
- [ ] Cau truc khoa phong hien thi dung dang cay phan cap
- [ ] Vo hieu hoa khoa phong khong anh huong du lieu lich su
- [ ] Nhan vien co the thuoc nhieu khoa phong

#### Quan ly cau hinh (Feature 8)
- [ ] Thay doi cau hinh co hieu luc ngay lap tuc (sau clear cache)
- [ ] Moi tenant co the override cau hinh ma khong anh huong tenant khac
- [ ] Reset cau hinh ve mac dinh hoat dong dung
- [ ] Lich su thay doi cau hinh duoc luu tru day du

#### Quan ly mau bieu (Feature 9)
- [ ] Mau bieu mac dinh duoc tao tu dong khi provision tenant
- [ ] Placeholder dong duoc thay the dung khi xuat PDF
- [ ] In don thuoc tu mau bieu hien thi dung thong tin to chuc va benh nhan

#### Quan ly danh muc goc (Feature 10)
- [ ] Danh muc ICD-10 tim kiem theo ma va ten tieng Viet trong vong 200ms
- [ ] Danh muc thuoc tim kiem theo ten goc, ten thuong mai, hoat chat trong vong 200ms
- [ ] Danh muc tu tenant khong bi ghi de khi platform cap nhat danh muc goc
- [ ] Import danh muc tu Excel 10,000 records hoan thanh trong vong 120 giay

#### Cau hinh thong bao (Feature 11)
- [ ] Bat/tat tung loai thong bao hoat dong dung
- [ ] Thong bao duoc gui qua Kafka ma khong block API response

#### Cau hinh tich hop (Feature 12)
- [ ] Test Connection kiem tra duoc tinh kha dung cua API ben ngoai
- [ ] Credentials duoc ma hoa truoc khi luu vao database
- [ ] Log moi giao dich tich hop de debug

#### Sao luu du lieu (Feature 13)
- [ ] Backup tu dong chay dung lich hen ma khong anh huong hieu nang he thong
- [ ] Restore tu backup tao ra database giong hoan toan voi thoi diem backup
- [ ] Backup duoc ma hoa AES-256 truoc khi luu

#### Giam sat he thong (Feature 14)
- [ ] Dashboard cap nhat realtime (refresh toi da 30 giay)
- [ ] Canh bao gui trong vong 1 phut khi service down
- [ ] Health check phat hien service khong phan hoi trong vong 30 giay

#### Quan ly giay phep (Feature 15)
- [ ] Khong cho tao user khi dat gioi han license
- [ ] Module khong nam trong license bi an hoan toan tren UI va bi chan tren API
- [ ] Canh bao email duoc gui truoc 30/15/7 ngay khi license sap het han
- [ ] Platform Operator co the thay doi license va hieu luc ngay

### 9.2 Tieu chi phi chuc nang

| Tieu chi | Gia tri muc tieu |
|----------|-----------------|
| API response time (P95) | < 500ms cho CRUD operations |
| Audit log query (P95) | < 2 giay cho 1 trieu entries |
| Permission check overhead | < 5ms (tu Redis cache) |
| Concurrent users per tenant | Theo goi license: Basic 50, Standard 200, Premium 500 |
| System availability | 99.9% uptime (SLA) |
| Backup RTO (Recovery Time Objective) | < 4 gio |
| Backup RPO (Recovery Point Objective) | < 24 gio (backup hang ngay) |
| Audit log retention | 5 nam |
| Data encryption | AES-256 at rest, TLS 1.3 in transit |

---

## 10. Phu luc

### 10.1 Permission Matrix Mac dinh

| Permission | Doctor | Nurse | Pharmacist | Lab Tech | Radiologist | Admin | Manager | Director |
|------------|--------|-------|------------|----------|-------------|-------|---------|----------|
| patient:record:create | X | X | - | - | - | X | X | X |
| patient:record:read | X | X | X | X | X | X | X | X |
| patient:record:update | X | X | - | - | - | X | X | X |
| patient:record:delete | - | - | - | - | - | X | - | X |
| appointment:schedule:create | X | X | - | - | - | X | X | X |
| appointment:schedule:read | X | X | X | X | X | X | X | X |
| clinical:encounter:create | X | X | - | - | - | - | - | - |
| clinical:encounter:read | X | X | X | X | X | X | X | X |
| clinical:encounter:update | X | X | - | - | - | - | - | - |
| prescription:order:create | X | - | - | - | - | - | - | - |
| prescription:order:read | X | X | X | - | - | X | X | X |
| prescription:dispense:create | - | - | X | - | - | - | - | - |
| lab:order:create | X | - | - | - | - | - | - | - |
| lab:result:create | - | - | - | X | - | - | - | - |
| lab:result:read | X | X | - | X | - | X | X | X |
| lab:result:approve | - | - | - | X | - | - | - | - |
| imaging:order:create | X | - | - | - | - | - | - | - |
| imaging:report:create | - | - | - | - | X | - | - | - |
| imaging:report:read | X | X | - | - | X | X | X | X |
| billing:invoice:create | - | - | - | - | - | X | X | X |
| billing:invoice:read | X | X | X | X | X | X | X | X |
| admin:user:manage | - | - | - | - | - | X | - | X |
| admin:role:manage | - | - | - | - | - | X | - | X |
| admin:config:manage | - | - | - | - | - | X | - | X |
| admin:audit:read | - | - | - | - | - | X | X | X |
| admin:org:manage | - | - | - | - | - | X | - | X |
| admin:license:view | - | - | - | - | - | X | X | X |
| report:dashboard:read | X | X | X | X | X | X | X | X |
| report:export:execute | - | - | - | - | - | X | X | X |

### 10.2 Danh sach cau hinh he thong mac dinh

| Category | Key | Default Value | Data Type | Mo ta |
|----------|-----|---------------|-----------|-------|
| general | org.timezone | Asia/Ho_Chi_Minh | STRING | Mui gio |
| general | org.locale | vi-VN | STRING | Ngon ngu mac dinh |
| general | org.date_format | DD/MM/YYYY | STRING | Dinh dang ngay |
| general | org.time_format | HH:mm | STRING | Dinh dang gio |
| appointment | appointment.default_duration_minutes | 15 | NUMBER | Thoi luong kham mac dinh (phut) |
| appointment | appointment.max_slots_per_day | 40 | NUMBER | So slot toi da moi ngay/bac si |
| appointment | appointment.reminder_hours_before | 24 | NUMBER | Nhac hen truoc (gio) |
| appointment | appointment.allow_online_booking | true | BOOLEAN | Cho phep dat lich online |
| clinical | clinical.require_icd_code | true | BOOLEAN | Bat buoc nhap ma ICD |
| clinical | clinical.require_vitals | true | BOOLEAN | Bat buoc nhap sinh hieu |
| clinical | clinical.auto_save_interval_seconds | 30 | NUMBER | Tu dong luu nhap (giay) |
| prescription | prescription.drug_interaction_check | true | BOOLEAN | Bat kiem tra tuong tac thuoc |
| prescription | prescription.allergy_check | true | BOOLEAN | Bat kiem tra di ung |
| prescription | prescription.max_days_supply | 30 | NUMBER | So ngay cap thuoc toi da |
| billing | billing.currency | VND | STRING | Don vi tien te |
| billing | billing.tax_rate | 0 | NUMBER | Thue suat mac dinh (%) |
| billing | billing.auto_calculate_insurance | true | BOOLEAN | Tu dong tinh phan BHYT |
| notification | notification.sms_enabled | false | BOOLEAN | Bat SMS thong bao |
| notification | notification.email_enabled | true | BOOLEAN | Bat email thong bao |
| notification | notification.quiet_hours_start | 22:00 | TIME | Gio bat dau khong gui thong bao |
| notification | notification.quiet_hours_end | 06:00 | TIME | Gio ket thuc khong gui thong bao |
| security | security.session_idle_timeout_minutes | 30 | NUMBER | Thoi gian timeout (phut) |
| security | security.max_failed_logins | 5 | NUMBER | So lan dang nhap that bai toi da |
| security | security.lockout_duration_minutes | 15 | NUMBER | Thoi gian khoa tai khoan (phut) |
| security | security.require_mfa | false | BOOLEAN | Bat buoc MFA |
| security | security.password_min_length | 8 | NUMBER | Do dai mat khau toi thieu |

### 10.3 Goi License

| Thong so | Basic | Standard | Premium |
|----------|-------|----------|---------|
| So user toi da | 20 | 100 | Khong gioi han |
| Concurrent users | 10 | 50 | 200 |
| Modules | Patient, Appointment, Clinical, Prescription, Billing, Admin | Tat ca tru Telemedicine, Mobile | Tat ca 16 modules |
| Storage | 10 GB | 50 GB | 200 GB |
| Backup retention | 7 ngay | 30 ngay | 90 ngay |
| Support | Email (48h) | Email + Chat (24h) | Email + Chat + Phone (4h) |
| SLA Uptime | 99.5% | 99.9% | 99.95% |
| Custom roles | Khong | Co | Co |
| API access | Khong | Read-only | Full |
| Gia tham khao (thang) | 5,000,000 VND | 15,000,000 VND | 40,000,000 VND |

### 10.4 Kafka Event Schema (Admin Events)

```json
// Topic: {tenant_id}.admin.events

// USER_CREATED
{
  "event_type": "USER_CREATED",
  "tenant_id": "uuid",
  "timestamp": "2026-03-17T10:00:00Z",
  "actor_id": "uuid",
  "payload": {
    "user_id": "uuid",
    "email": "bs.nguyen@example.com",
    "roles": ["DOCTOR"],
    "department_ids": ["uuid"]
  }
}

// ROLE_CHANGED
{
  "event_type": "ROLE_CHANGED",
  "tenant_id": "uuid",
  "timestamp": "2026-03-17T10:05:00Z",
  "actor_id": "uuid",
  "payload": {
    "user_id": "uuid",
    "old_roles": ["DOCTOR"],
    "new_roles": ["DOCTOR", "MANAGER"],
    "reason": "Bo nhiem truong khoa"
  }
}

// CONFIG_CHANGED
{
  "event_type": "CONFIG_CHANGED",
  "tenant_id": "uuid",
  "timestamp": "2026-03-17T10:10:00Z",
  "actor_id": "uuid",
  "payload": {
    "key": "appointment.default_duration_minutes",
    "old_value": "15",
    "new_value": "20",
    "category": "appointment"
  }
}

// LICENSE_UPDATED
{
  "event_type": "LICENSE_UPDATED",
  "tenant_id": "uuid",
  "timestamp": "2026-03-17T10:15:00Z",
  "actor_id": "uuid",
  "payload": {
    "old_plan": "BASIC",
    "new_plan": "STANDARD",
    "old_end_date": "2026-06-30",
    "new_end_date": "2027-06-30"
  }
}
```

### 10.5 API Endpoints Tham chieu

| Method | Endpoint | Permission | Mo ta |
|--------|----------|------------|-------|
| GET | /api/v1/admin/users | admin:user:manage | Danh sach nguoi dung |
| POST | /api/v1/admin/users | admin:user:manage | Tao nguoi dung moi |
| GET | /api/v1/admin/users/:id | admin:user:manage | Chi tiet nguoi dung |
| PUT | /api/v1/admin/users/:id | admin:user:manage | Cap nhat nguoi dung |
| PATCH | /api/v1/admin/users/:id/status | admin:user:manage | Khoa/mo khoa tai khoan |
| POST | /api/v1/admin/users/:id/reset-password | admin:user:manage | Dat lai mat khau |
| POST | /api/v1/admin/users/import | admin:user:manage | Import nguoi dung tu Excel |
| GET | /api/v1/admin/roles | admin:role:manage | Danh sach vai tro |
| GET | /api/v1/admin/roles/:id | admin:role:manage | Chi tiet vai tro + permissions |
| PUT | /api/v1/admin/roles/:id/permissions | admin:role:manage | Cap nhat permissions cua role |
| GET | /api/v1/admin/permissions | admin:role:manage | Danh sach tat ca permissions |
| GET | /api/v1/admin/audit-logs | admin:audit:read | Truy van audit log |
| GET | /api/v1/admin/audit-logs/:id | admin:audit:read | Chi tiet audit log entry |
| POST | /api/v1/admin/audit-logs/export | admin:audit:read | Xuat bao cao audit log |
| GET | /api/v1/admin/organization | admin:org:manage | Thong tin to chuc |
| PUT | /api/v1/admin/organization | admin:org:manage | Cap nhat thong tin to chuc |
| POST | /api/v1/admin/organization/logo | admin:org:manage | Upload logo |
| GET | /api/v1/admin/departments | admin:org:manage | Cau truc khoa phong |
| POST | /api/v1/admin/departments | admin:org:manage | Tao khoa phong |
| PUT | /api/v1/admin/departments/:id | admin:org:manage | Cap nhat khoa phong |
| DELETE | /api/v1/admin/departments/:id | admin:org:manage | Vo hieu hoa khoa phong |
| GET | /api/v1/admin/configs | admin:config:manage | Danh sach cau hinh |
| GET | /api/v1/admin/configs/:category | admin:config:manage | Cau hinh theo nhom |
| PUT | /api/v1/admin/configs/:key | admin:config:manage | Cap nhat cau hinh |
| POST | /api/v1/admin/configs/:key/reset | admin:config:manage | Reset cau hinh ve mac dinh |
| GET | /api/v1/admin/templates | admin:config:manage | Danh sach mau bieu |
| GET | /api/v1/admin/templates/:id | admin:config:manage | Chi tiet mau bieu |
| PUT | /api/v1/admin/templates/:id | admin:config:manage | Cap nhat mau bieu |
| GET | /api/v1/admin/master-data/categories | admin:config:manage | Danh muc goc |
| GET | /api/v1/admin/master-data/:category/items | admin:config:manage | Items trong danh muc |
| POST | /api/v1/admin/master-data/:category/items | admin:config:manage | Them item vao danh muc |
| POST | /api/v1/admin/master-data/:category/import | admin:config:manage | Import danh muc tu Excel |
| GET | /api/v1/admin/integrations | admin:config:manage | Danh sach cau hinh tich hop |
| POST | /api/v1/admin/integrations | admin:config:manage | Tao cau hinh tich hop |
| PUT | /api/v1/admin/integrations/:id | admin:config:manage | Cap nhat cau hinh tich hop |
| POST | /api/v1/admin/integrations/:id/test | admin:config:manage | Test ket noi |
| GET | /api/v1/admin/license | admin:license:view | Xem thong tin giay phep |
| GET | /api/v1/admin/monitoring/health | admin:config:manage | Health check tat ca service |
| GET | /api/v1/admin/monitoring/metrics | admin:config:manage | System metrics |
| GET | /api/v1/platform/tenants | platform:tenant:manage | (Platform only) Danh sach tenant |
| POST | /api/v1/platform/tenants | platform:tenant:manage | (Platform only) Tao tenant moi |
| PUT | /api/v1/platform/tenants/:id/license | platform:tenant:manage | (Platform only) Cap nhat license |
| POST | /api/v1/platform/backups/:tenant_id | platform:backup:manage | (Platform only) Tao backup |
| POST | /api/v1/platform/backups/:tenant_id/restore | platform:backup:manage | (Platform only) Restore backup |

---

> **Trang thai tai lieu**: Hoan thanh ban dau
> **Ngay tao**: 2026-03-17
> **Tac gia**: BA-EMR Agent
> **Phien ban**: 1.0
> **Phu hop MVP**: 10/15 features (Feature 1-10 trong MVP scope)
> **Can review boi**: Tech Lead, Clinical Advisor, IT Security
