# Module 11: Kham tu xa (Telemedicine)

## 1. Tong quan (Overview)

### Mo ta
Module Kham tu xa cung cap nen tang kham benh truc tuyen cho benh vien va phong kham, cho phep bac si va benh nhan tuong tac qua video/audio call ma khong can den co so y te truc tiep. Module nay tich hop sau voi cac module lam sang (Module 3 - EMR, Module 4 - Don thuoc) de dam bao buoi kham tu xa co chat luong tuong duong kham truc tiep.

### Pham vi
- **So luong tinh nang**: 20 features
- **Phase**: Post-MVP Phase 6 (Oct-Nov 2026)
- **Do uu tien**: Medium-High (xu huong bat buoc sau COVID-19)
- **Kien truc**: SaaS multi-tenant, database-per-tenant

### Stakeholders chinh

| Stakeholder | Vai tro | Muc quan tam | Anh huong | Moi quan tam chinh |
|-------------|---------|-------------|-----------|-------------------|
| Giam doc benh vien | Sponsor | Cao | Cao | ROI, mo rong dich vu, canh tranh |
| Truong khoa | Key User | Cao | Trung binh | Chat luong kham, workflow |
| Bac si dieu tri | End User | Cao | Cao | De su dung, toc do, chat luong video |
| Dieu duong | End User | Trung binh | Thap | Ho tro truoc/sau kham |
| Benh nhan | End User | Cao | Trung binh | Truy cap de dang, bao mat, chi phi |
| IT Manager | Technical Lead | Cao | Trung binh | Ha tang, bao mat, bandwidth |
| Ke toan | End User | Trung binh | Thap | Thanh toan, doi soat |
| Quan ly chat luong | Reviewer | Cao | Trung binh | Tuan thu quy dinh, chat luong dich vu |

### Quy dinh phap luat lien quan
- **Thong tu 49/2017/TT-BYT**: Quy dinh ve hoat dong y te tu xa (Telehealth)
- **Thong tu 46/2018/TT-BYT**: Quy dinh ho so benh an dien tu
- **Luat Kham benh, chua benh 2023** (Luat so 15/2023/QH15): Quy dinh ve telemedicine, trach nhiem phap ly
- **Nghi dinh 13/2023/ND-CP** (PDPD): Bao ve du lieu ca nhan - DPIA bat buoc cho video call
- **Nghi dinh 53/2022/ND-CP**: Du lieu benh nhan Viet Nam phai luu tren server tai Viet Nam

---

## 2. Yeu cau nghiep vu (Business Requirements)

### BR-11.01: Tu van video (Video Consultation)
- He thong phai ho tro cuoc goi video 1-1 giua bac si va benh nhan voi chat luong toi thieu 720p
- Ho tro WebRTC peer-to-peer, fallback sang TURN server khi NAT traversal that bai
- Do tre (latency) toi da chap nhan: 300ms
- Tu dong dieu chinh chat luong video theo bang thong (adaptive bitrate)
- Hien thi thong tin benh nhan (ten, tuoi, ma benh nhan) overlay tren man hinh video
- Bac si co the xem benh an, ket qua xet nghiem dong thoi trong khi goi video (split-screen)
- Ho tro tat/bat camera, microphone trong cuoc goi
- Ho tro Picture-in-Picture mode
- Thoi luong cuoc goi toi da cau hinh duoc theo tenant (mac dinh: 30 phut, canh bao truoc 5 phut)

### BR-11.02: Tu van audio (Audio Consultation)
- Ho tro cuoc goi audio-only khi benh nhan khong co camera hoac bang thong thap
- Benh nhan co the chuyen tu audio sang video va nguoc lai trong cuoc goi
- Chat luong am thanh toi thieu: codec Opus, 48kHz
- Ho tro noise cancellation phia client
- Ghi nhan thoi luong cuoc goi de tinh phi

### BR-11.03: Dat lich telemedicine (Telemedicine Scheduling)
- Tich hop voi Module 2 (Appointment & Scheduling) - su dung cung he thong dat lich
- Phan biet ro lich kham tai cho va lich kham tu xa bang appointment type
- Benh nhan dat lich qua Patient Portal/Mobile App hoac nhan vien dat ho
- Hien thi slot kham tu xa rieng (bac si co the cau hinh so slot telemedicine/ngay)
- Tu dong gui link phong kham ao qua SMS/email/push notification sau khi dat lich
- Ho tro dat lich kham tu xa da chuyen khoa (mot benh nhan, nhieu bac si)
- Kiem tra xung dot lich truoc khi xac nhan

### BR-11.04: Phong cho tu xa (Virtual Waiting Room)
- Benh nhan vao phong cho ao truoc gio kham (cau hinh: 15 phut truoc)
- Hien thi vi tri trong hang doi va thoi gian cho uoc tinh
- Bac si nhin thay danh sach benh nhan dang cho voi thong tin: ten, ly do kham, thoi gian cho
- Ho tro thong bao khi den luot kham
- Benh nhan co the xem tai lieu giao duc suc khoe trong khi cho
- Tu dong huy neu benh nhan khong vao phong cho sau 15 phut (cau hinh duoc)
- Bac si co the sap xep lai thu tu hang doi

### BR-11.05: Chia se man hinh (Screen Sharing)
- Bac si co the chia se man hinh de trinh bay ket qua xet nghiem, hinh anh CDHA
- Ho tro chia se toan man hinh hoac chi mot cua so/tab cu the
- Benh nhan co the chia se man hinh (vi du: hinh anh ton thuong tu camera dien thoai)
- Bac si co the annotation (ve, danh dau) tren hinh anh chia se
- Chia se file truc tiep trong cuoc goi (PDF ket qua, don thuoc)

### BR-11.06: Dong y kham tu xa (Telemedicine Consent)
- Bat buoc hien thi va thu dong y truoc moi buoi kham tu xa
- Noi dung consent bao gom: gioi han cua kham tu xa, quyen rieng tu, ghi hinh, xu ly du lieu
- Consent dien tu voi timestamp, IP address, device fingerprint
- Luu tru consent bat bien (immutable) trong audit trail
- Benh nhan co quyen tu choi va chuyen sang kham truc tiep
- Consent template cau hinh duoc theo tenant va theo loai kham
- Consent phu huynh/nguoi giam ho bat buoc cho benh nhan duoi 18 tuoi
- Tuan thu Nghi dinh 13/2023: consent rieng biet cho ghi hinh buoi kham

### BR-11.07: Ke don tu xa (Remote Prescribing)
- Tich hop truc tiep voi Module 4 (Prescription & Pharmacy)
- Bac si ke don dien tu trong hoac sau buoi kham tu xa
- Tat ca cac kiem tra an toan thuoc ap dung tuong tu kham truc tiep (tuong tac, di ung, lieu)
- Don thuoc dien tu co chu ky so cua bac si (theo Thong tu 46/2018)
- Gui don thuoc den nha thuoc chi dinh hoac nha thuoc gan benh nhan
- Benh nhan nhan don thuoc qua Patient Portal/App
- Han che ke thuoc kiem soat dac biet (gay nghien, huong than) qua telemedicine theo quy dinh
- Don thuoc lien ket voi encounter telemedicine de truy xuat nguon goc

### BR-11.08: Theo doi sinh hieu tu xa (Remote Vital Signs Monitoring)
- Nhan du lieu sinh hieu tu thiet bi tai nha: huyet ap, nhip tim, SpO2, duong huyet, nhiet do
- Hien thi bieu do xu huong (trend chart) sinh hieu theo thoi gian
- Canh bao tu dong khi chi so vuot nguong nguy hiem (cau hinh theo benh ly)
- Bac si xem sinh hieu realtime trong buoi kham tu xa
- Luu tru du lieu sinh hieu vao ho so benh an (FHIR Observation resource)
- Ho tro nhap sinh hieu thu cong boi benh nhan
- Dinh nghia nguong canh bao theo tung benh nhan (personalized thresholds)

### BR-11.09: Tich hop thiet bi deo (Wearable Device Integration)
- Tich hop voi cac nen tang: Apple HealthKit, Google Health Connect, Samsung Health
- Ho tro cac thiet bi pho bien: may do huyet ap Omron, Withings; may do SpO2; dong ho thong minh
- Dong bo du lieu tu dong hoac theo lich (configurable sync interval)
- Chuyen doi du lieu thiet bi sang chuan FHIR Observation
- Hien thi nguon du lieu (device source) tren moi chi so
- Benh nhan cho phep/thu hoi quyen truy cap thiet bi bat ky luc nao
- Canh bao khi thiet bi mat ket noi hoac du lieu bat thuong

### BR-11.10: Ghi hinh buoi kham (Session Recording)
- Ghi hinh buoi kham tu xa (video + audio) khi co consent cua ca hai ben
- Luu tru ghi hinh ma hoa AES-256 tren object storage (MinIO/S3 compatible)
- Thoi gian luu tru cau hinh theo tenant va theo quy dinh (mac dinh: 5 nam)
- Chi bac si dieu tri va quan ly duoc xem lai ghi hinh (RBAC)
- Ho tro tai xuong voi watermark (ten bac si, ngay gio, ma benh nhan)
- Tu dong xoa ghi hinh khi het thoi han luu tru
- Ghi hinh lien ket voi encounter ID de truy xuat
- Tuan thu Nghi dinh 13/2023: DPIA rieng cho tinh nang ghi hinh

### BR-11.11: Ghi chu telemedicine (Telemedicine Notes)
- Bac si ghi chu truc tiep trong giao dien kham tu xa (khong can chuyen tab)
- Ghi chu tu dong lien ket voi encounter hien tai
- Ho tro template ghi chu telemedicine (khac voi template kham truc tiep)
- Ghi chu bao gom: ly do kham tu xa, han che quan sat, khuyen nghi kham truc tiep neu can
- Truong bat buoc: "Danh gia kha nang kham tu xa" (du/khong du dieu kien kham tu xa)
- Tich hop voi SOAP Note cua Module 3

### BR-11.12: Tai kham tu xa (Follow-up Scheduling)
- Bac si hen tai kham tu xa truc tiep trong buoi kham
- Tu dong tao appointment telemedicine cho lan tai kham
- Gui nhac hen tai kham qua SMS/email/push notification
- Lien ket tai kham voi encounter truoc do (follow-up chain)
- Benh nhan co the doi lich tai kham qua Patient Portal

### BR-11.13: Thanh toan telemedicine (Telemedicine Billing)
- Tich hop voi Module 7 (Billing)
- Bang gia kham tu xa rieng (co the khac gia kham truc tiep, cau hinh theo tenant)
- Tu dong tao hoa don sau khi ket thuc buoi kham
- Ho tro thanh toan truc tuyen: VNPay, Momo, chuyen khoan ngan hang
- Ho tro thanh toan truoc kham (prepaid) hoac sau kham (postpaid) tuy cau hinh
- Hoan tien tu dong khi buoi kham bi huy boi bac si hoac loi ky thuat
- Tach biet doanh thu telemedicine trong bao cao tai chinh
- Xu ly BHYT cho kham tu xa theo quy dinh hien hanh

### BR-11.14: Phan tich telemedicine (Telemedicine Analytics)
- Dashboard thong ke: so luot kham, thoi luong trung binh, ty le hoan thanh
- Phan tich theo bac si, chuyen khoa, khung gio, ngay trong tuan
- Ty le kham tu xa vs kham truc tiep theo thoi gian
- Ty le chuyen doi tu kham tu xa sang kham truc tiep (escalation rate)
- Chat luong ky thuat: ty le ngat ket noi, chat luong video trung binh
- Doanh thu telemedicine va so sanh voi kham truc tiep
- Xuat bao cao dinh ky (tuan/thang) qua email
- Tich hop voi Module 9 (Reporting & Analytics)

### BR-11.15: Hoi chan nhieu bac si (Multi-provider Consultation)
- Ho tro cuoc goi video nhieu nguoi (toi da 6 bac si + 1 benh nhan)
- Bac si chinh (host) moi cac bac si chuyen khoa tham gia
- Moi bac si co the xem benh an va ghi chu rieng
- Ho tro chia se man hinh dong thoi tu nhieu nguoi tham gia
- Ghi nhan danh sach bac si tham gia hoi chan trong encounter
- Moi bac si ky so xac nhan y kien hoi chan
- Tuan thu Thong tu 49/2017 ve quy dinh hoi chan tu xa

### BR-11.16: Hang doi telemedicine (Telemedicine Queue)
- Quan ly hang doi rieng cho kham tu xa (tach biet voi hang doi kham truc tiep)
- Hien thi tren dashboard bac si: so benh nhan cho, thoi gian cho trung binh
- Tu dong phan loai uu tien: lich hen truoc > walk-in; cap cuu > thuong
- Bac si co the goi benh nhan tiep theo hoac chon benh nhan cu the
- Thong bao realtime cho benh nhan khi den luot
- Chuyen benh nhan giua cac hang doi (vi du: chuyen sang bac si khac)
- Hien thi thoi gian cho uoc tinh cho benh nhan

### BR-11.17: Thong bao telemedicine (Telemedicine Notifications)
- Push notification nhac lich kham: 24 gio truoc, 1 gio truoc, 15 phut truoc (cau hinh duoc)
- Thong bao khi bac si san sang bat dau buoi kham
- Thong bao khi benh nhan vao phong cho
- Thong bao ket qua xet nghiem moi trong buoi kham tu xa
- Thong bao qua nhieu kenh: push notification, SMS, email, Zalo (cau hinh theo benh nhan)
- Thong bao khi buoi kham bi huy hoac doi lich
- Thong bao khi co don thuoc moi tu buoi kham tu xa

### BR-11.18: Check-in telemedicine (Telemedicine Check-in)
- Benh nhan bao co mat online truoc buoi kham
- Check-in tu dong khi benh nhan vao phong cho ao
- Xac nhan danh tinh benh nhan khi check-in (so sanh voi anh ho so)
- Ghi nhan thoi gian check-in trong encounter
- Tu dong chuyen trang thai lich hen tu "Da xac nhan" sang "Da check-in"
- Thong bao bac si khi benh nhan da check-in
- Danh dau no-show neu benh nhan khong check-in sau thoi han

### BR-11.19: Kiem tra ky thuat (Technical Readiness Check)
- Kiem tra tu dong truoc buoi kham: camera, microphone, loa, bang thong
- Hien thi ket qua kiem tra ro rang: Dat/Khong dat cho tung hang muc
- Yeu cau bang thong toi thieu: 1 Mbps upload, 1.5 Mbps download cho video 720p
- Goi y xu ly khi phat hien van de (bat camera, cho phep truy cap microphone)
- Kiem tra tuong thich trinh duyet (Chrome, Safari, Firefox, Edge phien ban moi nhat)
- Luu ket qua kiem tra ky thuat vao encounter metadata
- Cho phep benh nhan kiem tra bat ky luc nao (khong chi truoc buoi kham)

### BR-11.20: Khao sat hai long (Post-consultation Survey)
- Hien thi khao sat tu dong sau khi ket thuc buoi kham
- Noi dung khao sat: chat luong video/audio, thai do bac si, muc do hai long tong the (thang 1-5)
- Ho tro cau hoi mo (free text feedback)
- Khao sat익명 (anonymous option) hoac co ten tuy cau hinh
- Tong hop ket qua khao sat trong dashboard phan tich
- So sanh chi so hai long giua kham tu xa va kham truc tiep
- Gui nhac khao sat qua push notification neu benh nhan chua hoan thanh
- Template khao sat cau hinh duoc theo tenant

---

## 3. User Stories

### US-11.01: Tu van video
**As a** Bac si dieu tri
**I want to** thuc hien cuoc goi video voi benh nhan da dat lich kham tu xa
**So that** toi co the kham va tu van cho benh nhan ma khong can ho den phong kham

**Acceptance Criteria:**
- [ ] Bac si nhan thong bao khi benh nhan vao phong cho va bam "Bat dau kham" de ket noi video
- [ ] Video call hien thi hinh anh ca hai ben voi chat luong toi thieu 720p
- [ ] Bac si co the xem benh an, tien su, di ung cua benh nhan tren cung man hinh (split-screen)
- [ ] Ho tro tat/bat camera va microphone
- [ ] Hien thi thoi luong cuoc goi va canh bao truoc 5 phut khi sap het thoi gian
- [ ] Cuoc goi tu dong ket thuc khi het thoi gian cho phep (cau hinh theo tenant)
- [ ] Khi mat ket noi, he thong tu dong ket noi lai trong 30 giay, hien thi thong bao cho ca hai ben

### US-11.02: Tu van audio
**As a** Benh nhan o vung nong thon co bang thong internet thap
**I want to** kham benh qua cuoc goi audio
**So that** toi van duoc bac si tu van ma khong can video

**Acceptance Criteria:**
- [ ] Benh nhan co the chon che do audio-only khi dat lich hoac khi vao phong kham
- [ ] Chat luong am thanh ro rang, khong nhieu
- [ ] Benh nhan co the bat video bat ky luc nao neu muon
- [ ] Bac si van co the xem benh an va ke don trong cuoc goi audio

### US-11.03: Dat lich kham tu xa
**As a** Benh nhan
**I want to** dat lich kham tu xa voi bac si qua ung dung
**So that** toi co the kham benh tu nha ma khong mat thoi gian di lai

**Acceptance Criteria:**
- [ ] Benh nhan chon "Kham tu xa" khi dat lich va he thong chi hien thi slot telemedicine
- [ ] Sau khi dat lich, benh nhan nhan SMS/email xac nhan kem link phong kham ao
- [ ] Link phong kham ao chi hoat dong trong khung thoi gian da hen
- [ ] He thong gui nhac lich hen 24h, 1h, va 15 phut truoc buoi kham
- [ ] Benh nhan co the huy hoac doi lich truoc 2 gio (cau hinh duoc)

### US-11.04: Phong cho tu xa
**As a** Benh nhan da dat lich kham tu xa
**I want to** vao phong cho ao va biet vi tri cua toi trong hang doi
**So that** toi biet khi nao den luot kham va khong bi lo

**Acceptance Criteria:**
- [ ] Benh nhan vao phong cho ao truoc gio kham 15 phut
- [ ] Hien thi so thu tu va thoi gian cho uoc tinh
- [ ] Khi den luot, hien thi thong bao va nut "Vao phong kham"
- [ ] Neu benh nhan khong vao sau 15 phut ke tu khi duoc goi, tu dong huy va danh dau no-show

### US-11.05: Chia se man hinh
**As a** Bac si dieu tri
**I want to** chia se ket qua xet nghiem va hinh anh CDHA tren man hinh cho benh nhan xem
**So that** benh nhan hieu ro tinh trang suc khoe va ke hoach dieu tri

**Acceptance Criteria:**
- [ ] Bac si bam nut "Chia se man hinh" va chon noi dung muon chia se
- [ ] Benh nhan nhin thay noi dung chia se ro rang
- [ ] Bac si co the ve, danh dau tren hinh anh chia se (annotation)
- [ ] Benh nhan khong the chup man hinh noi dung chia se (best-effort DRM)

### US-11.06: Dong y kham tu xa
**As a** Benh nhan
**I want to** doc va dong y dieu khoan kham tu xa truoc buoi kham
**So that** toi hieu ro quyen loi va gioi han cua kham tu xa

**Acceptance Criteria:**
- [ ] Consent form hien thi bat buoc truoc khi vao phong cho
- [ ] Noi dung gom: gioi han kham tu xa, chinh sach bao mat, quyen ghi hinh, xu ly du lieu
- [ ] Benh nhan phai cuon doc het noi dung truoc khi nut "Dong y" duoc kich hoat
- [ ] Consent luu voi timestamp, IP, device info va khong the sua doi
- [ ] Benh nhan duoi 18 tuoi can consent cua phu huynh/nguoi giam ho

### US-11.07: Ke don tu xa
**As a** Bac si dieu tri
**I want to** ke don thuoc dien tu ngay trong buoi kham tu xa
**So that** benh nhan nhan duoc don thuoc nhanh chong va co the mua thuoc tai nha thuoc gan nhat

**Acceptance Criteria:**
- [ ] Giao dien ke don tich hop trong man hinh kham tu xa (khong can chuyen tab)
- [ ] Tat ca kiem tra an toan: tuong tac thuoc, di ung, lieu dung hoat dong binh thuong
- [ ] Don thuoc co chu ky so cua bac si
- [ ] Don thuoc gui den nha thuoc chi dinh va hien thi tren Patient Portal
- [ ] He thong chan ke thuoc gay nghien/huong than qua telemedicine (theo quy dinh)
- [ ] Don thuoc lien ket voi encounter telemedicine

### US-11.08: Theo doi sinh hieu tu xa
**As a** Bac si dieu tri
**I want to** xem du lieu sinh hieu tu thiet bi tai nha cua benh nhan
**So that** toi co the theo doi tinh trang suc khoe va dieu chinh dieu tri kip thoi

**Acceptance Criteria:**
- [ ] Dashboard hien thi bieu do sinh hieu: HA, nhip tim, SpO2, duong huyet, nhiet do
- [ ] Du lieu cap nhat realtime trong buoi kham tu xa
- [ ] Canh bao mau do khi chi so vuot nguong nguy hiem
- [ ] Bac si co the thay doi nguong canh bao cho tung benh nhan
- [ ] Du lieu luu vao ho so benh an theo chuan FHIR Observation

### US-11.09: Tich hop thiet bi deo
**As a** Benh nhan co benh man tinh
**I want to** ket noi dong ho thong minh va may do huyet ap tai nha voi he thong EMR
**So that** bac si co the theo doi suc khoe cua toi lien tuc

**Acceptance Criteria:**
- [ ] Benh nhan ket noi thiet bi qua Patient Portal/App (Apple HealthKit, Google Health Connect)
- [ ] Du lieu dong bo tu dong theo lich (vi du: moi 15 phut)
- [ ] Hien thi nguon du lieu (ten thiet bi) tren moi chi so
- [ ] Benh nhan co the ngat ket noi thiet bi bat ky luc nao
- [ ] Canh bao khi thiet bi mat ket noi qua 24 gio

### US-11.10: Ghi hinh buoi kham
**As a** Quan ly chat luong benh vien
**I want to** xem lai ghi hinh buoi kham tu xa khi can
**So that** co the danh gia chat luong kham va xu ly khieu nai

**Acceptance Criteria:**
- [ ] He thong chi ghi hinh khi ca bac si va benh nhan da dong y (double consent)
- [ ] Icon ghi hinh hien thi ro rang cho ca hai ben trong suot buoi kham
- [ ] Ghi hinh luu ma hoa AES-256 va chi truy cap duoc boi nguoi co quyen (RBAC)
- [ ] Ho tro tai xuong voi watermark chong sao chep trai phep
- [ ] Tu dong xoa sau thoi han luu tru (cau hinh theo tenant, mac dinh 5 nam)

### US-11.11: Ghi chu telemedicine
**As a** Bac si dieu tri
**I want to** ghi chu lam sang truc tiep trong giao dien kham tu xa
**So that** toi khong can chuyen qua lai giua cac man hinh va khong bi mat note

**Acceptance Criteria:**
- [ ] Panel ghi chu nam ben canh video call
- [ ] Ho tro template ghi chu telemedicine voi cac truong dac thu
- [ ] Truong bat buoc: "Danh gia kha nang kham tu xa" (du/khong du dieu kien)
- [ ] Ghi chu tu dong luu vao encounter va tich hop SOAP Note
- [ ] Tu dong luu nhap (auto-save) moi 30 giay

### US-11.12: Tai kham tu xa
**As a** Bac si dieu tri
**I want to** hen tai kham tu xa cho benh nhan ngay trong buoi kham
**So that** benh nhan duoc theo doi lien tuc ma khong can den phong kham

**Acceptance Criteria:**
- [ ] Nut "Hen tai kham" trong giao dien ket thuc buoi kham
- [ ] Tu dong tao appointment telemedicine va gui thong bao cho benh nhan
- [ ] Tai kham lien ket voi encounter hien tai (follow-up chain)
- [ ] Benh nhan nhan nhac tai kham theo lich da cau hinh

### US-11.13: Thanh toan telemedicine
**As a** Benh nhan
**I want to** thanh toan phi kham tu xa truc tuyen
**So that** toi hoan tat quy trinh kham ma khong can den benh vien

**Acceptance Criteria:**
- [ ] Hien thi chi phi kham tu xa truoc hoac sau buoi kham (tuy cau hinh tenant)
- [ ] Ho tro thanh toan: VNPay, Momo, chuyen khoan ngan hang, the tin dung
- [ ] Hoa don dien tu tu dong gui qua email sau thanh toan
- [ ] Hoan tien tu dong khi buoi kham bi huy boi bac si hoac loi ky thuat
- [ ] Xu ly phan BHYT chi tra neu ap dung

### US-11.14: Phan tich telemedicine
**As a** Giam doc benh vien
**I want to** xem dashboard thong ke hoat dong kham tu xa
**So that** toi danh gia hieu qua va dua ra quyet dinh mo rong dich vu

**Acceptance Criteria:**
- [ ] Dashboard hien thi: tong luot kham, thoi luong TB, ty le hoan thanh, doanh thu
- [ ] Bieu do xu huong theo ngay/tuan/thang
- [ ] Loc theo bac si, chuyen khoa, khung gio
- [ ] So sanh kham tu xa vs kham truc tiep
- [ ] Xuat bao cao PDF/Excel

### US-11.15: Hoi chan nhieu bac si
**As a** Bac si chuyen khoa
**I want to** tham gia hoi chan tu xa voi cac bac si khac va benh nhan
**So that** benh nhan duoc tu van da chuyen khoa ma khong can chuyen vien

**Acceptance Criteria:**
- [ ] Bac si chinh moi toi da 5 bac si khac tham gia cuoc goi
- [ ] Moi bac si thay benh an va co the ghi chu rieng
- [ ] Ho tro chia se man hinh dong thoi
- [ ] Ghi nhan danh sach bac si tham gia trong encounter
- [ ] Moi bac si ky so xac nhan y kien

### US-11.16: Hang doi telemedicine
**As a** Bac si dieu tri
**I want to** xem danh sach benh nhan dang cho kham tu xa
**So that** toi quan ly thoi gian hieu qua va khong bo sot benh nhan

**Acceptance Criteria:**
- [ ] Dashboard hang doi hien thi: ten benh nhan, ly do kham, thoi gian cho, uu tien
- [ ] Bac si bam "Goi benh nhan tiep theo" hoac chon benh nhan cu the
- [ ] Tu dong phan loai uu tien: lich hen > walk-in
- [ ] Thong bao khi co benh nhan moi vao hang doi

### US-11.17: Thong bao telemedicine
**As a** Benh nhan da dat lich kham tu xa
**I want to** nhan thong bao nhac lich kham va khi den luot
**So that** toi khong bi lo buoi kham

**Acceptance Criteria:**
- [ ] Nhan thong bao 24h, 1h, 15 phut truoc buoi kham
- [ ] Thong bao khi bac si san sang va den luot kham
- [ ] Thong bao qua push notification, SMS, email (theo cau hinh benh nhan)
- [ ] Thong bao khi buoi kham bi huy hoac doi lich

### US-11.18: Check-in telemedicine
**As a** Benh nhan
**I want to** bao co mat online truoc buoi kham
**So that** bac si biet toi da san sang va goi toi dung gio

**Acceptance Criteria:**
- [ ] Nut "Check-in" hien thi tu 15 phut truoc gio kham
- [ ] Check-in tu dong khi vao phong cho ao
- [ ] Xac nhan danh tinh (xac minh khuon mat hoac OTP)
- [ ] Bac si nhan thong bao khi benh nhan da check-in
- [ ] Danh dau no-show sau 15 phut khong check-in

### US-11.19: Kiem tra ky thuat
**As a** Benh nhan
**I want to** kiem tra camera, microphone va duong truyen truoc buoi kham
**So that** buoi kham dien ra suon se khong bi gian doan ky thuat

**Acceptance Criteria:**
- [ ] Trang kiem tra hien thi: camera preview, muc am luong mic, toc do mang
- [ ] Ket qua ro rang: Dat (xanh) / Khong dat (do) cho tung hang muc
- [ ] Goi y khac phuc cu the khi phat hien van de
- [ ] Yeu cau toi thieu: 1 Mbps up / 1.5 Mbps down
- [ ] Co the truy cap kiem tra bat ky luc nao, khong chi truoc buoi kham

### US-11.20: Khao sat hai long
**As a** Benh nhan
**I want to** danh gia chat luong buoi kham tu xa
**So that** benh vien cai thien dich vu

**Acceptance Criteria:**
- [ ] Khao sat hien thi tu dong sau khi ket thuc buoi kham
- [ ] Cham diem 1-5 sao cho: chat luong video/audio, thai do bac si, muc do hai long chung
- [ ] Ho tro nhan xet tu do (free text)
- [ ] Co the bo qua khao sat (khong bat buoc)
- [ ] Gui nhac khao sat sau 2 gio neu chua hoan thanh

---

## 4. Quy tac nghiep vu (Business Rules)

### Quy tac chung
| Ma | Quy tac | Mo ta |
|----|---------|-------|
| BRL-11.001 | Consent bat buoc | Moi buoi kham tu xa bat buoc co consent dien tu truoc khi bat dau. Khong co consent = khong duoc vao phong kham |
| BRL-11.002 | Gioi han thoi luong | Thoi luong toi da moi buoi kham cau hinh theo tenant (mac dinh 30 phut). Canh bao 5 phut truoc khi het |
| BRL-11.003 | No-show policy | Benh nhan khong check-in sau 15 phut ke tu gio hen => tu dong danh dau no-show va giai phong slot |
| BRL-11.004 | Han che thuoc | Khong duoc ke thuoc gay nghien nhom I, II qua telemedicine. Thuoc huong than chi duoc ke khi co encounter truoc do tai co so |
| BRL-11.005 | Chu ky so bat buoc | Don thuoc va ghi chu lam sang tu kham tu xa bat buoc co chu ky so cua bac si theo Thong tu 46/2018 |
| BRL-11.006 | Ghi hinh double consent | Chi ghi hinh khi ca bac si VA benh nhan dong y. Mot ben tu choi => khong ghi hinh |
| BRL-11.007 | Gioi han hoi chan | Toi da 6 bac si + 1 benh nhan trong 1 cuoc hoi chan tu xa |
| BRL-11.008 | Hoan tien | Hoan tien 100% khi buoi kham bi huy boi bac si hoac loi ky thuat. Huy boi benh nhan truoc 2 gio: hoan 100%. Huy duoi 2 gio: hoan 50% (cau hinh duoc) |
| BRL-11.009 | Benh nhan nhi | Benh nhan duoi 18 tuoi bat buoc co phu huynh/nguoi giam ho tham gia buoi kham va ky consent |
| BRL-11.010 | Escalation | Bac si co the ket thuc buoi kham tu xa va chuyen sang kham truc tiep bat ky luc nao neu thay can thiet. He thong tu dong tao appointment kham truc tiep |
| BRL-11.011 | Data localization | Toan bo du lieu kham tu xa (ghi hinh, ghi chu, sinh hieu) luu tren server tai Viet Nam theo ND 53/2022 |
| BRL-11.012 | Retention policy | Ghi hinh luu toi thieu 5 nam. Ghi chu lam sang luu vinh vien (theo Thong tu 46/2018 ve ho so benh an) |
| BRL-11.013 | Bandwidth fallback | Khi bang thong < 1 Mbps, tu dong chuyen tu video sang audio-only va thong bao cho ca hai ben |
| BRL-11.014 | Multi-tenant isolation | Du lieu kham tu xa cua moi tenant hoan toan cach ly. Ghi hinh luu theo tenant-specific bucket |

### Quy tac phan quyen (RBAC)

| Vai tro | Quyen |
|---------|-------|
| Bac si (Doctor) | Bat dau/ket thuc cuoc kham, ke don, ghi chu, moi hoi chan, xem ghi hinh cua minh |
| Dieu duong (Nurse) | Ho tro truoc kham (kiem tra ky thuat, thu thap sinh hieu), khong tham gia cuoc goi |
| Tiep nhan (Receptionist) | Dat lich telemedicine, quan ly hang doi, khong xem noi dung kham |
| Quan ly (Manager) | Xem dashboard phan tich, xem ghi hinh (voi ly do), cau hinh module |
| Admin he thong | Cau hinh ky thuat: TURN server, thoi luong, template consent |
| Benh nhan (Patient) | Dat lich, check-in, tham gia cuoc kham, thanh toan, khao sat, xem don thuoc |
| Ke toan (Accountant) | Xem bao cao doanh thu telemedicine, xu ly hoan tien |
| Duoc si (Pharmacist) | Nhan va xu ly don thuoc tu kham tu xa |

---

## 5. Yeu cau du lieu (Data Requirements)

### 5.1 Entities chinh

#### TelemedicineSession
| Truong | Kieu | Mo ta | Bat buoc |
|--------|------|-------|----------|
| id | UUID | Primary key | Co |
| tenant_id | UUID | FK -> Tenant | Co |
| encounter_id | UUID | FK -> Encounter (Module 3) | Co |
| appointment_id | UUID | FK -> Appointment (Module 2) | Co |
| host_provider_id | UUID | FK -> Provider (bac si chinh) | Co |
| patient_id | UUID | FK -> Patient (Module 1) | Co |
| session_type | ENUM | VIDEO, AUDIO, MULTI_PROVIDER | Co |
| status | ENUM | SCHEDULED, WAITING, IN_PROGRESS, COMPLETED, CANCELLED, NO_SHOW, TECHNICAL_FAILURE | Co |
| scheduled_start | TIMESTAMP | Thoi gian bat dau du kien | Co |
| actual_start | TIMESTAMP | Thoi gian bat dau thuc te | Khong |
| actual_end | TIMESTAMP | Thoi gian ket thuc thuc te | Khong |
| duration_seconds | INTEGER | Thoi luong thuc te (giay) | Khong |
| max_duration_seconds | INTEGER | Thoi luong toi da cho phep | Co |
| recording_enabled | BOOLEAN | Co ghi hinh hay khong | Co |
| recording_url | VARCHAR(500) | URL ghi hinh (encrypted) | Khong |
| technical_quality | JSONB | {avg_bitrate, packet_loss, latency, resolution} | Khong |
| cancellation_reason | VARCHAR(500) | Ly do huy | Khong |
| cancelled_by | ENUM | PATIENT, PROVIDER, SYSTEM | Khong |
| created_at | TIMESTAMP | Ngay tao | Co |
| updated_at | TIMESTAMP | Ngay cap nhat | Co |

#### TelemedicineConsent
| Truong | Kieu | Mo ta | Bat buoc |
|--------|------|-------|----------|
| id | UUID | Primary key | Co |
| tenant_id | UUID | FK -> Tenant | Co |
| session_id | UUID | FK -> TelemedicineSession | Co |
| patient_id | UUID | FK -> Patient | Co |
| consent_type | ENUM | GENERAL_TELECONSULT, RECORDING, DATA_PROCESSING | Co |
| consent_template_id | UUID | FK -> ConsentTemplate | Co |
| status | ENUM | GRANTED, DENIED, REVOKED | Co |
| granted_at | TIMESTAMP | Thoi diem dong y | Khong |
| ip_address | VARCHAR(45) | IP benh nhan | Co |
| user_agent | VARCHAR(500) | Thong tin trinh duyet | Co |
| device_fingerprint | VARCHAR(255) | Dinh danh thiet bi | Khong |
| guardian_name | VARCHAR(200) | Ten phu huynh (neu BN < 18 tuoi) | Khong |
| guardian_relationship | VARCHAR(100) | Quan he voi benh nhan | Khong |
| created_at | TIMESTAMP | Ngay tao | Co |

#### TelemedicineParticipant
| Truong | Kieu | Mo ta | Bat buoc |
|--------|------|-------|----------|
| id | UUID | Primary key | Co |
| session_id | UUID | FK -> TelemedicineSession | Co |
| user_id | UUID | FK -> User | Co |
| role | ENUM | HOST, CO_HOST, PARTICIPANT, PATIENT | Co |
| joined_at | TIMESTAMP | Thoi gian tham gia | Khong |
| left_at | TIMESTAMP | Thoi gian roi | Khong |
| connection_quality | JSONB | {bandwidth, latency, packet_loss} | Khong |

#### TelemedicineQueue
| Truong | Kieu | Mo ta | Bat buoc |
|--------|------|-------|----------|
| id | UUID | Primary key | Co |
| tenant_id | UUID | FK -> Tenant | Co |
| provider_id | UUID | FK -> Provider (bac si) | Co |
| patient_id | UUID | FK -> Patient | Co |
| session_id | UUID | FK -> TelemedicineSession | Co |
| queue_number | INTEGER | So thu tu | Co |
| priority | ENUM | EMERGENCY, HIGH, NORMAL, LOW | Co |
| status | ENUM | WAITING, CALLED, IN_CONSULTATION, COMPLETED, NO_SHOW | Co |
| checked_in_at | TIMESTAMP | Thoi gian check-in | Khong |
| called_at | TIMESTAMP | Thoi gian goi vao kham | Khong |
| estimated_wait_minutes | INTEGER | Thoi gian cho uoc tinh | Khong |
| created_at | TIMESTAMP | Ngay tao | Co |

#### RemoteVitalSign
| Truong | Kieu | Mo ta | Bat buoc |
|--------|------|-------|----------|
| id | UUID | Primary key | Co |
| tenant_id | UUID | FK -> Tenant | Co |
| patient_id | UUID | FK -> Patient | Co |
| vital_type | ENUM | BLOOD_PRESSURE, HEART_RATE, SPO2, BLOOD_GLUCOSE, TEMPERATURE, WEIGHT | Co |
| value | JSONB | {systolic, diastolic} hoac {value, unit} | Co |
| measured_at | TIMESTAMP | Thoi diem do | Co |
| source_device | VARCHAR(200) | Ten thiet bi | Khong |
| source_platform | ENUM | APPLE_HEALTHKIT, GOOGLE_HEALTH_CONNECT, SAMSUNG_HEALTH, MANUAL | Co |
| is_abnormal | BOOLEAN | Co bat thuong khong | Co |
| fhir_observation_id | VARCHAR(100) | ID FHIR Observation resource | Khong |
| created_at | TIMESTAMP | Ngay tao | Co |

#### WearableDeviceLink
| Truong | Kieu | Mo ta | Bat buoc |
|--------|------|-------|----------|
| id | UUID | Primary key | Co |
| tenant_id | UUID | FK -> Tenant | Co |
| patient_id | UUID | FK -> Patient | Co |
| device_name | VARCHAR(200) | Ten thiet bi | Co |
| device_type | VARCHAR(100) | Loai thiet bi | Co |
| platform | ENUM | APPLE_HEALTHKIT, GOOGLE_HEALTH_CONNECT, SAMSUNG_HEALTH | Co |
| status | ENUM | CONNECTED, DISCONNECTED, REVOKED | Co |
| last_sync_at | TIMESTAMP | Lan dong bo cuoi | Khong |
| sync_interval_minutes | INTEGER | Tan suat dong bo | Co |
| connected_at | TIMESTAMP | Ngay ket noi | Co |
| disconnected_at | TIMESTAMP | Ngay ngat ket noi | Khong |

#### TelemedicineSurvey
| Truong | Kieu | Mo ta | Bat buoc |
|--------|------|-------|----------|
| id | UUID | Primary key | Co |
| tenant_id | UUID | FK -> Tenant | Co |
| session_id | UUID | FK -> TelemedicineSession | Co |
| patient_id | UUID | FK -> Patient | Co |
| video_quality_rating | INTEGER | 1-5 | Khong |
| audio_quality_rating | INTEGER | 1-5 | Khong |
| provider_rating | INTEGER | 1-5 | Khong |
| overall_rating | INTEGER | 1-5 | Khong |
| feedback_text | TEXT | Nhan xet tu do | Khong |
| is_anonymous | BOOLEAN | Khao sat an danh | Co |
| submitted_at | TIMESTAMP | Thoi gian nop | Co |

#### TelemedicineNotification
| Truong | Kieu | Mo ta | Bat buoc |
|--------|------|-------|----------|
| id | UUID | Primary key | Co |
| tenant_id | UUID | FK -> Tenant | Co |
| session_id | UUID | FK -> TelemedicineSession | Co |
| recipient_id | UUID | FK -> User | Co |
| notification_type | ENUM | REMINDER_24H, REMINDER_1H, REMINDER_15M, PROVIDER_READY, PATIENT_CHECKED_IN, CANCELLED, RESCHEDULED, PRESCRIPTION_READY | Co |
| channel | ENUM | PUSH, SMS, EMAIL, ZALO | Co |
| status | ENUM | PENDING, SENT, DELIVERED, FAILED | Co |
| sent_at | TIMESTAMP | Thoi gian gui | Khong |
| created_at | TIMESTAMP | Ngay tao | Co |

#### TechnicalReadinessCheck
| Truong | Kieu | Mo ta | Bat buoc |
|--------|------|-------|----------|
| id | UUID | Primary key | Co |
| session_id | UUID | FK -> TelemedicineSession | Khong |
| patient_id | UUID | FK -> Patient | Co |
| camera_status | ENUM | PASS, FAIL, NOT_FOUND | Co |
| microphone_status | ENUM | PASS, FAIL, NOT_FOUND | Co |
| speaker_status | ENUM | PASS, FAIL, NOT_FOUND | Co |
| bandwidth_upload_mbps | DECIMAL(5,2) | Toc do upload | Co |
| bandwidth_download_mbps | DECIMAL(5,2) | Toc do download | Co |
| bandwidth_status | ENUM | PASS, FAIL | Co |
| browser_name | VARCHAR(100) | Ten trinh duyet | Co |
| browser_version | VARCHAR(50) | Phien ban | Co |
| browser_compatible | BOOLEAN | Tuong thich hay khong | Co |
| overall_status | ENUM | READY, NOT_READY | Co |
| checked_at | TIMESTAMP | Thoi gian kiem tra | Co |

### 5.2 Entity Relationship

```
Patient (M1) ----< TelemedicineSession >---- Provider (M10)
                        |
                        |---- Encounter (M3)
                        |---- Appointment (M2)
                        |
                   TelemedicineConsent (1:N)
                   TelemedicineParticipant (1:N)
                   TelemedicineQueue (1:1)
                   TelemedicineNotification (1:N)
                   TelemedicineSurvey (1:1)
                   TechnicalReadinessCheck (1:N)

Patient ----< RemoteVitalSign
Patient ----< WearableDeviceLink

TelemedicineSession.encounter_id --> Encounter --> Prescription (M4)
TelemedicineSession --> Billing/Invoice (M7)
```

### 5.3 FHIR Resource Mapping

| Entity | FHIR Resource | Ghi chu |
|--------|--------------|---------|
| TelemedicineSession | Encounter (class: VR - virtual) | serviceType = telemedicine |
| TelemedicineConsent | Consent | category = telemedicine |
| RemoteVitalSign | Observation | category = vital-signs |
| WearableDeviceLink | Device | type = wearable |
| TelemedicineParticipant | Encounter.participant | - |
| Ke don tu xa | MedicationRequest | encounter.class = VR |

---

## 6. Workflow / Quy trinh

### 6.1 Quy trinh kham tu xa tong the (To-Be)

```
[Benh nhan dat lich kham tu xa]
        |
        v
[He thong gui xac nhan + link phong kham ao]
        |
        v
[Nhac hen: 24h -> 1h -> 15 phut truoc]
        |
        v
[Benh nhan kiem tra ky thuat (camera, mic, mang)]
        |
        v
[Benh nhan dong y consent dien tu]
        |
        v
[Benh nhan check-in + vao phong cho ao]
        |
        v
[Bac si xem hang doi -> goi benh nhan]
        |
        v
[Bat dau cuoc kham video/audio]
  |                              |
  v                              v
[Bac si xem benh an,        [Bac si ghi chu
 tien su, di ung]            telemedicine + SOAP]
  |                              |
  v                              v
[Chia se man hinh           [Ke don tu xa
 (ket qua XN, CDHA)]        (ePrescription)]
        |
        v
[Ket thuc buoi kham]
  |         |            |
  v         v            v
[Hen      [Thanh toan  [Khao sat
tai kham]  telemedicine] hai long]
```

### 6.2 Quy trinh hoi chan tu xa

```
[Bac si chinh tao yeu cau hoi chan]
        |
        v
[Moi cac bac si chuyen khoa tham gia]
        |
        v
[Tat ca bac si + benh nhan vao phong kham]
        |
        v
[Bac si chinh trinh bay benh an]
        |
        v
[Cac bac si thao luan, chia se man hinh, ghi chu]
        |
        v
[Tong hop y kien -> ket luan hoi chan]
        |
        v
[Moi bac si ky so xac nhan]
        |
        v
[Luu bien ban hoi chan vao encounter]
```

### 6.3 Quy trinh theo doi sinh hieu tu xa

```
[Benh nhan ket noi thiet bi deo]
        |
        v
[Du lieu dong bo tu dong theo lich]
        |
        v
[He thong kiem tra nguong canh bao]
        |
  +-----+------+
  |              |
  v              v
[Binh thuong]  [Bat thuong]
  |              |
  v              v
[Luu vao       [Canh bao bac si
 ho so]         qua notification]
                 |
                 v
                [Bac si xem xet va
                 quyet dinh hanh dong]
```

### 6.4 Quy trinh xu ly loi ky thuat

```
[Mat ket noi trong buoi kham]
        |
        v
[He thong tu dong ket noi lai (30 giay)]
        |
  +-----+------+
  |              |
  v              v
[Thanh cong]   [That bai]
  |              |
  v              v
[Tiep tuc      [Chuyen sang audio-only
 buoi kham]     neu bandwidth thap]
                 |
                 +---- [Van that bai]
                          |
                          v
                        [Thong bao ca hai ben]
                          |
                          v
                        [Tuy chon: thu lai / dat lich moi / hoan tien]
                          |
                          v
                        [Ghi nhan TECHNICAL_FAILURE trong session]
```

---

## 7. Diem tich hop (Integration Points)

### 7.1 Tich hop noi bo (giua cac module EMR)

| Module nguon | Module dich | Diem tich hop | Phuong thuc |
|-------------|------------|---------------|-------------|
| M11 Telemedicine | M2 Appointment | Dat/huy/doi lich kham tu xa | Internal API (NestJS service) |
| M11 Telemedicine | M3 Clinical EMR | Tao encounter, SOAP note, ghi chu | Internal API |
| M11 Telemedicine | M4 Prescription | Ke don tu xa | Internal API |
| M11 Telemedicine | M7 Billing | Tao hoa don, thanh toan, hoan tien | Internal API + Kafka event |
| M11 Telemedicine | M1 Patient | Thong tin benh nhan, tien su, di ung | Internal API |
| M11 Telemedicine | M9 Analytics | Du lieu thong ke kham tu xa | Kafka event -> Elasticsearch |
| M11 Telemedicine | M12 Patient Portal | Dat lich, check-in, thanh toan, khao sat | REST API (FHIR) |
| M11 Telemedicine | M10 Admin | Cau hinh, RBAC, audit log | Internal API |
| M11 Telemedicine | M13 Integration | SMS/email notification, payment gateway | Kafka event |
| M11 Telemedicine | M16 Security | Audit trail, consent management, encryption | Internal API |

### 7.2 Tich hop ben ngoai

| He thong | Muc dich | Giao thuc | Ghi chu |
|----------|---------|-----------|---------|
| WebRTC (Twilio/Vonage/Jitsi) | Video/audio call | WebRTC + REST API | Can chon provider phu hop, Jitsi (self-hosted) uu tien cho data localization |
| TURN/STUN Server | NAT traversal | TURN/STUN protocol | Coturn self-hosted tai VN |
| Object Storage (MinIO/S3) | Luu ghi hinh | S3-compatible API | Server tai Viet Nam (ND 53/2022) |
| VNPay / Momo | Thanh toan truc tuyen | REST API | Qua Module 7 |
| SMS Gateway (Viettel/VNPT) | Gui SMS nhac hen | REST API | Qua Module 13 |
| Apple HealthKit | Du lieu thiet bi Apple | HealthKit SDK (iOS) | Client-side integration |
| Google Health Connect | Du lieu thiet bi Android | Health Connect API | Client-side integration |
| Firebase Cloud Messaging | Push notification | FCM API | Qua Module 13 |
| Kafka | Event streaming | Kafka protocol | Noi bo: billing events, analytics events |
| Redis | Session cache, queue state | Redis protocol | Cache hang doi, trang thai cuoc goi |
| Elasticsearch | Log, search, analytics | REST API | Luu log cuoc goi, phan tich |

### 7.3 Kafka Events (publish/subscribe)

| Event | Publisher | Subscriber | Mo ta |
|-------|-----------|-----------|-------|
| telemedicine.session.created | M11 | M2, M7, M9 | Phien kham tu xa duoc tao |
| telemedicine.session.started | M11 | M9 | Buoi kham bat dau |
| telemedicine.session.completed | M11 | M7, M9 | Buoi kham ket thuc -> trigger billing |
| telemedicine.session.cancelled | M11 | M7, M2, M9 | Buoi kham bi huy -> trigger refund |
| telemedicine.session.no_show | M11 | M2, M9 | Benh nhan khong den |
| telemedicine.prescription.created | M4 | M11 | Don thuoc tu kham tu xa |
| telemedicine.vitalsign.abnormal | M11 | M3 | Sinh hieu bat thuong -> alert bac si |
| telemedicine.survey.submitted | M11 | M9 | Khao sat hoan thanh -> analytics |
| telemedicine.recording.ready | M11 | M16 | Ghi hinh san sang -> audit trail |

---

## 8. Tuan thu & Quy dinh (Compliance & Regulations)

### 8.1 Quy dinh Viet Nam

| Quy dinh | Yeu cau | Ap dung cho tinh nang |
|-----------|---------|----------------------|
| Thong tu 49/2017/TT-BYT | Bac si kham tu xa phai co chung chi hanh nghe. Benh nhan phai dong y truoc khi kham. Hoi chan tu xa phai co bien ban | F1, F2, F6, F15 |
| Thong tu 46/2018/TT-BYT | Ghi chu lam sang va don thuoc tu xa phai co chu ky so. Luu tru toi thieu theo quy dinh HSBA | F7, F11 |
| Luat KCB 2023 | Telemedicine la hinh thuc kham benh hop phap. Bac si chiu trach nhiem phap ly tuong tu kham truc tiep | Toan bo module |
| ND 13/2023 (PDPD) | DPIA bat buoc cho video call va ghi hinh. Consent rieng biet cho ghi hinh. Thong bao vi pham trong 72 gio | F6, F10 |
| ND 53/2022 | Ghi hinh va du lieu kham phai luu tren server tai Viet Nam | F10, F8 |
| Luat An ninh mang 2018 | Du lieu benh nhan VN khong duoc chuyen ra nuoc ngoai khi chua duoc phep | Toan bo module |

### 8.2 Chuan quoc te

| Chuan | Yeu cau | Ap dung |
|-------|---------|---------|
| HL7 FHIR R4 | Encounter class = VR (virtual), Observation cho vital signs | F1-F2, F8 |
| HIPAA (tham chieu) | Ma hoa video call end-to-end. Audit trail bat bien. MFA cho bac si | F1, F2, F10 |
| WebRTC Security | SRTP cho media, DTLS cho signaling | F1, F2 |
| ISO 27001 | Quan ly rui ro cho du lieu kham tu xa | Toan bo module |

### 8.3 DPIA (Data Protection Impact Assessment)

Module Telemedicine yeu cau DPIA rieng biet vi:
1. **Thu thap du lieu nhay cam qua video**: Hinh anh khuon mat, giong noi, tinh trang suc khoe
2. **Ghi hinh buoi kham**: Luu tru video chua thong tin y te nhay cam
3. **Du lieu thiet bi deo**: Thu thap lien tuc du lieu sinh hieu ca nhan
4. **Xu ly tu dong**: Canh bao tu dong tu du lieu sinh hieu (automated decision-making)

Cac bien phap giam thieu:
- Ma hoa end-to-end cho video call (SRTP + DTLS)
- Ma hoa AES-256 cho ghi hinh luu tru
- Consent rieng biet cho tung loai xu ly du lieu
- Gioi han quyen truy cap ghi hinh (RBAC nghiem nhat)
- Tu dong xoa ghi hinh khi het thoi han
- Data localization: toan bo du lieu luu tai Viet Nam

---

## 9. Tieu chi nghiem thu (Acceptance Criteria)

### 9.1 Tieu chi nghiem thu tong the

| # | Tieu chi | Do do | Muc tieu |
|---|----------|-------|----------|
| AC-01 | Buoi kham video/audio hoat dong on dinh | Ty le cuoc goi thanh cong (khong bi ngat) | >= 95% |
| AC-02 | Chat luong video | Do phan giai trung binh | >= 720p (khi bandwidth du) |
| AC-03 | Do tre cuoc goi | Latency trung binh | <= 300ms |
| AC-04 | Thoi gian vao phong kham | Tu khi click den khi thay video | <= 5 giay |
| AC-05 | Consent collection | Ty le buoi kham co consent hop le | 100% |
| AC-06 | Ke don tu xa | Don thuoc kiem tra an toan tuong tu kham truc tiep | 100% kiem tra tuong tac + di ung |
| AC-07 | Ghi hinh ma hoa | Ghi hinh duoc ma hoa truoc khi luu | 100% AES-256 |
| AC-08 | Thong bao kip thoi | Nhac hen gui dung thoi diem | >= 99% gui dung gio |
| AC-09 | Thanh toan | Thanh toan truc tuyen thanh cong | >= 98% |
| AC-10 | Hoan tien tu dong | Hoan tien khi huy boi bac si/loi ky thuat | 100% tu dong trong 24h |
| AC-11 | Data localization | Du lieu luu tai server VN | 100% |
| AC-12 | Audit trail | Moi thao tac duoc ghi log | 100% |
| AC-13 | Multi-tenant isolation | Du lieu tenant A khong truy cap duoc tu tenant B | 100% |
| AC-14 | Dong thoi | He thong chiu tai dong thoi | >= 100 cuoc goi dong thoi/tenant |
| AC-15 | Hai long | Diem khao sat trung binh | >= 4.0/5.0 |

### 9.2 Tieu chi nghiem thu theo tinh nang

Moi tinh nang (F1-F20) co acceptance criteria chi tiet tai phan User Stories (muc 3). Tong cong: **87 acceptance criteria** can kiem thu truoc go-live.

### 9.3 Test Scenarios uu tien cao

| # | Scenario | Muc do |
|---|----------|--------|
| TS-01 | Happy path: dat lich -> consent -> check-in -> kham video -> ke don -> thanh toan -> khao sat | Critical |
| TS-02 | Mat ket noi giua buoi kham -> tu dong reconnect -> tiep tuc kham | Critical |
| TS-03 | Bandwidth thap -> fallback sang audio-only | High |
| TS-04 | Benh nhan < 18 tuoi -> yeu cau consent phu huynh | High |
| TS-05 | Ke thuoc gay nghien qua telemedicine -> he thong chan | Critical |
| TS-06 | Hoi chan 6 bac si + 1 benh nhan dong thoi | High |
| TS-07 | Ghi hinh -> chi 1 ben dong y -> khong ghi hinh | High |
| TS-08 | No-show: benh nhan khong check-in sau 15 phut | Medium |
| TS-09 | Huy buoi kham boi bac si -> hoan tien tu dong | High |
| TS-10 | 100 cuoc goi dong thoi tren 1 tenant -> khong giam chat luong | Critical |
| TS-11 | Truy cap ghi hinh boi user khong co quyen -> tu choi | Critical |
| TS-12 | Du lieu sinh hieu vuot nguong -> canh bao bac si | High |
| TS-13 | Tenant A truy cap du lieu tenant B -> tu choi | Critical |

---

## 10. Phu luc

### 10.1 Thuat ngu

| Thuat ngu | Dinh nghia |
|-----------|-----------|
| Telemedicine | Kham benh tu xa qua cong nghe thong tin |
| WebRTC | Web Real-Time Communication - cong nghe giao tiep realtime tren web |
| TURN/STUN | Traversal Using Relays around NAT / Session Traversal Utilities for NAT |
| SRTP | Secure Real-time Transport Protocol - ma hoa media realtime |
| DTLS | Datagram Transport Layer Security - bao mat cho signaling |
| Consent | Su dong y cua benh nhan truoc khi thu thap/xu ly du lieu |
| DPIA | Data Protection Impact Assessment - danh gia tac dong bao ve du lieu |
| MAR | Medication Administration Record |
| SOAP | Subjective, Objective, Assessment, Plan - cau truc ghi chu lam sang |
| Encounter | Luot kham/tiep xuc giua benh nhan va nhan vien y te |
| ePrescription | Don thuoc dien tu |
| No-show | Benh nhan vang mat khong bao truoc |
| Escalation | Chuyen tu kham tu xa sang kham truc tiep |
| Adaptive bitrate | Tu dong dieu chinh chat luong video theo bang thong |

### 10.2 Assumptions (Gia dinh)

1. Benh vien/phong kham co ha tang mang du manh (>= 10 Mbps symmetric) cho phia bac si
2. Benh nhan co smartphone hoac may tinh co camera va microphone
3. WebRTC provider (Twilio/Vonage/Jitsi) da duoc lua chon truoc khi bat dau development
4. Chu ky so (digital signature) da duoc tich hop tu Module 3/4
5. Payment gateway (VNPay/Momo) da duoc tich hop tu Module 7
6. SMS/Email gateway da duoc tich hop tu Module 13
7. Keycloak da ho tro RBAC voi 8 roles da dinh nghia

### 10.3 Dependencies (Phu thuoc)

| Module phu thuoc | Ly do | Muc do |
|-----------------|-------|--------|
| M1 Patient Administration | Thong tin benh nhan, tien su, di ung | Critical |
| M2 Appointment & Scheduling | He thong dat lich, slot management | Critical |
| M3 Clinical EMR | Encounter, SOAP Note, benh an | Critical |
| M4 Prescription & Pharmacy | Ke don dien tu, kiem tra tuong tac | Critical |
| M7 Billing | Thanh toan, hoa don, hoan tien | High |
| M10 Administration | RBAC, user management, cau hinh | Critical |
| M12 Patient Portal | Giao dien benh nhan dat lich, check-in | High |
| M13 Integration | SMS, email, payment gateway | High |
| M16 Compliance & Security | Audit trail, encryption, consent | Critical |

### 10.4 Risks (Rui ro)

| # | Rui ro | Xac suat | Tac dong | Giam thieu |
|---|--------|----------|---------|------------|
| R-01 | Chat luong video kem do mang benh nhan | Cao | Trung binh | Adaptive bitrate, fallback audio, kiem tra ky thuat truoc kham |
| R-02 | Benh nhan lon tuoi khong quen cong nghe | Cao | Trung binh | UX don gian, huong dan chi tiet, ho tro ky thuat qua dien thoai |
| R-03 | Loi ky thuat trong buoi kham | Trung binh | Cao | Auto-reconnect, fallback audio, hoan tien tu dong |
| R-04 | Vi pham du lieu khi ghi hinh | Thap | Rat cao | Ma hoa E2E, RBAC, DPIA, audit trail |
| R-05 | Chi phi WebRTC provider cao khi scale | Trung binh | Trung binh | Xem xet Jitsi self-hosted, optimize bandwidth |
| R-06 | Bac si khong muon kham tu xa | Trung binh | Cao | Training, incentive, workflow don gian |
| R-07 | Quy dinh phap luat thay doi | Thap | Cao | Thiet ke module linh hoat, consent template cau hinh duoc |
| R-08 | BHYT chua ho tro day du cho kham tu xa | Cao | Trung binh | Ho tro ca thanh toan tu tui, cap nhat theo quy dinh moi |

### 10.5 Non-functional Requirements

| Yeu cau | Chi tieu |
|---------|---------|
| Performance | API response < 500ms, video connection < 5s |
| Scalability | 100 cuoc goi dong thoi/tenant, 1000 cuoc goi dong thoi toan he thong |
| Availability | 99.9% uptime cho video service |
| Security | End-to-end encryption, AES-256 at rest, TLS 1.3 in transit |
| Data retention | Ghi hinh: 5 nam (cau hinh). Ghi chu lam sang: vinh vien |
| Browser support | Chrome >= 90, Safari >= 14, Firefox >= 88, Edge >= 90 |
| Mobile support | iOS >= 15, Android >= 10 |
| Bandwidth | Toi thieu 1 Mbps up / 1.5 Mbps down (video 720p) |
| Concurrent users | 500 benh nhan trong phong cho dong thoi/tenant |
| Disaster recovery | RPO < 1 gio, RTO < 4 gio cho du lieu kham tu xa |
