# Module 3: Benh an dien tu (Clinical EMR Core)

## 1. Tong quan module

### 1.1. Mo ta

Module Clinical EMR Core la trai tim cua he thong EMR, noi bac si, dieu duong va cac nhan vien y te ghi nhan, theo doi va quan ly toan bo thong tin lam sang cua benh nhan trong suot qua trinh kham chua benh. Module nay bao gom 60 tinh nang, phu trach tu viec tao luot kham, ghi nhan SOAP note, nhap chan doan, den ho tro quyet dinh lam sang (CDS) va quan ly care pathway.

- **So luong tinh nang**: 60
- **MVP features**: 25 (Sprint 3-6)
- **Post-MVP features**: 35

### 1.2. Stakeholders chinh

| Stakeholder | Role | Moi quan tam chinh |
|-------------|------|--------------------|
| Bac si dieu tri (Doctor) | Tao encounter, ghi SOAP note, ke chan doan, lap ke hoach dieu tri | Toc do nhap lieu, template thong minh, CDS chinh xac |
| Dieu duong (Nurse) | Nhap sinh hieu, review of systems, ho tro tai lieu | Giao dien don gian, nhap nhanh, canh bao ro rang |
| Bac si chuyen khoa (Specialist) | Su dung template chuyen khoa, xem tien su | Template phu hop chuyen khoa, truy cap nhanh lich su |
| Quan ly (Manager) | Bao cao chat luong lam sang, thong ke | Dashboard KPI, tuan thu phac do |
| Giam doc (Director) | Tong quan hoat dong lam sang | Bao cao tong hop, chat luong dieu tri |
| Admin CNTT | Cau hinh template, quan ly danh muc | De cau hinh, audit log day du |

### 1.3. Nguyen tac thiet ke cot loi

**AN TOAN BENH NHAN LA UU TIEN SO 1:**
1. Moi canh bao lam sang (di ung, tuong tac thuoc, ket qua bat thuong) PHAI duoc hien thi noi bat va bat buoc xac nhan
2. Khong cho phep hoan thanh encounter khi thieu thong tin bat buoc (chan doan, SOAP note)
3. Moi thay doi du lieu lam sang phai co audit trail bat bien (immutable)
4. Chi soft delete — khong bao gio hard delete du lieu lam sang
5. Du lieu FHIR phai duoc luu structured song song voi du lieu noi bo

### 1.4. Phan loai MVP vs Post-MVP

**MVP (25 features — Sprint 3-6):**

| # | Feature | Ly do MVP |
|---|---------|-----------|
| F3-01 | Tao luot kham (Encounter) | Core — khong co encounter thi khong co gi hoat dong |
| F3-02 | SOAP Note | Core — ghi nhan lam sang co ban |
| F3-03 | Template lam sang | Tang toc do nhap lieu cho bac si |
| F3-04 | Problem list | Theo doi van de suc khoe xuyen encounter |
| F3-05 | Nhap chan doan | Bat buoc cho moi encounter |
| F3-06 | Ma hoa ICD-10 | Bat buoc cho BHXH, bao cao BYT |
| F3-07 | Rich text editor | Co ban cho ghi nhan lam sang |
| F3-08 | Nhap sinh hieu (Vital Signs) | Du lieu nen tang cho moi quyet dinh lam sang |
| F3-09 | Kham the luc | Bat buoc trong benh an theo TT 46/2018 |
| F3-10 | Review of Systems | Phan sieu am sat loc quan trong |
| F3-11 | Canh bao lam sang | An toan benh nhan — khong the thieu |
| F3-12 | Kiem tra di ung | An toan benh nhan — blocking check |
| F3-13 | Kiem tra tuong tac thuoc | An toan benh nhan — blocking check |
| F3-15 | Ke hoach dieu tri | Theo doi lien tuc qua trinh dieu tri |
| F3-16 | Ke hoach tai kham | Tang tuan thu dieu tri, giam mat benh nhan |
| F3-17 | Huong dan benh nhan | Bat buoc theo quy dinh |
| F3-18 | Giay ra vien | Bat buoc cho benh nhan noi tru |
| F3-19 | Giay chuyen vien | Bat buoc theo quy dinh BYT |
| F3-20 | Dinh kem lam sang | Ho tro tai lieu bo sung |
| F3-22 | Structured FHIR data | Bat buoc cho lien thong theo QCVN 01:2025 |
| F3-25 | Timeline lam sang | Tong hop tien su nhanh cho bac si |
| F3-26 | Xem tien su | Co ban cho moi luot kham |
| F3-29 | Audit trail | Bat buoc phap ly theo TT 46/2018, ND 13/2023 |
| F3-28 | Clinical Decision Support (CDS) | An toan benh nhan — co ban |
| F3-30 | Care pathway | Chuan hoa dieu tri, tang chat luong |

**Post-MVP (35 features — Sprint 7+):**

| # | Feature | Ly do Post-MVP |
|---|---------|----------------|
| F3-14 | Ho tro phac do | Can xay dung knowledge base phac do truoc |
| F3-21 | Chup anh lam sang | Can tich hop camera, luu tru media |
| F3-23 | Speech-to-text | Can AI/NLP, co the trien khai sau |
| F3-24 | Tom tat encounter (AI) | Can AI model, khong blocking |
| F3-27 | Medication reconciliation | Phuc tap, can tich hop voi Pharmacy module |
| F3-31 — F3-60 | Cac tinh nang nang cao | Growth tracker nhi khoa, pain assessment, allergy management nang cao, clinical photo annotation, voice dictation, AI-assisted coding, predictive analytics, clinical research export, multi-discipline note, peer review, clinical messaging, quality measure tracking, patient-reported outcomes, remote monitoring integration, genomics viewer, clinical calculator, order set management, macro/shortcut, clinical search, cross-encounter analytics, population health dashboard, clinical alert customization, note co-signing, amendment workflow, clinical document exchange, handoff summary, discharge medication reconciliation, clinical pathway analytics, benchmarking |

### 1.5. Tong quan 60 tinh nang

| # | Ten tinh nang | Phan loai | FHIR Resource |
|---|--------------|-----------|---------------|
| 1 | Tao luot kham (Encounter) | MVP | Encounter |
| 2 | SOAP Note | MVP | DocumentReference, Composition |
| 3 | Template lam sang | MVP | Questionnaire |
| 4 | Problem list | MVP | Condition |
| 5 | Nhap chan doan | MVP | Condition |
| 6 | Ma hoa ICD-10 | MVP | CodeSystem, ValueSet |
| 7 | Rich text editor | MVP | — |
| 8 | Nhap sinh hieu | MVP | Observation (vital-signs) |
| 9 | Kham the luc | MVP | Observation |
| 10 | Review of Systems | MVP | Observation |
| 11 | Canh bao lam sang | MVP | DetectedIssue, Flag |
| 12 | Kiem tra di ung | MVP | AllergyIntolerance |
| 13 | Kiem tra tuong tac thuoc | MVP | DetectedIssue |
| 14 | Ho tro phac do | Post-MVP | PlanDefinition |
| 15 | Ke hoach dieu tri | MVP | CarePlan |
| 16 | Ke hoach tai kham | MVP | Appointment |
| 17 | Huong dan benh nhan | MVP | DocumentReference |
| 18 | Giay ra vien | MVP | Composition (discharge-summary) |
| 19 | Giay chuyen vien | MVP | ServiceRequest (referral) |
| 20 | Dinh kem lam sang | MVP | DocumentReference |
| 21 | Chup anh lam sang | Post-MVP | Media |
| 22 | Structured FHIR data | MVP | Bundle |
| 23 | Speech-to-text | Post-MVP | — |
| 24 | Tom tat encounter (AI) | Post-MVP | Composition |
| 25 | Timeline lam sang | MVP | — (read-only aggregation) |
| 26 | Xem tien su | MVP | — (read-only aggregation) |
| 27 | Medication reconciliation | Post-MVP | MedicationStatement |
| 28 | Clinical Decision Support | MVP | GuidanceResponse |
| 29 | Audit trail | MVP | AuditEvent |
| 30 | Care pathway | MVP | PlanDefinition, CarePlan |
| 31 | Growth tracker nhi khoa | Post-MVP | Observation |
| 32 | Pain assessment | Post-MVP | Observation |
| 33 | Allergy management nang cao | Post-MVP | AllergyIntolerance |
| 34 | Clinical photo annotation | Post-MVP | Media |
| 35 | Voice dictation | Post-MVP | — |
| 36 | AI-assisted ICD coding | Post-MVP | — |
| 37 | Predictive analytics | Post-MVP | RiskAssessment |
| 38 | Clinical research export | Post-MVP | ResearchStudy |
| 39 | Multi-discipline note | Post-MVP | Composition |
| 40 | Peer review | Post-MVP | — |
| 41 | Clinical messaging | Post-MVP | Communication |
| 42 | Quality measure tracking | Post-MVP | Measure |
| 43 | Patient-reported outcomes | Post-MVP | QuestionnaireResponse |
| 44 | Remote monitoring integration | Post-MVP | DeviceMetric |
| 45 | Genomics viewer | Post-MVP | MolecularSequence |
| 46 | Clinical calculator | Post-MVP | — |
| 47 | Order set management | Post-MVP | PlanDefinition |
| 48 | Macro/shortcut | Post-MVP | — |
| 49 | Clinical search | Post-MVP | — |
| 50 | Cross-encounter analytics | Post-MVP | — |
| 51 | Population health dashboard | Post-MVP | MeasureReport |
| 52 | Clinical alert customization | Post-MVP | — |
| 53 | Note co-signing | Post-MVP | Provenance |
| 54 | Amendment workflow | Post-MVP | Provenance |
| 55 | Clinical document exchange | Post-MVP | DocumentReference |
| 56 | Handoff summary | Post-MVP | Composition |
| 57 | Discharge med reconciliation | Post-MVP | MedicationStatement |
| 58 | Clinical pathway analytics | Post-MVP | — |
| 59 | Benchmarking | Post-MVP | MeasureReport |
| 60 | Consent management lam sang | Post-MVP | Consent |

---

## 2. Tinh nang chi tiet (Features 1-30)

### Nhom A: Quan ly luot kham & Ghi nhan lam sang (F3-01 den F3-10)

---

#### F3-01: Tao luot kham (Encounter)

**Mo ta**: Tao mot luot kham moi cho benh nhan, la don vi co ban (unit of work) cua moi hoat dong lam sang. Moi encounter gan voi 1 benh nhan, 1 bac si chinh, 1 khoa/phong, va co vong doi trang thai ro rang.

**Actor**: Doctor, Nurse (tao ho), Admin (tao tu lich hen)

**Business Rules**:
- Mot benh nhan chi co 1 encounter `in-progress` tai 1 thoi diem (ngoai tru truong hop cap cuu)
- Encounter phai lien ket voi patient_id hop le (da dang ky trong Module 1)
- Trang thai: `planned` -> `in-progress` -> `completed` / `cancelled`
- Khi tao tu appointment: tu dong copy thong tin lich hen sang encounter
- Encounter type: `outpatient` | `inpatient` | `emergency` | `telemedicine`
- Thoi gian tao encounter duoc ghi nhan tu dong (server timestamp)

**FHIR Mapping**: `Encounter` resource — status, class, type, subject, participant, period, reasonCode

---

#### F3-02: SOAP Note

**Mo ta**: Bac si ghi nhan thong tin lam sang theo cau truc SOAP (Subjective, Objective, Assessment, Plan). Day la phuong phap ghi benh an tieu chuan quoc te, ho tro ca free-text va structured data.

**Actor**: Doctor

**Business Rules**:
- Moi encounter co toi thieu 1 SOAP note
- Section S (Subjective): ly do kham, trieu chung tu benh nhan mo ta — bat buoc
- Section O (Objective): kham lam sang, ket qua xet nghiem — bat buoc
- Section A (Assessment): chan doan, danh gia — bat buoc
- Section P (Plan): ke hoach dieu tri, don thuoc, hen tai kham — bat buoc
- Cho phep luu nhap (draft) va hoan thanh (final). Sau khi `final` chi duoc sua bang amendment
- Auto-save moi 30 giay de tranh mat du lieu

**FHIR Mapping**: `Composition` resource type = `clinical-note`, section codes theo LOINC (Subjective: 10164-2, Objective: 10166-7, Assessment: 51848-0, Plan: 18776-5)

---

#### F3-03: Template lam sang

**Mo ta**: He thong cung cap cac template SOAP note san theo chuyen khoa (noi khoa, ngoai khoa, san khoa, nhi khoa, mat, TMH...) giup bac si nhap lieu nhanh hon. Bac si co the tao template ca nhan.

**Actor**: Doctor (su dung, tao ca nhan), Admin (quan ly template he thong)

**Business Rules**:
- 3 cap template: `system` (mac dinh) > `facility` (co so y te) > `personal` (bac si)
- Template gom cac truong structured (checkbox, dropdown, text) va free-text
- Mot template co the ap dung cho nhieu encounter type
- Template ho tro versioning — phien ban cu van truy cap duoc
- Cho phep clone template de tuy chinh
- Template phai tuong thich voi FHIR Questionnaire de export

**FHIR Mapping**: `Questionnaire` resource, `QuestionnaireResponse` khi benh nhan/bac si dien

---

#### F3-04: Problem list

**Mo ta**: Danh sach cac van de suc khoe dang hoat dong (active), da giai quyet (resolved), hoac khong hoat dong (inactive) cua benh nhan. Problem list ton tai xuyen encounter, giup bac si nam bat toan canh suc khoe.

**Actor**: Doctor

**Business Rules**:
- Moi problem gan voi ma ICD-10 (bat buoc) va SNOMED CT (khuyen khich)
- Trang thai: `active` | `inactive` | `resolved`
- Khi them problem moi: kiem tra trung lap voi problem hien tai
- Cho phep ghi nhan ngay bat dau, ngay giai quyet, muc do nghiem trong
- Problem list hien thi o sidebar cua moi encounter de bac si tham khao nhanh
- Lien ket voi encounter nao da ghi nhan problem

**FHIR Mapping**: `Condition` resource — clinicalStatus, verificationStatus, code (ICD-10), subject, onsetDateTime

---

#### F3-05: Nhap chan doan

**Mo ta**: Bac si ghi nhan chan doan chinh va chan doan phu cho encounter. Chan doan la bat buoc de hoan thanh encounter va la co so cho thanh toan BHXH.

**Actor**: Doctor

**Business Rules**:
- Moi encounter phai co it nhat 1 chan doan chinh (primary diagnosis)
- Chan doan chinh phai co ma ICD-10 hop le
- Ho tro nhieu chan doan phu (secondary), khong gioi han so luong
- Phan loai: `admitting` | `working` | `final` | `discharge`
- Chan doan tu dong them vao Problem list neu chua co
- Tim kiem chan doan: theo ten tieng Viet, tieng Anh, hoac ma ICD-10
- Luu ca text mo ta cua bac si (free-text) ben canh ma ICD-10

**FHIR Mapping**: `Condition` resource — code (ICD-10), category (encounter-diagnosis), subject, encounter

---

#### F3-06: Ma hoa ICD-10

**Mo ta**: He thong ho tro tim kiem va gan ma ICD-10 cho chan doan. Bao gom danh muc ICD-10 theo QD 4400/QD-BYT va QD 4469/QD-BYT voi tieng Viet day du.

**Actor**: Doctor, Coder (neu co)

**Business Rules**:
- Danh muc ICD-10 theo ban Viet hoa cua BYT (QD 4400, QD 4469)
- Tim kiem: fuzzy search theo ten tieng Viet, tieng Anh, ma ICD
- Goi y ICD-10 dua tren trieu chung va lich su chan doan cua bac si (AI-assisted — Post-MVP)
- Ho tro ca ICD-10-CM (clinical modification) cho chi tiet hon
- Ma ICD-10 bat buoc khi encounter status chuyen sang `completed`
- Danh muc duoc dong bo tu master data cua BYT, cap nhat dinh ky
- Index tren Elasticsearch de tim kiem nhanh (<200ms)

**FHIR Mapping**: `CodeSystem` (ICD-10), `ValueSet` cho nhom chan doan thuong gap

---

#### F3-07: Rich text editor

**Mo ta**: Trinh soan thao van ban phong phu cho ghi nhan lam sang, ho tro dinh dang (bold, italic, list, table), chen hinh anh, va template snippet.

**Actor**: Doctor, Nurse

**Business Rules**:
- Ho tro Markdown hoac WYSIWYG (cau hinh theo co so y te)
- Cho phep chen quick-text snippet (vd: "Benh nhan tinh, tiep xuc tot...")
- Ho tro @mention de tag bac si/dieu duong khac
- Tu dong luu draft de tranh mat du lieu
- Noi dung duoc luu dang HTML sanitized (chong XSS)
- Gioi han kich thuoc noi dung: 500KB/note
- Ho tro in an voi dinh dang chuan benh an BYT

**FHIR Mapping**: Noi dung luu trong `DocumentReference.content` hoac `Composition.section.text`

---

#### F3-08: Nhap sinh hieu (Vital Signs)

**Mo ta**: Dieu duong hoac bac si nhap cac chi so sinh hieu: huyet ap, nhip tim, nhiet do, nhip tho, SpO2, can nang, chieu cao, BMI. BMI tu dong tinh.

**Actor**: Nurse (chinh), Doctor

**Business Rules**:
- Cac chi so bat buoc: huyet ap (systolic/diastolic), nhip tim, nhiet do, SpO2
- BMI = can_nang / (chieu_cao_m)^2 — tu dong tinh khi co du du lieu
- Phai co don vi do chuan: mmHg, bpm, degC, %, kg, cm
- Canh bao tu dong khi gia tri ngoai khoang binh thuong (configurable threshold)
- Nguong canh bao mac dinh: HA > 180/120 hoac < 90/60, nhip tim > 120 hoac < 50, nhiet do > 39 hoac < 35, SpO2 < 92%
- Thoi gian do duoc ghi nhan (co the khac thoi gian nhap lieu)
- Ho tro nhap nhieu bo sinh hieu trong 1 encounter (theo doi trong ngay)

**FHIR Mapping**: `Observation` category = `vital-signs`, code theo LOINC: BP (85354-9), HR (8867-4), Temp (8310-5), RR (9279-1), SpO2 (2708-6), Weight (29463-7), Height (8302-2), BMI (39156-5)

---

#### F3-09: Kham the luc (Physical Examination)

**Mo ta**: Bac si ghi nhan ket qua kham the luc theo tung he co quan: tuan hoan, ho hap, tieu hoa, than kinh, co xuong khop, da, mat/mui/hong, noi tiet... Ho tro template va free-text.

**Actor**: Doctor

**Business Rules**:
- Template mac dinh theo chuyen khoa (noi khoa kham toan dien, mat chi kham mat...)
- Moi he co quan co option: "Binh thuong" (normal checkbox) hoac ghi chi tiet
- Ho tro quick-fill "Tat ca binh thuong" cho truong hop kham nhanh
- Ket qua kham the luc luu vao section O (Objective) cua SOAP note
- Bac si co the them/bot he co quan theo nhu cau
- Phai ghi nhan it nhat 1 he co quan de encounter hop le

**FHIR Mapping**: `Observation` voi cac code LOINC tuong ung cho tung he co quan

---

#### F3-10: Review of Systems (ROS)

**Mo ta**: Danh gia he thong cac co quan theo trieu chung ma benh nhan bao cao (symptom-based). Khac voi kham the luc (sign-based), ROS dua tren loi ke cua benh nhan.

**Actor**: Doctor, Nurse (co the ghi nhan truoc)

**Business Rules**:
- Danh sach he thong mac dinh: toan than, mat, tai-mui-hong, tim mach, ho hap, tieu hoa, tiet nieu, co xuong khop, than kinh, tam than, noi tiet, huyet hoc, da
- Moi he thong: checkbox "Am tinh" (negative) hoac chi tiet trieu chung duong tinh
- Ho tro "All negative except..." de nhap nhanh
- ROS luu vao section S (Subjective) cua SOAP note
- Template ROS co the tuy chinh theo chuyen khoa

**FHIR Mapping**: `Observation` voi code LOINC cho ROS

---

### Nhom B: An toan lam sang & Ho tro quyet dinh (F3-11 den F3-14)

---

#### F3-11: Canh bao lam sang (Clinical Alerts)

**Mo ta**: He thong tu dong hien thi canh bao khi phat hien cac tinh huong nguy hiem: di ung, tuong tac thuoc, ket qua xet nghiem bat thuong (critical value), gia tri sinh hieu ngoai nguong.

**Actor**: System -> Doctor, Nurse

**Business Rules**:
- 3 muc do canh bao: `critical` (do — bat buoc xu ly), `warning` (vang — can xem xet), `info` (xanh — tham khao)
- Canh bao `critical`: hien thi modal chiem toan man hinh, KHONG cho phep dong ma khong co hanh dong
- Canh bao `warning`: hien thi banner noi bat, yeu cau acknowledge voi ly do
- Canh bao `info`: hien thi notification, co the dismiss
- Moi canh bao duoc luu audit log: ai nhan, luc nao, hanh dong gi
- Canh bao tu cac nguon: allergy check, drug interaction, lab critical value, vital signs threshold, CDS rules

**FHIR Mapping**: `DetectedIssue` (cho clinical issue), `Flag` (cho patient flag)

---

#### F3-12: Kiem tra di ung (Allergy Check)

**Mo ta**: Tu dong kiem tra di ung cua benh nhan khi bac si ke don hoac chi dinh thu thuat. Cross-reference giua danh sach di ung cua benh nhan va thuoc/vat lieu duoc chi dinh.

**Actor**: System -> Doctor

**Business Rules**:
- Chay tu dong khi: ke don thuoc (Module 4), chi dinh thu thuat, chi dinh vat tu y te
- Du lieu di ung lay tu Module 1 (Patient Administration) — AllergyIntolerance resource
- Phan loai: di ung thuoc, di ung thuc pham, di ung moi truong, di ung vat lieu (latex...)
- Muc do phan ung: `mild` | `moderate` | `severe` | `life-threatening`
- Voi di ung muc do `severe` hoac `life-threatening`: BLOCKING — khong cho phep tiep tuc neu khong doi thuoc
- Kiem tra ca cross-reactivity (vd: di ung penicillin -> canh bao cephalosporin)
- Ghi nhan vao audit log: thoi gian kiem tra, ket qua, hanh dong cua bac si

**FHIR Mapping**: `AllergyIntolerance` (du lieu dau vao), `DetectedIssue` (ket qua kiem tra)

---

#### F3-13: Kiem tra tuong tac thuoc (Drug Interaction Check)

**Mo ta**: Tu dong kiem tra tuong tac giua thuoc moi ke voi thuoc dang dung cua benh nhan. Tich hop voi co so du lieu tuong tac thuoc (drug interaction database).

**Actor**: System -> Doctor

**Business Rules**:
- Chay tu dong khi bac si them thuoc vao don (truoc khi luu don — blocking check)
- Kiem tra: thuoc-thuoc (drug-drug), thuoc-thuc pham (drug-food), thuoc-benh (drug-disease)
- Du lieu tuong tac tu: co so du lieu tuong tac thuoc (tich hop tu DrugBank hoac tuong duong)
- Muc do: `critical` (chong chi dinh tuyet doi), `major` (canh bao manh), `moderate`, `minor`
- `critical`: BLOCKING — khong cho luu don, bac si phai doi thuoc
- `major`: yeu cau bac si nhap ly do bang van ban neu muon tiep tuc
- Ket qua kiem tra luu vao encounter va audit log

**FHIR Mapping**: `DetectedIssue` severity, detail, mitigation

---

#### F3-14: Ho tro phac do dieu tri (Clinical Protocol Support)

**Mo ta**: He thong goi y phac do dieu tri da duoc chuan hoa (clinical guidelines/protocols) dua tren chan doan cua benh nhan. Ho tro phac do cua BYT va phac do quoc te.

**Actor**: System -> Doctor

**Business Rules**:
- Phac do duoc luu dang PlanDefinition trong he thong
- Goi y phac do khi bac si nhap chan doan — hien thi danh sach phac do phu hop
- Bac si co the chon ap dung hoac khong (advisory, khong bat buoc)
- Khi ap dung phac do: tu dong tao CarePlan voi cac buoc dieu tri, don thuoc goi y, xet nghiem can lam
- Ho tro phac do co dieu kien (decision tree): vd phac do tang huyet ap phu thuoc muc do
- Quan ly phien ban phac do — phac do cu van truy cap duoc, bac si thay duoc phac do moi nhat
- Post-MVP: AI goi y phac do dua tren toan bo clinical context

**FHIR Mapping**: `PlanDefinition` (dinh nghia phac do), `CarePlan` (ap dung cho benh nhan cu the)

---

### Nhom C: Ke hoach & Tai lieu lam sang (F3-15 den F3-20)

---

#### F3-15: Ke hoach dieu tri (Care Plan)

**Mo ta**: Bac si tao ke hoach dieu tri cho benh nhan gom: muc tieu dieu tri, cac hoat dong (thuoc, xet nghiem, thu thuat), lich trinh, va tieu chi danh gia ket qua.

**Actor**: Doctor

**Business Rules**:
- Moi ke hoach gan voi 1 hoac nhieu condition (chan doan)
- Trang thai: `draft` | `active` | `on-hold` | `completed` | `revoked`
- Cac thanh phan: goal (muc tieu), activity (hoat dong cu the), schedule (lich trinh)
- Activity co the link den: MedicationRequest, ServiceRequest (lab/imaging), Procedure
- Cho phep nhieu bac si cung tham gia 1 ke hoach (care team)
- Theo doi tien do: % hoan thanh cac activity
- Ke hoach co the tao tu template (phac do) hoac tao thu cong

**FHIR Mapping**: `CarePlan` — status, intent, category, subject, activity, goal

---

#### F3-16: Ke hoach tai kham (Follow-up Plan)

**Mo ta**: Bac si len lich tai kham cho benh nhan voi ly do, thoi gian du kien, va cac chi dan truoc khi tai kham (vd: nhin an truoc xet nghiem).

**Actor**: Doctor

**Business Rules**:
- Tao khi encounter status = `completed` hoac trong qua trinh kham
- Thong tin: ngay hen, ly do tai kham, chi dan truoc kham, bac si hen
- Tu dong tao Appointment trong Module 2 (Scheduling)
- Gui notification cho benh nhan qua SMS/App (Module 12)
- Neu benh nhan khong den tai kham (no-show): canh bao bac si
- Ho tro tai kham dinh ky (recurring): vd moi 3 thang cho benh man tinh

**FHIR Mapping**: `Appointment` — status, serviceType, participant, reasonReference

---

#### F3-17: Huong dan benh nhan (Patient Instructions)

**Mo ta**: Bac si cung cap huong dan cho benh nhan ve: che do an, tap luyen, dung thuoc, dau hieu can di kham lai. Ho tro in hoac gui dien tu qua Patient Portal.

**Actor**: Doctor

**Business Rules**:
- Template huong dan theo benh/chan doan (vd: huong dan benh dai thao duong)
- Bac si co the chinh sua truoc khi in/gui
- Ngon ngu: tieng Viet, don gian de hieu (health literacy level thap)
- Dinh dang: PDF de in, hoac HTML cho Patient Portal
- Luu lien ket voi encounter
- Bat buoc ghi nhan da giao huong dan cho benh nhan (consent/acknowledgement)

**FHIR Mapping**: `DocumentReference` type = patient-education

---

#### F3-18: Giay ra vien (Discharge Summary)

**Mo ta**: Tao giay ra vien cho benh nhan noi tru voi day du thong tin: chan doan vao vien, qua trinh dieu tri, chan doan ra vien, don thuoc ra vien, ke hoach theo doi.

**Actor**: Doctor

**Business Rules**:
- Bat buoc cho moi encounter type = `inpatient` khi discharge
- Noi dung theo mau BYT (TT 46/2018): thong tin benh nhan, chan doan vao vien, tom tat dieu tri, chan doan ra vien, huong dieu tri tiep, hen tai kham
- Tu dong dien cac truong tu encounter data (chan doan, thuoc, xet nghiem)
- Bac si chi can review va bo sung
- Can chu ky dien tu cua bac si dieu tri (theo TT 46/2018)
- Xuat PDF theo mau chuan, luu vao ho so benh an dien tu
- Gui ban sao cho benh nhan qua Patient Portal

**FHIR Mapping**: `Composition` type = discharge-summary, theo FHIR Discharge Summary profile

---

#### F3-19: Giay chuyen vien (Referral Letter)

**Mo ta**: Tao giay chuyen vien khi benh nhan can chuyen den co so y te khac (tuyen tren, chuyen khoa). Theo mau BYT voi day du thong tin lam sang.

**Actor**: Doctor

**Business Rules**:
- Noi dung: ly do chuyen, tom tat benh an, chan doan hien tai, dieu tri da thuc hien, yeu cau cu the
- Tu dong dien thong tin tu encounter hien tai
- Chon co so y te dich tu danh muc co so KCB (ma BHXH)
- Can chu ky dien tu bac si va xac nhan cua truong khoa (neu co so y te yeu cau)
- Luu 1 ban trong ho so benh nhan, 1 ban gui co so tiep nhan
- Ho tro gui dien tu qua he thong lien thong (HIE) — Post-MVP
- Ghi nhan vao BHXH neu la chuyen tuyen

**FHIR Mapping**: `ServiceRequest` intent = order, type = referral

---

#### F3-20: Dinh kem lam sang (Clinical Attachments)

**Mo ta**: Cho phep dinh kem file vao encounter: ket qua xet nghiem tu ngoai, phim chup, don thuoc cu, giay gioi thieu, hoac bat ky tai lieu lam sang nao.

**Actor**: Doctor, Nurse

**Business Rules**:
- Dinh dang ho tro: PDF, JPEG, PNG, DICOM (view-only reference)
- Gioi han kich thuoc: 20MB/file, 100MB/encounter
- Metadata bat buoc: loai tai lieu, ngay tao, nguon (noi/ngoai vien)
- Luu tru: file tren object storage (MinIO/S3), metadata tren PostgreSQL
- Quet virus truoc khi luu
- Phan quyen: chi bac si va dieu duong trong khoa moi xem duoc
- Soft delete — file da xoa van truy cap duoc tu audit trail

**FHIR Mapping**: `DocumentReference` — type, content (attachment URL), context (encounter)

---

### Nhom D: Du lieu co cau truc & AI (F3-21 den F3-24)

---

#### F3-21: Chup anh lam sang (Clinical Photography)

**Mo ta**: Chup va luu anh lam sang (vd: ton thuong da, vet thuong, tien trien dieu tri) truc tiep tu thiet bi. Ho tro annotation tren anh.

**Actor**: Doctor, Nurse

**Business Rules**:
- Chup tu camera thiet bi (tablet/dien thoai) hoac upload file
- Metadata bat buoc: vi tri co the (body site), ngay chup, loai (truoc dieu tri/sau dieu tri)
- Annotation: ve, ghi chu tren anh (Post-MVP: F3-34)
- Luu tru: original va thumbnail, ma hoa AES-256 at rest
- Consent benh nhan bat buoc truoc khi chup (ghi nhan trong he thong)
- Gan voi encounter va condition cu the
- Gioi han: 10MB/anh, 50 anh/encounter

**FHIR Mapping**: `Media` — type (image), subject, encounter, bodySite

---

#### F3-22: Structured FHIR Data

**Mo ta**: Du lieu lam sang duoc luu dong thoi o 2 dang: noi bo (PostgreSQL) va structured FHIR resources. Dam bao kha nang lien thong voi he thong ben ngoai theo QCVN 01:2025/BYT.

**Actor**: System (tu dong)

**Business Rules**:
- Moi khi luu du lieu lam sang (encounter, diagnosis, vital signs, note...): tu dong tao/cap nhat FHIR resource tuong ung
- FHIR resources luu trong PostgreSQL (JSONB column) va index tren Elasticsearch
- Ho tro FHIR R4 profiles: VN Core (neu co), US Core (tham chieu)
- Validation: moi FHIR resource phai pass FHIR validation truoc khi luu
- API endpoint `/fhir/` expose FHIR resources cho he thong ben ngoai
- Dong bo bat dong bo qua Kafka: khi du lieu noi bo thay doi -> event -> FHIR transformer -> luu FHIR
- Dam bao consistency: neu FHIR transform fail -> retry queue, khong block workflow chinh

**FHIR Mapping**: `Bundle` type = transaction cho batch operations

---

#### F3-23: Speech-to-text

**Mo ta**: Bac si doc ghi nhan lam sang bang giong noi, he thong tu dong chuyen thanh van ban. Ho tro tieng Viet va thuat ngu y khoa.

**Actor**: Doctor

**Business Rules**:
- Tich hop speech recognition engine ho tro tieng Viet (vd: Google Speech-to-Text, hoac on-premise)
- Thuat ngu y khoa Viet Nam duoc train/fine-tune de tang do chinh xac
- Van ban sau khi chuyen doi hien thi realtime de bac si chinh sua
- Bac si PHAI review va xac nhan van ban truoc khi luu vao benh an
- Audio goc co the luu hoac khong (cau hinh theo co so y te)
- Post-MVP: ho tro structured extraction tu giong noi (vd: doc "huyet ap 120/80" -> tu dong dien vao truong vital signs)

**FHIR Mapping**: Khong co FHIR mapping truc tiep — output la text dien vao cac FHIR resource khac

---

#### F3-24: Tom tat encounter (AI Summary)

**Mo ta**: He thong su dung AI de tu dong tao ban tom tat encounter tu toan bo du lieu lam sang (SOAP note, xet nghiem, sinh hieu, don thuoc). Giup bac si review nhanh.

**Actor**: System -> Doctor (review)

**Business Rules**:
- AI model tao tom tat khi encounter status chuyen sang `completed`
- Tom tat gom: ly do kham, chan doan chinh, dieu tri chinh, ket qua xet nghiem noi bat, ke hoach
- Bac si PHAI review va co the chinh sua truoc khi tom tat duoc luu chinh thuc
- Label ro rang: "Tom tat nay duoc tao boi AI, da duoc bac si xac nhan"
- AI model phai tuan thu: khong hallucinate du lieu khong co, chi tom tat du lieu thuc te
- Luu ca ban goc (AI-generated) va ban da chinh sua (doctor-reviewed) de audit
- FDA SaMD Category II — can DPIA rieng cho module AI nay

**FHIR Mapping**: `Composition` type = summary, author = Device (AI) + Practitioner (reviewer)

---

### Nhom E: Tong hop & Tien su (F3-25 den F3-27)

---

#### F3-25: Timeline lam sang (Clinical Timeline)

**Mo ta**: Hien thi toan bo su kien lam sang cua benh nhan theo truc thoi gian: cac luot kham, xet nghiem, don thuoc, thu thuat, nhap vien/ra vien. Giup bac si nam bat toan canh nhanh chong.

**Actor**: Doctor, Nurse (read-only)

**Business Rules**:
- Tong hop du lieu tu: Encounter, Condition, MedicationRequest, Observation, Procedure, DiagnosticReport
- Bo loc: theo thoi gian, theo loai su kien, theo khoa/chuyen khoa
- Hien thi: dang timeline doc hoac ngang, responsive
- Click vao su kien: mo chi tiet (navigate den encounter/ket qua cu the)
- Du lieu tu nhieu tenant (vd: benh nhan kham o nhieu co so) — chi hien thi du lieu trong cung tenant (bao mat)
- Cross-tenant data: chi khi co HIE consent (Post-MVP)
- Performance: load trong <2 giay cho 5 nam du lieu

**FHIR Mapping**: Read-only aggregation tu nhieu FHIR resources, khong tao resource moi

---

#### F3-26: Xem tien su benh nhan (Patient History View)

**Mo ta**: Man hinh tong hop tien su benh nhan: tien su benh, tien su phau thuat, tien su di ung, tien su gia dinh, tien su su dung thuoc, tien su xa hoi (hut thuoc, ruou bia).

**Actor**: Doctor, Nurse (read-only)

**Business Rules**:
- Du lieu tu Module 1 (Patient Administration) va cac encounter truoc
- Cac section: benh su, phau thuat, di ung, gia dinh, thuoc, xa hoi
- Moi section hien thi danh sach voi thoi gian va trang thai
- Bac si co the them/sua tien su tu giao dien nay
- Canh bao noi bat: di ung nghiem trong, benh man tinh dang dieu tri
- Tu dong hien thi khi mo encounter moi (configurable)

**FHIR Mapping**: Aggregation tu `Condition`, `AllergyIntolerance`, `Procedure`, `FamilyMemberHistory`, `Observation` (social-history)

---

#### F3-27: Medication Reconciliation

**Mo ta**: Quy trinh doi chieu va cap nhat danh sach thuoc dang dung cua benh nhan tai cac diem chuyen tiep (nhap vien, chuyen khoa, ra vien). Dam bao danh sach thuoc chinh xac, tranh trung lap hoac thieu thuoc.

**Actor**: Doctor, Pharmacist

**Business Rules**:
- Thuc hien tai: nhap vien, chuyen khoa/chuyen vien, ra vien
- So sanh: thuoc benh nhan dang dung (tai nha) vs thuoc chi dinh trong vien
- Phan loai hanh dong: `continue` | `modify` | `discontinue` | `add-new`
- Voi moi thay doi: bac si phai ghi ly do
- Canh bao tuong tac thuoc khi reconcile
- Ket qua reconciliation luu vao encounter va truyen cho buoc tiep theo
- Dac biet quan trong khi ra vien: don thuoc ra vien phai khop voi reconciliation

**FHIR Mapping**: `MedicationStatement` (thuoc tai nha), `MedicationRequest` (thuoc trong vien), `DetectedIssue` (xung dot)

---

### Nhom F: CDS, Audit & Care Pathway (F3-28 den F3-30)

---

#### F3-28: Clinical Decision Support (CDS)

**Mo ta**: He thong tu dong cung cap goi y, canh bao, va ho tro quyet dinh lam sang dua tren du lieu benh nhan va cac quy tac y khoa (clinical rules). Hoat dong theo mo hinh CDS Hooks.

**Actor**: System -> Doctor

**Business Rules**:
- CDS trigger tai cac thoi diem: mo encounter, nhap chan doan, ke don, xem ket qua xet nghiem
- Loai goi y: canh bao (alert), nhac nho (reminder), goi y order (suggestion), lien ket tham khao (link)
- Rules engine: cau hinh duoc boi admin/bac si truong (khong can code)
- Vi du rules: "Benh nhan nam > 50 tuoi, tang huyet ap -> goi y xet nghiem lipid panel"
- CDS chi la advisory — bac si co quyen bo qua nhung phai ghi ly do
- Moi lan CDS fire: ghi nhan vao audit log (rule nao, ket qua, hanh dong bac si)
- Performance: CDS response < 500ms de khong lam cham workflow bac si

**FHIR Mapping**: `GuidanceResponse` (ket qua CDS), CDS Hooks specification cho trigger

---

#### F3-29: Audit Trail

**Mo ta**: Ghi nhan bat bien (immutable) moi hanh dong tren du lieu lam sang: ai lam gi, luc nao, tu dau, du lieu truoc/sau thay doi. Bat buoc theo TT 46/2018 va ND 13/2023.

**Actor**: System (tu dong), Admin (xem bao cao)

**Business Rules**:
- Ghi nhan: user_id, action (create/read/update/delete), resource_type, resource_id, timestamp, ip_address, old_value, new_value
- KHONG cho phep sua hoac xoa audit log (immutable — append-only)
- Luu tru: PostgreSQL (ngan han 1 nam) + Elasticsearch (tim kiem) + cold storage (dai han 25 nam theo TT 46/2018)
- Audit log phai co timestamp chinh xac (NTP sync)
- Bao gom ca hanh dong read doi voi du lieu nhay cam (vd: xem ho so HIV, tam than)
- Bao cao audit: ai xem ho so benh nhan nao, bao nhieu lan, tu IP nao
- Alert: phat hien truy cap bat thuong (vd: nhan vien xem ho so khong phai benh nhan cua minh)

**FHIR Mapping**: `AuditEvent` — type, subtype, action, agent, entity, outcome

---

#### F3-30: Care Pathway

**Mo ta**: Dinh nghia va theo doi cac lo trinh dieu tri chuan hoa (care pathway/clinical pathway) cho cac benh ly cu the. Pathway gom cac buoc dieu tri theo trinh tu voi dieu kien chuyen buoc.

**Actor**: Doctor (ap dung), Admin/Manager (tao va quan ly pathway)

**Business Rules**:
- Pathway = tap hop cac buoc (steps) co trinh tu va dieu kien
- Moi buoc co the gom: kham, xet nghiem, thuoc, thu thuat, danh gia
- Dieu kien chuyen buoc: thoi gian, ket qua xet nghiem, danh gia lam sang
- Khi benh nhan duoc enroll vao pathway: tu dong tao CarePlan voi cac activities
- Dashboard theo doi: benh nhan dang o buoc nao, co tre lich khong, dich chuyen (deviation)
- Thong bao khi benh nhan can chuyen buoc tiep theo
- Pathway versioning: phien ban moi khong anh huong benh nhan dang dieu tri theo phien ban cu
- Bao cao: % tuan thu pathway, thoi gian trung binh moi buoc, outcomes

**FHIR Mapping**: `PlanDefinition` (dinh nghia pathway), `CarePlan` (instance cho benh nhan), `Task` (theo doi tung buoc)

---

## 3. Data Model

### 3.1. Entity Relationship Diagram (Mo ta)

```
Patient (Module 1) ──1:N──> Encounter ──1:N──> SoapNote
                                       ──1:N──> Diagnosis
                                       ──1:N──> VitalSign
                                       ──1:N──> PhysicalExam
                                       ──1:N──> ReviewOfSystems
                                       ──1:N──> ClinicalAttachment
                                       ──1:N──> ClinicalAlert
                                       ──1:1──> DischargeSummary
                                       ──1:1──> ReferralLetter
                                       ──1:N──> PatientInstruction
                                       ──1:N──> ClinicalPhoto
                                       ──0:N──> CarePlan ──1:N──> CarePlanActivity
                                       ──0:N──> FollowUpPlan

Encounter ──N:N──> CarePathway (qua enrollment)
Diagnosis ──N:1──> IcdCode
SoapNote  ──N:1──> ClinicalTemplate
AuditLog  ──references──> moi entity khac

Practitioner (Keycloak) ──1:N──> Encounter (practitioner_id)
Department (Module 10)  ──1:N──> Encounter (department_id)
```

### 3.2. Chi tiet cac entity chinh

#### encounters
| Column | Type | Constraint | Mo ta |
|--------|------|------------|-------|
| id | UUID | PK | Ma luot kham |
| tenant_id | UUID | NOT NULL, INDEX | Ma tenant (multi-tenant) |
| patient_id | UUID | FK -> patients, NOT NULL | Ma benh nhan |
| practitioner_id | UUID | NOT NULL | Ma bac si chinh |
| department_id | UUID | FK -> departments | Ma khoa/phong |
| appointment_id | UUID | FK -> appointments, NULLABLE | Lien ket lich hen |
| encounter_type | ENUM | NOT NULL | outpatient, inpatient, emergency, telemedicine |
| status | ENUM | NOT NULL, DEFAULT 'planned' | planned, in-progress, completed, cancelled |
| class_code | VARCHAR(20) | NOT NULL | Ma lop encounter (FHIR) |
| reason_code | VARCHAR(20) | NULLABLE | Ly do kham (ICD-10) |
| reason_text | TEXT | NULLABLE | Ly do kham (free-text) |
| priority | ENUM | DEFAULT 'routine' | routine, urgent, emergency |
| period_start | TIMESTAMPTZ | NOT NULL | Thoi diem bat dau |
| period_end | TIMESTAMPTZ | NULLABLE | Thoi diem ket thuc |
| fhir_resource | JSONB | NULLABLE | FHIR Encounter resource |
| created_at | TIMESTAMPTZ | DEFAULT now() | |
| updated_at | TIMESTAMPTZ | DEFAULT now() | |
| created_by | UUID | NOT NULL | |
| is_deleted | BOOLEAN | DEFAULT false | Soft delete |

**Index**: (tenant_id, patient_id), (tenant_id, practitioner_id, status), (tenant_id, status, period_start)

#### soap_notes
| Column | Type | Constraint | Mo ta |
|--------|------|------------|-------|
| id | UUID | PK | |
| tenant_id | UUID | NOT NULL, INDEX | |
| encounter_id | UUID | FK -> encounters, NOT NULL | |
| template_id | UUID | FK -> clinical_templates, NULLABLE | Template da su dung |
| subjective | TEXT | NOT NULL | Phan S — benh nhan mo ta |
| objective | TEXT | NOT NULL | Phan O — kham lam sang |
| assessment | TEXT | NOT NULL | Phan A — chan doan, danh gia |
| plan | TEXT | NOT NULL | Phan P — ke hoach dieu tri |
| subjective_structured | JSONB | NULLABLE | Du lieu co cau truc phan S |
| objective_structured | JSONB | NULLABLE | Du lieu co cau truc phan O |
| assessment_structured | JSONB | NULLABLE | Du lieu co cau truc phan A |
| plan_structured | JSONB | NULLABLE | Du lieu co cau truc phan P |
| status | ENUM | DEFAULT 'draft' | draft, final, amended |
| fhir_resource | JSONB | NULLABLE | FHIR Composition |
| created_at | TIMESTAMPTZ | DEFAULT now() | |
| updated_at | TIMESTAMPTZ | DEFAULT now() | |
| created_by | UUID | NOT NULL | |
| is_deleted | BOOLEAN | DEFAULT false | |

#### diagnoses
| Column | Type | Constraint | Mo ta |
|--------|------|------------|-------|
| id | UUID | PK | |
| tenant_id | UUID | NOT NULL, INDEX | |
| encounter_id | UUID | FK -> encounters, NOT NULL | |
| patient_id | UUID | FK -> patients, NOT NULL | |
| icd_code | VARCHAR(10) | FK -> icd_codes, NOT NULL | Ma ICD-10 |
| icd_display | VARCHAR(500) | NOT NULL | Ten chan doan (VN) |
| description | TEXT | NULLABLE | Mo ta them cua bac si |
| category | ENUM | NOT NULL | primary, secondary, admitting, discharge |
| clinical_status | ENUM | DEFAULT 'active' | active, inactive, resolved |
| verification_status | ENUM | DEFAULT 'confirmed' | provisional, confirmed, refuted |
| severity | ENUM | NULLABLE | mild, moderate, severe |
| onset_date | DATE | NULLABLE | Ngay khoi phat |
| resolved_date | DATE | NULLABLE | Ngay giai quyet |
| is_problem_list | BOOLEAN | DEFAULT false | Co nam trong problem list |
| fhir_resource | JSONB | NULLABLE | |
| created_at | TIMESTAMPTZ | DEFAULT now() | |
| created_by | UUID | NOT NULL | |
| is_deleted | BOOLEAN | DEFAULT false | |

**Index**: (tenant_id, patient_id, clinical_status), (tenant_id, encounter_id), (icd_code)

#### vital_signs
| Column | Type | Constraint | Mo ta |
|--------|------|------------|-------|
| id | UUID | PK | |
| tenant_id | UUID | NOT NULL, INDEX | |
| encounter_id | UUID | FK -> encounters, NOT NULL | |
| patient_id | UUID | FK -> patients, NOT NULL | |
| measured_at | TIMESTAMPTZ | NOT NULL | Thoi diem do |
| systolic_bp | SMALLINT | NULLABLE | Huyet ap tam thu (mmHg) |
| diastolic_bp | SMALLINT | NULLABLE | Huyet ap tam truong (mmHg) |
| heart_rate | SMALLINT | NULLABLE | Nhip tim (bpm) |
| temperature | DECIMAL(4,1) | NULLABLE | Nhiet do (degC) |
| respiratory_rate | SMALLINT | NULLABLE | Nhip tho (breaths/min) |
| spo2 | DECIMAL(4,1) | NULLABLE | Do bao hoa oxy (%) |
| weight | DECIMAL(5,1) | NULLABLE | Can nang (kg) |
| height | DECIMAL(5,1) | NULLABLE | Chieu cao (cm) |
| bmi | DECIMAL(4,1) | NULLABLE | GENERATED — auto calc |
| pain_score | SMALLINT | NULLABLE | Diem dau (0-10) |
| notes | TEXT | NULLABLE | Ghi chu |
| fhir_resource | JSONB | NULLABLE | |
| created_at | TIMESTAMPTZ | DEFAULT now() | |
| created_by | UUID | NOT NULL | |
| is_deleted | BOOLEAN | DEFAULT false | |

#### clinical_templates
| Column | Type | Constraint | Mo ta |
|--------|------|------------|-------|
| id | UUID | PK | |
| tenant_id | UUID | NOT NULL | |
| name | VARCHAR(200) | NOT NULL | Ten template |
| specialty | VARCHAR(50) | NULLABLE | Chuyen khoa |
| encounter_type | VARCHAR(20) | NULLABLE | Loai luot kham ap dung |
| scope | ENUM | NOT NULL | system, facility, personal |
| owner_id | UUID | NULLABLE | Bac si so huu (neu personal) |
| content | JSONB | NOT NULL | Cau truc template |
| version | INTEGER | DEFAULT 1 | Phien ban |
| is_active | BOOLEAN | DEFAULT true | |
| created_at | TIMESTAMPTZ | DEFAULT now() | |
| updated_at | TIMESTAMPTZ | DEFAULT now() | |

#### clinical_attachments
| Column | Type | Constraint | Mo ta |
|--------|------|------------|-------|
| id | UUID | PK | |
| tenant_id | UUID | NOT NULL | |
| encounter_id | UUID | FK -> encounters, NOT NULL | |
| document_type | ENUM | NOT NULL | lab_result, imaging, prescription, referral, other |
| file_name | VARCHAR(255) | NOT NULL | Ten file goc |
| file_path | VARCHAR(500) | NOT NULL | Duong dan tren object storage |
| file_size | INTEGER | NOT NULL | Kich thuoc (bytes) |
| mime_type | VARCHAR(100) | NOT NULL | |
| source | ENUM | DEFAULT 'internal' | internal, external |
| description | TEXT | NULLABLE | |
| fhir_resource | JSONB | NULLABLE | |
| created_at | TIMESTAMPTZ | DEFAULT now() | |
| created_by | UUID | NOT NULL | |
| is_deleted | BOOLEAN | DEFAULT false | |

#### care_plans
| Column | Type | Constraint | Mo ta |
|--------|------|------------|-------|
| id | UUID | PK | |
| tenant_id | UUID | NOT NULL | |
| patient_id | UUID | FK -> patients, NOT NULL | |
| encounter_id | UUID | FK -> encounters, NULLABLE | |
| pathway_id | UUID | FK -> care_pathways, NULLABLE | |
| title | VARCHAR(300) | NOT NULL | |
| status | ENUM | DEFAULT 'draft' | draft, active, on-hold, completed, revoked |
| intent | ENUM | DEFAULT 'plan' | plan, order, proposal |
| start_date | DATE | NOT NULL | |
| end_date | DATE | NULLABLE | |
| goals | JSONB | NULLABLE | Muc tieu dieu tri |
| fhir_resource | JSONB | NULLABLE | |
| created_at | TIMESTAMPTZ | DEFAULT now() | |
| created_by | UUID | NOT NULL | |
| is_deleted | BOOLEAN | DEFAULT false | |

#### care_plan_activities
| Column | Type | Constraint | Mo ta |
|--------|------|------------|-------|
| id | UUID | PK | |
| care_plan_id | UUID | FK -> care_plans, NOT NULL | |
| activity_type | ENUM | NOT NULL | medication, lab, imaging, procedure, education, follow-up |
| reference_id | UUID | NULLABLE | FK den entity tuong ung |
| description | TEXT | NOT NULL | |
| status | ENUM | DEFAULT 'not-started' | not-started, in-progress, completed, cancelled |
| scheduled_date | DATE | NULLABLE | |
| completed_date | DATE | NULLABLE | |
| sort_order | INTEGER | DEFAULT 0 | |
| created_at | TIMESTAMPTZ | DEFAULT now() | |

#### care_pathways
| Column | Type | Constraint | Mo ta |
|--------|------|------------|-------|
| id | UUID | PK | |
| tenant_id | UUID | NOT NULL | |
| name | VARCHAR(300) | NOT NULL | Ten pathway |
| condition_code | VARCHAR(10) | NOT NULL | Ma ICD-10 cua benh |
| description | TEXT | NULLABLE | |
| steps | JSONB | NOT NULL | Cac buoc cua pathway |
| version | INTEGER | DEFAULT 1 | |
| is_active | BOOLEAN | DEFAULT true | |
| created_at | TIMESTAMPTZ | DEFAULT now() | |
| created_by | UUID | NOT NULL | |

#### clinical_alerts
| Column | Type | Constraint | Mo ta |
|--------|------|------------|-------|
| id | UUID | PK | |
| tenant_id | UUID | NOT NULL | |
| encounter_id | UUID | FK -> encounters, NOT NULL | |
| patient_id | UUID | FK -> patients, NOT NULL | |
| alert_type | ENUM | NOT NULL | allergy, drug_interaction, critical_value, vital_threshold, cds_rule |
| severity | ENUM | NOT NULL | critical, warning, info |
| title | VARCHAR(300) | NOT NULL | |
| detail | TEXT | NOT NULL | |
| source_rule_id | VARCHAR(100) | NULLABLE | ID cua rule tao canh bao |
| status | ENUM | DEFAULT 'active' | active, acknowledged, overridden, resolved |
| acknowledged_by | UUID | NULLABLE | |
| acknowledged_at | TIMESTAMPTZ | NULLABLE | |
| override_reason | TEXT | NULLABLE | Ly do bo qua (bat buoc neu override) |
| fhir_resource | JSONB | NULLABLE | |
| created_at | TIMESTAMPTZ | DEFAULT now() | |

#### discharge_summaries
| Column | Type | Constraint | Mo ta |
|--------|------|------------|-------|
| id | UUID | PK | |
| tenant_id | UUID | NOT NULL | |
| encounter_id | UUID | FK -> encounters, NOT NULL, UNIQUE | |
| patient_id | UUID | NOT NULL | |
| admitting_diagnosis | TEXT | NOT NULL | Chan doan vao vien |
| discharge_diagnosis | TEXT | NOT NULL | Chan doan ra vien |
| treatment_summary | TEXT | NOT NULL | Tom tat dieu tri |
| discharge_medications | JSONB | NULLABLE | Don thuoc ra vien |
| follow_up_instructions | TEXT | NULLABLE | Huong dan theo doi |
| discharge_condition | VARCHAR(50) | NOT NULL | Tinh trang ra vien |
| signed_by | UUID | NULLABLE | Bac si ky |
| signed_at | TIMESTAMPTZ | NULLABLE | |
| digital_signature | TEXT | NULLABLE | Chu ky dien tu |
| fhir_resource | JSONB | NULLABLE | |
| created_at | TIMESTAMPTZ | DEFAULT now() | |
| created_by | UUID | NOT NULL | |

#### referral_letters
| Column | Type | Constraint | Mo ta |
|--------|------|------------|-------|
| id | UUID | PK | |
| tenant_id | UUID | NOT NULL | |
| encounter_id | UUID | FK -> encounters, NOT NULL | |
| patient_id | UUID | NOT NULL | |
| referring_practitioner_id | UUID | NOT NULL | Bac si chuyen |
| destination_facility_code | VARCHAR(20) | NOT NULL | Ma co so tiep nhan |
| destination_facility_name | VARCHAR(300) | NOT NULL | |
| reason | TEXT | NOT NULL | Ly do chuyen |
| clinical_summary | TEXT | NOT NULL | Tom tat lam sang |
| current_diagnosis | TEXT | NOT NULL | |
| treatment_done | TEXT | NULLABLE | Dieu tri da thuc hien |
| specific_request | TEXT | NULLABLE | Yeu cau cu the |
| urgency | ENUM | DEFAULT 'routine' | routine, urgent, emergency |
| signed_by | UUID | NULLABLE | |
| signed_at | TIMESTAMPTZ | NULLABLE | |
| digital_signature | TEXT | NULLABLE | |
| fhir_resource | JSONB | NULLABLE | |
| created_at | TIMESTAMPTZ | DEFAULT now() | |
| created_by | UUID | NOT NULL | |

#### follow_up_plans
| Column | Type | Constraint | Mo ta |
|--------|------|------------|-------|
| id | UUID | PK | |
| tenant_id | UUID | NOT NULL | |
| encounter_id | UUID | FK -> encounters, NOT NULL | |
| patient_id | UUID | NOT NULL | |
| practitioner_id | UUID | NOT NULL | Bac si hen |
| follow_up_date | DATE | NOT NULL | Ngay hen tai kham |
| reason | TEXT | NOT NULL | Ly do tai kham |
| instructions | TEXT | NULLABLE | Chi dan truoc kham |
| appointment_id | UUID | FK -> appointments, NULLABLE | Lich hen da tao |
| recurrence | JSONB | NULLABLE | Dinh ky: {interval, unit, count} |
| status | ENUM | DEFAULT 'scheduled' | scheduled, completed, no-show, cancelled |
| created_at | TIMESTAMPTZ | DEFAULT now() | |
| created_by | UUID | NOT NULL | |

#### icd_codes
| Column | Type | Constraint | Mo ta |
|--------|------|------------|-------|
| code | VARCHAR(10) | PK | Ma ICD-10 |
| display_vi | VARCHAR(500) | NOT NULL | Ten tieng Viet |
| display_en | VARCHAR(500) | NULLABLE | Ten tieng Anh |
| chapter | VARCHAR(5) | NOT NULL | Chuong ICD |
| block | VARCHAR(10) | NULLABLE | Khoi |
| category | VARCHAR(5) | NOT NULL | Nhom benh |
| is_active | BOOLEAN | DEFAULT true | |

**Full-text index** tren Elasticsearch cho: code, display_vi, display_en

#### audit_logs
| Column | Type | Constraint | Mo ta |
|--------|------|------------|-------|
| id | UUID | PK | |
| tenant_id | UUID | NOT NULL | |
| user_id | UUID | NOT NULL | |
| user_role | VARCHAR(50) | NOT NULL | |
| action | ENUM | NOT NULL | create, read, update, delete |
| resource_type | VARCHAR(50) | NOT NULL | encounters, soap_notes, diagnoses... |
| resource_id | UUID | NOT NULL | |
| patient_id | UUID | NULLABLE | Benh nhan lien quan |
| old_value | JSONB | NULLABLE | Gia tri truoc thay doi |
| new_value | JSONB | NULLABLE | Gia tri sau thay doi |
| ip_address | INET | NOT NULL | |
| user_agent | VARCHAR(500) | NULLABLE | |
| session_id | VARCHAR(100) | NULLABLE | |
| timestamp | TIMESTAMPTZ | DEFAULT now() | |

**Partition**: theo thang (timestamp) de toi uu query va luu tru
**Index**: (tenant_id, patient_id, timestamp), (tenant_id, user_id, timestamp), (tenant_id, resource_type, resource_id)
**Immutable**: INSERT only, khong co UPDATE/DELETE

---

## 4. API Endpoints

### 4.1. Encounter APIs

| Method | Endpoint | Mo ta | Auth |
|--------|----------|-------|------|
| POST | `/api/v1/encounters` | Tao encounter moi | Doctor, Nurse |
| GET | `/api/v1/encounters/:id` | Lay chi tiet encounter | Doctor, Nurse |
| PATCH | `/api/v1/encounters/:id` | Cap nhat encounter (status, reason) | Doctor |
| GET | `/api/v1/encounters/:id/summary` | Lay tom tat encounter | Doctor, Nurse |
| GET | `/api/v1/patients/:patientId/encounters` | Danh sach encounter cua benh nhan | Doctor, Nurse |
| POST | `/api/v1/encounters/:id/complete` | Hoan thanh encounter | Doctor |
| POST | `/api/v1/encounters/:id/cancel` | Huy encounter | Doctor, Admin |

### 4.2. SOAP Note APIs

| Method | Endpoint | Mo ta | Auth |
|--------|----------|-------|------|
| POST | `/api/v1/encounters/:encounterId/soap-notes` | Tao SOAP note | Doctor |
| GET | `/api/v1/encounters/:encounterId/soap-notes` | Lay danh sach SOAP note | Doctor, Nurse |
| GET | `/api/v1/soap-notes/:id` | Lay chi tiet SOAP note | Doctor, Nurse |
| PATCH | `/api/v1/soap-notes/:id` | Cap nhat SOAP note | Doctor |
| POST | `/api/v1/soap-notes/:id/finalize` | Chuyen trang thai sang final | Doctor |
| POST | `/api/v1/soap-notes/:id/amend` | Tao amendment cho note da final | Doctor |

### 4.3. Clinical Template APIs

| Method | Endpoint | Mo ta | Auth |
|--------|----------|-------|------|
| GET | `/api/v1/clinical-templates` | Danh sach template (filter: specialty, scope) | Doctor, Admin |
| POST | `/api/v1/clinical-templates` | Tao template moi | Doctor, Admin |
| GET | `/api/v1/clinical-templates/:id` | Chi tiet template | Doctor |
| PATCH | `/api/v1/clinical-templates/:id` | Cap nhat template | Doctor (owner), Admin |
| POST | `/api/v1/clinical-templates/:id/clone` | Clone template | Doctor |
| DELETE | `/api/v1/clinical-templates/:id` | Soft delete template | Admin |

### 4.4. Diagnosis & ICD APIs

| Method | Endpoint | Mo ta | Auth |
|--------|----------|-------|------|
| POST | `/api/v1/encounters/:encounterId/diagnoses` | Them chan doan | Doctor |
| GET | `/api/v1/encounters/:encounterId/diagnoses` | Danh sach chan doan cua encounter | Doctor, Nurse |
| PATCH | `/api/v1/diagnoses/:id` | Cap nhat chan doan | Doctor |
| DELETE | `/api/v1/diagnoses/:id` | Soft delete chan doan | Doctor |
| GET | `/api/v1/patients/:patientId/problem-list` | Problem list cua benh nhan | Doctor, Nurse |
| GET | `/api/v1/icd-codes/search?q=` | Tim kiem ma ICD-10 | Doctor |

### 4.5. Vital Signs APIs

| Method | Endpoint | Mo ta | Auth |
|--------|----------|-------|------|
| POST | `/api/v1/encounters/:encounterId/vital-signs` | Nhap sinh hieu | Nurse, Doctor |
| GET | `/api/v1/encounters/:encounterId/vital-signs` | Danh sach sinh hieu cua encounter | Doctor, Nurse |
| GET | `/api/v1/patients/:patientId/vital-signs` | Lich su sinh hieu benh nhan | Doctor, Nurse |
| PATCH | `/api/v1/vital-signs/:id` | Sua sinh hieu (truoc khi encounter complete) | Nurse, Doctor |

### 4.6. Physical Exam & ROS APIs

| Method | Endpoint | Mo ta | Auth |
|--------|----------|-------|------|
| POST | `/api/v1/encounters/:encounterId/physical-exam` | Luu ket qua kham the luc | Doctor |
| GET | `/api/v1/encounters/:encounterId/physical-exam` | Lay ket qua kham the luc | Doctor, Nurse |
| POST | `/api/v1/encounters/:encounterId/review-of-systems` | Luu ROS | Doctor, Nurse |
| GET | `/api/v1/encounters/:encounterId/review-of-systems` | Lay ROS | Doctor, Nurse |

### 4.7. Clinical Alert APIs

| Method | Endpoint | Mo ta | Auth |
|--------|----------|-------|------|
| GET | `/api/v1/encounters/:encounterId/alerts` | Danh sach canh bao cua encounter | Doctor, Nurse |
| POST | `/api/v1/alerts/:id/acknowledge` | Xac nhan da doc canh bao | Doctor |
| POST | `/api/v1/alerts/:id/override` | Bo qua canh bao (voi ly do) | Doctor |
| POST | `/api/v1/clinical-checks/allergy` | Kiem tra di ung (request body: patient_id, medication/substance) | System, Doctor |
| POST | `/api/v1/clinical-checks/drug-interaction` | Kiem tra tuong tac thuoc | System, Doctor |

### 4.8. Care Plan & Pathway APIs

| Method | Endpoint | Mo ta | Auth |
|--------|----------|-------|------|
| POST | `/api/v1/patients/:patientId/care-plans` | Tao ke hoach dieu tri | Doctor |
| GET | `/api/v1/patients/:patientId/care-plans` | Danh sach ke hoach cua benh nhan | Doctor, Nurse |
| GET | `/api/v1/care-plans/:id` | Chi tiet ke hoach | Doctor, Nurse |
| PATCH | `/api/v1/care-plans/:id` | Cap nhat ke hoach | Doctor |
| POST | `/api/v1/care-plans/:id/activities` | Them hoat dong vao ke hoach | Doctor |
| PATCH | `/api/v1/care-plan-activities/:id` | Cap nhat trang thai hoat dong | Doctor, Nurse |
| GET | `/api/v1/care-pathways` | Danh sach pathway | Doctor, Admin |
| POST | `/api/v1/care-pathways` | Tao pathway moi | Admin, Manager |
| POST | `/api/v1/patients/:patientId/pathway-enrollment` | Enroll benh nhan vao pathway | Doctor |

### 4.9. Clinical Document APIs

| Method | Endpoint | Mo ta | Auth |
|--------|----------|-------|------|
| POST | `/api/v1/encounters/:encounterId/discharge-summary` | Tao giay ra vien | Doctor |
| GET | `/api/v1/encounters/:encounterId/discharge-summary` | Lay giay ra vien | Doctor, Nurse |
| PATCH | `/api/v1/discharge-summaries/:id` | Cap nhat | Doctor |
| POST | `/api/v1/discharge-summaries/:id/sign` | Ky dien tu | Doctor |
| POST | `/api/v1/encounters/:encounterId/referral` | Tao giay chuyen vien | Doctor |
| GET | `/api/v1/encounters/:encounterId/referral` | Lay giay chuyen vien | Doctor, Nurse |
| POST | `/api/v1/referrals/:id/sign` | Ky dien tu | Doctor |
| POST | `/api/v1/encounters/:encounterId/patient-instructions` | Tao huong dan benh nhan | Doctor |
| GET | `/api/v1/encounters/:encounterId/patient-instructions` | Lay huong dan | Doctor, Nurse |

### 4.10. Attachment & Timeline APIs

| Method | Endpoint | Mo ta | Auth |
|--------|----------|-------|------|
| POST | `/api/v1/encounters/:encounterId/attachments` | Upload dinh kem | Doctor, Nurse |
| GET | `/api/v1/encounters/:encounterId/attachments` | Danh sach dinh kem | Doctor, Nurse |
| GET | `/api/v1/attachments/:id/download` | Tai dinh kem | Doctor, Nurse |
| DELETE | `/api/v1/attachments/:id` | Soft delete dinh kem | Doctor |
| POST | `/api/v1/encounters/:encounterId/photos` | Upload anh lam sang | Doctor, Nurse |
| GET | `/api/v1/patients/:patientId/timeline` | Timeline lam sang | Doctor, Nurse |
| GET | `/api/v1/patients/:patientId/history` | Tien su benh nhan | Doctor, Nurse |

### 4.11. Follow-up & Medication Reconciliation APIs

| Method | Endpoint | Mo ta | Auth |
|--------|----------|-------|------|
| POST | `/api/v1/encounters/:encounterId/follow-up` | Tao ke hoach tai kham | Doctor |
| GET | `/api/v1/patients/:patientId/follow-ups` | Danh sach tai kham | Doctor, Nurse |
| POST | `/api/v1/encounters/:encounterId/medication-reconciliation` | Thuc hien doi chieu thuoc | Doctor, Pharmacist |
| GET | `/api/v1/encounters/:encounterId/medication-reconciliation` | Lay ket qua doi chieu | Doctor, Pharmacist |

### 4.12. CDS & Audit APIs

| Method | Endpoint | Mo ta | Auth |
|--------|----------|-------|------|
| POST | `/api/v1/cds/evaluate` | Chay CDS rules cho context hien tai | System |
| GET | `/api/v1/cds/rules` | Danh sach CDS rules | Admin, Manager |
| POST | `/api/v1/cds/rules` | Tao CDS rule moi | Admin |
| GET | `/api/v1/audit-logs` | Tra cuu audit log (filter: patient, user, time, action) | Admin, Manager |
| GET | `/api/v1/audit-logs/patient/:patientId` | Audit log theo benh nhan | Admin |

### 4.13. FHIR Endpoints

| Method | Endpoint | Mo ta | Auth |
|--------|----------|-------|------|
| GET | `/fhir/Encounter/:id` | FHIR Encounter resource | FHIR Client |
| GET | `/fhir/Encounter?patient=:patientId` | Tim encounter theo benh nhan | FHIR Client |
| GET | `/fhir/Condition?patient=:patientId` | FHIR Condition (chan doan) | FHIR Client |
| GET | `/fhir/Observation?patient=:patientId&category=vital-signs` | FHIR Vital Signs | FHIR Client |
| GET | `/fhir/Composition/:id` | FHIR Composition (SOAP, discharge) | FHIR Client |
| GET | `/fhir/DocumentReference?encounter=:encounterId` | FHIR Documents | FHIR Client |
| GET | `/fhir/CarePlan?patient=:patientId` | FHIR CarePlan | FHIR Client |
| GET | `/fhir/AuditEvent?patient=:patientId` | FHIR AuditEvent | FHIR Client |

---

## 5. Business Rules tong hop

### 5.1. Patient Safety Rules

| ID | Rule | Loai | Hanh dong |
|----|------|------|-----------|
| PS-01 | Kiem tra di ung muc do severe/life-threatening | BLOCKING | Khong cho luu don/chi dinh, bac si PHAI doi thuoc |
| PS-02 | Tuong tac thuoc muc do critical | BLOCKING | Khong cho luu don, bac si PHAI doi thuoc |
| PS-03 | Tuong tac thuoc muc do major | WARNING | Bac si phai nhap ly do bang van ban neu muon tiep tuc |
| PS-04 | Sinh hieu ngoai nguong nguy hiem | ALERT | Hien thi canh bao do, yeu cau acknowledge |
| PS-05 | Ket qua xet nghiem critical value | ALERT | Notification lap tuc cho bac si chi dinh |
| PS-06 | Encounter khong co chan doan | BLOCKING | Khong cho complete encounter khi chua co chan doan chinh |
| PS-07 | SOAP note thieu section bat buoc | BLOCKING | Khong cho finalize SOAP khi thieu S, O, A, hoac P |
| PS-08 | Don thuoc chua qua allergy/interaction check | BLOCKING | Khong cho luu don thuoc khi chua chay kiem tra |
| PS-09 | Canh bao critical khong duoc dismiss ma khong hanh dong | BLOCKING | Modal khong co nut dong, chi co nut hanh dong |

### 5.2. Clinical Workflow Rules

| ID | Rule | Mo ta |
|----|------|-------|
| CW-01 | Encounter status flow | Chi chuyen tien: planned -> in-progress -> completed/cancelled. Khong cho quay nguoc |
| CW-02 | SOAP note amendment | Sau khi finalize, chi duoc tao amendment (phien ban moi), khong sua truc tiep ban goc |
| CW-03 | Benh nhan 1 encounter active | Mot benh nhan chi co toi da 1 encounter in-progress tai 1 thoi diem (tru emergency) |
| CW-04 | Diagnosis tu dong vao problem list | Chan doan moi tu dong kiem tra va goi y them vao problem list |
| CW-05 | Template versioning | Khi sua template: tao version moi, encounter cu van tham chieu version cu |
| CW-06 | Auto-save SOAP | Tu dong luu draft moi 30 giay, khong mat du lieu khi mat ket noi |
| CW-07 | Discharge summary bat buoc | Encounter inpatient khong the complete neu chua co discharge summary signed |
| CW-08 | Follow-up tu dong tao appointment | Khi tao follow-up plan: tu dong tao appointment trong Module 2 |
| CW-09 | Care pathway enrollment | Khi enroll benh nhan vao pathway: tu dong tao CarePlan tu PlanDefinition |

### 5.3. Data Integrity Rules

| ID | Rule | Mo ta |
|----|------|-------|
| DI-01 | Soft delete only | Moi du lieu lam sang chi soft delete (is_deleted = true), khong hard delete |
| DI-02 | Immutable audit log | Audit log table chi INSERT, khong UPDATE/DELETE. Enforce bang DB trigger |
| DI-03 | FHIR consistency | Moi thay doi du lieu noi bo phai dong bo sang FHIR resource tuong ung (async via Kafka) |
| DI-04 | Tenant isolation | Moi query PHAI co tenant_id filter. Enforce bang Row Level Security (RLS) |
| DI-05 | Referential integrity | FK constraints cho moi relationship. Khong orphan records |
| DI-06 | Timestamp precision | Moi timestamp dung TIMESTAMPTZ (UTC), hien thi theo timezone cua co so y te |
| DI-07 | ICD code validation | Ma ICD-10 phai nam trong danh muc icd_codes dang active |

### 5.4. Audit & Compliance Rules

| ID | Rule | Quy dinh lien quan | Mo ta |
|----|------|--------------------|----|
| AC-01 | Ghi nhan moi thay doi du lieu lam sang | TT 46/2018 | Create, Update, Delete deu phai co audit log |
| AC-02 | Ghi nhan moi lan xem du lieu nhay cam | ND 13/2023 | Read access vao ho so tam than, HIV, sinh san |
| AC-03 | Luu tru audit log 25 nam | TT 46/2018 | Hot storage 1 nam, warm 5 nam, cold 25 nam |
| AC-04 | Chu ky dien tu cho tai lieu phap ly | TT 46/2018 | Discharge summary, referral letter phai co chu ky so |
| AC-05 | DPIA cho module AI | ND 13/2023 | Speech-to-text, AI summary can DPIA rieng |
| AC-06 | Consent ghi nhan anh lam sang | ND 13/2023 | Bat buoc consent truoc khi chup anh benh nhan |
| AC-07 | Data localization | ND 53/2022 | Du lieu benh nhan VN phai co ban sao tren server tai VN |
| AC-08 | Thong bao vi pham | ND 13/2023 | Thong bao Cong an trong 72h neu co data breach |

### 5.5. Performance Rules

| ID | Rule | Target |
|----|------|--------|
| PF-01 | Encounter creation | < 500ms |
| PF-02 | SOAP note auto-save | < 300ms |
| PF-03 | ICD-10 search | < 200ms (Elasticsearch) |
| PF-04 | Allergy/Drug interaction check | < 1s |
| PF-05 | CDS evaluation | < 500ms |
| PF-06 | Patient timeline load (5 nam) | < 2s |
| PF-07 | Audit log query | < 3s (cho 1 nam du lieu) |
| PF-08 | FHIR resource export | < 1s/resource |

### 5.6. RBAC Matrix (Module 3)

| Action | Doctor | Nurse | Pharmacist | Lab Tech | Radiologist | Admin | Manager | Director |
|--------|--------|-------|------------|----------|-------------|-------|---------|----------|
| Tao encounter | V | V (ho) | - | - | - | V | - | - |
| Ghi SOAP note | V | - | - | - | - | - | - | - |
| Nhap sinh hieu | V | V | - | - | - | - | - | - |
| Nhap chan doan | V | - | - | - | - | - | - | - |
| Xem encounter | V | V | R* | R* | R* | V | V | V |
| Tao discharge summary | V | - | - | - | - | - | - | - |
| Tao referral | V | - | - | - | - | - | - | - |
| Upload attachment | V | V | - | - | - | - | - | - |
| Xem audit log | - | - | - | - | - | V | V | V |
| Quan ly template | V (personal) | - | - | - | - | V (system) | - | - |
| Quan ly pathway | - | - | - | - | - | V | V | - |
| Quan ly CDS rules | - | - | - | - | - | V | V | - |

*R* = Read-only, chi du lieu lien quan den chuyen mon (Pharmacist xem don thuoc, Lab Tech xem chi dinh XN, Radiologist xem chi dinh CDHA)

---

## 6. Tinh nang chi tiet — Features 31-60

### 6.1. Nhom Triage & Danh gia lam sang (F31-F34)

#### F3-31: Phan loai cap cuu (Triage)

**Mo ta**: Dieu duong/bac si phan loai muc do cap cuu benh nhan khi tiep nhan, su dung thang ESI (Emergency Severity Index) 5 cap hoac Manchester Triage. Ket qua triage quyet dinh thu tu uu tien kham.

**Actor**: Nurse, Doctor (ED)

**Business Rules**:
- Ho tro ESI 5 cap (1-Hoi suc, 2-Cap cuu, 3-Khan cap, 4-It khan cap, 5-Khong khan cap)
- Ho tro Manchester Triage System (Red/Orange/Yellow/Green/Blue)
- Co so y te cau hinh thang triage mac dinh
- Bat buoc nhap: ly do den, sinh hieu, muc do dau (pain score 0-10)
- Tu dong gan mau uu tien (color code) va thoi gian cho toi da
- Re-triage khi benh nhan thay doi tinh trang (ghi nhan ly do)
- Canh bao khi benh nhan vuot thoi gian cho toi da theo cap triage

**FHIR Mapping**: `Encounter.priority`, `Observation` (triage score), `Flag` (muc do uu tien)

---

#### F3-32: Danh gia dieu duong

**Mo ta**: Dieu duong thuc hien danh gia ban dau (initial nursing assessment) bao gom tinh trang tong quat, sinh hieu, nguy co te nga, nguy co loet ty de, tinh trang dinh duong va muc do tu cham soc.

**Actor**: Nurse

**Business Rules**:
- Template danh gia theo chuyen khoa (Noi, Ngoai, Nhi, San, Cap cuu)
- Bat buoc: sinh hieu, muc do y thuc (GCS/AVPU), diem te nga (Morse Fall Scale)
- Diem loet ty de: Braden Scale (tu dong tinh tong)
- Danh gia dinh duong: SGA (Subjective Global Assessment) hoac MUST
- Trang thai tu cham soc: tu lap | can ho tro mot phan | phu thuoc hoan toan
- Thoi gian hoan thanh muc tieu: <30 phut sau nhap vien (canh bao neu qua han)
- Ket qua danh gia tu dong tao care plan goi y

**FHIR Mapping**: `Observation` (nursing assessment), `RiskAssessment` (fall risk, pressure ulcer risk)

---

#### F3-33: Danh gia bac si

**Mo ta**: Bac si thuc hien danh gia toan dien benh nhan bao gom tham kham lam sang (physical examination), review of systems, tien su benh, va lap ke hoach dieu tri ban dau.

**Actor**: Doctor

**Business Rules**:
- Template tham kham theo chuyen khoa (co the tuy chinh)
- Bat buoc: tham kham tong quat (General), ket luan
- Ho tro body diagram: click vao vi tri co the de ghi nhan bat thuong
- Review of Systems: 14 he co quan (checkList + ghi chu tu do)
- Ket luan danh gia lien ket voi chan doan (ICD-10) va ke hoach dieu tri
- Tu dong tao SOAP note tu danh gia (S = ly do kham, O = tham kham, A = chan doan, P = ke hoach)
- Thoi gian hoan thanh: canh bao neu >60 phut sau tiep nhan

**FHIR Mapping**: `Encounter`, `Observation` (physical exam findings), `Condition` (assessment), `CarePlan`

---

#### F3-34: Ghi nhan thu thuat

**Mo ta**: Ghi nhan cac thu thuat (procedures) duoc thuc hien trong qua trinh kham/dieu tri: ten thu thuat, bac si thuc hien, thoi gian, bien chung, va vat tu su dung.

**Actor**: Doctor, Nurse (ho tro)

**Business Rules**:
- Danh muc thu thuat theo TT 13/2019/TT-BYT va danh muc BHXH
- Bat buoc: ten thu thuat (ma BHXH), bac si thuc hien, thoi gian bat dau/ket thuc
- Ghi nhan: chi dinh, mo ta ky thuat, bien chung (neu co), ghi chu
- Lien ket vat tu tieu hao su dung (tu module Inventory)
- Checklist an toan truoc thu thuat (cau hinh duoc)
- Ho tro dinh kem hinh anh truoc/sau thu thuat
- Tu dong tao billing item khi hoan thanh thu thuat

**FHIR Mapping**: `Procedure` resource — code, status, performer, performedDateTime, complication, usedReference

---

### 6.2. Nhom Template & Smart Forms (F35-F37)

#### F3-35: Mau tai lieu lam sang

**Mo ta**: He thong mau (templates) cho cac loai tai lieu y te: giay chuyen vien, giay hen tai kham, giay chung nhan suc khoe, phieu xuat vien, don thuoc ngoai BHXH... theo mau BYT.

**Actor**: Doctor, Nurse, Admin

**Business Rules**:
- Template theo mau quy dinh BYT (TT 46/2018, Phu luc)
- Phan loai: tai lieu lam sang | tai lieu hanh chinh | bao cao
- Tu dong dien thong tin benh nhan, bac si, co so y te tu EMR
- Truong du lieu dong: merge fields tu encounter, diagnosis, medication
- Ho tro xuat: PDF (co chu ky so), in giay
- Admin tao/sua template qua template builder (drag & drop)
- Version control: moi lan cap nhat template luu phien ban moi

**FHIR Mapping**: `DocumentReference` (tai lieu da tao), `Questionnaire` (dinh nghia template)

---

#### F3-36: Smart Forms

**Mo ta**: Bieu mau thong minh co logic co dieu kien (conditional logic): hien/an truong du lieu theo cau tra loi, tu dong tinh diem, validation real-time. Thay the form giay truyen thong.

**Actor**: Doctor, Nurse

**Business Rules**:
- Form builder: Admin tao form voi cac truong (text, number, date, select, checkbox, file)
- Conditional logic: hien truong B khi truong A = gia tri X
- Auto-calculate: tu dong tinh tong diem (vd: GCS = E + V + M)
- Validation: required, min/max, regex, so sanh voi gia tri truoc
- Luu draft tu dong (autosave moi 30 giay)
- Form response map sang FHIR `QuestionnaireResponse`
- Cho phep nhung form vao bat ky buoc nao trong encounter workflow

**FHIR Mapping**: `Questionnaire` (dinh nghia form), `QuestionnaireResponse` (du lieu da dien)

---

#### F3-37: Smart Macros

**Mo ta**: Phim tat van ban (text expansion) cho phep bac si/dieu duong go tat de chen doan van ban mau. Vi du: go `.bttx` → "Benh nhan tinh, tiep xuc tot, da niem mac hong, khong phu".

**Actor**: Doctor, Nurse

**Business Rules**:
- Macro ca nhan (user tao) va macro he thong (admin tao, dung chung)
- Cu phap: dau `.` + ma tat (vd: `.bttx`, `.ktq`, `.kptq`)
- Ho tro bien dong: `{patient.name}`, `{encounter.date}`, `{vitals.bp}`
- Tim kiem macro: go `/` hoac `Ctrl+Space` de mo popup tim nhanh
- Phan loai macro theo chuyen khoa, loai note
- Macro co the chua nhieu dong, dinh dang rich text
- Dong bo macro ca nhan theo tai khoan (cross-device)

**FHIR Mapping**: Khong map truc tiep — macro la cong cu nhap lieu, ket qua luu trong `Composition.section.text`

---

### 6.3. Nhom Ma hoa & Dang ky benh (F38-F39)

#### F3-38: Goi y ma benh ICD-10

**Mo ta**: He thong AI goi y ma ICD-10 phu hop dua tren noi dung SOAP note, trieu chung, va lich su chan doan cua bac si. Bac si xac nhan hoac chinh sua goi y.

**Actor**: Doctor

**Business Rules**:
- Phan tich noi dung SOAP note (NLP tieng Viet) de goi y top 5 ma ICD-10
- Hien thi: ma ICD-10 + ten tieng Viet + do tin cay (confidence %)
- Bac si PHAI xac nhan thu cong — AI chi goi y, khong tu dong gan
- Hoc tu lich su chan doan cua bac si (personalized suggestion)
- Goi y dua tren gioi tinh, do tuoi, tien su benh
- FDA SaMD Category II — can Clinical Decision Support documentation
- Ghi log moi goi y va quyet dinh cua bac si (de audit va cai thien mo hinh)

**FHIR Mapping**: `Condition.code` (ICD-10 da xac nhan), `AuditEvent` (log goi y AI)

---

#### F3-39: So dang ky benh

**Mo ta**: Quan ly so dang ky benh (Disease Registry) theo yeu cau BYT va CDC: so dang ky benh truyen nhiem, benh man tinh, ung thu, HIV/AIDS. Ho tro bao cao dinh ky.

**Actor**: Doctor, Public Health Officer, Admin

**Business Rules**:
- Loai so: Benh truyen nhiem (bao cao 24h) | Benh man tinh | Ung thu | HIV | Lao
- Tu dong dang ky khi chan doan thuoc danh muc benh bao cao bat buoc
- Canh bao bac si khi chan doan benh thuoc nhom A (bao cao ngay cho CDC)
- Thong tin dang ky: benh nhan, chan doan, ngay phat hien, phuong phap chan doan
- Xuat bao cao theo mau BYT (mau so 1/BC-TN, 2/BC-TN...)
- Lien thong voi Cong thong tin giam sat benh truyen nhiem
- Bao mat: chi Public Health Officer va Admin co quyen xem tong hop

**FHIR Mapping**: `List` (disease registry), `Condition` (ca benh), `Communication` (bao cao CDC)

---

### 6.4. Nhom Cong tac & Ky so (F40-F42)

#### F3-40: Cong tac nhom dieu tri

**Mo ta**: Ho tro lam viec nhom giua cac bac si, dieu duong, duoc si trong viec cham soc benh nhan: chia se ghi chu, gan nhiem vu, thao luan ca benh.

**Actor**: Doctor, Nurse, Pharmacist

**Business Rules**:
- Tao care team cho moi benh nhan/encounter
- Thanh vien: bac si chinh, bac si hoi chan, dieu duong phu trach, duoc si
- @mention trong ghi chu de thong bao thanh vien cu the
- Realtime notification (WebSocket) khi co cap nhat tu team member
- Gan task (to-do) cho thanh vien voi deadline va trang thai
- Lich su thao luan luu tron ven (immutable), co timestamp va nguoi tao
- Phan quyen: chi thanh vien care team moi xem duoc thong tin

**FHIR Mapping**: `CareTeam` resource — participant (role, member, period), subject, encounter

---

#### F3-41: Ky so tai lieu y te

**Mo ta**: Bac si ky so (digital signature) tai lieu lam sang theo quy dinh TT 46/2018. Ho tro USB token, HSM, va Remote Signing.

**Actor**: Doctor, Nurse (co-sign)

**Business Rules**:
- Ky so tuan thu Luat Giao dich dien tu 2023 va TT 46/2018
- Phuong thuc ky: USB Token (VNPT, Viettel-CA, FPT-CA) | HSM | Remote Signing
- Workflow ky: bac si ky → dieu duong co-sign (neu yeu cau) → hoan thanh
- Khong cho phep sua tai lieu sau khi ky (locked)
- Neu can sua: huy ky → sua → ky lai (ghi nhan ly do huy)
- Hien thi trang thai ky: chua ky | dang cho co-sign | da ky day du
- Xac minh chu ky: kiem tra certificate validity, revocation (OCSP/CRL)
- Timestamp server: dam bao thoi diem ky chinh xac (TSA)

**FHIR Mapping**: `Provenance` resource — agent (signer), signature, recorded, `DocumentReference.authenticator`

---

#### F3-42: Version control benh an

**Mo ta**: Quan ly phien ban tai lieu lam sang: moi lan chinh sua tao version moi, cho phep xem lich su thay doi, so sanh phien ban, va khoi phuc (voi quyen Admin).

**Actor**: Doctor, Admin

**Business Rules**:
- Moi lan luu tao version moi (auto-increment: v1, v2, v3...)
- Ghi nhan: ai sua, thoi gian, noi dung truoc/sau (diff)
- So sanh 2 version: highlight thay doi (additions/deletions)
- Chi Admin duoc phep revert ve version cu (ghi nhan ly do)
- Sau khi ky so: tao version moi yeu cau ky lai
- Luu tru tat ca version (khong xoa) — tuan thu TT 46/2018
- Hien thi timeline cac thay doi cua tai lieu

**FHIR Mapping**: `DocumentReference.relatesTo` (replaces), `AuditEvent` (change log), `Bundle` (version history)

---

### 6.5. Nhom Benh man tinh & Chuyen khoa (F43-F50)

#### F3-43: Theo doi benh man tinh

**Mo ta**: Quan ly va theo doi benh nhan mac benh man tinh (tang huyet ap, dai thao duong, hen, COPD...): lich tai kham, chi so theo doi, muc tieu dieu tri, tuan thu thuoc.

**Actor**: Doctor, Nurse

**Business Rules**:
- Dang ky benh nhan vao chuong trinh theo doi (DM, THA, Hen, COPD, Tim mach...)
- Dashboard benh nhan: chi so moi nhat, xu huong, muc tieu, lich hen
- Canh bao: qua hen tai kham, chi so vuot nguong (HbA1c >7%, BP >140/90...)
- Lien ket phac do dieu tri chuan (clinical guideline)
- Theo doi tuan thu thuoc (medication adherence)
- Bao cao: ty le dat muc tieu dieu tri, ty le tai kham dung hen
- Nhac hen tu dong qua SMS/App (tich hop module Patient Portal)

**FHIR Mapping**: `CarePlan` (ke hoach dieu tri), `Goal` (muc tieu), `Observation` (chi so theo doi)

---

#### F3-44: Lich su tiem chung

**Mo ta**: Ghi nhan va theo doi lich su tiem chung cua benh nhan: vaccine da tiem, ngay tiem, lieu, lo vaccine, phan ung sau tiem. Ho tro lich tiem chung mo rong quoc gia.

**Actor**: Doctor, Nurse

**Business Rules**:
- Danh muc vaccine theo Chuong trinh TCMR quoc gia + vaccine dich vu
- Ghi nhan: ten vaccine, ngay tiem, lieu thu may, lo san xuat, noi tiem, nguoi tiem
- Theo doi phan ung sau tiem (AEFI) theo 4 cap do
- Lich tiem goi y: dua tren tuoi, lich su tiem, va lich TCMR
- Canh bao: vaccine qua han, trung lieu, chong chi dinh
- Lien thong voi He thong quan ly tiem chung quoc gia (VNVC, tiem chung mo rong)
- Xuat so tiem chung dien tu (eVaccination Card)

**FHIR Mapping**: `Immunization` resource — vaccineCode, occurrenceDateTime, doseQuantity, lotNumber, reaction

---

#### F3-45: Theo doi thai ky

**Mo ta**: Module chuyen khoa San: theo doi thai ky tu lan kham dau tien den sau sinh, bao gom lich kham thai, sieu am, xet nghiem sang loc, bieu do tang truong thai nhi.

**Actor**: Doctor (San khoa), Nurse (Ho sinh)

**Business Rules**:
- Ho so thai ky: ngay kinh cuoi, du sinh, so thai, tien su san khoa (PARA)
- Lich kham thai theo khuyen cao BYT (lan 1-4 theo 3 thai ky)
- Theo doi: can nang me, huyet ap, protein nieu, duong huyet
- Bieu do tang truong thai nhi (bieu do percentile WHO)
- Xet nghiem sang loc: Double test, Triple test, NIPT, GBS
- Canh bao: tien san giat (BP + protein nieu), dai thao duong thai ky
- Ghi nhan ket qua sinh: phuong phap, can nang, Apgar score, bien chung

**FHIR Mapping**: `Condition` (pregnancy), `Observation` (prenatal measurements), `Procedure` (delivery)

---

#### F3-46: Bieu do tang truong nhi

**Mo ta**: Bieu do tang truong (growth chart) cho tre em theo chuan WHO: can nang/tuoi, chieu cao/tuoi, BMI/tuoi, vong dau/tuoi. Tu dong ve bieu do va canh bao suy dinh duong.

**Actor**: Doctor (Nhi khoa), Nurse

**Business Rules**:
- Chuan tang truong WHO 2006 (0-5 tuoi) va WHO 2007 (5-19 tuoi)
- Chi so: can nang, chieu cao, BMI, vong dau (duoi 3 tuoi)
- Tu dong tinh Z-score va percentile
- Bieu do: hien thi duong percentile (3rd, 15th, 50th, 85th, 97th)
- Canh bao: Z-score < -2 (suy dinh duong), Z-score > +2 (thua can/beo phi)
- Luu lich su do luong de theo doi xu huong
- In bieu do tang truong cho phu huynh

**FHIR Mapping**: `Observation` (body measurements), `Observation.referenceRange` (WHO percentiles)

---

#### F3-47: Ho so ung buou

**Mo ta**: Module chuyen khoa Ung buou: ghi nhan phan loai TNM, giai doan ung thu, phac do hoa tri/xa tri, theo doi dap ung dieu tri, va hoi dong tumor board.

**Actor**: Doctor (Ung buou), Nurse

**Business Rules**:
- Phan loai TNM (AJCC 8th edition): T (tumor), N (node), M (metastasis)
- Giai doan (Stage I-IV) tu dong tu TNM
- Phac do dieu tri: hoa tri (regimen, chu ky), xa tri (lieu, so buoi), mien dich, phau thuat
- Theo doi dap ung: RECIST criteria (CR, PR, SD, PD)
- Hoi dong Tumor Board: lich hop, thanh vien, ket luan, ke hoach
- Bao cao ung thu theo mau So dang ky ung thu quoc gia
- Timeline dieu tri: hien thi toan bo hanh trinh dieu tri tren timeline

**FHIR Mapping**: `Condition` (cancer staging — TNM), `MedicationRequest` (chemo regimen), `CarePlan`

---

#### F3-48: So do rang

**Mo ta**: Module chuyen khoa Rang Ham Mat: so do rang tuong tac (dental chart) cho phep bac si ghi nhan tinh trang tung rang, thu thuat da thuc hien, va ke hoach dieu tri.

**Actor**: Doctor (Rang Ham Mat)

**Business Rules**:
- So do 32 rang vinh vien (nguoi lon) va 20 rang sua (tre em) — he thong FDI
- Tinh trang tung rang: binh thuong | sau | tram | boc | mat | rang gia | implant
- Click tren so do de ghi nhan bat thuong va thu thuat
- Ho tro ghi nhan: mat rang bi anh huong (mesial, distal, occlusal, buccal, lingual)
- Lich su dieu tri tung rang: timeline cac thu thuat da thuc hien
- In so do rang va ke hoach dieu tri cho benh nhan
- Tich hop hinh anh X-quang rang (Periapical, Panoramic)

**FHIR Mapping**: `Condition` (dental finding per tooth), `Procedure` (dental procedure), `BodyStructure` (tooth ID)

---

#### F3-49: Hinh anh da lieu

**Mo ta**: Module chuyen khoa Da lieu: chup va luu tru hinh anh ton thuong da, danh dau vi tri tren body map, theo doi tien trien qua cac lan kham.

**Actor**: Doctor (Da lieu)

**Business Rules**:
- Chup anh truc tiep tu camera/mobile hoac upload file
- Body map: danh dau vi tri ton thuong tren hinh nguoi (truoc/sau)
- Mo ta ton thuong: loai (macule, papule, plaque, nodule...), kich thuoc, mau sac
- So sanh anh truoc/sau dieu tri (side-by-side)
- Phan loai ABCDE cho ton thuong nghi ngo ung thu da
- Luu tru anh: nen JPEG, toi da 10MB/anh, gan metadata (ngay, vi tri, bac si)
- Bao mat: anh y khoa chi hien thi trong context lam sang, RBAC kiem soat

**FHIR Mapping**: `Media` resource — content (image), bodySite, subject, `DocumentReference`

---

#### F3-50: Template chuyen khoa

**Mo ta**: Bo template kham benh tuy chinh theo tung chuyen khoa (Tim mach, Ho hap, Than kinh, Co Xuong Khop, Mat, TMH...), gom cac truong du lieu dac thu.

**Actor**: Doctor, Admin

**Business Rules**:
- Moi chuyen khoa co template mac dinh (system template)
- Bac si tao template ca nhan (clone tu system va tuy chinh)
- Cau truc template: header (thong tin chung) + body (truong chuyen khoa) + footer (ket luan)
- Vi du template Tim mach: ECG finding, LVEF, NYHA class, risk score
- Vi du template Than kinh: GCS, NIHSS, suc co, phan xa, cam giac
- Template builder: Admin keo tha (drag-drop) cac truong du lieu
- Import/Export template (JSON format) de chia se giua co so y te

**FHIR Mapping**: `Questionnaire` (template definition), `QuestionnaireResponse` (du lieu kham theo template)

---

### 6.6. Nhom Scoring & Workflow (F51-F54)

#### F3-51: Cham diem nguy co (Clinical Scoring)

**Mo ta**: Tu dong tinh cac thang diem nguy co lam sang: NEWS (National Early Warning Score), APACHE II, qSOFA, GCS, CURB-65, CHA2DS2-VASc, Wells Score...

**Actor**: Doctor, Nurse

**Business Rules**:
- Thang diem ho tro: NEWS, NEWS2, APACHE II, qSOFA, SOFA, GCS, CURB-65, CHA2DS2-VASc, Wells, Braden, Morse
- Tu dong tinh diem tu sinh hieu va du lieu lam sang da nhap
- Hien thi muc nguy co: thap (xanh) | trung binh (vang) | cao (do)
- Canh bao: NEWS >= 7 (nguy co cao — thong bao bac si ngay)
- qSOFA >= 2: canh bao nghi ngo nhiem trung huyet
- Luu lich su diem theo thoi gian, hien thi trend chart
- Co so y te cau hinh nguong canh bao va thang diem su dung

**FHIR Mapping**: `Observation` (score value), `RiskAssessment` (muc nguy co), `Flag` (canh bao)

---

#### F3-52: Gan nhan luot kham

**Mo ta**: Gan nhan (tags/labels) cho encounter de phan loai, loc va theo doi: cap cuu, BHXH, tu nguyen, tai kham, hoi chan, nghien cuu...

**Actor**: Doctor, Nurse, Admin

**Business Rules**:
- Nhan he thong: cap-cuu, bhxh, tu-nguyen, tai-kham, hoi-chan, nghien-cuu, vip
- Nhan tuy chinh: Admin tao nhan moi (ten, mau, mo ta)
- Moi encounter gan duoc nhieu nhan
- Loc encounter theo nhan tren danh sach benh nhan
- Nhan hien thi tren header encounter (badge mau)
- Thong ke: so luot kham theo nhan (dashboard)
- API filter: `GET /encounters?tags=cap-cuu,bhxh`

**FHIR Mapping**: `Encounter.type`, `Encounter.tag` (meta), custom extension `encounter-label`

---

#### F3-53: Workflow automation

**Mo ta**: Tu dong hoa cac buoc trong quy trinh kham chua benh: tu dong chuyen trang thai encounter, gui thong bao, tao task, va trigger hanh dong khi dap ung dieu kien.

**Actor**: Admin, System

**Business Rules**:
- Trigger: thay doi trang thai encounter | ket qua xet nghiem | diem nguy co | thoi gian
- Action: gui notification | tao task | chuyen trang thai | tao order | gui email/SMS
- Condition: dieu kien logic (AND/OR) tren du lieu lam sang
- Vi du: "Khi NEWS >= 5 → thong bao bac si truc + tao task do sinh hieu moi 1 gio"
- Vi du: "Khi ket qua XN critical → thong bao bac si chi dinh trong 15 phut"
- Rule engine: Admin cau hinh tren giao dien (no-code rule builder)
- Log: ghi nhan moi rule duoc trigger, action da thuc hien, ket qua
- Kafka event: moi action publish event de cac module khac xu ly

**FHIR Mapping**: `PlanDefinition` (rule definition), `ActivityDefinition` (action), `Task` (generated task)

---

#### F3-54: Case management

**Mo ta**: Quan ly ca benh phuc tap can phoi hop nhieu chuyen khoa, nhieu luot kham: lien ket cac encounter, theo doi tien trinh dieu tri, va quan ly ket qua dieu tri.

**Actor**: Doctor, Case Manager

**Business Rules**:
- Tao case: nhom cac encounter lien quan cua 1 benh nhan vao 1 case
- Case co trang thai: open | in-progress | on-hold | completed | cancelled
- Gan case manager (bac si chinh/dieu phoi vien)
- Timeline case: hien thi tat ca encounter, xet nghiem, thu thuat theo thoi gian
- Milestone: cac moc quan trong trong dieu tri (bat dau, phau thuat, tai kham, ket thuc)
- Bao cao case: thoi gian dieu tri, chi phi, ket qua
- Case meeting: lich hop, thanh vien, bien ban (lien ket F3-40 Care Team)

**FHIR Mapping**: `EpisodeOfCare` resource — status, type, patient, managingOrganization, period, careManager

---

### 6.7. Nhom Bao cao & Xuat du lieu (F55-F58)

#### F3-55: Ghi chu lien chuyen khoa

**Mo ta**: Bac si gui va nhan ghi chu hoi chan/tham van giua cac chuyen khoa (inter-departmental consultation note): yeu cau hoi chan, y kien chuyen khoa, va ket luan.

**Actor**: Doctor

**Business Rules**:
- Tao yeu cau hoi chan: chon chuyen khoa, ly do, muc do khan cap
- Bac si chuyen khoa nhan notification va tra loi trong thoi han
- Thoi han tra loi: khan cap (<1h), thuong quy (<24h) — canh bao vuot han
- Noi dung hoi chan: y kien chuyen mon, khuyen nghi dieu tri, theo doi
- Lich su hoi chan hien thi trong encounter (tab rieng)
- Ho tro hoi chan tu xa (tich hop module Telemedicine F3-40 care team)
- Ghi chu hoi chan yeu cau ky so cua bac si chuyen khoa

**FHIR Mapping**: `ServiceRequest` (consultation request), `DiagnosticReport` (consultation response), `Task`

---

#### F3-56: KPI lam sang

**Mo ta**: Dashboard chi so hieu suat lam sang: thoi gian kham trung binh, ty le hoan thanh benh an, ty le tuan thu phac do, ty le tai nhap vien, va cac chi so chat luong.

**Actor**: Manager, Director, Admin

**Business Rules**:
- KPI co ban: thoi gian kham TB, so luot kham/ngay/bac si, ty le hoan thanh benh an dung han
- KPI chat luong: ty le tuan thu phac do, ty le ADR bao cao, ty le tai nhap vien <30 ngay
- KPI hieu qua: thoi gian tu tiep nhan → ke don, ty le xet nghiem phu hop
- Loc theo: khoa/phong, bac si, khoang thoi gian, loai benh
- Bieu do: line chart (trend), bar chart (so sanh), heatmap (gio cao diem)
- Tu dong tinh toan va cap nhat realtime (tu Kafka events)
- Xuat bao cao: PDF, Excel, email dinh ky (cau hinh)

**FHIR Mapping**: `MeasureReport` resource — measure, period, group (population, stratifier)

---

#### F3-57: Theo doi tien trinh

**Mo ta**: Theo doi tien trinh dieu tri benh nhan theo thoi gian: bien do sinh hieu, ket qua xet nghiem, dap ung dieu tri, va cac su kien quan trong tren timeline.

**Actor**: Doctor, Nurse

**Business Rules**:
- Timeline thong nhat: hien thi tat ca su kien lam sang theo thoi gian
- Su kien: encounter, sinh hieu, xet nghiem, thuoc, thu thuat, hinh anh, ghi chu
- Bieu do trend: sinh hieu (BP, HR, SpO2, Temp), xet nghiem (glucose, creatinine...)
- Loc theo loai su kien, khoang thoi gian, chuyen khoa
- Comparison view: so sanh 2 khoang thoi gian
- Alert markers: danh dau cac su kien bat thuong tren timeline
- In/xuat timeline cho benh nhan hoac chuyen vien

**FHIR Mapping**: `Bundle` (searchset cac resource theo thoi gian), `Observation`, `Procedure`, `MedicationAdministration`

---

#### F3-58: Xuat PDF/FHIR

**Mo ta**: Xuat du lieu lam sang duoi dang PDF (in benh an, bao cao) va FHIR Bundle (lien thong he thong). Ho tro xuat theo mau BYT va chuan quoc te.

**Actor**: Doctor, Admin, System

**Business Rules**:
- Xuat PDF: benh an, don thuoc, ket qua XN, tom tat xuat vien — theo mau BYT
- PDF co chu ky so va QR code xac thuc
- Xuat FHIR: `Bundle` (document) chua tat ca resource lien quan den encounter
- FHIR export tuan thu US Core / VN Core profile (neu co)
- Batch export: xuat nhieu benh an cung luc (async, thong bao khi xong)
- Template PDF cau hinh duoc (header co so y te, logo, footer)
- API: `GET /encounters/{id}/export?format=pdf|fhir`

**FHIR Mapping**: `Bundle` type=document, `Composition` (muc luc tai lieu), `Binary` (PDF attachment)

---

### 6.8. Nhom Chuyen vien & Episode (F59-F60)

#### F3-59: Theo doi chuyen vien

**Mo ta**: Quan ly quy trinh chuyen benh nhan giua cac co so y te: tao giay chuyen vien, gui thong tin lam sang, theo doi tiep nhan, va nhan ket qua dieu tri tu noi nhan.

**Actor**: Doctor, Admin

**Business Rules**:
- Giay chuyen vien dien tu theo mau BYT (TT 14/2016/TT-BYT)
- Thong tin chuyen: chan doan, tom tat dieu tri, ly do chuyen, noi nhan
- Dinh kem: ket qua XN, hinh anh, tom tat benh an (FHIR Bundle)
- Gui dien tu: qua FHIR API hoac HIE (Health Information Exchange)
- Theo doi trang thai: da gui | da tiep nhan | da hoan thanh | tu choi
- Nhan phan hoi tu noi nhan (ket qua dieu tri, de nghi theo doi)
- Bao cao chuyen vien: thong ke ly do, noi chuyen, ket qua

**FHIR Mapping**: `ServiceRequest` (referral), `Task` (tracking), `Bundle` (clinical summary), `DocumentReference` (giay chuyen vien)

---

#### F3-60: Care episode management

**Mo ta**: Quan ly episode of care: nhom tat ca hoat dong cham soc lien quan den 1 van de suc khoe cua benh nhan xuyen suot nhieu encounter, nhieu co so y te.

**Actor**: Doctor, Case Manager

**Business Rules**:
- Episode = tap hop encounter + dieu tri lien quan den 1 condition cu the
- Vi du: Episode "Dai thao duong type 2" chua tat ca luot kham, XN, thuoc tu khi chan doan
- Trang thai episode: planned | waitlist | active | onhold | finished | cancelled
- Lien ket: condition(s), care team, care plan, coverage (BHXH)
- Dashboard episode: tong hop chi so, lich su dieu tri, chi phi luy ke
- Chuyen doi: encounter don le co the nang cap thanh episode khi benh man tinh
- Bao cao: thoi gian dieu tri, chi phi, ket qua theo episode

**FHIR Mapping**: `EpisodeOfCare` resource — status, type, diagnosis, patient, managingOrganization, period, referralRequest

---

## 7. Wireframe descriptions — 5 man hinh chinh

### 7.1. Man hinh Danh sach benh nhan trong ngay (Patient Worklist)

**Muc dich**: Man hinh chinh cua bac si/dieu duong khi bat dau lam viec — hien thi tat ca benh nhan can kham/theo doi trong ngay.

**Layout**:
- **Header**: Thanh tieu de voi ten khoa/phong, ngay hien tai, nut chuyen che do xem
- **Thanh loc (Filter Bar)**: Loc theo trang thai (cho kham | dang kham | hoan thanh), bac si, phong kham, nhan (tags), muc do uu tien triage
- **Bang chinh (Main Table)**:
  - Cot: STT | Ho ten (link) | Gioi tinh | Tuoi | Ma BN | Triage (badge mau) | Trang thai | Thoi gian cho | Bac si | Phong | Tags
  - Sort theo: thoi gian cho (giam dan), muc do uu tien
  - Row click → mo encounter cua benh nhan
- **Sidebar phai**: Quick view — click benh nhan hien thi tom tat: di ung, benh nen, sinh hieu moi nhat, ghi chu
- **Footer**: Tong so benh nhan, phan trang, nut "Tiep nhan benh nhan moi"

**Tuong tac chinh**:
- Double-click row → mo man hinh encounter (7.2)
- Drag-drop row de thay doi thu tu (chi Nurse/Admin)
- Realtime update khi benh nhan moi duoc tiep nhan (WebSocket)
- Badge do nhay khi co ket qua XN critical chua doc

---

### 7.2. Man hinh Encounter — Kham benh (Clinical Workspace)

**Muc dich**: Khong gian lam viec chinh cua bac si khi kham benh — ghi nhan SOAP, chan doan, chi dinh, ke don.

**Layout**:
- **Header**: Thong tin benh nhan (Ho ten, tuoi, gioi, ma BN, anh) | Canh bao di ung (badge do) | Trang thai encounter | Nut hanh dong (Luu | Ky so | Hoan thanh)
- **Sidebar trai (Patient Context)**:
  - Sinh hieu moi nhat (mini chart)
  - Problem list (active)
  - Di ung
  - Thuoc dang dung
  - Lich su kham gan nhat (5 encounters)
- **Khu vuc chinh (Tabs)**:
  - **Tab SOAP Note**: Rich text editor voi smart macros, template chuyen khoa
  - **Tab Chan doan**: Tim ICD-10 + goi y AI, primary/secondary diagnosis
  - **Tab Chi dinh**: XN, CDHA, thu thuat — order entry voi autocomplete
  - **Tab Ke don**: Drug search, interaction check, dosage calculator
  - **Tab Ket qua**: Ket qua XN/CDHA da tra (highlight abnormal)
  - **Tab Tai lieu**: Upload/xem file dinh kem, giay to
  - **Tab Lich su**: Timeline tat ca encounter truoc
- **Panel duoi**: Care team chat (realtime), task list

**Tuong tac chinh**:
- `Ctrl+S` luu nhap, `Ctrl+Enter` hoan thanh encounter
- Smart macros: go `.` + phim tat de chen text mau
- Drag result tu tab Ket qua vao SOAP note de trich dan
- Split view: xem ket qua XN ben canh SOAP note (2 panel)

---

### 7.3. Man hinh Nhap sinh hieu (Vital Signs Entry)

**Muc dich**: Dieu duong nhap sinh hieu nhanh cho benh nhan, tu dong tinh score (NEWS, GCS).

**Layout**:
- **Header**: Thong tin benh nhan, thoi gian do
- **Form chinh (Grid 2 cot)**:
  - Cot trai: Huyet ap (systolic/diastolic) | Nhip tim | Nhiet do | SpO2 | Nhip tho
  - Cot phai: Can nang | Chieu cao | BMI (tu dong) | Muc do dau (slider 0-10) | GCS (E+V+M)
- **Khu vuc tinh diem**: NEWS score tu dong (hien mau theo muc do), GCS tong
- **Bieu do trend**: Mini chart hien thi 5 lan do gan nhat cho moi chi so
- **Canh bao**: Banner do khi gia tri ngoai nguong binh thuong
- **Footer**: Nut "Luu & Tiep tuc" (cho benh nhan tiep theo), "Luu & Dong"

**Tuong tac chinh**:
- Tab order: di chuyen giua cac truong bang phim Tab (toi uu cho nhap nhanh)
- Enter → tu dong chuyen truong tiep theo
- Click chi so bat thuong → hien tooltip nguong binh thuong
- Nut "Sao chep lan do truoc" de pre-fill (dieu duong chi sua gia tri thay doi)

---

### 7.4. Man hinh Template chuyen khoa (Specialty Template)

**Muc dich**: Man hinh kham theo template chuyen khoa — vi du Tim mach, Than kinh, Co Xuong Khop.

**Layout**:
- **Header**: Ten template, chuyen khoa, version, nut chuyen template
- **Sidebar trai**: Danh sach section cua template (navigation nhanh)
  - Vi du Tim mach: Trieu chung | Tien su tim mach | ECG | Sieu am tim | Nguy co tim mach | Ket luan
- **Khu vuc chinh**: Dynamic form theo section duoc chon
  - Smart fields: dropdown, checkbox, radio, slider, free-text, body diagram
  - Conditional logic: hien truong phu thuoc vao cau tra loi truoc
  - Auto-calculate: LVEF tu sieu am, CHA2DS2-VASc tu checkboxes
- **Panel phai**: Scoring summary — hien thi tat ca score da tinh (NEWS, CHA2DS2-VASc...)
- **Footer**: Nut "Luu nhap" | "Hoan thanh" | "Xem truoc PDF"

**Tuong tac chinh**:
- Click section sidebar → scroll den section tuong ung
- Hover truong → hien tooltip huong dan (reference range, giai thich)
- Nut "So sanh voi lan kham truoc" → split view

---

### 7.5. Man hinh Timeline benh nhan (Patient Timeline)

**Muc dich**: Hien thi toan bo lich su y te cua benh nhan tren truc thoi gian — cho bac si nam bat nhanh toan canh.

**Layout**:
- **Header**: Thong tin benh nhan, khoang thoi gian (date range picker), nut loc
- **Filter Bar**: Loc theo loai su kien (encounter | XN | thuoc | thu thuat | hinh anh | ghi chu), chuyen khoa, co so y te
- **Timeline chinh (Vertical)**:
  - Moc thoi gian ben trai, noi dung ben phai
  - Card cho moi su kien: icon loai + tieu de + tom tat + bac si + trang thai
  - Mau card theo loai: xanh duong (encounter), xanh la (XN), cam (thuoc), do (canh bao), tim (thu thuat)
  - Expand card: hien thi chi tiet (SOAP note, ket qua XN, hinh anh)
- **Mini chart**: Bieu do trend sinh hieu chay doc theo timeline
- **Footer**: "Xuat PDF timeline" | "Xuat FHIR Bundle"

**Tuong tac chinh**:
- Scroll doc de di chuyen thoi gian
- Click card → expand chi tiet
- Zoom in/out timeline (ngay/tuan/thang/nam)
- Pin su kien quan trong len dau timeline
- Hover tren mini chart → hien gia tri tai thoi diem do

---

## 8. Integration points — Tich hop module va Kafka events

### 8.1. Tich hop voi cac module khac

| Module tich hop | Chieu | Mo ta | API/Protocol |
|-----------------|-------|-------|-------------|
| **Patient Administration (M01)** | EMR ← M01 | Lay thong tin benh nhan, di ung, tien su, bao hiem | REST API (FHIR Patient, AllergyIntolerance) |
| **Appointment & Scheduling (M02)** | EMR ↔ M02 | Tao encounter tu appointment, cap nhat trang thai hen | REST API + Kafka event |
| **Prescription & Pharmacy (M04)** | EMR → M04 | Gui don thuoc tu encounter, nhan xac nhan phat thuoc | Kafka: `prescription.created`, `prescription.dispensed` |
| **Laboratory (M05)** | EMR ↔ M05 | Gui chi dinh XN, nhan ket qua | Kafka: `lab.order.created`, `lab.result.completed` |
| **Imaging (M06)** | EMR ↔ M06 | Gui chi dinh CDHA, nhan ket qua va hinh anh | Kafka: `imaging.order.created`, `imaging.result.completed` |
| **Billing (M07)** | EMR → M07 | Tu dong tao billing items tu encounter, thu thuat, chi dinh | Kafka: `encounter.completed`, `procedure.completed` |
| **Inventory (M08)** | EMR → M08 | Tru kho vat tu khi thu thuat su dung | Kafka: `procedure.material.used` |
| **Reporting (M09)** | EMR → M09 | Cung cap du lieu lam sang cho bao cao, KPI | Kafka events + Read API |
| **Telemedicine (M11)** | EMR ↔ M11 | Tao encounter tu phien telemedicine, ghi nhan ket qua | Kafka: `telemedicine.session.completed` |
| **Patient Portal (M12)** | EMR → M12 | Chia se ket qua, tom tat kham, lich hen | FHIR R4 API (read-only cho benh nhan) |
| **Nursing & Ward (M14)** | EMR ↔ M14 | Chia se sinh hieu, danh gia dieu duong, MAR | Kafka: `vitals.recorded`, `nursing.assessment.completed` |
| **Operating Room (M15)** | EMR ↔ M15 | Tao encounter phau thuat, nhan bao cao phau thuat | Kafka: `surgery.completed`, `anesthesia.record.completed` |
| **Compliance (M16)** | EMR → M16 | Gui audit log, consent records | Kafka: `audit.event.created`, `consent.recorded` |

### 8.2. Kafka Events — Published boi module EMR Core

| Event Name | Payload chinh | Consumer(s) | Mo ta |
|------------|--------------|-------------|-------|
| `emr.encounter.created` | encounterId, patientId, type, practitionerId, tenantId | M02, M07, M09, M14 | Encounter moi duoc tao |
| `emr.encounter.status.changed` | encounterId, oldStatus, newStatus, timestamp | M02, M07, M09, M14 | Trang thai encounter thay doi |
| `emr.encounter.completed` | encounterId, patientId, diagnoses[], procedures[], tenantId | M07, M09, M12 | Encounter hoan thanh — trigger billing |
| `emr.diagnosis.recorded` | encounterId, patientId, icdCode, type (primary/secondary) | M07, M09, M39 (registry) | Chan doan duoc ghi nhan |
| `emr.vitals.recorded` | encounterId, patientId, vitals{}, newsScore, timestamp | M14, M09, Workflow Engine | Sinh hieu duoc nhap |
| `emr.order.created` | orderId, encounterId, orderType (lab/imaging/procedure), items[] | M05, M06, M07, M08 | Chi dinh moi (XN, CDHA, thu thuat) |
| `emr.prescription.created` | prescriptionId, encounterId, patientId, medications[] | M04, M07 | Don thuoc moi tu encounter |
| `emr.document.signed` | documentId, encounterId, signerId, signatureType, timestamp | M16, M09 | Tai lieu duoc ky so |
| `emr.referral.created` | referralId, patientId, fromOrg, toOrg, reason, clinicalSummary | M13 (Integration) | Chuyen vien moi |
| `emr.critical.alert` | alertType, patientId, encounterId, details, severity | Notification Service, M14 | Canh bao lam sang critical |
| `emr.care.team.updated` | encounterId, patientId, members[], action (added/removed) | Notification Service | Thay doi nhom dieu tri |
| `emr.episode.status.changed` | episodeId, patientId, oldStatus, newStatus | M09, M07 | Trang thai episode thay doi |

### 8.3. Kafka Events — Consumed boi module EMR Core

| Event Name | Producer | Xu ly |
|------------|----------|-------|
| `patient.updated` | M01 | Cap nhat thong tin benh nhan, di ung, tien su trong context EMR |
| `appointment.checked-in` | M02 | Tu dong tao encounter moi tu appointment |
| `lab.result.completed` | M05 | Hien thi ket qua XN trong encounter, canh bao critical value |
| `lab.result.critical` | M05 | Push notification den bac si chi dinh, hien thi banner canh bao |
| `imaging.result.completed` | M06 | Hien thi ket qua CDHA trong encounter |
| `pharmacy.dispensed` | M04 | Cap nhat trang thai don thuoc trong encounter |
| `nursing.vitals.recorded` | M14 | Cap nhat sinh hieu moi nhat trong encounter context |
| `nursing.assessment.completed` | M14 | Hien thi ket qua danh gia dieu duong trong encounter |
| `surgery.completed` | M15 | Cap nhat encounter voi bao cao phau thuat |
| `telemedicine.session.completed` | M11 | Tao/cap nhat encounter tu phien kham tu xa |

### 8.4. External Integration

| He thong ngoai | Protocol | Mo ta |
|----------------|----------|-------|
| **BHXH Gateway** | XML 4210 | Gui du lieu kham BHXH: chan doan (ICD-10), thu thuat, thuoc, vat tu |
| **CDC Portal** | REST API | Bao cao benh truyen nhiem (tu F3-39 Disease Registry) |
| **HIE (Health Information Exchange)** | FHIR R4 | Trao doi ho so benh nhan giua cac co so y te |
| **Digital Signature Provider** | PKCS#11 / REST | Ky so tai lieu qua USB token hoac Remote Signing |
| **AI/NLP Service** | gRPC / REST | Goi y ICD-10 (F3-38), NLP tieng Viet cho SOAP note |
| **Notification Service** | Kafka → FCM/SMS | Gui thong bao den bac si, dieu duong, benh nhan |

---

## 9. Non-functional requirements

### 9.1. Performance

| Chi so | Yeu cau | Do luong |
|--------|---------|---------|
| Thoi gian tai man hinh encounter | < 2 giay (P95) | Lighthouse, APM |
| Thoi gian luu SOAP note | < 500ms (P95) | API latency |
| Tim kiem ICD-10 / thuoc | < 200ms (P95) | Elasticsearch response |
| Tai man hinh Patient Worklist (100 benh nhan) | < 1.5 giay (P95) | Frontend render |
| Xuat PDF benh an | < 3 giay | Background job |
| Xuat FHIR Bundle | < 2 giay | API response |
| Concurrent users / tenant | 200 bac si + 500 dieu duong dong thoi | Load test (k6) |
| Autosave interval | 30 giay (debounced) | Frontend timer |
| WebSocket reconnect | < 3 giay | Connection monitor |
| Database query (encounter list) | < 100ms (P95) | Query analyzer |

### 9.2. Scalability

- **Multi-tenant**: DB-per-tenant (PostgreSQL), tenant isolation hoan toan
- **Horizontal scaling**: NestJS stateless, scale pod theo CPU/memory (Kubernetes HPA)
- **Read replica**: PostgreSQL streaming replication cho read-heavy queries (bao cao, tim kiem)
- **Caching**: Redis cache cho master data (ICD-10, thuoc, template) — TTL 1 gio
- **Search**: Elasticsearch cluster cho full-text search (ICD-10, LOINC, SNOMED CT, thuoc)
- **File storage**: S3-compatible (MinIO on-prem hoac AWS S3) cho attachment, hinh anh
- **Event streaming**: Kafka partitioned theo tenantId — dam bao thu tu trong 1 tenant

### 9.3. Availability & Reliability

- **SLA**: 99.9% uptime (< 8.76 gio downtime/nam)
- **Backup**: PostgreSQL point-in-time recovery, backup moi 6 gio, luu 30 ngay
- **Disaster recovery**: RTO < 4 gio, RPO < 1 gio
- **Circuit breaker**: Resilience4j cho external service calls (LIS, PACS, BHXH)
- **Retry policy**: Kafka consumer retry 3 lan, sau do chuyen Dead Letter Queue
- **Health check**: /health endpoint cho Kubernetes liveness/readiness probe
- **Graceful shutdown**: Xu ly het request dang xu ly truoc khi shutdown (30s timeout)

### 9.4. Security

| Yeu cau | Chi tiet |
|---------|---------|
| **Authentication** | Keycloak OIDC, JWT token, session timeout 30 phut (cau hinh) |
| **Authorization** | RBAC + ABAC: role-based + attribute-based (khoa, chuyen khoa) |
| **MFA** | Bat buoc cho truy cap du lieu lam sang (TOTP hoac WebAuthn) |
| **Encryption at rest** | AES-256 cho du lieu lam sang trong PostgreSQL (pgcrypto hoac TDE) |
| **Encryption in transit** | TLS 1.3 bat buoc cho tat ca API calls |
| **PHI Access logging** | Moi truy cap du lieu benh nhan ghi audit log (ai, khi nao, du lieu gi) |
| **Session management** | Token rotation, revoke khi logout, max 3 session/user |
| **Input validation** | Sanitize HTML (XSS), parameterized query (SQL injection), file type check |
| **Rate limiting** | 100 req/min/user (API), 10 req/min (export/report) |
| **Data masking** | An mot phan CMND, SDT tren giao dien (chi hien khi can) |

### 9.5. Compliance

| Quy dinh | Yeu cau cu the trong module EMR Core |
|----------|--------------------------------------|
| **TT 46/2018/TT-BYT** | Benh an dien tu co chu ky so, luu tru toi thieu 10 nam (ngoai tru: 15 nam, noi tru: 20 nam) |
| **ND 13/2023/NĐ-CP (PDPD)** | DPIA cho module EMR, consent rieng biet cho xu ly du lieu suc khoe, dang ky xu ly voi A05 |
| **ND 53/2022/NĐ-CP** | Du lieu benh nhan VN phai co ban sao tren server tai Viet Nam |
| **Luat An ninh mang 2018** | Luu tru du lieu trong nuoc, bao cao su co trong 24 gio |
| **QCVN 01:2025/BYT** | Tuan thu quy chuan ky thuat quoc gia ve phan mem EMR |
| **HIPAA** (neu phuc vu BN quoc te) | 18 PHI identifiers bao ve, BAA voi subprocessor, breach notification 60 ngay |
| **FDA SaMD** (F3-38 AI ICD goi y) | Category II CDS — 510(k) documentation, clinical validation study |

### 9.6. Accessibility & Usability

- **WCAG 2.1 Level AA**: Contrast ratio >= 4.5:1, keyboard navigation, screen reader support
- **Responsive**: Ho tro tablet (iPad 10.2") cho bac si di buong — toi thieu 768px width
- **Ngon ngu**: Tieng Viet (mac dinh), Tieng Anh (chuyen doi)
- **Offline capability**: Luu draft SOAP note khi mat mang, dong bo khi co lai ket noi (Service Worker)
- **Keyboard shortcuts**: Ctrl+S (luu), Ctrl+Enter (hoan thanh), F2 (chinh sua), Esc (huy)
- **Loading states**: Skeleton screen, progress indicator cho moi thao tac > 500ms
- **Error handling**: Thong bao loi ro rang bang tieng Viet, goi y hanh dong khac phuc

### 9.7. Data Retention & Archival

| Loai du lieu | Thoi gian luu tru | Chinh sach |
|-------------|-------------------|-----------|
| Benh an ngoai tru | 10 nam | Theo TT 46/2018, sau do archive sang cold storage |
| Benh an noi tru | 20 nam | Theo TT 46/2018 |
| Benh an tu vong | 20 nam | Theo TT 46/2018 |
| Audit log | 5 nam | Immutable, khong xoa |
| Attachment (hinh anh, file) | Theo benh an | Cung thoi han voi benh an lien quan |
| Draft/autosave | 30 ngay | Tu dong xoa draft cu khong su dung |
| Deleted records (soft delete) | 5 nam | Cho phep khoi phuc trong 90 ngay, sau do chi doc |

---

## 10. FHIR Resource Mapping — Tong hop

### 10.1. Core Resources

| FHIR Resource | Su dung trong EMR Core | Features lien quan |
|---------------|----------------------|-------------------|
| **Encounter** | Luot kham/nhap vien — resource trung tam cua module | F3-01, F3-02, F3-52, F3-54, F3-60 |
| **Composition** | Tai lieu lam sang (SOAP note, tom tat xuat vien) | F3-03, F3-07, F3-35, F3-58 |
| **Condition** | Chan doan (ICD-10), problem list, cancer staging | F3-04, F3-05, F3-06, F3-38, F3-43, F3-47 |
| **Observation** | Sinh hieu, diem lam sang, ket qua danh gia, tang truong nhi | F3-08, F3-32, F3-33, F3-46, F3-51, F3-56, F3-57 |
| **Procedure** | Thu thuat, phau thuat | F3-34 |
| **CarePlan** | Ke hoach dieu tri, ke hoach cham soc | F3-18, F3-43, F3-47 |
| **CareTeam** | Nhom dieu tri | F3-40 |
| **EpisodeOfCare** | Quan ly episode, case management | F3-54, F3-60 |

### 10.2. Order & Result Resources

| FHIR Resource | Su dung trong EMR Core | Features lien quan |
|---------------|----------------------|-------------------|
| **ServiceRequest** | Chi dinh XN, CDHA, hoi chan, chuyen vien | F3-09, F3-10, F3-55, F3-59 |
| **DiagnosticReport** | Ket qua XN, ket qua CDHA, bao cao hoi chan | F3-09, F3-10, F3-55 |
| **MedicationRequest** | Don thuoc tu encounter | F3-11, F3-47 |
| **Task** | Nhiem vu trong workflow, automation | F3-40, F3-53, F3-59 |

### 10.3. Documentation Resources

| FHIR Resource | Su dung trong EMR Core | Features lien quan |
|---------------|----------------------|-------------------|
| **DocumentReference** | Tai lieu dinh kem, PDF, hinh anh | F3-30, F3-35, F3-41, F3-49, F3-58, F3-59 |
| **Questionnaire** | Template kham, smart form, dental chart | F3-03, F3-35, F3-36, F3-48, F3-50 |
| **QuestionnaireResponse** | Du lieu da dien theo template/form | F3-03, F3-36, F3-50 |
| **Media** | Hinh anh lam sang (da lieu, rang, thu thuat) | F3-49 |
| **Binary** | File dinh kem (PDF, DICOM preview) | F3-58 |
| **Bundle** | Tap hop resource (export, chuyen vien, timeline) | F3-57, F3-58, F3-59 |

### 10.4. Clinical Support Resources

| FHIR Resource | Su dung trong EMR Core | Features lien quan |
|---------------|----------------------|-------------------|
| **Immunization** | Lich su tiem chung | F3-44 |
| **RiskAssessment** | Danh gia nguy co (te nga, loet, sepsis) | F3-32, F3-51 |
| **Flag** | Canh bao lam sang (di ung, critical) | F3-31, F3-51 |
| **Goal** | Muc tieu dieu tri (benh man tinh) | F3-43 |
| **AllergyIntolerance** | Di ung thuoc/thuc pham (doc tu M01) | F3-11 (reference) |
| **MeasureReport** | Bao cao KPI lam sang | F3-56 |
| **List** | So dang ky benh | F3-39 |
| **Communication** | Bao cao CDC, ghi chu lien khoa | F3-39, F3-55 |

### 10.5. Infrastructure Resources

| FHIR Resource | Su dung trong EMR Core | Features lien quan |
|---------------|----------------------|-------------------|
| **Provenance** | Xac minh nguon goc, chu ky so | F3-41, F3-42 |
| **AuditEvent** | Nhat ky truy cap, thay doi du lieu | F3-29, F3-42 |
| **Consent** | Dong y xu ly du lieu, chia se thong tin | Compliance (M16 reference) |
| **BodyStructure** | Vi tri co the (rang, ton thuong da) | F3-48, F3-49 |
| **CodeSystem** | Danh muc ICD-10, LOINC, SNOMED CT | F3-06, F3-38 |
| **ValueSet** | Tap gia tri cho dropdown, template | F3-06, F3-50 |
| **PlanDefinition** | Dinh nghia workflow, care pathway, automation rules | F3-17, F3-53 |
| **ActivityDefinition** | Dinh nghia hanh dong trong workflow | F3-53 |

### 10.6. FHIR Profile — VN Core (de xuat)

```
VN-Core-Encounter: Encounter + extension cho ma BHXH, loai hinh kham (BHXH/dich vu/vien phi)
VN-Core-Condition: Condition + extension cho ma ICD-10 theo BYT (QD 4400)
VN-Core-Observation: Observation + extension cho don vi do Viet Nam
VN-Core-MedicationRequest: MedicationRequest + extension cho ma thuoc BHXH, phan loai thuoc
VN-Core-ServiceRequest: ServiceRequest + extension cho ma dich vu ky thuat BHXH
VN-Core-DocumentReference: DocumentReference + extension cho chu ky so (Luat GDDT 2023)
VN-Core-Composition: Composition + extension cho mau benh an BYT (TT 46/2018)
```

**Extension namespace**: `http://fhir.emr.vn/StructureDefinition/`

**Terminology binding**:
- Chan doan: `http://fhir.emr.vn/CodeSystem/icd10-vn` (ICD-10 ban Viet hoa BYT)
- Thuoc: `http://fhir.emr.vn/CodeSystem/drug-catalog-bhxh` (Danh muc thuoc BHXH)
- Dich vu KT: `http://fhir.emr.vn/CodeSystem/service-catalog-bhxh` (Danh muc DVKT BHXH)
- Vat tu YT: `http://fhir.emr.vn/CodeSystem/material-catalog-bhxh` (Danh muc VTYT BHXH)

---

<!-- HET PHAN 2 — Document hoan chinh 10 sections -->
