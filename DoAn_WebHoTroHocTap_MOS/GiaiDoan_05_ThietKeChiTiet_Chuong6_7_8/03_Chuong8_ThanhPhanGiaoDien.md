# CHƯƠNG 8. THÀNH PHẦN GIAO DIỆN

Hệ thống giao diện của **Website Hỗ trợ Học tập Tin học Văn phòng Chuẩn MOS** được thiết kế tinh gọn, trực quan, chia thành **01 cổng đăng nhập tập trung** và **03 không gian làm việc chuyên biệt** tương ứng với 03 tác nhân (`Quản trị viên`, `Giảng viên`, `Học viên`).

---

## 8.1. Màn hình Cổng Đăng nhập tập trung (`LoginPage`)
* **Đối tượng sử dụng:** Toàn bộ 03 vai trò (`Học viên`, `Giảng viên`, `Quản trị viên`).
* **Bố cục & Thành phần:**
  * Khung đăng nhập trung tâm gồm ô nhập *Email cá nhân / Mã định danh (`HVxxx`, `GVxxx`, `NVxxx`)* và ô *Mật khẩu* (có nút ẩn/hiện mật khẩu).
  * Không có nút đăng ký tự do bên ngoài để đảm bảo chỉ học viên thuộc các lớp MOS của trung tâm mới có quyền truy cập kho đề và tập tin thực hành.
* **Xử lý:** Đối chiếu mật khẩu băm `SHA-256` qua `/api/auth/login` và tự động điều hướng người dùng vào đúng không gian làm việc theo cột `vaitro` trong bảng `NGUOIDUNG`.

---

## 8.2. Hệ thống màn hình dành cho Quản trị viên (`QUAN_TRI`)
1. **Màn hình Quản lý Danh mục Môn học MOS (`CatalogPage`):**
   * Hiển thị danh sách 03 môn học chuẩn MOS (`MOS Word`, `MOS Excel`, `MOS PowerPoint`), phiên bản Office áp dụng (`Office 2019/365`), số buổi học và nút thêm/sửa hoặc chuyển trạng thái *Ngưng áp dụng* (Soft Delete).
2. **Màn hình Quản lý Lớp học & Xếp Học viên vào lớp (`Class & Enrollment Management`):**
   * Cho phép tạo lớp học mới theo môn MOS, chọn Giảng viên phụ trách và tự động sinh danh sách buổi học `Buổi 1..N`.
   * Cho phép thêm hồ sơ Học viên (`HOCVIEN` kèm tự động tạo tài khoản `NGUOIDUNG`) và xếp vào lớp (kiểm tra `siso_hientai < siso_toida` và không trùng trong cùng lớp).
3. **Màn hình Quản lý Tài khoản & Giám sát 10 Bảng CSDL (`AdminDatabasePage`):**
   * Quản lý danh sách tài khoản 03 vai trò, nút **Khóa / Mở khóa mềm** tài khoản, nút **Reset mật khẩu (`123456`)** và bảng theo dõi đồng bộ 10 bảng MySQL.

---

## 8.3. Hệ thống màn hình dành cho Giảng viên (`GIANG_VIEN` – `TeacherPortalPage`)
1. **Thẻ Tổng quan Lớp học MOS phụ trách:**
   * Hiển thị thông tin lớp (*Mã lớp, Tên lớp MOS, Sĩ số đang học / Sĩ số tối đa, Ngày khai giảng – kết thúc, Lịch học*).
   * Cụm 02 nút thao tác nhanh: **Điểm Danh** (mở bảng điểm danh buổi học tích sẵn *Có mặt*) và **Danh sách điểm danh** (tự động đánh dấu cảnh báo đỏ học viên vắng $> 20\%$ số buổi).
2. **Thanh Chuyên đề Buổi học dạng Accordion:**
   * Xổ xuống danh sách từng buổi học (`Buổi 1..N`), cho phép giảng viên cập nhật nội dung buổi học và bấm **Tải lên Học liệu thực hành** (`.docx`, `.xlsx`, `.pptx`, `.pdf`, `.mp3` $\le 25\text{MB}$).
3. **Khu vực Giao Bài tập & Chấm điểm – Nhận xét:**
   * Biểu mẫu tạo đề bài tập thực hành gắn với buổi học kèm hạn nộp (`Deadline`).
   * Bảng danh sách bài nộp của học viên hiển thị rõ nhãn `Đúng hạn` / `Trễ hạn`, đường dẫn tải tệp bài làm về máy, ô nhập **Điểm số (`0,0 – 10,0`)** và ô nhập **Nhận xét sửa lỗi từng Task**.

---

## 8.4. Hệ thống màn hình dành cho Học viên (`HOC_VIEN` – `StudentPortalPage`)
1. **Màn hình Tổng quan Tiến độ Học viên:**
   * Thanh cảnh báo nhắc đổi mật khẩu ở đầu trang nếu học viên vẫn đang sử dụng mật khẩu mặc định `123456`.
   * Hộp chọn chuyển đổi lớp học (nếu học viên tham gia nhiều lớp như vừa học *MOS Word* vừa học *MOS Excel*), thẻ thông tin lớp, tỷ lệ `% chuyên cần` và Điểm trung bình rèn luyện.
2. **Màn hình Lộ trình Buổi học chi tiết (Timeline dọc):**
   * **Cột trái:** Cây Timeline dọc liệt kê các buổi học từ `Buổi 1` đến `Buổi N` kèm trạng thái điểm danh.
   * **Cột phải:** Hiển thị nội dung chuyên đề của buổi đang chọn, trình phát **Audio `.mp3` trực tiếp** giải thích thuật ngữ MOS, danh sách nút tải **File thực hành mẫu (`.docx`, `.xlsx`, `.pptx`, `.pdf`)** và khung **Nộp Bài tập thực hành trực tuyến** ($\le 10\text{MB}$, hỗ trợ nộp đè khi chưa chấm, hiển thị điểm và lời nhận xét sửa bài của giảng viên ngay khi đã chấm).
3. **Màn hình Thông tin cá nhân & Đổi mật khẩu:**
   * Cho phép học viên xem thông tin hồ sơ và đổi mật khẩu cá nhân (mã hóa `SHA-256` lưu trực tiếp xuống CSDL).
