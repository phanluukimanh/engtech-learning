# Checklist Giai đoạn 8: Xây dựng Giao diện Người dùng Trực quan (Frontend UI – Màn hình Input & Output)

*(Cập nhật đồng bộ với Chương 12 trong `BaoCao_DoAn_PTTKHTTT_2026.md`: `Input F1..F8`, `Output R1..R7` khớp `BM-01..BM-07`, Menu 04 vai trò `Hình 12-1`)*

### 8.1. Khung giao diện chung & Tiện ích Demo ([App.tsx](../webapp/src/App.tsx))
- [x] Xây dựng **Sidebar Menu** theo `Hình 12-1` tự động làm nổi bật chức năng theo **04 vai trò** đang đăng nhập và cho phép duyệt toàn bộ 06 phân hệ + tra cứu 16 bảng CSDL.
- [x] Xây dựng **Thanh chuyển đổi nhanh 04 Vai trò (Quick Role Switcher)** trên Header (`Nhân viên Giáo vụ` | `Giảng viên` | `Học viên / Người quan tâm` | `Quản trị viên / Quản lý Trung tâm`).
- [x] Xây dựng nút **Khôi phục Dữ liệu Mẫu (Reset Seed Data)** khôi phục tức thì 16 bảng CSDL chuẩn 1NF–3NF.

### 8.2. Các màn hình Nhập liệu (`Input F1 -> F8`) & Biểu mẫu Đầu ra (`Output R1 -> R7` khớp `BM-01 -> BM-07`)
- [x] **`BM-01` (`Input F2, F3` & `Output R1` – [ConsultationPage.tsx](../webapp/src/pages/ConsultationPage.tsx)):**
  - Màn hình Khách truy cập Web gửi Phiếu Đăng ký Tư vấn (kiểm tra trực tiếp `BR11: CHECK >= 1 kênh` SĐT / Email / FB-Zalo).
  - Màn hình Nhân viên Giáo vụ lọc phiếu `Chờ liên lạc`, chọn `kenh_lienlac` (`Zalo`, `Facebook`, `SĐT`, `Email`), nhập `ghichu_tuvan`, xác nhận `Đã liên lạc` và **Chuyển đổi 1 chạm thành Hồ sơ Học viên (`mahv_chuyendoi`)**.
- [x] **`BM-02`, `BM-03`, `BM-04` (`Input F1, F4` & `Output R2` – [CatalogPage.tsx](../webapp/src/pages/CatalogPage.tsx)):**
  - Quản lý đúng 02 Khóa học (`KH-ENG`, `KH-THCB`), 03 Giai đoạn / Lộ trình (`GD-ENG-450`, `GD-ENG-650`, `LT-THCB`), Khung Bài học chuẩn `Buổi 1..N` kèm **đính kèm đa file học liệu gốc vào `TAILIEU_BAIHOC`** (Exclusive Arc chuẩn 1NF).
  - Quản lý Phòng học cố định (`PHONG_LT` / `PHONG_MAY`), Ca học cố định (`2-4-6` / `3-5-7`), Hồ sơ Giảng viên theo tổ chuyên môn (`mand` UNIQUE FK) và Tài khoản phân quyền 04 vai trò (`NGUOIDUNG`).
- [x] **`BM-03` & `BM-04` (`Input F5` & `Output R3, R4` – [OpenClassPage.tsx](../webapp/src/pages/OpenClassPage.tsx)):**
  - Màn hình Mở Lớp học cố định kèm **Hộp kiểm tra trực quan 04 bước Validation theo thời gian thực (`BR04..BR07`)**, các nút nạp nhanh kịch bản lỗi/hợp lệ, tự động suy diễn `Ngày kết thúc` (`BR03`) và sao chép Khung Bài học + Tài liệu `1..N`.
- [x] **`BM-05` (`Input F6` & `Output R5` – [EnrollmentPage.tsx](../webapp/src/pages/EnrollmentPage.tsx)):**
  - Màn hình Tạo hồ sơ Học viên (`sodienthoai` bắt buộc + cảnh báo trùng SĐT trên UI), Ghi danh Xếp lớp kèm **Hộp kiểm tra trực quan 03 bước Validation (`BR08..BR10`)**, xuất **Phiếu Đăng ký Ghi danh Xếp lớp (`BM-05`)** và cập nhật `Bảo lưu` / `Đã hủy` tự động `-1` sĩ số.
- [x] **`BM-02` & `BM-06` (`Input F7, F8` & `Output R6` – [LmsPage.tsx](../webapp/src/pages/LmsPage.tsx)):**
  - Không gian Học tập Lớp học LMS: Xem bài học `BAIHOC_LOP` & tải đa file học liệu `TAILIEU_BAIHOC`; Giảng viên đăng thêm đa file & giao `BAITAP` gắn `mabaihoc`; Học viên nộp / **nộp lại file bài làm khi `nhanxet_gv === null`**; tự động phân loại `Đúng hạn` / `Trễ hạn`, tính động **`Quá hạn`** (`GHIDANH LEFT JOIN BAINOP_HV`) và Giảng viên ghi nhận xét sửa bài chi tiết (`nhanxet_gv`).
- [x] **`BM-07` (`Output R7` – [ReportsPage.tsx](../webapp/src/pages/ReportsPage.tsx)):**
  - Dashboard & Bộ 03 Báo cáo Thống kê Đào tạo tự động: (1) Thống kê Tư vấn & tỷ lệ chuyển đổi; (2) Thống kê Mở lớp, chỗ trống, tỷ lệ lấp đầy `%` & Ma trận Phòng $\times$ Ca cố định; (3) Thống kê Tình hình nộp bài tập theo lớp.
