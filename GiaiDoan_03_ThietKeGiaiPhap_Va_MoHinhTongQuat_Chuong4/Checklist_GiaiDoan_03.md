# CHECKLIST GIAI ĐOẠN 3: THIẾT KẾ GIẢI PHÁP ĐỀ XUẤT & MÔ HÌNH TỔNG QUÁT (CHƯƠNG 4 – CẬP NHẬT THEO BÁO CÁO TUẦN 3)

**Trạng thái:** ✅ **ĐÃ HOÀN THÀNH & CẬP NHẬT THEO BÁO CÁO TUẦN 3 (100%)**

## Các file sản phẩm trong thư mục này:
1. [01_Chuong4_GiaiPhapDeXuat.md](./01_Chuong4_GiaiPhapDeXuat.md): Nội dung chính thức **Chương 4. Giải pháp đề xuất** (`Hình 4-1` đến `Hình 4-4`, `Bảng 4-1`, `Bảng 4-2`) bám sát 100% Báo cáo Công việc Tuần 3.

---

## Chi tiết các hạng mục đã hoàn thành (theo Báo cáo Tuần 3):
- [x] **Viết mục `4.1 Kiến trúc tổng thể` (`Hình 4-1` & `Bảng 4-1`) kết nối 04 Actors với 06 Module nghiệp vụ và CSDL:**
  - [x] `4.1.1 Module M1 (Chức năng 2 – BM-02, BM-03, BM-04)`: Thiết lập và Quản lý Danh mục Khóa học (`KH-ENG` mốc `450+`/`650+` & `KH-THCB`), Khung Bài học chuẩn (`Buổi 1..N`), Phòng học cố định (`PHONG_LT` / `PHONG_MAY`), Ca học cố định (`Thứ 2-4-6` / `3-5-7`) & Hồ sơ Giảng viên.
  - [x] `4.1.2 Module M2 (Chức năng 1 – BM-01)`: Người quan tâm / Học viên để lại thông tin đăng ký tư vấn & câu hỏi – Nhân viên Giáo vụ liên lạc lại trực tiếp qua Zalo / Messenger / SĐT (`Chờ liên lạc` $\rightarrow$ `Đã liên lạc`).
  - [x] `4.1.3 Module M3 (Chức năng 3 – BM-03, BM-04)`: Mở Lớp học mới với Phòng học cố định, Ca học cố định & Giảng viên cố định (Kiểm tra 04 ràng buộc: Loại phòng `PHONG_MAY`, `Sĩ số tối đa <= Sức chứa`, Chống trùng Phòng cố định cùng Ca, Đúng Tổ chuyên môn & Chống trùng Giảng viên cùng Ca; tự động tính Ngày kết thúc).
  - [x] `4.1.4 Module M4 (Chức năng 4 – BM-05)`: Quản lý Hồ sơ Học viên & Ghi danh Xếp lớp chính thức (Kiểm tra 03 ràng buộc: Lớp còn chỗ trống `Sĩ số hiện tại < Sĩ số tối đa`, Không ghi danh trùng lặp, Không trùng Ca học cố định với lớp khác đang học).
  - [x] `4.1.5 Module M5 (Chức năng 5, 6, 7 – BM-02, BM-06)`: Quản lý Bài học & Đăng tải Tài liệu theo từng buổi học; Giao bài tập rèn luyện & Học viên nộp bài trực tuyến (`Đúng hạn` / `Trễ hạn` / `Quá hạn`); Giảng viên chấm bài & Ghi nhận xét sửa bài chi tiết (`nhanxet_gv`).
  - [x] `4.1.6 Module M6 (Mục I.3: 03 Chức năng Thống kê – BM-07)`: Thống kê Phiếu đăng ký tư vấn; Thống kê Tình hình mở lớp, sĩ số, tỷ lệ lấp đầy & sử dụng phòng/ca cố định; Thống kê Tình trạng nộp bài tập rèn luyện theo lớp.
- [x] **Viết mục `4.2 Giải pháp công nghệ` (`Bảng 4-2` & `Hình 4-2`):** Kiến trúc Web Client – Server xoay quanh thực thể trung tâm `LOPHOC`.
- [x] **Viết mục `4.3 Sơ đồ chức năng (BFD)` (`Hình 4-3`):** Sơ đồ phân rã chức năng hình cây gồm 6 nhánh lớn bao quát đầy đủ 7 chức năng xử lý và 3 chức năng thống kê của Báo cáo Tuần 3.
- [x] **Viết mục `4.4 Sơ đồ Use-case tổng quát` (`Hình 4-4`):** Sơ đồ Use-case tổng quát với 04 Actors và 10 Use-case chính (`UC01` $\rightarrow$ `UC10`) kèm thuyết minh kịch bản.
