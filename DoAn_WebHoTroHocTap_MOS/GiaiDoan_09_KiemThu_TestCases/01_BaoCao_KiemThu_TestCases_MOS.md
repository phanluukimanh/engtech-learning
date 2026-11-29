# BÁO CÁO KIỂM THỬ NGHIỆP VỤ (TEST CASES) & XỬ LÝ NGOẠI LỆ (GIAI ĐOẠN 9)

* **Đề tài:** **Xây dựng Website Hỗ trợ Học tập Tin học Văn phòng Chuẩn MOS**
* **Sinh viên thực hiện:** Phan Lưu Kim Anh – MSSV: `DH52300071`

---

## 1. Các kịch bản thử nghiệm (Test Cases – `TC_01` $\rightarrow$ `TC_12`)

Bộ kịch bản thử nghiệm gồm **12 Test Cases** kiểm tra toàn diện cả trường hợp dữ liệu hợp lệ và trường hợp vi phạm quy tắc nghiệp vụ (`BR01` $\rightarrow$ `BR06`) trên 03 nhóm chức năng:

| Mã TC | Tên kịch bản | Mô tả | Các bước thực hiện | Dữ liệu đầu vào | Kết quả mong đợi | Kết quả thực tế | Trạng thái |
| :-: | :--- | :--- | :--- | :--- | :--- | :--- | :-: |
| **TC_01** | Đăng nhập hợp lệ và phân luồng RBAC (`FR1.3`, `BR02`) | Kiểm tra đăng nhập bằng Email học viên và mật khẩu đúng | 1. Mở trang `/login`<br>2. Nhập Email & Mật khẩu<br>3. Nhấn *Đăng nhập* | `minhanh.tran@gmail.com` / `123456` | Băm `SHA-256` khớp `NGUOIDUNG`, chuyển đúng vào cổng Học viên và hiện nhắc đổi MK lần đầu | Chuyển đúng vào cổng Học viên kèm thanh nhắc đổi MK | **Pass** |
| **TC_02** | Chặn đăng nhập tài khoản đã bị Khóa mềm (`FR1.3`, `BR01`) | Kiểm tra tài khoản có `trangthai = 'Đã khóa'` | 1. Quản trị viên khóa mềm 1 tài khoản<br>2. Dùng tài khoản đó đăng nhập | Tài khoản có `trangthai = 'Đã khóa'` / `123456` | Hệ thống từ chối đăng nhập và báo tài khoản đã bị khóa | Hiển thị đúng thông báo từ chối đăng nhập | **Pass** |
| **TC_03** | Tạo lớp học MOS và tự sinh lộ trình buổi học (`FR1.2`, `BR04`) | Kiểm tra mở lớp MOS Excel mới | 1. Đăng nhập `admin`<br>2. Nhập form tạo lớp MOS Excel<br>3. Nhấn *Lưu lớp* | `malop = LOP-EXCEL-02`, `makhoahoc = MOS-EXCEL`, `magv = GV001`, `siso_toida = 25` | Lưu lớp vào `LOPHOC` (`siso_hientai = 0`) và tự động sinh các buổi học vào `BAIHOC_LOP` | Lớp mới và lộ trình buổi học được khởi tạo đồng bộ | **Pass** |
| **TC_04** | Xếp học viên vào lớp hợp lệ (`FR1.2`, `BR03`) | Kiểm tra thêm học viên vào lớp còn chỗ trống | 1. Chọn lớp `LOP-EXCEL-01`<br>2. Chọn học viên chưa có trong lớp<br>3. Nhấn *Thêm vào lớp* | `mahv = HV003`, `malop = LOP-EXCEL-01` (`siso < 25`) | Tạo bản ghi `GHIDANH` (`Đang học`) và tăng `siso_hientai + 1` | Lưu `GHIDANH` thành công, sĩ số lớp tăng đúng `+1` | **Pass** |
| **TC_05** | Chặn xếp trùng học viên vào cùng 1 lớp (`FR1.2`, `BR03`) | Kiểm tra thêm 1 học viên 2 lần vào cùng lớp | 1. Chọn lớp `LOP-EXCEL-01`<br>2. Chọn `HV001` (đã có trong lớp)<br>3. Nhấn *Thêm vào lớp* | `mahv = HV001`, `malop = LOP-EXCEL-01` | Hệ thống chặn lưu và báo học viên đã có trong danh sách lớp | Hiển thị thông báo lỗi trùng học viên, giữ nguyên sĩ số | **Pass** |
| **TC_06** | Điểm danh buổi học hợp lệ & Cảnh báo vắng $>20\%$ (`FR2.2`, `BR04`) | Kiểm tra điểm danh buổi có ngày $\le$ `UTC+7` | 1. Đăng nhập `gv.tuan`<br>2. Mở bảng Điểm danh Buổi 3<br>3. Đánh dấu `Vắng` & nhấn *Lưu* | `mabaihoc = BH-EX01-03`, `ngayhoc <= UTC+7` | Lưu điểm danh trong $< 2\text{s}$, cập nhật `% chuyên cần` và bật nhãn đỏ nếu HV vắng $> 20\%$ | Lưu thành công và hiển thị cảnh báo đỏ đúng ngưỡng | **Pass** |
| **TC_07** | Chặn điểm danh buổi học tương lai (`FR2.2`, `BR04`) | Kiểm tra mở điểm danh buổi chưa tới ngày học | 1. Đăng nhập `gv.tuan`<br>2. Chọn buổi học có ngày $>$ hôm nay (`UTC+7`) | Buổi học có `ngayhoc_dukien > UTC+7` | Hệ thống khóa thao tác lưu điểm danh và báo chưa tới ngày học | Nút lưu điểm danh bị khóa kèm thông báo rõ ràng | **Pass** |
| **TC_08** | Đăng tải tập tin thực hành MOS hợp lệ (`FR2.1`, `BR05`) | Kiểm tra tải lên tệp `.xlsx` mẫu cho buổi học | 1. Chọn Buổi 3 lớp Excel<br>2. Chọn tệp `.xlsx` ($\le 25\text{MB}$)<br>3. Nhấn *Tải lên* | `DuLieu_ThucHanh_VLOOKUP.xlsx` (`450KB`) | Tải tệp thành công vào `/uploads`, thêm bản ghi `TAILIEU_BAIHOC` | Tệp hiển thị ngay trong buổi học và tải về mở được | **Pass** |
| **TC_09** | Chặn tải lên tệp sai định dạng hoặc quá dung lượng (`FR2.1`, `BR05`) | Kiểm tra bảo mật `/api/upload` khi tải tệp `.exe` | 1. Chọn tải lên tệp thực thi `.exe` hoặc tệp $> 25\text{MB}$ | `script_test.exe` | Backend `/api/upload` từ chối ngay và báo định dạng không hợp lệ | Hệ thống chặn tải lên và hiển thị đúng thông báo lỗi | **Pass** |
| **TC_10** | Giao bài tập thực hành MOS có hạn nộp hợp lệ (`FR3.1`, `BR05`) | Kiểm tra giảng viên giao Project thực hành Excel | 1. Nhập tên bài tập, mô tả 4 Task<br>2. Đính kèm tệp đề `.xlsx` & chọn `hannop > ngaygiao` | `tenbaitap = Project 3 VLOOKUP`, `hannop = 2026-10-15 23:59` | Lưu bản ghi `BAITAP` và hiển thị ngay trên cổng Học viên của lớp | Học viên trong lớp thấy ngay bài tập và tệp đề | **Pass** |
| **TC_11** | Học viên nộp bài và nộp đè trước khi chấm (`FR3.2`, `BR06`) | Kiểm tra nộp tệp `.xlsx` bài làm trước hạn | 1. Đăng nhập `hv.minhanh`<br>2. Tải tệp bài làm `.xlsx` ($\le 10\text{MB}$)<br>3. Nộp lại bản sửa trước khi chấm | `TranNgocMinhAnh_VLOOKUP.xlsx` (`ngaynop <= hannop`, chưa chấm) | Gắn nhãn `Đúng hạn` và cho phép nộp đè bản mới nhất | Ghi nhận `Đúng hạn` và cập nhật tệp nộp đè thành công | **Pass** |
| **TC_12** | Giảng viên chấm điểm, khóa nộp đè & tính ĐTB (`FR3.3`, `BR06`) | Kiểm tra chấm điểm thang `10` và khóa nộp lại | 1. Đăng nhập `gv.tuan`<br>2. Nhập điểm `9.5` & nhận xét Task 1–4<br>3. Học viên mở lại bài tập đó | `diemso = 9.5`, `nhanxet_gv = "Hoàn thành tốt 4 Task..."` | Chuyển `trangthai_nop = 'Đã chấm'`, khóa nút nộp đè phía HV và cập nhật ĐTB | Nút nộp đè bị khóa, HV xem được điểm `9.5` & lời sửa bài | **Pass** |

*Bảng 9-1: Bảng kịch bản và kết quả thử nghiệm 12 Test Cases*

---

## 2. Tổng hợp kết quả thử nghiệm

| Nhóm chức năng kiểm thử | Số lượng Test Case | Số lượng Pass | Số lượng Fail | Tỷ lệ đạt |
| :--- | :-: | :-: | :-: | :-: |
| Nhóm 1: Quản trị Danh mục, Lớp học & Tài khoản (`FR1.1` – `FR1.3`) | 5 | 5 | 0 | **100%** |
| Nhóm 2: Quản lý Giảng dạy, Điểm danh & Học liệu (`FR2.1` – `FR2.3`) | 4 | 4 | 0 | **100%** |
| Nhóm 3: Giao, Nộp, Chấm Bài tập MOS & Thống kê (`FR3.1` – `FR3.3`) | 3 | 3 | 0 | **100%** |
| **TỔNG CỘNG** | **12** | **12** | **0** | **100%** |

*Bảng 9-2: Thống kê tổng hợp kết quả thử nghiệm*

---

## 3. Xử lý các trường hợp ngoại lệ

| Mã EL | Trường hợp ngoại lệ | Cách xử lý của hệ thống | Kết quả đạt được |
| :-: | :--- | :--- | :--- |
| **EL_01** | Hai thao tác xếp học viên cùng lúc vào vị trí trống cuối cùng của lớp (`24/25`) | Đưa yêu cầu qua hàng đợi tuần tự `writeQueue` trên `server/` kết hợp `BEGIN TRANSACTION ... COMMIT` và kiểm tra `CK_LOPHOC_SISO` dưới MySQL | Yêu cầu đầu tiên thành công (`25/25`), yêu cầu thứ hai nhận thông báo lớp đã đủ sĩ số, tuyệt đối không bị lố sĩ số |
| **EL_02** | Người dùng tự chỉnh lùi đồng hồ máy tính cá nhân để nộp bài quá hạn hoặc điểm danh sai ngày | Mọi phép đối chiếu hạn nộp (`hannop`) và ngày mở điểm danh đều lấy theo thời gian chuẩn của máy chủ `server/` (`UTC+7`) | Chặn hoàn toàn việc gian lận thời gian từ phía trình duyệt máy khách |
| **EL_03** | Học viên cố tình nộp lại tệp bài làm mới sau khi giảng viên đã chấm điểm | Kiểm tra điều kiện `trangthai_nop === 'Đã chấm'` ở cả giao diện lẫn tầng dịch vụ để vô hiệu hóa thao tác ghi đè | Bảo toàn kết quả điểm số và lời nhận xét giảng viên đã chấm |
| **EL_04** | Quản trị viên bấm xóa môn học MOS, lớp học hoặc tài khoản đã có dữ liệu lịch sử | Chặn lệnh xóa vật lý (`DELETE`), chuyển sang cơ chế **Khóa mềm (`Soft Delete`)** bằng cách cập nhật cột `trangthai` (`Ngưng áp dụng` / `Đã khóa`) | Không làm gãy khóa ngoại (`FOREIGN KEY`) và giữ nguyên toàn bộ lịch sử điểm danh, bài nộp cũ |

*Bảng 9-3: Bảng tổng hợp xử lý các trường hợp ngoại lệ*
