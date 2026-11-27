# Chương 9. THIẾT KẾ CHO PHÂN HỆ 4: QUẢN LÝ HỒ SƠ HỌC VIÊN & GHI DANH XẾP LỚP CHÍNH THỨC

Phân hệ 4 hiện thực hóa **Chức năng 4 (Báo cáo Tuần 3)** (**Module M4** – Biểu mẫu **`BM-05`**), hỗ trợ Nhân viên Giáo vụ quản lý hồ sơ cá nhân Học viên (`HOCVIEN` kèm tự động cấp tài khoản `NGUOIDUNG` qua `mand`), thực hiện ghi danh xếp lớp với **03 bước kiểm tra ràng buộc (`Validation 1` $\rightarrow$ `3`)**, xuất `Phiếu Đăng ký Ghi danh Xếp lớp (BM-05)` và xử lý cập nhật trạng thái `Bảo lưu` / `Đã hủy` tự động hoàn trả sĩ số lớp (`-1`).

### 9.1 Sơ đồ chức năng 4
Nhánh chức năng **4. Quản lý Hồ sơ Học viên & Ghi danh Xếp lớp chính thức** được trích từ Sơ đồ phân rã chức năng tổng thể (Hình 4‑3) như thể hiện tại Hình 9‑1:

```mermaid
flowchart TD
    F4["4. Quản lý Hồ sơ Học viên &<br/>Ghi danh Xếp lớp chính thức<br/>(Chức năng 4 - BM-05)"]
    F4 --> F4_1["4.1 Tiếp nhận & Quản lý Hồ sơ<br/>cá nhân Học viên (cảnh báo trùng SĐT)"]
    F4 --> F4_2["4.2 Kiểm tra 3 ràng buộc: Còn chỗ trống,<br/>Không trùng lặp & Không trùng Ca học"]
    F4 --> F4_3["4.3 Lập Phiếu Ghi danh (BM-05), Tăng sĩ số<br/>& Giảm sĩ số khi Bảo lưu / Hủy"]
```
*Hình 9‑1. Sơ đồ chức năng Phân hệ 4 – Ghi danh Xếp lớp Học viên*

---

### 9.2 Sơ đồ use-case của chức năng 4
Sơ đồ Use-case của Phân hệ **Quản lý Hồ sơ Học viên & Ghi danh Xếp lớp** được thể hiện tại Hình 9‑2:

```mermaid
flowchart LR
    GVU(["Actor: Nhân viên Giáo vụ"])
    HV(["Actor: Học viên / Người quan tâm"])

    subgraph UC_CN4["Phân hệ 4: Quản lý Hồ sơ Học viên & Ghi danh (BM-05)"]
        UC4_MAIN(("Quản lý Hồ sơ Học viên<br/>& Ghi danh Xếp lớp"))
        UC4_1(("TaoHoSoHocVienVaCapTaiKhoan"))
        UC4_2(("KiemTra3RangBuocGhiDanh"))
        UC4_3(("LapPhieuGhiDanhVaTangSiSo"))
        UC4_4(("CapNhatBaoLuuHuyGhiDanh"))
        UC4_5(("XemPhieuGhiDanhVaLichHoc"))
    end

    GVU --- UC4_MAIN
    HV --- UC4_5
    UC4_1 -.->|"<<extend>>"| UC4_MAIN
    UC4_2 -.->|"<<extend>>"| UC4_MAIN
    UC4_3 -.->|"<<extend>>"| UC4_MAIN
    UC4_4 -.->|"<<extend>>"| UC4_MAIN
    UC4_5 -.->|"<<extend>>"| UC4_MAIN
```
*Hình 9‑2. Sơ đồ Use-case của Phân hệ 4*

Bảng 9‑1 mô tả chi tiết kịch bản Use-case của Phân hệ 4 theo đúng quy chuẩn (bao gồm các rẽ nhánh kiểm tra `Validation 1` $\rightarrow$ `3` và cảnh báo trùng SĐT):

| Mục | Nội dung chi tiết |
| :--- | :--- |
| **Tên Use case** | Quản lý Hồ sơ Học viên & Ghi danh Xếp lớp |
| **Actor** | Nhân viên Giáo vụ, Học viên *(xem phiếu ghi danh & lịch học cố định)* |
| **Mô tả** | Nhân viên Giáo vụ tạo mới hoặc chọn hồ sơ Học viên (`HOCVIEN`, tự động sinh tài khoản `NGUOIDUNG` gắn vào `mand`), chọn lớp học đang tuyển sinh (`LOPHOC`) để xếp lớp. Hệ thống tự động kiểm tra **03 ràng buộc (`Validation 1 -> 3`)**, sinh `Phiếu Đăng ký Ghi danh Xếp lớp (BM-05)`, tăng `siso_hientai + 1`, đồng thời hỗ trợ chuyển trạng thái `Bảo lưu` / `Đã hủy` (tự động giảm `siso_hientai - 1`). |
| **Pre-conditions** | Actor đã đăng nhập với vai trò `GIAO_VU` (thực hiện ghi danh/bảo lưu/hủy) hoặc `HOC_VIEN` (xem phiếu ghi danh & lịch học); lớp học được chọn phải có trạng thái `Đang tuyển sinh`. |
| **Post-conditions** | * **Success:** Hồ sơ `HOCVIEN`, tài khoản `NGUOIDUNG` và phiếu `GHIDANH` được lưu hợp lệ; `LOPHOC.siso_hientai` được đồng bộ chính xác (`+1` khi ghi danh, `-1` khi bảo lưu/hủy).<br>* **Fail:** Hệ thống chặn ghi danh khi vi phạm `Validation 1 -> 3` và thông báo rõ nguyên nhân. |
| **Luồng sự kiện chính** | 1. Nhân viên Giáo vụ chọn phân hệ **Ghi danh Xếp lớp (`BM-05`)**.<br>2. Hệ thống hiển thị danh sách học viên, danh sách lớp đang tuyển sinh (kèm số chỗ trống) và danh sách phiếu ghi danh.<br>3. Extend Use Case `TaoHoSoHocVienVaCapTaiKhoan`<br>4. Extend Use Case `KiemTra3RangBuocGhiDanh`<br>5. Extend Use Case `LapPhieuGhiDanhVaTangSiSo`<br>6. Extend Use Case `CapNhatBaoLuuHuyGhiDanh`<br>7. Extend Use Case `XemPhieuGhiDanhVaLichHoc`. |
| **Luồng sự kiện phụ** | 1. Actor nhấn **Đóng / Thoát**.<br>2. Hệ thống quay về trang chủ làm việc mà không làm thay đổi dữ liệu. |
| **`<Extend Use Case>`** | **`TaoHoSoHocVienVaCapTaiKhoan`**<br>1. Giáo vụ chọn học viên đã có trong danh sách hoặc nhấn **Tạo mới Học viên** (nhập `hoten`, `ngaysinh`, `gioitinh`, `sodienthoai` bắt buộc `NOT NULL`, `email`, `diachi`).<br>2. Hệ thống kiểm tra `sodienthoai` trên bảng `HOCVIEN` (`BR08`): nếu SĐT đã tồn tại ở hồ sơ khác, hiển thị cảnh báo cho Giáo vụ kiểm tra để tránh tạo trùng hồ sơ.<br>3. Nếu tạo mới, hệ thống tự động sinh bản ghi `NGUOIDUNG` (`vaitro = 'HOC_VIEN'`) và lưu `HOCVIEN` với `mand` (`UNIQUE`).<br><br>**Rẽ nhánh 1 (Thiếu Số điện thoại hoặc Họ tên):**<br>2.1. Giáo vụ bỏ trống `hoten` hoặc `sodienthoai`.<br>3.1. Hệ thống chặn lưu và yêu cầu nhập đủ thông tin bắt buộc. |
| **`<Extend Use Case>`** | **`KiemTra3RangBuocGhiDanh`** *(Validation 1 $\rightarrow$ 3)*<br>1. Giáo vụ chọn Học viên (`mahv`) và Lớp học đang tuyển sinh (`malop`).<br>2. Hệ thống tự động kiểm tra 03 ràng buộc:<br>   * *Validation 1 (`BR08`):* `LOPHOC.trangthai == 'Đang tuyển sinh'` và `siso_hientai < siso_toida`.<br>   * *Validation 2 (`BR09`):* Học viên chưa có phiếu `GHIDANH` hiệu lực (`trangthai IN ('Đang học', 'Hoàn thành')`) trong chính lớp `malop` này.<br>   * *Validation 3 (`BR10`):* Học viên không có phiếu `GHIDANH.trangthai = 'Đang học'` tại bất kỳ lớp học khác đang hoạt động nào có cùng `macahoc` và khoảng thời gian `[ngaykhaigiang, ngayketthuc]` giao nhau.<br><br>**Rẽ nhánh 1 (Vi phạm Validation 1 – Lớp đã đủ sĩ số):**<br>2.1. `siso_hientai >= siso_toida` (ví dụ `25/25`).<br>2.2. Hệ thống chặn ghi danh và báo lỗi: *"Lớp học đã đủ sĩ số tối đa, không thể xếp thêm học viên"*.<br><br>**Rẽ nhánh 2 (Vi phạm Validation 2 – Ghi danh trùng lặp trong cùng lớp):**<br>3.1. Học viên đã có phiếu hiệu lực trong lớp `malop`.<br>3.2. Hệ thống chặn lưu và báo lỗi: *"Học viên đã được ghi danh vào lớp học này trước đó"*.<br><br>**Rẽ nhánh 3 (Vi phạm Validation 3 – Trùng Ca học cố định với lớp khác đang học):**<br>4.1. Học viên đang theo học lớp khác có cùng `macahoc` trong thời gian giao nhau.<br>4.2. Hệ thống chặn lưu và chỉ rõ mã lớp bị trùng: *"Học viên bị trùng lịch Ca học cố định với lớp [Mã lớp]"*. |
| **`<Extend Use Case>`** | **`LapPhieuGhiDanhVaTangSiSo`**<br>1. Khi thỏa mãn cả 03 Validation, Giáo vụ nhấn **Xác nhận Ghi danh**.<br>2. Hệ thống sinh mã phiếu `GD-2026-xxxx`, lưu `GHIDANH` (`ngaydangky = NOW()`, `trangthai = 'Đang học'`), tự động cập nhật `LOPHOC.siso_hientai = siso_hientai + 1` và xuất `Phiếu Đăng ký Ghi danh Xếp lớp (BM-05)` kèm xác nhận `[x] Sĩ số hợp lệ` và `[x] Không trùng Ca học cố định`. |
| **`<Extend Use Case>`** | **`CapNhatBaoLuuHuyGhiDanh`**<br>1. Giáo vụ chọn phiếu `GHIDANH` đang ở trạng thái `Đang học` của học viên xin nghỉ/chuyển ca, chọn cập nhật sang `Bảo lưu` hoặc `Đã hủy` và nhập lý do (`ghichu`).<br>2. Hệ thống cập nhật `GHIDANH.trangthai` và tự động trừ `LOPHOC.siso_hientai = siso_hientai - 1` (đảm bảo `>= 0`) để hoàn trả chỗ trống cho lớp.<br><br>**Rẽ nhánh 1 (Phiếu không ở trạng thái `Đang học`):**<br>1.1. Phiếu đã ở trạng thái `Bảo lưu`, `Đã hủy` hoặc `Hoàn thành`.<br>1.2. Hệ thống không trừ trùng sĩ số lần hai. |
| **`<Extend Use Case>`** | **`XemPhieuGhiDanhVaLichHoc`** *(Học viên)*<br>1. Học viên đăng nhập vào tài khoản cá nhân.<br>2. Hệ thống truy vấn `GHIDANH` kết nối `LOPHOC`, `GIAIDOAN_LOTRINH`, `KHOAHOC`, `PHONGHOC`, `CAHOC`, `GIANGVIEN` để hiển thị phiếu ghi danh và thời khóa biểu cố định của học viên. |

*Bảng 9‑1: Mô tả use-case Phân hệ 4 – Quản lý Hồ sơ Học viên & Ghi danh Xếp lớp*

---

### 9.3 Sơ đồ dữ liệu của chức năng 4
Các bảng dữ liệu trong Chương 5 tham gia trực tiếp vào Phân hệ 4 bao gồm **08 bảng**: `NGUOIDUNG`, `HOCVIEN`, `GHIDANH`, `LOPHOC`, `GIAIDOAN_LOTRINH`, `KHOAHOC`, `PHONGHOC`, `CAHOC` (như thể hiện tại Hình 9‑3):

```mermaid
erDiagram
    NGUOIDUNG ||--o| HOCVIEN : "mand (UNIQUE)"
    HOCVIEN ||--o{ GHIDANH : "dang_ky_hoc"
    LOPHOC ||--o{ GHIDANH : "tiep_nhan_hv"
    GIAIDOAN_LOTRINH ||--o{ LOPHOC : "thuoc_lo_trinh"
    KHOAHOC ||--|{ GIAIDOAN_LOTRINH : "gom_giai_doan"
    PHONGHOC ||--o{ LOPHOC : "hoc_tai_phong"
    CAHOC ||--o{ LOPHOC : "xep_theo_ca"
```
*Hình 9‑3. Sơ đồ dữ liệu của Phân hệ 4 (Chuẩn 1NF–3NF)*

---

### 9.4 Sơ đồ tuần tự của chức năng 4
Sơ đồ tuần tự mô tả luồng Giáo vụ **kiểm tra 3 ràng buộc ghi danh**, **lập phiếu `GHIDANH` (`BM-05`)** và **tự động cập nhật sĩ số lớp** được thể hiện tại Hình 9‑4:

```mermaid
sequenceDiagram
    autonumber
    actor GVU as Nhân viên Giáo vụ
    participant UI as Giao diện Ghi danh Xếp lớp (BM-05)
    participant CTRL as Dịch vụ Ghi danh & Học vụ
    participant DB as Cơ sở dữ liệu (16 Bảng)

    GVU->>UI: Chọn/Tạo Học viên (mahv) & Chọn Lớp đang tuyển sinh (malop)
    UI->>CTRL: Gửi yêu cầu kiểm tra 3 Validation & Ghi danh
    CTRL->>DB: Truy vấn LOPHOC (siso_hientai, siso_toida) & các GHIDANH hiệu lực của Học viên
    DB-->>CTRL: Trả về thông tin lớp & lịch các lớp học viên đang học
    CTRL->>CTRL: Kiểm tra Validation 1 (Còn chỗ), Validation 2 (Không trùng lớp), Validation 3 (Không trùng Ca)

    alt Vi phạm bất kỳ Validation 1..3 nào
        CTRL-->>UI: Trả về lỗi cụ thể (Lớp đầy / Đã ghi danh / Trùng Ca với lớp [X])
        UI-->>GVU: Hiển thị cảnh báo chặn ghi danh
    else Thỏa mãn cả 3 Validation
        CTRL->>DB: INSERT GHIDANH (trangthai='Đang học')
        CTRL->>DB: UPDATE LOPHOC SET siso_hientai = siso_hientai + 1
        DB-->>CTRL: Xác nhận lưu phiếu & cập nhật sĩ số thành công
        CTRL-->>UI: Trả về Phiếu Ghi danh BM-05 (GD-2026-xxxx)
        UI-->>GVU: Hiển thị & Cho phép in/xuất Phiếu Ghi danh BM-05
    end
```
*Hình 9‑4. Sơ đồ tuần tự của Phân hệ 4 – Ghi danh Xếp lớp Học viên (`BM-05`)*
