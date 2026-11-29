# HƯỚNG DẪN CHẠY DEMO & DANH SÁCH TÀI KHOẢN ĐĂNG NHẬP
**Đề tài:** Xây dựng Hệ thống Quản lý Đào tạo và Hỗ trợ Học tập cho Trung tâm Ngoại ngữ và Tin học Văn phòng (**EngTech Learning**)  
**Sinh viên thực hiện:** Phan Lưu Kim Anh  
**Kiến trúc:** `client/` (ReactJS + Tailwind CSS – cổng `5173`) & `server/` (Node.js + Express REST API – cổng `3001`) + **MySQL WampServer** (`engtech_learning` – 16 bảng chuẩn 3NF)

---

## 1. CÁCH KHỞI ĐỘNG NHANH KHI ĐI BÁO CÁO
1. Bật **WampServer** trên máy tính, đợi biểu tượng ở góc phải dưới màn hình chuyển sang **màu xanh lá**.
2. Mở thư mục dự án `d:\11.Thực Tập Chuyên Nganh\` và nhấp đúp vào file **`Chay_Ung_Dung_Web.bat`**.
3. Mở sẵn **2 tab trình duyệt** cạnh nhau để trình bày cho Giảng viên:
   * **Tab 1 – Ứng dụng Web:** `http://localhost:5173/`
   * **Tab 2 – Cơ sở dữ liệu MySQL (phpMyAdmin):** `http://localhost/phpmyadmin` $\rightarrow$ chọn Database **`engtech_learning`**

---

## 2. BẢNG TỔNG HỢP 12 TÀI KHOẢN ĐĂNG NHẬP (MẬT KHẨU MẶC ĐỊNH: `123456`)

> **Lưu ý:** Tất cả các vai trò đều đăng nhập tại **cùng 1 trang Đăng nhập duy nhất** (bấm nút **Đăng nhập** ở góc phải Trang chủ). Bạn có thể nhập **Tên đăng nhập**, **Mã định danh** hoặc **Email** đều vào được. Hệ thống tự động nhận diện vai trò từ MySQL và mở đúng giao diện.

### A. Quản trị viên Hệ thống (`QUAN_TRI`)
| Mã ND | Tên đăng nhập | Mật khẩu | Chức năng chính khi Demo |
| :--- | :--- | :-: | :--- |
| `ND-ADMIN` | **`admin`** | `123456` | Quản lý tài khoản 04 vai trò (Khóa/Mở khóa mềm, Reset Pass), Cấu hình danh mục, Xem 16 bảng MySQL & Báo cáo tổng hợp |

### B. Nhân viên Giáo vụ (`GIAO_VU`)
| Mã NV | Họ và tên | Tên đăng nhập | Email đăng nhập | Mật khẩu | Chức năng chính khi Demo |
| :--- | :--- | :--- | :--- | :-: | :--- |
| `NV01` | **Cô Trần Thị Mai** | **`giaovu.mai`** | `mai.tt@trungtam.edu.vn` | `123456` | Tiếp nhận tư vấn, Xác nhận CK & Cấp tài khoản học viên, Mở lớp (4 Validation), Ghi danh xếp lớp (3 Validation), Thống kê Biểu đồ Tròn SVG |
| `NV02` | **Cô Phạm Ngọc Lan** | **`giaovu.lan`** | `lan.pn@trungtam.edu.vn` | `123456` | Tương tự nhân viên Giáo vụ `NV01` |

### C. Giảng viên (`GIANG_VIEN`)
| Mã GV | Họ và tên | Tên đăng nhập | Email đăng nhập | Mật khẩu | Lớp đang phụ trách & Chuyên môn |
| :--- | :--- | :--- | :--- | :-: | :--- |
| `GV001` | **ThS. Nguyễn Văn Hùng** | **`gv.hung`** | `hung.nv@trungtam.edu.vn` | `123456` | Lớp **`LOP-ENG-01`** (TOEIC 450+, Tối 2-4-6, Phòng P101 – 3 HV) |
| `GV002` | **Cô Lê Thị Thanh Thảo** | **`gv.thao`** | `thao.ltt@trungtam.edu.vn` | `123456` | Lớp **`LOP-ENG-02`** (TOEIC 650+, Tối 3-5-7, Phòng P102 – 2 HV) |
| `GV003` | **ThS. Trần Minh Tuấn** | **`gv.tuan`** | `tuan.tm@trungtam.edu.vn` | `123456` | Lớp **`LOP-THVP-01`** (Tin học VP, Tối 3-5-7, Phòng máy PM201 – 2 HV) |

### D. Học viên (`HOC_VIEN`)
| Mã HV | Họ và tên | Tên đăng nhập | Email đăng nhập | Mật khẩu | Lớp đang theo học (Khớp 100% bảng `GHIDANH`) |
| :--- | :--- | :--- | :--- | :-: | :--- |
| `HV001` | **Trần Ngọc Minh Anh** | **`hv.minhanh`** | `minhanh.tran@gmail.com` | `123456` | **Học 2 lớp:** `LOP-ENG-01` (Tối 2-4-6) & `LOP-THVP-01` (Tối 3-5-7) *(Dùng demo nút đổi lớp & nộp lại bài tập)* |
| `HV015` | **Lê Hoàng Nam** | **`hv.hoangnam`** | `hoangnam.le@gmail.com` | `123456` | Lớp **`LOP-ENG-01`** (TOEIC 450+) *(Dùng demo xem nhận xét sửa bài & nghe Audio)* |
| `HV016` | **Nguyễn Thị Thanh Hà** | **`hv.thanhha`** | `thanhha.nt@gmail.com` | `123456` | Lớp **`LOP-THVP-01`** (Tin học VP) *(Dùng demo tải file Excel `.xlsx`)* |
| `HV002` | **Phạm Quốc Khánh** | **`hv.quockhanh`** | `quockhanh.pham@gmail.com` | `123456` | Lớp **`LOP-ENG-01`** (TOEIC 450+) |
| `HV003` | **Đỗ Minh Khôi** | **`hv.minhkhoi`** | `minhkhoi.do@gmail.com` | `123456` | Lớp **`LOP-ENG-02`** (TOEIC 650+) |
| `HV004` | **Võ Thị Bảo Ngọc** | **`hv.baongoc`** | `baongoc.vo@gmail.com` | `123456` | Lớp **`LOP-ENG-02`** (TOEIC 650+) |

---

## 3. KỊCH BẢN DEMO 5 PHÚT TRƯỚC GIẢNG VIÊN (ĐẸP & THUYẾT PHỤC NHẤT)

1. **Vai Khách tìm hiểu (`http://localhost:5173/`):**
   * Xem mục **Khóa học nổi bật** (có học phí niêm yết) $\rightarrow$ bấm **Chi tiết & Đề cương** $\rightarrow$ tải thử 1 file PDF mẫu mở đọc được bình thường.
   * Kéo xuống **Lịch khai giảng** $\rightarrow$ bấm **"Đăng ký tư vấn lớp này →"** $\rightarrow$ điền Họ tên, SĐT, Email mới (VD: `demo@gmail.com`) $\rightarrow$ bấm **Gửi đăng ký tư vấn**.
2. **Vai Nhân viên Giáo vụ (`giaovu.mai` / `123456`):**
   * Vào **1. Tiếp nhận & Liên hệ Tư vấn** $\rightarrow$ thấy phiếu vừa gửi ở đầu danh sách (`Chờ liên lạc`) $\rightarrow$ cập nhật `Đã liên lạc` qua Zalo $\rightarrow$ tích ô **"Đã nhận chuyển khoản học phí"**, chọn lớp $\rightarrow$ bấm **"Tạo Tài khoản cho Học viên & Xếp vào Lớp"**.
   * Vào **5. Mở Lớp học** $\rightarrow$ chọn thử khóa Tin học vào Phòng Lý thuyết `P101` để trình diễn **trình kiểm tra 4 bước tự động chặn lỗi**.
   * Vào **8. Thống kê Tuyển sinh & Đào tạo** $\rightarrow$ trình diễn **03 Biểu đồ Tròn SVG** và **Ma trận Phòng $\times$ Ca**.
3. **Vai Học viên (`minhanh.tran@gmail.com` hoặc `demo@gmail.com` / `123456`):**
   * Chỉ ra **thanh cảnh báo nhắc đổi mật khẩu lần đầu** màu vàng cam trên đầu trang.
   * Bấm **Dropdown màu cam góc trên** để chuyển giữa lớp `LOP-ENG-01` và `LOP-THVP-01`; bấm **Hiện QR / Thẻ Học viên**; bấm dấu **`+`** ở bảng chuyên đề.
   * Vào **Lộ trình học chi tiết** $\rightarrow$ bấm **Buổi 3** $\rightarrow$ bấm **Play nghe Audio `.mp3` trực tiếp** và tải file `.pdf` / `.xlsx`.
   * Vào **Thông tin cá nhân** $\rightarrow$ đổi mật khẩu mới $\rightarrow$ qua tab `phpMyAdmin` mở bảng `NGUOIDUNG` chứng minh `matkhau_hash` đã đổi sang chuỗi băm **SHA-256** mới và mật khẩu cũ `123456` không đăng nhập lại được nữa.
4. **Vai Giảng viên (`gv.hung` / `123456`):**
   * Xem Dashboard lớp `LOP-ENG-01` (sĩ số `3/25` khớp 100% danh sách học viên).
   * Vào **Buổi học & Upload File Học liệu** (Timeline dọc) $\rightarrow$ tải thử 1 file từ máy tính lên.
   * Vào **Chấm Bài tập & Nhận xét Sửa bài** $\rightarrow$ ghi nhận xét sửa bài cho học viên.
5. **Vai Quản trị viên (`admin` / `123456`):**
   * Mở **2. Quản lý Tài khoản 04 Chức vụ** (demo nút Khóa mềm / Reset Pass) và **4. Quản trị 16 Bảng MySQL**.
   * Nếu muốn reset lại dữ liệu sạch đẹp như ban đầu sau khi thử nghiệm, bấm nút khôi phục dữ liệu mẫu ở mục Quản trị 16 Bảng.

---

## 4. CÂU TRẢ LỜI NHANH KHI GIẢNG VIÊN HỎI
* **Hỏi: Tại sao tất cả các vai trò lại đăng nhập chung 1 chỗ?**  
  $\rightarrow$ *Trả lời:* Hệ thống áp dụng mô hình **một cổng đăng nhập tập trung và phân luồng tự động theo phân quyền RBAC** (giống CyberSoft LMS, Canvas, Moodle). Backend xác thực mật khẩu băm SHA-256 trong bảng `NGUOIDUNG` rồi tự điều hướng theo trường `vaitro`, tránh lộ quyền hạn và người dùng không cần nhớ nhiều đường dẫn.
* **Hỏi: Tại sao không cho Học viên tự đăng ký tài khoản ngoài Trang chủ?**  
  $\rightarrow$ *Trả lời:* Theo quy trình thực tế của trung tâm, khách hàng gửi yêu cầu tư vấn $\rightarrow$ Giáo vụ tư vấn báo giá qua Zalo $\rightarrow$ khách chuyển khoản học phí và cung cấp Email cá nhân $\rightarrow$ Giáo vụ tạo tài khoản từ Email đó và xếp vào lớp học đã mua. Khi đăng nhập, hệ thống kiểm tra học viên phải có phiếu ghi danh hợp lệ mới được vào lớp.
* **Hỏi: Xóa dữ liệu thì xử lý thế nào để không lỗi khóa ngoại?**  
  $\rightarrow$ *Trả lời:* Hệ thống áp dụng **Xóa mềm (Soft Delete)** thông qua cột `trangthai` (*Tạm ngưng, Bảo trì, Tạm nghỉ, Đã khóa, Bảo lưu, Đã hủy*) thay vì xóa cứng các bản ghi đã phát sinh lịch sử nghiệp vụ.
