# Module 16: Tuan thu & Bao mat (Compliance & Security)

## Lich su thay doi

| Phien ban | Ngay | Tac gia | Mo ta |
|-----------|------|---------|-------|
| 1.0 | 2026-03-17 | BA-EMR Agent | Tao tai lieu ban dau |

---

## 1. Tong quan Module

### 1.1 Muc dich

Module Tuan thu & Bao mat la module xuyen suot (cross-cutting) cua he thong EMR SaaS multi-tenant, chiu trach nhiem dam bao toan bo he thong tuan thu cac quy dinh phap luat Viet Nam va quoc te ve bao ve du lieu y te, an toan thong tin, va quyen rieng tu cua benh nhan. Module nay cung cap cac co che ky thuat va quy trinh nghiep vu de bao ve thong tin suc khoe duoc bao ve (PHI - Protected Health Information) trong moi truong multi-tenant, noi moi tenant (benh vien/phong kham) duoc cach ly hoan toan ve du lieu nhung chia se chung ha tang ky thuat.

Trong boi canh EMR SaaS, module nay dac biet quan trong vi:
- Du lieu y te thuoc nhom **du lieu ca nhan nhay cam** theo Nghi dinh 13/2023/ND-CP (PDPD)
- Yeu cau **luu tru du lieu noi dia** bat buoc theo Nghi dinh 53/2022/ND-CP
- Yeu cau **ho so benh an dien tu** phai dam bao tinh toan ven, xac thuc, bao mat theo Thong tu 46/2018/TT-BYT va Thong tu 13/2025/TT-BYT
- Yeu cau tuan thu **QCVN 01:2025/BYT** ve cau truc thong diep du lieu trao doi voi CSDL quoc gia ve benh an dien tu
- Multi-tenant isolation phai dam bao **tuyet doi khong ro ri du lieu** giua cac tenant

### 1.2 Pham vi

- **Trong pham vi**: Kiem soat truy cap (RBAC), xac thuc da yeu to (MFA), ma hoa du lieu (at-rest va in-transit), nhat ky bat bien (immutable audit trail), quan ly dong thuan (consent), chinh sach luu tru du lieu, an danh hoa/gia danh hoa, thong bao vi pham, DPIA, dashboard tuan thu, bao cao tuan thu, xu ly yeu cau truy cap du lieu, quy trinh xoa du lieu, luu tru noi dia, quan ly phien, IP whitelist/blacklist, nhat ky su co bao mat, theo doi pentest
- **Ngoai pham vi**: Quan ly nguoi dung va vai tro (Module 10), firewall va network security (DevOps/Infra), physical security cua data center, bao mat ung dung mobile (Module 12)

### 1.3 Stakeholders

| Stakeholder | Vai tro | Muc do quan tam | Anh huong | Moi quan tam chinh |
|-------------|---------|-----------------|-----------|---------------------|
| Giam doc benh vien | Sponsor | Cao | Cao | Tuan thu phap luat, tranh rui ro phap ly |
| IT Manager / CISO | Technical Lead | Cao | Cao | Bao mat ky thuat, audit, incident response |
| Bac si dieu tri | End User | Trung binh | Cao | Truy cap nhanh du lieu, khong bi chan boi security |
| Dieu duong | End User | Trung binh | Trung binh | Dang nhap don gian, session khong het han qua nhanh |
| Admin benh vien | Tenant Admin | Cao | Cao | Quan ly quyen, xem audit log, bao cao tuan thu |
| Platform Operator | Super Admin | Cao | Cao | Multi-tenant isolation, data localization, compliance |
| Can bo phap che | Advisor | Cao | Trung binh | Dam bao tuan thu ND 13/2023, TT 46/2018, GDPR |
| Benh nhan | Data Subject | Cao | Thap | Quyen truy cap, xoa, di chuyen du lieu ca nhan |
| Co quan quan ly (Bo Y te, Bo Cong an A05) | Regulator | Cao | Cao | Kiem tra tuan thu, bao cao vi pham |

### 1.4 So luong tinh nang

- **Tong**: 20 tinh nang
- **MVP (Phase 0-3)**: 14 tinh nang
- **Post-MVP**: 6 tinh nang

### 1.5 Phan loai MVP vs Post-MVP

| Phan loai | So TT tinh nang | So luong |
|-----------|-----------------|----------|
| **MVP - Must Have** | #1, #2, #3, #4, #5, #6, #7, #10, #16, #17 | 10 |
| **MVP - Should Have** | #11, #12, #18, #19 | 4 |
| **Post-MVP** | #8, #9, #13, #14, #15, #20 | 6 |

### 1.6 Khung phap ly ap dung

| Quy dinh | Pham vi | Yeu cau chinh lien quan Module 16 |
|----------|---------|-------------------------------------|
| ND 13/2023/ND-CP (PDPD) | Bao ve du lieu ca nhan | DPIA bat buoc, dong thuan rieng biet, thong bao vi pham 72h, dang ky xu ly du lieu voi A05 |
| ND 53/2022/ND-CP | Luu tru du lieu noi dia | Du lieu benh nhan VN phai co ban sao tren server tai VN |
| TT 46/2018/TT-BYT | Ho so benh an dien tu | Chu ky so, luu tru toi thieu (noi tru 20 nam, ngoai tru 10 nam), tinh toan ven |
| TT 13/2025/TT-BYT | Huong dan trien khai HSBA-DT | Yeu cau ky thuat ve bao mat, xac thuc, audit trail |
| QCVN 01:2025/BYT | Cau truc thong diep HSBA-DT | Chuan du lieu trao doi voi CSDL quoc gia |
| Luat An ninh mang 2018 | An ninh mang | Luu tru du lieu trong nuoc, kiem soat du lieu xuyen bien gioi |
| Luat ATTT mang 2015 | An toan thong tin | Khung phap ly bao ve thong tin ca nhan |
| HIPAA (tham chieu) | Bao ve PHI | Privacy Rule, Security Rule, 18 PHI identifiers |
| ISO 27001:2022 | Quan ly ATTT | ISMS framework |
| ISO 27701:2019 | Quan ly quyen rieng tu | PII controller/processor |
| GDPR (tham chieu) | Bao ve du lieu EU | Ap dung neu xu ly du lieu cong dan EU |

---

## 2. Yeu cau Nghiep vu Chi tiet (Business Requirements)

### BR-16.01: Kiem soat truy cap - RBAC (Feature #1)

| ID | Yeu cau | Do uu tien | MVP |
|----|---------|------------|-----|
| BR-16.01.01 | He thong phai su dung mo hinh RBAC (Role-Based Access Control) voi 8 vai tro mac dinh: Doctor, Nurse, Pharmacist, Lab Tech, Radiologist, Admin, Manager, Director | Must Have | Co |
| BR-16.01.02 | Moi vai tro duoc dinh nghia trong Keycloak realm cua tenant va mapping voi permission set trong ung dung | Must Have | Co |
| BR-16.01.03 | Permission duoc dinh nghia theo format `module:resource:action` (vi du: `patient:record:read`, `clinical:prescription:create`) | Must Have | Co |
| BR-16.01.04 | He thong phai enforce permission o ca 2 tang: Frontend (an/hien UI) va Backend (API guard middleware) | Must Have | Co |
| BR-16.01.05 | Moi API endpoint phai co auth guard (Keycloak JWT) va tenant guard (kiem tra tenant_id trong token khop voi database dang truy cap) | Must Have | Co |
| BR-16.01.06 | Trong kien truc database-per-tenant, connection string phai duoc resolve tu tenant_id trong JWT — khong bao gio cho phep truy cap cheo database | Must Have | Co |
| BR-16.01.07 | Permission cache luu trong Redis voi TTL cau hinh duoc (mac dinh 5 phut), invalidate khi co thay doi role/permission | Must Have | Co |
| BR-16.01.08 | He thong phai ho tro row-level security: bac si chi xem benh nhan cua minh (cau hinh duoc boi Tenant Admin) | Should Have | Khong |
| BR-16.01.09 | He thong phai ho tro department-level access: nhan vien chi truy cap du lieu trong khoa cua minh | Should Have | Khong |
| BR-16.01.10 | Break-glass access: trong truong hop cap cuu, bac si co the truy cap ho so benh nhan ngoai pham vi voi ly do bat buoc va audit log dac biet | Must Have | Co |

### BR-16.02: Xac thuc da yeu to - MFA (Feature #2)

| ID | Yeu cau | Do uu tien | MVP |
|----|---------|------------|-----|
| BR-16.02.01 | He thong phai bat buoc MFA cho tat ca nguoi dung khi truy cap du lieu benh nhan (PHI) | Must Have | Co |
| BR-16.02.02 | Ho tro cac phuong thuc MFA: TOTP (Google Authenticator, Authy), SMS OTP, Email OTP | Must Have | Co |
| BR-16.02.03 | MFA duoc cau hinh va enforce thong qua Keycloak Authentication Flow cua tung tenant realm | Must Have | Co |
| BR-16.02.04 | Tenant Admin co the cau hinh chinh sach MFA: bat buoc cho tat ca / chi cho role nhat dinh / chi khi truy cap tu IP la | Must Have | Co |
| BR-16.02.05 | He thong phai ho tro recovery codes (1 lan su dung) khi nguoi dung mat thiet bi MFA | Must Have | Co |
| BR-16.02.06 | Sau N lan nhap MFA sai lien tiep (mac dinh 5), tai khoan bi tam khoa 30 phut | Must Have | Co |
| BR-16.02.07 | He thong phai ho tro WebAuthn/FIDO2 (khoa bao mat vat ly) nhu phuong thuc MFA bo sung | Could Have | Khong |

### BR-16.03: Ma hoa du lieu luu tru - AES-256 (Feature #3)

| ID | Yeu cau | Do uu tien | MVP |
|----|---------|------------|-----|
| BR-16.03.01 | Tat ca truong du lieu PHI phai duoc ma hoa tai tang ung dung (application-level encryption) truoc khi luu vao PostgreSQL | Must Have | Co |
| BR-16.03.02 | Thuat toan ma hoa: AES-256-GCM (Galois/Counter Mode) dam bao ca confidentiality va integrity | Must Have | Co |
| BR-16.03.03 | Cac truong PHI can ma hoa bao gom: ho_ten, cccd, so_dien_thoai, email, dia_chi, chan_doan, don_thuoc, ket_qua_xet_nghiem, ghi_chu_lam_sang | Must Have | Co |
| BR-16.03.04 | Column chua du lieu ma hoa phai co suffix `_encrypted` trong database schema (vi du: `ho_ten_encrypted`) | Must Have | Co |
| BR-16.03.05 | Key management: su dung Encryption Key Hierarchy — Master Key (HSM/Vault) > Tenant Key (per-tenant) > Data Encryption Key (per-record rotation) | Must Have | Co |
| BR-16.03.06 | Master Key duoc luu tru trong HashiCorp Vault hoac AWS KMS, khong bao gio luu trong source code hoac database | Must Have | Co |
| BR-16.03.07 | Moi tenant co Tenant Encryption Key (TEK) rieng, dam bao du lieu cua tenant nay khong the giai ma bang key cua tenant khac | Must Have | Co |
| BR-16.03.08 | Ho tro key rotation: khi rotate TEK, du lieu cu van doc duoc bang key cu, du lieu moi duoc ma hoa bang key moi | Must Have | Co |
| BR-16.03.09 | PostgreSQL Transparent Data Encryption (TDE) duoc bat o muc database nhu lop bao ve bo sung | Should Have | Co |
| BR-16.03.10 | Backup database phai duoc ma hoa AES-256 truoc khi luu tru | Must Have | Co |

### BR-16.04: Ma hoa du lieu truyen tai - TLS 1.3 (Feature #4)

| ID | Yeu cau | Do uu tien | MVP |
|----|---------|------------|-----|
| BR-16.04.01 | Tat ca giao tiep giua client (browser/app) va server phai su dung TLS 1.3 tro len | Must Have | Co |
| BR-16.04.02 | TLS 1.0 va 1.1 phai bi vo hieu hoa hoan toan; TLS 1.2 chi duoc chap nhan voi cipher suite manh | Must Have | Co |
| BR-16.04.03 | Giao tiep giua cac microservice noi bo (gRPC, Kafka, Redis, PostgreSQL) phai su dung mTLS (mutual TLS) | Must Have | Co |
| BR-16.04.04 | HTTP Strict Transport Security (HSTS) header phai duoc cau hinh voi max-age toi thieu 1 nam | Must Have | Co |
| BR-16.04.05 | SSL certificate phai duoc tu dong renew (Let's Encrypt hoac CA noi bo) voi canh bao truoc 30 ngay khi het han | Must Have | Co |
| BR-16.04.06 | Certificate pinning cho mobile app (Module 12) de ngan chan man-in-the-middle attack | Should Have | Khong |

### BR-16.05: Nhat ky bat bien - Immutable Audit Trail (Feature #5)

| ID | Yeu cau | Do uu tien | MVP |
|----|---------|------------|-----|
| BR-16.05.01 | Moi thao tac tren du lieu lam sang phai duoc ghi nhat ky bat bien voi thong tin: who (user_id, role, tenant_id), what (action, resource, resource_id), when (timestamp UTC), where (IP, user_agent), before_value, after_value | Must Have | Co |
| BR-16.05.02 | Audit log phai su dung co che **hash-chaining**: moi entry chua hash cua entry truoc do, tao chuoi lien ket khong the sua doi ma khong bi phat hien | Must Have | Co |
| BR-16.05.03 | Thuat toan hash: SHA-256. Moi audit entry co truong `previous_hash` va `current_hash = SHA256(previous_hash + entry_data)` | Must Have | Co |
| BR-16.05.04 | Audit log duoc luu vao bang rieng `audit_logs` trong database cua tenant, voi cot `is_deleted = false` (khong bao gio duoc dat thanh true) | Must Have | Co |
| BR-16.05.05 | Database user cua ung dung chi co quyen INSERT tren bang audit_logs — khong co UPDATE hoac DELETE | Must Have | Co |
| BR-16.05.06 | Audit log phai duoc dong bo vao Elasticsearch de ho tro truy van nhanh voi volume lon (>1 trieu entries/tenant/nam) | Must Have | Co |
| BR-16.05.07 | He thong phai cung cap API va UI de tim kiem, loc audit log theo: nguoi dung, hanh dong, module, thoi gian, doi tuong, muc do nghiem trong | Must Have | Co |
| BR-16.05.08 | Audit log cho du lieu lam sang (benh an, don thuoc, ket qua XN) phai luu tru **toi thieu 20 nam** (theo TT 46/2018 — thoi han luu tru benh an noi tru) | Must Have | Co |
| BR-16.05.09 | Audit log cho du lieu hanh chinh (thay doi cau hinh, quan ly user) phai luu tru **toi thieu 5 nam** | Must Have | Co |
| BR-16.05.10 | He thong phai co scheduled job kiem tra tinh toan ven cua chuoi hash dinh ky (hang ngay) va canh bao neu phat hien bat thuong | Must Have | Co |
| BR-16.05.11 | Ho tro xuat audit log ra PDF/Excel cho muc dich kiem tra boi co quan quan ly | Should Have | Co |
| BR-16.05.12 | Moi su kien audit phai duoc phan loai muc do: INFO, WARNING, CRITICAL de ho tro loc va canh bao | Must Have | Co |

### BR-16.06: Quan ly dong thuan - Consent Management (Feature #6)

| ID | Yeu cau | Do uu tien | MVP |
|----|---------|------------|-----|
| BR-16.06.01 | He thong phai thu thap dong thuan (consent) rieng biet cho tung muc dich xu ly du lieu y te, theo Dieu 11 ND 13/2023/ND-CP | Must Have | Co |
| BR-16.06.02 | Cac loai consent bat buoc: (1) Dong thuan dieu tri, (2) Dong thuan chia se du lieu voi ben thu ba, (3) Dong thuan su dung du lieu cho nghien cuu, (4) Dong thuan nhan thong bao marketing/suc khoe | Must Have | Co |
| BR-16.06.03 | Moi consent record phai luu: benh_nhan_id, loai_consent, noi_dung, ngay_dong_thuan, phuong_thuc (chu ky giay/chu ky so/tick online), nguoi_chung_kien, trang_thai | Must Have | Co |
| BR-16.06.04 | Benh nhan co quyen rut lai dong thuan bat ky luc nao; he thong phai ghi nhan ngay rut va ly do | Must Have | Co |
| BR-16.06.05 | Khi benh nhan rut dong thuan chia se du lieu, he thong phai tu dong ngung chia se voi ben thu ba lien quan | Must Have | Co |
| BR-16.06.06 | Consent form phai ho tro chu ky so (theo TT 46/2018) va chu ky dien tu tren man hinh cam ung | Must Have | Co |
| BR-16.06.07 | He thong phai hien thi canh bao khi nhan vien y te truy cap du lieu ma benh nhan chua dong thuan cho muc dich do | Must Have | Co |
| BR-16.06.08 | Dashboard consent cho Admin: thong ke ty le dong thuan theo loai, danh sach benh nhan chua ky, consent sap het han | Should Have | Khong |

### BR-16.07: Chinh sach luu tru du lieu - Data Retention (Feature #7)

| ID | Yeu cau | Do uu tien | MVP |
|----|---------|------------|-----|
| BR-16.07.01 | He thong phai ap dung chinh sach luu tru du lieu theo quy dinh TT 46/2018/TT-BYT: **Benh an noi tru: 20 nam**, **Benh an ngoai tru: 10 nam**, tinh tu ngay benh nhan ra vien hoac ket thuc dieu tri | Must Have | Co |
| BR-16.07.02 | Du lieu lam sang trong thoi han luu tru khong duoc xoa (hard delete) duoi bat ky hinh thuc nao | Must Have | Co |
| BR-16.07.03 | Sau khi het thoi han luu tru, he thong phai chuyen du lieu sang trang thai "Archive" va luu tru tren he thong cold storage (chi doc) | Must Have | Co |
| BR-16.07.04 | Tenant Admin co the cau hinh thoi han luu tru lon hon quy dinh toi thieu (vi du: 30 nam cho noi tru) nhung khong duoc nho hon | Must Have | Co |
| BR-16.07.05 | He thong phai co scheduled job kiem tra va canh bao khi du lieu sap den han archive (truoc 6 thang) | Should Have | Co |
| BR-16.07.06 | Chinh sach luu tru phai ap dung cho ca audit log: audit lam sang 20 nam, audit hanh chinh 5 nam | Must Have | Co |
| BR-16.07.07 | Quy trinh archive phai dam bao du lieu van co the truy xuat duoc khi co yeu cau phap ly hoac kiem tra | Must Have | Co |
| BR-16.07.08 | Backup data cung phai tuan thu chinh sach retention tuong tu du lieu goc | Must Have | Co |

### BR-16.08: An danh hoa du lieu - De-identification (Feature #8)

| ID | Yeu cau | Do uu tien | MVP |
|----|---------|------------|-----|
| BR-16.08.01 | He thong phai cung cap chuc nang an danh hoa du lieu benh nhan cho muc dich nghien cuu va thong ke | Should Have | Khong |
| BR-16.08.02 | An danh hoa phai loai bo tat ca 18 PHI identifiers theo chuan HIPAA Safe Harbor: ho ten, dia chi (duoi cap tinh), ngay (duoi cap nam), SDT, fax, email, SSN/CCCD, ma benh nhan, ma bao hiem, so tai khoan, so bang lai, bien so xe, device ID, URL, IP, anh, sinh trac hoc, ma dinh danh duy nhat | Should Have | Khong |
| BR-16.08.03 | He thong phai ho tro 2 phuong phap: Safe Harbor (loai bo truc tiep) va Expert Determination (danh gia thong ke) | Could Have | Khong |
| BR-16.08.04 | Du lieu sau an danh hoa phai duoc luu vao dataset rieng, khong ghi de du lieu goc | Should Have | Khong |
| BR-16.08.05 | Chi vai tro Director va Admin co quyen thuc hien an danh hoa | Should Have | Khong |

### BR-16.09: Gia danh hoa du lieu - Pseudonymization (Feature #9)

| ID | Yeu cau | Do uu tien | MVP |
|----|---------|------------|-----|
| BR-16.09.01 | He thong phai ho tro gia danh hoa (pseudonymization) du lieu benh nhan cho muc dich phan tich noi bo | Should Have | Khong |
| BR-16.09.02 | Gia danh hoa thay the cac truong dinh danh bang ma gia danh (pseudonym) co the dao nguoc boi nguoi co quyen | Should Have | Khong |
| BR-16.09.03 | Bang anh xa (mapping table) giua du lieu goc va pseudonym phai duoc luu tru rieng biet va ma hoa AES-256 | Should Have | Khong |
| BR-16.09.04 | Chi CISO/IT Manager co quyen truy cap bang anh xa de-pseudonymize | Should Have | Khong |

### BR-16.10: Quy trinh thong bao vi pham - Breach Notification 72h (Feature #10)

| ID | Yeu cau | Do uu tien | MVP |
|----|---------|------------|-----|
| BR-16.10.01 | He thong phai cung cap workflow thong bao vi pham du lieu theo quy dinh ND 13/2023/ND-CP: **thong bao cho co quan chuc nang (Bo Cong an A05) trong vong 72 gio** ke tu khi phat hien vi pham | Must Have | Co |
| BR-16.10.02 | Workflow gom cac buoc: (1) Phat hien su co > (2) Danh gia muc do > (3) Ngam chan > (4) Thong bao noi bo > (5) Thong bao co quan (72h) > (6) Thong bao benh nhan bi anh huong > (7) Khac phuc > (8) Bao cao tong ket | Must Have | Co |
| BR-16.10.03 | Moi su co vi pham phai duoc ghi nhan voi thong tin: thoi gian phat hien, loai vi pham, so benh nhan bi anh huong, loai du lieu bi lo, nguyen nhan, bien phap xu ly | Must Have | Co |
| BR-16.10.04 | He thong phai tu dong gui canh bao (email + SMS + in-app) cho CISO, IT Manager, va Giam doc khi co su co bao mat muc CRITICAL | Must Have | Co |
| BR-16.10.05 | He thong phai cung cap template bao cao vi pham theo mau cua Bo Cong an A05 va Bo Y te | Must Have | Co |
| BR-16.10.06 | Timer 72h phai duoc hien thi tren dashboard voi countdown va canh bao khi con 24h, 12h, 6h | Must Have | Co |
| BR-16.10.07 | Toan bo quy trinh xu ly su co phai duoc ghi audit log bat bien | Must Have | Co |
| BR-16.10.08 | He thong phai luu tru lich su tat ca su co vi pham va bao cao lien quan toi thieu 5 nam | Must Have | Co |

### BR-16.11: Danh gia tac dong DPIA (Feature #11)

| ID | Yeu cau | Do uu tien | MVP |
|----|---------|------------|-----|
| BR-16.11.01 | He thong phai cung cap cong cu ho tro thuc hien Data Protection Impact Assessment (DPIA) theo Dieu 24 ND 13/2023/ND-CP | Should Have | Co |
| BR-16.11.02 | DPIA phai duoc thuc hien truoc khi trien khai bat ky tinh nang moi nao xu ly du lieu benh nhan | Should Have | Co |
| BR-16.11.03 | Moi DPIA record gom: ten hoat dong xu ly, muc dich, loai du lieu, doi tuong bi anh huong, rui ro nhan dien, bien phap giam thieu, ket luan, nguoi phe duyet, ngay | Should Have | Co |
| BR-16.11.04 | He thong phai cung cap template DPIA voi checklist rui ro san, cho phep danh gia va cham diem rui ro | Should Have | Co |
| BR-16.11.05 | DPIA phai duoc review va phe duyet boi DPO (Data Protection Officer) hoac Giam doc truoc khi tinh nang go-live | Should Have | Co |
| BR-16.11.06 | He thong phai luu tru lich su tat ca DPIA da thuc hien de xuat trinh khi co quan quan ly kiem tra | Should Have | Co |

### BR-16.12: Dashboard tuan thu (Feature #12)

| ID | Yeu cau | Do uu tien | MVP |
|----|---------|------------|-----|
| BR-16.12.01 | He thong phai cung cap dashboard tong quan trang thai tuan thu cua tenant voi cac chi so: ty le MFA enabled, ty le consent da thu thap, so su co bao mat, trang thai DPIA, trang thai data retention | Should Have | Co |
| BR-16.12.02 | Dashboard hien thi Compliance Score (0-100%) duoc tinh tu cac tieu chi: RBAC enforcement, MFA coverage, encryption status, audit log integrity, consent coverage, data retention compliance | Should Have | Co |
| BR-16.12.03 | Dashboard phai canh bao cac hang muc khong dat tuan thu (non-compliant) voi muc do: Critical, Warning, Info | Should Have | Co |
| BR-16.12.04 | Platform Operator co dashboard rieng hien thi trang thai tuan thu cua tat ca tenant | Should Have | Co |
| BR-16.12.05 | Du lieu dashboard duoc cap nhat realtime thong qua Kafka event stream | Should Have | Co |

### BR-16.13: Tao bao cao tuan thu (Feature #13)

| ID | Yeu cau | Do uu tien | MVP |
|----|---------|------------|-----|
| BR-16.13.01 | He thong phai cho phep tao bao cao tuan thu dinh ky (hang thang/quy/nam) gui co quan quan ly | Could Have | Khong |
| BR-16.13.02 | Bao cao bao gom: tong hop su co bao mat, thong ke truy cap, trang thai ma hoa, ket qua DPIA, tinh hinh consent, thong ke audit log | Could Have | Khong |
| BR-16.13.03 | Ho tro xuat bao cao ra PDF voi template theo mau cua Bo Y te va Bo Cong an | Could Have | Khong |
| BR-16.13.04 | He thong phai ho tro tu dong gui bao cao dinh ky qua email cho stakeholder duoc chi dinh | Could Have | Khong |

### BR-16.14: Xu ly yeu cau truy cap du lieu - Data Access Request (Feature #14)

| ID | Yeu cau | Do uu tien | MVP |
|----|---------|------------|-----|
| BR-16.14.01 | He thong phai cung cap workflow xu ly yeu cau truy cap du lieu ca nhan cua benh nhan (Data Subject Access Request - DSAR) theo Dieu 9 ND 13/2023 | Could Have | Khong |
| BR-16.14.02 | Benh nhan co the gui yeu cau qua Patient Portal hoac truc tiep tai quay | Could Have | Khong |
| BR-16.14.03 | Workflow: (1) Tiep nhan yeu cau > (2) Xac minh danh tinh > (3) Thu thap du lieu > (4) Kiem tra va redact thong tin nhay cam cua nguoi khac > (5) Xuat du lieu > (6) Giao cho benh nhan | Could Have | Khong |
| BR-16.14.04 | Thoi han xu ly: toi da 72 gio ke tu khi nhan yeu cau hop le | Could Have | Khong |
| BR-16.14.05 | Du lieu xuat cho benh nhan phai theo dinh dang doc duoc: PDF tong hop + FHIR Bundle (JSON) cho du lieu co cau truc | Could Have | Khong |

### BR-16.15: Quy trinh xoa du lieu - Right to Erasure (Feature #15)

| ID | Yeu cau | Do uu tien | MVP |
|----|---------|------------|-----|
| BR-16.15.01 | He thong phai ho tro quy trinh xoa du lieu ca nhan (Right to Erasure) theo yeu cau cua benh nhan, voi cac rang buoc phap ly | Could Have | Khong |
| BR-16.15.02 | Du lieu lam sang (benh an, don thuoc, ket qua XN) **KHONG duoc xoa** trong thoi han luu tru phap ly (noi tru 20 nam, ngoai tru 10 nam) theo TT 46/2018 | Must Have | Co |
| BR-16.15.03 | Chi du lieu khong thuoc nghia vu luu tru phap ly moi duoc xoa: thong tin marketing consent, lich su tim kiem, preferences, dang nhap portal | Could Have | Khong |
| BR-16.15.04 | Workflow: (1) Tiep nhan yeu cau > (2) Danh gia pham vi du lieu co the xoa > (3) Thong bao cho benh nhan ve du lieu khong the xoa (va ly do phap ly) > (4) Thuc hien xoa > (5) Xac nhan cho benh nhan | Could Have | Khong |
| BR-16.15.05 | Toan bo quy trinh phai duoc ghi audit log bat bien | Could Have | Khong |

### BR-16.16: Luu tru du lieu noi dia - Data Localization (Feature #16)

| ID | Yeu cau | Do uu tien | MVP |
|----|---------|------------|-----|
| BR-16.16.01 | Tat ca du lieu benh nhan Viet Nam (PHI + PII) phai duoc luu tru tren server dat tai Viet Nam, theo ND 53/2022/ND-CP va Luat An ninh mang 2018 | Must Have | Co |
| BR-16.16.02 | PostgreSQL primary database va tat ca replica phai dat tai data center trong nuoc (Viettel IDC, VNPT, FPT, hoac AWS/Azure region ap-southeast-1 voi server tai VN) | Must Have | Co |
| BR-16.16.03 | Backup data phai duoc luu tru tai data center trong nuoc | Must Have | Co |
| BR-16.16.04 | Elasticsearch index chua du lieu benh nhan phai dat tren server trong nuoc | Must Have | Co |
| BR-16.16.05 | Redis cache chua PHI/PII phai dat tren server trong nuoc | Must Have | Co |
| BR-16.16.06 | Kafka broker xu ly message chua du lieu benh nhan phai dat trong nuoc | Must Have | Co |
| BR-16.16.07 | He thong phai co co che kiem tra va canh bao neu phat hien du lieu bi chuyen ra ngoai lanh tho VN | Must Have | Co |
| BR-16.16.08 | Neu co nhu cau chuyen du lieu ra nuoc ngoai (vi du: benh nhan nuoc ngoai yeu cau chuyen ho so), phai co dong thuan rieng biet va thuc hien theo ASEAN MCCs | Should Have | Khong |

### BR-16.17: Quan ly phien & timeout - Session Management (Feature #17)

| ID | Yeu cau | Do uu tien | MVP |
|----|---------|------------|-----|
| BR-16.17.01 | Phien dang nhap (session) phai co thoi gian idle timeout cau hinh duoc: mac dinh 30 phut cho web, 60 phut cho mobile | Must Have | Co |
| BR-16.17.02 | Absolute session timeout: mac dinh 12 gio — bat buoc dang nhap lai bat ke hoat dong | Must Have | Co |
| BR-16.17.03 | He thong phai hien thi canh bao 5 phut truoc khi session het han, cho phep nguoi dung gia han | Must Have | Co |
| BR-16.17.04 | Khi session het han, he thong phai tu dong luu nhap (draft) cua nguoi dung truoc khi redirect ve trang dang nhap | Must Have | Co |
| BR-16.17.05 | Mot tai khoan chi duoc dang nhap dong thoi tren toi da N thiet bi (cau hinh duoc, mac dinh 3) | Must Have | Co |
| BR-16.17.06 | Khi vuot qua gioi han thiet bi, session cu nhat bi ket thuc va nguoi dung duoc thong bao | Must Have | Co |
| BR-16.17.07 | Tenant Admin co the ket thuc (force logout) tat ca session cua mot nguoi dung cu the | Must Have | Co |
| BR-16.17.08 | JWT access token co thoi gian song ngan (5 phut), refresh token co thoi gian song dai hon (30 phut), refresh token rotation enabled | Must Have | Co |

### BR-16.18: IP Whitelist/Blacklist (Feature #18)

| ID | Yeu cau | Do uu tien | MVP |
|----|---------|------------|-----|
| BR-16.18.01 | He thong phai cho phep Tenant Admin cau hinh danh sach IP/CIDR duoc phep truy cap (whitelist) | Should Have | Co |
| BR-16.18.02 | He thong phai cho phep Platform Operator cau hinh IP blacklist toan he thong (block IP tan cong) | Should Have | Co |
| BR-16.18.03 | Khi whitelist duoc bat, chi cac IP trong danh sach moi co the truy cap he thong cua tenant do | Should Have | Co |
| BR-16.18.04 | He thong phai ho tro cau hinh theo thoi gian: cho phep IP tam thoi (vi du: bac si lam viec tu xa 1 tuan) | Could Have | Khong |
| BR-16.18.05 | He thong phai ghi audit log khi co truy cap bi chan boi IP policy | Should Have | Co |
| BR-16.18.06 | Automatic blacklist: tu dong block IP sau N lan dang nhap that bai lien tiep (mac dinh 10 lan trong 15 phut) | Should Have | Co |

### BR-16.19: Nhat ky su co bao mat - Security Incident Log (Feature #19)

| ID | Yeu cau | Do uu tien | MVP |
|----|---------|------------|-----|
| BR-16.19.01 | He thong phai ghi nhan tat ca su co bao mat vao nhat ky rieng biet (tach biet voi audit log hoat dong binh thuong) | Should Have | Co |
| BR-16.19.02 | Cac su kien duoc ghi nhan: dang nhap that bai, truy cap bi tu choi, thay doi quyen, break-glass access, IP bi block, MFA that bai, session bat thuong, du lieu bi truy cap ngoai gio | Should Have | Co |
| BR-16.19.03 | Moi su co phai co muc do: LOW (thong tin), MEDIUM (can theo doi), HIGH (can xu ly), CRITICAL (can xu ly ngay) | Should Have | Co |
| BR-16.19.04 | Su co muc CRITICAL phai tu dong tao ticket (hoac tich hop voi he thong ticketing) va gui thong bao cho CISO | Should Have | Co |
| BR-16.19.05 | He thong phai ho tro rule-based detection: phat hien pattern bat thuong (vi du: 1 user truy cap >50 ho so benh nhan trong 1 gio) | Should Have | Co |
| BR-16.19.06 | Dashboard su co bao mat hien thi: so su co theo thoi gian, phan loai theo muc do, top nguoi dung/IP co nhieu su co | Should Have | Co |

### BR-16.20: Theo doi Pentest - Penetration Test Tracking (Feature #20)

| ID | Yeu cau | Do uu tien | MVP |
|----|---------|------------|-----|
| BR-16.20.01 | He thong phai cung cap chuc nang quan ly va theo doi ket qua penetration test | Could Have | Khong |
| BR-16.20.02 | Moi pentest record gom: ngay thuc hien, don vi thuc hien, pham vi, ket qua (so lo hong theo muc do), trang thai khac phuc | Could Have | Khong |
| BR-16.20.03 | Moi lo hong (vulnerability) phai duoc theo doi trang thai: Open > In Progress > Fixed > Verified | Could Have | Khong |
| BR-16.20.04 | He thong phai canh bao khi lo hong muc Critical/High chua duoc khac phuc sau SLA (Critical: 7 ngay, High: 30 ngay, Medium: 90 ngay) | Could Have | Khong |
| BR-16.20.05 | Luu tru lich su tat ca pentest report de phuc vu kiem tra ISO 27001 va co quan quan ly | Could Have | Khong |

---

## 3. User Stories

### US-16.01: Kiem soat truy cap RBAC

**US-16.01.01: Kiem tra quyen truy cap khi goi API**
- **As a** he thong (backend NestJS)
- **I want to** tu dong kiem tra JWT token va permission cua nguoi dung tai moi API endpoint
- **So that** chi nhung nguoi dung co quyen moi truy cap duoc tai nguyen tuong ung

**Acceptance Criteria:**
- [ ] Moi request phai co Authorization header chua JWT token hop le tu Keycloak
- [ ] AuthGuard kiem tra: token chua het han, chu ky hop le, tenant_id trong token khop voi tenant dang truy cap
- [ ] PermissionGuard kiem tra: user co permission can thiet cho endpoint (vi du: `clinical:prescription:create`)
- [ ] Neu thieu quyen, tra ve HTTP 403 voi error code `ERR_FORBIDDEN` va message mo ta quyen can thiet
- [ ] Neu token het han, tra ve HTTP 401 voi error code `ERR_TOKEN_EXPIRED`
- [ ] Ket qua kiem tra permission duoc cache trong Redis (TTL 5 phut)
- [ ] Moi truy cap bi tu choi duoc ghi vao security incident log

**US-16.01.02: Break-glass access cap cuu**
- **As a** Bac si cap cuu
- **I want to** truy cap ho so benh nhan ngoai pham vi binh thuong cua toi trong truong hop cap cuu
- **So that** toi co the cuu song benh nhan khi khong the lien he nguoi co quyen kip thoi

**Acceptance Criteria:**
- [ ] Khi bac si truy cap ho so ngoai pham vi, he thong hien thi dialog yeu cau nhap ly do cap cuu (bat buoc, toi thieu 20 ky tu)
- [ ] Bac si phai xac nhan lai bang MFA truoc khi break-glass access duoc cap
- [ ] He thong cap quyen truy cap tam thoi (mac dinh 4 gio), sau do tu dong thu hoi
- [ ] Audit log ghi nhan voi muc do CRITICAL: bac si, benh nhan, ly do, thoi gian, thoi luong truy cap
- [ ] Thong bao tu dong gui den Truong khoa, Admin, va CISO trong vong 5 phut
- [ ] Bao cao break-glass access duoc tong hop hang tuan de review

### US-16.02: Xac thuc da yeu to MFA

**US-16.02.01: Thiet lap MFA lan dau**
- **As a** Nhan vien y te (nguoi dung moi)
- **I want to** thiet lap xac thuc 2 yeu to cho tai khoan cua toi
- **So that** tai khoan cua toi duoc bao ve an toan hon

**Acceptance Criteria:**
- [ ] Sau khi dang nhap lan dau (hoac khi Admin bat buoc MFA), he thong chuyen den trang thiet lap MFA
- [ ] Nguoi dung chon phuong thuc: TOTP app (hien thi QR code), SMS OTP, hoac Email OTP
- [ ] Voi TOTP: hien thi QR code va secret key de backup, yeu cau nhap ma xac nhan tu app
- [ ] He thong tao 10 recovery codes (1 lan su dung) va yeu cau nguoi dung luu tru an toan
- [ ] Sau khi thiet lap thanh cong, moi lan dang nhap tiep theo deu yeu cau MFA
- [ ] Nguoi dung khong the bo qua buoc thiet lap MFA neu Tenant Admin da bat buoc

**US-16.02.02: Dang nhap voi MFA**
- **As a** Nhan vien y te
- **I want to** dang nhap vao he thong voi ten dang nhap, mat khau, va ma MFA
- **So that** toi co the truy cap EMR mot cach an toan

**Acceptance Criteria:**
- [ ] Sau khi nhap dung ten dang nhap va mat khau, he thong hien thi form nhap ma MFA
- [ ] Nguoi dung nhap ma 6 so tu TOTP app hoac nhan OTP qua SMS/Email
- [ ] Ma TOTP co hieu luc 30 giay, OTP qua SMS/Email co hieu luc 5 phut
- [ ] Sau 5 lan nhap sai MFA, tai khoan bi tam khoa 30 phut
- [ ] Neu mat thiet bi MFA, nguoi dung co the su dung recovery code (moi code chi dung 1 lan)
- [ ] Toan bo quy trinh xac thuc chay tren Keycloak Authentication Flow

### US-16.03: Nhat ky bat bien (Hash-Chained Audit Trail)

**US-16.03.01: Ghi audit log cho thao tac lam sang**
- **As a** He thong
- **I want to** tu dong ghi nhat ky bat bien cho moi thao tac thay doi du lieu lam sang
- **So that** moi thay doi deu co the truy vet va khong the bi gia mao

**Acceptance Criteria:**
- [ ] Khi bat ky du lieu lam sang nao bi thay doi (benh an, don thuoc, ket qua XN, sinh hieu), he thong tu dong tao audit entry
- [ ] Audit entry gom: `id`, `tenant_id`, `user_id`, `user_role`, `action` (CREATE/UPDATE/DELETE), `resource_type`, `resource_id`, `before_value` (JSON), `after_value` (JSON), `ip_address`, `user_agent`, `timestamp` (UTC), `severity`, `previous_hash`, `current_hash`
- [ ] `current_hash = SHA256(previous_hash + id + tenant_id + user_id + action + resource_type + resource_id + timestamp + after_value)`
- [ ] Entry dau tien cua moi tenant co `previous_hash = SHA256("GENESIS_" + tenant_id)`
- [ ] Database user chi co quyen INSERT tren bang `audit_logs` — khong co UPDATE/DELETE
- [ ] Audit entry duoc dong bo async vao Elasticsearch qua Kafka consumer
- [ ] Scheduled job chay hang ngay de verify toan bo chuoi hash cua tung tenant

**US-16.03.02: Tim kiem va xem audit log**
- **As a** Admin benh vien / CISO
- **I want to** tim kiem va xem lich su thay doi du lieu trong he thong
- **So that** toi co the dieu tra su co hoac phuc vu kiem tra

**Acceptance Criteria:**
- [ ] Trang audit log co bo loc: thoi gian (range picker), nguoi dung, vai tro, module, loai hanh dong, doi tuong cu the, muc do
- [ ] Ket qua hien thi dang bang: thoi gian, nguoi dung, hanh dong, doi tuong, IP, muc do
- [ ] Click vao entry hien thi chi tiet: before/after diff (highlight thay doi), hash verification status
- [ ] Ho tro phan trang (50 entries/trang) voi infinite scroll
- [ ] Tim kiem full-text thong qua Elasticsearch
- [ ] Export ket qua tim kiem ra PDF/Excel (gioi han 10,000 entries/lan)
- [ ] Chi vai tro Admin, Manager, Director co quyen xem audit log

### US-16.04: Quan ly dong thuan (Consent)

**US-16.04.01: Thu thap dong thuan benh nhan**
- **As a** Le tan / Dieu duong
- **I want to** thu thap dong thuan cua benh nhan cho cac muc dich xu ly du lieu khac nhau
- **So that** benh vien tuan thu quy dinh ND 13/2023 ve dong thuan xu ly du lieu ca nhan

**Acceptance Criteria:**
- [ ] Khi tao ho so benh nhan moi hoac bat dau luot kham, he thong hien thi danh sach consent form can ky
- [ ] Moi loai consent hien thi rieng biet: (1) Dieu tri, (2) Chia se du lieu, (3) Nghien cuu, (4) Thong bao suc khoe
- [ ] Benh nhan co the dong y tung loai rieng le (khong bat buoc dong y tat ca)
- [ ] Ho tro 2 phuong thuc ky: chu ky so (USB token) va chu ky dien tu tren tablet
- [ ] Consent record luu: benh_nhan_id, loai, noi_dung_version, ngay, phuong_thuc_ky, nguoi_chung_kien, trang_thai
- [ ] He thong hien thi canh bao khi benh nhan tu choi consent dieu tri (van cho phep cap cuu)

**US-16.04.02: Benh nhan rut dong thuan**
- **As a** Benh nhan (qua Patient Portal)
- **I want to** rut lai dong thuan da cap cho benh vien
- **So that** du lieu cua toi khong con duoc su dung cho muc dich toi khong mong muon

**Acceptance Criteria:**
- [ ] Tai Patient Portal, benh nhan xem danh sach consent da cap voi trang thai (Active/Withdrawn)
- [ ] Benh nhan chon consent muon rut va nhap ly do (khong bat buoc)
- [ ] He thong hien thi canh bao ve hau qua (vi du: "Rut dong thuan chia se du lieu se khien bao hiem khong the xu ly claim")
- [ ] Sau khi xac nhan, consent chuyen trang thai "Withdrawn" va he thong ngung xu ly du lieu cho muc dich do
- [ ] Admin nhan thong bao ve viec benh nhan rut dong thuan
- [ ] Audit log ghi nhan hanh dong rut dong thuan

### US-16.05: Thong bao vi pham 72h

**US-16.05.01: Bao cao va xu ly su co vi pham du lieu**
- **As a** IT Manager / CISO
- **I want to** bao cao va theo doi xu ly su co vi pham du lieu theo quy trinh 72h
- **So that** benh vien tuan thu quy dinh thong bao vi pham cua ND 13/2023

**Acceptance Criteria:**
- [ ] Nhan "Bao cao su co moi" voi form: loai vi pham, mo ta, thoi gian phat hien, uoc tinh so benh nhan bi anh huong, loai du lieu bi anh huong, nguyen nhan ban dau
- [ ] He thong tu dong bat dau dem nguoc 72h tu thoi diem bao cao
- [ ] Workflow chuyen trang thai tu dong: Detected > Assessed > Contained > Notified (Internal) > Notified (Authority) > Notified (Patients) > Remediated > Closed
- [ ] Tai moi buoc, nguoi xu ly phai nhap ghi chu va dinh kem tai lieu (neu co)
- [ ] Dashboard hien thi: countdown 72h, trang thai hien tai, nguoi chiu trach nhiem tung buoc
- [ ] Canh bao tu dong khi con 24h, 12h, 6h ma chua thong bao co quan chuc nang
- [ ] He thong cung cap template bao cao vi pham theo mau A05 va Bo Y te, tu dong dien san thong tin tu su co
- [ ] Sau khi dong su co, he thong yeu cau nhap bao cao tong ket (post-incident report)

### US-16.06: Luu tru du lieu noi dia

**US-16.06.01: Dam bao du lieu luu tru trong nuoc**
- **As a** Platform Operator
- **I want to** dam bao tat ca du lieu benh nhan duoc luu tru tren server tai Viet Nam
- **So that** he thong tuan thu ND 53/2022 va Luat An ninh mang 2018

**Acceptance Criteria:**
- [ ] Tat ca PostgreSQL database (primary + replica) dat tai data center trong nuoc
- [ ] Elasticsearch cluster dat tai data center trong nuoc
- [ ] Redis cluster dat tai data center trong nuoc
- [ ] Kafka broker dat tai data center trong nuoc
- [ ] Object storage (S3-compatible) cho file dinh kem dat trong nuoc
- [ ] Backup storage dat trong nuoc
- [ ] He thong monitoring kiem tra va canh bao neu phat hien traffic chua PHI/PII di ra nuoc ngoai
- [ ] Bao cao data localization compliance hang thang cho tung tenant

### US-16.07: Quan ly phien va timeout

**US-16.07.01: Xu ly session timeout an toan**
- **As a** Bac si dang nhap benh an
- **I want to** duoc canh bao truoc khi session het han va du lieu nhap do duoc luu tu dong
- **So that** toi khong mat du lieu dang nhap khi bi logout tu dong

**Acceptance Criteria:**
- [ ] Sau 25 phut khong tuong tac (5 phut truoc idle timeout 30 phut), modal canh bao hien thi
- [ ] Modal hien thi countdown va nut "Gia han phien" (gui silent request gia han session)
- [ ] Neu nguoi dung khong phan hoi trong 5 phut, he thong: (1) Luu draft cua tat ca form dang mo, (2) Revoke token, (3) Redirect ve trang dang nhap
- [ ] Sau khi dang nhap lai, he thong tu dong khoi phuc draft va hien thi thong bao "Phien da het han, du lieu da duoc luu nhap"
- [ ] Absolute timeout 12h: khong cho phep gia han, bat buoc dang nhap lai
- [ ] Moi phien duoc ghi nhan: user, login_time, last_activity, ip, device, logout_reason

---

## 4. Business Rules

### BR-SECURITY: Quy tac bao mat chung

| ID | Quy tac | Ap dung |
|----|---------|---------|
| BRL-16.001 | Tat ca API endpoint phai co AuthGuard + TenantGuard. Khong co endpoint nao duoc phep truy cap ma khong qua xac thuc (tru health check va login endpoint) | Toan he thong |
| BRL-16.002 | Tenant isolation: connection string duoc resolve tu JWT claim `tenant_id` → database `emr_{clinic_slug}`. Khong bao gio hardcode hoac cho phep query parameter quyet dinh database | Toan he thong |
| BRL-16.003 | Moi thay doi du lieu lam sang phai tao audit log entry TRUOC khi commit transaction. Neu ghi audit that bai, transaction phai rollback | Clinical modules |
| BRL-16.004 | Du lieu lam sang chi duoc soft-delete (dat `is_active = false`), khong bao gio hard-delete trong thoi han luu tru phap ly | Clinical modules |
| BRL-16.005 | Mat khau phai dat tieu chi: toi thieu 12 ky tu, chua it nhat 1 chu hoa, 1 chu thuong, 1 so, 1 ky tu dac biet. Kiem tra qua Keycloak Password Policy | Authentication |
| BRL-16.006 | Mat khau phai duoc thay doi moi 90 ngay. He thong canh bao truoc 14 ngay. Khong cho phep su dung lai 12 mat khau gan nhat | Authentication |
| BRL-16.007 | Sau 5 lan dang nhap that bai lien tiep, tai khoan bi tam khoa 30 phut. Sau 15 lan, tai khoan bi khoa vinh vien cho den khi Admin mo lai | Authentication |
| BRL-16.008 | PHI fields duoc ma hoa o tang ung dung (AES-256-GCM) TRUOC khi luu vao database. Key duoc quan ly boi HashiCorp Vault voi per-tenant key isolation | Data encryption |
| BRL-16.009 | Session idle timeout: 30 phut (web), 60 phut (mobile). Absolute timeout: 12 gio. Concurrent device limit: 3 | Session |
| BRL-16.010 | Moi break-glass access phai co ly do >= 20 ky tu, xac thuc MFA, va tu dong thong bao CISO trong 5 phut | Emergency access |

### BR-RETENTION: Quy tac luu tru du lieu

| Loai du lieu | Thoi han luu tru | Can cu phap ly | Hanh dong sau khi het han |
|--------------|-----------------|----------------|--------------------------|
| Benh an noi tru | 20 nam tu ngay ra vien | TT 46/2018/TT-BYT Dieu 7 | Archive sang cold storage |
| Benh an ngoai tru | 10 nam tu ngay ket thuc dieu tri | TT 46/2018/TT-BYT Dieu 7 | Archive sang cold storage |
| Don thuoc dien tu | 10 nam | TT 46/2018 + Luat Duoc | Archive sang cold storage |
| Ket qua xet nghiem | Theo benh an tuong ung (10-20 nam) | TT 46/2018 | Archive cung benh an |
| Hinh anh DICOM | Theo benh an tuong ung (10-20 nam) | TT 46/2018 | Archive sang cold storage |
| Audit log lam sang | 20 nam | TT 46/2018 + ND 13/2023 | Archive sang cold storage |
| Audit log hanh chinh | 5 nam | ISO 27001 best practice | Archive hoac xoa |
| Consent records | Theo benh an tuong ung + 5 nam | ND 13/2023 | Archive |
| Su co bao mat | 5 nam | ND 13/2023 + ISO 27001 | Archive |
| Pentest reports | 3 nam | ISO 27001 | Archive |
| Backup database | 90 ngay (rolling) | Internal policy | Xoa backup cu nhat |
| Session logs | 1 nam | Internal policy | Xoa |

### BR-HASH-CHAIN: Quy tac chuoi hash bat bien

| ID | Quy tac |
|----|---------|
| BRL-16.HC.01 | Moi audit entry phai chua `previous_hash` (hash cua entry ngay truoc trong cung tenant) |
| BRL-16.HC.02 | `current_hash = SHA256(previous_hash \|\| id \|\| tenant_id \|\| user_id \|\| action \|\| resource_type \|\| resource_id \|\| timestamp_utc \|\| SHA256(after_value_json))` |
| BRL-16.HC.03 | Entry dau tien cua moi tenant: `previous_hash = SHA256("GENESIS_" + tenant_id)` |
| BRL-16.HC.04 | Integrity check job chay moi ngay luc 3:00 AM: verify toan bo chuoi hash tu genesis den entry moi nhat |
| BRL-16.HC.05 | Neu phat hien hash khong khop, he thong tao alert muc CRITICAL va thong bao CISO ngay lap tuc |
| BRL-16.HC.06 | Database user cua ung dung: chi co `INSERT` tren bang `audit_logs`. Khong co `UPDATE`, `DELETE`, `TRUNCATE` |
| BRL-16.HC.07 | Superuser database (DBA) cung khong duoc phep modify audit_logs trong production — su dung PostgreSQL Row Security Policy |

---

## 5. Data Requirements

### 5.1 Entity Relationship

```
[Tenant] 1──* [User] 1──* [Session]
[Tenant] 1──* [AuditLog]
[Tenant] 1──* [SecurityIncident]
[Tenant] 1──* [ConsentRecord] *──1 [Patient]
[Tenant] 1──* [BreachIncident] 1──* [BreachNotification]
[Tenant] 1──* [DPIARecord]
[Tenant] 1──* [DataRetentionPolicy]
[Tenant] 1──* [IPAccessRule]
[Tenant] 1──* [PentestReport] 1──* [Vulnerability]
[User] 1──* [AuditLog]
[User] 1──* [SecurityIncident]
[User] 1──* [MFADevice]
[EncryptionKey] *──1 [Tenant]
```

### 5.2 Data Dictionary

#### Bang: `audit_logs`
| Truong | Kieu | Bat buoc | Mo ta |
|--------|------|----------|-------|
| id | UUID | Co | Primary key |
| tenant_id | UUID | Co | FK den tenant |
| user_id | UUID | Co | FK den user thuc hien |
| user_role | varchar(50) | Co | Vai tro tai thoi diem thuc hien |
| action | enum | Co | CREATE, READ, UPDATE, DELETE, LOGIN, LOGOUT, EXPORT, BREAK_GLASS |
| resource_type | varchar(100) | Co | Loai tai nguyen (patient, prescription, lab_result...) |
| resource_id | UUID | Khong | ID cua tai nguyen bi thao tac |
| before_value | jsonb | Khong | Gia tri truoc khi thay doi (null cho CREATE) |
| after_value | jsonb | Khong | Gia tri sau khi thay doi (null cho DELETE) |
| ip_address | inet | Co | Dia chi IP cua nguoi dung |
| user_agent | text | Khong | Thong tin trinh duyet/ung dung |
| timestamp_utc | timestamptz | Co | Thoi diem thuc hien (UTC) |
| severity | enum | Co | INFO, WARNING, CRITICAL |
| previous_hash | varchar(64) | Co | SHA-256 hash cua entry truoc |
| current_hash | varchar(64) | Co | SHA-256 hash cua entry hien tai |
| metadata | jsonb | Khong | Du lieu bo sung (break_glass_reason, session_id...) |

#### Bang: `consent_records`
| Truong | Kieu | Bat buoc | Mo ta |
|--------|------|----------|-------|
| id | UUID | Co | Primary key |
| tenant_id | UUID | Co | FK den tenant |
| patient_id | UUID | Co | FK den benh nhan |
| consent_type | enum | Co | TREATMENT, DATA_SHARING, RESEARCH, MARKETING |
| consent_content_version | varchar(20) | Co | Phien ban noi dung consent |
| granted_at | timestamptz | Co | Ngay dong thuan |
| withdrawn_at | timestamptz | Khong | Ngay rut dong thuan |
| withdrawal_reason | text | Khong | Ly do rut dong thuan |
| signing_method | enum | Co | DIGITAL_SIGNATURE, ELECTRONIC_SIGNATURE, PAPER_SCAN |
| witness_user_id | UUID | Khong | Nhan vien chung kien |
| signature_data | text | Khong | Du lieu chu ky (base64 encoded) |
| status | enum | Co | ACTIVE, WITHDRAWN, EXPIRED |
| expires_at | timestamptz | Khong | Ngay het han (neu co) |

#### Bang: `breach_incidents`
| Truong | Kieu | Bat buoc | Mo ta |
|--------|------|----------|-------|
| id | UUID | Co | Primary key |
| tenant_id | UUID | Co | FK den tenant |
| reported_by | UUID | Co | Nguoi bao cao |
| detected_at | timestamptz | Co | Thoi diem phat hien |
| breach_type | enum | Co | DATA_LEAK, UNAUTHORIZED_ACCESS, SYSTEM_BREACH, RANSOMWARE, PHISHING, OTHER |
| description | text | Co | Mo ta su co |
| affected_patients_count | integer | Khong | So benh nhan bi anh huong |
| affected_data_types | text[] | Co | Loai du lieu bi anh huong |
| root_cause | text | Khong | Nguyen nhan goc |
| status | enum | Co | DETECTED, ASSESSED, CONTAINED, NOTIFIED_INTERNAL, NOTIFIED_AUTHORITY, NOTIFIED_PATIENTS, REMEDIATED, CLOSED |
| authority_notification_deadline | timestamptz | Co | Han thong bao 72h |
| authority_notified_at | timestamptz | Khong | Thoi diem da thong bao A05 |
| remediation_actions | text | Khong | Bien phap khac phuc |
| post_incident_report | text | Khong | Bao cao tong ket |
| closed_at | timestamptz | Khong | Ngay dong su co |

#### Bang: `security_incidents`
| Truong | Kieu | Bat buoc | Mo ta |
|--------|------|----------|-------|
| id | UUID | Co | Primary key |
| tenant_id | UUID | Co | FK den tenant |
| incident_type | enum | Co | LOGIN_FAILED, ACCESS_DENIED, PERMISSION_CHANGE, BREAK_GLASS, IP_BLOCKED, MFA_FAILED, ABNORMAL_ACCESS, BRUTE_FORCE |
| severity | enum | Co | LOW, MEDIUM, HIGH, CRITICAL |
| user_id | UUID | Khong | Nguoi dung lien quan |
| ip_address | inet | Co | Dia chi IP |
| description | text | Co | Mo ta su co |
| timestamp_utc | timestamptz | Co | Thoi diem xay ra |
| resolved | boolean | Co | Da xu ly chua |
| resolved_by | UUID | Khong | Nguoi xu ly |
| resolved_at | timestamptz | Khong | Thoi diem xu ly |

#### Bang: `ip_access_rules`
| Truong | Kieu | Bat buoc | Mo ta |
|--------|------|----------|-------|
| id | UUID | Co | Primary key |
| tenant_id | UUID | Co | FK den tenant |
| rule_type | enum | Co | WHITELIST, BLACKLIST |
| ip_cidr | cidr | Co | Dia chi IP hoac dai IP (CIDR notation) |
| description | varchar(255) | Khong | Mo ta |
| expires_at | timestamptz | Khong | Het han (null = vinh vien) |
| created_by | UUID | Co | Nguoi tao |
| is_active | boolean | Co | Trang thai |

#### Bang: `dpia_records`
| Truong | Kieu | Bat buoc | Mo ta |
|--------|------|----------|-------|
| id | UUID | Co | Primary key |
| tenant_id | UUID | Co | FK den tenant |
| activity_name | varchar(255) | Co | Ten hoat dong xu ly |
| purpose | text | Co | Muc dich xu ly du lieu |
| data_types | text[] | Co | Loai du lieu xu ly |
| affected_subjects | text | Co | Doi tuong bi anh huong |
| risks_identified | jsonb | Co | Danh sach rui ro nhan dien |
| mitigation_measures | jsonb | Co | Bien phap giam thieu |
| risk_score | integer | Co | Diem rui ro (1-100) |
| conclusion | text | Co | Ket luan |
| status | enum | Co | DRAFT, UNDER_REVIEW, APPROVED, REJECTED |
| created_by | UUID | Co | Nguoi tao |
| approved_by | UUID | Khong | Nguoi phe duyet |
| approved_at | timestamptz | Khong | Ngay phe duyet |

#### Bang: `encryption_keys`
| Truong | Kieu | Bat buoc | Mo ta |
|--------|------|----------|-------|
| id | UUID | Co | Primary key |
| tenant_id | UUID | Co | FK den tenant |
| key_type | enum | Co | TENANT_KEY, DATA_KEY |
| key_version | integer | Co | Phien ban key (tang khi rotate) |
| vault_key_ref | varchar(255) | Co | Reference den key trong HashiCorp Vault |
| is_active | boolean | Co | Key dang su dung |
| rotated_at | timestamptz | Khong | Ngay rotate gan nhat |
| created_at | timestamptz | Co | Ngay tao |

---

## 6. Workflow / Process Flow

### 6.1 Authentication & Authorization Flow

```
[User] ---(1) Login (username + password)---> [Frontend Next.js]
[Frontend] ---(2) POST /auth/token---> [Keycloak]
[Keycloak] ---(3) Verify credentials, check MFA policy--->
[Keycloak] ---(4) MFA required? ---> [Frontend shows MFA input]
[User] ---(5) Enter MFA code---> [Frontend]
[Frontend] ---(6) POST /auth/token (with MFA)---> [Keycloak]
[Keycloak] ---(7) Issue JWT (access_token + refresh_token)--->
  JWT payload: { sub, tenant_id, realm_roles, permissions, exp }
[Frontend] ---(8) Store tokens, resolve tenant--->

[Frontend] ---(9) API call + Authorization: Bearer {JWT}---> [NestJS API Gateway]
[API Gateway] ---(10) AuthGuard: verify JWT signature, expiry--->
[API Gateway] ---(11) TenantGuard: extract tenant_id from JWT, resolve DB connection--->
[API Gateway] ---(12) PermissionGuard: check permission from Redis cache--->
[API Gateway] ---(13) Route to microservice---> [Target Service]
[Target Service] ---(14) Execute with tenant-scoped DB connection--->
[Target Service] ---(15) Write audit log (hash-chained)--->
[Target Service] ---(16) Return response---> [API Gateway] ---> [Frontend]
```

### 6.2 Hash-Chained Audit Log Flow

```
[Service] ---(1) Before commit: create audit entry--->

  entry = {
    id: uuid_v7(),
    tenant_id: ctx.tenantId,
    user_id: ctx.userId,
    action: "UPDATE",
    resource_type: "prescription",
    resource_id: "xxx",
    before_value: { ... },
    after_value: { ... },
    timestamp_utc: now(),
    severity: "INFO"
  }

---(2) Get previous_hash from last entry of this tenant--->
  SELECT current_hash FROM audit_logs
  WHERE tenant_id = $1
  ORDER BY timestamp_utc DESC LIMIT 1

---(3) Calculate current_hash--->
  current_hash = SHA256(
    previous_hash || id || tenant_id || user_id ||
    action || resource_type || resource_id ||
    timestamp_utc || SHA256(after_value_json)
  )

---(4) INSERT into audit_logs (append-only)--->

---(5) Publish to Kafka topic "audit.created"--->

[Kafka Consumer] ---(6) Index into Elasticsearch--->

[Daily Job 3:00 AM] ---(7) Verify hash chain integrity--->
  FOR EACH tenant:
    SELECT * FROM audit_logs ORDER BY timestamp_utc ASC
    Verify: entry[n].current_hash == SHA256(entry[n-1].current_hash || ...)
    IF mismatch: CREATE CRITICAL alert
```

### 6.3 Breach Notification 72h Workflow

```
[Phat hien su co] ---(t=0)---> [Tao breach_incident record]
  |                              status = DETECTED
  |                              authority_notification_deadline = t + 72h
  v
[Danh gia muc do] ---(t+2h)---> status = ASSESSED
  |  Xac dinh: so BN bi anh huong, loai du lieu, nguyen nhan
  v
[Ngam chan su co] ---(t+4h)---> status = CONTAINED
  |  Cach ly he thong, block IP, revoke tokens
  v
[Thong bao noi bo] ---(t+6h)---> status = NOTIFIED_INTERNAL
  |  Email/SMS den: CISO, Giam doc, Truong cac khoa lien quan
  v
[Thong bao co quan] ---(t < 72h)---> status = NOTIFIED_AUTHORITY
  |  Gui bao cao theo mau A05 va Bo Y te
  |  Luu tru: authority_notified_at = now()
  v
[Thong bao benh nhan] ----> status = NOTIFIED_PATIENTS
  |  Gui thong bao cho benh nhan bi anh huong qua email/SMS/app
  v
[Khac phuc] ----> status = REMEDIATED
  |  Thuc hien bien phap khac phuc, patch, update policy
  v
[Dong su co] ----> status = CLOSED
  |  Nhap post-incident report, lessons learned
  v
[Countdown alerts]
  Con 24h: Canh bao mau vang cho CISO
  Con 12h: Canh bao mau cam cho CISO + Giam doc
  Con 6h:  Canh bao mau do cho tat ca stakeholder
  Het 72h:  Escalate len Giam doc + Phap che
```

### 6.4 Consent Management Flow

```
[Benh nhan den kham] ---> [Le tan mo ho so]
  |
  v
[He thong kiem tra consent]
  |--- Consent dieu tri: da ky? con hieu luc?
  |--- Consent chia se du lieu: da ky?
  |--- Consent nghien cuu: da ky?
  |
  |--- Neu thieu consent bat buoc (dieu tri):
  |    ---> Hien thi form consent, yeu cau ky
  |    ---> Benh nhan ky (chu ky so / dien tu)
  |    ---> Luu consent_record voi status = ACTIVE
  |
  |--- Neu thieu consent khong bat buoc:
  |    ---> Hien thi de nghi, benh nhan co the tu choi
  |
  v
[Benh nhan bat dau kham binh thuong]

--- Sau nay ---

[Benh nhan vao Patient Portal] ---> [Xem danh sach consent]
  |
  v
[Chon "Rut dong thuan"] ---> [Xac nhan + canh bao hau qua]
  |
  v
[He thong cap nhat consent status = WITHDRAWN]
  ---> Ngung xu ly du lieu cho muc dich do
  ---> Thong bao Admin
  ---> Ghi audit log
```

### 6.5 Data Encryption Flow (Per-Tenant Key Hierarchy)

```
[HashiCorp Vault / AWS KMS]
  |
  +--- Master Key (MK) -- duy nhat, quan ly boi Platform Operator
        |
        +--- Tenant Key (TK_1) -- ma hoa bang MK, luu trong Vault
        |     |
        |     +--- Data Encryption Key (DEK_1_v1) -- ma hoa bang TK_1
        |     +--- Data Encryption Key (DEK_1_v2) -- sau khi rotate
        |
        +--- Tenant Key (TK_2)
        |     |
        |     +--- Data Encryption Key (DEK_2_v1)
        ...

[Write PHI data]
  1. NestJS service nhan du lieu plaintext
  2. Request DEK tu Vault (cached trong memory, TTL 5 phut)
  3. Encrypt: AES-256-GCM(plaintext, DEK) → ciphertext + IV + auth_tag
  4. Luu vao PostgreSQL: column_encrypted = base64(IV || ciphertext || auth_tag)
  5. Luu key_version de biet dung DEK nao

[Read PHI data]
  1. Doc column_encrypted tu PostgreSQL
  2. Parse: IV, ciphertext, auth_tag
  3. Request DEK (dung key_version) tu Vault
  4. Decrypt: AES-256-GCM(ciphertext, DEK, IV, auth_tag) → plaintext
  5. Tra ve plaintext cho caller

[Key Rotation]
  1. Tao DEK moi (version N+1) cho tenant
  2. Du lieu cu van doc duoc voi DEK cu (version N)
  3. Du lieu moi duoc ma hoa bang DEK moi
  4. Background job re-encrypt du lieu cu bang DEK moi (tuy chon)
```

---

## 7. Integration Points

### 7.1 Tich hop voi cac Module noi bo

| Module | Diem tich hop | Chieu | Mo ta |
|--------|---------------|-------|-------|
| Module 1: Patient Admin | Consent management, Patient data encryption | Song phuong | Thu thap consent khi tao ho so; ma hoa PHI fields |
| Module 3: Clinical EMR | Audit trail, RBAC enforcement, PHI encryption | Song phuong | Ghi audit moi thay doi benh an; ma hoa ghi chu lam sang |
| Module 4: Prescription | Audit trail, Drug data encryption | Nhan tu M4 | Ghi audit moi don thuoc; ma hoa thong tin thuoc nhay cam |
| Module 5: Laboratory | Audit trail, Critical value alert security | Nhan tu M5 | Ghi audit ket qua XN; dam bao bao mat ket qua nhay cam |
| Module 7: Billing | Audit trail, Payment data encryption | Nhan tu M7 | Ghi audit giao dich thanh toan; ma hoa thong tin tai chinh |
| Module 10: Administration | User/Role management, System config | Song phuong | Keycloak RBAC config; system security settings |
| Module 12: Patient Portal | Patient consent UI, DSAR workflow | Song phuong | Benh nhan xem/rut consent; gui yeu cau truy cap du lieu |
| Module 13: Integration | API security, mTLS, audit external calls | Song phuong | Bao mat tat ca API tich hop; ghi audit lien thong |

### 7.2 Tich hop voi he thong ben ngoai

| He thong | Giao thuc | Chieu | Mo ta |
|----------|-----------|-------|-------|
| Keycloak | OIDC / REST API | Song phuong | Authentication, MFA, SSO, Role management |
| HashiCorp Vault | REST API / Agent | Song phuong | Key management, secret storage, encryption-as-service |
| Elasticsearch | REST API | Gui di | Index audit logs, security incidents cho truy van nhanh |
| Kafka | Event streaming | Song phuong | Publish audit events, consume security alerts |
| Redis | Protocol | Song phuong | Cache permissions, session management |
| Prometheus + Grafana | Metrics / HTTP | Gui di | Security metrics, compliance dashboard |
| SIEM (tuy chon) | Syslog / API | Gui di | Forward security events cho phan tich tap trung |
| Bo Cong an A05 Portal | HTTPS / Manual | Gui di | Bao cao vi pham du lieu (breach notification) |
| Bo Y te Portal | HTTPS / Manual | Gui di | Bao cao tuan thu dinh ky |

### 7.3 Kafka Topics lien quan

| Topic | Producer | Consumer | Mo ta |
|-------|----------|----------|-------|
| `audit.created` | Tat ca services | Elasticsearch Indexer | Audit log entry moi |
| `security.incident` | Auth Service, API Gateway | Security Monitor, Notification Service | Su co bao mat |
| `consent.changed` | Patient Service | Data Sharing Service, Analytics Service | Dong thuan thay doi |
| `breach.detected` | Security Monitor | Notification Service, Compliance Dashboard | Vi pham du lieu |
| `session.expired` | Auth Service | Frontend (WebSocket) | Phien het han |
| `encryption.key.rotated` | Key Management | All Services | Key da duoc rotate |

---

## 8. Compliance & Regulations

### 8.1 Ma tran tuan thu theo tinh nang

| Tinh nang | ND 13/2023 | TT 46/2018 | TT 13/2025 | QCVN 01:2025 | ND 53/2022 | HIPAA | ISO 27001 | GDPR |
|-----------|-----------|-----------|-----------|-------------|-----------|-------|-----------|------|
| F1: RBAC | x | x | x | | | x | x | x |
| F2: MFA | x | | x | | | x | x | x |
| F3: Encryption at-rest | x | x | x | | | x | x | x |
| F4: Encryption in-transit | x | x | x | | | x | x | x |
| F5: Audit trail | x | x | x | x | | x | x | x |
| F6: Consent | x | | | | | x | | x |
| F7: Data retention | | x | x | | | x | x | x |
| F8: De-identification | x | | | | | x | | x |
| F9: Pseudonymization | x | | | | | | | x |
| F10: Breach notification | x | | | | | x | x | x |
| F11: DPIA | x | | | | | | x | x |
| F12: Compliance dashboard | x | x | x | | x | x | x | x |
| F13: Compliance reports | x | x | | | | x | x | x |
| F14: Data access request | x | | | | | x | | x |
| F15: Data erasure | x | x | | | | | | x |
| F16: Data localization | | | | | x | | | |
| F17: Session management | | | x | | | x | x | |
| F18: IP whitelist/blacklist | | | | | | x | x | |
| F19: Security incident log | x | | x | | | x | x | x |
| F20: Pentest tracking | | | | | | | x | |

### 8.2 Yeu cau cu the theo quy dinh

#### Nghi dinh 13/2023/ND-CP (PDPD)
- **Dieu 9**: Quyen cua chu the du lieu — truy cap, chinh sua, xoa, han che xu ly, di chuyen du lieu
- **Dieu 11**: Dong thuan phai rieng biet cho tung muc dich xu ly; co the rut bat ky luc nao
- **Dieu 24**: DPIA bat buoc truoc khi xu ly du lieu ca nhan nhay cam (bao gom du lieu suc khoe)
- **Dieu 26**: Thong bao vi pham cho Bo Cong an A05 trong vong 72 gio
- **Dieu 28**: Dang ky xu ly du lieu ca nhan nhay cam voi Bo Cong an

#### Thong tu 46/2018/TT-BYT
- **Dieu 4**: Ho so benh an dien tu phai dam bao tinh xac thuc, toan ven, bao mat, kha dung
- **Dieu 5**: Chu ky so tren ho so benh an dien tu phai tuan thu Luat Giao dich dien tu
- **Dieu 7**: Thoi han luu tru: noi tru >= 20 nam, ngoai tru >= 10 nam
- **Dieu 8**: He thong phai co nhat ky truy cap (audit log) cho moi thao tac tren benh an
- **Dieu 9**: Phan quyen truy cap theo vai tro, dam bao chi nguoi co quyen moi xem/sua benh an

#### Nghi dinh 53/2022/ND-CP
- Du lieu benh nhan Viet Nam phai co ban sao luu tru tren server dat tai Viet Nam
- Ap dung cho tat ca cac tang luu tru: database, cache, message queue, file storage, backup

---

## 9. Acceptance Criteria

### 9.1 Tieu chi nghiem thu tong the Module 16

| STT | Tieu chi | Dieu kien dat |
|-----|----------|---------------|
| AC-01 | RBAC enforcement | 100% API endpoints duoc bao ve boi AuthGuard + TenantGuard + PermissionGuard. Kiem tra bang automated API test |
| AC-02 | Tenant isolation | Khong co bat ky truong hop nao user cua tenant A co the truy cap du lieu cua tenant B. Kiem tra bang penetration test cross-tenant |
| AC-03 | MFA coverage | 100% user co quyen truy cap PHI phai enable MFA. Dashboard hien thi chinh xac ty le |
| AC-04 | PHI encryption | 100% truong PHI duoc ma hoa AES-256-GCM tai tang ung dung. Kiem tra bang truy van truc tiep database — chi thay ciphertext |
| AC-05 | TLS enforcement | 100% traffic su dung TLS 1.3+. TLS 1.0/1.1 bi tu choi. Kiem tra bang SSL Labs scan dat grade A+ |
| AC-06 | Audit trail integrity | Hash chain verification pass 100% cho tat ca tenant. Khong co gap hoac mismatch trong chuoi hash |
| AC-07 | Audit trail completeness | 100% thao tac thay doi du lieu lam sang co audit log tuong ung. Kiem tra bang so sanh so luong transaction vs audit entries |
| AC-08 | Consent coverage | 100% benh nhan co it nhat consent dieu tri truoc khi bat dau kham. Bao cao consent gap = 0 |
| AC-09 | Data retention | He thong tu dong ap dung chinh sach luu tru dung (noi tru 20 nam, ngoai tru 10 nam). Khong co du lieu lam sang bi xoa truoc han |
| AC-10 | Breach notification workflow | Workflow 72h hoat dong chinh xac: countdown timer, auto-alerts, template bao cao. Kiem tra bang simulation drill |
| AC-11 | Data localization | 100% du lieu PHI/PII luu tru tren server tai Viet Nam. Kiem tra bang audit infra va network traffic analysis |
| AC-12 | Session security | Idle timeout (30 phut), absolute timeout (12 gio), concurrent limit (3 devices) hoat dong dung. Draft auto-save khi timeout |
| AC-13 | Password policy | 100% mat khau moi dat tieu chi: >= 12 ky tu, uppercase, lowercase, number, special char. Kiem tra qua Keycloak policy |
| AC-14 | Break-glass audit | 100% break-glass access duoc ghi audit CRITICAL va thong bao CISO trong 5 phut |
| AC-15 | Key management | Per-tenant key isolation hoat dong dung. Key rotation khong gay downtime hoac mat du lieu |

### 9.2 Tieu chi Performance

| Chi so | Muc tieu | Dieu kien do |
|--------|----------|--------------|
| Auth + permission check latency | < 50ms (p95) | Redis cache hit |
| Audit log write latency | < 20ms (p95) | Async write to DB |
| PHI encryption/decryption | < 5ms per field (p95) | AES-256-GCM |
| Audit log search (Elasticsearch) | < 500ms (p95) | Query 1M+ entries |
| Session validation | < 10ms (p95) | JWT verification |
| Compliance dashboard load | < 3s | Full dashboard render |

### 9.3 Tieu chi Security Testing

| Loai test | Tan suat | Yeu cau |
|-----------|----------|---------|
| Automated security scan (SAST) | Moi PR | 0 high/critical vulnerabilities |
| Dependency vulnerability scan | Hang ngay | 0 known critical CVEs |
| Penetration test (external) | Hang quy | Critical/High findings fixed within SLA |
| Cross-tenant isolation test | Moi release | 0 cross-tenant data leaks |
| Hash chain integrity check | Hang ngay (3:00 AM) | 0 mismatches |
| Encryption key audit | Hang thang | All keys accounted for, no expired active keys |
| MFA bypass test | Moi release | 0 bypass vectors |
| Session hijacking test | Moi release | 0 successful hijacks |

---

## 10. Phu luc

### 10.1 Ma tran RBAC mac dinh cho Module 16

| Permission | Doctor | Nurse | Pharmacist | Lab Tech | Radiologist | Admin | Manager | Director |
|------------|--------|-------|------------|----------|-------------|-------|---------|----------|
| audit:log:read | - | - | - | - | - | x | x | x |
| audit:log:export | - | - | - | - | - | x | - | x |
| consent:record:create | x | x | - | - | - | x | - | - |
| consent:record:read | x | x | - | - | - | x | x | x |
| security:incident:read | - | - | - | - | - | x | x | x |
| security:incident:manage | - | - | - | - | - | x | - | x |
| compliance:dashboard:read | - | - | - | - | - | x | x | x |
| compliance:report:create | - | - | - | - | - | x | - | x |
| breach:incident:create | - | - | - | - | - | x | - | x |
| breach:incident:manage | - | - | - | - | - | x | - | x |
| dpia:record:create | - | - | - | - | - | x | - | x |
| dpia:record:approve | - | - | - | - | - | - | - | x |
| ip:rule:manage | - | - | - | - | - | x | - | - |
| session:force_logout | - | - | - | - | - | x | - | x |
| encryption:key:rotate | - | - | - | - | - | x (platform) | - | - |
| break_glass:access | x | - | - | - | - | - | - | - |

### 10.2 Danh sach PHI fields can ma hoa AES-256

| Module | Entity | Fields can ma hoa |
|--------|--------|-------------------|
| Patient Admin | Patient | ho_ten, cccd, so_dien_thoai, email, dia_chi, ngay_sinh |
| Clinical EMR | Encounter | ghi_chu_lam_sang, chan_doan_mo_ta, ke_hoach_dieu_tri |
| Prescription | Prescription | ghi_chu_bac_si |
| Laboratory | LabResult | ket_qua_mo_ta, ghi_chu |
| Imaging | ImagingReport | mo_ta_ket_qua, ket_luan |
| Billing | Invoice | ghi_chu_thanh_toan |

### 10.3 Cau truc JWT Token (Keycloak)

```json
{
  "sub": "user-uuid",
  "iss": "https://auth.emr.vn/realms/{tenant_slug}",
  "aud": "emr-client",
  "tenant_id": "tenant-uuid",
  "tenant_slug": "clinic-abc",
  "realm_access": {
    "roles": ["Doctor", "Manager"]
  },
  "resource_access": {
    "emr-client": {
      "roles": ["clinical:prescription:create", "patient:record:read"]
    }
  },
  "department_ids": ["dept-uuid-1", "dept-uuid-2"],
  "exp": 1710700000,
  "iat": 1710699700
}
```

### 10.4 Template bao cao vi pham du lieu (Mau gui A05)

```
BAO CAO SU CO VI PHAM DU LIEU CA NHAN
(Theo Dieu 26, Nghi dinh 13/2023/ND-CP)

1. Thong tin don vi xu ly du lieu:
   - Ten: {ten_benh_vien}
   - Dia chi: {dia_chi}
   - Nguoi dai dien: {nguoi_dai_dien}
   - Dien thoai: {sdt} | Email: {email}

2. Thong tin su co:
   - Thoi gian phat hien: {detected_at}
   - Loai vi pham: {breach_type}
   - Mo ta: {description}

3. Du lieu bi anh huong:
   - Loai du lieu: {affected_data_types}
   - So chu the du lieu bi anh huong: {affected_patients_count}

4. Nguyen nhan:
   - {root_cause}

5. Bien phap da thuc hien:
   - Ngam chan: {containment_actions}
   - Khac phuc: {remediation_actions}

6. Bien phap du kien tiep theo:
   - {planned_actions}

7. Thong tin lien he DPO:
   - {dpo_name} | {dpo_phone} | {dpo_email}

Ngay bao cao: {report_date}
Nguoi bao cao: {reporter_name}
Chuc vu: {reporter_title}
```

### 10.5 Glossary

| Thuat ngu | Viet tat | Dinh nghia |
|-----------|----------|------------|
| Protected Health Information | PHI | Thong tin suc khoe duoc bao ve — bao gom moi thong tin lien quan den suc khoe, dieu tri, hoac thanh toan dich vu y te co the dinh danh ca nhan |
| Personally Identifiable Information | PII | Thong tin ca nhan co the dinh danh: ho ten, CCCD, SDT, email, dia chi |
| Data Protection Impact Assessment | DPIA | Danh gia tac dong bao ve du lieu — phan tich rui ro truoc khi xu ly du lieu nhay cam |
| Data Subject Access Request | DSAR | Yeu cau truy cap du lieu cua chu the du lieu (benh nhan) |
| Break-glass access | BGA | Truy cap khan cap vuot qua phan quyen binh thuong, co audit dac biet |
| Hash-chained audit trail | - | Nhat ky kiem toan voi moi entry chua hash cua entry truoc, tao chuoi khong the sua doi |
| Tenant Encryption Key | TEK | Khoa ma hoa rieng cho tung tenant trong kien truc multi-tenant |
| Data Encryption Key | DEK | Khoa ma hoa du lieu, duoc bao ve boi TEK |
| Master Key | MK | Khoa goc quan ly boi HSM/Vault, bao ve toan bo key hierarchy |
| Cold storage | - | He thong luu tru chi doc cho du lieu archive, chi phi thap, truy cap cham |
| Idle timeout | - | Thoi gian toi da khong tuong tac truoc khi session bi ket thuc |
| Absolute timeout | - | Thoi gian toi da cua mot session bat ke hoat dong |

---

> **Tong ket**: Module 16 bao gom 20 tinh nang, 14 tinh nang thuoc MVP. Module nay la cross-cutting concern anh huong den toan bo 15 module con lai. Cac diem trong yeu nhat can dam bao: tenant isolation tuyet doi (database-per-tenant), hash-chained audit trail bat bien, per-tenant encryption key hierarchy, breach notification 72h workflow, va data localization tren server Viet Nam.
