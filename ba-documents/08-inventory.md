# Module 8: Ton kho (Inventory Management)

> **Module**: 08 - Ton kho
> **So luong tinh nang**: 20
> **Phan loai**: Post-MVP (Phase 5 — Sep-Oct 2026)
> **Tac gia**: BA-EMR Agent
> **Ngay tao**: 2026-03-17
> **Phien ban**: 1.0

---

## 1. Tong quan

### 1.1. Mo ta module

Module Ton kho quan ly toan bo quy trinh nhap, xuat, luu tru, kiem ke thuoc va vat tu y te trong benh vien/phong kham. Day la module ho tro (supporting module) dam bao hoat dong lam sang khong bi gian doan do thieu thuoc hoac vat tu, dong thoi kiem soat chi phi va tuan thu quy dinh ve quan ly duoc — vat tu y te cua Bo Y te.

Trong mo hinh SaaS multi-tenant, moi tenant (benh vien/phong kham) co he thong kho doc lap voi cau hinh rieng: so luong kho, chinh sach ton toi thieu/toi da, phuong phap dinh gia, va chuoi phe duyet.

### 1.2. Stakeholders chinh

| Stakeholder | Vai tro | Muc quan tam | Muc anh huong | Moi quan tam chinh |
|---|---|---|---|---|
| Truong khoa Duoc | Key User | Cao | Cao | Kiem soat ton kho, canh bao het han, bao cao |
| Duoc si | End User | Cao | Trung binh | Nhap xuat, kiem ke, cap phat |
| Thu kho | End User | Cao | Trung binh | Nhap kho, xuat kho, kiem ke, barcode |
| Bac si | Indirect User | Trung binh | Cao | Thuoc co san khi ke don |
| Dieu duong | Indirect User | Trung binh | Trung binh | Vat tu co san cho cham soc |
| Ke toan | Indirect User | Trung binh | Thap | Gia tri ton kho, doi soat |
| Giam doc benh vien | Sponsor | Thap | Cao | Chi phi, khong thieu thuoc, tuan thu |
| IT Manager | Technical | Trung binh | Trung binh | Tich hop, bao mat, hieu nang |

### 1.3. Muc tieu nghiep vu

1. **Khong de thieu thuoc/vat tu** — Canh bao som khi ton kho duoi muc toi thieu, tu dong goi y dat hang
2. **Kiem soat han dung** — Khong de thuoc/vat tu het han luu thong, ap dung FEFO (First Expired First Out)
3. **Truy xuat nguon goc** — Theo doi lo/batch tu nhap kho den cap phat cho benh nhan
4. **Chinh xac ton kho** — Chenh lech kiem ke < 2% gia tri ton
5. **Toi uu chi phi** — Giam hang ton dong, giam huy do het han, toi uu muc dat hang
6. **Tuan thu quy dinh** — Dap ung yeu cau quan ly duoc, vat tu y te cua Bo Y te va BHXH

### 1.4. Pham vi module

**Trong pham vi (In scope):**
- Quan ly ton kho thuoc (duoc pham)
- Quan ly ton kho vat tu y te tieu hao
- Quan ly nhieu kho (kho chinh, kho le, kho khoa)
- Nhap kho, xuat kho, chuyen kho
- Theo doi lo (batch/lot), han dung (expiry date)
- Canh bao ton kho, canh bao het han
- Kiem ke dinh ky va dot xuat
- Dat hang nha cung cap (Purchase Order)
- Quan ly nha cung cap
- Dinh gia ton kho (FIFO, binh quan gia quyen)
- Bao cao nhap xuat ton
- Barcode/QR code quan ly
- Dashboard ton kho realtime

**Ngoai pham vi (Out of scope):**
- Quan ly trang thiet bi y te co dinh (may moc, thiet bi lon) — thuoc module rieng
- Quan ly kho mau (blood bank) — thuoc Laboratory module
- Quan ly thuoc gay nghien, huong than dac biet (controlled substance) — xu ly chinh tai Module 4 Prescription & Pharmacy, module nay chi quan ly ton kho vat ly
- San xuat thuoc (manufacturing) — khong ap dung

---

## 2. Tinh nang chi tiet

### F8.01 — Ton kho thuoc

**Mo ta**: Quan ly so luong thuoc hien co trong tung kho, theo doi trang thai ton kho realtime.

**User Stories**:

**US-8.01.1**: Xem ton kho thuoc
- **As a** Duoc si
- **I want to** xem so luong ton kho hien tai cua tung loai thuoc trong kho
- **So that** biet thuoc nao con du, thuoc nao can bo sung

**Acceptance Criteria**:
- [ ] Hien thi danh sach thuoc voi: ten goc (generic name), ten thuong mai (brand name), ma ATC, don vi tinh, so luong ton, gia tri ton
- [ ] Loc theo kho, nhom duoc ly, trang thai (con hang / sap het / het hang)
- [ ] Tim kiem theo ten thuoc, ma thuoc, ma barcode, so dang ky
- [ ] Hien thi muc ton toi thieu va toi da da cai dat
- [ ] Highlight thuoc duoi muc ton toi thieu bang mau do
- [ ] Hien thi chi tiet theo lo: lot number, ngay san xuat, han dung, so luong tung lo
- [ ] Phan trang va sap xep theo nhieu tieu chi

**US-8.01.2**: Cau hinh thuoc trong kho
- **As a** Truong khoa Duoc
- **I want to** cau hinh muc ton toi thieu, toi da, va don vi tinh cho tung thuoc trong tung kho
- **So that** he thong tu dong canh bao khi can bo sung

**Acceptance Criteria**:
- [ ] Thiet lap reorder point (muc dat lai), safety stock (ton an toan), maximum stock (ton toi da) cho tung thuoc/tung kho
- [ ] Cau hinh don vi tinh co ban va don vi quy doi (vien, vi, hop, chai, lo)
- [ ] Lien ket voi danh muc thuoc chung (Drug Catalog tu Module 4)
- [ ] Luu audit trail moi thay doi cau hinh

---

### F8.02 — Ton kho vat tu y te

**Mo ta**: Quan ly vat tu tieu hao (bom kim tiem, bang, gac, gang tay...) va thiet bi y te tieu hao.

**User Stories**:

**US-8.02.1**: Quan ly ton kho vat tu
- **As a** Thu kho
- **I want to** quan ly so luong vat tu y te hien co, phan loai theo nhom
- **So that** dam bao du vat tu cho hoat dong lam sang

**Acceptance Criteria**:
- [ ] Phan loai vat tu: vat tu tieu hao, hoa chat, vat tu BHYT, vat tu khong BHYT
- [ ] Moi vat tu co: ma vat tu, ten, don vi tinh, nhom, quy cach dong goi, nha san xuat
- [ ] Theo doi ton kho theo lo, han dung (tuong tu thuoc)
- [ ] Hien thi trang thai: con hang, sap het, het hang
- [ ] Lien ket ma vat tu BHXH (danh muc vat tu y te dung chung)

---

### F8.03 — Quan ly kho

**Mo ta**: Cai dat va quan ly nhieu kho trong he thong: kho chinh (trung tam), kho le (nha thuoc), kho khoa (kho tai khoa lam sang).

**User Stories**:

**US-8.03.1**: Thiet lap he thong kho
- **As a** Truong khoa Duoc
- **I want to** tao va cau hinh nhieu kho trong benh vien
- **So that** phan chia quan ly ton kho hop ly theo co cau to chuc

**Acceptance Criteria**:
- [ ] Tao kho voi thong tin: ma kho, ten kho, loai kho (chinh/le/khoa), dia diem, nguoi phu trach
- [ ] Loai kho: Kho chinh (Main Warehouse), Kho nha thuoc (Pharmacy Store), Kho khoa (Department Store), Kho cap cuu (Emergency Store)
- [ ] Moi kho co danh muc thuoc/vat tu rieng voi muc ton toi thieu/toi da rieng
- [ ] Cau hinh quan he kho cha — kho con (kho chinh cap phat cho kho le, kho khoa)
- [ ] Phan quyen truy cap theo kho (duoc si chi thao tac duoc kho minh phu trach)
- [ ] Kho co trang thai: hoat dong, tam ngung, da dong
- [ ] Multi-tenant: moi tenant co he thong kho doc lap hoan toan

---

### F8.04 — Nhap xuat kho

**Mo ta**: Ghi nhan phieu nhap kho (tu nha cung cap, chuyen kho), phieu xuat kho (cap phat cho benh nhan, xuat tra, xuat huy).

**User Stories**:

**US-8.04.1**: Tao phieu nhap kho
- **As a** Thu kho
- **I want to** tao phieu nhap kho khi nhan hang tu nha cung cap
- **So that** ghi nhan chinh xac so luong, lo, han dung thuoc/vat tu nhap vao kho

**Acceptance Criteria**:
- [ ] Tao phieu nhap voi: ma phieu (tu dong), ngay nhap, kho nhap, nha cung cap, so hoa don, so don hang lien quan
- [ ] Chi tiet nhap: thuoc/vat tu, so luong, don gia nhap, lo (lot number), ngay san xuat, han dung
- [ ] Kiem tra han dung khi nhap: tu choi nhap thuoc co han dung < X thang (cau hinh duoc)
- [ ] Tu dong cap nhat ton kho sau khi phieu nhap duoc duyet
- [ ] Trang thai phieu nhap: Nhap (Draft), Cho duyet (Pending), Da duyet (Approved), Tu choi (Rejected), Da huy (Cancelled)
- [ ] Quy trinh phe duyet: Thu kho tao → Truong khoa Duoc duyet
- [ ] In phieu nhap kho theo mau quy dinh
- [ ] Scan barcode de nhap nhanh thong tin thuoc

**US-8.04.2**: Tao phieu xuat kho
- **As a** Duoc si
- **I want to** tao phieu xuat kho de cap phat thuoc/vat tu
- **So that** ghi nhan chinh xac so luong xuat va giam ton kho tuong ung

**Acceptance Criteria**:
- [ ] Loai phieu xuat: Xuat cap phat benh nhan, Xuat noi bo (khoa), Xuat tra nha cung cap, Xuat huy, Xuat khac
- [ ] Chi tiet xuat: thuoc/vat tu, so luong, lo xuat (tu dong chon theo FEFO — First Expired First Out)
- [ ] Kiem tra ton kho truoc khi xuat: khong cho xuat vuot qua so luong ton
- [ ] Lien ket voi don thuoc (Module 4) khi xuat cap phat benh nhan
- [ ] Trang thai: Nhap (Draft), Cho duyet, Da duyet, Da xuat, Da huy
- [ ] Tu dong giam ton kho sau khi phieu xuat duoc xac nhan
- [ ] In phieu xuat kho
- [ ] Ho tro xuat nhieu lo trong mot dong (split lot)

---

### F8.05 — Theo doi lo (Batch/Lot Tracking)

**Mo ta**: Quan ly batch/lot number cho moi lan nhap kho, theo doi xuyen suot tu nhap kho den cap phat cho benh nhan.

**User Stories**:

**US-8.05.1**: Truy xuat lo thuoc
- **As a** Truong khoa Duoc
- **I want to** truy xuat duoc toan bo lich su cua mot lo thuoc tu khi nhap kho den khi cap phat
- **So that** xu ly nhanh khi co thu hoi thuoc hoac su co chat luong

**Acceptance Criteria**:
- [ ] Moi lo ghi nhan: lot number, ngay san xuat, han dung, nha san xuat, nha cung cap, so dang ky
- [ ] Truy xuat nguoc (backward tracing): tu benh nhan → phieu xuat → phieu nhap → nha cung cap
- [ ] Truy xuat xuoi (forward tracing): tu lo nhap → cac phieu xuat → benh nhan nhan thuoc
- [ ] Canh bao thu hoi lo (lot recall): danh dau lo can thu hoi, liet ke benh nhan da nhan thuoc tu lo do
- [ ] Bao cao truy xuat lo theo quy dinh (traceable report)
- [ ] Ho tro nhieu lo trong cung mot loai thuoc/vat tu tai cung mot kho

---

### F8.06 — Theo doi han dung

**Mo ta**: Canh bao thuoc/vat tu gan het han, het han. Tu dong de xuat xuat FEFO (First Expired First Out).

**User Stories**:

**US-8.06.1**: Canh bao han dung
- **As a** Duoc si
- **I want to** nhan canh bao ve thuoc/vat tu gan het han hoac da het han
- **So that** xu ly kip thoi (chuyen dung, tra nha cung cap, huy)

**Acceptance Criteria**:
- [ ] Cau hinh nguong canh bao: 30 ngay, 60 ngay, 90 ngay, 180 ngay (tuy chinh theo tenant)
- [ ] Phan loai canh bao: Sap het han (Warning), Gan het han (Critical), Da het han (Expired)
- [ ] Dashboard hien thi danh sach thuoc/vat tu sap het han, sap xep theo ngay het han tang dan
- [ ] Gui notification qua he thong (in-app), email cho nguoi phu trach kho
- [ ] Canh bao tu dong chay hang ngay (scheduled job)
- [ ] Thuoc da het han tu dong chuyen trang thai "Khong duoc xuat" — khong cho phieu xuat chon lo het han
- [ ] Bao cao thuoc het han theo ky (thang, quy, nam) voi gia tri ton kho bi mat
- [ ] Goi y: uu tien xuat lo gan het han truoc (FEFO)

---

### F8.07 — Canh bao ton kho

**Mo ta**: Alert khi ton kho duoi muc toi thieu (reorder point) hoac vuot muc toi da.

**User Stories**:

**US-8.07.1**: Canh bao ton kho thap
- **As a** Truong khoa Duoc
- **I want to** nhan canh bao tu dong khi thuoc/vat tu duoi muc ton toi thieu
- **So that** kip thoi dat hang bo sung, tranh thieu thuoc cho benh nhan

**Acceptance Criteria**:
- [ ] Kiem tra ton kho vs reorder point sau moi giao dich xuat kho
- [ ] Canh bao 3 muc: Thap (duoi reorder point), Rat thap (duoi safety stock), Het hang (ton = 0)
- [ ] Hien thi tren dashboard va gui notification
- [ ] Canh bao ton vuot muc toi da (over-stock warning) khi nhap kho
- [ ] Tu dong tao draft Purchase Order khi ton duoi reorder point (tuy chon bat/tat)
- [ ] Bao cao danh sach thuoc/vat tu duoi muc ton toi thieu toan he thong

---

### F8.08 — Chuyen kho

**Mo ta**: Dieu chuyen thuoc/vat tu giua cac kho (kho chinh → kho le, kho le → kho khoa).

**User Stories**:

**US-8.08.1**: Tao phieu chuyen kho
- **As a** Duoc si
- **I want to** tao phieu chuyen kho de dieu chuyen thuoc/vat tu tu kho nay sang kho khac
- **So that** can doi ton kho giua cac kho

**Acceptance Criteria**:
- [ ] Tao phieu chuyen voi: kho xuat (source), kho nhap (destination), ly do chuyen
- [ ] Chi tiet chuyen: thuoc/vat tu, so luong, lo (lot), han dung
- [ ] Kiem tra ton kho kho xuat truoc khi tao phieu
- [ ] Quy trinh: Tao phieu → Duyet (kho xuat) → Xac nhan xuat → Xac nhan nhap (kho nhan)
- [ ] Giam ton kho kho xuat khi xac nhan xuat, tang ton kho kho nhap khi xac nhan nhap
- [ ] Trang thai: Draft → Pending Approval → Approved → In Transit → Received → Cancelled
- [ ] Trong trang thai "In Transit" ton kho duoc ghi nhan rieng (goods in transit)
- [ ] In phieu chuyen kho

---

### F8.09 — Dieu chinh ton kho

**Mo ta**: Xu ly chenh lech giua ton kho he thong va ton kho thuc te sau kiem ke hoac mat mat/hu hong.

**User Stories**:

**US-8.09.1**: Tao phieu dieu chinh
- **As a** Truong khoa Duoc
- **I want to** dieu chinh ton kho khi phat hien chenh lech giua so sach va thuc te
- **So that** ton kho he thong phan anh chinh xac ton kho thuc te

**Acceptance Criteria**:
- [ ] Loai dieu chinh: Tang ton (phat hien thua), Giam ton (phat hien thieu), Huy (thuoc hong, het han)
- [ ] Chi tiet: thuoc/vat tu, lo, so luong chenh lech, ly do dieu chinh (bat buoc)
- [ ] Quy trinh phe duyet: Duoc si tao → Truong khoa Duoc duyet → Ke toan xac nhan (neu anh huong gia tri lon)
- [ ] Nguong phe duyet: chenh lech < X trieu (Truong khoa duyet), >= X trieu (Giam doc duyet)
- [ ] Tu dong cap nhat ton kho va gia tri ton kho sau khi duyet
- [ ] Ghi nhan ly do chi tiet: mat mat, hu hong, het han, sai so kiem ke, khac
- [ ] Lien ket voi phieu kiem ke (neu dieu chinh tu ket qua kiem ke)
- [ ] Audit trail day du: ai dieu chinh, khi nao, so luong truoc/sau

---

### F8.10 — Dat hang (Purchase Order)

**Mo ta**: Tao don dat hang gui nha cung cap, theo doi trang thai don hang tu khi dat den khi nhan hang.

**User Stories**:

**US-8.10.1**: Tao don dat hang
- **As a** Duoc si
- **I want to** tao don dat hang thuoc/vat tu gui nha cung cap
- **So that** bo sung ton kho kip thoi

**Acceptance Criteria**:
- [ ] Tao PO voi: nha cung cap, ngay dat, ngay giao du kien, kho nhan
- [ ] Chi tiet: thuoc/vat tu, so luong dat, don gia (tu hop dong NCC hoac nhap tay), thanh tien
- [ ] Tu dong tinh tong gia tri don hang
- [ ] Quy trinh phe duyet: Duoc si tao → Truong khoa Duoc duyet → Ke toan xac nhan ngan sach (neu > nguong)
- [ ] Trang thai PO: Draft → Submitted → Approved → Sent to Supplier → Partially Received → Fully Received → Cancelled
- [ ] Gui PO cho nha cung cap qua email (PDF dinh kem)
- [ ] Lien ket PO voi phieu nhap kho khi nhan hang — doi chieu so luong dat vs so luong nhan
- [ ] Ho tro nhan nhieu dot (partial delivery) cho mot PO
- [ ] Bao cao PO theo trang thai, nha cung cap, thoi gian

---

### F8.11 — Quan ly nha cung cap

**Mo ta**: Quan ly danh sach nha cung cap, hop dong, bang gia, lich su giao dich.

**User Stories**:

**US-8.11.1**: Quan ly thong tin nha cung cap
- **As a** Truong khoa Duoc
- **I want to** quan ly danh sach nha cung cap thuoc va vat tu
- **So that** lua chon nha cung cap phu hop, dam bao nguon cung ung on dinh

**Acceptance Criteria**:
- [ ] Thong tin NCC: ma NCC, ten, ma so thue, dia chi, nguoi lien he, SDT, email, so tai khoan ngan hang
- [ ] Giay phep kinh doanh, giay phep phan phoi thuoc (luu file dinh kem)
- [ ] Hop dong: so hop dong, ngay hieu luc, ngay het han, dieu khoan, file hop dong
- [ ] Bang gia theo hop dong: thuoc/vat tu, don gia, dieu kien giao hang, chiet khau
- [ ] Danh gia nha cung cap: thoi gian giao hang, chat luong, gia ca, dich vu (rating 1-5)
- [ ] Trang thai NCC: Hoat dong, Tam ngung, Da cham dut
- [ ] Lich su giao dich: cac PO, phieu nhap, tong gia tri mua hang theo ky
- [ ] Canh bao hop dong sap het han

---

### F8.12 — Dinh gia ton kho

**Mo ta**: Tinh gia tri ton kho theo cac phuong phap: FIFO (First In First Out), binh quan gia quyen (Weighted Average).

**User Stories**:

**US-8.12.1**: Tinh gia tri ton kho
- **As a** Ke toan
- **I want to** xem gia tri ton kho tinh theo phuong phap da cau hinh
- **So that** lap bao cao tai chinh chinh xac

**Acceptance Criteria**:
- [ ] Ho tro 2 phuong phap dinh gia: FIFO va Binh quan gia quyen (Weighted Average Cost)
- [ ] Cau hinh phuong phap dinh gia tai cap tenant (mot tenant chi dung 1 phuong phap)
- [ ] FIFO: xuat theo gia cua lo nhap truoc nhat
- [ ] Binh quan gia quyen: tinh lai don gia binh quan sau moi lan nhap kho
- [ ] Bao cao gia tri ton kho tai mot thoi diem (snapshot)
- [ ] Bao cao bien dong gia tri ton kho theo ky
- [ ] Phan loai gia tri ton kho theo nhom: thuoc, vat tu, theo kho
- [ ] Tinh gia von hang ban (COGS) tu dong theo phuong phap da chon
- [ ] Du lieu gia tri ton kho phuc vu bao cao tai chinh (ket noi Module 7 Billing)

---

### F8.13 — Bao cao ton kho

**Mo ta**: Bao cao nhap — xuat — ton theo ky, bao cao tong hop va chi tiet.

**User Stories**:

**US-8.13.1**: Bao cao nhap xuat ton
- **As a** Truong khoa Duoc
- **I want to** xem bao cao nhap xuat ton theo ky (ngay/tuan/thang/quy/nam)
- **So that** nam bat tinh hinh ton kho, phuc vu bao cao len ban giam doc va co quan quan ly

**Acceptance Criteria**:
- [ ] Bao cao NXT (Nhap — Xuat — Ton) voi cot: ton dau ky, nhap trong ky, xuat trong ky, ton cuoi ky (so luong va gia tri)
- [ ] Loc theo: kho, nhom thuoc/vat tu, nha cung cap, ky bao cao
- [ ] Bao cao chi tiet theo lo (lot-level NXT)
- [ ] Bao cao ton kho het han / gan het han
- [ ] Bao cao thuoc/vat tu khong co giao dich (slow-moving / dead stock)
- [ ] Bao cao gia tri huy (thuoc het han, hu hong)
- [ ] Xuat bao cao ra Excel, PDF
- [ ] Ho tro mau bao cao theo quy dinh cua Bo Y te va BHXH
- [ ] Tu dong gui bao cao dinh ky qua email cho nguoi duoc cau hinh
- [ ] Bao cao doi chieu ton kho voi So sach ke toan

---

### F8.14 — Barcode ton kho

**Mo ta**: Su dung ma vach/QR code de quan ly thuoc, vat tu: nhap kho, xuat kho, kiem ke.

**User Stories**:

**US-8.14.1**: Scan barcode trong quy trinh kho
- **As a** Thu kho
- **I want to** scan barcode/QR code thuoc/vat tu khi nhap kho, xuat kho, kiem ke
- **So that** tang toc do va giam sai sot thao tac

**Acceptance Criteria**:
- [ ] Ho tro doc barcode 1D (Code128, EAN-13) va 2D (QR Code, DataMatrix)
- [ ] Scan barcode tu dong dien thong tin: ma thuoc/vat tu, ten, don vi tinh, lo, han dung (neu co GS1 DataMatrix)
- [ ] Tich hop voi thiet bi scan (handled scanner, camera thiet bi di dong)
- [ ] In nhan barcode/QR cho thuoc/vat tu khong co san ma vach
- [ ] Template in nhan: ma barcode, ten thuoc/vat tu, lo, han dung, kho
- [ ] Scan de xac nhan khi nhap kho, xuat kho, chuyen kho, kiem ke
- [ ] Ho tro GS1 standard cho barcode duoc pham (GTIN, lot, expiry date embedded)

---

### F8.15 — Kiem ke

**Mo ta**: Kiem ke dinh ky (thang, quy, nam) va dot xuat. So sanh ton thuc te voi ton he thong, tao phieu dieu chinh.

**User Stories**:

**US-8.15.1**: Thuc hien kiem ke
- **As a** Truong khoa Duoc
- **I want to** tao dot kiem ke va ghi nhan ket qua kiem ke thuc te
- **So that** doi chieu ton kho thuc te voi he thong va xu ly chenh lech

**Acceptance Criteria**:
- [ ] Tao dot kiem ke: loai (dinh ky/dot xuat), kho kiem ke, pham vi (toan kho/nhom/thuoc cu the), nguoi kiem ke
- [ ] Hien thi danh sach thuoc/vat tu can kiem ke — co the an ton he thong de kiem khach quan (blind count)
- [ ] Nhap so luong thuc te (co the scan barcode de nhap)
- [ ] Tu dong tinh chenh lech: so luong he thong — so luong thuc te
- [ ] Hien thi ty le chenh lech va gia tri chenh lech
- [ ] Trang thai kiem ke: Chua bat dau → Dang kiem ke → Da hoan thanh → Da duyet → Da dieu chinh
- [ ] Tao tu dong phieu dieu chinh ton kho tu ket qua kiem ke
- [ ] Ho tro kiem ke toan bo (full count) va kiem ke xoay vong (cycle count)
- [ ] In bien ban kiem ke theo mau quy dinh
- [ ] Audit trail: ai kiem ke, khi nao, ket qua, duyet boi ai

---

### F8.16 — Phan tich ton kho

**Mo ta**: Thong ke tieu thu, ton dong, phan tich ABC-VEN, du bao nhu cau.

**User Stories**:

**US-8.16.1**: Phan tich ton kho nang cao
- **As a** Truong khoa Duoc
- **I want to** phan tich hieu qua quan ly ton kho
- **So that** toi uu muc ton, giam hang ton dong, giam chi phi

**Acceptance Criteria**:
- [ ] Phan tich ABC: phan loai thuoc/vat tu theo gia tri tieu thu (A: 70%, B: 20%, C: 10%)
- [ ] Phan tich VEN: phan loai theo muc do can thiet (Vital — Essential — Non-essential)
- [ ] Ket hop ABC-VEN matrix de xac dinh muc uu tien quan ly
- [ ] Phan tich vong quay ton kho (Inventory Turnover Ratio)
- [ ] Phan tich ngay ton kho binh quan (Days of Inventory on Hand)
- [ ] Xac dinh dead stock: thuoc/vat tu khong co giao dich xuat > X ngay
- [ ] Bao cao xu huong tieu thu theo thoi gian (trend analysis)
- [ ] So sanh tieu thu ky nay vs ky truoc
- [ ] Du bao nhu cau don gian dua tren trung binh tieu thu (moving average)

---

### F8.17 — Tich hop nha thuoc

**Mo ta**: Dong bo ton kho giua kho duoc chinh va nha thuoc benh vien, dong bo trang thai cap phat.

**User Stories**:

**US-8.17.1**: Dong bo voi nha thuoc
- **As a** Duoc si nha thuoc
- **I want to** nhan thuoc tu kho chinh va dong bo ton kho realtime
- **So that** biet chinh xac thuoc con bao nhieu de cap phat cho benh nhan

**Acceptance Criteria**:
- [ ] Kho nha thuoc la mot loai kho (Pharmacy Store) trong he thong kho
- [ ] Khi don thuoc duoc ke (Module 4), tu dong kiem tra ton kho tai nha thuoc
- [ ] Khi cap phat thuoc cho benh nhan, tu dong giam ton kho nha thuoc
- [ ] Khi ton nha thuoc duoi muc toi thieu, tu dong tao yeu cau cap phat tu kho chinh (phieu chuyen kho)
- [ ] Dong bo trang thai ton kho realtime giua kho chinh va nha thuoc (event-driven qua Kafka)
- [ ] Bao cao doi chieu ton kho nha thuoc vs kho chinh
- [ ] Ho tro nhieu nha thuoc trong mot benh vien (vi du: nha thuoc ngoai tru, nha thuoc noi tru)

---

### F8.18 — Goi y dat hang

**Mo ta**: Tu dong de xuat dat hang khi ton kho duoi muc dat lai, tinh toan so luong dat toi uu.

**User Stories**:

**US-8.18.1**: Tu dong goi y dat hang
- **As a** Truong khoa Duoc
- **I want to** nhan goi y tu dong ve cac thuoc/vat tu can dat hang va so luong dat toi uu
- **So that** khong de thieu hang va khong dat qua nhieu gay ton dong

**Acceptance Criteria**:
- [ ] Tu dong quet ton kho dinh ky (daily) hoac trigger khi ton duoi reorder point
- [ ] Tinh so luong goi y dat (Suggested Order Quantity) = Muc ton toi da — Ton hien tai + Luong da xuat trong lead time
- [ ] Xem xet don hang dang cho nhan (PO Pending) de tranh dat trung
- [ ] Hien thi danh sach goi y voi: thuoc/vat tu, ton hien tai, reorder point, so luong goi y, NCC de xuat (theo hop dong)
- [ ] Cho phep chinh sua so luong truoc khi tao PO
- [ ] Mot click chuyen goi y thanh Purchase Order (draft)
- [ ] Cau hinh bat/tat tinh nang tu dong goi y theo tenant
- [ ] Goi y uu tien dat tu NCC co hop dong con hieu luc va gia tot nhat

---

### F8.19 — Bao cao su dung

**Mo ta**: Thong ke luong tieu thu thuoc/vat tu theo thoi gian, theo khoa, theo bac si, theo chan doan.

**User Stories**:

**US-8.19.1**: Bao cao tieu thu
- **As a** Truong khoa Duoc
- **I want to** xem bao cao luong tieu thu thuoc/vat tu theo nhieu chieu
- **So that** nhan biet xu huong, phat hien bat thuong, lap ke hoach mua sam

**Acceptance Criteria**:
- [ ] Bao cao tieu thu theo thoi gian: ngay, tuan, thang, quy, nam
- [ ] Bao cao theo khoa phong: khoa nao su dung nhieu thuoc/vat tu nhat
- [ ] Bao cao theo bac si: bac si nao ke nhieu thuoc nhat (lien ket Module 4)
- [ ] Bao cao theo chan doan ICD-10: thuoc su dung nhieu nhat cho benh ly nao
- [ ] Bao cao theo nhom duoc ly (ATC classification)
- [ ] Bao cao chi phi tieu thu: tong gia tri xuat theo ky
- [ ] So sanh tieu thu ky nay vs ky truoc (month-over-month, year-over-year)
- [ ] Phat hien bat thuong: spike tieu thu dot ngot (> 2 standard deviation)
- [ ] Xuat bao cao Excel, PDF
- [ ] Bao cao phuc vu ke hoach dau thau thuoc hang nam

---

### F8.20 — Dashboard ton kho

**Mo ta**: Tong quan ton kho realtime tren mot man hinh, hien thi cac chi so quan trong.

**User Stories**:

**US-8.20.1**: Dashboard tong quan
- **As a** Truong khoa Duoc
- **I want to** xem tong quan tinh hinh ton kho tren mot dashboard
- **So that** nam bat nhanh tinh hinh va xu ly kip thoi cac van de

**Acceptance Criteria**:
- [ ] Widget tong gia tri ton kho (toan bo va theo tung kho)
- [ ] Widget so luong thuoc/vat tu duoi muc ton toi thieu (voi danh sach)
- [ ] Widget so luong thuoc/vat tu sap het han (30/60/90 ngay)
- [ ] Widget so luong thuoc da het han chua xu ly
- [ ] Widget don dat hang dang cho nhan (PO pending)
- [ ] Bieu do xu huong nhap — xuat — ton theo thoi gian (line chart)
- [ ] Bieu do phan bo gia tri ton kho theo nhom (pie chart)
- [ ] Top 10 thuoc/vat tu tieu thu nhieu nhat (bar chart)
- [ ] Top 10 thuoc/vat tu ton dong nhieu nhat
- [ ] Loc theo kho, nhom, khoang thoi gian
- [ ] Dashboard refresh realtime (WebSocket hoac polling 30 giay)
- [ ] Responsive — hien thi tot tren desktop va tablet

---

## 3. Data Model

### 3.1. Entity Relationship

```
┌─────────────────┐     ┌──────────────────┐     ┌─────────────────┐
│    Warehouse     │     │   InventoryItem  │     │   ItemCategory  │
│─────────────────│     │──────────────────│     │─────────────────│
│ id (PK)         │     │ id (PK)          │     │ id (PK)         │
│ tenant_id (FK)  │     │ tenant_id (FK)   │     │ tenant_id (FK)  │
│ code            │     │ code             │     │ code            │
│ name            │     │ name             │     │ name            │
│ type            │     │ generic_name     │     │ parent_id (FK)  │
│ location        │     │ type (drug/supply)│    │ description     │
│ parent_id (FK)  │     │ category_id (FK) │     └─────────────────┘
│ manager_id (FK) │     │ unit_of_measure  │
│ status          │     │ manufacturer     │
│ created_at      │     │ atc_code         │
│ updated_at      │     │ barcode          │
└────────┬────────┘     │ bhxh_code        │
         │              │ is_active        │
         │              └────────┬─────────┘
         │                       │
         ▼                       ▼
┌──────────────────────────────────────────┐
│           WarehouseStock                  │
│──────────────────────────────────────────│
│ id (PK)                                  │
│ tenant_id (FK)                           │
│ warehouse_id (FK)  → Warehouse           │
│ item_id (FK)       → InventoryItem       │
│ lot_id (FK)        → Lot                 │
│ quantity_on_hand                          │
│ quantity_reserved                         │
│ quantity_available (computed)             │
│ reorder_point                            │
│ safety_stock                             │
│ max_stock                                │
│ unit_cost                                │
│ last_movement_at                         │
│ updated_at                               │
└──────────────────────────────────────────┘

┌──────────────────┐     ┌──────────────────────┐
│       Lot        │     │   StockTransaction   │
│──────────────────│     │──────────────────────│
│ id (PK)          │     │ id (PK)              │
│ tenant_id (FK)   │     │ tenant_id (FK)       │
│ item_id (FK)     │     │ warehouse_id (FK)    │
│ lot_number       │     │ item_id (FK)         │
│ manufacture_date │     │ lot_id (FK)          │
│ expiry_date      │     │ transaction_type     │
│ manufacturer     │     │   (IN/OUT/TRANSFER/  │
│ supplier_id (FK) │     │    ADJUST/RETURN)    │
│ registration_no  │     │ quantity             │
│ status           │     │ unit_cost            │
│ is_recalled      │     │ reference_type       │
│ created_at       │     │ reference_id         │
└──────────────────┘     │ performed_by (FK)    │
                         │ notes                │
                         │ created_at           │
                         └──────────────────────┘

┌────────────────────────┐     ┌────────────────────────┐
│   StockReceipt         │     │   StockIssue           │
│   (Phieu nhap kho)     │     │   (Phieu xuat kho)     │
│────────────────────────│     │────────────────────────│
│ id (PK)                │     │ id (PK)                │
│ tenant_id (FK)         │     │ tenant_id (FK)         │
│ receipt_number         │     │ issue_number           │
│ warehouse_id (FK)      │     │ warehouse_id (FK)      │
│ supplier_id (FK)       │     │ issue_type             │
│ purchase_order_id (FK) │     │ recipient_type         │
│ invoice_number         │     │ recipient_id           │
│ receipt_date           │     │ issue_date             │
│ status                 │     │ status                 │
│ total_amount           │     │ total_amount           │
│ approved_by (FK)       │     │ approved_by (FK)       │
│ approved_at            │     │ approved_at            │
│ notes                  │     │ prescription_id (FK)   │
│ created_by (FK)        │     │ notes                  │
│ created_at             │     │ created_by (FK)        │
│ updated_at             │     │ created_at             │
└────────┬───────────────┘     └────────┬───────────────┘
         │                              │
         ▼                              ▼
┌────────────────────────┐     ┌────────────────────────┐
│  StockReceiptLine      │     │  StockIssueLine        │
│────────────────────────│     │────────────────────────│
│ id (PK)                │     │ id (PK)                │
│ receipt_id (FK)        │     │ issue_id (FK)          │
│ item_id (FK)           │     │ item_id (FK)           │
│ lot_id (FK)            │     │ lot_id (FK)            │
│ quantity               │     │ quantity               │
│ unit_cost              │     │ unit_cost              │
│ total_cost             │     │ total_cost             │
│ expiry_date            │     │ notes                  │
│ notes                  │     └────────────────────────┘
└────────────────────────┘

┌────────────────────────┐     ┌────────────────────────┐
│   StockTransfer        │     │   PurchaseOrder        │
│   (Phieu chuyen kho)   │     │   (Don dat hang)       │
│────────────────────────│     │────────────────────────│
│ id (PK)                │     │ id (PK)                │
│ tenant_id (FK)         │     │ tenant_id (FK)         │
│ transfer_number        │     │ po_number              │
│ source_warehouse (FK)  │     │ supplier_id (FK)       │
│ dest_warehouse (FK)    │     │ warehouse_id (FK)      │
│ transfer_date          │     │ order_date             │
│ status                 │     │ expected_delivery_date │
│ reason                 │     │ status                 │
│ approved_by (FK)       │     │ total_amount           │
│ shipped_at             │     │ approved_by (FK)       │
│ received_at            │     │ approved_at            │
│ created_by (FK)        │     │ sent_at                │
│ created_at             │     │ notes                  │
└────────┬───────────────┘     │ created_by (FK)        │
         │                     │ created_at             │
         ▼                     └────────┬───────────────┘
┌────────────────────────┐              │
│  StockTransferLine     │              ▼
│────────────────────────│     ┌────────────────────────┐
│ id (PK)                │     │  PurchaseOrderLine     │
│ transfer_id (FK)       │     │────────────────────────│
│ item_id (FK)           │     │ id (PK)                │
│ lot_id (FK)            │     │ po_id (FK)             │
│ quantity               │     │ item_id (FK)           │
│ notes                  │     │ quantity_ordered       │
└────────────────────────┘     │ quantity_received      │
                               │ unit_price             │
                               │ total_price            │
                               │ notes                  │
                               └────────────────────────┘

┌────────────────────────┐     ┌────────────────────────┐
│   Supplier             │     │  StockAdjustment       │
│   (Nha cung cap)       │     │  (Phieu dieu chinh)    │
│────────────────────────│     │────────────────────────│
│ id (PK)                │     │ id (PK)                │
│ tenant_id (FK)         │     │ tenant_id (FK)         │
│ code                   │     │ adjustment_number      │
│ name                   │     │ warehouse_id (FK)      │
│ tax_code               │     │ adjustment_type        │
│ address                │     │   (INCREASE/DECREASE/  │
│ contact_person         │     │    DAMAGE/EXPIRED)     │
│ phone                  │     │ reason                 │
│ email                  │     │ status                 │
│ bank_account           │     │ stocktake_id (FK)      │
│ bank_name              │     │ total_value            │
│ license_files          │     │ approved_by (FK)       │
│ rating                 │     │ approved_at            │
│ status                 │     │ created_by (FK)        │
│ created_at             │     │ created_at             │
└────────────────────────┘     └────────┬───────────────┘
                                        │
┌────────────────────────┐              ▼
│  SupplierContract      │     ┌────────────────────────┐
│────────────────────────│     │ StockAdjustmentLine    │
│ id (PK)                │     │────────────────────────│
│ supplier_id (FK)       │     │ id (PK)                │
│ contract_number        │     │ adjustment_id (FK)     │
│ start_date             │     │ item_id (FK)           │
│ end_date               │     │ lot_id (FK)            │
│ terms                  │     │ quantity_before        │
│ file_url               │     │ quantity_after         │
│ status                 │     │ quantity_diff          │
│ created_at             │     │ unit_cost              │
└────────────────────────┘     │ total_value            │
                               │ reason                 │
┌────────────────────────┐     └────────────────────────┘
│  SupplierPriceList     │
│────────────────────────│     ┌────────────────────────┐
│ id (PK)                │     │   Stocktake            │
│ supplier_id (FK)       │     │   (Dot kiem ke)        │
│ contract_id (FK)       │     │────────────────────────│
│ item_id (FK)           │     │ id (PK)                │
│ unit_price             │     │ tenant_id (FK)         │
│ discount_percent       │     │ warehouse_id (FK)      │
│ min_order_quantity     │     │ type (periodic/adhoc)  │
│ delivery_terms         │     │ scope (full/partial)   │
│ effective_from         │     │ status                 │
│ effective_to           │     │ started_at             │
│ created_at             │     │ completed_at           │
└────────────────────────┘     │ blind_count (boolean)  │
                               │ notes                  │
                               │ created_by (FK)        │
                               │ approved_by (FK)       │
                               │ created_at             │
                               └────────┬───────────────┘
                                        │
                                        ▼
                               ┌────────────────────────┐
                               │  StocktakeLine         │
                               │────────────────────────│
                               │ id (PK)                │
                               │ stocktake_id (FK)      │
                               │ item_id (FK)           │
                               │ lot_id (FK)            │
                               │ system_quantity        │
                               │ actual_quantity        │
                               │ variance               │
                               │ variance_value         │
                               │ counted_by (FK)        │
                               │ counted_at             │
                               │ notes                  │
                               └────────────────────────┘
```

### 3.2. Data Dictionary — Cac truong quan trong

| Entity | Field | Type | Required | Mo ta |
|---|---|---|---|---|
| Warehouse | type | enum | Yes | MAIN, PHARMACY, DEPARTMENT, EMERGENCY |
| Warehouse | status | enum | Yes | ACTIVE, SUSPENDED, CLOSED |
| WarehouseStock | quantity_available | computed | — | = quantity_on_hand - quantity_reserved |
| InventoryItem | type | enum | Yes | DRUG, MEDICAL_SUPPLY |
| Lot | status | enum | Yes | ACTIVE, EXPIRED, RECALLED, DEPLETED |
| StockReceipt | status | enum | Yes | DRAFT, PENDING, APPROVED, REJECTED, CANCELLED |
| StockIssue | issue_type | enum | Yes | PATIENT_DISPENSING, INTERNAL, RETURN_SUPPLIER, DISPOSAL, OTHER |
| StockTransfer | status | enum | Yes | DRAFT, PENDING, APPROVED, IN_TRANSIT, RECEIVED, CANCELLED |
| PurchaseOrder | status | enum | Yes | DRAFT, SUBMITTED, APPROVED, SENT, PARTIALLY_RECEIVED, FULLY_RECEIVED, CANCELLED |
| StockAdjustment | adjustment_type | enum | Yes | INCREASE, DECREASE, DAMAGE, EXPIRED |
| Stocktake | type | enum | Yes | PERIODIC, ADHOC |
| StockTransaction | transaction_type | enum | Yes | IN, OUT, TRANSFER_OUT, TRANSFER_IN, ADJUST_UP, ADJUST_DOWN |

### 3.3. Multi-tenant Isolation

- Moi bang deu co `tenant_id` la phan cua composite index
- Su dung PostgreSQL database-per-tenant strategy: moi tenant co database rieng
- Row Level Security (RLS) la lop bao ve thu hai de tranh cross-tenant data leak
- Tat ca query phai filter theo `tenant_id` thong qua NestJS middleware tu dong inject

### 3.4. Indexing Strategy

```sql
-- Performance indexes
CREATE INDEX idx_warehouse_stock_lookup ON warehouse_stock (tenant_id, warehouse_id, item_id);
CREATE INDEX idx_warehouse_stock_low ON warehouse_stock (tenant_id, warehouse_id) WHERE quantity_on_hand <= reorder_point;
CREATE INDEX idx_lot_expiry ON lot (tenant_id, expiry_date) WHERE status = 'ACTIVE';
CREATE INDEX idx_stock_transaction_ref ON stock_transaction (tenant_id, reference_type, reference_id);
CREATE INDEX idx_stock_transaction_date ON stock_transaction (tenant_id, warehouse_id, created_at DESC);
CREATE INDEX idx_purchase_order_status ON purchase_order (tenant_id, status);
CREATE INDEX idx_inventory_item_barcode ON inventory_item (tenant_id, barcode);
CREATE INDEX idx_inventory_item_search ON inventory_item USING gin (to_tsvector('simple', name || ' ' || generic_name));
```

---

## 4. API Endpoints

### 4.1. Inventory Items (Danh muc thuoc/vat tu)

| Method | Endpoint | Mo ta | Role |
|---|---|---|---|
| GET | `/api/v1/inventory/items` | Danh sach thuoc/vat tu (phan trang, loc, tim kiem) | Pharmacist, StoreKeeper, DeptHead |
| GET | `/api/v1/inventory/items/:id` | Chi tiet thuoc/vat tu | Pharmacist, StoreKeeper |
| POST | `/api/v1/inventory/items` | Tao moi thuoc/vat tu trong danh muc | DeptHead |
| PUT | `/api/v1/inventory/items/:id` | Cap nhat thong tin thuoc/vat tu | DeptHead |
| DELETE | `/api/v1/inventory/items/:id` | Vo hieu hoa (soft delete) | DeptHead |
| GET | `/api/v1/inventory/items/:id/stock` | Ton kho cua thuoc/vat tu theo tung kho | Pharmacist, StoreKeeper |
| GET | `/api/v1/inventory/items/:id/transactions` | Lich su giao dich cua thuoc/vat tu | DeptHead |
| GET | `/api/v1/inventory/items/:id/lots` | Danh sach lo cua thuoc/vat tu | Pharmacist |
| GET | `/api/v1/inventory/items/search` | Tim kiem thuoc bang barcode, ten, ma | Pharmacist, StoreKeeper |

### 4.2. Warehouses (Kho)

| Method | Endpoint | Mo ta | Role |
|---|---|---|---|
| GET | `/api/v1/inventory/warehouses` | Danh sach kho | Pharmacist, Admin |
| GET | `/api/v1/inventory/warehouses/:id` | Chi tiet kho | Pharmacist |
| POST | `/api/v1/inventory/warehouses` | Tao kho moi | Admin, DeptHead |
| PUT | `/api/v1/inventory/warehouses/:id` | Cap nhat thong tin kho | Admin, DeptHead |
| GET | `/api/v1/inventory/warehouses/:id/stock` | Ton kho trong kho (phan trang) | Pharmacist, StoreKeeper |
| GET | `/api/v1/inventory/warehouses/:id/stock/low` | Thuoc/vat tu duoi muc ton toi thieu | Pharmacist, DeptHead |
| GET | `/api/v1/inventory/warehouses/:id/stock/expiring` | Thuoc/vat tu sap het han | Pharmacist, DeptHead |

### 4.3. Stock Receipts (Phieu nhap kho)

| Method | Endpoint | Mo ta | Role |
|---|---|---|---|
| GET | `/api/v1/inventory/receipts` | Danh sach phieu nhap | StoreKeeper, Pharmacist |
| GET | `/api/v1/inventory/receipts/:id` | Chi tiet phieu nhap | StoreKeeper |
| POST | `/api/v1/inventory/receipts` | Tao phieu nhap | StoreKeeper |
| PUT | `/api/v1/inventory/receipts/:id` | Cap nhat phieu nhap (chi khi DRAFT) | StoreKeeper |
| POST | `/api/v1/inventory/receipts/:id/submit` | Gui duyet phieu nhap | StoreKeeper |
| POST | `/api/v1/inventory/receipts/:id/approve` | Duyet phieu nhap | DeptHead |
| POST | `/api/v1/inventory/receipts/:id/reject` | Tu choi phieu nhap | DeptHead |
| POST | `/api/v1/inventory/receipts/:id/cancel` | Huy phieu nhap | DeptHead |
| GET | `/api/v1/inventory/receipts/:id/print` | In phieu nhap (PDF) | StoreKeeper |

### 4.4. Stock Issues (Phieu xuat kho)

| Method | Endpoint | Mo ta | Role |
|---|---|---|---|
| GET | `/api/v1/inventory/issues` | Danh sach phieu xuat | Pharmacist, StoreKeeper |
| GET | `/api/v1/inventory/issues/:id` | Chi tiet phieu xuat | Pharmacist |
| POST | `/api/v1/inventory/issues` | Tao phieu xuat | Pharmacist |
| PUT | `/api/v1/inventory/issues/:id` | Cap nhat phieu xuat (chi khi DRAFT) | Pharmacist |
| POST | `/api/v1/inventory/issues/:id/approve` | Duyet phieu xuat | DeptHead |
| POST | `/api/v1/inventory/issues/:id/confirm` | Xac nhan da xuat | StoreKeeper |
| POST | `/api/v1/inventory/issues/:id/cancel` | Huy phieu xuat | DeptHead |
| GET | `/api/v1/inventory/issues/:id/print` | In phieu xuat (PDF) | Pharmacist |

### 4.5. Stock Transfers (Chuyen kho)

| Method | Endpoint | Mo ta | Role |
|---|---|---|---|
| GET | `/api/v1/inventory/transfers` | Danh sach phieu chuyen kho | Pharmacist |
| GET | `/api/v1/inventory/transfers/:id` | Chi tiet phieu chuyen | Pharmacist |
| POST | `/api/v1/inventory/transfers` | Tao phieu chuyen kho | Pharmacist |
| POST | `/api/v1/inventory/transfers/:id/approve` | Duyet phieu chuyen | DeptHead |
| POST | `/api/v1/inventory/transfers/:id/ship` | Xac nhan xuat hang | StoreKeeper (source) |
| POST | `/api/v1/inventory/transfers/:id/receive` | Xac nhan nhan hang | StoreKeeper (dest) |
| POST | `/api/v1/inventory/transfers/:id/cancel` | Huy phieu chuyen | DeptHead |

### 4.6. Purchase Orders (Don dat hang)

| Method | Endpoint | Mo ta | Role |
|---|---|---|---|
| GET | `/api/v1/inventory/purchase-orders` | Danh sach PO | Pharmacist, DeptHead |
| GET | `/api/v1/inventory/purchase-orders/:id` | Chi tiet PO | Pharmacist |
| POST | `/api/v1/inventory/purchase-orders` | Tao PO | Pharmacist |
| PUT | `/api/v1/inventory/purchase-orders/:id` | Cap nhat PO (chi khi DRAFT) | Pharmacist |
| POST | `/api/v1/inventory/purchase-orders/:id/submit` | Gui duyet PO | Pharmacist |
| POST | `/api/v1/inventory/purchase-orders/:id/approve` | Duyet PO | DeptHead |
| POST | `/api/v1/inventory/purchase-orders/:id/send` | Gui PO cho NCC | Pharmacist |
| POST | `/api/v1/inventory/purchase-orders/:id/cancel` | Huy PO | DeptHead |
| GET | `/api/v1/inventory/purchase-orders/:id/print` | In PO (PDF) | Pharmacist |

### 4.7. Suppliers (Nha cung cap)

| Method | Endpoint | Mo ta | Role |
|---|---|---|---|
| GET | `/api/v1/inventory/suppliers` | Danh sach NCC | Pharmacist, DeptHead |
| GET | `/api/v1/inventory/suppliers/:id` | Chi tiet NCC | Pharmacist |
| POST | `/api/v1/inventory/suppliers` | Tao NCC | DeptHead |
| PUT | `/api/v1/inventory/suppliers/:id` | Cap nhat NCC | DeptHead |
| GET | `/api/v1/inventory/suppliers/:id/contracts` | Danh sach hop dong NCC | DeptHead |
| POST | `/api/v1/inventory/suppliers/:id/contracts` | Tao hop dong | DeptHead |
| GET | `/api/v1/inventory/suppliers/:id/price-list` | Bang gia NCC | Pharmacist |
| GET | `/api/v1/inventory/suppliers/:id/transactions` | Lich su giao dich voi NCC | DeptHead |

### 4.8. Stock Adjustments (Dieu chinh ton kho)

| Method | Endpoint | Mo ta | Role |
|---|---|---|---|
| GET | `/api/v1/inventory/adjustments` | Danh sach phieu dieu chinh | DeptHead |
| GET | `/api/v1/inventory/adjustments/:id` | Chi tiet phieu dieu chinh | DeptHead |
| POST | `/api/v1/inventory/adjustments` | Tao phieu dieu chinh | Pharmacist |
| POST | `/api/v1/inventory/adjustments/:id/approve` | Duyet phieu dieu chinh | DeptHead, Director |
| POST | `/api/v1/inventory/adjustments/:id/reject` | Tu choi phieu dieu chinh | DeptHead |

### 4.9. Stocktake (Kiem ke)

| Method | Endpoint | Mo ta | Role |
|---|---|---|---|
| GET | `/api/v1/inventory/stocktakes` | Danh sach dot kiem ke | DeptHead |
| GET | `/api/v1/inventory/stocktakes/:id` | Chi tiet dot kiem ke | DeptHead, Pharmacist |
| POST | `/api/v1/inventory/stocktakes` | Tao dot kiem ke | DeptHead |
| PUT | `/api/v1/inventory/stocktakes/:id/lines` | Cap nhat ket qua kiem ke (batch) | Pharmacist |
| POST | `/api/v1/inventory/stocktakes/:id/complete` | Hoan thanh kiem ke | DeptHead |
| POST | `/api/v1/inventory/stocktakes/:id/approve` | Duyet ket qua kiem ke | DeptHead |
| POST | `/api/v1/inventory/stocktakes/:id/create-adjustment` | Tao phieu dieu chinh tu kiem ke | DeptHead |
| GET | `/api/v1/inventory/stocktakes/:id/print` | In bien ban kiem ke (PDF) | DeptHead |

### 4.10. Reports & Dashboard

| Method | Endpoint | Mo ta | Role |
|---|---|---|---|
| GET | `/api/v1/inventory/reports/stock-balance` | Bao cao ton kho hien tai | DeptHead, Accountant |
| GET | `/api/v1/inventory/reports/stock-movement` | Bao cao nhap xuat ton | DeptHead |
| GET | `/api/v1/inventory/reports/expiring` | Bao cao thuoc/vat tu sap het han | DeptHead, Pharmacist |
| GET | `/api/v1/inventory/reports/consumption` | Bao cao tieu thu | DeptHead |
| GET | `/api/v1/inventory/reports/valuation` | Bao cao gia tri ton kho | Accountant, DeptHead |
| GET | `/api/v1/inventory/reports/abc-analysis` | Phan tich ABC | DeptHead |
| GET | `/api/v1/inventory/reports/dead-stock` | Bao cao hang ton dong | DeptHead |
| GET | `/api/v1/inventory/dashboard` | Dashboard ton kho tong hop | DeptHead, Pharmacist |
| GET | `/api/v1/inventory/alerts` | Danh sach canh bao (ton thap, het han) | Pharmacist, DeptHead |

### 4.11. Reorder Suggestions (Goi y dat hang)

| Method | Endpoint | Mo ta | Role |
|---|---|---|---|
| GET | `/api/v1/inventory/reorder-suggestions` | Danh sach goi y dat hang | DeptHead, Pharmacist |
| POST | `/api/v1/inventory/reorder-suggestions/generate` | Chay tinh toan goi y dat hang | DeptHead |
| POST | `/api/v1/inventory/reorder-suggestions/create-po` | Chuyen goi y thanh PO | Pharmacist |

### 4.12. Lots

| Method | Endpoint | Mo ta | Role |
|---|---|---|---|
| GET | `/api/v1/inventory/lots` | Danh sach lo (loc theo item, kho, trang thai) | Pharmacist |
| GET | `/api/v1/inventory/lots/:id` | Chi tiet lo | Pharmacist |
| GET | `/api/v1/inventory/lots/:id/trace` | Truy xuat lo (forward + backward) | DeptHead |
| POST | `/api/v1/inventory/lots/:id/recall` | Danh dau thu hoi lo | DeptHead |

---

## 5. Business Rules

### 5.1. Quy tac nhap kho

| ID | Quy tac | Muc do |
|---|---|---|
| BR-8.01 | Thuoc nhap kho phai co lot number va ngay het han | Bat buoc |
| BR-8.02 | Khong cho phep nhap thuoc co han dung con lai < N thang (cau hinh, mac dinh = 6 thang) | Bat buoc |
| BR-8.03 | Phieu nhap kho phai duoc duyet boi Truong khoa Duoc truoc khi cap nhat ton kho | Bat buoc |
| BR-8.04 | So luong nhap phai khop voi PO tuong ung (cho phep chenh lech +/- 5% hoac cau hinh) | Canh bao |
| BR-8.05 | Thuoc/vat tu nhap kho phai co trong danh muc thuoc cua benh vien | Bat buoc |
| BR-8.06 | Gia nhap khong duoc vuot qua gia tran BHXH (neu co) | Canh bao |

### 5.2. Quy tac xuat kho

| ID | Quy tac | Muc do |
|---|---|---|
| BR-8.07 | Khong cho xuat so luong vuot qua ton kho hien co (quantity_available) | Bat buoc |
| BR-8.08 | Xuat theo FEFO: tu dong chon lo co han dung gan nhat | Bat buoc |
| BR-8.09 | Khong cho xuat lo da het han (status = EXPIRED) | Bat buoc |
| BR-8.10 | Khong cho xuat lo da thu hoi (is_recalled = true) | Bat buoc |
| BR-8.11 | Phieu xuat cap phat benh nhan phai lien ket voi don thuoc (prescription_id) | Bat buoc |
| BR-8.12 | Phieu xuat noi bo phai co ly do va bo phan nhan | Bat buoc |

### 5.3. Quy tac chuyen kho

| ID | Quy tac | Muc do |
|---|---|---|
| BR-8.13 | Chi chuyen kho giua cac kho trong cung tenant | Bat buoc |
| BR-8.14 | Ton kho kho xuat phai du so luong chuyen | Bat buoc |
| BR-8.15 | Hang dang chuyen (In Transit) phai duoc theo doi rieng, khong tinh vao ton kho kha dung | Bat buoc |
| BR-8.16 | Kho nhan phai xac nhan nhan hang de hoan tat giao dich | Bat buoc |

### 5.4. Quy tac kiem ke

| ID | Quy tac | Muc do |
|---|---|---|
| BR-8.17 | Trong thoi gian kiem ke, kho bi dong bang giao dich nhap xuat (freeze) | Khuyen nghi |
| BR-8.18 | Chenh lech kiem ke > nguong phe duyet (cau hinh) phai duoc cap cao hon phe duyet | Bat buoc |
| BR-8.19 | Moi dieu chinh tu kiem ke phai co ly do chi tiet | Bat buoc |
| BR-8.20 | Bien ban kiem ke phai co it nhat 2 nguoi ky xac nhan | Bat buoc |

### 5.5. Quy tac dinh gia

| ID | Quy tac | Muc do |
|---|---|---|
| BR-8.21 | Phuong phap dinh gia (FIFO hoac binh quan gia quyen) cau hinh 1 lan tai cap tenant, khong doi giua chung ky | Bat buoc |
| BR-8.22 | Don gia binh quan phai tinh lai sau moi phieu nhap kho | Bat buoc (neu dung binh quan) |
| BR-8.23 | Gia tri ton kho = SUM(so luong ton * don gia theo phuong phap da chon) | Bat buoc |

### 5.6. Quy tac an toan benh nhan

| ID | Quy tac | Muc do |
|---|---|---|
| BR-8.24 | Khi thu hoi lo (lot recall), he thong phai liet ke duoc tat ca benh nhan da nhan thuoc tu lo do trong vong 24 gio | Bat buoc |
| BR-8.25 | Thuoc/vat tu het han phai tu dong bi khoa, khong the xuat cho benh nhan | Bat buoc |
| BR-8.26 | Khi ton kho = 0 va benh nhan can thuoc, he thong phai goi y thuoc thay the tuong duong (lien ket Module 4) | Khuyen nghi |

### 5.7. Quy tac audit trail

| ID | Quy tac | Muc do |
|---|---|---|
| BR-8.27 | Moi giao dich ton kho phai ghi nhan vao StockTransaction: ai, khi nao, loai giao dich, so luong, tham chieu | Bat buoc |
| BR-8.28 | Audit trail bat bien (immutable) — khong cho phep sua hoac xoa ban ghi giao dich | Bat buoc |
| BR-8.29 | Moi thay doi trang thai phieu (nhap, xuat, chuyen, dieu chinh) phai ghi nhan nguoi thao tac va thoi gian | Bat buoc |

---

## 6. Wireframe Descriptions

### 6.1. Man hinh Danh sach ton kho (Stock List)

**Layout**: Table view voi toolbar phia tren

**Thanh phan**:
- **Toolbar**: Dropdown chon kho | Dropdown nhom thuoc/vat tu | O tim kiem (ten, ma, barcode) | Nut "Xuat Excel"
- **Filter chips**: Tat ca | Duoi muc toi thieu | Sap het han | Het hang | Het han
- **Bang chinh**: STT | Ma | Ten thuoc/VT | Don vi | Ton hien tai | Muc toi thieu | Muc toi da | Gia tri ton | Trang thai
- **Dong highlight**: Do — het hang, Vang — duoi muc toi thieu, Cam — sap het han
- **Click vao dong**: Mo sidebar chi tiet voi tab: Thong tin chung, Ton theo lo, Lich su giao dich
- **Pagination**: 25/50/100 dong moi trang

### 6.2. Man hinh Phieu nhap kho (Stock Receipt Form)

**Layout**: Form 2 cot + bang chi tiet

**Phan header** (2 cot):
- Cot trai: Ma phieu (tu dong), Ngay nhap (datepicker), Kho nhap (dropdown)
- Cot phai: Nha cung cap (autocomplete), So hoa don, Don hang lien quan (dropdown PO)

**Bang chi tiet** (phan duoi):
- Cot: STT | Thuoc/VT (autocomplete) | Don vi | So lo | Ngay SX | Han dung | So luong | Don gia | Thanh tien | Xoa
- Nut "Them dong" | Nut "Scan barcode" (mo camera/scanner)
- Dong tong: Tong so luong, Tong gia tri

**Footer**: Ghi chu (textarea) | Nut "Luu nhap" | Nut "Gui duyet" | Nut "Huy"

**Validation visual**:
- Han dung < 6 thang: highlight do voi icon canh bao
- So luong khac voi PO: highlight vang

### 6.3. Man hinh Phieu xuat kho (Stock Issue Form)

**Layout**: Tuong tu phieu nhap, bo sung:
- Loai xuat (dropdown): Cap phat BN, Noi bo, Tra NCC, Huy, Khac
- Neu "Cap phat BN": truong tim kiem don thuoc (prescription search) + tu dong dien chi tiet thuoc
- Cot "Lo" tu dong chon theo FEFO, cho phep thay doi thu cong

### 6.4. Man hinh Chuyen kho (Transfer Form)

**Layout**: 2 phan — Kho xuat (trai) va Kho nhan (phai) voi mui ten o giua
- Header: Kho xuat (dropdown) → Kho nhan (dropdown), Ngay chuyen, Ly do
- Bang chi tiet: Thuoc/VT, Lo, So luong chuyen
- Progress indicator: Draft → Duyet → Xuat → Nhan

### 6.5. Man hinh Kiem ke (Stocktake)

**Layout**: Wizard 3 buoc
- **Buoc 1**: Cau hinh — Chon kho, Pham vi (toan kho / nhom / danh sach cu the), An ton he thong (blind count), Nguoi kiem ke
- **Buoc 2**: Nhap ket qua — Bang: Thuoc/VT | Lo | Ton he thong (an neu blind) | Ton thuc te (input) | Chenh lech (tu dong) + Ho tro scan barcode
- **Buoc 3**: Xac nhan — Hien thi tong chenh lech, gia tri chenh lech, Nut "Hoan thanh" | "Tao phieu dieu chinh"

### 6.6. Man hinh Dashboard ton kho

**Layout**: Grid responsive 12 columns

**Hang 1** (4 KPI cards):
- Tong gia tri ton kho (so + % thay doi vs thang truoc)
- So luong thuoc duoi muc toi thieu (so, mau do)
- So luong thuoc sap het han 30 ngay (so, mau cam)
- PO dang cho nhan (so)

**Hang 2** (2 charts):
- Line chart: Xu huong nhap — xuat — ton 12 thang gan nhat (trai, 8 cot)
- Pie chart: Phan bo gia tri ton kho theo nhom (phai, 4 cot)

**Hang 3** (2 tables):
- Table trai: Top 10 thuoc tieu thu nhieu nhat (ten, so luong, gia tri)
- Table phai: Top 10 thuoc ton dong lau nhat (ten, ngay giao dich cuoi, so luong)

**Hang 4** (canh bao):
- Alert list: Danh sach canh bao ton thap + het han, sap xep theo muc do uu tien

### 6.7. Man hinh Quan ly nha cung cap

**Layout**: Master-detail
- **Trai**: Danh sach NCC (filterable list) voi search, trang thai filter
- **Phai**: Chi tiet NCC voi 4 tab:
  - **Thong tin chung**: Ten, dia chi, lien he, giay phep
  - **Hop dong**: Danh sach hop dong, trang thai, file dinh kem
  - **Bang gia**: Thuoc/VT, don gia, dieu kien
  - **Lich su**: Cac PO, phieu nhap, tong gia tri mua

---

## 7. Integration Points

### 7.1. Tich hop noi bo (giua cac module trong EMR)

| Module nguon | Module dich | Loai tich hop | Mo ta |
|---|---|---|---|
| Module 4 (Prescription & Pharmacy) | Module 8 (Inventory) | Event-driven (Kafka) | Khi bac si ke don → kiem tra ton kho | Khi cap phat thuoc → giam ton kho |
| Module 8 (Inventory) | Module 4 (Prescription & Pharmacy) | Synchronous API | Tra ve ton kho kha dung khi ke don, goi y thuoc thay the khi het hang |
| Module 7 (Billing) | Module 8 (Inventory) | Event-driven (Kafka) | Phieu xuat cap phat → tao chi phi vien phi tuong ung |
| Module 8 (Inventory) | Module 7 (Billing) | Synchronous API | Cung cap gia von (COGS) cho tinh toan loi nhuan |
| Module 10 (Administration) | Module 8 (Inventory) | Synchronous API | Master data: danh muc thuoc, don vi tinh, khoa phong |
| Module 15 (Operating Room) | Module 8 (Inventory) | Event-driven (Kafka) | Xuat vat tu tieu hao phau thuat → giam ton kho |
| Module 14 (Nursing) | Module 8 (Inventory) | Event-driven (Kafka) | Xuat vat tu cham soc → giam ton kho |
| Module 9 (Reporting) | Module 8 (Inventory) | Data feed | Du lieu ton kho phuc vu bao cao va phan tich tong hop |

### 7.2. Tich hop ben ngoai

| He thong ngoai | Loai tich hop | Chuan/Protocol | Mo ta |
|---|---|---|---|
| BHXH Gateway | Outbound | XML 4210 | Bao cao danh muc thuoc, vat tu BHYT su dung; doi chieu gia nhap voi gia tran BHXH |
| Nha cung cap (DMS) | Outbound | API / Email | Gui PO dien tu cho NCC, nhan xac nhan don hang |
| He thong ke toan | Outbound | API / Export | Xuat du lieu gia tri ton kho, COGS cho phan mem ke toan |
| Thiet bi scan barcode | Inbound | WebSocket / HID | Nhan du lieu scan tu thiet bi |
| He thong GS1 Lookup | Outbound | REST API | Tra cuu thong tin thuoc tu ma GS1 barcode |

### 7.3. Event Bus (Kafka Topics)

```
inventory.stock.updated        — Khi ton kho thay doi (nhap, xuat, chuyen, dieu chinh)
inventory.stock.low            — Khi ton kho duoi muc toi thieu
inventory.stock.out            — Khi thuoc/vat tu het hang
inventory.lot.expiring         — Khi lo sap het han
inventory.lot.expired          — Khi lo da het han
inventory.lot.recalled         — Khi lo bi thu hoi
inventory.receipt.approved     — Khi phieu nhap duoc duyet
inventory.issue.confirmed      — Khi phieu xuat da xuat
inventory.transfer.completed   — Khi chuyen kho hoan tat
inventory.po.sent              — Khi PO gui cho NCC
inventory.po.received          — Khi nhan hang tu NCC

# Consumed events from other modules
prescription.dispensed         — Module 4: Don thuoc da cap phat → tao phieu xuat tu dong
surgery.supplies.used          — Module 15: Vat tu phau thuat da su dung → giam ton kho
nursing.supplies.used          — Module 14: Vat tu cham soc da su dung → giam ton kho
```

---

## 8. Non-functional Requirements

### 8.1. Performance

| Yeu cau | Chi tieu | Ghi chu |
|---|---|---|
| API response time (danh sach, tim kiem) | < 500ms (P95) | Voi 100K items trong 1 tenant |
| API response time (tao/duyet phieu) | < 1s (P95) | Bao gom cap nhat ton kho |
| Dashboard load time | < 2s | Aggregation query + cache |
| Barcode scan to result | < 300ms | Lookup by barcode index |
| Concurrent users per tenant | 50 users dong thoi | Module Inventory |
| Bao cao nhap xuat ton | < 5s | Cho ky bao cao 1 thang, 10K items |
| Stock alert check (scheduled) | < 30s | Chay full scan 1 lan/ngay cho 1 tenant |

### 8.2. Scalability

- Multi-tenant database-per-tenant: moi tenant chay doc lap, scale doc lap
- Bao cao nang: su dung read replica hoac Elasticsearch
- Dashboard realtime: Redis cache cho aggregation data, invalidate khi co stock event
- Kafka event processing: consumer group per tenant de xu ly song song

### 8.3. Availability

- Uptime target: 99.5% (cho phep ~3.65 gio downtime/thang)
- Module Inventory khong phai la critical path cua workflow kham benh (benh nhan van kham duoc neu Inventory down)
- Tuy nhien, cap phat thuoc phu thuoc vao kiem tra ton kho → can fallback: cho phep cap phat khong kiem tra ton kho trong truong hop he thong loi (break-glass) voi ghi nhan dieu chinh sau

### 8.4. Security

| Yeu cau | Chi tiet |
|---|---|
| Authentication | Keycloak JWT token, MFA cho Truong khoa Duoc va ke toan |
| Authorization (RBAC) | StoreKeeper: nhap/xuat; Pharmacist: xuat cap phat; DeptHead: duyet, cau hinh; Accountant: xem bao cao gia tri; Admin: quan ly kho; Doctor: xem ton kho (read-only) |
| Data encryption | AES-256 at rest, TLS 1.3 in transit |
| Audit trail | Moi giao dich ton kho luu immutable audit log — khong cho phep xoa |
| Multi-tenant isolation | Database-per-tenant + RLS + tenant_id middleware |
| Sensitive data | Gia nhap, gia tri ton kho: chi DeptHead va Accountant duoc xem |
| API rate limiting | 100 requests/minute per user cho report endpoints |

### 8.5. Data Integrity

- Dung database transaction (SERIALIZABLE isolation) cho cap nhat ton kho de tranh race condition
- Optimistic locking (version column) tren WarehouseStock de xu ly concurrent update
- Kiem tra consistency: scheduled job doi chieu tong giao dich vs ton kho hien tai, canh bao neu chenh lech
- Backup: daily full backup + WAL archiving cho point-in-time recovery

### 8.6. Tuan thu quy dinh Viet Nam

| Quy dinh | Yeu cau ap dung |
|---|---|
| Luat Duoc 2016 (sua doi 2024) | Quan ly thuoc theo lo, truy xuat nguon goc, bao cao su dung |
| Nghi dinh 98/2021 (sua doi 07/2023) | Quan ly trang thiet bi y te: phan loai, so dang ky, truy xuat |
| Thong tu 48/2017/TT-BYT | Trich chuyen du lieu dien tu BHXH: danh muc thuoc, vat tu, gia |
| Quyet dinh 130/QD-BYT (sua doi 3176, 4750) | Chuan dinh dang du lieu dau ra phuc vu giam dinh BHXH |
| Nghi dinh 13/2023 (PDPD) | Du lieu nha cung cap (ca nhan) can bao ve; audit trail bat buoc |
| QCVN 04:2025/BYT | Cau truc thong diep du lieu trang thiet bi y te gui co so du lieu quoc gia |

---

## 9. FHIR Resource Mapping

Module Ton kho mapping sang cac FHIR R4 resources de dam bao interoperability.

### 9.1. SupplyRequest (Don dat hang / Yeu cau cap phat)

**FHIR Resource**: `SupplyRequest`

**Mapping**:

| FHIR Field | EMR Field | Mo ta |
|---|---|---|
| `SupplyRequest.identifier` | `PurchaseOrder.po_number` hoac `StockTransfer.transfer_number` | Ma dinh danh don hang / phieu chuyen kho |
| `SupplyRequest.status` | `PurchaseOrder.status` | draft / active / suspended / cancelled / completed |
| `SupplyRequest.category` | Phan loai | medication / device |
| `SupplyRequest.priority` | Muc uu tien | routine / urgent / asap / stat |
| `SupplyRequest.item[x]` | `PurchaseOrderLine.item_id` → Reference(Medication / Device) | Thuoc hoac vat tu can cung cap |
| `SupplyRequest.quantity` | `PurchaseOrderLine.quantity_ordered` | So luong yeu cau |
| `SupplyRequest.occurrenceDateTime` | `PurchaseOrder.expected_delivery_date` | Ngay du kien nhan hang |
| `SupplyRequest.authoredOn` | `PurchaseOrder.created_at` | Ngay tao don |
| `SupplyRequest.requester` | `PurchaseOrder.created_by` → Reference(Practitioner) | Nguoi tao yeu cau |
| `SupplyRequest.supplier` | `PurchaseOrder.supplier_id` → Reference(Organization) | Nha cung cap |
| `SupplyRequest.deliverFrom` | NCC address → Reference(Location) | Dia chi nha cung cap |
| `SupplyRequest.deliverTo` | `PurchaseOrder.warehouse_id` → Reference(Location) | Kho nhan hang |

**Status mapping**:

| EMR Status | FHIR Status |
|---|---|
| DRAFT | draft |
| SUBMITTED, APPROVED | active |
| SENT, PARTIALLY_RECEIVED | active |
| FULLY_RECEIVED | completed |
| CANCELLED | cancelled |

### 9.2. SupplyDelivery (Nhap kho / Giao hang)

**FHIR Resource**: `SupplyDelivery`

**Mapping**:

| FHIR Field | EMR Field | Mo ta |
|---|---|---|
| `SupplyDelivery.identifier` | `StockReceipt.receipt_number` | Ma phieu nhap kho |
| `SupplyDelivery.basedOn` | `StockReceipt.purchase_order_id` → Reference(SupplyRequest) | Lien ket voi don dat hang |
| `SupplyDelivery.status` | `StockReceipt.status` | in-progress / completed / abandoned |
| `SupplyDelivery.patient` | null (supply delivery cho kho, khong phai benh nhan) | Khong ap dung |
| `SupplyDelivery.type` | Loai giao hang | medication / device |
| `SupplyDelivery.suppliedItem.quantity` | `StockReceiptLine.quantity` | So luong nhan |
| `SupplyDelivery.suppliedItem.item[x]` | `StockReceiptLine.item_id` → Reference(Medication / Device) | Thuoc/vat tu |
| `SupplyDelivery.occurrenceDateTime` | `StockReceipt.receipt_date` | Ngay nhap kho |
| `SupplyDelivery.supplier` | `StockReceipt.supplier_id` → Reference(Organization) | Nha cung cap giao hang |
| `SupplyDelivery.destination` | `StockReceipt.warehouse_id` → Reference(Location) | Kho nhan |
| `SupplyDelivery.receiver` | `StockReceipt.created_by` → Reference(Practitioner) | Thu kho nhan hang |

**Status mapping**:

| EMR Status | FHIR Status |
|---|---|
| DRAFT, PENDING | in-progress |
| APPROVED | completed |
| REJECTED, CANCELLED | abandoned |

### 9.3. FHIR Resources bo sung

| FHIR Resource | EMR Entity | Mo ta |
|---|---|---|
| `Medication` | `InventoryItem` (type = DRUG) | Danh muc thuoc — mapping sang Medication resource voi code (ATC, RxNorm) |
| `Device` | `InventoryItem` (type = MEDICAL_SUPPLY) | Vat tu y te — mapping sang Device resource |
| `Organization` | `Supplier` | Nha cung cap mapping sang Organization resource |
| `Location` | `Warehouse` | Kho mapping sang Location resource (type = warehouse) |
| `Substance` | `Lot` | Lo thuoc/vat tu — mapping lot number, expiry date |
| `InventoryReport` (FHIR R5 draft) | `WarehouseStock` | Bao cao ton kho — FHIR R5 co InventoryReport resource (chua stable, ghi nhan de san sang migrate) |

### 9.4. FHIR API Endpoints (tuy chon — cho interoperability)

```
GET  /fhir/SupplyRequest?status=active                    — Danh sach PO dang hoat dong
GET  /fhir/SupplyRequest/:id                              — Chi tiet PO
GET  /fhir/SupplyDelivery?basedOn=SupplyRequest/:id       — Phieu nhap lien quan den PO
GET  /fhir/SupplyDelivery?status=completed&date=ge2026-01 — Phieu nhap da hoan thanh
GET  /fhir/Medication?code=ATC|N02BE01                    — Tim thuoc theo ma ATC
GET  /fhir/Location?type=warehouse                        — Danh sach kho
```

---

## 10. MVP vs Post-MVP

### 10.1. Phan loai tinh nang

Module 8 nam o **Post-MVP Phase 5** (Sep-Oct 2026). Tuy nhien, trong noi bo module, tinh nang cung duoc chia thanh 2 dot.

#### Dot 1 — Post-MVP Core (Sprint 1-2 cua Phase 5)

| # | Tinh nang | Ly do uu tien |
|---|---|---|
| F8.01 | Ton kho thuoc | Core — can thiet de quan ly ton |
| F8.02 | Ton kho vat tu y te | Core — tuong tu thuoc |
| F8.03 | Quan ly kho | Core — nen tang cho toan module |
| F8.04 | Nhap xuat kho | Core — giao dich chinh |
| F8.05 | Theo doi lo | Core — truy xuat nguon goc, tuan thu Luat Duoc |
| F8.06 | Theo doi han dung | Core — an toan benh nhan |
| F8.07 | Canh bao ton kho | Core — tranh thieu thuoc |
| F8.14 | Barcode ton kho | Core — tang hieu qua thao tac |
| F8.17 | Tich hop nha thuoc | Core — lien ket voi Module 4 Prescription da co |
| F8.13 | Bao cao ton kho | Core — nghiep vu bao cao bat buoc |

#### Dot 2 — Post-MVP Extended (Sprint 3-4 cua Phase 5)

| # | Tinh nang | Ly do |
|---|---|---|
| F8.08 | Chuyen kho | Can thiet nhung it gap hon nhap/xuat |
| F8.09 | Dieu chinh ton kho | Phu thuoc kiem ke |
| F8.10 | Dat hang (PO) | Toi uu hoa — co the dat hang thu cong ban dau |
| F8.11 | Quan ly nha cung cap | Ho tro PO |
| F8.12 | Dinh gia ton kho | Phuc vu ke toan — can sau khi nhap xuat on dinh |
| F8.15 | Kiem ke | Dinh ky — khong can ngay tu dau |
| F8.16 | Phan tich ton kho | Nang cao — can du lieu lich su |
| F8.18 | Goi y dat hang | Nang cao — can reorder point da cau hinh on |
| F8.19 | Bao cao su dung | Nang cao — can du lieu tieu thu tich luy |
| F8.20 | Dashboard ton kho | Tong hop — can du du lieu de hien thi co nghia |

### 10.2. Dependencies

```
Module 4 (Prescription) ──must exist──→ Module 8 (Inventory)
   Ly do: Danh muc thuoc, don thuoc, cap phat thuoc phai co truoc

Module 10 (Administration) ──must exist──→ Module 8 (Inventory)
   Ly do: User, Role, Department, Organization phai co truoc

Module 7 (Billing) ←──nice to have──→ Module 8 (Inventory)
   Ly do: Gia von thuoc tu Inventory cung cap cho Billing

Module 8 (Inventory) ──feeds──→ Module 9 (Reporting)
   Ly do: Du lieu ton kho cung cap cho bao cao tong hop
```

### 10.3. Estimation

| Dot | So tinh nang | Story Points (uoc luong) | Duration |
|---|---|---|---|
| Dot 1 — Core | 10 | ~80 SP | 4 tuan (2 sprint) |
| Dot 2 — Extended | 10 | ~60 SP | 4 tuan (2 sprint) |
| **Tong** | **20** | **~140 SP** | **8 tuan (4 sprint)** |

**Phan bo nhom**:
- **Backend**: 1 developer full-time — APIs, business logic, Kafka events, FHIR mapping
- **Frontend**: 1 developer full-time — Forms, tables, dashboard, barcode integration
- **QA**: Tham gia tu sprint 2 — test nhap xuat, kiem ke, bao cao
- **Designer**: Wireframe truoc 1 sprint — forms, dashboard layout

### 10.4. Risks va Mitigation

| Risk | Impact | Xac suat | Mitigation |
|---|---|---|---|
| Race condition khi nhieu nguoi xuat kho cung luc | Ton kho am | Trung binh | Database-level lock (SERIALIZABLE) + optimistic locking |
| Du lieu ton kho lech voi thuc te | Mat tin cay | Cao | Scheduled consistency check + kiem ke dinh ky |
| Khoi luong du lieu lon (benh vien lon: 10K+ items x nhieu kho) | Performance | Trung binh | Indexing, Redis cache cho dashboard, phan trang |
| Tich hop Barcode scanner da dang | Khong tuong thich | Trung binh | Ho tro WebHID standard + fallback keyboard wedge mode |
| Thay doi gia BHXH lien tuc | Sai gia | Cao | Scheduled sync danh muc gia BHXH, canh bao khi co thay doi |

---

## Phu luc A: Glossary

| Thuat ngu | Dinh nghia |
|---|---|
| FEFO | First Expired First Out — xuat lo het han som nhat truoc |
| FIFO | First In First Out — xuat lo nhap truoc nhat truoc (ve gia) |
| Reorder Point | Muc ton kho ma tai do can dat hang bo sung |
| Safety Stock | Ton kho an toan — bo dem de tranh het hang trong thoi gian cho hang |
| Lead Time | Thoi gian tu khi dat hang den khi nhan hang |
| Dead Stock | Hang ton dong — khong co giao dich xuat trong thoi gian dai |
| ABC Analysis | Phan loai thuoc theo gia tri tieu thu: A (70%), B (20%), C (10%) |
| VEN Analysis | Phan loai theo muc can thiet: Vital, Essential, Non-essential |
| COGS | Cost of Goods Sold — gia von hang ban |
| GS1 | Tieu chuan quoc te ve ma vach (barcode) trong nganh duoc pham |
| Lot Recall | Thu hoi lo — khi phat hien su co chat luong |
| Blind Count | Kiem ke mu — khong hien thi ton he thong de nguoi kiem ke dem khach quan |
| WAC | Weighted Average Cost — binh quan gia quyen |

---

## Phu luc B: Mapping voi Danh muc BHXH

Module 8 can dong bo voi danh muc dung chung BHXH:

| Danh muc BHXH | Mapping trong EMR | Truong lien ket |
|---|---|---|
| Danh muc thuoc BHYT | InventoryItem (type=DRUG) | `bhxh_code`, `registration_no` |
| Danh muc vat tu y te BHYT | InventoryItem (type=MEDICAL_SUPPLY) | `bhxh_code` |
| Gia tran thuoc BHYT | SupplierPriceList / cap nhat don gia | Doi chieu khi nhap kho |
| Gia tran vat tu BHYT | SupplierPriceList | Doi chieu khi nhap kho |

Dinh dang du lieu theo Quyet dinh 130/QD-BYT (sua doi 3176/QD-BYT): XML 4210 cho trich chuyen du lieu thuoc, vat tu su dung trong kham chua benh BHYT.

---

> **Ghi chu cho cac agent khac**:
> - **UX Designer (ux-emr)**: Tham khao Section 6 (Wireframe Descriptions) de thiet ke UI chi tiet
> - **Backend Developer (be-emr)**: Tham khao Section 3 (Data Model), Section 4 (API Endpoints), Section 5 (Business Rules), Section 7 (Integration Points)
> - **Frontend Developer (fe-emr)**: Tham khao Section 4 (API Endpoints), Section 6 (Wireframes), Section 8 (Performance targets)
> - **QA Engineer (qa-emr)**: Tham khao Section 5 (Business Rules) de viet test cases, Section 2 (Acceptance Criteria) cho tung tinh nang
> - **Integration Gateway (integration-emr)**: Tham khao Section 7 (Integration Points), Section 9 (FHIR Mapping)
