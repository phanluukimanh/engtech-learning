# ĐẶC TẢ XỬ LÝ NGHIỆP VỤ & HƯỚNG DẪN GIẢI THÍCH CODE 09 CHỨC NĂNG (GIAI ĐOẠN 7)

* **Đề tài:** **Xây dựng Website Hỗ trợ Học tập Tin học Văn phòng Chuẩn MOS**
* **Mục đích tài liệu:** Ánh xạ từng chức năng trong **09 chức năng (`FR1.1` $\rightarrow$ `FR3.3`)** và **06 quy tắc nghiệp vụ (`BR01` $\rightarrow$ `BR06`)** vào đúng tệp code thực tế, kèm lời giải thích ngắn gọn dễ hiểu để sinh viên trả lời khi giảng viên hỏi code.

---

## 1. Nhóm 1: Quản trị Danh mục, Lớp học và Tài khoản (`M1`)

### 1.1. Chức năng `FR1.1` – Quản lý Môn học MOS và Bài học khung (`BR01`)
* **Tệp code xử lý:** [catalogService.ts](../../client/src/services/catalogService.ts) & [index.js](../../server/src/index.js) (`/api/db`).
* **Logic trong code chạy như thế nào (3 ý ngắn để giải thích với thầy):**
  1. Kiểm tra mã môn học (`MOS-WORD`, `MOS-EXCEL`, `MOS-PPT`) và tên môn không được để trống hoặc trùng lặp (`if (!tenkhoahoc.trim())`).
  2. Khi thêm hoặc sửa bài học theo buổi (`buoithu`), kiểm tra `1 <= buoithu <= sobuoi`.
  3. **Xóa mềm (`BR01`):** Khi Quản trị viên bấm ngừng môn học, code không dùng lệnh `DELETE` mà chỉ cập nhật thuộc tính `trangthai = 'Ngưng áp dụng'` để không làm lỗi các lớp đã mở trước đó.

### 1.2. Chức năng `FR1.2` – Quản lý Lớp học MOS và Xếp Học viên vào lớp (`BR03`, `BR04`)
* **Tệp code xử lý:** [classService.ts](../../client/src/services/classService.ts) & [enrollmentService.ts](../../client/src/services/enrollmentService.ts).
* **Logic trong code chạy như thế nào:**
  1. **Khi tạo lớp học mới (`LOPHOC`):** Hệ thống kiểm tra `ngayketthuc >= ngaykhaigiang`, lưu lớp mới và chạy vòng lặp `.map()` để tự động sinh danh sách các buổi học từ `Buổi 1` đến `Buổi N` vào bảng `BAIHOC_LOP` (`BR04`).
  2. **Khi xếp học viên vào lớp (`GHIDANH` – hàm `validateEnrollment` & `enrollStudent`):**
     * Kiểm tra lớp còn chỗ trống: `if (lop.siso_hientai >= lop.siso_toida)` $\rightarrow$ báo lỗi lớp đã đầy (`BR03`).
     * Kiểm tra chống trùng trong cùng lớp: dùng `.some()` tìm trong bảng `GHIDANH` xem cặp `(mahv, malop)` đã tồn tại ở trạng thái `'Đang học'` chưa (`BR03`).
     * Khi hợp lệ: thêm bản ghi vào `GHIDANH` và cộng `siso_hientai: lop.siso_hientai + 1` (hoặc trừ `- 1` khi học viên chuyển sang trạng thái nghỉ học).

### 1.3. Chức năng `FR1.3` – Đăng nhập, Đổi mật khẩu và Phân quyền tài khoản (`BR01`, `BR02`)
* **Tệp code xử lý:** [index.js](../../server/src/index.js) (API `POST /api/auth/login`) & [authService.ts](../../client/src/services/authService.ts).
* **Logic trong code chạy như thế nào:**
  1. Nhận `tendangnhap` (hoặc Email cá nhân) và `matkhau` người dùng nhập vào.
  2. Dùng hàm `sha256Hex(pwd)` (`crypto.createHash('sha256')`) băm mật khẩu vừa nhập thành chuỗi 64 ký tự rồi so sánh với cột `matkhau_hash` trong bảng `NGUOIDUNG` (`BR02`).
  3. Kiểm tra nếu `user.trangthai === 'Đã khóa'` thì chặn đăng nhập ngay (`BR01`).
  4. Nếu `user.vaitro === 'HOC_VIEN'`, kiểm tra bảng `GHIDANH` xem học viên đã được xếp vào lớp nào chưa (`validEnr.length > 0`); đạt đủ điều kiện mới trả dữ liệu về và chuyển vào đúng giao diện của vai trò đó (`RBAC`).

---

## 2. Nhóm 2: Quản lý Giảng dạy, Điểm danh và Học liệu Thực hành (`M2`)

### 2.1. Chức năng `FR2.1` – Quản lý Buổi học và Đăng tải Học liệu thực hành (`BR05`)
* **Tệp code xử lý:** [index.js](../../server/src/index.js) (API `POST /api/upload`) & [lmsService.ts](../../client/src/services/lmsService.ts).
* **Logic trong code chạy như thế nào:**
  1. Khi Giảng viên chọn tệp thực hành (`.docx`, `.xlsx`, `.pptx`, `.pdf`, `.mp3`), trình duyệt gửi tệp lên API `/api/upload`.
  2. Server lấy đuôi tệp `path.extname(origName).toLowerCase()` đối chiếu với tập hợp `ALLOWED_UPLOAD_EXTS` và kiểm tra kích thước `fileBuffer.length <= 25 * 1024 * 1024` (`25MB` – `BR05`).
  3. Nếu hợp lệ, Server lưu tệp vào thư mục `/uploads` và lưu đường dẫn vào bảng `TAILIEU_BAIHOC` gắn với mã buổi học `mabaihoc`.

### 2.2. Chức năng `FR2.2` – Ghi nhận Điểm danh chuyên cần theo buổi học (`BR04`)
* **Tệp code xử lý:** [TeacherPortalPage.tsx](../../client/src/pages/TeacherPortalPage.tsx) & [lmsService.ts](../../client/src/services/lmsService.ts).
* **Logic trong code chạy như thế nào:**
  1. Hệ thống lấy ngày hiện tại theo múi giờ chuẩn `UTC+7` so sánh với ngày của buổi học: nếu buổi học ở tương lai thì khóa không cho điểm danh trước.
  2. Khi mở bảng điểm danh buổi học, mặc định mảng học viên đang học được tích sẵn `'Có mặt'` để giảng viên chỉ cần bỏ tích những học viên vắng mặt.
  3. Tính tỷ lệ vắng mặt: `soBuoiVang / tongSoBuoi`; nếu tỷ lệ này `> 0.2` ($20\%$) thì giao diện tự động hiện nhãn cảnh báo đỏ **`Vắng > 20%`** (`BR04`).

### 2.3. Chức năng `FR2.3` – Xem lịch buổi học, Nghe hướng dẫn & Tải học liệu (`BR02`, `BR04`)
* **Tệp code xử lý:** [StudentPortalPage.tsx](../../client/src/pages/StudentPortalPage.tsx).
* **Logic trong code chạy như thế nào:**
  1. Lọc danh sách các lớp trong `GHIDANH` có `mahv` trùng với học viên đang đăng nhập.
  2. Lọc các buổi học trong `BAIHOC_LOP` theo `malop` sắp xếp theo `buoithu` tăng dần (`Buổi 1..N`).
  3. Với tệp `.mp3`, hiển thị thẻ `<audio controls src={duongdan_file} />` để phát trực tiếp trên trình duyệt; với tệp `.docx`, `.xlsx`, `.pptx`, `.pdf`, hiển thị thẻ `<a href={duongdan_file} download>` để tải về máy thực hành.

---

## 3. Nhóm 3: Giao, Nộp, Chấm Bài tập Thực hành MOS và Thống kê Kết quả (`M3`)

### 3.1. Chức năng `FR3.1` – Giao Bài tập thực hành MOS theo bài học (`BR01`, `BR05`)
* **Tệp code xử lý:** [lmsService.ts](../../client/src/services/lmsService.ts) (hàm `createAssignment`).
* **Logic trong code chạy như thế nào:**
  1. Kiểm tra tên bài tập, yêu cầu các Task và thời hạn nộp `hannop >= ngaygiao` (`BR05`).
  2. Lưu đề bài tập vào bảng `BAITAP` gắn khóa ngoại `mabaihoc`. Nếu bài tập đã có học viên nộp bài trong `BAINOP_HV` thì chặn không cho xóa (`BR01`).

### 3.2. Chức năng `FR3.2` – Nộp Bài tập thực hành trực tuyến (`BR05`, `BR06`)
* **Tệp code xử lý:** [lmsService.ts](../../client/src/services/lmsService.ts) (hàm `submitOrResubmitAssignment`).
* **Logic trong code chạy như thế nào:**
  1. Kiểm tra dung lượng tệp bài làm của học viên $\le 10\text{MB}$ (`BR05`).
  2. Kiểm tra xem học viên đã nộp bài này trước đó chưa: nếu đã có bản ghi và đã được giảng viên chấm (`nhanxet_gv !== null` hoặc `trangthai_nop === 'Đã chấm'`) thì **chặn nộp đè** (`BR06`).
  3. So sánh thời điểm nộp `ngaynop` (`UTC+7`) với `hannop` của bài tập:
     * Nếu `ngaynop <= hannop` $\rightarrow$ gán `trangthai_nop = 'Đúng hạn'`.
     * Nếu `ngaynop > hannop` $\rightarrow$ gán `trangthai_nop = 'Trễ hạn'`.

### 3.3. Chức năng `FR3.3` – Chấm điểm, Nhận xét sửa bài và Thống kê kết quả (`BR04`, `BR06`)
* **Tệp code xử lý:** [lmsService.ts](../../client/src/services/lmsService.ts) (hàm `saveTeacherFeedback`) & [reportService.ts](../../client/src/services/reportService.ts).
* **Logic trong code chạy như thế nào:**
  1. Giảng viên nhập điểm (`0.0 – 10.0`) và lời nhận xét sửa lỗi $\rightarrow$ cập nhật bản ghi `BAINOP_HV`, đổi trạng thái sang `'Đã chấm'` để khóa nộp lại (`BR06`).
  2. Tính Điểm trung bình rèn luyện của học viên bằng trung bình cộng điểm các bài tập đã giao; đồng thời thống kê tổng số bài nộp `Đúng hạn`, `Trễ hạn`, `Chưa nộp` và tỷ lệ chuyên cần của từng lớp MOS.
