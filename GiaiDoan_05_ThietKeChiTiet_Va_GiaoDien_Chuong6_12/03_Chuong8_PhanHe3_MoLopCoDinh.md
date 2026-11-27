# Chương 8. THIẾT KẾ CHO PHÂN HỆ 3: MỞ LỚP HỌC MỚI VỚI PHÒNG CỐ ĐỊNH, CA CỐ ĐỊNH & GIẢNG VIÊN CỐ ĐỊNH

Phân hệ 3 hiện thực hóa **Chức năng 3 (Báo cáo Tuần 3)** (**Module M3** – Biểu mẫu **`BM-03`**, **`BM-04`**), hỗ trợ Nhân viên Giáo vụ mở lớp học cố định mới (`LOPHOC`) với **04 bước kiểm tra ràng buộc tự động (`Validation 1` $\rightarrow$ `4`)**, tự động suy diễn `Ngày kết thúc` theo tổng số buổi, quản lý vòng đời 04 trạng thái lớp (`Đang tuyển sinh`, `Đang học`, `Đã kết thúc`, `Đã hủy`) và sao chép danh sách bài học + tài liệu mẫu (`KHUNG_BAIHOC` $\rightarrow$ `BAIHOC_LOP` & `TAILIEU_BAIHOC`).

### 8.1 Sơ đồ chức năng 3
Nhánh chức năng **3. Mở Lớp học với Phòng cố định, Ca cố định & Giảng viên cố định** được trích từ Sơ đồ phân rã chức năng tổng thể (Hình 4‑3) như thể hiện tại Hình 8‑1:

```mermaid
flowchart TD
    F3["3. Mở Lớp học với Phòng cố định,<br/>Ca cố định & Giảng viên cố định<br/>(Chức năng 3 - BM-03, BM-04)"]
    F3 --> F3_1["3.1 Mở lớp gắn cố định Giai đoạn/Lộ trình -<br/>Phòng học - Ca học - Giảng viên"]
    F3 --> F3_2["3.2 Kiểm tra 4 ràng buộc: Loại Phòng máy,<br/>Sức chứa, Chống trùng Phòng & Giảng viên"]
    F3 --> F3_3["3.3 Tự động tính Ngày kết thúc &<br/>Sao chép Bài học - Tài liệu Buổi 1..N"]
```
*Hình 8‑1. Sơ đồ chức năng Phân hệ 3 – Mở Lớp học Cố định*

---

### 8.2 Sơ đồ use-case của chức năng 3
Sơ đồ Use-case của Phân hệ **Mở Lớp học Cố định & Phân công Giảng dạy** được thể hiện tại Hình 8‑2:

```mermaid
flowchart LR
    GVU(["Actor: Nhân viên Giáo vụ"])
    GV(["Actor: Giảng viên"])

    subgraph UC_CN3["Phân hệ 3: Mở Lớp học Cố định (BM-03, BM-04)"]
        UC3_MAIN(("Mở Lớp học Cố định &<br/>Phân công Giảng dạy"))
        UC3_1(("MoLopHocCoDinhVaTinhNgayKetThuc"))
        UC3_2(("KiemTra4RangBuocMoLop"))
        UC3_3(("SaoChepBaiHocVaTaiLieuBuoi1DenN"))
        UC3_4(("CapNhatTrangThaiVaXemLichLop"))
    end

    GVU --- UC3_MAIN
    GV --- UC3_4
    UC3_1 -.->|"<<extend>>"| UC3_MAIN
    UC3_2 -.->|"<<extend>>"| UC3_MAIN
    UC3_3 -.->|"<<extend>>"| UC3_MAIN
    UC3_4 -.->|"<<extend>>"| UC3_MAIN
```
*Hình 8‑2. Sơ đồ Use-case của Phân hệ 3*

Bảng 8‑1 mô tả chi tiết kịch bản Use-case của Phân hệ 3 theo đúng quy chuẩn (bao gồm các rẽ nhánh kiểm tra `Validation 1` $\rightarrow$ `4`):

| Mục | Nội dung chi tiết |
| :--- | :--- |
| **Tên Use case** | Mở Lớp học Cố định & Phân công Giảng dạy |
| **Actor** | Nhân viên Giáo vụ, Giảng viên *(xem lịch dạy cố định)* |
| **Mô tả** | Nhân viên Giáo vụ khởi tạo lớp học mới (`LOPHOC`) gắn kết cố định 01 `Giai đoạn / Lộ trình` (`magiaidoan`), 01 `Phòng học cố định` (`maphong`), 01 `Ca học cố định` (`macahoc`) và 01 `Giảng viên phụ trách` (`magv`) xuyên suốt khóa học. Hệ thống tự động kiểm tra đủ **04 ràng buộc (`Validation 1 -> 4`)**, suy diễn `ngayketthuc`, khởi tạo lịch `BAIHOC_LOP` ($1..N$) kèm bản sao liên kết `TAILIEU_BAIHOC` và xuất bảng phân bổ `BM-03`, `BM-04`. |
| **Pre-conditions** | Actor đã đăng nhập với vai trò `GIAO_VU` (để mở lớp/cập nhật) hoặc `GIANG_VIEN` (để xem lịch); các danh mục `GIAIDOAN_LOTRINH`, `PHONGHOC`, `CAHOC`, `GIANGVIEN`, `KHUNG_BAIHOC` đã được thiết lập ở Phân hệ 1. |
| **Post-conditions** | * **Success:** Bản ghi `LOPHOC` (trạng thái `Đang tuyển sinh`, `siso_hientai = 0`) cùng danh sách $N$ bản ghi `BAIHOC_LOP` và liên kết `TAILIEU_BAIHOC` được lưu vào CSDL.<br>* **Fail:** Hệ thống chặn lưu lớp nếu vi phạm bất kỳ ràng buộc nào trong `Validation 1 -> 4` và thông báo chi tiết nguyên nhân. |
| **Luồng sự kiện chính** | 1. Nhân viên Giáo vụ chọn chức năng **Mở Lớp học Cố định**.<br>2. Hệ thống hiển thị danh sách lớp học hiện có và biểu mẫu khởi tạo lớp học mới.<br>3. Extend Use Case `MoLopHocCoDinhVaTinhNgayKetThuc`<br>4. Extend Use Case `KiemTra4RangBuocMoLop`<br>5. Extend Use Case `SaoChepBaiHocVaTaiLieuBuoi1DenN`<br>6. Extend Use Case `CapNhatTrangThaiVaXemLichLop`. |
| **Luồng sự kiện phụ** | 1. Actor nhấn **Hủy / Đóng**.<br>2. Hệ thống hủy phiên nhập liệu và quay về danh sách lớp học. |
| **`<Extend Use Case>`** | **`MoLopHocCoDinhVaTinhNgayKetThuc`**<br>1. Giáo vụ nhập `malop`, `tenlop`, chọn `Giai đoạn / Lộ trình` (`magiaidoan`: `GD-ENG-450` 24 buổi, `GD-ENG-650` 30 buổi hoặc `LT-THCB` 18 buổi), chọn `Ca học cố định` (`macahoc`), chọn `Phòng học cố định` (`maphong`), chọn `Giảng viên` (`magv`), nhập `ngaykhaigiang` và `siso_toida`.<br>2. Dựa trên `ngaykhaigiang`, `GIAIDOAN_LOTRINH.sobuoi` và tổ hợp thứ của `CAHOC.cacthu`, hệ thống tự động tính `ngayketthuc` dự kiến (cho phép Giáo vụ chỉnh tay nếu vướng ngày nghỉ lễ, `BR03`).<br>3. Giáo vụ nhấn **Kiểm tra & Lưu mở lớp**. |
| **`<Extend Use Case>`** | **`KiemTra4RangBuocMoLop`** *(Validation 1 $\rightarrow$ 4)*<br>1. Hệ thống tự động kiểm tra tuần tự 04 điều kiện trước khi ghi `LOPHOC`:<br>   * *Validation 1 (`BR04`):* Nếu `KHOAHOC.hedaotao == 'TIN_HOC_VP'` thì `PHONGHOC.loaiphong` phải bằng `'PHONG_MAY'`.<br>   * *Validation 2 (`BR05`):* `LOPHOC.siso_toida <= PHONGHOC.succhua`.<br>   * *Validation 3 (`BR06`):* Không tồn tại lớp khác có `trangthai IN ('Đang tuyển sinh', 'Đang học')` trùng `(maphong, macahoc)` trong khoảng `[ngaykhaigiang, ngayketthuc]` giao nhau.<br>   * *Validation 4 (`BR07`):* `GIANGVIEN.chuyenmon` khớp với `hedaotao` (`TIENG_ANH` / `TIN_HOC`) và giảng viên không dạy lớp khác đang hoạt động trùng `macahoc` trong thời gian giao nhau.<br><br>**Rẽ nhánh 1 (Vi phạm Validation 1 – Sai loại phòng cho lớp Tin học):**<br>1.1. Lớp `KH-THCB` được xếp vào `PHONG_LT`.<br>1.2. Hệ thống chặn lưu và báo lỗi: *"Lớp Tin học văn phòng bắt buộc phải xếp vào Phòng Máy tính (`PHONG_MAY`)"*.<br><br>**Rẽ nhánh 2 (Vi phạm Validation 2 – Vượt sức chứa phòng):**<br>2.1. Giáo vụ nhập `siso_toida > PHONGHOC.succhua` (ví dụ `30 > 25`).<br>2.2. Hệ thống chặn lưu và báo lỗi: *"Sĩ số tối đa của lớp không được vượt quá sức chứa của phòng học"*.<br><br>**Rẽ nhánh 3 (Vi phạm Validation 3 – Trùng Phòng học cố định cùng Ca học):**<br>3.1. Phòng học đã có lớp hoạt động ở cùng `macahoc` trong thời gian giao nhau.<br>3.2. Hệ thống chỉ rõ mã lớp đang trùng phòng/ca và chặn mở lớp.<br><br>**Rẽ nhánh 4 (Vi phạm Validation 4 – Sai Tổ chuyên môn hoặc Trùng lịch Giảng viên):**<br>4.1. Giảng viên khác chuyên môn hoặc đang dạy lớp khác cùng `macahoc` trong thời gian giao nhau.<br>4.2. Hệ thống báo rõ lý do vi phạm chuyên môn hoặc mã lớp bị trùng lịch giảng viên. |
| **`<Extend Use Case>`** | **`SaoChepBaiHocVaTaiLieuBuoi1DenN`**<br>1. Ngay sau khi lưu `LOPHOC` hợp lệ, hệ thống đọc toàn bộ danh sách `KHUNG_BAIHOC` thuộc `magiaidoan` tương ứng.<br>2. Với từng buổi `1..N`, hệ thống tính `ngayhoc_dukien` theo lịch `CAHOC` và tạo bản ghi tương ứng trong `BAIHOC_LOP`.<br>3. Với mỗi tệp tài liệu mẫu gắn `makhung` trong `TAILIEU_BAIHOC`, hệ thống sao chép liên kết sang `mabaihoc` mới (`makhung = NULL, mabaihoc = PK_moi`).<br>4. Hệ thống trả về thông báo mở lớp thành công và xuất dữ liệu `BM-03`, `BM-04`. |
| **`<Extend Use Case>`** | **`CapNhatTrangThaiVaXemLichLop`**<br>1. Giáo vụ cập nhật chuyển đổi trạng thái vòng đời lớp (`Đang tuyển sinh` $\rightarrow$ `Đang học` $\rightarrow$ `Đã kết thúc`, hoặc `Đã hủy` nếu hủy mở lớp).<br>2. Giảng viên đăng nhập xem danh sách lớp được phân công kèm phòng cố định, ca cố định và lịch học $1..N$ buổi. |

*Bảng 8‑1: Mô tả use-case Phân hệ 3 – Mở Lớp học Cố định*

---

### 8.3 Sơ đồ dữ liệu của chức năng 3
Các bảng dữ liệu trong Chương 5 tham gia trực tiếp vào Phân hệ 3 bao gồm **09 bảng**: `KHOAHOC`, `GIAIDOAN_LOTRINH`, `PHONGHOC`, `CAHOC`, `GIANGVIEN`, `LOPHOC`, `KHUNG_BAIHOC`, `BAIHOC_LOP`, `TAILIEU_BAIHOC` (như thể hiện tại Hình 8‑3):

```mermaid
erDiagram
    KHOAHOC ||--|{ GIAIDOAN_LOTRINH : "co_giai_doan"
    GIAIDOAN_LOTRINH ||--o{ LOPHOC : "mo_lop_theo"
    PHONGHOC ||--o{ LOPHOC : "xep_co_dinh"
    CAHOC ||--o{ LOPHOC : "hoc_co_dinh"
    GIANGVIEN ||--o{ LOPHOC : "giang_day_co_dinh"
    GIAIDOAN_LOTRINH ||--|{ KHUNG_BAIHOC : "gom_khung"
    LOPHOC ||--|{ BAIHOC_LOP : "trien_khai_buoi"
    KHUNG_BAIHOC ||--o{ BAIHOC_LOP : "sao_chep_tu"
    BAIHOC_LOP ||--o{ TAILIEU_BAIHOC : "ke_thua_tai_lieu"
```
*Hình 8‑3. Sơ đồ dữ liệu của Phân hệ 3 (Chuẩn 1NF–3NF)*

---

### 8.4 Sơ đồ tuần tự của chức năng 3
Sơ đồ tuần tự mô tả luồng Giáo vụ **Mở lớp học cố định**, **kiểm tra 4 ràng buộc** và **tự động sao chép khung bài học + tài liệu** được thể hiện tại Hình 8‑4:

```mermaid
sequenceDiagram
    autonumber
    actor GVU as Nhân viên Giáo vụ
    participant UI as Giao diện Mở Lớp (BM-03, BM-04)
    participant CTRL as Dịch vụ Quản lý Lớp học
    participant DB as Cơ sở dữ liệu (16 Bảng)

    GVU->>UI: Chọn Giai đoạn/Lộ trình, Phòng, Ca, Giảng viên, Ngày khai giảng, Sĩ số tối đa
    UI->>CTRL: Yêu cầu tính Ngày kết thúc dự kiến
    CTRL-->>UI: Trả về ngayketthuc dự kiến (cho phép chỉnh tay nếu trùng lễ)
    GVU->>UI: Nhấn Lưu Mở Lớp
    UI->>CTRL: Gửi yêu cầu kiểm tra 4 Validation & Tạo lớp
    CTRL->>DB: Truy vấn PHONGHOC, GIANGVIEN & các LOPHOC đang hoạt động
    DB-->>CTRL: Trả về dữ liệu kiểm tra xung đột
    CTRL->>CTRL: Kiểm tra Validation 1..4 (BR04, BR05, BR06, BR07)

    alt Vi phạm bất kỳ Validation 1..4 nào
        CTRL-->>UI: Trả về mã lỗi & nguyên nhân cụ thể (Phòng/Sức chứa/Trùng lịch)
        UI-->>GVU: Hiển thị cảnh báo chặn mở lớp
    else Thỏa mãn cả 4 Validation
        CTRL->>DB: INSERT LOPHOC (trangthai='Đang tuyển sinh', siso_hientai=0)
        CTRL->>DB: Sao chép KHUNG_BAIHOC -> BAIHOC_LOP (Buổi 1..N) & nhân bản liên kết TAILIEU_BAIHOC
        DB-->>CTRL: Xác nhận mở lớp & khởi tạo buổi học thành công
        CTRL-->>UI: Trả về thông tin lớp mới & BM-03, BM-04
        UI-->>GVU: Thông báo mở lớp thành công
    end
```
*Hình 8‑4. Sơ đồ tuần tự của Phân hệ 3 – Mở Lớp học Cố định & Kiểm tra 4 Ràng buộc*
