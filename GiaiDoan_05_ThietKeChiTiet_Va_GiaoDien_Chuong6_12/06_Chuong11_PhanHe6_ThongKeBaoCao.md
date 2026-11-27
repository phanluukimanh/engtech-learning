# Chương 11. THIẾT KẾ CHO PHÂN HỆ 6: THỐNG KÊ TÌNH HÌNH TƯ VẤN, MỞ LỚP – SĨ SỐ & BÀI TẬP RÈN LUYỆN

Phân hệ 6 hiện thực hóa **Mục I.3 – 03 Chức năng Thống kê Đào tạo (Báo cáo Tuần 3)** (**Module M6** – Biểu mẫu **`BM-07`**), thực hiện truy vấn tổng hợp (`COUNT`, `GROUP BY`, `LEFT JOIN`) trực tiếp trên nền 16 bảng CSDL để phục vụ **Nhân viên Giáo vụ** và **Quản trị viên / Quản lý Trung tâm** theo dõi hiệu quả tư vấn tuyển sinh, tình hình vận hành phòng/ca – tỷ lệ lấp đầy lớp và tiến độ nộp bài tập rèn luyện.

### 11.1 Sơ đồ chức năng 6
Nhánh chức năng **6. Thống kê Tư vấn, Lớp học, Sĩ số & Bài tập rèn luyện** được trích từ Sơ đồ phân rã chức năng tổng thể (Hình 4‑3) như thể hiện tại Hình 11‑1:

```mermaid
flowchart TD
    F6["6. Thống kê Tư vấn, Lớp học,<br/>Sĩ số & Bài tập rèn luyện<br/>(Mục I.3 - BM-07)"]
    F6 --> F6_1["6.1 Thống kê Phiếu đăng ký Tư vấn<br/>(Đã liên lạc / Chờ liên lạc / Chuyển đổi)"]
    F6 --> F6_2["6.2 Thống kê Tình hình Mở lớp, Sĩ số,<br/>Tỷ lệ lấp đầy & Sử dụng Phòng/Ca"]
    F6 --> F6_3["6.3 Thống kê Tình trạng Nộp bài tập<br/>rèn luyện theo Lớp học & Buổi học"]
```
*Hình 11‑1. Sơ đồ chức năng Phân hệ 6 – Thống kê & Báo cáo Đào tạo*

---

### 11.2 Sơ đồ use-case của chức năng 6
Sơ đồ Use-case của Phân hệ **Thống kê Đào tạo (`BM-07`)** được thể hiện tại Hình 11‑2:

```mermaid
flowchart LR
    GVU(["Actor: Nhân viên Giáo vụ"])
    QTV(["Actor: Quản trị viên /<br/>Quản lý Trung tâm"])

    subgraph UC_CN6["Phân hệ 6: Thống kê Đào tạo Tự động (BM-07)"]
        UC6_MAIN(("Khai thác 03 Báo cáo<br/>Thống kê Đào tạo"))
        UC6_1(("ThongKePhieuDangKyTuVan"))
        UC6_2(("ThongKeMoLopSiSoVaPhongCaCoDinh"))
        UC6_3(("ThongKeTinhHinhNopBaiTapTheoLop"))
        UC6_4(("LocVaXuatBaoCaoBM07"))
    end

    GVU --- UC6_MAIN
    QTV --- UC6_MAIN
    UC6_1 -.->|"<<extend>>"| UC6_MAIN
    UC6_2 -.->|"<<extend>>"| UC6_MAIN
    UC6_3 -.->|"<<extend>>"| UC6_MAIN
    UC6_4 -.->|"<<extend>>"| UC6_MAIN
```
*Hình 11‑2. Sơ đồ Use-case của Phân hệ 6*

Bảng 11‑1 mô tả chi tiết kịch bản Use-case của Phân hệ 6 theo đúng quy chuẩn (bao gồm các công thức tính toán ở `BR15` và rẽ nhánh kiểm tra bộ lọc):

| Mục | Nội dung chi tiết |
| :--- | :--- |
| **Tên Use case** | Khai thác 03 Báo cáo Thống kê Đào tạo |
| **Actor** | Nhân viên Giáo vụ, Quản trị viên / Quản lý Trung tâm |
| **Mô tả** | Tự động tổng hợp và trực quan hóa **03 nhóm số liệu thống kê cốt lõi** theo bộ lọc thời gian, hệ đào tạo, khóa học, giai đoạn/lộ trình và lớp học: (1) Thống kê Phiếu đăng ký tư vấn & tỷ lệ chuyển đổi học viên; (2) Thống kê Mở lớp, sĩ số, chỗ trống, tỷ lệ lấp đầy & tình trạng sử dụng Phòng/Ca cố định (`BM-07` Phần A); (3) Thống kê Tình trạng nộp bài tập rèn luyện theo lớp (`Đúng hạn` / `Trễ hạn` / `Quá hạn` tính động – `BM-07` Phần B). |
| **Pre-conditions** | Actor đã đăng nhập thành công với vai trò `GIAO_VU` hoặc `QUAN_TRI`. |
| **Post-conditions** | * **Success:** Hệ thống hiển thị chính xác bảng số liệu, biểu đồ tổng hợp và hỗ trợ xuất báo cáo theo mẫu `BM-07`.<br>* **Fail:** Thông báo rõ khi khoảng thời gian lọc không hợp lệ hoặc chưa có dữ liệu phát sinh thỏa điều kiện lọc. |
| **Luồng sự kiện chính** | 1. Actor chọn phân hệ **Báo cáo & Thống kê (`BM-07`)**.<br>2. Hệ thống hiển thị bộ lọc tổng hợp (`Từ ngày – Đến ngày`, `Hệ đào tạo`, `Khóa học`, `Giai đoạn/Lộ trình`, `Lớp học`) và 03 khu vực báo cáo.<br>3. Extend Use Case `ThongKePhieuDangKyTuVan`<br>4. Extend Use Case `ThongKeMoLopSiSoVaPhongCaCoDinh`<br>5. Extend Use Case `ThongKeTinhHinhNopBaiTapTheoLop`<br>6. Extend Use Case `LocVaXuatBaoCaoBM07`. |
| **Luồng sự kiện phụ** | 1. Actor nhấn **Đặt lại bộ lọc / Thoát**.<br>2. Hệ thống khôi phục bộ lọc mặc định hoặc quay về màn hình chính. |
| **`<Extend Use Case>`** | **`ThongKePhieuDangKyTuVan`** *(Thống kê 1)*<br>1. Hệ thống truy vấn `DANGKY_TUVAN` kết nối `KHOAHOC`, `GIAIDOAN_LOTRINH` theo khoảng `ngaygui`.<br>2. Tính `Tổng số phiếu`, số phiếu `Chờ liên lạc`, số phiếu `Đã liên lạc`, số phiếu đã chuyển đổi sang `HOCVIEN` (`mahv_chuyendoi IS NOT NULL`) và phân bố theo khóa (`KH-ENG: 450+ / 650+`, `KH-THCB`).<br>3. Hiển thị bảng tổng hợp và tỷ lệ xử lý liên lạc. |
| **`<Extend Use Case>`** | **`ThongKeMoLopSiSoVaPhongCaCoDinh`** *(Thống kê 2 – `BM-07` Phần A)*<br>1. Hệ thống truy vấn `LOPHOC` kết nối `GIAIDOAN_LOTRINH`, `KHOAHOC`, `PHONGHOC`, `CAHOC`.<br>2. Thống kê số lớp theo 04 trạng thái (`Đang tuyển sinh`, `Đang học`, `Đã kết thúc`, `Đã hủy`) và áp dụng công thức `BR15`:<br>   * $\text{Số chỗ còn trống} = \text{siso\_toida} - \text{siso\_hientai}$<br>   * $\text{Tỷ lệ lấp đầy (\%)} = \frac{\text{siso\_hientai}}{\text{siso\_toida}} \times 100\%$.<br>3. Tổng hợp ma trận sử dụng **Phòng học cố định $\times$ Ca học cố định** (đánh dấu phòng–ca đang có lớp hoạt động và phòng–ca còn trống). |
| **`<Extend Use Case>`** | **`ThongKeTinhHinhNopBaiTapTheoLop`** *(Thống kê 3 – `BM-07` Phần B)*<br>1. Hệ thống truy vấn `BAITAP` (nối `BAIHOC_LOP` $\rightarrow$ `LOPHOC`) và thực hiện `GHIDANH LEFT JOIN BAINOP_HV` đối với các học viên có `GHIDANH.trangthai = 'Đang học'`.<br>2. Đếm số bài tập đã giao, số lượt `Đúng hạn`, `Trễ hạn`, và tính động số lượt chưa nộp khi đã qua `hannop` (`Quá hạn`, `BR13`).<br>3. Tính $\text{Tỷ lệ hoàn thành nộp bài (\%)} = \frac{\text{Số HV nộp Đúng hạn} + \text{Trễ hạn}}{\text{siso\_hientai}} \times 100\%$ (`BR15`). |
| **`<Extend Use Case>`** | **`LocVaXuatBaoCaoBM07`**<br>1. Actor thay đổi điều kiện lọc (`Từ ngày – Đến ngày`, `Khóa học`, `Giai đoạn/Lộ trình`, `Lớp học`) và nhấn **Áp dụng** hoặc **Xuất Báo cáo `BM-07`**.<br>2. Hệ thống cập nhật lại đồng thời cả 03 bảng thống kê hoặc kết xuất mẫu biểu `BM-07`.<br><br>**Rẽ nhánh 1 (Khoảng ngày lọc không hợp lệ):**<br>1.1. Actor chọn `Từ ngày > Đến ngày`.<br>2.1. Hệ thống báo lỗi *"Ngày bắt đầu không được lớn hơn ngày kết thúc"* và yêu cầu chọn lại.<br><br>**Rẽ nhánh 2 (Không có dữ liệu khớp bộ lọc):**<br>2.2. Kết quả truy vấn trả về 0 bản ghi.<br>3.2. Hệ thống hiển thị trạng thái rỗng thân thiện (*"Không có dữ liệu phù hợp trong khoảng thời gian đã chọn"*) với các chỉ số bằng `0`. |

*Bảng 11‑1: Mô tả use-case Phân hệ 6 – Thống kê & Báo cáo Đào tạo*

---

### 11.3 Sơ đồ dữ liệu của chức năng 6
Các bảng dữ liệu trong Chương 5 tham gia vào truy vấn tổng hợp của Phân hệ 6 bao gồm **10 bảng**: `DANGKY_TUVAN`, `KHOAHOC`, `GIAIDOAN_LOTRINH`, `LOPHOC`, `PHONGHOC`, `CAHOC`, `GHIDANH`, `BAIHOC_LOP`, `BAITAP`, `BAINOP_HV` (như thể hiện tại Hình 11‑3):

```mermaid
erDiagram
    KHOAHOC ||--|{ GIAIDOAN_LOTRINH : "nhom_khoa"
    KHOAHOC ||--o{ DANGKY_TUVAN : "thong_ke_tu_van"
    GIAIDOAN_LOTRINH ||--o{ LOPHOC : "thong_ke_lop"
    PHONGHOC ||--o{ LOPHOC : "cong_suat_phong"
    CAHOC ||--o{ LOPHOC : "su_dung_ca"
    LOPHOC ||--o{ GHIDANH : "si_so_hien_tai"
    LOPHOC ||--|{ BAIHOC_LOP : "buoi_hoc"
    BAIHOC_LOP ||--o{ BAITAP : "so_bai_tap"
    BAITAP ||--o{ BAINOP_HV : "tien_do_nop"
```
*Hình 11‑3. Sơ đồ dữ liệu của Phân hệ 6 (Chuẩn 1NF–3NF)*

---

### 11.4 Sơ đồ tuần tự của chức năng 6
Sơ đồ tuần tự mô tả luồng **Giáo vụ / Quản lý Trung tâm** lọc dữ liệu và hệ thống truy vấn đồng thời **03 báo cáo thống kê `BM-07`** được thể hiện tại Hình 11‑4:

```mermaid
sequenceDiagram
    autonumber
    actor QL as Giáo vụ / Quản lý Trung tâm
    participant UI as Giao diện Thống kê (BM-07)
    participant CTRL as Dịch vụ Thống kê Đào tạo
    participant DB as Cơ sở dữ liệu (16 Bảng)

    QL->>UI: Chọn bộ lọc (Từ ngày - Đến ngày, Khóa/Giai đoạn, Lớp học) & Nhấn Xem báo cáo
    UI->>CTRL: Gửi tham số bộ lọc thống kê
    CTRL->>CTRL: Kiểm tra tính hợp lệ của khoảng ngày (Từ ngày <= Đến ngày)

    alt Khoảng ngày lọc không hợp lệ
        CTRL-->>UI: Trả về thông báo lỗi bộ lọc thời gian
        UI-->>QL: Hiển thị cảnh báo yêu cầu chọn lại ngày
    else Bộ lọc hợp lệ
        CTRL->>DB: Truy vấn 1: GROUP BY DANGKY_TUVAN (Chờ liên lạc / Đã liên lạc / Chuyển đổi)
        CTRL->>DB: Truy vấn 2: LOPHOC, PHONGHOC, CAHOC (Sĩ số, Tỷ lệ lấp đầy, Ma trận Phòng x Ca)
        CTRL->>DB: Truy vấn 3: BAITAP & GHIDANH LEFT JOIN BAINOP_HV (Đúng hạn / Trễ hạn / Quá hạn)
        DB-->>CTRL: Trả về kết quả tổng hợp 3 nhóm số liệu
        CTRL->>CTRL: Tính tỷ lệ lấp đầy (%) & tỷ lệ hoàn thành nộp bài (%) (BR15)
        CTRL-->>UI: Trả về bộ dữ liệu hoàn chỉnh cho Dashboard & BM-07
        UI-->>QL: Hiển thị 3 Bảng Thống kê & Biểu đồ trực quan
    end
```
*Hình 11‑4. Sơ đồ tuần tự của Phân hệ 6 – Tổng hợp 03 Báo cáo Thống kê (`BM-07`)*
