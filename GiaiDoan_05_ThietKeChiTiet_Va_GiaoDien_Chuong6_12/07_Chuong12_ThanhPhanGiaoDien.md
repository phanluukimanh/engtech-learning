# Chương 12. THÀNH PHẦN GIAO DIỆN

Chương này thiết kế toàn bộ hệ thống giao diện người dùng của ứng dụng Web theo đúng **04 vai trò (`Actors`)**, **16 bảng CSDL chuẩn 1NF–3NF**, **15 quy tắc nghiệp vụ (`BR01` $\rightarrow$ `BR15`)** và **07 biểu mẫu thực tế (`BM-01` $\rightarrow$ `BM-07`)**, được phân chia thành: **Các giao diện nhập liệu (`Input F1` $\rightarrow$ `F8`)**, **Các giao diện kết quả/biểu mẫu đầu ra (`Output R1` $\rightarrow$ `R7`)**, **Cấu trúc Menu điều hướng (`Hình 12‑1`)** và **Tiện ích hỗ trợ (`User Guide`)**.

### 12.1 Các giao diện input
Hệ thống bao gồm **08 màn hình nhập liệu chính (`F1` đến `F8`)** phục vụ các luồng nghiệp vụ từ Chương 6 đến Chương 11 (Bảng 12‑1):

| Mã màn hình | Tên màn hình nhập liệu (Input Screen) | Actor sử dụng | Các trường dữ liệu nhập chính & Kiểm tra ràng buộc trên Form |
| :--- | :--- | :--- | :--- |
| **Màn hình nhập liệu F1** | Đăng nhập & Quản lý Tài khoản phân quyền 04 vai trò | Tất cả Actors, Quản trị viên | Nhập `tendangnhap`, `matkhau` để đăng nhập; Quản trị viên thêm/sửa/khóa tài khoản `NGUOIDUNG` (`GIAO_VU`, `GIANG_VIEN`, `HOC_VIEN`, `QUAN_TRI`, kiểm tra trùng `tendangnhap`). |
| **Màn hình nhập liệu F2** | Gửi Phiếu Đăng ký Tư vấn trực tuyến trên Web (`BM-01`) | Học viên / Người quan tâm *(Khách Web)* | Khách truy cập Web (không cần đăng nhập) nhập `hoten` và ít nhất 01 kênh liên hệ (`sodienthoai`, `email`, hoặc `facebook_zalo`), chọn `nhucau`, `makhoahoc_quantam`, `magiaidoan_quantam` và `noidung_cauhoi`; kiểm tra ràng buộc `BR11` (`CHECK >= 1 kênh`). |
| **Màn hình nhập liệu F3** | Tiếp nhận, Liên hệ Tư vấn & Chuyển đổi Học viên (`BM-01`) | Nhân viên Giáo vụ | Giáo vụ lọc phiếu `Chờ liên lạc`, chọn `kenh_lienlac` (`Zalo`, `Facebook`, `SĐT`, `Email`), nhập kết quả trao đổi `ghichu_tuvan`, bấm xác nhận `Đã liên lạc`; hỗ trợ nút **Chuyển đổi 1 chạm sang `HOCVIEN`** (`mahv_chuyendoi`). |
| **Màn hình nhập liệu F4** | Thiết lập 02 Khóa, Giai đoạn/Lộ trình, Khung Bài học, Tài liệu gốc, Phòng, Ca & GV (`BM-02..04`) | Nhân viên Giáo vụ | Nhập/cập nhật `KHOAHOC` (`KH-ENG`, `KH-THCB`), `GIAIDOAN_LOTRINH` (`GD-ENG-450`, `GD-ENG-650`, `LT-THCB`), `KHUNG_BAIHOC` (`1..N`) kèm upload nhiều tệp vào `TAILIEU_BAIHOC` (`BR02`), `PHONGHOC` (`PHONG_LT`/`PHONG_MAY`, `succhua`), `CAHOC` (`2-4-6`/`3-5-7`) và `GIANGVIEN`. |
| **Màn hình nhập liệu F5** | Mở Lớp học cố định & Kiểm tra 4 ràng buộc (`BM-03`, `BM-04`) | Nhân viên Giáo vụ | Chọn `magiaidoan`, `maphong`, `macahoc`, `magv`, `ngaykhaigiang`, `siso_toida` (tự động tính `ngayketthuc`, cho phép chỉnh tay nếu trùng lễ); kiểm tra tự động `Validation 1 -> 4` (`BR04..BR07`) và sao chép khung bài học + tài liệu `1..N`. |
| **Màn hình nhập liệu F6** | Quản lý Hồ sơ Học viên, Ghi danh Xếp lớp & Bảo lưu/Hủy (`BM-05`) | Nhân viên Giáo vụ | Tạo/chọn `HOCVIEN` (`sodienthoai` bắt buộc, cảnh báo nếu trùng SĐT trên UI), chọn `malop` đang tuyển sinh; kiểm tra tự động `Validation 1 -> 3` (`BR08..BR10`) và hỗ trợ cập nhật `Bảo lưu` / `Đã hủy` (tự động giảm `siso_hientai - 1`). |
| **Màn hình nhập liệu F7** | Cập nhật Bài học, Đa file Tài liệu & Giao Bài tập (`BM-02`, `BM-06` Phần A) | Giảng viên | Giảng viên phụ trách lớp cập nhật nội dung `BAIHOC_LOP` từng buổi, upload nhiều tệp vào `TAILIEU_BAIHOC` (`.mp3`, `.pdf`, `.docx`, `.xlsx`, `.pptx`) và tạo `BAITAP` gắn `mabaihoc` kèm `hannop` (`BR12`). |
| **Màn hình nhập liệu F8** | Nộp / Nộp lại Bài tập & Ghi Nhận xét Sửa bài chi tiết (`BM-06` Phần B) | Học viên, Giảng viên | Học viên tải lên/ghi đè `file_bailam` (`BAINOP_HV`) khi `nhanxet_gv IS NULL` (tự động gắn `Đúng hạn` / `Trễ hạn`, `BR13`); Giảng viên tải bài nộp và nhập `nhanxet_gv` chi tiết (không chấm điểm số, `BR14`). |

*Bảng 12‑1: Danh mục các giao diện nhập liệu (`Input F1` $\rightarrow$ `F8`)*

---

### 12.2 Các giao diện output
Hệ thống cung cấp **07 màn hình kết quả, phiếu in và báo cáo đầu ra (`R1` đến `R7`)** khớp 100% với **07 biểu mẫu nghiệp vụ (`BM-01` $\rightarrow$ `BM-07`)** (Bảng 12‑2):

| Mã màn hình | Tên màn hình kết quả / biểu mẫu đầu ra (Output Screen) | Biểu mẫu | Đối tượng khai thác | Nội dung thông tin hiển thị đầu ra |
| :--- | :--- | :---: | :--- | :--- |
| **Màn hình output R1** | Danh sách & Chi tiết Phiếu Đăng ký Tư vấn trực tuyến | `BM-01` | Nhân viên Giáo vụ, Khách Web | Hiển thị mã phiếu `TV-2026-xxx`, ngày gửi, thông tin liên hệ (`SĐT`, `Email`, `Facebook / Zalo`), khóa/giai đoạn quan tâm, câu hỏi, trạng thái (`Chờ liên lạc` / `Đã liên lạc`), `kenh_lienlac`, `ghichu_tuvan` và liên kết `mahv_chuyendoi`. |
| **Màn hình output R2** | Bảng Danh mục 02 Khóa học, Giai đoạn/Lộ trình & Khung Bài học – Tài liệu | `BM-02` | Nhân viên Giáo vụ, Giảng viên, Học viên | Hiển thị danh mục 02 khóa (`KH-ENG` mốc `450+`/`650+`, `KH-THCB` lộ trình `LT-THCB`), danh sách buổi học `Buổi 1..N` kèm danh sách nhiều tệp học liệu đính kèm (`TAILIEU_BAIHOC`) để tải về. |
| **Màn hình output R3** | Bảng Phân bổ Phòng học cố định, Ca học cố định & Lịch Mở lớp | `BM-03` | Nhân viên Giáo vụ, Học viên / Người quan tâm | Hiển thị danh sách lớp học theo trạng thái (`Đang tuyển sinh`, `Đang học`, `Đã kết thúc`, `Đã hủy`), phòng học cố định (`PHONG_LT`/`PHONG_MAY`), ca học cố định, ngày khai giảng – kết thúc và số chỗ còn trống. |
| **Màn hình output R4** | Bảng Hồ sơ Giảng viên & Phân công Giảng dạy cố định | `BM-04` | Nhân viên Giáo vụ, Giảng viên | Hiển thị danh sách giảng viên theo Tổ chuyên môn (`TIENG_ANH`, `TIN_HOC`), bằng cấp và lịch các lớp phụ trách cố định xuyên suốt khóa học. |
| **Màn hình output R5** | Phiếu Đăng ký Ghi danh Xếp lớp Học viên & Thời khóa biểu cá nhân | `BM-05` | Nhân viên Giáo vụ, Học viên | Hiển thị mã phiếu `GD-2026-xxxx`, thông tin học viên, lớp – phòng – ca cố định, trạng thái (`Đang học` / `Hoàn thành` / `Bảo lưu` / `Đã hủy`) và dấu xác nhận `[x] Sĩ số hợp lệ`, `[x] Không trùng Ca học cố định`. |
| **Màn hình output R6** | Không gian Lớp học LMS: Bài tập, Tiến độ nộp & Nhận xét Sửa bài | `BM-06` | Giảng viên, Học viên | Hiển thị danh sách bài tập theo buổi học, hạn nộp (`hannop`), trạng thái nộp (`Đúng hạn`, `Trễ hạn` hoặc `Quá hạn` tính động qua `GHIDANH LEFT JOIN BAINOP_HV`) và nội dung **Nhận xét sửa bài chi tiết (`nhanxet_gv`)**. |
| **Màn hình output R7** | Dashboard & Bộ 03 Báo cáo Thống kê Đào tạo Tổng hợp | `BM-07` | Nhân viên Giáo vụ, Quản trị viên / Quản lý | Hiển thị bộ lọc linh hoạt và 03 bảng thống kê tự động: (1) Tư vấn & tỷ lệ chuyển đổi; (2) Mở lớp, sĩ số, chỗ trống, tỷ lệ lấp đầy `%` & ma trận Phòng–Ca cố định; (3) Tình hình nộp bài tập theo lớp. |

*Bảng 12‑2: Danh mục các giao diện kết quả và biểu mẫu đầu ra (`Output R1` $\rightarrow$ `R7` khớp `BM-01` $\rightarrow$ `BM-07`)*

---

### 12.3 Tạo Menu
Hệ thống Menu của ứng dụng Web được thiết kế theo cấu trúc phân cấp bên trái màn hình (Sidebar Navigation) và tự động hiển thị các mục chức năng tương ứng với **04 vai trò (`Actors`)** đang đăng nhập (Hình 12‑1):

```mermaid
flowchart LR
    MENU["THANH ĐIỀU HƯỚNG HỆ THỐNG (4 VAI TRÒ)"]

    MENU --> M_PUB["1. Cổng Khách Web & Tư vấn<br/>(Người quan tâm / Giáo vụ)"]
    MENU --> M_CAT["2. Danh mục Đào tạo & Tài khoản<br/>(Giáo vụ / Quản trị viên)"]
    MENU --> M_CLS["3. Mở Lớp học Cố định<br/>(Giáo vụ / Giảng viên)"]
    MENU --> M_ENR["4. Hồ sơ Học viên & Ghi danh<br/>(Giáo vụ / Học viên)"]
    MENU --> M_LMS["5. Bài học, Tài liệu & Bài tập LMS<br/>(Giảng viên / Học viên)"]
    MENU --> M_RPT["6. Báo cáo & Thống kê Đào tạo<br/>(Giáo vụ / Quản lý Trung tâm)"]

    M_PUB --> P1["1.1 Tra cứu Khóa học & Lớp tuyển sinh"]
    M_PUB --> P2["1.2 Gửi Phiếu Tư vấn Web (F2, R1 - BM-01)"]
    M_PUB --> P3["1.3 Xử lý Tư vấn & Chuyển HV (F3, R1)"]

    M_CAT --> C1["2.1 Quản lý Tài khoản 4 vai trò (F1)"]
    M_CAT --> C2["2.2 Khóa học, Giai đoạn/LT & Khung Bài học (F4, R2)"]
    M_CAT --> C3["2.3 Phòng học, Ca học & Giảng viên (F4, R3, R4)"]

    M_CLS --> L1["3.1 Mở Lớp mới & Kiểm tra 4 Ràng buộc (F5, R3, R4)"]

    M_ENR --> E1["4.1 Hồ sơ HV, Ghi danh 3 Ràng buộc & Bảo lưu (F6, R5)"]

    M_LMS --> S1["5.1 Bài học & Đa file Tài liệu theo buổi (F7, R2)"]
    M_LMS --> S2["5.2 Giao - Nộp/Nộp lại - Nhận xét Bài tập (F7, F8, R6)"]

    M_RPT --> T1["6.1 Thống kê Tư vấn, Lớp/Phòng & Bài tập (R7 - BM-07)"]
```
*Hình 12‑1. Sơ đồ cây Menu điều hướng của phần mềm theo 04 vai trò*

---

### 12.4 Tiện ích (User guide)
Để hỗ trợ người dùng thuộc cả **04 vai trò** dễ dàng thao tác và kiểm chứng toàn bộ **15 quy tắc nghiệp vụ (`BR01` $\rightarrow$ `BR15`)** ngay trên ứng dụng Web, hệ thống tích hợp các tiện ích hỗ trợ trực quan:

1. **Thanh chuyển đổi nhanh 04 Vai trò (Quick Role Switcher):** Đặt trên Header của ứng dụng Web, cho phép người dùng hoặc Giảng viên hướng dẫn / Hội đồng chấm đồ án chuyển đổi tức thời giữa 04 góc nhìn (`Nhân viên Giáo vụ`, `Giảng viên`, `Học viên / Người quan tâm`, `Quản trị viên / Quản lý Trung tâm`) để kiểm nghiệm trọn vẹn luồng nghiệp vụ khép kín chỉ với 1 cú click.
2. **Trình kiểm tra Ràng buộc Nghiệp vụ Trực quan (Real-time Validation Checklist):** Khi thực hiện các thao tác trọng yếu như gửi phiếu tư vấn (`BM-01`: kiểm tra ít nhất 01 kênh liên hệ), mở lớp mới (`BM-03`/`BM-04`: hiển thị trực tiếp trạng thái `Đạt` / `Vi phạm` cho 04 bước Validation 1–4) hoặc ghi danh xếp lớp (`BM-05`: hiển thị 03 bước Validation 1–3 và cảnh báo trùng SĐT), hệ thống chỉ rõ nguyên nhân vi phạm để Giáo vụ xử lý ngay.
3. **Nạp lại Dữ liệu Mẫu Chuẩn (One-Click Demo Data Reset):** Cung cấp nút khôi phục nhanh bộ dữ liệu mẫu thực tế khớp với 07 biểu mẫu (`BM-01` $\rightarrow$ `BM-07`) của Báo cáo Tuần 3 (02 khóa `KH-ENG`, `KH-THCB`; 02 giai đoạn TOEIC `450+`/`650+` & lộ trình `LT-THCB`; danh sách nhiều tệp học liệu `TAILIEU_BAIHOC`; phiếu tư vấn, lớp cố định, phiếu ghi danh và bài tập mẫu).
