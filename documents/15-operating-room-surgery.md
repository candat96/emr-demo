# Module 15: Phòng mổ & Phẫu thuật (Operating Room & Surgery)

## Overview

### Mô tả tổng quan
Module Phòng mổ & Phẫu thuật quản lý toàn bộ quy trình phẫu thuật từ lập kế hoạch, chuẩn bị tiền phẫu, thực hiện ca mổ, đến theo dõi hậu phẫu. Module này đặt **an toàn bệnh nhân** làm ưu tiên hàng đầu, tuân thủ nghiêm ngặt WHO Surgical Safety Checklist và các quy định y tế Việt Nam về hồ sơ bệnh án phẫu thuật.

### Số lượng tính năng
- Tổng: **20 tính năng**
- Phân loại theo phase: Post-MVP (Phase 7, dự kiến Nov-Dec 2026)

### Stakeholders chính

| Stakeholder | Vai trò | Mức quan tâm | Ảnh hưởng | Mối quan tâm chính |
|-------------|---------|---------------|-----------|---------------------|
| Phẫu thuật viên (Surgeon) | End User chính | Cao | Cao | Tốc độ nhập liệu, template phẫu thuật, ghi nhận intra-op nhanh |
| Bác sĩ gây mê (Anesthesiologist) | End User chính | Cao | Cao | Phiếu gây mê, theo dõi sinh hiệu liên tục, cảnh báo dị ứng thuốc |
| Điều dưỡng phòng mổ (OR Nurse) | End User | Cao | Trung bình | Kiểm đếm dụng cụ, WHO checklist, chuẩn bị phòng mổ |
| Điều dưỡng hồi sức (Recovery Nurse) | End User | Cao | Trung bình | Theo dõi hậu phẫu, Aldrete score, bàn giao bệnh nhân |
| Trưởng khoa Ngoại / Gây mê | Key User | Cao | Cao | Xếp lịch mổ, phân công ê-kíp, báo cáo hiệu suất |
| Quản lý vật tư | Supporting User | Trung bình | Thấp | Vật tư tiêu hao, kiểm kê dụng cụ |
| Phòng Tài chính | Supporting User | Trung bình | Thấp | Chi phí phẫu thuật, thanh toán BHYT |
| Ban Giám đốc bệnh viện | Sponsor | Trung bình | Cao | OR utilization, ROI, an toàn bệnh nhân |

### Nguyên tắc thiết kế module
1. **Patient Safety First**: Mọi workflow phải có bước xác minh danh tính bệnh nhân, vị trí phẫu thuật, và loại phẫu thuật
2. **WHO Surgical Safety Checklist là bắt buộc**: Không thể bắt đầu ca mổ nếu chưa hoàn thành Sign In; không thể rạch da nếu chưa hoàn thành Time Out; không thể kết thúc mổ nếu chưa hoàn thành Sign Out
3. **Real-time Tracking**: Thời gian mỗi giai đoạn phẫu thuật được ghi nhận tự động
4. **Complete Traceability**: Mọi dụng cụ, vật tư, thuốc gây mê phải truy xuất được nguồn gốc đến từng ca mổ

---

## Business Requirements

### BR-15-001: Quản lý lịch phẫu thuật
- Hệ thống phải hỗ trợ lập lịch phẫu thuật cho từng phòng mổ theo ngày, tuần, tháng
- Mỗi ca mổ phải chỉ định rõ: bệnh nhân, loại phẫu thuật (ICD-9-CM/CPT), phòng mổ, ê-kíp, thời gian dự kiến
- Phát hiện xung đột lịch: trùng phòng mổ, trùng phẫu thuật viên, trùng bác sĩ gây mê
- Hỗ trợ ca mổ cấp cứu (emergency) chen ngang vào lịch có sẵn
- Phân loại mức ưu tiên: Elective (chương trình), Urgent (khẩn), Emergency (cấp cứu)

### BR-15-002: Quản lý phòng mổ
- Quản lý danh sách phòng mổ theo cơ sở (multi-tenant: mỗi tenant có bộ phòng mổ riêng)
- Trạng thái phòng mổ real-time: Available (trống), In Use (đang sử dụng), Cleaning (đang vệ sinh), Maintenance (bảo trì), Out of Service (ngừng hoạt động)
- Cấu hình thuộc tính phòng mổ: loại phòng (general, cardiac, neuro, ortho...), trang thiết bị hiện có, sức chứa
- Dashboard hiển thị toàn bộ phòng mổ dạng board view real-time

### BR-15-003: Đánh giá tiền phẫu
- Bác sĩ gây mê phải hoàn thành đánh giá tiền phẫu (pre-anesthetic assessment) trước ca mổ
- Phiếu đánh giá bao gồm: phân loại ASA (I-VI), Mallampati score, tiền sử gây mê, dị ứng thuốc, bệnh lý nền, kết quả xét nghiệm tiền phẫu
- Hệ thống tự động kiểm tra: xét nghiệm tiền phẫu đã đầy đủ chưa (CBC, coagulation, ECG...), consent đã ký chưa, nhịn ăn đúng quy định chưa (NPO status)
- Cảnh báo nếu xét nghiệm tiền phẫu quá hạn (configurable: mặc định 7 ngày)
- Cảnh báo dị ứng thuốc gây mê dựa trên tiền sử bệnh nhân

### BR-15-004: WHO Surgical Safety Checklist
- Bắt buộc hoàn thành 3 phase của WHO Surgical Safety Checklist cho MỌI ca phẫu thuật
- Checklist là hard-stop: không thể chuyển giai đoạn nếu chưa hoàn thành
- Ghi nhận người thực hiện checklist và timestamp cho từng item
- Chi tiết 3 phase:

#### Phase 1 - Sign In (trước khi gây mê)
| # | Checklist Item | Người thực hiện | Bắt buộc |
|---|----------------|-----------------|----------|
| 1 | Xác nhận danh tính bệnh nhân | Điều dưỡng | Co |
| 2 | Xác nhận vị trí phẫu thuật đã đánh dấu | Phẫu thuật viên | Co |
| 3 | Xác nhận loại phẫu thuật | Phẫu thuật viên | Co |
| 4 | Xác nhận đồng ý phẫu thuật đã ký | Điều dưỡng | Co |
| 5 | Đánh dấu vị trí mổ (site marking) | Phẫu thuật viên | Co (nếu applicable) |
| 6 | Kiểm tra an toàn gây mê | Bác sĩ gây mê | Co |
| 7 | Pulse oximeter hoạt động | Bác sĩ gây mê | Co |
| 8 | Kiểm tra dị ứng đã biết | Bác sĩ gây mê | Co |
| 9 | Đánh giá nguy cơ đường thở khó | Bác sĩ gây mê | Co |
| 10 | Đánh giá nguy cơ mất máu >500ml | Bác sĩ gây mê | Co |

#### Phase 2 - Time Out (trước khi rạch da)
| # | Checklist Item | Người thực hiện | Bắt buộc |
|---|----------------|-----------------|----------|
| 1 | Tất cả thành viên ê-kíp tự giới thiệu tên và vai trò | Toàn ê-kíp | Co |
| 2 | Xác nhận lại tên bệnh nhân, vị trí mổ, loại phẫu thuật | Toàn ê-kíp | Co |
| 3 | Kháng sinh dự phòng đã cho trong 60 phút qua | Bác sĩ gây mê | Co |
| 4 | Dự kiến sự kiện nguy hiểm - Phẫu thuật viên | Phẫu thuật viên | Co |
| 5 | Dự kiến sự kiện nguy hiểm - Gây mê | Bác sĩ gây mê | Co |
| 6 | Dự kiến sự kiện nguy hiểm - Điều dưỡng | Điều dưỡng | Co |
| 7 | Hình ảnh cần thiết đã hiển thị | Phẫu thuật viên | Co (nếu applicable) |

#### Phase 3 - Sign Out (trước khi bệnh nhân rời phòng mổ)
| # | Checklist Item | Người thực hiện | Bắt buộc |
|---|----------------|-----------------|----------|
| 1 | Xác nhận tên thủ thuật đã thực hiện | Điều dưỡng | Co |
| 2 | Kiểm đếm dụng cụ, gạc, kim đầy đủ | Điều dưỡng | Co |
| 3 | Dán nhãn bệnh phẩm (specimen labeling) | Điều dưỡng | Co |
| 4 | Có vấn đề thiết bị cần giải quyết không | Toàn ê-kíp | Co |
| 5 | Kế hoạch hồi phục và chăm sóc hậu phẫu | Phẫu thuật viên + Gây mê | Co |

### BR-15-005: Phiếu gây mê
- Ghi nhận toàn bộ quy trình gây mê theo thời gian thực (time-based charting)
- Loại gây mê: toàn thân (general), tủy sống (spinal), ngoài màng cứng (epidural), vùng (regional), tại chỗ (local), an thần (sedation)
- Ghi nhận: thuốc gây mê (tên, liều, đường dùng, thời điểm), đặt nội khí quản (intubation details), sinh hiệu định kỳ (mặc định mỗi 5 phút), dịch truyền, lượng máu, lượng nước tiểu
- Biểu đồ sinh hiệu (vital signs chart) dạng đồ thị theo thời gian
- Kiểm tra tương tác thuốc gây mê với thuốc đang dùng của bệnh nhân
- ASA Physical Status Classification tự động từ đánh giá tiền phẫu
- Ghi nhận sự cố gây mê (airway difficulty, adverse reaction, awareness...)

### BR-15-006: Ghi nhận trong mổ (Intra-operative Note)
- Template ghi nhận trong mổ theo chuyên khoa (orthopedic, cardiac, neuro, general...)
- Nội dung bắt buộc: chẩn đoán trước mổ, chẩn đoán sau mổ, loại phẫu thuật thực hiện, mô tả kỹ thuật, phát hiện trong mổ (findings), biến chứng (nếu có), implant/prosthesis sử dụng
- Mã hóa phẫu thuật theo ICD-9-CM Procedure Codes hoặc CPT
- Hỗ trợ đính kèm hình ảnh/video trong mổ
- Chữ ký số của phẫu thuật viên chính

### BR-15-007: Ghi nhận sau mổ (Post-operative Note)
- Phẫu thuật viên ghi nhận ngay sau mổ: tình trạng bệnh nhân, chỉ định hậu phẫu, chế độ ăn, thuốc, theo dõi đặc biệt
- Bác sĩ gây mê ghi nhận: tình trạng tỉnh mê, rút nội khí quản, chỉ định giảm đau hậu phẫu
- Tiêu chí chuyển hồi sức: Aldrete Score >= 9 (hoặc Modified Aldrete Score)
- Tiêu chí xuất phòng hồi sức: configurable scoring system

### BR-15-008: Theo dõi dụng cụ phẫu thuật
- Kiểm đếm dụng cụ (instrument count) bắt buộc tại 3 thời điểm: trước khi mở đầu ca mổ, trước khi đóng ổ mổ, sau khi đóng ổ mổ hoàn toàn
- Kiểm đếm gạc (sponge count): tương tự 3 thời điểm
- Kiểm đếm kim (needle/sharps count): tương tự 3 thời điểm
- Hard-stop: KHÔNG cho phép đóng Sign Out nếu số đếm không khớp
- Quy trình xử lý khi thiếu: chụp X-quang kiểm tra, ghi nhận sự cố, thông báo trưởng khoa
- Mỗi bộ dụng cụ có mã barcode/RFID, liên kết với từng ca mổ
- Theo dõi tình trạng dụng cụ: tiệt trùng, đang sử dụng, hỏng, bảo trì

### BR-15-009: Phiếu đồng ý phẫu thuật (Surgical Consent)
- Consent form điện tử với nội dung: loại phẫu thuật, rủi ro, biến chứng có thể, phương án thay thế, quyền từ chối
- Bắt buộc ký trước khi bắt đầu WHO Sign In
- Hỗ trợ chữ ký số hoặc chữ ký tay trên thiết bị (tablet/stylus)
- Consent phải bao gồm: chữ ký bệnh nhân (hoặc người đại diện hợp pháp), chữ ký phẫu thuật viên, chữ ký bác sĩ gây mê
- Tuân thủ Luật Khám bệnh, chữa bệnh 2023: Điều 15 về quyền được thông tin, Điều 16 về đồng ý
- Consent riêng cho gây mê nếu áp dụng gây mê toàn thân
- Consent riêng cho truyền máu nếu dự kiến cần truyền máu
- Lưu trữ consent theo audit trail bất biến

### BR-15-010: Phân công ê-kíp mổ
- Phân công các vai trò trong ê-kíp: Phẫu thuật viên chính (Primary Surgeon), Phẫu thuật viên phụ (Assistant Surgeon), Bác sĩ gây mê (Anesthesiologist), Điều dưỡng dụng cụ (Scrub Nurse), Điều dưỡng vòng ngoài (Circulating Nurse), Kỹ thuật viên gây mê (Anesthesia Technician)
- Kiểm tra xung đột lịch ê-kíp
- Kiểm tra chứng chỉ hành nghề (license verification): phẫu thuật viên phải có chứng chỉ phù hợp loại phẫu thuật
- Ghi nhận thay đổi ê-kíp trong quá trình mổ (ví dụ: đổi ca giữa chừng)
- Mỗi thành viên ê-kíp phải xác nhận (acknowledge) phân công trên hệ thống

### BR-15-011: Theo dõi thời gian phẫu thuật
- Ghi nhận tự động các mốc thời gian (surgical timestamps):
  - Patient In: bệnh nhân vào phòng mổ
  - Anesthesia Start: bắt đầu gây mê
  - Anesthesia Ready: sẵn sàng phẫu thuật
  - Incision: rạch da (procedure start)
  - Procedure End: kết thúc khâu đóng
  - Anesthesia End: kết thúc gây mê
  - Patient Out: bệnh nhân rời phòng mổ
- Tính toán tự động: Anesthesia Time, Surgery Time, Turnover Time (thời gian chuẩn bị giữa 2 ca)
- Cảnh báo nếu ca mổ kéo dài quá thời gian dự kiến (configurable threshold)

### BR-15-012: Biến chứng phẫu thuật
- Phân loại biến chứng theo Clavien-Dindo Classification (Grade I-V)
- Ghi nhận thời điểm phát hiện: trong mổ (intraoperative), hậu phẫu sớm (<24h), hậu phẫu muộn (>24h)
- Loại biến chứng: chảy máu, nhiễm trùng, tổn thương cơ quan, phản ứng thuốc, tử vong...
- Workflow báo cáo biến chứng: ghi nhận -> xác nhận bởi trưởng khoa -> review committee
- Liên kết biến chứng với ca mổ gốc để phân tích
- Trigger tự động: báo cáo sự cố y khoa nghiêm trọng (Serious Adverse Event)

### BR-15-013: Thanh toán phẫu thuật
- Tự động tổng hợp chi phí từ ca mổ: phí phẫu thuật, phí gây mê, vật tư tiêu hao, thuốc sử dụng, implant/prosthesis
- Ánh xạ mã phẫu thuật với bảng giá dịch vụ (service catalog từ Module 7)
- Xử lý đồng chi trả BHYT: tách phần BHYT chi trả và phần bệnh nhân tự trả
- Liên thông với Module 7 (Billing) để tạo phiếu thu
- Liên thông với Module 13 (Integration) để gửi dữ liệu phẫu thuật lên cổng BHXH (XML 4210)

### BR-15-014: Báo cáo phẫu thuật
- Báo cáo kết quả phẫu thuật (operative report) theo mẫu Bộ Y tế
- Nội dung: thông tin bệnh nhân, chẩn đoán, loại phẫu thuật, ê-kíp, mô tả chi tiết, phát hiện, biến chứng, chỉ định hậu phẫu
- Xuất PDF với chữ ký số
- Lưu vào hồ sơ bệnh án điện tử (liên thông Module 3)
- Template theo chuyên khoa có thể tùy chỉnh

### BR-15-015: Phân tích sử dụng phòng mổ (OR Utilization Analytics)
- KPI: OR Utilization Rate (%), Turnover Time, Case Cancellation Rate, First Case On-Time Start Rate
- Dashboard theo phòng mổ, theo phẫu thuật viên, theo chuyên khoa
- Trend analysis theo tuần, tháng, quý
- Benchmark so sánh giữa các phòng mổ
- Phân tích nguyên nhân delay và cancellation

### BR-15-016: Theo dõi hủy mổ
- Ghi nhận lý do hủy/hoãn: bệnh nhân (patient-related), phẫu thuật viên (surgeon-related), phòng mổ (facility-related), gây mê (anesthesia-related), hành chính (administrative)
- Workflow phê duyệt hủy mổ: yêu cầu -> phê duyệt bởi trưởng khoa -> thông báo bệnh nhân
- Tự động giải phóng slot phòng mổ khi hủy
- Báo cáo tỷ lệ hủy mổ theo nguyên nhân

### BR-15-017: Quản lý vật tư phẫu thuật
- Ghi nhận từng vật tư tiêu hao sử dụng trong ca mổ: tên, số lượng, lot/batch number, ngày hết hạn
- Quét barcode vật tư khi sử dụng
- Liên thông với Module 8 (Inventory) để trừ tồn kho tự động
- Cảnh báo vật tư gần hết hạn
- Theo dõi implant/prosthesis: mã sản phẩm, nhà sản xuất, serial number, ngày cấy ghép -> truy xuất nguồn gốc
- Ghi nhận thuốc sử dụng trong mổ (ngoài thuốc gây mê)

### BR-15-018: Quản lý phòng hồi sức (Recovery Room / PACU)
- Dashboard phòng hồi sức: giường trống, giường đang sử dụng, bệnh nhân chờ chuyển
- Ghi nhận sinh hiệu định kỳ (mặc định mỗi 15 phút)
- Chấm điểm Aldrete Score / Modified Aldrete Score tự động
- Tiêu chí xuất phòng hồi sức (discharge criteria): configurable
- Bàn giao bệnh nhân từ phòng mổ -> hồi sức -> bệnh phòng: structured handoff form
- Cảnh báo: sinh hiệu bất thường, Aldrete Score < ngưỡng, thời gian hồi sức quá lâu
- Liên thông với Module 14 (Nursing & Ward Management) để chuyển bệnh nhân về bệnh phòng

### BR-15-019: Nhật ký phẫu thuật (Surgical Audit Log)
- Ghi nhận bất biến (immutable) mọi thao tác trên hệ thống phòng mổ
- Nội dung log: who (user), what (action), when (timestamp), where (resource), old value, new value
- Các sự kiện phải log: tạo/sửa/hủy lịch mổ, hoàn thành checklist item, ghi nhận thuốc, ghi nhận vật tư, thay đổi ê-kíp, ghi nhận biến chứng, tất cả timestamp phẫu thuật
- Log không thể xóa hoặc sửa (append-only)
- Hỗ trợ tìm kiếm và lọc log theo ca mổ, bệnh nhân, người thực hiện, khoảng thời gian
- Tuân thủ Thông tư 13/2025/TT-BYT về hồ sơ bệnh án điện tử

---

## User Stories

### US-15-001: Xếp lịch phẫu thuật
**As a** Trưởng khoa Ngoại / Phẫu thuật viên
**I want to** đặt lịch mổ cho bệnh nhân trên hệ thống
**So that** lịch mổ được quản lý tập trung, phát hiện xung đột, và ê-kíp được thông báo kịp thời

**Acceptance Criteria:**
- [ ] Chọn bệnh nhân từ danh sách bệnh nhân đã có trong hệ thống
- [ ] Chọn loại phẫu thuật với gợi ý ICD-9-CM/CPT procedure codes
- [ ] Chọn phòng mổ với hiển thị trạng thái real-time
- [ ] Chọn thời gian với kiểm tra xung đột tự động
- [ ] Nhập thời gian dự kiến (estimated duration)
- [ ] Phân loại mức ưu tiên: Elective / Urgent / Emergency
- [ ] Ca Emergency có thể chen ngang vào lịch có sẵn
- [ ] Hệ thống gửi notification đến toàn bộ ê-kíp khi lịch được tạo/thay đổi
- [ ] Validation: bệnh nhân phải có đánh giá tiền phẫu và consent trước ngày mổ (trừ Emergency)

### US-15-002: Xem lịch phòng mổ
**As a** Điều dưỡng phòng mổ / Trưởng khoa
**I want to** xem lịch phòng mổ dạng calendar theo ngày/tuần
**So that** tôi biết lịch mổ của tất cả phòng mổ để chuẩn bị và điều phối

**Acceptance Criteria:**
- [ ] Hiển thị calendar dạng Gantt chart theo phòng mổ (trục Y) và thời gian (trục X)
- [ ] Mỗi ca mổ hiển thị: tên bệnh nhân, loại phẫu thuật, phẫu thuật viên, trạng thái
- [ ] Color-coded theo trạng thái: Scheduled (xanh dương), In Progress (xanh lá), Completed (xám), Cancelled (đỏ), Emergency (cam)
- [ ] Filter theo phòng mổ, phẫu thuật viên, chuyên khoa, trạng thái
- [ ] Click vào ca mổ để xem chi tiết nhanh (quick view)
- [ ] Drag-and-drop để đổi giờ/phòng mổ (chỉ với role có quyền)
- [ ] Responsive: hiển thị tốt trên desktop và tablet

### US-15-003: Quản lý trạng thái phòng mổ
**As a** Điều dưỡng trưởng phòng mổ
**I want to** cập nhật trạng thái phòng mổ real-time
**So that** mọi người biết phòng nào đang trống, đang sử dụng, hoặc đang vệ sinh

**Acceptance Criteria:**
- [ ] Board view hiển thị tất cả phòng mổ với trạng thái hiện tại
- [ ] Trạng thái: Available, In Use, Cleaning, Maintenance, Out of Service
- [ ] Khi ca mổ bắt đầu (Patient In), trạng thái tự động chuyển sang In Use
- [ ] Khi ca mổ kết thúc (Patient Out), trạng thái tự động chuyển sang Cleaning
- [ ] Thời gian cleaning có thể cấu hình (mặc định 30 phút), sau đó tự chuyển Available
- [ ] Real-time update qua WebSocket (không cần refresh)

### US-15-004: Đánh giá tiền phẫu
**As a** Bác sĩ gây mê
**I want to** thực hiện đánh giá tiền phẫu trên hệ thống
**So that** tôi xác nhận bệnh nhân đủ điều kiện gây mê và chuẩn bị kế hoạch gây mê phù hợp

**Acceptance Criteria:**
- [ ] Form đánh giá tiền phẫu với các section: tiền sử gây mê, phân loại ASA, Mallampati, đánh giá đường thở, bệnh lý nền, thuốc đang dùng, dị ứng, kết quả xét nghiệm tiền phẫu
- [ ] Tự động load dị ứng và thuốc đang dùng từ hồ sơ bệnh nhân (Module 1)
- [ ] Tự động load kết quả xét nghiệm gần nhất (Module 5)
- [ ] Cảnh báo nếu xét nghiệm tiền phẫu bắt buộc chưa có hoặc quá hạn
- [ ] Cảnh báo nếu bệnh nhân chưa nhịn ăn đúng quy định (NPO status)
- [ ] Kết luận: đủ điều kiện gây mê / cần bổ sung xét nghiệm / chống chỉ định
- [ ] Chữ ký số bác sĩ gây mê

### US-15-005: Thực hiện WHO Surgical Safety Checklist
**As a** Điều dưỡng phòng mổ (Circulating Nurse)
**I want to** hoàn thành WHO Surgical Safety Checklist trên hệ thống
**So that** đảm bảo an toàn bệnh nhân theo tiêu chuẩn quốc tế tại mỗi giai đoạn phẫu thuật

**Acceptance Criteria:**
- [ ] Checklist chia 3 tab rõ ràng: Sign In / Time Out / Sign Out
- [ ] Mỗi item hiển thị: nội dung, người chịu trách nhiệm, checkbox hoàn thành, timestamp tự động
- [ ] **Hard-stop Sign In**: KHÔNG thể ghi nhận Anesthesia Start nếu Sign In chưa hoàn thành 100%
- [ ] **Hard-stop Time Out**: KHÔNG thể ghi nhận Incision time nếu Time Out chưa hoàn thành 100%
- [ ] **Hard-stop Sign Out**: KHÔNG thể ghi nhận Patient Out nếu Sign Out chưa hoàn thành 100%
- [ ] Item "Kiểm đếm dụng cụ đầy đủ" trong Sign Out liên kết với instrument count (US-15-008)
- [ ] Nếu có item không applicable, phải ghi lý do (N/A with reason)
- [ ] In/xuất PDF checklist đã hoàn thành
- [ ] Toàn bộ checklist lưu vào audit trail bất biến
- [ ] Emergency override: trong trường hợp cấp cứu tối khẩn, cho phép override với lý do và phê duyệt của phẫu thuật viên chính (ghi nhận rõ ràng vào audit log)

### US-15-006: Ghi phiếu gây mê
**As a** Bác sĩ gây mê
**I want to** ghi nhận toàn bộ quy trình gây mê theo thời gian thực
**So that** có hồ sơ gây mê đầy đủ cho theo dõi và pháp lý

**Acceptance Criteria:**
- [ ] Chọn loại gây mê: General, Spinal, Epidural, Regional, Local, Sedation, Combined
- [ ] Ghi nhận thuốc gây mê: tên thuốc (từ drug catalog), liều, đường dùng, thời điểm cho
- [ ] Kiểm tra tương tác thuốc gây mê với thuốc đang dùng (liên thông Module 4)
- [ ] Cảnh báo dị ứng thuốc gây mê (liên thông Module 1)
- [ ] Ghi nhận sinh hiệu tự động hoặc thủ công mỗi 5 phút: HR, BP (sys/dia), SpO2, EtCO2, Temperature
- [ ] Biểu đồ sinh hiệu dạng line chart real-time
- [ ] Ghi nhận: intubation (ETT size, grade of view, number of attempts), ventilator settings
- [ ] Ghi nhận dịch truyền (IV fluids): loại, lượng, thời gian
- [ ] Ghi nhận lượng máu mất ước tính (Estimated Blood Loss)
- [ ] Ghi nhận lượng nước tiểu (urine output)
- [ ] Ghi nhận sự cố gây mê nếu có
- [ ] Chữ ký số bác sĩ gây mê khi kết thúc

### US-15-007: Ghi nhận trong mổ
**As a** Phẫu thuật viên
**I want to** ghi nhận chi tiết ca phẫu thuật (intra-operative note)
**So that** có mô tả đầy đủ về kỹ thuật đã thực hiện, phát hiện, và kết quả

**Acceptance Criteria:**
- [ ] Template theo chuyên khoa (có thể tùy chỉnh bởi admin)
- [ ] Các trường bắt buộc: chẩn đoán trước mổ, chẩn đoán sau mổ, tên phẫu thuật, mô tả kỹ thuật, phát hiện (findings)
- [ ] Mã hóa phẫu thuật: ICD-9-CM procedure code hoặc CPT (gợi ý từ catalog)
- [ ] Ghi nhận implant/prosthesis nếu có: tên, nhà sản xuất, model, serial number, lot number
- [ ] Đính kèm hình ảnh trong mổ (upload từ camera/phone)
- [ ] Rich text editor với medical abbreviation macros
- [ ] Chữ ký số phẫu thuật viên chính

### US-15-008: Kiểm đếm dụng cụ phẫu thuật
**As a** Điều dưỡng dụng cụ (Scrub Nurse)
**I want to** kiểm đếm dụng cụ, gạc, kim tại 3 thời điểm trong ca mổ
**So that** đảm bảo không có dụng cụ bị bỏ quên trong cơ thể bệnh nhân

**Acceptance Criteria:**
- [ ] 3 thời điểm kiểm đếm: Initial Count (trước mổ), First Closing Count (trước đóng ổ mổ), Final Count (sau đóng hoàn toàn)
- [ ] Danh sách dụng cụ từ bộ dụng cụ đã chọn (instrument set/tray)
- [ ] Ghi nhận số lượng mỗi loại: instruments, sponges/gauze, needles/sharps, miscellaneous
- [ ] So sánh tự động: Initial Count vs Final Count phải khớp
- [ ] **CRITICAL ALERT**: nếu số đếm KHÔNG khớp -> cảnh báo đỏ, popup bắt buộc xử lý
- [ ] Quy trình khi thiếu: tìm kiếm lại -> chụp X-quang -> ghi nhận sự cố -> thông báo trưởng khoa
- [ ] Không cho phép complete Sign Out khi đếm không khớp (trừ khi có X-quang xác nhận OK)
- [ ] Quét barcode bộ dụng cụ để load danh sách tự động
- [ ] Ghi nhận 2 người đếm (double verification): scrub nurse + circulating nurse

### US-15-009: Ký phiếu đồng ý phẫu thuật
**As a** Phẫu thuật viên
**I want to** tạo và ký phiếu đồng ý phẫu thuật điện tử với bệnh nhân
**So that** tuân thủ pháp luật và đảm bảo bệnh nhân hiểu rõ rủi ro trước khi mổ

**Acceptance Criteria:**
- [ ] Template consent form theo loại phẫu thuật (có thể tùy chỉnh)
- [ ] Nội dung bắt buộc: tên phẫu thuật, lý do, rủi ro và biến chứng có thể, phương án thay thế, quyền từ chối hoặc rút lại đồng ý
- [ ] Hỗ trợ chữ ký số (digital signature) hoặc chữ ký tay trên thiết bị (stylus/touch)
- [ ] 3 chữ ký bắt buộc: bệnh nhân (hoặc người đại diện hợp pháp), phẫu thuật viên, người làm chứng
- [ ] Consent cho gây mê: form riêng, ký bởi bệnh nhân + bác sĩ gây mê
- [ ] Consent cho truyền máu: form riêng nếu applicable
- [ ] Ghi nhận ngày giờ ký, IP address, device info
- [ ] Consent đã ký không thể sửa đổi (immutable)
- [ ] In PDF consent form theo mẫu Bộ Y tế
- [ ] Validation: consent phải ký trước khi bắt đầu WHO Sign In (trừ Emergency)

### US-15-010: Phân công ê-kíp mổ
**As a** Trưởng khoa Ngoại
**I want to** phân công ê-kíp cho từng ca mổ
**So that** mỗi ca mổ có đủ nhân sự với chuyên môn phù hợp

**Acceptance Criteria:**
- [ ] Chọn từng vai trò: Primary Surgeon, Assistant Surgeon(s), Anesthesiologist, Scrub Nurse, Circulating Nurse, Anesthesia Technician
- [ ] Hiển thị lịch trống/bận của từng nhân viên
- [ ] Cảnh báo xung đột: nhân viên đã được phân công ca mổ khác cùng thời gian
- [ ] Kiểm tra chứng chỉ hành nghề: phẫu thuật viên phải có chuyên môn phù hợp loại phẫu thuật
- [ ] Mỗi thành viên nhận notification và phải acknowledge phân công
- [ ] Cho phép thay đổi ê-kíp (với lý do), ghi nhận vào audit log
- [ ] Tối thiểu bắt buộc: 1 Primary Surgeon, 1 Anesthesiologist, 1 Scrub Nurse, 1 Circulating Nurse

### US-15-011: Theo dõi thời gian phẫu thuật
**As a** Điều dưỡng vòng ngoài (Circulating Nurse)
**I want to** ghi nhận timestamp từng giai đoạn ca mổ
**So that** có dữ liệu chính xác cho báo cáo và phân tích hiệu suất phòng mổ

**Acceptance Criteria:**
- [ ] Giao diện timer với các nút: Patient In, Anesthesia Start, Anesthesia Ready, Incision, Procedure End, Anesthesia End, Patient Out
- [ ] Các nút phải nhấn theo thứ tự (sequential enforcement)
- [ ] Hiển thị elapsed time cho mỗi giai đoạn
- [ ] Tính toán tự động: Total OR Time, Anesthesia Time, Surgery Time, Preparation Time
- [ ] Cảnh báo nếu Surgery Time vượt quá estimated duration (configurable buffer: mặc định +30%)
- [ ] Cho phép chỉnh sửa timestamp (với lý do), ghi nhận audit log
- [ ] Hiển thị bộ đếm lớn, dễ đọc trên màn hình trong phòng mổ

### US-15-012: Ghi nhận biến chứng phẫu thuật
**As a** Phẫu thuật viên
**I want to** ghi nhận biến chứng phẫu thuật khi xảy ra
**So that** có dữ liệu theo dõi và cải thiện chất lượng phẫu thuật

**Acceptance Criteria:**
- [ ] Chọn loại biến chứng từ danh mục: hemorrhage, infection, organ injury, adverse drug reaction, cardiac event, respiratory event, death, other
- [ ] Phân loại Clavien-Dindo: Grade I, II, IIIa, IIIb, IVa, IVb, V
- [ ] Ghi nhận thời điểm: intraoperative / early postoperative (<24h) / late postoperative (>24h)
- [ ] Mô tả chi tiết biến chứng (free text)
- [ ] Ghi nhận xử trí đã thực hiện
- [ ] Workflow: ghi nhận -> xác nhận trưởng khoa -> review committee (nếu Grade >= III)
- [ ] Tự động tạo incident report cho Clavien-Dindo Grade >= III
- [ ] Liên kết biến chứng với ca mổ gốc
- [ ] Dashboard thống kê tỷ lệ biến chứng theo phẫu thuật viên, loại phẫu thuật, thời kỳ

### US-15-013: Thanh toán phẫu thuật
**As a** Phòng Tài chính
**I want to** hệ thống tự động tổng hợp chi phí ca mổ
**So that** bệnh nhân nhận hóa đơn chính xác và kịp thời

**Acceptance Criteria:**
- [ ] Tự động tính: phí phẫu thuật (theo mã phẫu thuật + bảng giá), phí gây mê (theo thời gian + loại), phí vật tư tiêu hao (theo số lượng sử dụng), phí implant (nếu có)
- [ ] Liên thông Module 7 (Billing): tạo billing items tự động khi ca mổ kết thúc
- [ ] Hiển thị breakdown chi phí cho bệnh nhân
- [ ] Phân tách phần BHYT và phần tự trả
- [ ] Liên thông Module 13 (Integration): tạo XML dữ liệu phẫu thuật cho cổng BHXH
- [ ] Cho phép chỉnh sửa chi phí (với phê duyệt trưởng khoa)

### US-15-014: Báo cáo kết quả phẫu thuật
**As a** Phẫu thuật viên
**I want to** tạo báo cáo kết quả phẫu thuật (operative report) sau ca mổ
**So that** có hồ sơ phẫu thuật đầy đủ cho lưu trữ và chuyển viện

**Acceptance Criteria:**
- [ ] Template báo cáo theo chuyên khoa
- [ ] Tự động điền từ dữ liệu đã ghi nhận: thông tin bệnh nhân, ê-kíp, timestamps, thuốc, vật tư
- [ ] Phẫu thuật viên bổ sung: mô tả kỹ thuật chi tiết, phát hiện, kết luận
- [ ] Xuất PDF theo mẫu Bộ Y tế
- [ ] Chữ ký số phẫu thuật viên chính
- [ ] Tự động lưu vào bệnh án điện tử (liên thông Module 3)
- [ ] Gửi bản sao cho bác sĩ chuyển viện (nếu applicable)

### US-15-015: Phân tích sử dụng phòng mổ
**As a** Ban Giám đốc / Trưởng khoa
**I want to** xem dashboard phân tích hiệu suất phòng mổ
**So that** tối ưu hóa lịch mổ, giảm thời gian chờ, tăng hiệu quả sử dụng

**Acceptance Criteria:**
- [ ] KPI chính: OR Utilization Rate, Average Turnover Time, Case Cancellation Rate, First Case On-Time Start Rate, Average Surgery Duration vs Estimated
- [ ] Filter: theo phòng mổ, phẫu thuật viên, chuyên khoa, khoảng thời gian
- [ ] Charts: bar chart utilization theo phòng mổ, line chart trend theo tháng, pie chart lý do hủy mổ
- [ ] Drill-down: click vào KPI để xem chi tiết từng ca mổ
- [ ] Export báo cáo ra Excel/PDF
- [ ] So sánh benchmark giữa các phòng mổ / phẫu thuật viên

### US-15-016: Theo dõi hủy mổ
**As a** Trưởng khoa Ngoại
**I want to** ghi nhận và phân tích các ca mổ bị hủy/hoãn
**So that** xác định nguyên nhân và giảm tỷ lệ hủy mổ

**Acceptance Criteria:**
- [ ] Chọn lý do hủy từ danh mục: Patient (bệnh nhân từ chối, tình trạng không cho phép, không nhịn ăn), Surgeon (phẫu thuật viên không có mặt, thay đổi kế hoạch), Facility (phòng mổ hỏng, thiếu thiết bị), Anesthesia (nguy cơ gây mê cao, thiếu bác sĩ gây mê), Admin (thiếu consent, thiếu xét nghiệm, BHYT chưa duyệt)
- [ ] Phê duyệt hủy bởi trưởng khoa (trừ Emergency cancellation)
- [ ] Tự động giải phóng slot phòng mổ
- [ ] Thông báo bệnh nhân và ê-kíp
- [ ] Lịch mổ lại (reschedule) nếu là hoãn, không phải hủy vĩnh viễn
- [ ] Báo cáo tỷ lệ hủy theo nguyên nhân, theo tháng

### US-15-017: Quản lý vật tư phẫu thuật
**As a** Điều dưỡng dụng cụ
**I want to** ghi nhận vật tư tiêu hao sử dụng trong ca mổ
**So that** tồn kho được cập nhật và chi phí được tính chính xác

**Acceptance Criteria:**
- [ ] Quét barcode vật tư hoặc tìm kiếm từ catalog
- [ ] Ghi nhận: tên vật tư, số lượng, lot/batch number, ngày hết hạn
- [ ] Liên thông Module 8 (Inventory): trừ tồn kho tự động
- [ ] Cảnh báo: vật tư gần hết hạn, tồn kho thấp
- [ ] Ghi nhận implant/prosthesis: đầy đủ thông tin truy xuất nguồn gốc
- [ ] Liên thông Module 15 thanh toán: chi phí vật tư tự động tổng hợp
- [ ] Hỗ trợ trả vật tư không sử dụng (return to stock)

### US-15-018: Quản lý phòng hồi sức (PACU)
**As a** Điều dưỡng hồi sức
**I want to** theo dõi bệnh nhân sau mổ trong phòng hồi sức
**So that** đảm bảo bệnh nhân ổn định trước khi chuyển về bệnh phòng

**Acceptance Criteria:**
- [ ] Dashboard phòng hồi sức: tổng giường, giường trống, giường đang dùng
- [ ] Tiếp nhận bệnh nhân từ phòng mổ: structured handoff form (bàn giao từ circulating nurse)
- [ ] Ghi nhận sinh hiệu định kỳ (configurable: mặc định 15 phút)
- [ ] Chấm điểm Aldrete Score tự động từ vital signs + consciousness assessment
- [ ] Cảnh báo: sinh hiệu bất thường (HR, BP, SpO2 ngoài ngưỡng), Aldrete Score < 8
- [ ] Tiêu chí xuất phòng hồi sức: Aldrete Score >= 9, vital signs ổn định trong 30 phút, không buồn nôn/nôn, đau kiểm soát được (pain score <= 4)
- [ ] Xuất phòng: structured handoff form cho điều dưỡng bệnh phòng
- [ ] Liên thông Module 14: cập nhật trạng thái giường, bàn giao ca

### US-15-019: Ghi nhận sau mổ
**As a** Phẫu thuật viên / Bác sĩ gây mê
**I want to** ghi nhận chỉ định hậu phẫu
**So that** điều dưỡng bệnh phòng biết kế hoạch chăm sóc sau mổ

**Acceptance Criteria:**
- [ ] Phẫu thuật viên ghi: chế độ ăn, thuốc giảm đau, kháng sinh, thay băng, rút dẫn lưu, theo dõi đặc biệt, hẹn tái khám
- [ ] Bác sĩ gây mê ghi: tình trạng tỉnh mê, rút nội khí quản, giảm đau hậu phẫu (PCA, epidural...), chống nôn
- [ ] Template hậu phẫu theo loại phẫu thuật
- [ ] Tự động tạo nursing order cho điều dưỡng (liên thông Module 14)
- [ ] Chữ ký số

### US-15-020: Nhật ký phẫu thuật
**As a** Quản trị viên / Trưởng khoa
**I want to** xem nhật ký mọi thao tác trong module phòng mổ
**So that** đảm bảo truy xuất được mọi hoạt động cho mục đích pháp lý và cải tiến chất lượng

**Acceptance Criteria:**
- [ ] Log bất biến (immutable): append-only, không thể xóa/sửa
- [ ] Tìm kiếm theo: ca mổ, bệnh nhân, user, loại action, khoảng thời gian
- [ ] Hiển thị chi tiết: who, what, when, where, old value, new value
- [ ] Export log ra CSV/PDF
- [ ] Retention policy: tối thiểu 15 năm (theo quy định lưu trữ hồ sơ bệnh án)
- [ ] Chỉ role Admin và Audit có quyền truy cập

---

## Business Rules

### Quy tắc an toàn bệnh nhân (Patient Safety Rules)

| ID | Quy tắc | Loại | Mô tả |
|----|---------|------|-------|
| BSR-15-001 | WHO Checklist Mandatory | Hard-stop | Mọi ca phẫu thuật PHẢI hoàn thành WHO Surgical Safety Checklist. Sign In trước gây mê, Time Out trước rạch da, Sign Out trước rời phòng mổ. |
| BSR-15-002 | Consent Before Surgery | Hard-stop | Phiếu đồng ý phẫu thuật PHẢI được ký trước khi bắt đầu Sign In. Ngoại lệ: Emergency case cần phê duyệt bởi Primary Surgeon + ghi nhận audit log. |
| BSR-15-003 | Instrument Count Match | Hard-stop | Số đếm dụng cụ/gạc/kim khi kết thúc PHẢI khớp với số đếm ban đầu. Nếu không khớp, PHẢI chụp X-quang và ghi nhận sự cố. |
| BSR-15-004 | Double Verification Count | Validation | Kiểm đếm dụng cụ PHẢI do 2 người thực hiện độc lập (scrub nurse + circulating nurse). |
| BSR-15-005 | Allergy Check | Warning | Hệ thống PHẢI kiểm tra dị ứng thuốc gây mê trước khi ghi nhận thuốc trong phiếu gây mê. |
| BSR-15-006 | Site Marking Verification | Hard-stop | Vị trí phẫu thuật PHẢI được đánh dấu và xác nhận trong Sign In (cho phẫu thuật có laterality). |
| BSR-15-007 | Pre-op Assessment Required | Validation | Bệnh nhân PHẢI có đánh giá tiền phẫu hoàn thành trước ngày mổ (trừ Emergency). |

### Quy tắc nghiệp vụ (Business Logic Rules)

| ID | Quy tắc | Loại | Mô tả |
|----|---------|------|-------|
| BBR-15-001 | Schedule Conflict Detection | Validation | Hệ thống PHẢI phát hiện xung đột khi cùng phòng mổ, phẫu thuật viên, hoặc bác sĩ gây mê bị trùng giờ. |
| BBR-15-002 | Emergency Override | Exception | Ca Emergency có thể bỏ qua một số validation (consent, pre-op assessment) với điều kiện: ghi nhận lý do, phê duyệt bởi Primary Surgeon, bổ sung ngay khi có thể. |
| BBR-15-003 | Minimum Team Requirement | Validation | Mỗi ca mổ PHẢI có tối thiểu: 1 Primary Surgeon, 1 Anesthesiologist, 1 Scrub Nurse, 1 Circulating Nurse. |
| BBR-15-004 | Surgeon License Check | Validation | Phẫu thuật viên PHẢI có chứng chỉ hành nghề phù hợp với loại phẫu thuật. |
| BBR-15-005 | Timestamp Sequential | Validation | Các mốc thời gian PHẢI theo thứ tự: Patient In < Anesthesia Start < Anesthesia Ready < Incision < Procedure End < Anesthesia End < Patient Out. |
| BBR-15-006 | Surgery Duration Alert | Warning | Cảnh báo khi thời gian mổ thực tế vượt quá 130% thời gian dự kiến. Ngưỡng có thể cấu hình theo tenant. |
| BBR-15-007 | Cancellation Approval | Workflow | Hủy mổ chương trình (Elective) PHẢI được phê duyệt bởi trưởng khoa. |
| BBR-15-008 | Complication Escalation | Workflow | Biến chứng Clavien-Dindo Grade >= III PHẢI được review bởi committee. Grade V (tử vong) PHẢI báo cáo Sở Y tế. |
| BBR-15-009 | PACU Discharge Criteria | Validation | Bệnh nhân chỉ được xuất phòng hồi sức khi Modified Aldrete Score >= 9 VÀ vital signs ổn định >= 30 phút. |
| BBR-15-010 | Implant Traceability | Mandatory | Mọi implant/prosthesis PHẢI ghi nhận: product code, manufacturer, serial number, lot number, expiry date. |
| BBR-15-011 | Multi-tenant Isolation | Security | Dữ liệu phòng mổ của mỗi tenant hoàn toàn cách ly. Phòng mổ, ê-kíp, lịch mổ thuộc scope tenant. |
| BBR-15-012 | Audit Immutability | Security | Mọi audit log PHẢI immutable (append-only). Không có API/endpoint nào cho phép DELETE hoặc UPDATE audit log. |

---

## Data Requirements

### Entities & Relationships

```
┌──────────────────┐     ┌────────────────────┐     ┌──────────────────┐
│  OperatingRoom    │     │   SurgerySchedule   │     │     Patient      │
│──────────────────│     │────────────────────│     │  (from Module 1) │
│ id (PK)          │◄────│ operatingRoomId(FK)│     │──────────────────│
│ tenantId (FK)    │     │ patientId (FK)     │────►│ id (PK)          │
│ name             │     │ tenantId (FK)      │     └──────────────────┘
│ roomType         │     │ scheduledStart     │
│ status           │     │ scheduledEnd       │           ┌─────────────────┐
│ equipment[]      │     │ estimatedDuration  │           │  SurgicalConsent │
│ isActive         │     │ priority           │           │─────────────────│
└──────────────────┘     │ status             │◄──────────│ surgeryId (FK)  │
                         │ procedureCode      │           │ consentType     │
                         │ procedureName      │           │ signedByPatient │
                         │ surgeryType        │           │ signedBySurgeon │
                         └─────────┬──────────┘           │ signedAt        │
                                   │                      │ documentUrl     │
                                   │ 1:N                  └─────────────────┘
                                   ▼
                         ┌────────────────────┐
                         │   SurgeryTeam      │     ┌────────────────────┐
                         │────────────────────│     │    Staff           │
                         │ surgeryId (FK)     │     │  (from Module 10)  │
                         │ staffId (FK)       │────►│────────────────────│
                         │ role               │     │ id (PK)            │
                         │ isPrimary          │     └────────────────────┘
                         │ acknowledgedAt     │
                         └────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│                        SurgeryRecord                                 │
│─────────────────────────────────────────────────────────────────────│
│ id (PK)                                                              │
│ surgeryScheduleId (FK)                                               │
│ tenantId (FK)                                                        │
│ patientInTime, anesthesiaStartTime, anesthesiaReadyTime              │
│ incisionTime, procedureEndTime, anesthesiaEndTime, patientOutTime    │
│ preOpDiagnosis, postOpDiagnosis                                      │
│ procedureDescription, findings                                       │
│ estimatedBloodLoss                                                   │
│ status: IN_PROGRESS | COMPLETED | CANCELLED                         │
└───────────┬──────────────────────────┬───────────────────────────────┘
            │                          │
            │ 1:1                      │ 1:N
            ▼                          ▼
┌─────────────────────┐    ┌────────────────────────┐
│  AnesthesiaRecord   │    │  SurgeryMaterial       │
│─────────────────────│    │────────────────────────│
│ surgeryRecordId(FK) │    │ surgeryRecordId (FK)   │
│ anesthesiaType      │    │ materialType           │
│ asaClass            │    │ itemName               │
│ mallampatiScore     │    │ quantity               │
│ intubationDetails   │    │ lotNumber              │
│ preOpAssessment     │    │ batchNumber            │
│ npoStatus           │    │ expiryDate             │
│ complications       │    │ serialNumber (implant) │
│ signedByDoctor      │    │ manufacturer (implant) │
└─────────────────────┘    │ unitPrice              │
                           └────────────────────────┘

┌─────────────────────┐    ┌────────────────────────┐
│ AnesthesiaDrug      │    │ AnesthesiaVitalSign    │
│─────────────────────│    │────────────────────────│
│ anesthesiaId (FK)   │    │ anesthesiaId (FK)      │
│ drugName            │    │ recordedAt             │
│ dosage              │    │ heartRate              │
│ route               │    │ systolicBP             │
│ administeredAt      │    │ diastolicBP            │
│ administeredBy      │    │ spO2                   │
└─────────────────────┘    │ etCO2                  │
                           │ temperature            │
                           └────────────────────────┘

┌─────────────────────────┐    ┌────────────────────────┐
│  WHOChecklist           │    │  WHOChecklistItem      │
│─────────────────────────│    │────────────────────────│
│ surgeryRecordId (FK)    │    │ checklistId (FK)       │
│ signInCompletedAt       │    │ phase: SIGN_IN |       │
│ timeOutCompletedAt      │    │   TIME_OUT | SIGN_OUT  │
│ signOutCompletedAt      │    │ itemCode               │
│ signInCompletedBy       │    │ itemDescription        │
│ timeOutCompletedBy      │    │ isCompleted            │
│ signOutCompletedBy      │    │ completedAt            │
└─────────────────────────┘    │ completedBy            │
                               │ notApplicable          │
                               │ naReason               │
                               └────────────────────────┘

┌─────────────────────────┐    ┌────────────────────────┐
│  InstrumentCount        │    │  InstrumentCountItem   │
│─────────────────────────│    │────────────────────────│
│ surgeryRecordId (FK)    │    │ countId (FK)           │
│ countPhase: INITIAL |   │    │ instrumentName         │
│   FIRST_CLOSING | FINAL │    │ expectedCount          │
│ countedAt               │    │ actualCount            │
│ countedByNurse1         │    │ category: INSTRUMENT | │
│ countedByNurse2         │    │  SPONGE | NEEDLE | MISC│
│ isMatched               │    │ isDiscrepancy          │
└─────────────────────────┘    └────────────────────────┘

┌─────────────────────────┐    ┌────────────────────────┐
│  SurgeryComplication    │    │  PACURecord            │
│─────────────────────────│    │────────────────────────│
│ surgeryRecordId (FK)    │    │ surgeryRecordId (FK)   │
│ complicationType        │    │ admittedAt             │
│ clavienDindoGrade       │    │ dischargedAt           │
│ detectedAt              │    │ bedNumber              │
│ detectionTiming         │    │ admittedBy             │
│ description             │    │ dischargedBy           │
│ managementDescription   │    │ dischargeDestination   │
│ reportedBy              │    │ aldretScoreOnAdmit     │
│ reviewStatus            │    │ aldreteScoreOnDischarge│
│ reviewedBy              │    └────────────────────────┘
│ incidentReportId        │
└─────────────────────────┘    ┌────────────────────────┐
                               │  PACUVitalSign         │
┌─────────────────────────┐    │────────────────────────│
│  SurgeryCancellation    │    │ pacuRecordId (FK)      │
│─────────────────────────│    │ recordedAt             │
│ surgeryScheduleId (FK)  │    │ heartRate, bp, spO2    │
│ cancelledAt             │    │ temperature            │
│ cancelledBy             │    │ consciousness          │
│ reasonCategory          │    │ painScore              │
│ reasonDetail            │    │ nauseaVomiting         │
│ approvedBy              │    │ aldreteScore           │
│ isRescheduled           │    └────────────────────────┘
│ rescheduledTo           │
└─────────────────────────┘    ┌────────────────────────┐
                               │  SurgeryAuditLog       │
                               │────────────────────────│
                               │ id (PK)                │
                               │ tenantId               │
                               │ surgeryRecordId        │
                               │ userId                 │
                               │ action                 │
                               │ resource               │
                               │ oldValue (JSONB)       │
                               │ newValue (JSONB)       │
                               │ ipAddress              │
                               │ userAgent              │
                               │ createdAt              │
                               └────────────────────────┘
```

### Data Dictionary (Bảng dữ liệu chính)

#### OperatingRoom
| Trường | Kiểu | Bắt buộc | Mô tả |
|--------|------|----------|-------|
| id | UUID | Co | Primary key |
| tenantId | UUID | Co | FK -> Tenant |
| name | VARCHAR(100) | Co | Tên phòng mổ (VD: OR-01, OR-02) |
| roomType | ENUM | Co | GENERAL, CARDIAC, NEURO, ORTHO, ENT, OPHTHALMOLOGY, OB_GYN, EMERGENCY |
| status | ENUM | Co | AVAILABLE, IN_USE, CLEANING, MAINTENANCE, OUT_OF_SERVICE |
| floor | VARCHAR(20) | Khong | Tầng |
| equipment | JSONB | Khong | Danh sách thiết bị trong phòng |
| cleaningDurationMinutes | INT | Co | Thời gian vệ sinh mặc định (phút) |
| isActive | BOOLEAN | Co | Trạng thái hoạt động |
| createdAt | TIMESTAMP | Co | Ngày tạo |
| updatedAt | TIMESTAMP | Co | Ngày cập nhật |

#### SurgerySchedule
| Trường | Kiểu | Bắt buộc | Mô tả |
|--------|------|----------|-------|
| id | UUID | Co | Primary key |
| tenantId | UUID | Co | FK -> Tenant |
| patientId | UUID | Co | FK -> Patient |
| operatingRoomId | UUID | Co | FK -> OperatingRoom |
| encounterId | UUID | Khong | FK -> Encounter (Module 3) |
| scheduledStartTime | TIMESTAMP | Co | Thời gian bắt đầu dự kiến |
| scheduledEndTime | TIMESTAMP | Co | Thời gian kết thúc dự kiến |
| estimatedDurationMinutes | INT | Co | Thời gian mổ dự kiến (phút) |
| priority | ENUM | Co | ELECTIVE, URGENT, EMERGENCY |
| status | ENUM | Co | SCHEDULED, CONFIRMED, IN_PROGRESS, COMPLETED, CANCELLED, POSTPONED |
| procedureCode | VARCHAR(20) | Co | ICD-9-CM / CPT code |
| procedureName | VARCHAR(500) | Co | Tên phẫu thuật |
| laterality | ENUM | Khong | LEFT, RIGHT, BILATERAL, NOT_APPLICABLE |
| preOpDiagnosis | VARCHAR(500) | Co | Chẩn đoán trước mổ |
| icdCode | VARCHAR(20) | Co | ICD-10 code chẩn đoán |
| specialNotes | TEXT | Khong | Ghi chú đặc biệt |
| requestedBy | UUID | Co | FK -> Staff (bác sĩ yêu cầu) |
| createdAt | TIMESTAMP | Co | Ngày tạo |
| updatedAt | TIMESTAMP | Co | Ngày cập nhật |

#### SurgeryRecord
| Trường | Kiểu | Bắt buộc | Mô tả |
|--------|------|----------|-------|
| id | UUID | Co | Primary key |
| tenantId | UUID | Co | FK -> Tenant |
| surgeryScheduleId | UUID | Co | FK -> SurgerySchedule |
| patientInTime | TIMESTAMP | Khong | Bệnh nhân vào phòng mổ |
| anesthesiaStartTime | TIMESTAMP | Khong | Bắt đầu gây mê |
| anesthesiaReadyTime | TIMESTAMP | Khong | Sẵn sàng phẫu thuật |
| incisionTime | TIMESTAMP | Khong | Rạch da |
| procedureEndTime | TIMESTAMP | Khong | Kết thúc phẫu thuật |
| anesthesiaEndTime | TIMESTAMP | Khong | Kết thúc gây mê |
| patientOutTime | TIMESTAMP | Khong | Bệnh nhân rời phòng mổ |
| preOpDiagnosis | VARCHAR(500) | Co | Chẩn đoán trước mổ |
| postOpDiagnosis | VARCHAR(500) | Khong | Chẩn đoán sau mổ |
| procedurePerformed | VARCHAR(500) | Khong | Phẫu thuật đã thực hiện |
| procedureDescription | TEXT | Khong | Mô tả kỹ thuật chi tiết |
| findings | TEXT | Khong | Phát hiện trong mổ |
| estimatedBloodLoss | INT | Khong | Lượng máu mất ước tính (ml) |
| status | ENUM | Co | IN_PROGRESS, COMPLETED, CANCELLED |
| postOpNotes | TEXT | Khong | Ghi chú hậu phẫu |
| postOpOrders | JSONB | Khong | Chỉ định hậu phẫu (structured) |
| signedBySurgeon | UUID | Khong | FK -> Staff (PTV ký) |
| signedAt | TIMESTAMP | Khong | Thời điểm ký |
| createdAt | TIMESTAMP | Co | Ngày tạo |
| updatedAt | TIMESTAMP | Co | Ngày cập nhật |

---

## Workflow / Process Flow

### Workflow tổng thể ca phẫu thuật (End-to-End Surgical Workflow)

```
┌─────────────────────────────────────────────────────────────────────────┐
│                    PHASE 1: LẬP KẾ HOẠCH (PLANNING)                    │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  Bác sĩ chỉ định ──► Xếp lịch mổ ──► Phân công ê-kíp ──► Notification│
│  phẫu thuật          (chọn phòng,       (surgeon, anest,    (email/SMS │
│                       giờ, priority)     nurse)               to team)  │
│                           │                                             │
│                           ▼                                             │
│                    Kiểm tra xung đột                                    │
│                    lịch phòng/ê-kíp                                     │
└─────────────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                 PHASE 2: CHUẨN BỊ TIỀN PHẪU (PRE-OP)                  │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  Đánh giá tiền phẫu ──► Ký consent ──► Kiểm tra tiền phẫu ──► Ready  │
│  (BS gây mê:             (BN + PTV +     (XN đủ? NPO đúng?    for OR  │
│   ASA, Mallampati,        BS gây mê)      Dị ứng? Consent?)           │
│   airway assessment)                                                    │
│         │                                                               │
│         ▼                                                               │
│  Cảnh báo nếu thiếu                                                    │
│  XN tiền phẫu hoặc                                                     │
│  XN quá hạn                                                            │
└─────────────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                   PHASE 3: TRONG MỔ (INTRA-OP)                         │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  Patient In ──► WHO SIGN IN ──► Gây mê ──► WHO TIME OUT ──► Rạch da   │
│  (timestamp)    (10 items,      (phiếu       (7 items,      (Incision  │
│                  HARD-STOP)      gây mê)      HARD-STOP)    timestamp) │
│                                     │                            │      │
│                                     ▼                            ▼      │
│                              Ghi nhận sinh hiệu           Ghi nhận     │
│                              mỗi 5 phút                   trong mổ     │
│                              Thuốc gây mê                 (operative   │
│                              Dịch truyền                   note)       │
│                              EBL                               │       │
│                                                                ▼       │
│                                                      Kiểm đếm dụng cụ │
│                                                      (Initial Count)   │
│                                     │                      │           │
│                                     ▼                      ▼           │
│  Procedure End ◄── Đóng ổ mổ ◄── Kiểm đếm dụng cụ                    │
│  (timestamp)                       (First Closing Count)               │
│       │                                   │                            │
│       ▼                                   ▼                            │
│  Kiểm đếm dụng cụ ──► COUNT MATCH? ──Yes──► WHO SIGN OUT              │
│  (Final Count)              │                (5 items, HARD-STOP)      │
│                             No                      │                  │
│                             │                       ▼                  │
│                             ▼               Anesthesia End             │
│                      X-quang kiểm tra       Patient Out (timestamp)    │
│                      Ghi nhận sự cố                                    │
│                      Thông báo trưởng khoa                             │
└─────────────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                    PHASE 4: HẬU PHẪU (POST-OP)                        │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  Chuyển hồi sức ──► Theo dõi PACU ──► Aldrete >= 9? ──► Chuyển       │
│  (handoff form)      (sinh hiệu          │               bệnh phòng   │
│                       15 phút/lần)        No              (handoff     │
│                       (Aldrete score)     │                form)       │
│                                           ▼                            │
│                                    Tiếp tục theo dõi                   │
│                                    Cảnh báo nếu bất thường             │
│                                                                         │
│  Song song: Ghi nhận sau mổ ──► Báo cáo phẫu thuật ──► Thanh toán    │
│             (post-op note)       (operative report)      (billing)     │
│             (post-op orders)     (PDF + chữ ký số)       (auto calc)  │
└─────────────────────────────────────────────────────────────────────────┘
```

### Workflow ca mổ cấp cứu (Emergency Surgery Override)

```
Emergency Case Identified
         │
         ▼
  Override Mode Activated
  (Primary Surgeon confirms)
         │
         ├──► Consent: Có thể ký sau, ghi nhận lý do vào audit log
         ├──► Pre-op Assessment: Rút gọn (vital signs + airway + allergies only)
         ├──► WHO Sign In: Vẫn BẮT BUỘC (nhưng thực hiện nhanh)
         ├──► WHO Time Out: Vẫn BẮT BUỘC
         ├──► WHO Sign Out: Vẫn BẮT BUỘC
         │
         ▼
  Bổ sung tài liệu thiếu trong 24h sau mổ
  (System tracks outstanding items)
```

---

## Integration Points

### Liên thông với các module nội bộ

| Module liên thông | Điểm tích hợp | Chiều dữ liệu | Mô tả |
|-------------------|----------------|----------------|-------|
| **Module 1: Patient Administration** | Patient demographics, allergies, medical history | Read | Load thông tin bệnh nhân, dị ứng, tiền sử khi tạo lịch mổ và đánh giá tiền phẫu |
| **Module 3: Clinical EMR** | Encounter, SOAP note, diagnosis | Read/Write | Đọc chẩn đoán từ encounter; Ghi operative report vào bệnh án điện tử |
| **Module 4: Prescription & Pharmacy** | Drug catalog, drug interactions, current medications | Read | Kiểm tra tương tác thuốc gây mê với thuốc đang dùng |
| **Module 5: Laboratory** | Lab results (pre-op tests) | Read | Đọc kết quả xét nghiệm tiền phẫu (CBC, PT/INR, ECG...) |
| **Module 6: Imaging** | Imaging results | Read | Xem hình ảnh CĐHA tiền phẫu; Chỉ định X-quang khi thiếu dụng cụ |
| **Module 7: Billing** | Service catalog, invoice, payment | Write | Tạo billing items cho phí phẫu thuật, gây mê, vật tư |
| **Module 8: Inventory** | Medical supplies, instrument sets | Read/Write | Đọc tồn kho vật tư; Trừ tồn kho khi sử dụng trong mổ |
| **Module 10: Administration** | Staff, roles, departments | Read | Load danh sách nhân viên y tế cho phân công ê-kíp |
| **Module 13: Integration** | BHXH XML 4210, FHIR | Write | Gửi dữ liệu phẫu thuật lên cổng BHXH |
| **Module 14: Nursing & Ward** | Bed management, nursing orders, handoff | Write | Chuyển bệnh nhân từ PACU về bệnh phòng; Tạo nursing order hậu phẫu |
| **Module 16: Compliance & Security** | RBAC, audit trail, encryption | Read/Write | Phân quyền truy cập; Ghi audit log bất biến |

### Liên thông với hệ thống bên ngoài

| Hệ thống | Chuẩn giao tiếp | Mô tả |
|-----------|------------------|-------|
| Cổng BHXH | XML 4210 (QĐ 130/QĐ-BYT, QĐ 4750/QĐ-BYT) | Gửi dữ liệu phẫu thuật cho giám định BHYT: mã phẫu thuật, chi phí, vật tư |
| CSDL Quốc gia về BAĐT | QCVN 01:2025/BYT | Gửi dữ liệu hồ sơ phẫu thuật lên CSDL tổng hợp quốc gia |
| Thiết bị monitoring | HL7 v2 ADT/ORU | Nhận sinh hiệu từ patient monitor trong phòng mổ (nếu tích hợp) |
| Hệ thống tiệt trùng (CSSD) | API nội bộ | Kiểm tra trạng thái tiệt trùng bộ dụng cụ |

### Event-Driven Integration (Kafka Topics)

| Topic | Producer | Consumer(s) | Mô tả |
|-------|----------|-------------|-------|
| `surgery.scheduled` | Module 15 | Module 14 (bed prep), Module 8 (supply prep) | Ca mổ đã được lên lịch |
| `surgery.started` | Module 15 | Module 14 (bed status), Module 3 (encounter update) | Ca mổ đã bắt đầu |
| `surgery.completed` | Module 15 | Module 7 (billing), Module 3 (EMR update), Module 14 (bed request) | Ca mổ đã kết thúc |
| `surgery.cancelled` | Module 15 | Module 14 (bed release), Module 8 (supply return) | Ca mổ đã hủy |
| `surgery.complication` | Module 15 | Module 16 (incident report), Module 9 (analytics) | Biến chứng xảy ra |
| `pacu.discharged` | Module 15 | Module 14 (bed assignment) | Bệnh nhân xuất hồi sức |

---

## Compliance & Regulations

### Quy định Việt Nam

| Quy định | Nội dung liên quan | Yêu cầu cụ thể cho Module 15 |
|----------|--------------------|-------------------------------|
| **Luật Khám bệnh, chữa bệnh 2023** (Luật 15/2023/QH15) | Điều 15: Quyền được thông tin; Điều 16: Đồng ý; Điều 69: Hồ sơ bệnh án | Consent phẫu thuật bắt buộc; Hồ sơ phẫu thuật là phần bắt buộc của bệnh án; Chữ ký số hợp lệ trên consent và operative report |
| **Thông tư 13/2025/TT-BYT** | Hướng dẫn triển khai hồ sơ bệnh án điện tử | Phiếu gây mê, biên bản phẫu thuật, phiếu đồng ý phẫu thuật phải lưu trong BAĐT; Chữ ký số theo quy định |
| **QCVN 01:2025/BYT** | Cấu trúc thông điệp dữ liệu trao đổi với CSDL quốc gia về BAĐT | Dữ liệu phẫu thuật phải tuân thủ cấu trúc QCVN khi gửi lên CSDL quốc gia |
| **QĐ 130/QĐ-BYT & QĐ 4750/QĐ-BYT** | Chuẩn dữ liệu đầu ra BHXH | Mã phẫu thuật, chi phí vật tư, thuốc gây mê phải theo đúng format XML 4210 |
| **Nghị định 13/2023/NĐ-CP** (PDPD) | Bảo vệ dữ liệu cá nhân | Dữ liệu phẫu thuật là dữ liệu y tế nhạy cảm; DPIA bắt buộc; Consent xử lý dữ liệu rõ ràng |
| **Nghị định 53/2022/NĐ-CP** | Data localization | Dữ liệu phẫu thuật bệnh nhân Việt Nam phải lưu trên server tại Việt Nam |
| **Nghị định 98/2021/NĐ-CP & NĐ 07/2023/NĐ-CP** | Quản lý trang thiết bị y tế | Implant/prosthesis phải có truy xuất nguồn gốc; Thiết bị phòng mổ phải được cấp phép |

### Chuẩn quốc tế

| Chuẩn | Áp dụng | Chi tiết |
|-------|---------|----------|
| **WHO Surgical Safety Checklist (2nd Edition)** | Bắt buộc | 3 phase (Sign In, Time Out, Sign Out) cho mọi ca phẫu thuật; Có thể bổ sung items theo nhu cầu bệnh viện nhưng không được bỏ items gốc của WHO |
| **HL7 FHIR R4** | Procedure, Encounter, Observation, Consent resources | Mô hình dữ liệu phẫu thuật map với FHIR Procedure resource; Vital signs map với FHIR Observation |
| **ICD-9-CM Procedure Codes / CPT** | Mã hóa phẫu thuật | Mỗi ca phẫu thuật phải có ít nhất 1 procedure code |
| **ICD-10** | Mã hóa chẩn đoán | Chẩn đoán trước mổ và sau mổ mã hóa theo ICD-10 |
| **ASA Physical Status Classification** | Đánh giá tiền phẫu | ASA I-VI cho phân loại nguy cơ gây mê |
| **Clavien-Dindo Classification** | Phân loại biến chứng | Grade I-V cho phân loại mức độ biến chứng phẫu thuật |
| **Modified Aldrete Score** | Đánh giá hồi sức | Tiêu chí xuất phòng hồi sức sau gây mê |
| **HIPAA Security Rule** | Bảo mật dữ liệu | Mã hóa TLS 1.3 in transit, AES-256 at rest; MFA cho truy cập dữ liệu phẫu thuật; Audit trail bất biến |
| **ISO/IEC 27001:2022** | ISMS | Quản lý an toàn thông tin cho dữ liệu phẫu thuật |

### RBAC - Phân quyền truy cập Module 15

| Role | Quyền | Chi tiết |
|------|-------|----------|
| **Surgeon (Phẫu thuật viên)** | Read/Write | Tạo/sửa lịch mổ (ca của mình), ghi operative note, ghi post-op note, ghi complication, ký consent, ký báo cáo. KHÔNG xem ca mổ của phẫu thuật viên khác (trừ khi assigned) |
| **Anesthesiologist (BS Gây mê)** | Read/Write | Ghi đánh giá tiền phẫu, phiếu gây mê, ký consent gây mê. Read lịch mổ assigned. |
| **OR Nurse (ĐD Phòng mổ)** | Read/Write | Thực hiện WHO checklist, instrument count, ghi nhận vật tư, cập nhật trạng thái phòng mổ. |
| **Recovery Nurse (ĐD Hồi sức)** | Read/Write | Ghi nhận PACU vital signs, Aldrete score, discharge. |
| **Department Head (Trưởng khoa)** | Full Read + Approve | Xem tất cả ca mổ trong khoa, phê duyệt hủy mổ, review biến chứng, xem analytics. |
| **Admin** | Configuration | Cấu hình phòng mổ, template, checklist items bổ sung, cleaning time, alert thresholds. |
| **Finance** | Read (billing only) | Xem chi phí phẫu thuật, tạo báo cáo tài chính. KHÔNG xem dữ liệu lâm sàng. |
| **Auditor** | Read-only audit logs | Xem nhật ký phẫu thuật, KHÔNG sửa bất kỳ dữ liệu nào. |

---

## Acceptance Criteria

### Tiêu chí nghiệm thu tổng thể cho Module 15

#### Chức năng cốt lõi (Core Functionality)
- [ ] AC-001: Tạo, sửa, hủy lịch phẫu thuật với phát hiện xung đột tự động
- [ ] AC-002: Hiển thị lịch phòng mổ dạng calendar (Gantt chart) với cập nhật real-time
- [ ] AC-003: Board view trạng thái phòng mổ real-time qua WebSocket
- [ ] AC-004: Form đánh giá tiền phẫu với auto-load dữ liệu từ Module 1, 4, 5
- [ ] AC-005: WHO Surgical Safety Checklist đầy đủ 3 phase với hard-stop enforcement
- [ ] AC-006: Phiếu gây mê với biểu đồ sinh hiệu real-time và drug interaction check
- [ ] AC-007: Ghi nhận trong mổ (intra-operative note) với template theo chuyên khoa
- [ ] AC-008: Ghi nhận sau mổ (post-operative note) với chỉ định hậu phẫu
- [ ] AC-009: Kiểm đếm dụng cụ 3 thời điểm với double verification và hard-stop khi mismatch
- [ ] AC-010: Phiếu đồng ý phẫu thuật điện tử với chữ ký số/tay
- [ ] AC-011: Phân công ê-kíp với kiểm tra xung đột lịch và chứng chỉ hành nghề
- [ ] AC-012: Ghi nhận timestamp tự động cho 7 mốc thời gian phẫu thuật
- [ ] AC-013: Ghi nhận biến chứng với Clavien-Dindo classification
- [ ] AC-014: Tự động tổng hợp chi phí ca mổ và liên thông Module 7 Billing
- [ ] AC-015: Tạo báo cáo kết quả phẫu thuật (operative report) với xuất PDF
- [ ] AC-016: Dashboard OR utilization analytics
- [ ] AC-017: Ghi nhận hủy mổ với workflow phê duyệt
- [ ] AC-018: Ghi nhận vật tư tiêu hao với barcode scan và liên thông Module 8
- [ ] AC-019: Quản lý phòng hồi sức (PACU) với Aldrete Score và discharge criteria
- [ ] AC-020: Nhật ký phẫu thuật bất biến (immutable audit log)

#### An toàn bệnh nhân (Patient Safety)
- [ ] AC-PS-001: WHO Checklist Sign In phải hoàn thành 100% trước khi cho phép ghi nhận Anesthesia Start
- [ ] AC-PS-002: WHO Checklist Time Out phải hoàn thành 100% trước khi cho phép ghi nhận Incision time
- [ ] AC-PS-003: WHO Checklist Sign Out phải hoàn thành 100% trước khi cho phép ghi nhận Patient Out
- [ ] AC-PS-004: Instrument Count mismatch tạo CRITICAL ALERT và block Sign Out completion
- [ ] AC-PS-005: Hệ thống cảnh báo dị ứng thuốc gây mê khi ghi nhận thuốc trong phiếu gây mê
- [ ] AC-PS-006: Consent phẫu thuật phải ký trước khi bắt đầu Sign In (trừ Emergency với override)
- [ ] AC-PS-007: Emergency override phải ghi nhận lý do, phẫu thuật viên phê duyệt, và audit log rõ ràng
- [ ] AC-PS-008: Kiểm đếm dụng cụ bắt buộc double verification bởi 2 điều dưỡng

#### Bảo mật & Tuân thủ (Security & Compliance)
- [ ] AC-SEC-001: Multi-tenant data isolation: dữ liệu phòng mổ hoàn toàn cách ly giữa các tenant
- [ ] AC-SEC-002: RBAC enforcement: mỗi role chỉ truy cập được dữ liệu theo quyền đã định nghĩa
- [ ] AC-SEC-003: Audit log bất biến: không có API nào cho phép DELETE/UPDATE audit log
- [ ] AC-SEC-004: Dữ liệu mã hóa AES-256 at rest, TLS 1.3 in transit
- [ ] AC-SEC-005: Consent form đã ký là immutable (không thể sửa đổi sau khi ký)
- [ ] AC-SEC-006: Chữ ký số trên operative report và consent form tuân thủ Luật Giao dịch điện tử 2023

#### Hiệu suất (Performance)
- [ ] AC-PERF-001: Tải lịch phòng mổ (calendar view) < 2 giây cho 50 ca mổ/ngày
- [ ] AC-PERF-002: Board view trạng thái phòng mổ cập nhật real-time < 500ms qua WebSocket
- [ ] AC-PERF-003: WHO Checklist load và toggle item < 300ms
- [ ] AC-PERF-004: Biểu đồ sinh hiệu gây mê render < 1 giây cho ca mổ 8 tiếng (96 data points)
- [ ] AC-PERF-005: OR utilization dashboard load < 3 giây cho dữ liệu 1 năm
- [ ] AC-PERF-006: Audit log query < 2 giây cho filter 30 ngày

#### Tích hợp (Integration)
- [ ] AC-INT-001: Liên thông Module 1: auto-load patient demographics, allergies, medical history
- [ ] AC-INT-002: Liên thông Module 3: operative report tự động lưu vào bệnh án điện tử
- [ ] AC-INT-003: Liên thông Module 4: drug interaction check hoạt động cho thuốc gây mê
- [ ] AC-INT-004: Liên thông Module 5: auto-load kết quả xét nghiệm tiền phẫu
- [ ] AC-INT-005: Liên thông Module 7: billing items tự động tạo khi ca mổ hoàn thành
- [ ] AC-INT-006: Liên thông Module 8: trừ tồn kho vật tư tự động khi ghi nhận sử dụng
- [ ] AC-INT-007: Liên thông Module 13: gửi dữ liệu phẫu thuật lên cổng BHXH (XML 4210)
- [ ] AC-INT-008: Liên thông Module 14: handoff bệnh nhân từ PACU về bệnh phòng
- [ ] AC-INT-009: Kafka events phát đúng cho surgery.scheduled, surgery.started, surgery.completed, surgery.cancelled, surgery.complication, pacu.discharged

---

## Phụ lục

### A. FHIR Resource Mapping

| Entity trong Module 15 | FHIR R4 Resource | Ghi chú |
|-------------------------|-------------------|---------|
| SurgerySchedule | ServiceRequest (intent: order) | Category: surgical-procedure |
| SurgeryRecord | Procedure | Status: in-progress / completed |
| AnesthesiaRecord | Procedure (sub-procedure) | Category: anesthesia |
| AnesthesiaDrug | MedicationAdministration | Context: surgery encounter |
| AnesthesiaVitalSign | Observation | Category: vital-signs |
| WHOChecklist | Questionnaire + QuestionnaireResponse | Pre-defined questionnaire |
| SurgicalConsent | Consent | Category: treatment |
| SurgeryTeam | PractitionerRole + CareTeam | Role mapping |
| SurgeryComplication | AdverseEvent | Linked to Procedure |
| SurgeryMaterial | Device (implant) / SupplyDelivery (consumable) | UDI tracking for implants |
| PACURecord | Encounter (sub-encounter) | Class: PACU |
| InstrumentCount | Observation (custom profile) | Custom code system |

### B. Glossary (Thuật ngữ)

| Thuật ngữ | Tiếng Việt | Mô tả |
|-----------|------------|-------|
| ASA Classification | Phân loại ASA | Hệ thống phân loại sức khỏe bệnh nhân trước gây mê (I-VI) |
| Aldrete Score | Điểm Aldrete | Thang điểm đánh giá phục hồi sau gây mê (0-10) |
| Clavien-Dindo | Phân loại Clavien-Dindo | Hệ thống phân loại biến chứng phẫu thuật (Grade I-V) |
| CSSD | Trung tâm tiệt trùng | Central Sterile Supply Department |
| EBL | Lượng máu mất ước tính | Estimated Blood Loss |
| ETT | Ống nội khí quản | Endotracheal Tube |
| Mallampati Score | Điểm Mallampati | Đánh giá đường thở khó (Class I-IV) |
| NPO | Nhịn ăn trước mổ | Nil Per Os (nothing by mouth) |
| OR | Phòng mổ | Operating Room |
| PACU | Phòng hồi sức sau mổ | Post-Anesthesia Care Unit |
| Scrub Nurse | Điều dưỡng dụng cụ | Điều dưỡng vô trùng trong phòng mổ |
| Circulating Nurse | Điều dưỡng vòng ngoài | Điều dưỡng hỗ trợ bên ngoài vùng vô trùng |
| Turnover Time | Thời gian chuyển ca | Thời gian từ Patient Out ca trước đến Patient In ca sau |
| Site Marking | Đánh dấu vị trí mổ | Đánh dấu trên cơ thể bệnh nhân vị trí sẽ phẫu thuật |

### C. Assumptions & Risks

#### Assumptions (Giả định)
1. Bệnh viện đã có thiết bị (tablet/PC) trong phòng mổ để nhân viên nhập liệu
2. Bệnh viện đã có hệ thống chữ ký số hợp lệ theo Luật Giao dịch điện tử 2023
3. Module 1 (Patient), Module 3 (Clinical EMR), Module 4 (Pharmacy), Module 7 (Billing), Module 8 (Inventory) đã được triển khai trước Module 15
4. Danh mục ICD-9-CM/CPT procedure codes và bảng giá dịch vụ phẫu thuật đã được cấu hình trong hệ thống
5. Kết nối mạng trong phòng mổ ổn định (có offline fallback cho WHO checklist)

#### Risks (Rủi ro)
| # | Rủi ro | Tác động | Xác suất | Giải pháp |
|---|--------|----------|----------|-----------|
| 1 | Mạng trong phòng mổ mất kết nối giữa ca mổ | Cao | Trung bình | Offline mode cho WHO checklist và vital signs charting; Sync khi có mạng lại |
| 2 | Nhân viên y tế kháng cự chuyển đổi từ giấy sang điện tử | Cao | Cao | Training plan chi tiết; UI đơn giản, tối thiểu click; Voice input cho operative note |
| 3 | Tích hợp với patient monitor (vital signs auto-capture) phức tạp | Trung bình | Cao | Phase 1: manual input; Phase 2: HL7 integration với patient monitor |
| 4 | WHO Checklist hard-stop gây delay trong ca cấp cứu | Cao | Thấp | Emergency override workflow rõ ràng; Checklist tối giản cho Emergency |
| 5 | Instrument count bằng barcode/RFID đòi hỏi đầu tư phần cứng | Trung bình | Trung bình | Phase 1: manual count trên hệ thống; Phase 2: barcode/RFID integration |

### D. Dependencies (Phụ thuộc)

```
Module 15 (Operating Room & Surgery)
    │
    ├── DEPENDS ON (phải có trước):
    │   ├── Module 1: Patient Administration (patient data)
    │   ├── Module 3: Clinical EMR (encounter, diagnosis)
    │   ├── Module 4: Prescription & Pharmacy (drug catalog, interaction check)
    │   ├── Module 7: Billing (service catalog, invoicing)
    │   ├── Module 8: Inventory (medical supplies)
    │   ├── Module 10: Administration (staff, roles, departments)
    │   └── Module 16: Compliance & Security (RBAC, audit, encryption)
    │
    ├── INTEGRATES WITH (song song):
    │   ├── Module 5: Laboratory (pre-op lab results)
    │   ├── Module 6: Imaging (pre-op imaging, intra-op X-ray)
    │   ├── Module 13: Integration (BHXH, FHIR)
    │   └── Module 14: Nursing & Ward (bed management, handoff)
    │
    └── CONSUMED BY (module khác đọc):
        └── Module 9: Reporting & Analytics (OR utilization KPIs)
```
