# Chương 6. THIẾT KẾ CHO PHÂN HỆ 1: QUẢN LÝ DANH MỤC 02 KHÓA HỌC, GIAI ĐOẠN / LỘ TRÌNH, KHUNG BÀI HỌC, PHÒNG, CA & GIẢNG VIÊN

Phân hệ 1 hiện thực hóa **Chức năng 2 (Báo cáo Tuần 3)** và công tác quản trị tài khoản người dùng (**Module M1**), thiết lập toàn bộ dữ liệu nền chuẩn hóa theo 03 biểu mẫu **`BM-02`**, **`BM-03`**, **`BM-04`** làm đầu vào cho các phân hệ Mở lớp cố định, Ghi danh xếp lớp và Học tập trực tuyến (LMS).

### 6.1 Sơ đồ chức năng 1
Nhánh chức năng **1. Quản lý Danh mục 02 Khóa học, Giai đoạn / Lộ trình, Khung Bài học, Tài liệu gốc, Phòng, Ca & Giảng viên** được trích từ Sơ đồ phân rã chức năng tổng thể (Hình 4‑3) như thể hiện tại Hình 6‑1:

```mermaid
flowchart TD
    F1["1. Quản lý Danh mục 02 Khóa,<br/>Giai đoạn/LT, Bài học, Phòng, Ca & GV<br/>(Chức năng 2 - BM-02, BM-03, BM-04)"]
    F1 --> F1_1["1.1 Đăng nhập & Quản lý Tài khoản 4 vai trò"]
    F1 --> F1_2["1.2 Quản lý 02 Khóa học (TOEIC 2KN:<br/>450+, 650+ & Lộ trình Tin học VP)"]
    F1 --> F1_3["1.3 Quản lý Khung Bài học chuẩn<br/>& Tài liệu gốc nhiều file (1..N)"]
    F1 --> F1_4["1.4 Quản lý Phòng học cố định<br/>(Phòng Lý thuyết & Phòng Máy tính)"]
    F1 --> F1_5["1.5 Quản lý Ca học cố định<br/>(Thứ 2-4-6 / 3-5-7 & Khung giờ)"]
    F1 --> F1_6["1.6 Quản lý Hồ sơ Giảng viên<br/>theo Tổ Tiếng Anh & Tổ Tin học"]
```
*Hình 6‑1. Sơ đồ chức năng Phân hệ 1 – Quản lý Danh mục Đào tạo*

---

### 6.2 Sơ đồ use-case chức năng 1
Sơ đồ Use-case của Phân hệ **Quản lý Danh mục Đào tạo & Tài khoản** được thể hiện tại Hình 6‑2:

```mermaid
flowchart LR
    GVU(["Actor: Nhân viên Giáo vụ"])
    QTV(["Actor: Quản trị viên /<br/>Quản lý Trung tâm"])

    subgraph UC_CN1["Phân hệ 1: Quản lý Danh mục Đào tạo & Tài khoản"]
        UC1_MAIN(("Quản lý Danh mục Đào tạo<br/>& Tài khoản Hệ thống"))
        UC1_1(("QuanLyTaiKhoan4VaiTro"))
        UC1_2(("QuanLy2KhoaHocVaGiaiDoanLoTrinh"))
        UC1_3(("ThietLapKhungBaiHocVaTaiLieuGoc"))
        UC1_4(("QuanLyPhongHocVaCaHocCoDinh"))
        UC1_5(("QuanLyHoSoGiangVienGiaoVu"))
    end

    GVU --- UC1_MAIN
    QTV --- UC1_MAIN
    UC1_1 -.->|"<<extend>>"| UC1_MAIN
    UC1_2 -.->|"<<extend>>"| UC1_MAIN
    UC1_3 -.->|"<<extend>>"| UC1_MAIN
    UC1_4 -.->|"<<extend>>"| UC1_MAIN
    UC1_5 -.->|"<<extend>>"| UC1_MAIN
```
*Hình 6‑2. Sơ đồ Use-case của Phân hệ 1*

Bảng 6‑1 mô tả chi tiết kịch bản Use-case của Phân hệ 1 theo đúng quy chuẩn:

| Mục | Nội dung chi tiết |
| :--- | :--- |
| **Tên Use case** | Quản lý Danh mục Đào tạo & Tài khoản Hệ thống |
| **Actor** | Nhân viên Giáo vụ, Quản trị viên / Quản lý Trung tâm |
| **Mô tả** | Thiết lập và quản trị đồng bộ dữ liệu danh mục chuẩn của trung tâm: quản lý tài khoản phân quyền 04 vai trò; cấu hình đúng 02 khóa học (`KH-ENG` gồm 02 giai đoạn TOEIC `450+`, `650+` và `KH-THCB` gồm 01 lộ trình chuẩn `LT-THCB`); xây dựng Khung Bài học chuẩn `Buổi 1..N` kèm kho nhiều file tài liệu gốc (`TAILIEU_BAIHOC`); quản lý danh mục Phòng học cố định (`PHONG_LT`, `PHONG_MAY`), Ca học cố định (`2-4-6`, `3-5-7`) và Hồ sơ Giảng viên theo 02 tổ chuyên môn (`TIENG_ANH`, `TIN_HOC`). |
| **Pre-conditions** | Actor đã đăng nhập thành công bằng tài khoản `NGUOIDUNG` có `vaitro` là `GIAO_VU` hoặc `QUAN_TRI` và `trangthai = 'Hoạt động'`. |
| **Post-conditions** | * **Success:** Dữ liệu danh mục (`KHOAHOC`, `GIAIDOAN_LOTRINH`, `KHUNG_BAIHOC`, `TAILIEU_BAIHOC`, `PHONGHOC`, `CAHOC`, `GIANGVIEN`, `NHANVIEN_GIAOVU`, `NGUOIDUNG`) được lưu hợp lệ, chuẩn 1NF–3NF vào CSDL.<br>* **Fail:** Hệ thống chặn thao tác vi phạm khóa chính/khóa duy nhất/ràng buộc nghiệp vụ và hiển thị thông báo lỗi cụ thể. |
| **Luồng sự kiện chính** | 1. Actor chọn phân hệ **Quản lý Danh mục Đào tạo** (hoặc **Quản trị Tài khoản** đối với Quản trị viên).<br>2. Hệ thống hiển thị giao diện điều hướng gồm các tab: `Khóa học & Giai đoạn/Lộ trình`, `Khung Bài học & Tài liệu gốc`, `Phòng học & Ca học cố định`, `Giảng viên & Giáo vụ`, `Tài khoản người dùng`.<br>3. Extend Use Case `QuanLyTaiKhoan4VaiTro`<br>4. Extend Use Case `QuanLy2KhoaHocVaGiaiDoanLoTrinh`<br>5. Extend Use Case `ThietLapKhungBaiHocVaTaiLieuGoc`<br>6. Extend Use Case `QuanLyPhongHocVaCaHocCoDinh`<br>7. Extend Use Case `QuanLyHoSoGiangVienGiaoVu`. |
| **Luồng sự kiện phụ** | 1. Actor nhấn **Đóng / Quay lại Trang chủ**.<br>2. Hệ thống đóng biểu mẫu đang mở (không lưu thay đổi dở dang) và quay về màn hình tổng quan. |
| **`<Extend Use Case>`** | **`QuanLyTaiKhoan4VaiTro`** *(Quản trị viên)*<br>1. Quản trị viên chọn thêm mới hoặc chỉnh sửa tài khoản `NGUOIDUNG`: nhập `tendangnhap`, `matkhau` (được băm thành `matkhau_hash`), chọn `vaitro` (`GIAO_VU`, `GIANG_VIEN`, `HOC_VIEN`, `QUAN_TRI`) và `trangthai` (`Hoạt động` / `Đã khóa`).<br>2. Hệ thống kiểm tra `tendangnhap` không rỗng và chưa tồn tại trong `NGUOIDUNG`.<br>3. Quản trị viên nhấn **Lưu tài khoản**.<br>4. Hệ thống ghi nhận vào bảng `NGUOIDUNG` và hiển thị danh sách cập nhật.<br><br>**Rẽ nhánh 1 (Trùng tên đăng nhập):**<br>2.1. Hệ thống phát hiện `tendangnhap` đã tồn tại (`UNIQUE`).<br>3.1. Hệ thống báo lỗi *"Tên đăng nhập đã được sử dụng"* và yêu cầu nhập lại ở bước 1. |
| **`<Extend Use Case>`** | **`QuanLy2KhoaHocVaGiaiDoanLoTrinh`**<br>1. Giáo vụ chọn Khóa học (`KH-ENG` hệ `TIENG_ANH_2KN` hoặc `KH-THCB` hệ `TIN_HOC_VP`) để cập nhật mô tả, hoặc khai báo/cập nhật Giai đoạn / Lộ trình (`GIAIDOAN_LOTRINH`): nhập `magiaidoan`, `tenlotrinh`, chọn `loai_phanhe` (`GIAI_DOAN` / `LO_TRINH_CHUAN`), `thutu`, `mucdiem_muctieu` (`450+`, `650+` đối với TOEIC; `NULL` đối với Tin học), `sobuoi` (`24`, `30`, `18`).<br>2. Hệ thống kiểm tra ràng buộc `BR01`: chỉ duy trì đúng 02 khóa học chuẩn, `sobuoi > 0` và `magiaidoan` không trùng lặp.<br>3. Giáo vụ nhấn **Lưu thông tin**.<br>4. Hệ thống lưu dữ liệu vào bảng `KHOAHOC` và `GIAIDOAN_LOTRINH` (`BM-02` Phần A).<br><br>**Rẽ nhánh 1 (Vượt ngoài danh mục 02 khóa học hoặc sai số buổi):**<br>2.1. Dữ liệu nhập thiếu `tenlotrinh`, `sobuoi <= 0` hoặc trùng `magiaidoan`.<br>3.1. Hệ thống báo lỗi ràng buộc và yêu cầu hiệu chỉnh ở bước 1. |
| **`<Extend Use Case>`** | **`ThietLapKhungBaiHocVaTaiLieuGoc`**<br>1. Giáo vụ chọn một `GIAIDOAN_LOTRINH` (`GD-ENG-450`, `GD-ENG-650` hoặc `LT-THCB`), nhập từng bài học chuẩn từ `Buổi 1` đến `Buổi N` (`buoithu`, `tenbaihoc`, `kynang_trongtam`, `tomtat_noidung`).<br>2. Giáo vụ tải lên **một hoặc nhiều tệp học liệu gốc** cho mỗi buổi học (ví dụ `.mp3` Listening + `.pdf` Reading, hoặc `.pptx` slide + `.xlsx` bài mẫu).<br>3. Hệ thống kiểm tra ràng buộc `BR02`: `1 <= buoithu <= GIAIDOAN_LOTRINH.sobuoi`, không trùng `(magiaidoan, buoithu)`, và mỗi tệp lưu vào `TAILIEU_BAIHOC` thỏa Exclusive Arc (`makhung IS NOT NULL AND mabaihoc IS NULL`).<br>4. Giáo vụ nhấn **Lưu Khung Bài học**.<br>5. Hệ thống cập nhật `KHUNG_BAIHOC` và `TAILIEU_BAIHOC` (`BM-02` Phần B).<br><br>**Rẽ nhánh 1 (Trùng thứ tự buổi hoặc vượt tổng số buổi):**<br>3.1. `buoithu` bị trùng trong cùng `magiaidoan` hoặc lớn hơn `sobuoi`.<br>4.1. Hệ thống chặn lưu, thông báo rõ số buổi hợp lệ (`1..N`) và quay lại bước 1. |
| **`<Extend Use Case>`** | **`QuanLyPhongHocVaCaHocCoDinh`**<br>1. Giáo vụ thêm/cập nhật Phòng học (`maphong`, `tenphong`, `loaiphong`: `PHONG_LT` / `PHONG_MAY`, `succhua` ví dụ `25`, `trangthai`) hoặc Ca học cố định (`macahoc`, `tencahoc`, `cacthu`: `2-4-6` / `3-5-7`, `khunggio`, `sobuoi_tuan = 3`).<br>2. Hệ thống kiểm tra `succhua > 0` (`BR05`), không trùng `maphong` / `macahoc`.<br>3. Giáo vụ nhấn **Lưu danh mục**.<br>4. Hệ thống lưu vào bảng `PHONGHOC` và `CAHOC` (`BM-03`).<br><br>**Rẽ nhánh 1 (Sức chứa không hợp lệ hoặc trùng mã):**<br>2.1. `succhua <= 0` hoặc mã đã tồn tại.<br>3.1. Hệ thống báo lỗi miền giá trị / trùng mã và yêu cầu nhập lại ở bước 1. |
| **`<Extend Use Case>`** | **`QuanLyHoSoGiangVienGiaoVu`**<br>1. Giáo vụ nhập hồ sơ Giảng viên (`magv`, `hoten`, `ngaysinh`, `gioitinh`, `sodienthoai`, `email`, `chuyenmon`: `TIENG_ANH` / `TIN_HOC`, `bangcap`, `trangthai`).<br>2. Hệ thống kiểm tra thông tin bắt buộc và sinh tài khoản `NGUOIDUNG` tương ứng (vai trò `GIANG_VIEN`) gắn vào `GIANGVIEN.mand` (`UNIQUE`).<br>3. Giáo vụ nhấn **Lưu hồ sơ Giảng viên**.<br>4. Hệ thống cập nhật `NGUOIDUNG` và `GIANGVIEN` (`BM-04`).<br><br>**Rẽ nhánh 1 (Thiếu thông tin bắt buộc hoặc sai tổ chuyên môn):**<br>2.1. Bỏ trống `hoten`, `sodienthoai` hoặc chưa chọn `chuyenmon` (`TIENG_ANH` / `TIN_HOC`).<br>3.1. Hệ thống cảnh báo thiếu trường bắt buộc và yêu cầu bổ sung tại bước 1. |

*Bảng 6‑1: Mô tả use-case Phân hệ 1 – Quản lý Danh mục Đào tạo & Tài khoản*

---

### 6.3 Sơ đồ dữ liệu của chức năng 1
Các bảng dữ liệu trong Chương 5 tham gia trực tiếp vào Phân hệ 1 bao gồm **09 bảng**: `NGUOIDUNG`, `GIANGVIEN`, `NHANVIEN_GIAOVU`, `KHOAHOC`, `GIAIDOAN_LOTRINH`, `KHUNG_BAIHOC`, `TAILIEU_BAIHOC`, `PHONGHOC`, `CAHOC` (như thể hiện tại Hình 6‑3):

```mermaid
erDiagram
    NGUOIDUNG ||--o| GIANGVIEN : "mand (UNIQUE)"
    NGUOIDUNG ||--o| NHANVIEN_GIAOVU : "mand (UNIQUE)"
    KHOAHOC ||--|{ GIAIDOAN_LOTRINH : "chia_thanh"
    GIAIDOAN_LOTRINH ||--|{ KHUNG_BAIHOC : "gom_khung_buoi"
    KHUNG_BAIHOC ||--o{ TAILIEU_BAIHOC : "dinh_kem_nhieu_file"

    PHONGHOC {
        varchar maphong PK
        varchar tenphong
        varchar loaiphong
        int succhua
        varchar trangthai
    }
    CAHOC {
        varchar macahoc PK
        varchar tencahoc
        varchar cacthu
        varchar khunggio
        int sobuoi_tuan
    }
```
*Hình 6‑3. Sơ đồ dữ liệu của Phân hệ 1 (Chuẩn 1NF–3NF)*

---

### 6.4 Sơ đồ tuần tự của chức năng 1
Sơ đồ tuần tự mô tả luồng Giáo vụ thiết lập **Giai đoạn / Lộ trình**, **Khung Bài học (`Buổi 1..N`)** và **đính kèm nhiều tệp tài liệu gốc (`TAILIEU_BAIHOC`)** được thể hiện tại Hình 6‑4:

```mermaid
sequenceDiagram
    autonumber
    actor GVU as Nhân viên Giáo vụ
    participant UI as Giao diện Quản lý Danh mục (BM-02)
    participant CTRL as Dịch vụ Danh mục Đào tạo
    participant DB as Cơ sở dữ liệu (16 Bảng)

    GVU->>UI: Chọn Khóa học (KH-ENG / KH-THCB) & Giai đoạn/Lộ trình
    UI->>CTRL: Lấy thông tin GIAIDOAN_LOTRINH & danh sách KHUNG_BAIHOC
    CTRL->>DB: Truy vấn GIAIDOAN_LOTRINH, KHUNG_BAIHOC, TAILIEU_BAIHOC
    DB-->>CTRL: Trả về danh sách buổi học & tài liệu hiện có
    CTRL-->>UI: Hiển thị Khung chương trình (Buổi 1..N)

    GVU->>UI: Thêm/Sửa Bài học chuẩn (buoithu, tenbaihoc, kynang) & Upload nhiều file (.mp3, .pdf...)
    UI->>CTRL: Gửi dữ liệu bài học + Danh sách file đính kèm
    CTRL->>CTRL: Kiểm tra 1 <= buoithu <= sobuoi & không trùng (magiaidoan, buoithu) (BR02)
    alt Vi phạm thứ tự buổi hoặc thiếu thông tin bắt buộc
        CTRL-->>UI: Trả về thông báo lỗi ràng buộc BR02
        UI-->>GVU: Hiển thị cảnh báo yêu cầu điều chỉnh
    else Hợp lệ
        CTRL->>DB: Lưu bản ghi vào KHUNG_BAIHOC (lấy makhung)
        CTRL->>DB: Lưu từng file vào TAILIEU_BAIHOC (makhung = PK, mabaihoc = NULL)
        DB-->>CTRL: Xác nhận lưu thành công chuẩn 1NF
        CTRL-->>UI: Trả về Khung Bài học & danh sách file đã đính kèm
        UI-->>GVU: Cập nhật giao diện thành công
    end
```
*Hình 6‑4. Sơ đồ tuần tự của Phân hệ 1 – Thiết lập Khung Bài học & Tài liệu gốc nhiều file*
