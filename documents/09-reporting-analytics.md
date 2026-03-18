# Module 9: Bao cao & Phan tich (Reporting & Analytics)

## Thong tin tai lieu

| Thuoc tinh | Gia tri |
|------------|---------|
| Module ID | M09 |
| Phien ban | 1.0 |
| Ngay tao | 2026-03-17 |
| Tac gia | BA-EMR Agent |
| Trang thai | Draft |
| Phan loai MVP | Post-MVP (Phase 5, Sep-Oct 2026) |
| So luong tinh nang | 20 |
| Dependencies | M01, M02, M03, M04, M05, M06, M07, M08, M10, M14, M15 |

---

## Muc luc

1. [Tong quan](#1-tong-quan)
2. [Tinh nang chi tiet](#2-tinh-nang-chi-tiet)
3. [Data Model](#3-data-model)
4. [API Endpoints](#4-api-endpoints)
5. [Business Rules](#5-business-rules)
6. [Wireframe Descriptions](#6-wireframe-descriptions)
7. [Integration Points](#7-integration-points)
8. [Non-functional Requirements](#8-non-functional-requirements)
9. [FHIR Mapping](#9-fhir-mapping)
10. [MVP vs Post-MVP](#10-mvp-vs-post-mvp)

---

## 1. Tong quan

### 1.1. Mo ta module

Module Bao cao & Phan tich cung cap kha nang tong hop, truc quan hoa va phan tich du lieu tu tat ca cac module khac trong he thong EMR. Module nay phuc vu nhu lop "intelligence" cua toan bo he thong, chuyen hoa du lieu tho (raw data) tu quy trinh lam sang, tai chinh, van hanh thanh thong tin hanh dong duoc (actionable insights) cho cac cap quan ly benh vien.

Trong kien truc SaaS multi-tenant, module nay dam bao:
- **Cach ly du lieu tuyet doi**: Moi tenant chi thay du lieu cua minh
- **Hieu nang truy van**: Su dung Elasticsearch va materialized views de tranh anh huong den database OLTP chinh
- **Tinh linh hoat**: Tu dashboard dinh san den report builder tuy chinh, phu hop nhieu quy mo co so y te

### 1.2. Stakeholders chinh

| Stakeholder | Vai tro | Muc do quan tam | Nhu cau chinh |
|-------------|---------|-----------------|---------------|
| Giam doc benh vien | Sponsor / Decision Maker | Cao | KPI tong the, xu huong doanh thu, so sanh hieu suat |
| Truong khoa lam sang | Key User | Cao | KPI lam sang, hieu suat bac si, thong ke benh tat |
| Truong phong tai chinh | Key User | Cao | Doanh thu, cong no, phan tich chi phi |
| Truong phong duoc | Key User | Trung binh | Xu huong ke don, chi phi thuoc, ton kho duoc |
| Dieu duong truong | Key User | Trung binh | Cong suat giuong, KPI dieu duong |
| Bac si dieu tri | End User | Trung binh | Hieu suat ca nhan, thong ke benh nhan |
| IT Manager | Technical Support | Cao | Hieu nang, tich hop BI, bao mat du lieu |
| Co quan quan ly (SYT, BYT) | Regulatory | Thap (gian tiep) | Bao cao dinh ky theo quy dinh |

### 1.3. Kien truc tong quan

```
+-----------------+     +-----------------+     +------------------+
|  Cac module EMR |---->|  Kafka Events   |---->| Analytics Engine  |
|  (M01-M08,      |     | (data changes)  |     | (NestJS Workers)  |
|   M10, M14-15)  |     +-----------------+     +------------------+
+-----------------+                                      |
                                                         v
                                              +---------------------+
                                              | Elasticsearch       |
                                              | (analytics index)   |
                                              +---------------------+
                                                         |
                                                         v
+------------------+     +------------------+     +------------------+
| Report Builder   |     | Dashboard Engine |     | Scheduled Reports|
| (custom reports) |     | (real-time)      |     | (email/PDF)      |
+------------------+     +------------------+     +------------------+
         |                       |                        |
         v                       v                        v
+------------------------------------------------------------------+
|                     Next.js 14 Frontend                           |
|           (Charts: Recharts/Apache ECharts)                       |
+------------------------------------------------------------------+
         |
         v
+------------------------------------------------------------------+
|              BI Tools (Power BI, Metabase, Superset)              |
|              via REST API / ODBC / Direct Query                   |
+------------------------------------------------------------------+
```

**Data Pipeline**:
1. Cac module EMR phat Kafka events khi du lieu thay doi (encounter created, payment recorded, prescription issued...)
2. Analytics Engine (NestJS workers) tieu thu events, tong hop va ghi vao Elasticsearch indexes
3. Pre-aggregated materialized views trong PostgreSQL cho cac bao cao nang
4. Dashboard engine doc tu Elasticsearch (near real-time) hoac PostgreSQL views (batch)
5. Scheduled reports chay theo cron, xuat PDF va gui email qua Kafka

---

## 2. Tinh nang chi tiet

### F09-01: Dashboard van hanh

**Mo ta**: Tong quan hoat dong benh vien theo ngay, hien thi real-time cac chi so van hanh chinh.

**User Story**:
- **As a** Giam doc benh vien / Truong khoa
- **I want to** xem tong quan hoat dong benh vien trong ngay hom nay tren mot man hinh duy nhat
- **So that** toi co the nam bat nhanh tinh hinh va ra quyet dinh kip thoi

**Acceptance Criteria**:
- [ ] Hien thi so luot kham trong ngay (ngoai tru, noi tru, cap cuu) voi so sanh cung ky hom qua / tuan truoc
- [ ] Hien thi so benh nhan dang cho kham (queue size) real-time, cap nhat moi 30 giay
- [ ] Hien thi doanh thu ngay (tong, BHYT, vien phi, dich vu) voi bieu do tich luy theo gio
- [ ] Hien thi cong suat giuong benh (tong giuong, da su dung, trong, ty le %)
- [ ] Hien thi so luong xet nghiem / CDHA dang cho xu ly
- [ ] Hien thi so don thuoc da ke / da phat trong ngay
- [ ] Ho tro loc theo co so (chi nhanh) trong he thong multi-tenant
- [ ] Tu dong refresh du lieu moi 60 giay (configurable)
- [ ] Responsive: hien thi tot tren man hinh lon (TV dashboard) va tablet
- [ ] Chi hien thi du lieu cua tenant hien tai (data isolation)

**Du lieu can thiet**:
- encounters (trang thai, loai, thoi gian)
- appointments (queue status)
- payments (so tien, phuong thuc, thoi gian)
- beds (trang thai)
- lab_orders, imaging_orders (trang thai)
- prescriptions (trang thai)

---

### F09-02: KPI lam sang

**Mo ta**: Cac chi so chat luong kham chua benh theo chuan Viet Nam va quoc te.

**User Story**:
- **As a** Truong khoa lam sang
- **I want to** theo doi cac chi so chat luong kham chua benh cua khoa minh theo thoi gian
- **So that** toi co the phat hien van de som va cai thien chat luong dieu tri

**Acceptance Criteria**:
- [ ] Thoi gian kham trung binh (tu check-in den ket thuc encounter)
- [ ] Thoi gian cho kham trung binh (tu check-in den bat dau encounter)
- [ ] Ty le tai kham trong 30 ngay cung chan doan (readmission indicator)
- [ ] Ty le hoan thanh benh an trong ngay (Thong tu 46/2018/TT-BYT yeu cau)
- [ ] Ty le su dung phac do dieu tri (clinical pathway compliance)
- [ ] Ty le canh bao lam sang duoc xu ly (drug interaction, allergy alerts)
- [ ] Thoi gian tra ket qua xet nghiem trung binh (TAT)
- [ ] Thoi gian doc ket qua CDHA trung binh
- [ ] Ho tro loc theo: khoa, bac si, khoang thoi gian (ngay/tuan/thang/quy/nam)
- [ ] Hien thi xu huong (trend) qua bieu do duong voi so sanh ky truoc
- [ ] Canh bao khi KPI vuot nguong bat thuong (configurable threshold)
- [ ] Xuat bao cao KPI lam sang ra PDF theo mau Bao Y te

---

### F09-03: KPI tai chinh

**Mo ta**: Chi so doanh thu, cong no, loi nhuan de ho tro quan ly tai chinh benh vien.

**User Story**:
- **As a** Truong phong tai chinh
- **I want to** theo doi chi so tai chinh cua benh vien theo thoi gian thuc
- **So that** toi co the kiem soat dong tien, cong no va ra quyet dinh tai chinh chinh xac

**Acceptance Criteria**:
- [ ] Tong doanh thu theo ky (ngay/tuan/thang/quy/nam) voi so sanh ky truoc
- [ ] Doanh thu theo nguon: vien phi, BHYT, dich vu, don thuoc, xet nghiem, CDHA
- [ ] Ty le thu hoi cong no (collection rate) theo thoi gian
- [ ] Cong no phai thu (accounts receivable) aging: 0-30, 31-60, 61-90, >90 ngay
- [ ] Doanh thu trung binh / luot kham
- [ ] Chi phi trung binh / benh nhan noi tru
- [ ] Ty le BHYT / tong doanh thu
- [ ] Ty le dong chi tra BHYT bi tu choi (claim rejection rate)
- [ ] Top 10 dich vu co doanh thu cao nhat
- [ ] Bieu do waterfall: doanh thu - chi phi = loi nhuan gop
- [ ] Ho tro loc theo: khoa, co so, phuong thuc thanh toan, doi tuong benh nhan
- [ ] Canh bao khi doanh thu giam >20% so voi trung binh 4 tuan gan nhat

---

### F09-04: Phan tich benh nhan

**Mo ta**: Thong ke benh nhan theo nhieu chieu: nhan khau hoc, benh ly, nguon gioi thieu.

**User Story**:
- **As a** Giam doc benh vien
- **I want to** hieu ro co cau benh nhan cua benh vien
- **So that** toi co the hoach dinh chien luoc phat trien dich vu phu hop

**Acceptance Criteria**:
- [ ] Phan bo benh nhan theo nhom tuoi (0-5, 6-17, 18-39, 40-59, 60+)
- [ ] Phan bo benh nhan theo gioi tinh
- [ ] Phan bo benh nhan theo dia ly (tinh/thanh pho, quan/huyen)
- [ ] Phan bo theo doi tuong: BHYT, vien phi, bao hiem tu nhan
- [ ] So benh nhan moi theo thoi gian (acquisition trend)
- [ ] Top 10 chan doan pho bien nhat (theo ICD-10 code)
- [ ] Phan bo benh nhan theo nguon gioi thieu
- [ ] Ty le benh nhan ngoai tru / noi tru / cap cuu
- [ ] Bieu do heat map: luot kham theo ngay trong tuan va gio trong ngay
- [ ] Ho tro loc cheo tat ca cac chieu phan tich
- [ ] Xuat bao cao ra CSV, Excel, PDF

---

### F09-05: Hieu suat bac si

**Mo ta**: Theo doi so luot kham, doanh thu, danh gia cua tung bac si.

**User Story**:
- **As a** Truong khoa
- **I want to** danh gia hieu suat lam viec cua tung bac si trong khoa
- **So that** toi co the phan cong hop ly va ho tro bac si cai thien

**Acceptance Criteria**:
- [ ] So luot kham / ngay / tuan / thang theo tung bac si
- [ ] Doanh thu truc tiep tao ra boi moi bac si
- [ ] Thoi gian kham trung binh cua moi bac si
- [ ] Ty le benh nhan quay lai kham voi cung bac si (retention rate)
- [ ] So don thuoc trung binh / luot kham
- [ ] Chi phi thuoc trung binh / luot kham
- [ ] Ty le su dung phac do dieu tri (clinical pathway compliance)
- [ ] Diem danh gia hai long trung binh tu benh nhan (neu co du lieu tu M12)
- [ ] Bang xep hang bac si theo tung chi so (sortable)
- [ ] Ho tro loc theo: khoa, chuyen khoa, khoang thoi gian
- [ ] Chi Truong khoa va Giam doc moi duoc xem bao cao nay (RBAC)
- [ ] Bac si chi duoc xem hieu suat cua chinh minh (self-view mode)

**Luu y bao mat**: Du lieu hieu suat bac si la du lieu noi bo nhan su, can phan quyen nghiem ngat. Khong hien thi cho benh nhan hoac nhan vien khong co quyen.

---

### F09-06: Thong ke benh tat

**Mo ta**: Phan bo benh theo ma ICD-10, xu huong benh tat theo thoi gian.

**User Story**:
- **As a** Truong khoa lam sang / Can bo y te du phong
- **I want to** nam bat phan bo benh tat va xu huong dich te cua benh vien
- **So that** toi co the chuẩn bi nguon luc va bao cao cho co quan y te

**Acceptance Criteria**:
- [ ] Top 20 ma ICD-10 pho bien nhat theo ky bao cao
- [ ] Phan bo benh theo nhom ICD-10 (chapter): nhiem trung, ung buou, noi tiet, tuan hoan...
- [ ] Xu huong benh tat theo thoi gian (trend line) cho tung nhom benh
- [ ] Phan bo theo nhom tuoi, gioi tinh cho tung ma benh
- [ ] Heat map: ma benh vs thang trong nam (phat hien tinh mua vu)
- [ ] Phat hien cum benh bat thuong (cluster detection) — canh bao khi so ca tang dot bien
- [ ] Lien ket voi bao cao CDC: tu dong xuat du lieu benh truyen nhiem theo quy dinh
- [ ] Ho tro loc theo: khoa, bac si, khoang thoi gian, loai benh nhan (ngoai tru/noi tru)
- [ ] Hien thi ca ten ICD-10 tieng Viet va tieng Anh
- [ ] Xuat bao cao theo mau SYT/BYT

---

### F09-07: Phan tich don thuoc

**Mo ta**: Xu huong ke don, chi phi thuoc, phan tich su dung khang sinh.

**User Story**:
- **As a** Truong phong duoc / Hoi dong thuoc va dieu tri
- **I want to** phan tich xu huong ke don thuoc cua toan benh vien
- **So that** toi co the kiem soat chi phi, dam bao su dung thuoc hop ly va thuc hien antibiotic stewardship

**Acceptance Criteria**:
- [ ] Top 20 thuoc duoc ke nhieu nhat theo so luong va gia tri
- [ ] Xu huong chi phi thuoc theo thoi gian (tong va trung binh / luot kham)
- [ ] Phan tich su dung khang sinh: ty le ke khang sinh, DDD (Defined Daily Dose), DOT (Days of Therapy)
- [ ] So sanh ke don giua cac bac si cung chuyen khoa
- [ ] Ty le thay the thuoc generic vs brand name
- [ ] Ty le thuoc BHYT / thuoc tu tui
- [ ] Phan tich tuong tac thuoc: so luong canh bao, ty le bac si override canh bao
- [ ] Chi phi thuoc theo nhom benh (ICD-10 chapter)
- [ ] Phat hien ke don bat thuong (outlier detection): chi phi cao bat thuong, so luong thuoc qua nhieu
- [ ] Ho tro loc theo: bac si, khoa, nhom thuoc ATC, khoang thoi gian
- [ ] Xuat bao cao su dung thuoc theo mau Bao Y te

---

### F09-08: Phan tich lich hen

**Mo ta**: Ty le dat lich, huy, no-show, thoi gian cho.

**User Story**:
- **As a** Quan ly phong kham
- **I want to** phan tich hieu qua he thong dat lich hen kham
- **So that** toi co the toi uu hoa lich lam viec bac si va giam ty le no-show

**Acceptance Criteria**:
- [ ] Tong so lich hen theo trang thai: dat, xac nhan, hoan thanh, huy, no-show
- [ ] Ty le no-show theo bac si, khoa, ngay trong tuan, khung gio
- [ ] Ty le huy lich va ly do huy (neu co)
- [ ] Thoi gian cho kham trung binh (tu check-in den vao phong kham)
- [ ] Ty le dat lich online vs truc tiep vs dien thoai
- [ ] Cong suat su dung slot: % slot duoc dat / tong slot kha dung
- [ ] Thoi gian dat lich trung binh truoc ngay hen (lead time)
- [ ] Phan tich tai kham: ty le benh nhan dat tai kham theo hen
- [ ] Bieu do phan bo luot kham theo ngay trong tuan va gio
- [ ] Ho tro loc theo: bac si, khoa, co so, kenh dat lich, khoang thoi gian

---

### F09-09: Phan tich doanh thu

**Mo ta**: Xu huong doanh thu theo thoi gian, phan tich sau hon KPI tai chinh.

**User Story**:
- **As a** Truong phong tai chinh / Giam doc
- **I want to** phan tich xu huong doanh thu chi tiet va du bao
- **So that** toi co the lap ke hoach tai chinh va ngan sach chinh xac

**Acceptance Criteria**:
- [ ] Bieu do doanh thu theo ngay/tuan/thang/quy/nam voi trend line
- [ ] Doanh thu theo danh muc dich vu: kham benh, xet nghiem, CDHA, thu thuat, thuoc, giuong
- [ ] Doanh thu theo khoa/phong
- [ ] Doanh thu theo doi tuong benh nhan (BHYT, vien phi, bao hiem tu nhan)
- [ ] So sanh doanh thu year-over-year (YoY), month-over-month (MoM)
- [ ] Phan tich Pareto: 20% dich vu tao ra 80% doanh thu
- [ ] Doanh thu theo bac si (lien ket voi F09-05)
- [ ] Moving average 7 ngay / 30 ngay de lam phang du lieu
- [ ] Ho tro drill-down: tu tong -> khoa -> bac si -> tung giao dich
- [ ] Xuat bao cao tai chinh theo mau ke toan Viet Nam

---

### F09-10: Phan tich ton kho

**Mo ta**: Tieu thu, ton dong, thuoc/vat tu qua han.

**User Story**:
- **As a** Thu kho duoc / Truong phong duoc
- **I want to** theo doi tinh hinh ton kho thuoc va vat tu y te
- **So that** toi co the dat hang kip thoi, giam ton dong va han che thuoc het han

**Acceptance Criteria**:
- [ ] Gia tri ton kho hien tai theo nhom: thuoc, vat tu y te, hoa chat
- [ ] Danh sach thuoc/vat tu gan het han (30/60/90 ngay) voi gia tri
- [ ] Danh sach thuoc/vat tu duoi muc ton toi thieu
- [ ] Toc do tieu thu (burn rate) theo tung mat hang
- [ ] Ty le quay vong ton kho (inventory turnover ratio)
- [ ] Top 10 mat hang tieu thu nhieu nhat / it nhat
- [ ] Phan tich ABC: phan loai mat hang theo gia tri tieu thu
- [ ] Xu huong nhap - xuat - ton theo thoi gian
- [ ] Gia tri ton dong (slow-moving stock) > 90 ngay khong xuat
- [ ] Ho tro loc theo: kho, nhom hang, nha cung cap
- [ ] Canh bao tu dong khi co mat hang het han chua xu ly

---

### F09-11: Phan tich xet nghiem

**Mo ta**: Thong ke loai xet nghiem, ty le bat thuong, thoi gian xu ly.

**User Story**:
- **As a** Truong khoa xet nghiem
- **I want to** phan tich hoat dong cua khoa xet nghiem
- **So that** toi co the toi uu quy trinh, nang cao chat luong va phan bo nguon luc hop ly

**Acceptance Criteria**:
- [ ] Tong so xet nghiem theo loai (huyet hoc, sinh hoa, vi sinh, mien dich...)
- [ ] Xu huong so luong xet nghiem theo thoi gian
- [ ] TAT (Turnaround Time) trung binh theo loai xet nghiem
- [ ] Ty le ket qua bat thuong (ngoai khoang tham chieu) theo loai
- [ ] Ty le xet nghiem critical value
- [ ] Thoi gian tu chi dinh den lay mau (pre-analytical TAT)
- [ ] Thoi gian tu lay mau den co ket qua (analytical TAT)
- [ ] Hieu suat may xet nghiem: so luong test / ngay / may
- [ ] Phan bo xet nghiem theo khoa chi dinh va bac si
- [ ] So sanh TAT thuc te vs muc tieu SLA
- [ ] Ho tro loc theo: loai xet nghiem, may, ky thuat vien, khoang thoi gian

---

### F09-12: Phan tich CDHA

**Mo ta**: Thong ke loai chup, thoi gian doc ket qua, cong suat may.

**User Story**:
- **As a** Truong khoa Chan doan hinh anh
- **I want to** phan tich hoat dong chan doan hinh anh
- **So that** toi co the quan ly cong suat thiet bi va nang cao chat luong doc ket qua

**Acceptance Criteria**:
- [ ] Tong so ca chup theo modality: X-quang, CT, MRI, sieu am, noi soi
- [ ] Xu huong so luong chup theo thoi gian va modality
- [ ] TAT doc ket qua: thoi gian tu chup xong den bac si tra ket qua
- [ ] Cong suat su dung may: so ca / ngay / may vs cong suat toi da
- [ ] Ty le ket qua bat thuong theo loai chup
- [ ] Phan bo chi dinh theo khoa va bac si
- [ ] Thoi gian cho chup trung binh (tu chi dinh den chup)
- [ ] Hieu suat bac si doc ket qua: so ca / ngay, TAT trung binh
- [ ] Ho tro loc theo: modality, may, bac si doc, khoang thoi gian
- [ ] So sanh TAT thuc te vs muc tieu SLA

---

### F09-13: Phan tich cohort

**Mo ta**: So sanh nhom benh nhan theo cac tieu chi lam sang.

**User Story**:
- **As a** Bac si nghien cuu / Truong khoa
- **I want to** so sanh ket qua dieu tri giua cac nhom benh nhan khac nhau
- **So that** toi co the danh gia hieu qua phac do va cai thien chat luong dieu tri

**Acceptance Criteria**:
- [ ] Tao cohort theo tieu chi: chan doan (ICD-10), nhom tuoi, gioi tinh, bac si dieu tri, thuoc su dung, thoi gian dieu tri
- [ ] So sanh toi da 4 cohort tren cung bieu do
- [ ] Cac chi so so sanh: thoi gian dieu tri trung binh, chi phi trung binh, ty le tai nhap vien, so luot kham trung binh
- [ ] Bieu do Kaplan-Meier cho theo doi thoi gian (time-to-event)
- [ ] Ho tro loc va loai tru theo tieu chi
- [ ] Luu cohort da tao de theo doi theo thoi gian
- [ ] Xuat ket qua phan tich ra CSV/PDF
- [ ] Du lieu duoc de-identified (an danh hoa) khi xuat cho muc dich nghien cuu
- [ ] Chi vai tro Truong khoa tro len moi duoc su dung tinh nang nay

**Luu y tuan thu**: Phan tich cohort lien quan den xu ly du lieu benh nhan theo nhom — can dam bao:
- De-identification theo Nghi dinh 13/2023/NĐ-CP khi xuat du lieu nghien cuu
- Consent rieng biet neu su dung du lieu cho nghien cuu lam sang
- Audit trail cho moi truy van cohort

---

### F09-14: Phan tich luu giu benh nhan

**Mo ta**: Ty le benh nhan quay lai, phan tich giu chan benh nhan.

**User Story**:
- **As a** Giam doc benh vien / Quan ly marketing
- **I want to** hieu ty le benh nhan quay lai kham va yeu to anh huong
- **So that** toi co the xay dung chien luoc giu chan benh nhan hieu qua

**Acceptance Criteria**:
- [ ] Ty le retention theo thang: % benh nhan co >= 2 luot kham trong 12 thang
- [ ] Cohort retention chart: theo doi nhom benh nhan moi dang ky theo tung thang
- [ ] Ty le quay lai theo chuyen khoa, bac si
- [ ] Thoi gian trung binh giua cac luot kham (inter-visit interval)
- [ ] Phan tich benh nhan "mat" (churned): khong quay lai sau 6/12 thang
- [ ] Yeu to tuong quan voi retention: bac si, chuyen khoa, doi tuong, khu vuc
- [ ] Bieu do funnel: dang ky -> kham lan 1 -> kham lan 2 -> kham dinh ky
- [ ] Ho tro loc theo: khoa, bac si, doi tuong benh nhan, khoang thoi gian

---

### F09-15: Phan tich hai long

**Mo ta**: Tong hop va phan tich khao sat muc do hai long cua benh nhan.

**User Story**:
- **As a** Giam doc benh vien / Phong Quan ly chat luong
- **I want to** theo doi muc do hai long cua benh nhan qua cac kenh khao sat
- **So that** toi co the phat hien diem yeu va cai thien chat luong dich vu

**Acceptance Criteria**:
- [ ] Diem hai long trung binh (1-5 sao) theo tong the va tung tieu chi
- [ ] Cac tieu chi danh gia: thoi gian cho, thai do nhan vien, co so vat chat, ket qua dieu tri, gia ca
- [ ] Xu huong diem hai long theo thoi gian
- [ ] Phan bo danh gia theo bac si, khoa, co so
- [ ] Net Promoter Score (NPS) neu co cau hoi NPS trong khao sat
- [ ] Word cloud tu phan hoi text cua benh nhan (sau khi loai bo PII)
- [ ] Ty le phan hoi khao sat (response rate)
- [ ] Canh bao khi diem hai long giam duoi nguong (configurable)
- [ ] Lien ket phan hoi tieu cuc voi case management de theo doi xu ly
- [ ] Du lieu khao sat tu: app benh nhan (M12), SMS, QR code tai co so

**Luu y bao mat**: Phan hoi benh nhan phai duoc an danh hoa khi hien thi cho bac si/khoa. Chi Giam doc va Phong QLCL duoc xem phan hoi nguyen van co dinh danh.

---

### F09-16: Phan tich du bao (Predictive Analytics)

**Mo ta**: Du bao luot kham, doanh thu, nhu cau ton kho bang mo hinh thong ke/ML.

**User Story**:
- **As a** Giam doc benh vien / Truong phong tai chinh
- **I want to** co du bao ve luot kham va doanh thu trong tuong lai
- **So that** toi co the len ke hoach nhan su, ngan sach va mua sam hieu qua

**Acceptance Criteria**:
- [ ] Du bao luot kham 7/30/90 ngay toi bang mo hinh time series (ARIMA/Prophet)
- [ ] Du bao doanh thu 30/90 ngay toi
- [ ] Du bao nhu cau ton kho (thuoc, vat tu) 30/60 ngay toi dua tren xu huong tieu thu
- [ ] Hien thi khoang tin cay (confidence interval) cho moi du bao
- [ ] Do chinh xac du bao: hien thi MAPE (Mean Absolute Percentage Error) cua du bao truoc do
- [ ] Tu dong cap nhat mo hinh hang tuan voi du lieu moi
- [ ] Canh bao khi du bao cho thay su thay doi lon (>30% so voi trend)
- [ ] Ho tro loc theo: khoa, chuyen khoa, co so
- [ ] Human-in-the-loop: bac si/quan ly co the dieu chinh gia dinh du bao (VD: se co su kien, mua dich)

**Luu y ve AI/ML**:
- Mo hinh du bao chi su dung du lieu tong hop (aggregated), khong su dung PII
- Phan loai theo FDA SaMD: Category I (operational forecasting, non-clinical) — khong can FDA approval
- Van can DPIA theo Nghi dinh 13/2023 neu du lieu dau vao co nguon goc tu du lieu benh nhan
- Ghi nhan mo hinh version, du lieu training va do chinh xac theo ISO/IEC 42001:2023

---

### F09-17: Tich hop BI

**Mo ta**: Ket noi voi cong cu BI ben ngoai: Power BI, Metabase, Apache Superset.

**User Story**:
- **As a** IT Manager / Data Analyst
- **I want to** ket noi du lieu bao cao EMR voi cong cu BI chuyen dung
- **So that** toi co the tao bao cao tuy chinh nang cao ma khong can doi development team

**Acceptance Criteria**:
- [ ] Cung cap REST API voi authentication (API key + JWT) cho BI tools truy van du lieu
- [ ] Ho tro OData protocol de Power BI co the direct query
- [ ] Ho tro ODBC/JDBC connection cho Metabase va Superset ket noi read-only database
- [ ] Read-only replica hoac analytics database rieng (khong truy van truc tiep OLTP database)
- [ ] Du lieu duoc pre-filtered theo tenant_id — BI tool chi thay du lieu cua tenant minh
- [ ] Cung cap data dictionary va mo ta truong cho BI developers
- [ ] Rate limiting: toi da 100 requests/phut/API key
- [ ] Audit log cho moi truy van tu BI tools
- [ ] Ho tro data refresh schedule: real-time (Elasticsearch) hoac batch (materialized views, configurable interval)
- [ ] Tai lieu huong dan ket noi cho tung BI tool (Power BI, Metabase, Superset)

**Bao mat**:
- API key phai duoc tao va quan ly boi admin
- Moi API key chi co quyen truy cap cac data domain duoc chi dinh
- IP whitelist cho BI server connections
- Du lieu PHI phai duoc masked hoac de-identified trong BI exports

---

### F09-18: Xuat du lieu

**Mo ta**: Export du lieu bao cao ra CSV, Excel, PDF.

**User Story**:
- **As a** Nguoi dung bat ky co quyen xem bao cao
- **I want to** xuat du lieu tu bao cao ra file de xu ly ngoai he thong
- **So that** toi co the trinh bay, chia se hoac phan tich them bang cong cu khac

**Acceptance Criteria**:
- [ ] Ho tro xuat CSV (UTF-8 BOM de tuong thich Excel tieng Viet)
- [ ] Ho tro xuat Excel (.xlsx) voi dinh dang bang, header, footer, logo benh vien
- [ ] Ho tro xuat PDF voi layout in dep, co header benh vien va trang ngay
- [ ] Xuat du lieu hien tai tren man hinh (what-you-see-is-what-you-get)
- [ ] Ho tro xuat du lieu lon (>10,000 dong) bang async job + notification khi xong
- [ ] Gioi han kich thuoc file xuat: max 500,000 dong / 50MB (configurable)
- [ ] File xuat duoc luu tam 24 gio de tai (download link)
- [ ] Audit log cho moi thao tac xuat du lieu (ai, bao cao gi, thoi gian, so dong)
- [ ] Watermark "CONFIDENTIAL" tren PDF neu chua du lieu nhay cam (configurable)
- [ ] Khong xuat PII trong bao cao tong hop (chi aggregate data)

---

### F09-19: Tao bao cao tuy chinh (Report Builder)

**Mo ta**: Cong cu drag & drop cho phep nguoi dung tu tao bao cao.

**User Story**:
- **As a** Truong phong / Quan ly
- **I want to** tu tao bao cao theo nhu cau rieng ma khong can nho IT
- **So that** toi co the co bao cao dung cai toi can vao dung luc toi can

**Acceptance Criteria**:
- [ ] Giao dien drag & drop de chon data source, truong du lieu, bo loc, loai bieu do
- [ ] Ho tro cac data source: benh nhan, luot kham, don thuoc, xet nghiem, doanh thu, lich hen, ton kho
- [ ] Ho tro cac loai bieu do: bar, line, pie, donut, table, scatter, heatmap
- [ ] Ho tro phep tinh: SUM, COUNT, AVG, MIN, MAX, COUNT DISTINCT
- [ ] Ho tro group by nhieu chieu (VD: doanh thu theo khoa va thang)
- [ ] Ho tro bo loc dong (filter): ngay, khoa, bac si, trang thai...
- [ ] Preview bao cao truoc khi luu
- [ ] Luu bao cao ca nhan hoac chia se voi nhom/role khac
- [ ] Ho tro toi da 50 bao cao tuy chinh / tenant (configurable)
- [ ] Xuat bao cao tuy chinh ra CSV, Excel, PDF (lien ket F09-18)
- [ ] Chi vai tro Doctor tro len moi duoc tao bao cao (RBAC)
- [ ] Admin co the tao report template cho toan benh vien

**Gioi han ky thuat**:
- Moi bao cao toi da 5 data sources (JOIN)
- Query timeout: 30 giay
- Ket qua toi da 100,000 dong
- Khong ho tro sub-query hoac custom SQL (bao mat)

---

### F09-20: Gui bao cao tu dong

**Mo ta**: Gui bao cao dinh ky qua email theo lich hen.

**User Story**:
- **As a** Giam doc benh vien / Truong phong
- **I want to** nhan bao cao tu dong vao email moi sang / dau tuan / dau thang
- **So that** toi luon duoc cap nhat ma khong can dang nhap he thong

**Acceptance Criteria**:
- [ ] Cau hinh lich gui: hang ngay (chi dinh gio), hang tuan (chi dinh thu + gio), hang thang (chi dinh ngay + gio)
- [ ] Chon bao cao can gui: dashboard dinh san hoac bao cao tuy chinh (F09-19)
- [ ] Dinh dang gui: PDF dinh kem hoac link truy cap bao cao
- [ ] Danh sach nguoi nhan: chon tu danh sach user hoac nhap email ngoai
- [ ] Preview email truoc khi kich hoat lich gui
- [ ] Lich su gui: trang thai (thanh cong/that bai), thoi gian gui, nguoi nhan
- [ ] Tam dung / kich hoat lai lich gui bat ky luc nao
- [ ] Gioi han: toi da 20 lich gui / tenant, toi da 10 nguoi nhan / lich
- [ ] Email gui tu ten mien cua benh vien (configurable sender)
- [ ] Khong gui du lieu PII qua email — chi aggregate data hoac link can dang nhap
- [ ] Retry 3 lan neu gui that bai, thong bao admin neu van that bai sau retry

---

## 3. Data Model

### 3.1. Entity Relationship

```
+-------------------+       +---------------------+       +-------------------+
| report_dashboard  |       | report_widget       |       | report_definition |
+-------------------+       +---------------------+       +-------------------+
| id (PK)           |1    N | id (PK)             |       | id (PK)           |
| tenant_id (FK)    |-------| dashboard_id (FK)   |       | tenant_id (FK)    |
| name              |       | widget_type         |       | name              |
| description       |       | data_source         |       | description       |
| layout_config     |       | query_config        |       | data_sources      |
| is_system         |       | chart_type          |       | columns           |
| is_shared         |       | position_x          |       | filters           |
| created_by (FK)   |       | position_y          |       | group_by          |
| created_at        |       | width               |       | aggregations      |
| updated_at        |       | height              |       | chart_config      |
+-------------------+       | filters             |       | is_shared         |
                             | refresh_interval    |       | shared_with_roles |
                             | created_at          |       | created_by (FK)   |
                             +---------------------+       | created_at        |
                                                           | updated_at        |
                                                           +-------------------+

+---------------------+       +----------------------+       +-------------------+
| report_schedule     |       | report_schedule_log  |       | report_export_job |
+---------------------+       +----------------------+       +-------------------+
| id (PK)             |1    N | id (PK)              |       | id (PK)           |
| tenant_id (FK)      |-------| schedule_id (FK)     |       | tenant_id (FK)    |
| report_type         |       | execution_time       |       | report_type       |
| report_id (FK)      |       | status               |       | report_id         |
| schedule_cron       |       | recipients           |       | format            |
| recipients          |       | file_url             |       | filters           |
| format              |       | error_message        |       | status            |
| is_active           |       | created_at           |       | file_url          |
| last_run_at         |       +----------------------+       | file_size         |
| next_run_at         |                                      | expires_at        |
| created_by (FK)     |                                      | requested_by (FK) |
| created_at          |                                      | created_at        |
+---------------------+                                      +-------------------+

+----------------------------+       +----------------------------+
| analytics_kpi_snapshot     |       | analytics_bi_connection    |
+----------------------------+       +----------------------------+
| id (PK)                    |       | id (PK)                    |
| tenant_id (FK)             |       | tenant_id (FK)             |
| kpi_type                   |       | name                       |
| dimension                  |       | connection_type            |
| dimension_value            |       | api_key_hash               |
| period_type                |       | allowed_data_domains       |
| period_start               |       | ip_whitelist               |
| period_end                 |       | rate_limit                 |
| value_numeric              |       | is_active                  |
| value_json                 |       | last_used_at               |
| calculated_at              |       | created_by (FK)            |
| created_at                 |       | created_at                 |
+----------------------------+       +----------------------------+

+----------------------------+
| analytics_forecast         |
+----------------------------+
| id (PK)                    |
| tenant_id (FK)             |
| forecast_type              |
| target_metric              |
| dimension                  |
| dimension_value            |
| forecast_date              |
| predicted_value            |
| confidence_lower           |
| confidence_upper           |
| model_version              |
| mape_score                 |
| created_at                 |
+----------------------------+
```

### 3.2. Data Dictionary

#### Bang `report_dashboard`

| Truong | Kieu du lieu | Bat buoc | Mo ta |
|--------|-------------|----------|-------|
| id | UUID | Co | Primary key |
| tenant_id | UUID | Co | FK toi bang tenants, dam bao data isolation |
| name | VARCHAR(200) | Co | Ten dashboard |
| description | TEXT | Khong | Mo ta dashboard |
| layout_config | JSONB | Co | Cau hinh layout: so cot, responsive breakpoints |
| is_system | BOOLEAN | Co | Dashboard he thong (khong xoa duoc) vs tuy chinh |
| is_shared | BOOLEAN | Co | Chia se cho nguoi khac trong tenant |
| created_by | UUID | Co | FK toi bang users |
| created_at | TIMESTAMP | Co | Thoi gian tao |
| updated_at | TIMESTAMP | Co | Thoi gian cap nhat cuoi |

#### Bang `report_widget`

| Truong | Kieu du lieu | Bat buoc | Mo ta |
|--------|-------------|----------|-------|
| id | UUID | Co | Primary key |
| dashboard_id | UUID | Co | FK toi report_dashboard |
| widget_type | ENUM | Co | 'chart', 'kpi_card', 'table', 'text' |
| data_source | VARCHAR(100) | Co | Ten data source: 'encounters', 'payments', 'prescriptions'... |
| query_config | JSONB | Co | Cau hinh truy van: filters, group_by, aggregation, date_range |
| chart_type | VARCHAR(50) | Khong | 'bar', 'line', 'pie', 'donut', 'table', 'scatter', 'heatmap', 'kpi' |
| position_x | INT | Co | Vi tri X trong grid layout |
| position_y | INT | Co | Vi tri Y trong grid layout |
| width | INT | Co | Chieu rong (grid units) |
| height | INT | Co | Chieu cao (grid units) |
| filters | JSONB | Khong | Bo loc tinh (overridable) |
| refresh_interval | INT | Khong | Tan suat refresh (giay), null = khong auto refresh |
| created_at | TIMESTAMP | Co | Thoi gian tao |

#### Bang `analytics_kpi_snapshot`

| Truong | Kieu du lieu | Bat buoc | Mo ta |
|--------|-------------|----------|-------|
| id | UUID | Co | Primary key |
| tenant_id | UUID | Co | FK toi bang tenants |
| kpi_type | VARCHAR(100) | Co | Loai KPI: 'avg_wait_time', 'revenue_daily', 'bed_occupancy'... |
| dimension | VARCHAR(100) | Khong | Chieu phan tich: 'department', 'doctor', 'service_type' |
| dimension_value | VARCHAR(200) | Khong | Gia tri chieu: 'Khoa Noi', 'BS.Nguyen Van A' |
| period_type | ENUM | Co | 'hourly', 'daily', 'weekly', 'monthly', 'quarterly', 'yearly' |
| period_start | TIMESTAMP | Co | Bat dau ky tinh |
| period_end | TIMESTAMP | Co | Ket thuc ky tinh |
| value_numeric | DECIMAL(18,4) | Khong | Gia tri so |
| value_json | JSONB | Khong | Gia tri phuc tap (VD: distribution, breakdown) |
| calculated_at | TIMESTAMP | Co | Thoi gian tinh toan |
| created_at | TIMESTAMP | Co | Thoi gian tao ban ghi |

**Index chinh**:
- `(tenant_id, kpi_type, period_type, period_start)` — truy van KPI theo ky
- `(tenant_id, kpi_type, dimension, dimension_value, period_start)` — truy van KPI theo chieu

#### Bang `report_schedule`

| Truong | Kieu du lieu | Bat buoc | Mo ta |
|--------|-------------|----------|-------|
| id | UUID | Co | Primary key |
| tenant_id | UUID | Co | FK toi bang tenants |
| report_type | ENUM | Co | 'dashboard', 'custom_report', 'system_report' |
| report_id | UUID | Co | FK toi dashboard hoac report_definition |
| schedule_cron | VARCHAR(100) | Co | Cron expression (VD: '0 7 * * 1' = 7h thu Hai) |
| recipients | JSONB | Co | Mang email nguoi nhan |
| format | ENUM | Co | 'pdf', 'excel', 'link' |
| is_active | BOOLEAN | Co | Kich hoat / tam dung |
| last_run_at | TIMESTAMP | Khong | Lan chay cuoi |
| next_run_at | TIMESTAMP | Khong | Lan chay tiep theo |
| created_by | UUID | Co | FK toi bang users |
| created_at | TIMESTAMP | Co | Thoi gian tao |

#### Bang `analytics_forecast`

| Truong | Kieu du lieu | Bat buoc | Mo ta |
|--------|-------------|----------|-------|
| id | UUID | Co | Primary key |
| tenant_id | UUID | Co | FK toi bang tenants |
| forecast_type | ENUM | Co | 'visit_volume', 'revenue', 'inventory_demand' |
| target_metric | VARCHAR(100) | Co | Chi so du bao cu the |
| dimension | VARCHAR(100) | Khong | Chieu: 'department', 'specialty' |
| dimension_value | VARCHAR(200) | Khong | Gia tri chieu |
| forecast_date | DATE | Co | Ngay du bao |
| predicted_value | DECIMAL(18,4) | Co | Gia tri du bao |
| confidence_lower | DECIMAL(18,4) | Co | Can duoi khoang tin cay 95% |
| confidence_upper | DECIMAL(18,4) | Co | Can tren khoang tin cay 95% |
| model_version | VARCHAR(50) | Co | Phien ban mo hinh |
| mape_score | DECIMAL(5,2) | Khong | MAPE cua mo hinh tai thoi diem du bao |
| created_at | TIMESTAMP | Co | Thoi gian tao ban ghi |

### 3.3. Elasticsearch Indexes

```json
// Index: analytics_encounters_{tenant_id}
{
  "encounter_id": "uuid",
  "patient_id": "uuid",
  "patient_age_group": "18-39",
  "patient_gender": "M",
  "patient_district": "Quan 1",
  "patient_province": "TP.HCM",
  "patient_insurance_type": "BHYT",
  "doctor_id": "uuid",
  "doctor_name": "BS. Nguyen Van A",
  "department_id": "uuid",
  "department_name": "Khoa Noi",
  "facility_id": "uuid",
  "encounter_type": "outpatient",
  "encounter_status": "completed",
  "check_in_time": "2026-03-17T08:30:00Z",
  "encounter_start_time": "2026-03-17T09:00:00Z",
  "encounter_end_time": "2026-03-17T09:25:00Z",
  "wait_time_minutes": 30,
  "encounter_duration_minutes": 25,
  "diagnoses": [
    { "icd_code": "J06.9", "icd_name": "Nhiem trung duong ho hap tren", "is_primary": true }
  ],
  "prescription_count": 1,
  "prescription_total_cost": 250000,
  "lab_order_count": 2,
  "imaging_order_count": 0,
  "total_billing_amount": 450000,
  "insurance_covered_amount": 315000,
  "patient_paid_amount": 135000,
  "satisfaction_score": 4,
  "created_at": "2026-03-17T09:25:00Z"
}

// Index: analytics_financial_{tenant_id}
{
  "payment_id": "uuid",
  "encounter_id": "uuid",
  "patient_id": "uuid",
  "department_id": "uuid",
  "doctor_id": "uuid",
  "service_type": "consultation",
  "service_name": "Kham noi tong quat",
  "amount": 200000,
  "insurance_amount": 140000,
  "patient_amount": 60000,
  "payment_method": "cash",
  "payment_status": "completed",
  "payment_date": "2026-03-17T10:00:00Z"
}

// Index: analytics_inventory_{tenant_id}
{
  "item_id": "uuid",
  "item_name": "Paracetamol 500mg",
  "item_category": "drug",
  "warehouse_id": "uuid",
  "current_stock": 5000,
  "min_stock_level": 1000,
  "batch_number": "LOT2026A",
  "expiry_date": "2027-06-30",
  "unit_cost": 500,
  "total_value": 2500000,
  "daily_consumption_avg": 150,
  "days_until_stockout": 33,
  "last_updated": "2026-03-17T00:00:00Z"
}
```

### 3.4. Materialized Views (PostgreSQL)

```sql
-- View: mv_daily_kpi_summary
-- Tinh toan hang ngay luc 00:30
CREATE MATERIALIZED VIEW mv_daily_kpi_summary AS
SELECT
  tenant_id,
  date_trunc('day', encounter_start_time) AS report_date,
  department_id,
  COUNT(*) AS total_encounters,
  COUNT(*) FILTER (WHERE encounter_type = 'outpatient') AS outpatient_count,
  COUNT(*) FILTER (WHERE encounter_type = 'inpatient') AS inpatient_count,
  COUNT(*) FILTER (WHERE encounter_type = 'emergency') AS emergency_count,
  AVG(wait_time_minutes) AS avg_wait_time,
  AVG(encounter_duration_minutes) AS avg_encounter_duration,
  SUM(total_billing_amount) AS total_revenue,
  SUM(insurance_covered_amount) AS insurance_revenue,
  SUM(patient_paid_amount) AS patient_revenue,
  COUNT(DISTINCT patient_id) AS unique_patients,
  COUNT(DISTINCT doctor_id) AS active_doctors
FROM encounters
GROUP BY tenant_id, date_trunc('day', encounter_start_time), department_id;

-- View: mv_monthly_disease_stats
-- Tinh toan hang thang luc 01:00 ngay 1
CREATE MATERIALIZED VIEW mv_monthly_disease_stats AS
SELECT
  tenant_id,
  date_trunc('month', e.encounter_start_time) AS report_month,
  d.icd_code,
  d.icd_name_vi,
  d.icd_chapter,
  e.department_id,
  COUNT(*) AS case_count,
  COUNT(*) FILTER (WHERE p.gender = 'M') AS male_count,
  COUNT(*) FILTER (WHERE p.gender = 'F') AS female_count,
  jsonb_object_agg(
    age_group,
    group_count
  ) AS age_distribution
FROM encounters e
JOIN encounter_diagnoses d ON e.id = d.encounter_id
JOIN patients p ON e.patient_id = p.id
GROUP BY tenant_id, date_trunc('month', e.encounter_start_time),
         d.icd_code, d.icd_name_vi, d.icd_chapter, e.department_id;
```

---

## 4. API Endpoints

### 4.1. Dashboard APIs

| Method | Endpoint | Mo ta | Roles |
|--------|----------|-------|-------|
| GET | `/api/v1/analytics/dashboards` | Lay danh sach dashboard | All authenticated |
| GET | `/api/v1/analytics/dashboards/:id` | Lay chi tiet dashboard voi widgets | All authenticated |
| POST | `/api/v1/analytics/dashboards` | Tao dashboard moi | Admin, DepartmentHead |
| PUT | `/api/v1/analytics/dashboards/:id` | Cap nhat dashboard | Owner, Admin |
| DELETE | `/api/v1/analytics/dashboards/:id` | Xoa dashboard (chi custom) | Owner, Admin |
| POST | `/api/v1/analytics/dashboards/:id/clone` | Nhan ban dashboard | Admin, DepartmentHead |

### 4.2. Widget / KPI APIs

| Method | Endpoint | Mo ta | Roles |
|--------|----------|-------|-------|
| GET | `/api/v1/analytics/widgets/:id/data` | Lay du lieu cua widget | All authenticated |
| POST | `/api/v1/analytics/widgets/:dashboardId` | Them widget vao dashboard | Owner, Admin |
| PUT | `/api/v1/analytics/widgets/:id` | Cap nhat cau hinh widget | Owner, Admin |
| DELETE | `/api/v1/analytics/widgets/:id` | Xoa widget | Owner, Admin |

### 4.3. KPI Snapshot APIs

| Method | Endpoint | Mo ta | Roles |
|--------|----------|-------|-------|
| GET | `/api/v1/analytics/kpi/operational` | KPI van hanh (F09-01) | Admin, DepartmentHead, Doctor |
| GET | `/api/v1/analytics/kpi/clinical` | KPI lam sang (F09-02) | Admin, DepartmentHead, Doctor |
| GET | `/api/v1/analytics/kpi/financial` | KPI tai chinh (F09-03) | Admin, Finance |
| GET | `/api/v1/analytics/kpi/doctor-performance` | Hieu suat bac si (F09-05) | Admin, DepartmentHead |
| GET | `/api/v1/analytics/kpi/doctor-performance/me` | Hieu suat ca nhan bac si | Doctor |

**Query Parameters chung cho KPI APIs**:
```
?period_type=daily|weekly|monthly|quarterly|yearly
&date_from=2026-01-01
&date_to=2026-03-17
&department_id=uuid
&facility_id=uuid
&compare_previous=true
```

### 4.4. Phan tich chuyen sau APIs

| Method | Endpoint | Mo ta | Roles |
|--------|----------|-------|-------|
| GET | `/api/v1/analytics/patients` | Phan tich benh nhan (F09-04) | Admin, DepartmentHead |
| GET | `/api/v1/analytics/diseases` | Thong ke benh tat (F09-06) | Admin, DepartmentHead, Doctor |
| GET | `/api/v1/analytics/prescriptions` | Phan tich don thuoc (F09-07) | Admin, DepartmentHead, Pharmacist |
| GET | `/api/v1/analytics/appointments` | Phan tich lich hen (F09-08) | Admin, DepartmentHead, Receptionist |
| GET | `/api/v1/analytics/revenue` | Phan tich doanh thu (F09-09) | Admin, Finance |
| GET | `/api/v1/analytics/inventory` | Phan tich ton kho (F09-10) | Admin, Pharmacist |
| GET | `/api/v1/analytics/laboratory` | Phan tich xet nghiem (F09-11) | Admin, DepartmentHead, LabTech |
| GET | `/api/v1/analytics/imaging` | Phan tich CDHA (F09-12) | Admin, DepartmentHead |
| POST | `/api/v1/analytics/cohort` | Tao phan tich cohort (F09-13) | Admin, DepartmentHead |
| GET | `/api/v1/analytics/cohort/:id` | Lay ket qua cohort | Admin, DepartmentHead |
| GET | `/api/v1/analytics/retention` | Phan tich luu giu BN (F09-14) | Admin |
| GET | `/api/v1/analytics/satisfaction` | Phan tich hai long (F09-15) | Admin, QualityManager |
| GET | `/api/v1/analytics/forecast/:metric` | Du bao (F09-16) | Admin, Finance, DepartmentHead |

### 4.5. Report Builder APIs

| Method | Endpoint | Mo ta | Roles |
|--------|----------|-------|-------|
| GET | `/api/v1/analytics/reports` | Danh sach bao cao tuy chinh | All authenticated |
| GET | `/api/v1/analytics/reports/:id` | Chi tiet bao cao | Owner, shared users |
| POST | `/api/v1/analytics/reports` | Tao bao cao moi (F09-19) | Admin, DepartmentHead, Doctor |
| PUT | `/api/v1/analytics/reports/:id` | Cap nhat bao cao | Owner, Admin |
| DELETE | `/api/v1/analytics/reports/:id` | Xoa bao cao | Owner, Admin |
| POST | `/api/v1/analytics/reports/:id/execute` | Chay bao cao va lay du lieu | Owner, shared users |
| GET | `/api/v1/analytics/reports/data-sources` | Danh sach data sources kha dung | Admin, DepartmentHead, Doctor |
| GET | `/api/v1/analytics/reports/data-sources/:name/fields` | Danh sach truong cua data source | Admin, DepartmentHead, Doctor |

### 4.6. Export APIs

| Method | Endpoint | Mo ta | Roles |
|--------|----------|-------|-------|
| POST | `/api/v1/analytics/export` | Tao job xuat du lieu (F09-18) | All authenticated |
| GET | `/api/v1/analytics/export/:jobId/status` | Kiem tra trang thai xuat | Requester |
| GET | `/api/v1/analytics/export/:jobId/download` | Tai file xuat | Requester |

**Request body cho export**:
```json
{
  "report_type": "dashboard_widget | custom_report | kpi",
  "report_id": "uuid",
  "format": "csv | xlsx | pdf",
  "filters": {
    "date_from": "2026-01-01",
    "date_to": "2026-03-17",
    "department_id": "uuid"
  },
  "options": {
    "include_header": true,
    "include_logo": true,
    "watermark": false
  }
}
```

### 4.7. Schedule APIs

| Method | Endpoint | Mo ta | Roles |
|--------|----------|-------|-------|
| GET | `/api/v1/analytics/schedules` | Danh sach lich gui bao cao | Admin, DepartmentHead |
| POST | `/api/v1/analytics/schedules` | Tao lich gui (F09-20) | Admin, DepartmentHead |
| PUT | `/api/v1/analytics/schedules/:id` | Cap nhat lich gui | Owner, Admin |
| DELETE | `/api/v1/analytics/schedules/:id` | Xoa lich gui | Owner, Admin |
| POST | `/api/v1/analytics/schedules/:id/toggle` | Kich hoat / tam dung | Owner, Admin |
| GET | `/api/v1/analytics/schedules/:id/logs` | Lich su gui | Owner, Admin |
| POST | `/api/v1/analytics/schedules/:id/test` | Gui test email | Owner, Admin |

### 4.8. BI Integration APIs

| Method | Endpoint | Mo ta | Roles |
|--------|----------|-------|-------|
| GET | `/api/v1/analytics/bi/connections` | Danh sach BI connections | Admin |
| POST | `/api/v1/analytics/bi/connections` | Tao BI connection + API key | Admin |
| DELETE | `/api/v1/analytics/bi/connections/:id` | Xoa BI connection | Admin |
| POST | `/api/v1/analytics/bi/connections/:id/rotate-key` | Doi API key | Admin |
| GET | `/api/v1/bi/data/:dataSource` | BI data endpoint (API key auth) | BI API Key |
| GET | `/api/v1/bi/metadata` | Data dictionary cho BI tools | BI API Key |

---

## 5. Business Rules

### 5.1. Quy tac chung

| ID | Quy tac | Mo ta | Muc do |
|----|---------|-------|--------|
| BR-09-001 | Data Isolation | Moi truy van analytics PHAI loc theo tenant_id cua user hien tai. Khong bao gio cho phep truy van cheo tenant. | Bat buoc |
| BR-09-002 | RBAC Enforcement | Moi API endpoint PHAI kiem tra role cua user. Bac si chi xem du lieu lien quan den minh va khoa minh. Finance chi xem du lieu tai chinh. | Bat buoc |
| BR-09-003 | No PII in Exports | Bao cao tong hop KHONG duoc chua PII (ten, ma benh nhan, CCCD). Chi hien thi aggregate data. | Bat buoc |
| BR-09-004 | Audit All Access | Moi thao tac xem bao cao, xuat du lieu, tao/sua bao cao PHAI duoc ghi audit log. | Bat buoc |
| BR-09-005 | Data Freshness | Dashboard van hanh (F09-01) cap nhat toi da moi 60 giay. Bao cao phan tich co the delay toi 1 gio. | Bat buoc |
| BR-09-006 | Query Timeout | Moi truy van analytics PHAI co timeout 30 giay. Tra ve loi neu vuot thoi gian. | Bat buoc |
| BR-09-007 | Export Size Limit | File xuat toi da 500,000 dong va 50MB. Tren nguong nay, tu choi va goi y bo loc hep hon. | Bat buoc |

### 5.2. Quy tac KPI

| ID | Quy tac | Mo ta |
|----|---------|-------|
| BR-09-010 | KPI Calculation Frequency | KPI hourly: tinh moi gio. KPI daily: tinh luc 00:30. KPI monthly: tinh luc 01:00 ngay 1. |
| BR-09-011 | KPI Comparison | Khi hien thi KPI, luon kem theo so sanh voi ky truoc do (ngay truoc, tuan truoc, thang truoc). Hien thi % tang/giam va mui ten chi huong. |
| BR-09-012 | KPI Threshold Alert | Moi KPI co the cau hinh nguong canh bao (warning, critical). Gui notification khi vuot nguong. |
| BR-09-013 | Clinical KPI Standards | Cac KPI lam sang phai tuan thu Thong tu 54/2017/TT-BYT (Bo tieu chi ung dung CNTT) va chi tieu chat luong benh vien theo BYT. |

### 5.3. Quy tac bao cao tu dong

| ID | Quy tac | Mo ta |
|----|---------|-------|
| BR-09-020 | Schedule Limit | Toi da 20 lich gui bao cao / tenant. |
| BR-09-021 | Recipient Limit | Toi da 10 nguoi nhan / lich gui. |
| BR-09-022 | No PII via Email | Email bao cao chi chua du lieu tong hop. Neu can du lieu chi tiet, gui link dang nhap he thong. |
| BR-09-023 | Retry Policy | Gui that bai -> retry 3 lan (khoang cach 5 phut). Sau 3 lan that bai, thong bao admin va tam dung lich. |
| BR-09-024 | Schedule Timezone | Lich gui theo timezone Viet Nam (Asia/Ho_Chi_Minh, UTC+7). |

### 5.4. Quy tac BI Integration

| ID | Quy tac | Mo ta |
|----|---------|-------|
| BR-09-030 | API Key Rotation | API key cho BI tools PHAI duoc doi moi (rotate) toi thieu 90 ngay / lan. He thong canh bao 14 ngay truoc khi het han. |
| BR-09-031 | Rate Limiting | BI API: toi da 100 requests/phut/API key. Vuot nguong -> tra ve 429 Too Many Requests. |
| BR-09-032 | Read-Only Access | BI tools chi co quyen READ. Khong bao gio cho phep INSERT/UPDATE/DELETE qua BI connection. |
| BR-09-033 | Data Domain Restriction | Moi BI API key chi duoc truy cap cac data domain duoc chi dinh khi tao (VD: chi tai chinh, chi lam sang). |
| BR-09-034 | PHI Masking | Du lieu tra ve cho BI tools PHAI duoc mask PII theo cau hinh. Mac dinh: mask patient_name, patient_id, cccd. |

### 5.5. Quy tac du bao

| ID | Quy tac | Mo ta |
|----|---------|-------|
| BR-09-040 | Minimum Data Requirement | Can toi thieu 90 ngay du lieu lich su de bat dau du bao. Hien thi thong bao "Chua du du lieu" neu chua du. |
| BR-09-041 | Model Retraining | Mo hinh du bao tu dong re-train hang tuan. Ghi nhan model version va accuracy. |
| BR-09-042 | Forecast Disclaimer | Moi bieu do du bao PHAI hien thi dong chu "Du bao mang tinh tham khao. Ket qua thuc te co the khac biet." |
| BR-09-043 | No Clinical Forecasting | Module nay CHI du bao cac chi so van hanh/tai chinh. KHONG du bao ket qua lam sang cua benh nhan (de tranh phan loai SaMD Category II+). |

---

## 6. Wireframe Descriptions

### 6.1. Man hinh Dashboard van hanh (F09-01)

```
+------------------------------------------------------------------+
| [Logo BV]  Dashboard Van Hanh         [Co so: ▼ Tat ca]  [17/03] |
|------------------------------------------------------------------|
| +----------+ +----------+ +----------+ +----------+ +----------+ |
| | LUOT KHAM| | DANG CHO | | DOANH THU| |CONG SUAT | |  DON THUOC|
| |   324    | |    28    | | 125.5tr  | | GIUONG   | |   280    |
| | ↑ +12%   | | (real-   | | ↑ +8%   | |  85%     | |  (da phat)|
| | vs hqua  | |  time)   | | vs hqua  | | 170/200  | | ↓ -5%    |
| +----------+ +----------+ +----------+ +----------+ +----------+ |
|                                                                    |
| +-----------------------------+ +--------------------------------+ |
| | Doanh thu tich luy theo gio | | Phan bo luot kham theo khoa   | |
| | [Line chart: 7h -> 17h]     | | [Bar chart: Noi, Ngoai, Nhi]  | |
| |                              | |                                | |
| +-----------------------------+ +--------------------------------+ |
|                                                                    |
| +-----------------------------+ +--------------------------------+ |
| | XN dang cho: 45             | | Lich hen sap toi               | |
| | CDHA dang cho: 12           | | [Table: 5 lich hen gan nhat]   | |
| | [Progress bars]             | |                                | |
| +-----------------------------+ +--------------------------------+ |
|                                                                    |
| [Auto refresh: moi 60s]                [Xuat PDF] [Xuat Excel]   |
+------------------------------------------------------------------+
```

**Mo ta tuong tac**:
- 5 KPI card o tren cung: click vao de xem chi tiet (drill-down)
- Bieu do doanh thu: hover de xem so chinh xac theo gio, click de xem breakdown
- Dropdown "Co so": loc toan bo dashboard theo chi nhanh
- Date picker mac dinh hom nay, cho phep chon ngay khac
- Auto refresh icon nhay khi dang cap nhat, click de tam dung

### 6.2. Man hinh KPI lam sang (F09-02)

```
+------------------------------------------------------------------+
| KPI Lam sang          [Khoa: ▼ Tat ca] [Ky: ▼ Thang nay]        |
|------------------------------------------------------------------|
| +-------------------+ +-------------------+ +-------------------+ |
| | TG CHO KHAM TB    | | TG KHAM TB        | | TAI KHAM 30 NGAY | |
| |    25 phut        | |    18 phut         | |    8.5%           | |
| |  ↓ Giam 10%       | |  → Khong doi       | |  ↑ Tang 2%        | |
| | [Trend sparkline] | | [Trend sparkline]  | | [Trend sparkline] | |
| +-------------------+ +-------------------+ +-------------------+ |
|                                                                    |
| +-------------------+ +-------------------+ +-------------------+ |
| | HOAN THANH BA     | | PATHWAY COMPLY    | | TAT XN TB         | |
| |    92%            | |    78%             | |    45 phut         | |
| |  ↑ Tot            | |  Muc tieu: 85%    | | SLA: 60 phut      | |
| | [Trend sparkline] | | [Progress bar]     | | [Trend sparkline] | |
| +-------------------+ +-------------------+ +-------------------+ |
|                                                                    |
| +--------------------------------------------------------------+ |
| | Xu huong KPI theo thoi gian                                    | |
| | [Multi-line chart: 6 KPIs tren 1 bieu do, toggle on/off]      | |
| | [X: thoi gian | Y: gia tri | Duong muc tieu dashed]           | |
| +--------------------------------------------------------------+ |
|                                                                    |
| +-------------------------------+ +-----------------------------+ |
| | KPI theo khoa                  | | Canh bao KPI               | |
| | [Heatmap: khoa vs KPI]         | | ⚠ Khoa Nhi: TG cho > 40p  | |
| |                                | | ⚠ Khoa Ngoai: TAT XN > SLA| |
| +-------------------------------+ +-----------------------------+ |
+------------------------------------------------------------------+
```

### 6.3. Man hinh Report Builder (F09-19)

```
+------------------------------------------------------------------+
| Tao bao cao moi                                     [Luu] [Huy]  |
|------------------------------------------------------------------|
| Ten bao cao: [_____________________________]                      |
|                                                                    |
| +--BUOC 1: CHON NGUON DU LIEU-----+                              |
| | [ ] Luot kham (Encounters)       |                              |
| | [x] Doanh thu (Payments)         |                              |
| | [ ] Don thuoc (Prescriptions)    |                              |
| | [ ] Xet nghiem (Lab Orders)      |                              |
| | [ ] Benh nhan (Patients)         |                              |
| | [ ] Lich hen (Appointments)      |                              |
| | [ ] Ton kho (Inventory)          |                              |
| +----------------------------------+                              |
|                                                                    |
| +--BUOC 2: CHON TRUONG DU LIEU----+ +--BUOC 3: BO LOC---------+ |
| | Keo tha truong vao vung "Cot"    | | Ngay: [01/01] -> [17/03] | |
| |                                   | | Khoa: [▼ Tat ca]         | |
| | [Cot]:    | payment_date          | | Trang thai: [▼ Tat ca]   | |
| |           | department_name        | | Bac si: [▼ Tat ca]       | |
| | [Gia tri]:| SUM(amount)           | +-------------------------+ |
| |           | COUNT(*)              |                              |
| | [Nhom]:   | department_name       |                              |
| |           | MONTH(payment_date)   |                              |
| +-----------------------------------+                              |
|                                                                    |
| +--BUOC 4: CHON BIEU DO-----------+                              |
| | (o) Bang      ( ) Bar chart      |                              |
| | ( ) Line      ( ) Pie chart      |                              |
| | ( ) Scatter   ( ) Heatmap        |                              |
| +----------------------------------+                              |
|                                                                    |
| +--PREVIEW-------------------------------------------------------+|
| | Doanh thu theo khoa - Thang 1-3/2026                           ||
| | +----------+----------+----------+----------+                   ||
| | | Khoa     | Thang 1  | Thang 2  | Thang 3  |                  ||
| | +----------+----------+----------+----------+                   ||
| | | Noi      | 850tr    | 920tr    | 880tr    |                  ||
| | | Ngoai    | 720tr    | 680tr    | 750tr    |                  ||
| | | Nhi      | 450tr    | 520tr    | 490tr    |                  ||
| | +----------+----------+----------+----------+                   ||
| +----------------------------------------------------------------+|
|                                                                    |
| [Chia se voi: ▼ Chi minh toi]     [Xuat CSV] [Xuat PDF]          |
+------------------------------------------------------------------+
```

### 6.4. Man hinh Phan tich benh tat (F09-06)

```
+------------------------------------------------------------------+
| Thong ke benh tat       [Khoa: ▼ Tat ca] [Ky: ▼ Quy 1/2026]     |
|------------------------------------------------------------------|
| +--------------------------------------------------------------+ |
| | Top 20 ma ICD-10 pho bien nhat                                | |
| | [Horizontal bar chart]                                         | |
| | J06.9  Nhiem trung ho hap tren     ████████████████ 2,340     | |
| | I10    Tang huyet ap               ████████████ 1,850          | |
| | E11    Dai thao duong type 2       ██████████ 1,520            | |
| | K29    Viem da day                 ████████ 1,200              | |
| | M54    Dau lung                    ███████ 1,050               | |
| | ...                                                            | |
| +--------------------------------------------------------------+ |
|                                                                    |
| +-----------------------------+ +--------------------------------+ |
| | Phan bo theo nhom ICD-10    | | Xu huong theo thoi gian        | |
| | [Pie/Donut chart]           | | [Multi-line: top 5 nhom benh]  | |
| | Nhiem trung: 28%            | | [X: thang | Y: so ca]          | |
| | Tuan hoan: 22%              | |                                | |
| | Noi tiet: 15%               | |                                | |
| | ...                          | |                                | |
| +-----------------------------+ +--------------------------------+ |
|                                                                    |
| +--------------------------------------------------------------+ |
| | Heat map: Ma benh vs Thang (phat hien mua vu)                 | |
| | [Rows: top 10 ICD | Cols: 12 thang | Color: so ca]            | |
| +--------------------------------------------------------------+ |
|                                                                    |
| ⚠ Canh bao: J09 (Cum) tang 150% trong 2 tuan qua               |
|                                        [Xuat BYT] [Xuat CSV]     |
+------------------------------------------------------------------+
```

### 6.5. Man hinh Gui bao cao tu dong (F09-20)

```
+------------------------------------------------------------------+
| Quan ly lich gui bao cao                       [+ Tao lich moi]   |
|------------------------------------------------------------------|
| +--------------------------------------------------------------+ |
| | Ten              | Bao cao        | Tan suat  | Trang thai   | |
| |------------------+----------------+-----------+--------------| |
| | Bao cao sang     | Dashboard VH   | Hang ngay | ✓ Hoat dong  | |
| | Tong ket tuan    | KPI Lam sang   | Hang tuan | ✓ Hoat dong  | |
| | Bao cao thang    | KPI Tai chinh  | Hang thang| ⏸ Tam dung   | |
| +--------------------------------------------------------------+ |
|                                                                    |
| --- Tao lich moi ---                                              |
| Ten lich gui: [_____________________________]                     |
| Chon bao cao: [▼ Dashboard van hanh         ]                     |
| Dinh dang:    (o) PDF dinh kem  ( ) Link truy cap                |
|                                                                    |
| Tan suat:     (o) Hang ngay    ( ) Hang tuan   ( ) Hang thang    |
| Gio gui:      [07:00]                                             |
| (Neu hang tuan) Thu: [ ] T2 [x] T3 [ ] T4...                     |
| (Neu hang thang) Ngay: [1]                                       |
|                                                                    |
| Nguoi nhan:                                                       |
| [x] BS. Nguyen Van A (a@hospital.vn)                             |
| [x] BS. Tran Thi B (b@hospital.vn)                               |
| [ Them nguoi nhan... ]                                            |
|                                                                    |
| [Preview email]                        [Luu & Kich hoat] [Huy]   |
+------------------------------------------------------------------+
```

---

## 7. Integration Points

### 7.1. Tich hop noi bo (voi cac module EMR khac)

| Module nguon | Du lieu nhan | Phuong thuc | Tan suat |
|--------------|-------------|-------------|----------|
| M01 - Quan ly benh nhan | Demographics, nhom benh nhan, bao hiem | Kafka event: `patient.created`, `patient.updated` | Real-time |
| M02 - Lich hen | Lich hen, trang thai, no-show, check-in/out | Kafka event: `appointment.*` | Real-time |
| M03 - Benh an dien tu | Encounter, chan doan ICD-10, SOAP, vitals | Kafka event: `encounter.*`, `diagnosis.*` | Real-time |
| M04 - Don thuoc & Duoc | Don thuoc, thuoc, tuong tac, chi phi | Kafka event: `prescription.*` | Real-time |
| M05 - Xet nghiem | Chi dinh, ket qua, TAT, critical values | Kafka event: `lab_order.*`, `lab_result.*` | Real-time |
| M06 - CDHA | Chi dinh, ket qua, TAT, modality | Kafka event: `imaging_order.*` | Real-time |
| M07 - Thanh toan | Doanh thu, phuong thuc, BHYT, claim | Kafka event: `payment.*`, `claim.*` | Real-time |
| M08 - Ton kho | Ton kho, nhap xuat, han dung, gia tri | Kafka event: `inventory.*` | Real-time |
| M10 - Quan tri | Users, roles, departments, facilities | REST API (sync on demand) | On demand |
| M12 - Cong BN | Khao sat hai long, danh gia | Kafka event: `survey.submitted` | Real-time |
| M14 - Dieu duong | Giuong benh, cong suat, MAR, shift | Kafka event: `bed.*`, `nursing.*` | Real-time |
| M15 - Phong mo | Lich mo, OR utilization, thoi gian | Kafka event: `surgery.*` | Real-time |

### 7.2. Tich hop ben ngoai

| He thong | Muc dich | Phuong thuc | Ghi chu |
|----------|----------|-------------|---------|
| Power BI | Bao cao nang cao, drill-through | OData API + DirectQuery | Yeu cau Power BI Pro license |
| Metabase | Self-service analytics | JDBC (read-only replica) | Open source, self-hosted |
| Apache Superset | Dashboard nang cao | JDBC/SQLAlchemy | Open source, self-hosted |
| Email server (SMTP) | Gui bao cao dinh ky | SMTP qua Kafka (async) | Dung MailHog dev, SES/SendGrid production |
| SYT/BYT Portal | Bao cao benh truyen nhiem, KPI BYT | REST API / manual export | Theo mau quy dinh |
| BHXH Gateway | Du lieu giam dinh (bao cao tong hop) | XML 4210 (qua M13) | Lien ket qua Module 13 |

### 7.3. Kafka Topics

```
# Analytics Engine lang nghe cac topics sau:
analytics.encounter.created
analytics.encounter.completed
analytics.appointment.status_changed
analytics.payment.completed
analytics.prescription.issued
analytics.prescription.dispensed
analytics.lab_order.result_available
analytics.imaging_order.result_available
analytics.inventory.stock_changed
analytics.survey.submitted
analytics.bed.status_changed
analytics.surgery.completed

# Analytics Engine phat cac topics:
analytics.kpi.threshold_exceeded    -> Notification service
analytics.report.generated          -> Email service
analytics.export.completed          -> Notification service
analytics.forecast.updated          -> Dashboard real-time
```

---

## 8. Non-functional Requirements

### 8.1. Hieu nang (Performance)

| Chi so | Yeu cau | Mo ta |
|--------|---------|-------|
| Dashboard load time | < 3 giay | Thoi gian tai dashboard van hanh lan dau |
| Widget refresh | < 2 giay | Thoi gian refresh du lieu 1 widget |
| KPI query response | < 1 giay | Thoi gian tra ket qua KPI API |
| Analytics query response | < 5 giay | Thoi gian tra ket qua phan tich chuyen sau |
| Report builder execute | < 10 giay | Thoi gian chay bao cao tuy chinh (< 10,000 dong) |
| Export job (CSV/Excel) | < 30 giay | Thoi gian xuat 100,000 dong |
| Export job (PDF) | < 60 giay | Thoi gian xuat PDF 100 trang |
| Concurrent dashboard users | 50 users / tenant | Dong thoi xem dashboard cung luc |
| Kafka consumer lag | < 5 phut | Do tre toi da giua event phat sinh va du lieu analytics cap nhat |

### 8.2. Kha dung (Availability)

| Chi so | Yeu cau |
|--------|---------|
| Uptime | 99.5% (cho phep ~44 gio downtime / nam) |
| Scheduled maintenance | Ngoai gio lam viec (22:00 - 05:00 ICT) |
| Data freshness SLA | Dashboard: < 2 phut. Bao cao: < 1 gio. Du bao: < 24 gio. |
| Backup | Analytics data backup hang ngay. Retention: 1 nam. |

### 8.3. Kha nang mo rong (Scalability)

| Chi so | Yeu cau |
|--------|---------|
| Tenants | Ho tro toi 500 tenants dong thoi |
| Data volume / tenant | Toi 10 trieu encounters / nam / tenant |
| Elasticsearch cluster | 3 nodes toi thieu, tu dong scale theo data volume |
| Kafka partitions | Toi thieu 6 partitions / topic de dam bao throughput |
| Materialized view refresh | Khong anh huong > 5% hieu nang OLTP database |

### 8.4. Bao mat (Security)

| Yeu cau | Mo ta | Tham chieu |
|---------|-------|------------|
| Data Isolation | Moi tenant co Elasticsearch index rieng. Query PHAI filter tenant_id. | NĐ 13/2023, HIPAA |
| Encryption at Rest | Elasticsearch data encrypted AES-256. | M16, HIPAA Security Rule |
| Encryption in Transit | TLS 1.3 cho moi API call. | M16 |
| PII Masking | Du lieu trong analytics index KHONG chua PII truc tiep. Su dung pseudo-IDs. | NĐ 13/2023, GDPR |
| Audit Trail | Moi truy van analytics, xuat du lieu, tao bao cao deu duoc ghi log bat bien. | Thong tu 46/2018 |
| RBAC | 8 roles voi quyen truy cap analytics khac nhau (xem chi tiet Section 5). | M16 |
| API Key Security | API key cho BI tools: hashed (bcrypt), co expiry, IP whitelist. | OWASP |
| Rate Limiting | API analytics: 200 req/phut/user. BI API: 100 req/phut/key. | — |
| Data Retention | KPI snapshots: giu toi thieu 5 nam (theo Thong tu 46/2018 ve ho so benh an). | TT 46/2018 |
| De-identification | Cohort analysis va research exports PHAI de-identify data truoc khi tra ve. | NĐ 13/2023, HIPAA |

### 8.5. Kha nang su dung (Usability)

| Yeu cau | Mo ta |
|---------|-------|
| Responsive Design | Dashboard hoat dong tren desktop (1920x1080), tablet (1024x768) va TV (1080p+). |
| Language | Giao dien hoan toan tieng Viet. Thuat ngu y khoa co the toggle Viet-Anh. |
| Chart Accessibility | Bieu do co tooltip, legend ro rang. Ho tro xuat du lieu bang cho nguoi dung screen reader. |
| Loading States | Skeleton loading cho dashboard va bieu do. Khong de trang trang khi dang tai. |
| Error Handling | Hien thi thong bao loi ro rang khi query that bai. Goi y giai phap (thu lai, thu hep bo loc). |
| Empty States | Hien thi huong dan khi chua co du lieu (VD: "He thong can it nhat 7 ngay du lieu de hien thi bieu do xu huong"). |
| Print Friendly | Dashboard co che do in (an menu, dieu chinh layout) cho in truc tiep tu trinh duyet. |

---

## 9. FHIR Mapping

### 9.1. FHIR Resources lien quan

Module Bao cao & Phan tich khong truc tiep tao FHIR Resources, nhung su dung du lieu tu cac FHIR Resources cua cac module khac de tong hop. Khi xuat du lieu qua BI API hoac FHIR Bulk Export, can map ve cac resources sau:

| FHIR Resource | Ung dung trong M09 | Mo ta |
|---------------|-------------------|-------|
| `MeasureReport` | Bao cao KPI, chi so chat luong | Bao cao ket qua do luong theo chuan FHIR Quality Reporting |
| `Measure` | Dinh nghia KPI | Dinh nghia cach tinh moi KPI theo chuan FHIR |
| `Bundle` | Xuat du lieu tong hop | Gom nhieu resources khi export |
| `Parameters` | Tham so truy van analytics | Tham so dau vao cho $evaluate-measure operation |

### 9.2. FHIR Operations

| Operation | Endpoint | Mo ta |
|-----------|----------|-------|
| `$evaluate-measure` | `Measure/:id/$evaluate-measure` | Tinh toan KPI theo dinh nghia Measure |
| `$data-requirements` | `Measure/:id/$data-requirements` | Tra ve cac du lieu can thiet de tinh KPI |
| `Bulk Data Export` | `/$export` | Xuat du lieu lon (lien ket voi M13 F13-25) |

### 9.3. Measure Resource vi du

```json
{
  "resourceType": "Measure",
  "id": "average-wait-time",
  "url": "https://emr.example.vn/fhir/Measure/average-wait-time",
  "name": "AverageWaitTime",
  "title": "Thoi gian cho kham trung binh",
  "status": "active",
  "description": "Thoi gian trung binh tu khi benh nhan check-in den khi bat dau encounter",
  "scoring": {
    "coding": [
      {
        "system": "http://terminology.hl7.org/CodeSystem/measure-scoring",
        "code": "continuous-variable"
      }
    ]
  },
  "type": [
    {
      "coding": [
        {
          "system": "http://terminology.hl7.org/CodeSystem/measure-type",
          "code": "process"
        }
      ]
    }
  ],
  "group": [
    {
      "population": [
        {
          "code": {
            "coding": [
              {
                "system": "http://terminology.hl7.org/CodeSystem/measure-population",
                "code": "measure-observation"
              }
            ]
          },
          "criteria": {
            "language": "text/cql",
            "expression": "WaitTimeMinutes"
          }
        }
      ]
    }
  ]
}
```

### 9.4. MeasureReport Resource vi du

```json
{
  "resourceType": "MeasureReport",
  "status": "complete",
  "type": "summary",
  "measure": "https://emr.example.vn/fhir/Measure/average-wait-time",
  "date": "2026-03-17",
  "period": {
    "start": "2026-03-01",
    "end": "2026-03-17"
  },
  "group": [
    {
      "measureScore": {
        "value": 25,
        "unit": "minutes",
        "system": "http://unitsofmeasure.org",
        "code": "min"
      }
    }
  ]
}
```

### 9.5. Luu y FHIR Compliance

- MeasureReport la cach chuan de bao cao KPI qua FHIR API
- Khi tich hop voi he thong ben ngoai (SYT, HIE), su dung FHIR MeasureReport de chia se chi so chat luong
- FHIR Bulk Data Export ($export) cho phep BI tools lay du lieu lon hieu qua — lien ket voi M13 F13-25
- Phan loai theo 21st Century Cures Act: module bao cao KHONG duoc chan (block) viec chia se du lieu chat luong qua API

---

## 10. MVP vs Post-MVP

### 10.1. Phan loai tinh nang

Theo 00-project-plan.md, Module 9 thuoc **Post-MVP Phase 5 (Sep-Oct 2026)**. Tuy nhien, trong noi bo module, can phan chia them:

#### Post-MVP Phase 5A (Sprint 11-12, Sep 2026) — Core Analytics

| # | Tinh nang | Ly do uu tien |
|---|-----------|--------------|
| F09-01 | Dashboard van hanh | Nhu cau quan ly hang ngay, cao nhat |
| F09-02 | KPI lam sang | Yeu cau Thong tu 54/2017 ve chat luong |
| F09-03 | KPI tai chinh | Nhu cau quan ly tai chinh co ban |
| F09-04 | Phan tich benh nhan | Analytics co ban, du lieu tu M01 san co |
| F09-05 | Hieu suat bac si | Nhu cau quan ly nhan su y te |
| F09-06 | Thong ke benh tat | Yeu cau bao cao BYT ve dich te |
| F09-18 | Xuat du lieu | Can thiet cho moi bao cao khac |

**Tieu chi hoan thanh Phase 5A**: Dashboard van hanh hoat dong real-time, 6 KPI chinh co du lieu, xuat CSV/Excel/PDF hoat dong.

#### Post-MVP Phase 5B (Sprint 13-14, Oct 2026) — Advanced Analytics

| # | Tinh nang | Ly do |
|---|-----------|-------|
| F09-07 | Phan tich don thuoc | Phu thuoc M04 hoan thien |
| F09-08 | Phan tich lich hen | Phu thuoc M02 du lieu lon |
| F09-09 | Phan tich doanh thu | Mo rong F09-03, can du lieu dai han |
| F09-10 | Phan tich ton kho | Phu thuoc M08 hoan thien |
| F09-11 | Phan tich xet nghiem | Phu thuoc M05 hoan thien |
| F09-12 | Phan tich CDHA | Phu thuoc M06 hoan thien |
| F09-19 | Tao bao cao tuy chinh | Report builder phuc tap, can data sources on dinh |
| F09-20 | Gui bao cao tu dong | Phu thuoc F09-19 va email infrastructure |

**Tieu chi hoan thanh Phase 5B**: Tat ca bao cao phan tich chuyen sau hoat dong, report builder cho phep tao toi thieu 5 loai bao cao, lich gui tu dong hoat dong.

#### Post-MVP Phase 6+ (Nov-Dec 2026) — Intelligence

| # | Tinh nang | Ly do |
|---|-----------|-------|
| F09-13 | Phan tich cohort | Phuc tap, can du lieu lon va de-identification |
| F09-14 | Phan tich luu giu BN | Can it nhat 3 thang du lieu |
| F09-15 | Phan tich hai long | Phu thuoc M12 Patient Portal co khao sat |
| F09-16 | Phan tich du bao | Can toi thieu 90 ngay du lieu + ML infrastructure |
| F09-17 | Tich hop BI | Can analytics database on dinh truoc khi mo cho BI tools |

**Tieu chi hoan thanh Phase 6+**: Cohort analysis hoat dong voi de-identification, du bao co MAPE < 20%, toi thieu 1 BI tool ket noi thanh cong.

### 10.2. Dependencies Map

```
Phase 5A (Core)                Phase 5B (Advanced)           Phase 6+ (Intelligence)

F09-01 Dashboard ──────────────────────────────────────────── F09-17 BI Integration
F09-02 KPI LS    ──────────── F09-11 XN Analysis             F09-13 Cohort
F09-03 KPI TC    ──────────── F09-09 Revenue Analysis        F09-16 Forecast
F09-04 BN Analysis                                            F09-14 Retention
F09-05 BS Performance         F09-07 Rx Analysis             F09-15 Satisfaction
F09-06 Disease Stats          F09-08 Appt Analysis
F09-18 Export    ──────────── F09-10 Inventory Analysis
                               F09-19 Report Builder ──────── F09-20 Auto Send
                                                              (F09-20 co the lam Phase 5B
                                                               voi scheduled dashboard)
```

### 10.3. Gia dinh va Rui ro

| # | Gia dinh / Rui ro | Loai | Bien phap |
|---|-------------------|------|-----------|
| 1 | Elasticsearch da duoc setup trong Phase 0 | Gia dinh | Xac nhan voi DevOps truoc Phase 5 |
| 2 | Kafka events tu cac module M01-M08 da co dinh dang on dinh | Gia dinh | Dinh nghia event schema contract truoc Phase 5 |
| 3 | Du lieu lich su it nhat 2 thang khi bat dau Phase 5 | Gia dinh | Dam bao MVP go-live thang 7 de tich luy du lieu |
| 4 | Hieu nang Elasticsearch bi bottleneck khi nhieu tenant | Rui ro | Index per tenant, monitoring, capacity planning |
| 5 | Report builder co the bi abuse (query nang) | Rui ro | Query timeout, rate limiting, max result set |
| 6 | Du bao (F09-16) khong chinh xac voi du lieu it | Rui ro | Hien thi disclaimer, MAPE threshold, fall back to simple trend |
| 7 | BI tools truy van truc tiep lam cham OLTP database | Rui ro | Bat buoc dung read-only replica hoac analytics DB rieng |
| 8 | Nhan vien khong quen dung dashboard dien tu | Rui ro | Training, UX don gian, pre-built dashboards |

### 10.4. Dinh nghia RBAC cho Module 9

| Role | Dashboard VH | KPI LS | KPI TC | BS Performance | Disease Stats | Cohort | Forecast | Report Builder | BI Admin | Export |
|------|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| SuperAdmin | Full | Full | Full | Full | Full | Full | Full | Full | Full | Full |
| Admin (BV) | Full | Full | Full | Full | Full | Full | Full | Full | Full | Full |
| DepartmentHead | Khoa minh | Khoa minh | Khong | Khoa minh | Khoa minh | Khoa minh | Khoa minh | Co | Khong | Co |
| Doctor | Han che | Han che | Khong | Chi ban than | Han che | Khong | Khong | Co | Khong | Co |
| Nurse | Han che | Khong | Khong | Khong | Khong | Khong | Khong | Khong | Khong | Khong |
| Pharmacist | Khong | Khong | Khong | Khong | Khong | Khong | Khong | Khong | Khong | Don thuoc |
| Finance | KPI TC | Khong | Full | Khong | Khong | Khong | TC | Co | Khong | TC |
| Receptionist | Lich hen | Khong | Khong | Khong | Khong | Khong | Khong | Khong | Khong | Lich hen |

**Ghi chu**: "Han che" = chi xem so lieu tong hop, khong xem chi tiet ca nhan benh nhan. "Khoa minh" = chi xem du lieu thuoc khoa duoc phan cong.

---

## Phu luc A: Danh sach KPI dinh nghia san

### KPI Van hanh (F09-01)

| KPI ID | Ten | Cong thuc | Don vi | Tan suat |
|--------|-----|----------|--------|----------|
| OP-001 | Tong luot kham ngay | COUNT(encounters WHERE date = today) | luot | Hourly |
| OP-002 | So benh nhan dang cho | COUNT(queue WHERE status = waiting) | nguoi | Real-time |
| OP-003 | Doanh thu ngay | SUM(payments WHERE date = today) | VND | Hourly |
| OP-004 | Cong suat giuong | COUNT(beds WHERE status = occupied) / COUNT(beds) * 100 | % | Hourly |
| OP-005 | Don thuoc da phat | COUNT(prescriptions WHERE status = dispensed AND date = today) | don | Hourly |
| OP-006 | XN dang cho | COUNT(lab_orders WHERE status IN (ordered, in_progress)) | chi dinh | Real-time |
| OP-007 | CDHA dang cho | COUNT(imaging_orders WHERE status IN (ordered, scheduled)) | chi dinh | Real-time |

### KPI Lam sang (F09-02)

| KPI ID | Ten | Cong thuc | Don vi | Muc tieu |
|--------|-----|----------|--------|----------|
| CL-001 | TG cho kham TB | AVG(encounter_start - check_in_time) | phut | < 30 |
| CL-002 | TG kham TB | AVG(encounter_end - encounter_start) | phut | 15-25 |
| CL-003 | Ty le tai kham 30 ngay | COUNT(readmission_30d) / COUNT(encounters) * 100 | % | < 10 |
| CL-004 | Ty le hoan thanh BA | COUNT(completed_records) / COUNT(encounters) * 100 | % | > 95 |
| CL-005 | Ty le tuan thu phac do | COUNT(pathway_compliant) / COUNT(encounters_with_pathway) * 100 | % | > 85 |
| CL-006 | Ty le xu ly canh bao | COUNT(alerts_addressed) / COUNT(alerts_triggered) * 100 | % | > 95 |
| CL-007 | TAT xet nghiem | AVG(result_time - order_time) | phut | < 60 |
| CL-008 | TAT CDHA | AVG(report_time - image_time) | phut | < 120 |

### KPI Tai chinh (F09-03)

| KPI ID | Ten | Cong thuc | Don vi | Muc tieu |
|--------|-----|----------|--------|----------|
| FN-001 | Doanh thu thang | SUM(payments WHERE period = month) | VND | Theo KPI BV |
| FN-002 | Doanh thu TB / luot kham | SUM(payments) / COUNT(encounters) | VND | Theo KPI BV |
| FN-003 | Ty le thu hoi cong no | SUM(collected) / SUM(billed) * 100 | % | > 95 |
| FN-004 | AR Aging > 90 ngay | SUM(unpaid WHERE days > 90) | VND | < 5% tong AR |
| FN-005 | Ty le BHYT / tong DT | SUM(insurance_payments) / SUM(total_payments) * 100 | % | Theo co cau BV |
| FN-006 | Ty le claim bi tu choi | COUNT(rejected_claims) / COUNT(total_claims) * 100 | % | < 5 |
| FN-007 | Chi phi thuoc TB / luot | SUM(drug_cost) / COUNT(encounters) | VND | Theo KPI BV |

---

## Phu luc B: Event Schema Contract (Kafka)

### Encounter Event

```json
{
  "event_type": "encounter.completed",
  "event_id": "uuid",
  "tenant_id": "uuid",
  "timestamp": "2026-03-17T09:25:00Z",
  "payload": {
    "encounter_id": "uuid",
    "patient_id": "uuid",
    "doctor_id": "uuid",
    "department_id": "uuid",
    "facility_id": "uuid",
    "encounter_type": "outpatient",
    "check_in_time": "2026-03-17T08:30:00Z",
    "encounter_start_time": "2026-03-17T09:00:00Z",
    "encounter_end_time": "2026-03-17T09:25:00Z",
    "diagnoses": [
      {
        "icd_code": "J06.9",
        "icd_name_vi": "Nhiem trung duong ho hap tren cap",
        "is_primary": true
      }
    ],
    "prescription_count": 1,
    "lab_order_count": 2,
    "imaging_order_count": 0
  }
}
```

### Payment Event

```json
{
  "event_type": "payment.completed",
  "event_id": "uuid",
  "tenant_id": "uuid",
  "timestamp": "2026-03-17T10:00:00Z",
  "payload": {
    "payment_id": "uuid",
    "encounter_id": "uuid",
    "patient_id": "uuid",
    "department_id": "uuid",
    "doctor_id": "uuid",
    "items": [
      {
        "service_type": "consultation",
        "service_name": "Kham noi tong quat",
        "amount": 200000,
        "insurance_amount": 140000,
        "patient_amount": 60000
      }
    ],
    "total_amount": 450000,
    "insurance_total": 315000,
    "patient_total": 135000,
    "payment_method": "cash",
    "payment_status": "completed"
  }
}
```

---

## Phu luc C: Tuan thu & Quy dinh

| Quy dinh | Ap dung cho | Yeu cau cu the |
|-----------|------------|----------------|
| Thong tu 46/2018/TT-BYT | KPI lam sang, audit trail | Ho so benh an dien tu phai co audit trail bat bien. Bao cao thong ke can bao gom ty le hoan thanh benh an. |
| Thong tu 54/2017/TT-BYT | KPI lam sang | Bo tieu chi ung dung CNTT cap do 6-7 yeu cau co bao cao thong ke tu he thong EMR. |
| Nghi dinh 13/2023/NĐ-CP (PDPD) | Toan bo module | Du lieu benh nhan la du lieu nhay cam. Can DPIA cho module analytics. De-identification khi xuat du lieu nghien cuu. |
| Nghi dinh 53/2022/NĐ-CP | Elasticsearch, analytics DB | Du lieu analytics phai luu tren server tai Viet Nam. |
| Luat An ninh mang 2018 | BI integration | Khong chuyen du lieu benh nhan ra nuoc ngoai qua BI cloud tools (tru khi co ban sao noi dia). |
| HIPAA (tham chieu) | PII masking, audit | 18 PHI identifiers can duoc mask trong analytics exports. |
| ISO/IEC 42001:2023 | Predictive analytics (F09-16) | Quan tri mo hinh AI: ghi nhan version, do chinh xac, bias assessment. |
| FDA SaMD | Predictive analytics (F09-16) | Du bao van hanh/tai chinh = Category I (non-clinical). KHONG du bao ket qua lam sang cua benh nhan. |

---

> **Tai lieu nay duoc tao boi BA-EMR Agent. Cac agent khac tham chieu:**
> - **UX-EMR**: Doc Section 6 (Wireframe Descriptions) de thiet ke UI chi tiet
> - **BE-EMR**: Doc Section 3 (Data Model), Section 4 (API Endpoints), Section 5 (Business Rules) de implement
> - **FE-EMR**: Doc Section 4 (API Endpoints), Section 6 (Wireframes) de implement frontend
> - **QA-EMR**: Doc Section 2 (Acceptance Criteria), Section 5 (Business Rules) de viet test cases
> - **DevOps-EMR**: Doc Section 8 (Non-functional Requirements) de cau hinh infrastructure
