# Checklist Giai đoạn 7: Lập trình Xử lý 07 Chức năng Nghiệp vụ & 03 Chức năng Thống kê (Backend / Business Logic)

*(Cập nhật đồng bộ với **16 bảng CSDL chuẩn 1NF–3NF**, **15 Quy tắc nghiệp vụ `BR01` $\rightarrow$ `BR15`** và **07 Biểu mẫu `BM-01` $\rightarrow$ `BM-07`**)*

- [x] **Chức năng 1 – Khách Đăng ký Tư vấn & Giáo vụ Liên lạc lại (`BM-01` – [consultationService.ts](../webapp/src/services/consultationService.ts)):**
  - [x] `submitConsultationRequest`: Kiểm tra `BR11` (`hoten` không rỗng & `CHECK >= 1 kênh` trong `sodienthoai`, `email`, `facebook_zalo`), tự sinh phiếu `TV-2026-xxx` ở trạng thái `Chờ liên lạc`.
  - [x] `filterConsultations` & `markConsultationContacted`: Lọc phiếu theo trạng thái/khóa/giai đoạn, lưu `kenh_lienlac` (`Zalo`, `Facebook`, `SĐT`, `Email`), `ghichu_tuvan`, `manv_giaovu`, `ngaylienlac` và chuyển sang `Đã liên lạc`.
  - [x] `convertConsultationToStudent`: Chuyển đổi 1 chạm phiếu tư vấn sang hồ sơ `HOCVIEN` (`mahv_chuyendoi`) kèm tự động sinh tài khoản `NGUOIDUNG` (`mand` `UNIQUE`).
- [x] **Chức năng 2 – Quản lý Danh mục Đào tạo & Tài khoản (`BM-02`, `BM-03`, `BM-04` – [catalogService.ts](../webapp/src/services/catalogService.ts)):**
  - [x] `updateStageOrTrack`: Kiểm tra `BR01` (duy trì đúng 02 khóa `KH-ENG`, `KH-THCB` và các giai đoạn/lộ trình `GD-ENG-450`, `GD-ENG-650`, `LT-THCB`).
  - [x] `saveSyllabusLessonWithMaterials`: Kiểm tra `BR02` (`1 <= buoithu <= sobuoi`), lưu `KHUNG_BAIHOC` và đính kèm nhiều tệp học liệu gốc vào `TAILIEU_BAIHOC` (Exclusive Arc: `makhung != null, mabaihoc == null`).
  - [x] `saveFixedRoom`, `saveFixedShift`, `createTeacherWithAccount`, `createSystemUserAccount`, `toggleUserAccountStatus`.
- [x] **Chức năng 3 – Mở Lớp học Cố định & Kiểm tra 4 Ràng buộc Tự động (`BM-03`, `BM-04` – [classService.ts](../webapp/src/services/classService.ts)):**
  - [x] `calculateSessionDates` & `calculateExpectedEndDate`: Tự động tính ngày học từng buổi `1..N` và `ngayketthuc` dự kiến theo `cacthu` (`2-4-6` / `3-5-7`), cho phép chỉnh tay nếu trùng lễ (`BR03`).
  - [x] `validateOpenClass` & `createFixedClass`: Kiểm tra đủ **04 bước Validation (`BR04` $\rightarrow$ `BR07`)**, lưu `LOPHOC`, tự động sao chép `KHUNG_BAIHOC` $\rightarrow$ `BAIHOC_LOP` và nhân bản liên kết `TAILIEU_BAIHOC`.
  - [x] `updateClassStatus`: Quản lý vòng đời 04 trạng thái lớp (`Đang tuyển sinh`, `Đang học`, `Đã kết thúc`, `Đã hủy`).
- [x] **Chức năng 4 – Ghi danh xếp Học viên vào Lớp học & Kiểm tra 3 Ràng buộc (`BM-05` – [enrollmentService.ts](../webapp/src/services/enrollmentService.ts)):**
  - [x] `checkDuplicateStudentPhone` & `createStudentProfile`: Bắt buộc `sodienthoai` `NOT NULL`, cảnh báo nếu trùng SĐT (`BR08`), tự động cấp tài khoản `NGUOIDUNG`.
  - [x] `validateEnrollment` & `enrollStudent`: Kiểm tra đủ **03 bước Validation (`BR08` $\rightarrow$ `BR10`)**, lập phiếu `GHIDANH` (`GD-2026-xxxx`) và tăng `siso_hientai + 1`.
  - [x] `updateEnrollmentStatus`: Tự động trừ `siso_hientai - 1` khi chuyển từ `Đang học` sang `Bảo lưu` hoặc `Đã hủy`.
- [x] **Chức năng 5, 6, 7 – Bài học, Đa file Tài liệu, Giao – Nộp/Nộp lại Bài tập & Nhận xét Sửa bài (`BM-02`, `BM-06` – [lmsService.ts](../webapp/src/services/lmsService.ts)):**
  - [x] `updateClassLessonAndAddMaterials`: Cập nhật `BAIHOC_LOP` và đính kèm nhiều tệp vào `TAILIEU_BAIHOC` (`makhung = null, mabaihoc = PK`).
  - [x] `createAssignment`: Tạo `BAITAP` nối trực tiếp `mabaihoc` $\rightarrow$ `BAIHOC_LOP` (chuẩn 3NF).
  - [x] `submitOrResubmitAssignment`: Cho phép nộp lại/ghi đè file khi `nhanxet_gv === null`, khóa nộp lại khi đã chấm (`BR14`), tự động gắn `Đúng hạn` / `Trễ hạn` (`BR13`).
  - [x] `getAssignmentRosterWithDynamicStatus` & `saveTeacherFeedback`: Tính động `Quá hạn` qua `GHIDANH LEFT JOIN BAINOP_HV` và lưu `nhanxet_gv` chi tiết.
- [x] **Mục I.3 – 03 Chức năng Thống kê Đào tạo (`BM-07` – [reportService.ts](../webapp/src/services/reportService.ts)):**
  - [x] `getConsultationStatistics`, `getClassAndRoomOccupancyStatistics`, `getAssignmentStatisticsByClass` áp dụng chính xác công thức `BR15`.
