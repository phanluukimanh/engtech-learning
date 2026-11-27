# Chương 10. THIẾT KẾ CHO PHÂN HỆ 5: QUẢN LÝ BÀI HỌC, ĐA FILE TÀI LIỆU & GIAO – NỘP/NỘP LẠI – NHẬN XÉT BÀI TẬP (LMS)

Phân hệ 5 hiện thực hóa **Chức năng 5, 6, 7 (Báo cáo Tuần 3)** (**Module M5** – Biểu mẫu **`BM-02`** Phần B, **`BM-06`**), cung cấp không gian hỗ trợ dạy – học trực tuyến gắn liền với từng lớp học chính thức: Giảng viên cập nhật bài học & đính kèm nhiều tệp tài liệu theo buổi (`BAIHOC_LOP`, `TAILIEU_BAIHOC`); giao bài tập rèn luyện theo buổi (`BAITAP` gắn `mabaihoc`); Học viên nộp hoặc nộp lại file bài làm trực tuyến (`BAINOP_HV`) khi chưa được chấm; hệ thống tự động phân loại `Đúng hạn` / `Trễ hạn` (tính động `Quá hạn` qua `GHIDANH LEFT JOIN BAINOP_HV`); và Giảng viên ghi nhận xét sửa bài chi tiết (`nhanxet_gv`).

### 10.1 Sơ đồ chức năng 5
Nhánh chức năng **5. Quản lý Bài học, Đa file Tài liệu & Giao – Nộp/Nộp lại – Nhận xét Bài tập (LMS)** được trích từ Sơ đồ phân rã chức năng tổng thể (Hình 4‑3) như thể hiện tại Hình 10‑1:

```mermaid
flowchart TD
    F5["5. Quản lý Bài học, Đa file Tài liệu &<br/>Giao - Nộp/Nộp lại - Nhận xét BT<br/>(Chức năng 5, 6, 7 - BM-02, BM-06)"]
    F5 --> F5_1["5.1 Cập nhật Bài học & Đăng tải<br/>đa file Tài liệu theo từng Buổi (CN5)"]
    F5 --> F5_2["5.2 Học viên xem Bài học &<br/>Tải các file tài liệu theo buổi (CN5)"]
    F5 --> F5_3["5.3 Giảng viên giao Bài tập rèn luyện<br/>theo buổi kèm Hạn nộp (CN6)"]
    F5 --> F5_4["5.4 Học viên nộp / nộp lại File bài làm<br/>(Đúng hạn / Trễ hạn, Quá hạn động) (CN6)"]
    F5 --> F5_5["5.5 Giảng viên chấm bài & Ghi nhận xét<br/>sửa bài chi tiết cho Học viên (CN7)"]
```
*Hình 10‑1. Sơ đồ chức năng Phân hệ 5 – Bài học, Tài liệu & Bài tập LMS*

---

### 10.2 Sơ đồ use-case của chức năng 5
Sơ đồ Use-case của Phân hệ **Quản lý Bài học, Tài liệu & Giao – Nộp – Nhận xét Bài tập** được thể hiện tại Hình 10‑2:

```mermaid
flowchart LR
    GV(["Actor: Giảng viên"])
    HV(["Actor: Học viên"])

    subgraph UC_CN5["Phân hệ 5: Bài học, Tài liệu & Bài tập LMS (BM-02, BM-06)"]
        UC5_MAIN(("Hỗ trợ Dạy - Học &<br/>Bài tập rèn luyện (LMS)"))
        UC5_1(("CapNhatBaiHocVaDangDaFileTaiLieu"))
        UC5_2(("XemBaiHocVaTaiTaiLieuBuoiHoc"))
        UC5_3(("GiaoBaiTapRenLuyenTheoBuoi"))
        UC5_4(("NopVaNopLaiBaiTapTrucTuyen"))
        UC5_5(("ChamBaiVaGhiNhanXetSuaBai"))
    end

    GV --- UC5_MAIN
    HV --- UC5_MAIN
    UC5_1 -.->|"<<extend>>"| UC5_MAIN
    UC5_2 -.->|"<<extend>>"| UC5_MAIN
    UC5_3 -.->|"<<extend>>"| UC5_MAIN
    UC5_4 -.->|"<<extend>>"| UC5_MAIN
    UC5_5 -.->|"<<extend>>"| UC5_MAIN
```
*Hình 10‑2. Sơ đồ Use-case của Phân hệ 5*

Bảng 10‑1 mô tả chi tiết kịch bản Use-case của Phân hệ 5 theo đúng quy chuẩn (bao gồm các rẽ nhánh phân quyền, hạn nộp và khóa nộp lại sau khi đã nhận xét):

| Mục | Nội dung chi tiết |
| :--- | :--- |
| **Tên Use case** | Hỗ trợ Dạy – Học & Bài tập rèn luyện theo buổi (LMS) |
| **Actor** | Giảng viên, Học viên |
| **Mô tả** | Hỗ trợ Giảng viên quản lý nội dung bài học từng buổi (`BAIHOC_LOP`), đính kèm nhiều tệp học liệu vào `TAILIEU_BAIHOC`, giao bài tập rèn luyện (`BAITAP` nối trực tiếp `mabaihoc` $\rightarrow$ `BAIHOC_LOP`), chấm và ghi nhận xét sửa bài chi tiết (`nhanxet_gv`). Đồng thời cho phép Học viên xem bài học, tải tài liệu, nộp/nộp lại bài làm trực tuyến (`BAINOP_HV`) và xem lời nhận xét sửa bài (`BM-06`). |
| **Pre-conditions** | * Giảng viên đăng nhập (`GIANG_VIEN`) và phải là giảng viên được phân công phụ trách lớp (`LOPHOC.magv`, `BR12`).<br>* Học viên đăng nhập (`HOC_VIEN`) và phải có phiếu ghi danh hiệu lực trong lớp (`GHIDANH`, `BR12`). |
| **Post-conditions** | * **Success:** Nội dung buổi học, danh sách nhiều tệp tài liệu, bài tập rèn luyện, bài nộp của học viên (`Đúng hạn` / `Trễ hạn`) và nhận xét chi tiết của giảng viên được lưu đồng bộ vào CSDL.<br>* **Fail:** Chặn truy cập trái lớp, chặn nộp lại khi giảng viên đã chấm nhận xét, hoặc báo lỗi thiếu tệp/hạn nộp. |
| **Luồng sự kiện chính** | 1. Giảng viên hoặc Học viên chọn lớp học phụ trách / đang theo học.<br>2. Hệ thống hiển thị không gian lớp học theo trình tự `Buổi 1` $\rightarrow$ `Buổi N` (`BAIHOC_LOP`).<br>3. Extend Use Case `CapNhatBaiHocVaDangDaFileTaiLieu`<br>4. Extend Use Case `XemBaiHocVaTaiTaiLieuBuoiHoc`<br>5. Extend Use Case `GiaoBaiTapRenLuyenTheoBuoi`<br>6. Extend Use Case `NopVaNopLaiBaiTapTrucTuyen`<br>7. Extend Use Case `ChamBaiVaGhiNhanXetSuaBai`. |
| **Luồng sự kiện phụ** | 1. Actor nhấn **Quay lại danh sách lớp**.<br>2. Hệ thống đóng màn hình chi tiết buổi học và trở về trang lớp học. |
| **`<Extend Use Case>`** | **`CapNhatBaiHocVaDangDaFileTaiLieu`** *(Giảng viên – Chức năng 5)*<br>1. Giảng viên chọn một buổi học thuộc `BAIHOC_LOP` của lớp mình phụ trách, chỉnh sửa `tenbaihoc`, `tomtat_noidung`, `ngayhoc_thucte` và chọn tải lên một hoặc nhiều tệp tài liệu (`.mp3`, `.pdf`, `.docx`, `.xlsx`, `.pptx`).<br>2. Hệ thống kiểm tra định dạng tệp hợp lệ (`NFR05`) và quyền phụ trách lớp (`BR12`).<br>3. Giảng viên nhấn **Lưu Bài học & Tài liệu**.<br>4. Hệ thống cập nhật `BAIHOC_LOP` và thêm từng tệp vào `TAILIEU_BAIHOC` với `makhung = NULL, mabaihoc = PK` (Exclusive Arc chuẩn 1NF).<br><br>**Rẽ nhánh 1 (Không phải Giảng viên phụ trách lớp – Vi phạm `BR12`):**<br>2.1. `LOPHOC.magv != magv_dang_nhap`.<br>3.1. Hệ thống từ chối quyền chỉnh sửa và chỉ hiển thị ở chế độ xem (hoặc ẩn nút thao tác). |
| **`<Extend Use Case>`** | **`XemBaiHocVaTaiTaiLieuBuoiHoc`** *(Học viên – Chức năng 5)*<br>1. Học viên mở chi tiết buổi học trong lớp đã ghi danh.<br>2. Hệ thống truy vấn `BAIHOC_LOP` và toàn bộ các bản ghi `TAILIEU_BAIHOC` gắn `mabaihoc` để hiển thị nội dung cùng danh sách tệp tải về.<br>3. Học viên nhấn vào từng tệp (ví dụ file nghe `.mp3` và đề đọc `.pdf`) để tải về máy ôn tập. |
| **`<Extend Use Case>`** | **`GiaoBaiTapRenLuyenTheoBuoi`** *(Giảng viên – Chức năng 6 – `BM-06` Phần A)*<br>1. Tại buổi học tương ứng (`mabaihoc`), Giảng viên nhấn **Giao bài tập**, nhập `mabaitap`, `tenbaitap`, `loai_baitap`, `noidung_yeucau`, đính kèm `file_dinhkem` (nếu có) và thiết lập `hannop` (Deadline).<br>2. Hệ thống kiểm tra `tenbaitap` không rỗng, `hannop >= ngaygiao`.<br>3. Giảng viên nhấn **Phát hành Bài tập**.<br>4. Hệ thống lưu vào bảng `BAITAP` gắn trực tiếp `mabaihoc -> BAIHOC_LOP`.<br><br>**Rẽ nhánh 1 (Hạn nộp nhỏ hơn thời điểm giao bài):**<br>2.1. `hannop < NOW()`.<br>3.1. Hệ thống cảnh báo hạn nộp không hợp lệ và yêu cầu chọn lại `hannop`. |
| **`<Extend Use Case>`** | **`NopVaNopLaiBaiTapTrucTuyen`** *(Học viên – Chức năng 6 – `BM-06` Phần B)*<br>1. Học viên chọn bài tập thuộc lớp đang theo học, tải lên `file_bailam` và nhập `ghichu_nop` (nếu có).<br>2. Hệ thống kiểm tra học viên có `GHIDANH.trangthai = 'Đang học'` tại lớp đó (`BR12`) và kiểm tra trạng thái chấm bài (`BR13`):<br>   * Nếu học viên **chưa nộp** trước đó: tạo mới bản ghi `BAINOP_HV`.<br>   * Nếu học viên **đã nộp nhưng giảng viên chưa chấm (`nhanxet_gv IS NULL`)**: cho phép nộp lại / ghi đè `file_bailam` mới.<br>3. Hệ thống gán `ngaynop = NOW()` và đối chiếu với `BAITAP.hannop`: nếu `ngaynop <= hannop` gán `trangthai_nop = 'Đúng hạn'`, ngược lại gán `'Trễ hạn'`.<br>4. Lưu bản ghi vào `BAINOP_HV`. *(Lưu ý: học viên chưa nộp khi `NOW() > hannop` được tính động là `'Quá hạn'` qua `GHIDANH LEFT JOIN BAINOP_HV`)*.<br><br>**Rẽ nhánh 1 (Bài đã được Giảng viên chấm nhận xét – Vi phạm `BR14`):**<br>2.1. `BAINOP_HV.nhanxet_gv IS NOT NULL`.<br>3.1. Hệ thống khóa chức năng nộp lại và thông báo: *"Bài tập đã được Giảng viên chấm nhận xét, không thể thay đổi tệp bài làm"*.<br><br>**Rẽ nhánh 2 (Chưa chọn tệp bài làm):**<br>1.1. Học viên nhấn Nộp bài khi `file_bailam` trống.<br>2.1. Hệ thống nhắc chọn tệp bài làm hợp lệ trước khi gửi. |
| **`<Extend Use Case>`** | **`ChamBaiVaGhiNhanXetSuaBai`** *(Giảng viên – Chức năng 7 – `BM-06` Phần B)*<br>1. Giảng viên mở danh sách học viên của bài tập (bao gồm cả danh sách đã nộp `Đúng hạn` / `Trễ hạn` và chưa nộp `Quá hạn` tính động).<br>2. Giảng viên tải `file_bailam` của từng học viên về kiểm tra và nhập **Nhận xét / Sửa bài chi tiết (`nhanxet_gv`)** (không chấm điểm số định lượng, `BR14`).<br>3. Giảng viên nhấn **Lưu nhận xét**.<br>4. Hệ thống cập nhật `nhanxet_gv` và `ngaynhanxet = NOW()` vào `BAINOP_HV` để học viên xem lại ngay lập tức.<br><br>**Rẽ nhánh 1 (Nội dung nhận xét rỗng):**<br>2.1. Giảng viên nhấn lưu khi chưa nhập `nhanxet_gv`.<br>3.1. Hệ thống yêu cầu nhập nội dung nhận xét sửa lỗi cụ thể trước khi lưu. |

*Bảng 10‑1: Mô tả use-case Phân hệ 5 – Bài học, Tài liệu & Bài tập LMS*

---

### 10.3 Sơ đồ dữ liệu của chức năng 5
Các bảng dữ liệu trong Chương 5 tham gia trực tiếp vào Phân hệ 5 bao gồm **07 bảng**: `LOPHOC`, `BAIHOC_LOP`, `TAILIEU_BAIHOC`, `BAITAP`, `BAINOP_HV`, `GHIDANH`, `HOCVIEN` (như thể hiện tại Hình 10‑3):

```mermaid
erDiagram
    LOPHOC ||--|{ BAIHOC_LOP : "co_buoi_hoc"
    BAIHOC_LOP ||--o{ TAILIEU_BAIHOC : "dinh_kem_nhieu_file"
    BAIHOC_LOP ||--o{ BAITAP : "giao_bai_tap"
    BAITAP ||--o{ BAINOP_HV : "thu_bai_nop"
    HOCVIEN ||--o{ GHIDANH : "thuoc_lop"
    LOPHOC ||--o{ GHIDANH : "danh_sach_hv"
    HOCVIEN ||--o{ BAINOP_HV : "nop_bai_lam"
```
*Hình 10‑3. Sơ đồ dữ liệu của Phân hệ 5 (Chuẩn 1NF–3NF)*

---

### 10.4 Sơ đồ tuần tự của chức năng 5
Sơ đồ tuần tự mô tả luồng **Học viên nộp / nộp lại bài tập trực tuyến** và **Giảng viên kiểm tra – ghi nhận xét sửa bài chi tiết** được thể hiện tại Hình 10‑4:

```mermaid
sequenceDiagram
    autonumber
    actor HV as Học viên
    actor GV as Giảng viên
    participant UI as Giao diện LMS Lớp học (BM-06)
    participant CTRL as Dịch vụ Bài tập & Nhận xét
    participant DB as Cơ sở dữ liệu (16 Bảng)

    HV->>UI: Chọn bài tập & Tải lên file bài làm
    UI->>CTRL: Gửi yêu cầu nộp / nộp lại bài (mabaitap, mahv, file_bailam)
    CTRL->>DB: Kiểm tra GHIDANH (Đang học) & bản ghi BAINOP_HV hiện có
    DB-->>CTRL: Trả về thông tin ghi danh, hannop & nhanxet_gv

    alt nhanxet_gv != NULL (Giảng viên đã chấm)
        CTRL-->>UI: Chặn ghi đè bài đã chấm (BR14)
        UI-->>HV: Thông báo bài đã chấm nhận xét, không thể nộp lại
    else Chưa chấm (nhanxet_gv == NULL)
        CTRL->>CTRL: So sánh ngaynop = NOW() với BAITAP.hannop -> Đúng hạn / Trễ hạn (BR13)
        CTRL->>DB: INSERT hoặc UPDATE BAINOP_HV (file_bailam, ngaynop, trangthai_nop)
        DB-->>CTRL: Lưu thành công
        CTRL-->>UI: Trả về trạng thái Đúng hạn / Trễ hạn
        UI-->>HV: Hiển thị xác nhận đã nộp bài
    end

    GV->>UI: Mở danh sách bài nộp của lớp (GHIDANH LEFT JOIN BAINOP_HV)
    GV->>UI: Tải file bài làm, nhập Nhận xét sửa bài chi tiết (nhanxet_gv) & Lưu
    UI->>CTRL: Gửi yêu cầu lưu nhận xét sửa bài
    CTRL->>DB: UPDATE BAINOP_HV SET nhanxet_gv, ngaynhanxet = NOW()
    DB-->>CTRL: Xác nhận lưu thành công
    CTRL-->>UI: Đồng bộ hiển thị nhận xét cho Học viên
    UI-->>GV: Cập nhật trạng thái Đã nhận xét
```
*Hình 10‑4. Sơ đồ tuần tự của Phân hệ 5 – Nộp/Nộp lại Bài tập & Ghi Nhận xét Sửa bài (`BM-06`)*
