# Chương 7. THIẾT KẾ CHO PHÂN HỆ 2: KHÁCH ĐĂNG KÝ TƯ VẤN & GIÁO VỤ LIÊN LẠC QUA ZALO / FACEBOOK / SĐT / EMAIL

Phân hệ 2 hiện thực hóa **Chức năng 1 (Báo cáo Tuần 3)** (**Module M2** – Biểu mẫu **`BM-01`**), phục vụ **khách truy cập Web / người quan tâm** để lại thông tin đăng ký tư vấn khóa học (không cần đăng nhập) và giúp **Nhân viên Giáo vụ** chủ động liên hệ tư vấn qua kênh phù hợp (**Zalo / Facebook / SĐT / Email**), ghi nhận kết quả trao đổi (`ghichu_tuvan`), cập nhật trạng thái `Đã liên lạc` và chuyển đổi 1 chạm thành hồ sơ Học viên (`mahv_chuyendoi`).

### 7.1 Sơ đồ chức năng 2
Nhánh chức năng **2. Khách Đăng ký Tư vấn & Giáo vụ Liên lạc Zalo/FB/SĐT/Email** được trích từ Sơ đồ phân rã chức năng tổng thể (Hình 4‑3) như thể hiện tại Hình 7‑1:

```mermaid
flowchart TD
    F2["2. Khách Đăng ký Tư vấn & Giáo vụ<br/>Liên lạc Zalo/FB/SĐT/Email<br/>(Chức năng 1 - BM-01)"]
    F2 --> F2_1["2.1 Khách vào Web nhập TT Đăng ký<br/>tư vấn (Email, FB/Zalo, SĐT) & Câu hỏi"]
    F2 --> F2_2["2.2 Nhân viên Giáo vụ tiếp nhận danh sách<br/>Phiếu trạng thái Chờ liên lạc"]
    F2 --> F2_3["2.3 Liên hệ Zalo/FB/SĐT/Email, ghi chú,<br/>Đã liên lạc & Chuyển đổi Học viên"]
```
*Hình 7‑1. Sơ đồ chức năng Phân hệ 2 – Đăng ký Tư vấn Trực tuyến & Liên lạc lại*

---

### 7.2 Sơ đồ use-case của chức năng 2
Sơ đồ Use-case của Phân hệ **Khách Đăng ký Tư vấn & Giáo vụ Liên lạc** được thể hiện tại Hình 7‑2:

```mermaid
flowchart LR
    KH(["Actor: Học viên / Người quan tâm<br/>(Khách truy cập Web)"])
    GVU(["Actor: Nhân viên Giáo vụ"])

    subgraph UC_CN2["Phân hệ 2: Đăng ký Tư vấn & Giáo vụ Liên lạc (BM-01)"]
        UC2_MAIN(("Quản lý Đăng ký Tư vấn<br/>& Liên lạc Khách hàng"))
        UC2_1(("TraCuuKhoaHocVaLopTuyenSinh"))
        UC2_2(("GuiPhieuDangKyTuVanWeb"))
        UC2_3(("LocPhieuChoLienLacVaLienHeTuVan"))
        UC2_4(("ChuyenDoiPhieuThanhHoSoHocVien"))
    end

    KH --- UC2_MAIN
    GVU --- UC2_MAIN
    UC2_1 -.->|"<<extend>>"| UC2_MAIN
    UC2_2 -.->|"<<extend>>"| UC2_MAIN
    UC2_3 -.->|"<<extend>>"| UC2_MAIN
    UC2_4 -.->|"<<extend>>"| UC2_MAIN
```
*Hình 7‑2. Sơ đồ Use-case của Phân hệ 2*

Bảng 7‑1 mô tả chi tiết kịch bản Use-case của Phân hệ 2 theo đúng quy chuẩn:

| Mục | Nội dung chi tiết |
| :--- | :--- |
| **Tên Use case** | Quản lý Đăng ký Tư vấn & Liên lạc Khách hàng |
| **Actor** | Học viên / Người quan tâm *(Khách truy cập Web)*, Nhân viên Giáo vụ |
| **Mô tả** | Khách truy cập trang Web (chưa cần tài khoản đăng nhập) tra cứu 02 khóa học, giai đoạn/lộ trình và lịch lớp đang tuyển sinh, sau đó gửi `Phiếu Đăng ký Tư vấn (BM-01)` kèm ít nhất 01 kênh liên hệ (`SĐT`, `Email` hoặc `Facebook / Zalo`). Nhân viên Giáo vụ tiếp nhận các phiếu `Chờ liên lạc`, chủ động liên hệ tư vấn qua kênh phù hợp (**Zalo / Facebook / SĐT / Email**), ghi nhận `ghichu_tuvan`, cập nhật `Đã liên lạc` và có thể chuyển đổi 1 chạm sang hồ sơ `HOCVIEN` nếu khách đồng ý đăng ký học. |
| **Pre-conditions** | * Đối với Khách truy cập Web: không yêu cầu đăng nhập.<br>* Đối với Nhân viên Giáo vụ: đã đăng nhập với vai trò `GIAO_VU`. |
| **Post-conditions** | * **Success:** Phiếu `DANGKY_TUVAN` được lưu hợp lệ với trạng thái `Chờ liên lạc` hoặc được cập nhật sang `Đã liên lạc` (kèm `manv_giaovu`, `kenh_lienlac`, `ngaylienlac`, `ghichu_tuvan`) và có thể liên kết `mahv_chuyendoi` sang `HOCVIEN`.<br>* **Fail:** Hệ thống từ chối lưu khi thiếu `hoten` hoặc bỏ trống cả 03 kênh liên hệ (`sodienthoai`, `email`, `facebook_zalo`). |
| **Luồng sự kiện chính** | 1. Khách truy cập trang chủ Web hoặc Giáo vụ mở phân hệ **Đăng ký Tư vấn (`BM-01`)**.<br>2. Hệ thống hiển thị thông tin khóa học / lịch lớp đang tuyển sinh (cho Khách) hoặc danh sách hộp thư phiếu tư vấn (cho Giáo vụ).<br>3. Extend Use Case `TraCuuKhoaHocVaLopTuyenSinh`<br>4. Extend Use Case `GuiPhieuDangKyTuVanWeb`<br>5. Extend Use Case `LocPhieuChoLienLacVaLienHeTuVan`<br>6. Extend Use Case `ChuyenDoiPhieuThanhHoSoHocVien`. |
| **Luồng sự kiện phụ** | 1. Actor nhấn **Hủy / Đóng**.<br>2. Hệ thống đóng biểu mẫu đang mở và giữ nguyên dữ liệu cũ. |
| **`<Extend Use Case>`** | **`TraCuuKhoaHocVaLopTuyenSinh`**<br>1. Khách hoặc Giáo vụ xem thông tin 02 khóa học (`KH-ENG` mốc `450+` / `650+`, `KH-THCB`), lịch mở lớp cố định đang `Đang tuyển sinh` kèm Ca học, Phòng học và `Số chỗ còn trống = siso_toida - siso_hientai`.<br>2. Hệ thống truy vấn dữ liệu từ `KHOAHOC`, `GIAIDOAN_LOTRINH`, `LOPHOC`, `PHONGHOC`, `CAHOC` và hiển thị trực quan. |
| **`<Extend Use Case>`** | **`GuiPhieuDangKyTuVanWeb`** *(Khách truy cập Web)*<br>1. Khách nhập `Họ tên` (`hoten`), nhập ít nhất 01 kênh liên hệ (`sodienthoai`, `email`, hoặc `facebook_zalo`), chọn `Nhu cầu` (`Tìm hiểu khóa học` / `Tư vấn lộ trình TOEIC` / `Tư vấn Tin học VP` / `Hỏi lịch khai giảng`), chọn `Khóa quan tâm` (`makhoahoc_quantam`) & `Giai đoạn/Lộ trình` (`magiaidoan_quantam`, tùy chọn) và nhập câu hỏi (`noidung_cauhoi`).<br>2. Hệ thống kiểm tra ràng buộc `BR11`: `hoten` không rỗng và `sodienthoai IS NOT NULL OR email IS NOT NULL OR facebook_zalo IS NOT NULL`.<br>3. Khách nhấn **Gửi đăng ký tư vấn**.<br>4. Hệ thống tự sinh mã phiếu `TV-2026-xxx`, gán `ngaygui = NOW()`, `trangthai = 'Chờ liên lạc'` và lưu vào bảng `DANGKY_TUVAN`.<br>5. Hệ thống hiển thị thông báo tiếp nhận thành công kèm mã phiếu để khách theo dõi.<br><br>**Rẽ nhánh 1 (Thiếu Họ tên hoặc bỏ trống cả 3 kênh liên hệ – Vi phạm `BR11`):**<br>2.1. Khách để trống `hoten` hoặc không nhập bất kỳ kênh liên hệ nào trong 3 trường (`SĐT`, `Email`, `Facebook/Zalo`).<br>3.1. Hệ thống chặn gửi, hiển thị thông báo *"Vui lòng nhập Họ tên và ít nhất 01 kênh liên hệ (SĐT, Email hoặc Facebook/Zalo) để Giáo vụ liên hệ lại"* và yêu cầu nhập lại bước 1. |
| **`<Extend Use Case>`** | **`LocPhieuChoLienLacVaLienHeTuVan`** *(Nhân viên Giáo vụ)*<br>1. Giáo vụ lọc danh sách `DANGKY_TUVAN` theo trạng thái (`Chờ liên lạc` / `Đã liên lạc`), khóa học quan tâm hoặc khoảng ngày gửi.<br>2. Giáo vụ mở chi tiết phiếu `Chờ liên lạc`, xem kênh khách cung cấp và chủ động liên hệ tư vấn trực tiếp ngoài hệ thống qua **Zalo / Facebook / SĐT / Email**.<br>3. Sau khi tư vấn xong, Giáo vụ chọn `kenh_lienlac` (`Zalo`, `Facebook`, `SĐT`, `Email`), nhập kết quả trao đổi vào `ghichu_tuvan` và nhấn **Xác nhận Đã liên lạc**.<br>4. Hệ thống cập nhật `trangthai = 'Đã liên lạc'`, `manv_giaovu`, `ngaylienlac = NOW()` vào bảng `DANGKY_TUVAN` (`BM-01`).<br><br>**Rẽ nhánh 1 (Chưa chọn kênh đã liên lạc):**<br>3.1. Giáo vụ nhấn xác nhận khi chưa chọn `kenh_lienlac`.<br>4.1. Hệ thống yêu cầu chọn kênh đã liên lạc (`Zalo / Facebook / SĐT / Email`) trước khi hoàn tất. |
| **`<Extend Use Case>`** | **`ChuyenDoiPhieuThanhHoSoHocVien`** *(Nhân viên Giáo vụ)*<br>1. Với phiếu đã tư vấn mà khách đồng ý đăng ký học, Giáo vụ nhấn nút **Chuyển thành Hồ sơ Học viên** ngay trên phiếu `BM-01`.<br>2. Hệ thống tự động nạp sẵn `hoten`, `sodienthoai`, `email` từ `DANGKY_TUVAN` sang biểu mẫu tạo `HOCVIEN` (kiểm tra cảnh báo nếu trùng `sodienthoai` trong `HOCVIEN`, `BR08`).<br>3. Giáo vụ bổ sung thông tin còn thiếu (`ngaysinh`, `gioitinh`, `diachi`) và nhấn **Lưu & Chuyển đổi**.<br>4. Hệ thống tạo tài khoản `NGUOIDUNG` (`HOC_VIEN`), tạo bản ghi `HOCVIEN` (`mand`) và cập nhật `DANGKY_TUVAN.mahv_chuyendoi = mahv` để phục vụ Ghi danh xếp lớp (`BM-05`).<br><br>**Rẽ nhánh 1 (Phiếu đã được chuyển đổi trước đó hoặc trùng SĐT Học viên hiện hữu):**<br>2.1. `mahv_chuyendoi IS NOT NULL` hoặc phát hiện `sodienthoai` đã tồn tại ở hồ sơ `HOCVIEN` cũ.<br>3.1. Hệ thống chặn tạo trùng hoặc hiển thị cảnh báo cho phép Giáo vụ chọn liên kết thẳng tới `mahv` sẵn có. |

*Bảng 7‑1: Mô tả use-case Phân hệ 2 – Đăng ký Tư vấn & Giáo vụ Liên lạc*

---

### 7.3 Sơ đồ dữ liệu của chức năng 2
Các bảng dữ liệu trong Chương 5 tham gia trực tiếp vào Phân hệ 2 bao gồm **06 bảng**: `DANGKY_TUVAN`, `KHOAHOC`, `GIAIDOAN_LOTRINH`, `NHANVIEN_GIAOVU`, `HOCVIEN`, `NGUOIDUNG` (như thể hiện tại Hình 7‑3):

```mermaid
erDiagram
    KHOAHOC ||--o{ DANGKY_TUVAN : "makhoahoc_quantam"
    GIAIDOAN_LOTRINH ||--o{ DANGKY_TUVAN : "magiaidoan_quantam"
    NHANVIEN_GIAOVU ||--o{ DANGKY_TUVAN : "manv_giaovu"
    HOCVIEN ||--o{ DANGKY_TUVAN : "mahv_chuyendoi"
    NGUOIDUNG ||--o| HOCVIEN : "mand (UNIQUE)"
    NGUOIDUNG ||--o| NHANVIEN_GIAOVU : "mand (UNIQUE)"

    DANGKY_TUVAN {
        varchar maphieu PK
        datetime ngaygui
        varchar hoten
        varchar sodienthoai
        varchar email
        varchar facebook_zalo
        varchar kenh_lienlac
        text ghichu_tuvan
        varchar trangthai
    }
```
*Hình 7‑3. Sơ đồ dữ liệu của Phân hệ 2 (Chuẩn 1NF–3NF)*

---

### 7.4 Sơ đồ tuần tự của chức năng 2
Sơ đồ tuần tự mô tả luồng **Khách truy cập Web gửi phiếu đăng ký tư vấn** và **Nhân viên Giáo vụ liên hệ tư vấn – ghi chú – cập nhật `Đã liên lạc` / chuyển đổi Học viên** được thể hiện tại Hình 7‑4:

```mermaid
sequenceDiagram
    autonumber
    actor KH as Khách truy cập Web
    actor GVU as Nhân viên Giáo vụ
    participant UI as Giao diện Tư vấn (BM-01)
    participant CTRL as Dịch vụ Tư vấn & Tuyển sinh
    participant DB as Cơ sở dữ liệu (16 Bảng)

    KH->>UI: Nhập Họ tên, >= 1 kênh (SĐT / Email / FB-Zalo), Khóa quan tâm & Câu hỏi
    UI->>CTRL: Gửi yêu cầu tạo Phiếu đăng ký tư vấn
    CTRL->>CTRL: Kiểm tra CHECK >= 1 kênh liên hệ & Họ tên != rỗng (BR11)
    alt Thiếu Họ tên hoặc bỏ trống cả 3 kênh liên hệ
        CTRL-->>UI: Trả về lỗi thiếu kênh liên hệ
        UI-->>KH: Hiển thị thông báo yêu cầu bổ sung
    else Hợp lệ
        CTRL->>DB: INSERT DANGKY_TUVAN (trangthai = 'Chờ liên lạc')
        DB-->>CTRL: Trả về mã phiếu TV-2026-xxx
        CTRL-->>UI: Xác nhận gửi thành công
        UI-->>KH: Hiển thị mã phiếu TV-2026-xxx
    end

    GVU->>UI: Mở danh sách phiếu 'Chờ liên lạc' & Liên hệ qua Zalo/FB/SĐT/Email
    GVU->>UI: Chọn kenh_lienlac, nhập ghichu_tuvan & bấm Xác nhận Đã liên lạc
    UI->>CTRL: Gửi yêu cầu cập nhật xử lý phiếu tư vấn
    CTRL->>DB: UPDATE DANGKY_TUVAN SET trangthai='Đã liên lạc', manv_giaovu, kenh_lienlac, ngaylienlac, ghichu_tuvan
    DB-->>CTRL: Xác nhận cập nhật thành công
    CTRL-->>UI: Trả về trạng thái mới (kèm tùy chọn Chuyển đổi sang HOCVIEN)
    UI-->>GVU: Hiển thị phiếu 'Đã liên lạc'
```
*Hình 7‑4. Sơ đồ tuần tự của Phân hệ 2 – Tiếp nhận & Xử lý Đăng ký Tư vấn (`BM-01`)*
