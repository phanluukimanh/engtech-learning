# Hướng dẫn Chạy Ứng dụng EngTech Learning & Kết nối MySQL WampServer (`phpMyAdmin`)

* **Hệ thống:** EngTech Learning – Hệ thống Quản lý Đào tạo và Hỗ trợ Học tập cho Trung tâm Ngoại ngữ & Tin học Văn phòng
* **Cơ sở dữ liệu:** 16 bảng chuẩn 1NF–3NF trên **MySQL / MariaDB (WampServer)** (`engtech_learning`)

---

### 1. Khởi động WampServer & Ứng dụng Web

#### Bước 1: Bật WampServer
1. Khởi động **WampServer** trên máy tính Windows (đợi biểu tượng chữ **W** ở góc dưới bên phải màn hình chuyển sang **màu xanh lá**).
2. Mở trình duyệt truy cập **http://localhost/phpmyadmin** (đăng nhập `root`, mật khẩu để trống) để kiểm tra Database **`engtech_learning`** gồm 16 bảng đã được khởi tạo sẵn.

#### Bước 2: Chạy ứng dụng Web EngTech Learning
* **Cách 1 (1-Click):** Nhấp đúp chuột vào tệp **[Chay_Ung_Dung_Web.bat](../Chay_Ung_Dung_Web.bat)** tại thư mục gốc `d:\11.Thực Tập Chuyên Nganh`.
* **Cách 2 (Terminal VS Code / PowerShell):**
  ```powershell
  cd "d:\11.Thực Tập Chuyên Nganh\webapp"
  npm run dev
  ```
* Truy cập ứng dụng tại địa chỉ: **http://localhost:5173**

---

### 2. Danh sách Tài khoản Đăng nhập trên MySQL (`Bảng NGUOIDUNG` – Mật khẩu: `123456`)

| Chức vụ (`vaitro`) | Tên đăng nhập | Mật khẩu | Hồ sơ cá nhân liên kết (`mand` UNIQUE FK) |
| :--- | :--- | :--- | :--- |
| **Nhân viên Giáo vụ** (`GIAO_VU`) | `giaovu.mai`<br>`giaovu.lan` | `123456` | `NV01` – Cô Trần Thị Mai<br>`NV02` – Cô Phạm Ngọc Lan |
| **Giảng viên** (`GIANG_VIEN`) | `gv.hung`<br>`gv.thao`<br>`gv.tuan` | `123456` | `GV001` – ThS. Nguyễn Văn Hùng (Tiếng Anh TOEIC)<br>`GV002` – Cô Lê Thị Thanh Thảo (Tiếng Anh TOEIC)<br>`GV003` – ThS. Trần Minh Tuấn (Tin học Văn phòng) |
| **Học viên** (`HOC_VIEN`) | `hv.minhanh`<br>`hv.quockhanh`<br>`hv.hoangnam`<br>`hv.thanhha` | `123456` | `HV001` – Trần Ngọc Minh Anh<br>`HV002` – Phạm Quốc Khánh<br>`HV015` – Lê Hoàng Nam<br>`HV016` – Nguyễn Thị Thanh Hà |
| **Quản trị viên** (`QUAN_TRI`) | `admin` | `123456` | `ND-ADMIN` – Quản trị Hệ thống & CSDL MySQL |

---

### 3. Trình tự Thao tác Demo Thực tế từ Trang chủ đến các Cổng Chức vụ

1. **Trang chủ EngTech Learning (`http://localhost:5173`):**
   * Trình bày giao diện trang chủ trung tâm đào tạo: **Khóa học nổi bật**, **Lộ trình học theo từng buổi**, **Lịch khai giảng & thanh tiến độ chỗ trống**, **Đội ngũ Giảng viên**, **Form Đăng ký Tư vấn miễn phí** và **Tra cứu trạng thái tư vấn**.
   * Điền thử 1 phiếu đăng ký tư vấn trên Trang chủ $\rightarrow$ Dữ liệu lưu trực tiếp vào bảng `DANGKY_TUVAN` trong MySQL (`http://localhost/phpmyadmin`).
2. **Đăng nhập Cổng Nhân viên Giáo vụ (`giaovu.mai` / `123456`):**
   * Nhấn nút **"Đăng nhập"** ở góc trên bên phải Trang chủ, nhập `giaovu.mai` / `123456`.
   * **Tiếp nhận & Liên hệ Tư vấn:** Xem phiếu khách vừa gửi từ Trang chủ, chọn kênh liên hệ `Zalo`, nhập kết quả tư vấn, cập nhật `Đã liên lạc` và bấm **Chuyển thành Học viên** (tự động sinh hồ sơ `HOCVIEN` + tài khoản `NGUOIDUNG` trong MySQL).
   * **Mở Lớp học & Phân bổ Phòng – Ca:** Kiểm tra 4 ràng buộc tự động (Loại phòng máy cho lớp Tin học, Sức chứa phòng $\le 25$, Chống trùng Phòng + Ca, Chống trùng Giảng viên + Ca) và tự động khởi tạo danh sách buổi học `BAIHOC_LOP`.
   * **Ghi danh Xếp lớp:** Kiểm tra 3 ràng buộc tự động (Chỗ trống, Chống ghi danh trùng lớp, Chống trùng Ca học cố định), xuất Phiếu Ghi danh và tự động tăng/giảm sĩ số lớp khi đăng ký hoặc bảo lưu.
3. **Đăng nhập Cổng Giảng viên (`gv.hung` hoặc `gv.tuan` / `123456`):**
   * Xem các lớp mình phụ trách, đăng tải nhiều tệp tài liệu học tập (`.mp3`, `.pdf`, `.pptx`, `.xlsx`) cho từng buổi học, giao bài tập mới và chấm nhận xét sửa bài chi tiết (`nhanxet_gv`).
4. **Đăng nhập Cổng Học viên (`hv.minhanh` / `123456`):**
   * Xem thời khóa biểu cố định, tải tài liệu từng buổi học, nộp/nộp lại bài tập trực tuyến (khi giảng viên chưa chấm) và đọc lời nhận xét sửa bài chi tiết của giảng viên.
5. **Đăng nhập Cổng Quản trị (`admin` / `123456`):**
   * Xem 03 báo cáo thống kê đào tạo tổng hợp và quản lý kết nối trực tiếp 16 bảng CSDL trên **MySQL WampServer (`phpMyAdmin`)**.
