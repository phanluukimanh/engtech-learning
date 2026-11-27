# Chương 4. GIẢI PHÁP ĐỀ XUẤT

### 4.1 Kiến trúc tổng thể
Kiến trúc tổng thể của **Hệ thống Quản lý Đào tạo và Hỗ trợ Học tập cho Trung tâm Ngoại ngữ và Tin học Văn phòng** (cập nhật theo Báo cáo Tuần 3) được tổ chức theo mô hình phân tầng trên nền tảng Web, kết nối trực tiếp **04 nhóm đối tượng sử dụng** (`Nhân viên Giáo vụ`, `Giảng viên`, `Học viên / Người quan tâm`, `Quản trị viên / Quản lý Trung tâm`) với **06 Module nghiệp vụ cốt lõi (`M1` $\rightarrow$ `M6`)** bao quát trọn vẹn **07 Chức năng xử lý quá trình dạy – học**, **03 Chức năng thống kê đào tạo** và **07 Biểu mẫu nghiệp vụ thực tế (`BM-01` $\rightarrow$ `BM-07`)** thông qua một Cơ sở dữ liệu quan hệ tập trung như thể hiện tại Hình 4‑1.

```mermaid
flowchart TB
    subgraph USERS["04 NHÓM ĐỐI TƯỢNG SỬ DỤNG TRỰC TIẾP (ACTORS)"]
        U1["1. Nhân viên Giáo vụ<br/>(Tư vấn liên lạc lại, Danh mục,<br/>Mở lớp, Ghi danh & Thống kê)"]
        U2["2. Giảng viên<br/>(Tổ Tiếng Anh & Tổ Tin học:<br/>Đăng bài học, Giao & Nhận xét bài tập)"]
        U3["3. Học viên / Người quan tâm<br/>(Để lại TT tư vấn, Xem lịch,<br/>Tải bài học, Nộp bài & Xem nhận xét)"]
        U4["4. Quản trị viên /<br/>Quản lý Trung tâm<br/>(Quản lý tài khoản & Xem thống kê)"]
    end

    subgraph MODULES["HỆ THỐNG QUẢN LÝ ĐÀO TẠO VÀ HỖ TRỢ HỌC TẬP (WEB APPLICATION)"]
        M1["Module M1 (Chức năng 2):<br/>Quản lý 02 Khóa, Giai đoạn/Lộ trình,<br/>Khung Bài học, Tài liệu gốc,<br/>Phòng, Ca & GV (BM-02..04)"]
        M2["Module M2 (Chức năng 1):<br/>Khách Đăng ký Tư vấn Web & Giáo vụ<br/>Liên lạc Zalo/FB/SĐT/Email (BM-01)"]
        M3["Module M3 (Chức năng 3):<br/>Mở Lớp học Cố định & Kiểm tra<br/>4 Ràng buộc Phòng/Ca/GV (BM-03, BM-04)"]
        M4["Module M4 (Chức năng 4):<br/>Quản lý Hồ sơ Học viên &<br/>Ghi danh Xếp lớp (BM-05)"]
        M5["Module M5 (Chức năng 5, 6, 7):<br/>Bài học & Đa file Tài liệu theo Buổi,<br/>Giao - Nộp/Nộp lại - Nhận xét BT (BM-06)"]
        M6["Module M6 (3 Chức năng Thống kê):<br/>Thống kê Phiếu Tư vấn, Tình hình<br/>Lớp học/Sĩ số & Bài tập (BM-07)"]
    end

    subgraph DATABASE["CƠ SỞ DỮ LIỆU TẬP TRUNG (RELATIONAL DATABASE)"]
        DB[("CSDL Quản lý Đào tạo & Hỗ trợ Học tập - 16 Bảng 1NF–3NF<br/>(KHOAHOC, GIAIDOAN_LOTRINH, KHUNG_BAIHOC, BAIHOC_LOP,<br/>TAILIEU_BAIHOC, PHONGHOC, CAHOC, NGUOIDUNG, GIANGVIEN,<br/>NHANVIEN_GIAOVU, HOCVIEN, LOPHOC, GHIDANH, DANGKY_TUVAN,<br/>BAITAP, BAINOP_HV)")]
    end

    U1 --> M1 & M2 & M3 & M4 & M6
    U2 --> M3 & M5
    U3 --> M2 & M4 & M5
    U4 --> M1 & M6

    M1 & M2 & M3 & M4 & M5 & M6 <--> DB
```
*Hình 4‑1. Kiến trúc tổng thể Hệ thống Quản lý Đào tạo và Hỗ trợ Học tập (Cập nhật theo Báo cáo Tuần 3)*

Bảng 4‑1 tổng hợp danh mục 06 Module trong kiến trúc hệ thống, ánh xạ trực tiếp với 07 chức năng xử lý + 03 chức năng thống kê và 07 biểu mẫu (`BM-01` $\rightarrow$ `BM-07`) của Báo cáo Tuần 3:

| Mã Module | Tên Module trong Kiến trúc Hệ thống | Chức năng tương ứng (Báo cáo Tuần 3) | Biểu mẫu nghiệp vụ | Đối tượng sử dụng (Actors) |
| :---: | :--- | :--- | :---: | :--- |
| **Module M1** | Quản lý Danh mục 02 Khóa học, Giai đoạn / Lộ trình, Khung Bài học, Tài liệu gốc, Phòng học, Ca học & Giảng viên | **Chức năng 2** *(Thiết lập Danh mục)* & Quản trị tài khoản | `BM-02`, `BM-03`, `BM-04` | Nhân viên Giáo vụ, Quản trị viên / Quản lý Trung tâm |
| **Module M2** | Khách Đăng ký Tư vấn Trực tuyến & Nhân viên Giáo vụ Liên lạc lại Tư vấn | **Chức năng 1** *(Để lại thông tin tư vấn – Giáo vụ liên lạc qua Zalo/FB/SĐT/Email & Chuyển đổi HV)* | `BM-01` | Học viên / Người quan tâm *(Khách Web)*, Nhân viên Giáo vụ |
| **Module M3** | Mở Lớp học mới với Phòng học cố định, Ca học cố định & Giảng viên cố định | **Chức năng 3** *(Mở lớp cố định & Kiểm tra 4 ràng buộc)* | `BM-03`, `BM-04` | Nhân viên Giáo vụ, Giảng viên, Học viên |
| **Module M4** | Quản lý Hồ sơ Học viên & Ghi danh Xếp lớp chính thức | **Chức năng 4** *(Ghi danh xếp học viên vào lớp, Bảo lưu/Hủy & Kiểm tra 3 ràng buộc)* | `BM-05` | Nhân viên Giáo vụ, Học viên |
| **Module M5** | Quản lý Bài học, Đa file Tài liệu theo Buổi & Giao – Nộp/Nộp lại – Nhận xét Bài tập rèn luyện (LMS) | **Chức năng 5** *(Bài học & Tài liệu)*, **Chức năng 6** *(Giao & Nộp bài tập)*, **Chức năng 7** *(Nhận xét sửa bài)* | `BM-02`, `BM-06` | Giảng viên, Học viên |
| **Module M6** | Thống kê Tình hình Tư vấn, Lớp học – Sĩ số – Phòng học & Bài tập rèn luyện | **Mục I.3** *(03 Chức năng Thống kê đào tạo)* | `BM-07` | Nhân viên Giáo vụ, Quản trị viên / Quản lý Trung tâm |

*Bảng 4‑1: Tổng hợp các Module trong kiến trúc hệ thống*

---

#### 4.1.1 Mô tả Module M1: Quản lý Danh mục 02 Khóa học, Giai đoạn / Lộ trình, Khung Bài học, Tài liệu gốc, Phòng học cố định, Ca học cố định & Giảng viên *(Chức năng 2 – Biểu mẫu `BM-02`, `BM-03`, `BM-04`)*
* **Công dụng của module:** Thiết lập và quản lý tập trung toàn bộ dữ liệu danh mục chuẩn làm nền tảng để mở lớp và tổ chức dạy – học tại trung tâm, bao gồm:
  1. **Danh mục 02 Khóa học (`KHOAHOC`) & Giai đoạn / Lộ trình (`GIAIDOAN_LOTRINH` – `BM-02` Phần A):** Trung tâm chỉ quản lý đúng **02 khóa học** theo 02 hệ đào tạo:
     * *Khóa Tiếng Anh TOEIC 2 kỹ năng (Nghe – Đọc) (`KH-ENG`, hệ `TIENG_ANH_2KN`):* Bên trong khóa học chia thành **02 giai đoạn** gắn với 02 mốc điểm mục tiêu đầu ra: **Giai đoạn 1 – `TOEIC 450+`** (`GD-ENG-450`, 24 buổi) và **Giai đoạn 2 – `TOEIC 650+`** (`GD-ENG-650`, 30 buổi).
     * *Khóa Tin học văn phòng (`KH-THCB`, hệ `TIN_HOC_VP`):* Gồm 01 lộ trình chuẩn (`LT-THCB`, 18 buổi) đào tạo kỹ năng `Word – Excel – PowerPoint` kết hợp Lý thuyết và Thực hành trên phòng máy.
  2. **Khung Bài học chuẩn (`KHUNG_BAIHOC`) & Kho Tài liệu đính kèm (`TAILIEU_BAIHOC` – `BM-02` Phần B):** Quản lý danh sách các bài học chuẩn được sắp xếp theo thứ tự từ `Buổi 1` đến `Buổi N` của từng Giai đoạn / Lộ trình (`GIAIDOAN_LOTRINH`) kèm kỹ năng trọng tâm; mỗi bài học có thể đính kèm một hoặc nhiều file học liệu gốc vào bảng `TAILIEU_BAIHOC` chuẩn 1NF.
  3. **Danh mục Phòng học cố định (`PHONGHOC` – `BM-03`):** Phân thành 02 loại phòng vật lý gồm `Phòng Lý thuyết (PHONG_LT)` dạy Tiếng Anh và `Phòng Thực hành máy tính (PHONG_MAY)` dạy Tin học văn phòng, kèm sức chứa tối đa.
  4. **Danh mục Ca học cố định (`CAHOC` – `BM-03`):** Quản lý các khung lịch học cố định hàng tuần (Tổ hợp `Thứ 2-4-6` hoặc `Thứ 3-5-7`, 3 buổi/tuần; kết hợp khung giờ `Ca Sáng 08:00–10:00`, `Ca Chiều 14:00–16:00`, `Ca Tối 18:00–20:00`).
  5. **Hồ sơ Giảng viên (`GIANGVIEN` – `BM-04`), Giáo vụ (`NHANVIEN_GIAOVU`) & Tài khoản người dùng (`NGUOIDUNG`):** Quản lý giảng viên theo 02 tổ bộ môn (`Tổ Tiếng Anh` và `Tổ Tin học văn phòng`), bằng cấp/chứng chỉ chuyên môn, hồ sơ giáo vụ và tài khoản phân quyền cho 04 vai trò (khóa ngoại `mand` đặt trong từng bảng hồ sơ chuyên biệt).
* **Dữ liệu vào (Input data):**
  * Thông tin Khóa học (`makhoahoc`, `tenkhoahoc`, `hedaotao`: `TIENG_ANH_2KN` / `TIN_HOC_VP`) và Giai đoạn / Lộ trình (`magiaidoan`, `tenlotrinh`, `loai_phanhe`: `GIAI_DOAN` / `LO_TRINH_CHUAN`, `thutu`, `mucdiem_muctieu`: `450+` / `650+`, `sobuoi`).
  * Danh sách Khung Bài học chuẩn (`makhung`, `magiaidoan`, `buoithu`: $1..N$, `tenbaihoc`, `kynang_trongtam`, `tomtat_noidung`) và danh sách file học liệu đính kèm (`TAILIEU_BAIHOC`: `makhung`, `ten_file`, `loai_file`, `duongdan_file`).
  * Thông tin Phòng học cố định (`maphong`, `tenphong`, `loaiphong`: `PHONG_LT` / `PHONG_MAY`, `succhua`, `trangthai`).
  * Thông tin Ca học cố định (`macahoc`, `tencahoc`, `cacthu`: `2-4-6` / `3-5-7`, `khunggio`, `sobuoi_tuan`).
  * Hồ sơ Giảng viên (`magv`, `hoten`, `sodienthoai`, `email`, `chuyenmon`: `TIENG_ANH` / `TIN_HOC`, `bangcap`, `mand`, `trangthai`), Giáo vụ (`manv_giaovu`, `mand`) và thông tin Tài khoản phân quyền (`NGUOIDUNG`).
* **Dữ liệu ra (Output data):** Bảng Danh mục 02 Khóa học, Giai đoạn / Lộ trình, Khung Bài học chuẩn & Kho Tài liệu gốc (`BM-02`), danh mục Phòng học cố định & Ca học cố định (`BM-03`), danh sách Hồ sơ Giảng viên theo tổ chuyên môn (`BM-04`) đã kiểm tra không trùng mã định danh, sẵn sàng phục vụ mở lớp.
* **User sử dụng module này:** Nhân viên Giáo vụ, Quản trị viên / Quản lý Trung tâm.

#### 4.1.2 Mô tả Module M2: Khách Đăng ký Tư vấn Trực tuyến & Nhân viên Giáo vụ Liên lạc lại Tư vấn *(Chức năng 1 – Biểu mẫu `BM-01`)*
* **Công dụng của module:** Quản lý hộp thư tiếp nhận thông tin đăng ký tư vấn khóa học dành riêng cho **khách truy cập Web / người quan tâm** (`DANGKY_TUVAN`). Khách truy cập Web nhập `Họ tên` và ít nhất 01 thông tin liên hệ (`Số điện thoại`, `Email`, hoặc `Facebook / Zalo` – ràng buộc `CHECK` tại CSDL), chọn khóa/giai đoạn hoặc lộ trình quan tâm và nhập câu hỏi; Nhân viên Giáo vụ tiếp nhận danh sách các phiếu có trạng thái `Chờ liên lạc`, chủ động liên hệ trực tiếp qua kênh phù hợp mà khách đã cung cấp (**Zalo**, **Facebook**, **Số điện thoại** hoặc **Email**) để tư vấn lộ trình (`KH-ENG` giai đoạn `TOEIC 450+` / `650+` hoặc `KH-THCB` Tin học văn phòng) và giới thiệu lịch mở lớp cố định; ghi nhận nội dung kết quả trao đổi (`ghichu_tuvan`), cập nhật trạng thái phiếu sang `Đã liên lạc` và hỗ trợ **chuyển đổi 1 chạm thành hồ sơ Học viên (`mahv_chuyendoi`)** khi khách đồng ý đăng ký học.
* **Dữ liệu vào (Input data):**
  * Khách truy cập Web / Người quan tâm nhập: `Họ tên`, ít nhất 1 kênh liên hệ (`Số điện thoại`, `Email`, `Facebook / Zalo`), `Nhu cầu tư vấn` (`Tìm hiểu khóa học`, `Tư vấn lộ trình TOEIC`, `Tư vấn Tin học VP`, `Hỏi lịch khai giảng`), `Khóa / Giai đoạn / Lộ trình quan tâm` (`KH-ENG: TOEIC 450+ / 650+`, `KH-THCB`) và `Nội dung câu hỏi / thắc mắc` (nếu có).
  * Nhân viên Giáo vụ cập nhật sau khi liên lạc: `Mã nhân viên giáo vụ phụ trách` (`manv_giaovu`), `Kênh đã liên lạc` (`kenh_lienlac`: `Zalo` / `Facebook` / `SĐT` / `Email`), `Thời điểm liên lạc` (`ngaylienlac`), `Ghi chú kết quả tư vấn` (`ghichu_tuvan`), trạng thái (`Đã liên lạc`) và mã `HOCVIEN` nếu chuyển đổi (`mahv_chuyendoi`).
* **Dữ liệu ra (Output data):** `Phiếu Đăng ký Tư vấn (BM-01)` có mã phiếu tự động (`TV-2026-xxx`), ngày giờ gửi, trạng thái xử lý (`Chờ liên lạc` / `Đã liên lạc`), ghi chú tư vấn và liên kết chuyển đổi sang hồ sơ Học viên.
* **User sử dụng module này:** Học viên / Người quan tâm *(Khách truy cập Web)* (gửi thông tin đăng ký tư vấn & câu hỏi), Nhân viên Giáo vụ (tiếp nhận, liên hệ lại tư vấn, ghi chú, cập nhật trạng thái & chuyển đổi học viên).

#### 4.1.3 Mô tả Module M3: Mở Lớp học mới với Phòng học cố định, Ca học cố định & Giảng viên cố định *(Chức năng 3 – Biểu mẫu `BM-03`, `BM-04`)*
* **Công dụng của module:** Hỗ trợ Nhân viên Giáo vụ mở lớp học mới (`LOPHOC`) gắn kết cố định: **01 Giai đoạn / Lộ trình (`magiaidoan` -> `GIAIDOAN_LOTRINH`, suy ra Khóa học) + 01 Phòng học cố định + 01 Ca học cố định + 01 Giảng viên phụ trách cố định** xuyên suốt khóa học với vòng đời 04 trạng thái (`Đang tuyển sinh`, `Đang học`, `Đã kết thúc`, `Đã hủy`). Hệ thống tự động tính `Ngày kết thúc` dựa vào `Ngày khai giảng`, `Tổng số buổi` của Giai đoạn / Lộ trình và các ngày Thứ của `Ca học cố định` (cho phép Giáo vụ chỉnh tay nếu trùng ngày nghỉ lễ); tự động sao chép từ `KHUNG_BAIHOC` sang `BAIHOC_LOP` ($N$ buổi học kèm ngày học dự kiến từ Buổi 1 đến Buổi $N$) cùng bản sao liên kết tài liệu gốc trong `TAILIEU_BAIHOC`; đồng thời thực hiện **04 bước kiểm tra ràng buộc tự động (Validation 1 $\rightarrow$ 4)**:
  1. *Validation 1 (Kiểm tra Loại phòng):* Nếu khóa học thuộc hệ Tin học văn phòng, phòng được chọn bắt buộc phải có `Loại phòng == 'PHONG_MAY'` (nếu chọn phòng lý thuyết sẽ chặn và báo lỗi *"Lớp Tin học văn phòng bắt buộc phải xếp vào Phòng Máy tính"*).
  2. *Validation 2 (Kiểm tra Sức chứa phòng):* Kiểm tra `Sĩ số tối đa <= Sức chứa tối đa` của Phòng học.
  3. *Validation 3 (Kiểm tra chống trùng Phòng học cố định):* Kiểm tra trong khoảng thời gian từ `Ngày khai giảng` đến `Ngày kết thúc`, tại `Phòng học` đó và `Ca học cố định` đó chưa có lớp học nào khác đang hoạt động (`Đang tuyển sinh` / `Đang học`).
  4. *Validation 4 (Kiểm tra Chuyên môn & chống trùng lịch Giảng viên):* Kiểm tra Giảng viên thuộc đúng `Tổ chuyên môn` của khóa học (`TIENG_ANH` dạy Tiếng Anh, `TIN_HOC` dạy Tin học) và chưa bị phân công dạy lớp nào khác đang hoạt động trong cùng `Ca học cố định` đó.
* **Dữ liệu vào (Input data):** `Mã lớp học` (`malop`), `Tên lớp học` (`tenlop`), chọn `Giai đoạn / Lộ trình` (`magiaidoan`), chọn `Ca học cố định` (`macahoc`), chọn `Phòng học cố định` (`maphong`), chọn `Giảng viên phụ trách` (`magv`), `Ngày khai giảng` (`ngaykhaigiang`), `Sĩ số tối đa` (`siso_toida`).
* **Dữ liệu ra (Output data):** `Bảng Phân bổ Phòng học cố định, Ca học cố định & Lịch Mở lớp (BM-03)` và `Bảng Phân công Giảng dạy cố định (BM-04)` với `Ngày kết thúc` được tính tự động, trạng thái khởi tạo `Đang tuyển sinh` (`Sĩ số hiện tại = 0`) và danh sách $N$ buổi học cố định của lớp kèm tài liệu mẫu.
* **User sử dụng module này:** Nhân viên Giáo vụ (mở lớp & phân công), Giảng viên và Học viên (xem lịch lớp học cố định).

#### 4.1.4 Mô tả Module M4: Quản lý Hồ sơ Học viên & Ghi danh Xếp lớp chính thức *(Chức năng 4 – Biểu mẫu `BM-05`)*
* **Công dụng của module:** Hỗ trợ Nhân viên Giáo vụ quản lý hồ sơ cá nhân của Học viên (`HOCVIEN` – bắt buộc `sodienthoai`, giao diện cảnh báo nếu trùng SĐT để tránh tạo trùng hồ sơ; tạo mới trực tiếp hoặc chuyển đổi từ `DANGKY_TUVAN`, hệ thống tự động cấp kèm tài khoản đăng nhập `NGUOIDUNG` liên kết qua `HOCVIEN.mand` với vai trò `HOC_VIEN`) và thực hiện thủ tục ghi danh xếp học viên vào danh sách chính thức của Lớp học (`GHIDANH`). Trước khi lưu ghi danh, hệ thống tự động thực hiện **03 bước kiểm tra ràng buộc (Validation 1 $\rightarrow$ 3)**:
  1. *Validation 1 (Kiểm tra chỗ trống của lớp):* Kiểm tra `Sĩ số hiện tại < Sĩ số tối đa` (chỉ nhận ghi danh vào lớp đang `Đang tuyển sinh`; nếu lớp đã đủ sĩ số ví dụ `25/25` thì thông báo lớp đã đầy và chặn ghi danh).
  2. *Validation 2 (Kiểm tra ghi danh trùng lặp):* Kiểm tra học viên chưa có phiếu ghi danh hiệu lực (`Đang học` / `Hoàn thành`) trong danh sách chính thức của chính lớp học này.
  3. *Validation 3 (Kiểm tra chống trùng Ca học cố định của Học viên):* Kiểm tra tất cả các lớp học khác (`Đang tuyển sinh` / `Đang học`) mà học viên đang có phiếu `GHIDANH.trangthai = 'Đang học'`; nếu phát hiện trùng `Mã ca học cố định` (trùng Thứ và Giờ học) trong thời gian giao nhau thì chặn và báo lỗi *"Học viên bị trùng lịch Ca học cố định với lớp [Mã lớp]"*.
* **Dữ liệu vào (Input data):** Hồ sơ Học viên (`mahv` đã có hoặc tạo mới/chuyển đổi từ phiếu tư vấn: `hoten`, `ngaysinh`, `gioitinh`, `sodienthoai`, `email`, `diachi`), chọn `Mã lớp học đăng ký` (`malop` – tự động kế thừa Giai đoạn/Lộ trình & Khóa học tương ứng).
* **Dữ liệu ra (Output data):** `Phiếu Đăng ký Ghi danh Xếp lớp Học viên (BM-05)` có mã phiếu (`GD-2026-xxxx`, trạng thái mặc định `Đang học`), xác nhận `[x] Sĩ số hợp lệ` và `[x] Không trùng Ca học cố định`; `siso_hientai` của lớp tự động tăng `+1` (và tự động giảm `-1` nếu học viên chuyển `Bảo lưu` hoặc `Đã hủy` ghi danh), đồng thời học viên chính thức được cấp quyền truy cập không gian học tập của lớp.
* **User sử dụng module này:** Nhân viên Giáo vụ (thực hiện ghi danh xếp lớp, cập nhật bảo lưu/hủy), Học viên (xem phiếu ghi danh và thời khóa biểu cố định của lớp).

#### 4.1.5 Mô tả Module M5: Quản lý Bài học, Đa file Tài liệu theo Buổi & Giao – Nộp/Nộp lại – Nhận xét Bài tập rèn luyện *(Chức năng 5, 6, 7 – Biểu mẫu `BM-02`, `BM-06`)*
* **Công dụng của module:** Cung cấp không gian hỗ trợ dạy và học trực tuyến theo từng lớp học chính thức, thực hiện 03 chức năng nối tiếp nhau:
  1. *Quản lý Bài học & Đăng tải Đa file Tài liệu học tập theo từng buổi (Chức năng 5):* Giảng viên chọn lớp phụ trách và buổi học thứ (`1..N` trong `BAIHOC_LOP`), cập nhật tiêu đề/nội dung bài học (kèm ngày học cụ thể) và tải lên một hoặc nhiều file học liệu vào bảng `TAILIEU_BAIHOC` (gắn với `mabaihoc`, hỗ trợ cùng lúc `.mp3` Listening + `.pdf` Reading, hoặc `.pptx` slide + `.xlsx` mẫu thực hành Tin học); Học viên thuộc lớp đăng nhập xem bài học từng buổi và tải toàn bộ tài liệu về máy.
  2. *Giao bài tập rèn luyện & Học viên nộp/nộp lại bài trực tuyến (Chức năng 6):* Sau buổi học, Giảng viên tạo bài tập rèn luyện (`BAITAP` gắn trực tiếp với `BAIHOC_LOP` qua `mabaihoc`) kèm file đề bài và `Hạn chót nộp bài (Deadline)`. Học viên tải đề bài về làm, sau đó tải `File bài làm` lên hệ thống (`BAINOP_HV`). Học viên được phép nộp lại / ghi đè file bài làm mới khi giảng viên chưa ghi nhận xét (`nhanxet_gv IS NULL`); hệ thống tự động ghi nhận `ngaynop` (thời điểm nộp sau cùng) và đối chiếu với `hannop` để lưu trạng thái `Đúng hạn` hoặc `Trễ hạn`; đối với học viên đang học trong lớp chưa nộp bài khi đã qua hạn, hệ thống tự động tính động trạng thái `Quá hạn` (`GHIDANH LEFT JOIN BAINOP_HV`).
  3. *Giảng viên chấm bài tập & Ghi nhận xét sửa bài chi tiết (Chức năng 7):* Giảng viên mở danh sách bài nộp của lớp, tải file bài làm của từng học viên về kiểm tra và nhập **Nhận xét / Sửa bài chi tiết (`nhanxet_gv`)** chỉ rõ những câu sai, bẫy từ đồng âm hoặc lỗi công thức cần khắc phục (khóa thao tác nộp lại file sau khi đã chấm). Học viên xem trực tiếp lời nhận xét sửa bài của giảng viên trên hệ thống.
* **Dữ liệu vào (Input data):**
  * Bài học & Tài liệu: `Mã lớp`, `Buổi học thứ (1..N)`, `Ngày học`, `Tên bài học`, `Tóm tắt nội dung`, danh sách `File học liệu đính kèm` trong `TAILIEU_BAIHOC` (`.mp3`, `.pdf`, `.docx`, `.xlsx`, `.pptx`).
  * Giao bài tập (`BM-06` Phần A): `Mã bài tập`, `Mã buổi học của lớp` (`mabaihoc`), `Tên bài tập`, `Nội dung yêu cầu`, `File đề bài đính kèm`, `Hạn nộp bài (Deadline)`.
  * Nộp bài & Nhận xét sửa bài (`BM-06` Phần B): `File bài làm của học viên`, `Ghi chú bài nộp`; `Nhận xét / Sửa bài chi tiết của Giảng viên (nhanxet_gv)`.
* **Dữ liệu ra (Output data):** Kho bài học và đa file tài liệu sắp xếp theo từng buổi học (`BM-02` Phần B); `Phiếu Giao Bài tập Rèn luyện & Nhận xét Bài nộp (BM-06)` thống kê rõ trạng thái nộp (`Đúng hạn` / `Trễ hạn` / `Quá hạn`) và lời nhận xét sửa bài chi tiết cho từng học viên.
* **User sử dụng module này:** Giảng viên, Học viên.

#### 4.1.6 Mô tả Module M6: Thống kê Tình hình Tư vấn, Lớp học – Sĩ số – Phòng học & Bài tập rèn luyện *(Mục I.3: 03 Chức năng Thống kê – Biểu mẫu `BM-07`)*
* **Công dụng của module:** Truy vấn gom nhóm (`GROUP BY`) và tính toán tự động (`COUNT`, tỷ lệ `%`) trực tiếp trên CSDL theo các bộ lọc linh hoạt (`Từ ngày – Đến ngày`, `Hệ đào tạo`, `Khóa học`, `Giai đoạn / Lộ trình`, `Lớp học`, `Buổi học`) để cung cấp **03 báo cáo thống kê đào tạo chính**:
  1. *Thống kê 1 – Thống kê Phiếu đăng ký Tư vấn:* Đếm tổng số phiếu đăng ký gửi đến, số phiếu `Đã liên lạc`, số phiếu `Chờ liên lạc`, tỷ lệ chuyển đổi sang Học viên và bảng phân bố nhu cầu theo khóa/giai đoạn/lộ trình (`KH-ENG: TOEIC 450+ / 650+`, `KH-THCB`).
  2. *Thống kê 2 – Thống kê Tình hình Mở lớp, Sĩ số & Sử dụng Phòng / Ca cố định (`BM-07` Phần A):* Thống kê số lượng lớp theo trạng thái (`Đang tuyển sinh`, `Đang học`, `Đã kết thúc`, `Đã hủy`), tính `Số chỗ còn trống = Sĩ số tối đa - Sĩ số hiện tại`, tính `Tỷ lệ lấp đầy lớp (%) = (Sĩ số hiện tại / Sĩ số tối đa) * 100%`, và bảng trạng thái sử dụng Phòng học cố định theo từng Ca học cố định (phòng nào – ca nào đang có lớp, phòng nào – ca nào đang trống).
  3. *Thống kê 3 – Thống kê Bài tập rèn luyện theo Lớp học (`BM-07` Phần B):* Đếm số bài tập đã giao trong lớp (`BAITAP` gắn `BAIHOC_LOP`), thống kê danh sách học viên `Đang học` đã nộp (`Đúng hạn` / `Trễ hạn`) và chưa nộp (`Quá hạn` tính động), tính `Tỷ lệ % hoàn thành nộp bài của lớp`.
* **Dữ liệu vào (Input data):** Bộ lọc thời gian (`Từ ngày – Đến ngày`), bộ lọc `Hệ đào tạo`, `Khóa học`, `Giai đoạn / Lộ trình`, `Trạng thái lớp`, `Lớp học`, `Buổi học` cùng dữ liệu tự động từ các bảng `DANGKY_TUVAN`, `KHOAHOC`, `GIAIDOAN_LOTRINH`, `LOPHOC`, `PHONGHOC`, `CAHOC`, `GHIDANH`, `BAIHOC_LOP`, `BAITAP`, `BAINOP_HV`.
* **Dữ liệu ra (Output data):** `Bảng Thống kê Tình hình Lớp học & Bài tập (BM-07)` và Dashboard thống kê trực quan phục vụ Nhân viên Giáo vụ và Quản lý Trung tâm.
* **User sử dụng module này:** Nhân viên Giáo vụ, Quản trị viên / Quản lý Trung tâm.

---

### 4.2 Giải pháp công nghệ

#### 1. Mô hình triển khai dự kiến
Hệ thống Quản lý Đào tạo và Hỗ trợ Học tập cho Trung tâm Ngoại ngữ và Tin học Văn phòng được phát triển dưới dạng **Ứng dụng Web (Web Application)** theo mô hình **Client – Server**. Cả 04 nhóm đối tượng sử dụng (`Nhân viên Giáo vụ`, `Giảng viên`, `Học viên / Người quan tâm`, `Quản trị viên / Quản lý Trung tâm`) truy cập trực tiếp qua trình duyệt Web trên máy tính hoặc điện thoại. Khách truy cập Web có thể điền form đăng ký tư vấn (`Họ tên` kèm ít nhất 01 kênh `SĐT`, `Email`, `Facebook / Zalo`) ngay trên trang chủ mà không cần đăng nhập; sau khi Giáo vụ liên hệ tư vấn qua kênh phù hợp (Zalo, Facebook, SĐT hoặc Email) và ghi danh xếp lớp, học viên đăng nhập để xem lịch học cố định, tải bài học/tài liệu từng buổi, nộp/nộp lại bài tập và xem nhận xét sửa bài của giảng viên.

#### 2. Công nghệ phát triển dự kiến
Các công nghệ được lựa chọn để xây dựng hệ thống Web được trình bày trong Bảng 4‑2:

| Thành phần | Công nghệ sử dụng | Mục đích áp dụng trong hệ thống |
| :--- | :--- | :--- |
| **Front-end (Giao diện)** | React / Next.js (TypeScript), Tailwind CSS, Lucide Icons | Xây dựng giao diện Web trực quan cho 04 vai trò người dùng, hiển thị các màn hình chức năng và biểu mẫu chuẩn khớp 100% với 07 biểu mẫu thực tế (`BM-01` $\rightarrow$ `BM-07`). |
| **Back-end / Business Logic** | TypeScript / Node.js Services | Xử lý tập trung 07 chức năng nghiệp vụ và 03 chức năng thống kê: kiểm tra 4 ràng buộc khi Mở lớp cố định, kiểm tra 3 ràng buộc khi Ghi danh xếp lớp, tự động đối chiếu hạn nộp bài tập (`Đúng hạn` / `Trễ hạn`, tính động `Quá hạn`) và tính toán các chỉ số thống kê. |
| **Cơ sở dữ liệu (CSDL)** | Hệ quản trị CSDL Quan hệ (Relational Database / Persistent Store) | Lưu trữ có cấu trúc **16 bảng dữ liệu cốt lõi chuẩn 1NF–3NF** (`KHOAHOC`, `GIAIDOAN_LOTRINH`, `KHUNG_BAIHOC`, `BAIHOC_LOP`, `TAILIEU_BAIHOC`, `PHONGHOC`, `CAHOC`, `NGUOIDUNG`, `GIANGVIEN`, `NHANVIEN_GIAOVU`, `HOCVIEN`, `LOPHOC`, `GHIDANH`, `DANGKY_TUVAN`, `BAITAP`, `BAINOP_HV`) xoay quanh thực thể trung tâm `LOPHOC`. |
| **Quản lý Tập tin (Files)** | Kho lưu trữ Học liệu (`TAILIEU_BAIHOC`) & Bài nộp số | Hỗ trợ đính kèm nhiều file trên mỗi buổi học và tải về file nghe `Listening (.mp3)`, đề đọc/slide `Reading (.pdf)`, file hướng dẫn và bài làm thực hành `Word (.docx)`, `Excel (.xlsx)`, `PowerPoint (.pptx)`. |

*Bảng 4‑2: Giải pháp công nghệ*

#### 3. Kiến trúc công nghệ dự kiến
Sơ đồ kiến trúc công nghệ theo mô hình Client – Server của hệ thống được thể hiện tại Hình 4‑2:

```mermaid
flowchart LR
    A["Người dùng<br/>(4 Nhóm đối tượng Actor)"] --> B["Trình duyệt Web<br/>(Desktop / Laptop / Mobile)"]
    B --> C["Tầng Giao diện (Front-end UI)<br/>(React / TypeScript / Tailwind CSS)"]
    C <-->|"Gọi xử lý 7 Chức năng<br/>& 3 Thống kê"| D["Tầng Xử lý Nghiệp vụ (Business Logic)<br/>(Kiểm tra ràng buộc Mở lớp, Ghi danh,<br/>Bài học, Nộp bài & Thống kê)"]
    D <-->|"Truy vấn & Lưu trữ<br/>(PK / FK xoay quanh LOPHOC)"| E[("Cơ sở dữ liệu Quan hệ<br/>(16 Bảng dữ liệu chuẩn 1NF–3NF)")]
    D <-->|"Đính kèm & Tải file"| F["Kho Học liệu & Bài nộp<br/>(Audio .mp3, Slide/Đề .pdf,<br/>File Word / Excel / PPT)"]
```
*Hình 4‑2. Kiến trúc công nghệ dự kiến theo mô hình Client - Server*

#### 4. Môi trường và công cụ hỗ trợ
* **Công cụ mô hình hóa & thiết kế:** Mermaid.js, Draw.io dùng để vẽ Sơ đồ kiến trúc, Sơ đồ phân rã chức năng (BFD), Sơ đồ Use-case, Sơ đồ ERD, Mô hình quan hệ và Sơ đồ tuần tự (Sequence Diagram).
* **Công cụ lập trình & kiểm thử:** Visual Studio Code, Node.js, trình duyệt Google Chrome / Microsoft Edge để xây dựng và chạy thực nghiệm ứng dụng Web.

---

### 4.3 Sơ đồ chức năng
Sơ đồ phân rã chức năng hình cây (Business Function Diagram – BFD) của hệ thống được tổ chức thành **06 nhánh chức năng lớn** (bao quát đầy đủ 07 Chức năng xử lý quá trình dạy – học và 03 Chức năng thống kê trong Báo cáo Tuần 3) như thể hiện tại Hình 4‑3:

```mermaid
flowchart TD
    ROOT["HỆ THỐNG QUẢN LÝ ĐÀO TẠO VÀ HỖ TRỢ HỌC TẬP<br/>TRUNG TÂM NGOẠI NGỮ & TIN HỌC VĂN PHÒNG"]

    ROOT --> F1["1. Quản lý Danh mục 02 Khóa,<br/>Giai đoạn/LT, Bài học, Phòng, Ca & GV<br/>(Chức năng 2 - BM-02, BM-03, BM-04)"]
    ROOT --> F2["2. Khách Đăng ký Tư vấn & Giáo vụ<br/>Liên lạc Zalo/FB/SĐT/Email<br/>(Chức năng 1 - BM-01)"]
    ROOT --> F3["3. Mở Lớp học với Phòng cố định,<br/>Ca cố định & Giảng viên cố định<br/>(Chức năng 3 - BM-03, BM-04)"]
    ROOT --> F4["4. Quản lý Hồ sơ Học viên &<br/>Ghi danh Xếp lớp chính thức<br/>(Chức năng 4 - BM-05)"]
    ROOT --> F5["5. Quản lý Bài học, Đa file Tài liệu &<br/>Giao - Nộp/Nộp lại - Nhận xét BT<br/>(Chức năng 5, 6, 7 - BM-02, BM-06)"]
    ROOT --> F6["6. Thống kê Tư vấn, Lớp học,<br/>Sĩ số & Bài tập rèn luyện<br/>(Mục I.3 - BM-07)"]

    F1 --> F1_1["1.1 Đăng nhập & Quản lý Tài khoản 4 vai trò"]
    F1 --> F1_2["1.2 Quản lý 02 Khóa học (TOEIC 2KN:<br/>450+, 650+ & Lộ trình Tin học VP)"]
    F1 --> F1_3["1.3 Quản lý Khung Bài học chuẩn<br/>& Tài liệu gốc nhiều file (1..N)"]
    F1 --> F1_4["1.4 Quản lý Phòng học cố định<br/>(Phòng Lý thuyết & Phòng Máy tính)"]
    F1 --> F1_5["1.5 Quản lý Ca học cố định<br/>(Thứ 2-4-6 / 3-5-7 & Khung giờ)"]
    F1 --> F1_6["1.6 Quản lý Hồ sơ Giảng viên<br/>theo Tổ Tiếng Anh & Tổ Tin học"]

    F2 --> F2_1["2.1 Khách vào Web nhập TT Đăng ký<br/>tư vấn (Email, FB/Zalo, SĐT) & Câu hỏi"]
    F2 --> F2_2["2.2 Nhân viên Giáo vụ tiếp nhận danh sách<br/>Phiếu trạng thái Chờ liên lạc"]
    F2 --> F2_3["2.3 Liên hệ Zalo/FB/SĐT/Email, ghi chú,<br/>Đã liên lạc & Chuyển đổi Học viên"]

    F3 --> F3_1["3.1 Mở lớp gắn cố định Giai đoạn/Lộ trình -<br/>Phòng học - Ca học - Giảng viên"]
    F3 --> F3_2["3.2 Kiểm tra 4 ràng buộc: Loại Phòng máy,<br/>Sức chứa, Chống trùng Phòng & Giảng viên"]
    F3 --> F3_3["3.3 Tự động tính Ngày kết thúc &<br/>Sao chép Bài học - Tài liệu Buổi 1..N"]

    F4 --> F4_1["4.1 Tiếp nhận & Quản lý Hồ sơ<br/>cá nhân Học viên (cảnh báo trùng SĐT)"]
    F4 --> F4_2["4.2 Kiểm tra 3 ràng buộc: Còn chỗ trống,<br/>Không trùng lặp & Không trùng Ca học"]
    F4 --> F4_3["4.3 Lập Phiếu Ghi danh (BM-05), Tăng sĩ số<br/>& Giảm sĩ số khi Bảo lưu / Hủy"]

    F5 --> F5_1["5.1 Cập nhật Bài học & Đăng tải<br/>đa file Tài liệu theo từng Buổi (CN5)"]
    F5 --> F5_2["5.2 Học viên xem Bài học &<br/>Tải các file tài liệu theo buổi (CN5)"]
    F5 --> F5_3["5.3 Giảng viên giao Bài tập rèn luyện<br/>theo buổi kèm Hạn nộp (CN6)"]
    F5 --> F5_4["5.4 Học viên nộp / nộp lại File bài làm<br/>(Đúng hạn / Trễ hạn, Quá hạn động) (CN6)"]
    F5 --> F5_5["5.5 Giảng viên chấm bài & Ghi nhận xét<br/>sửa bài chi tiết cho Học viên (CN7)"]

    F6 --> F6_1["6.1 Thống kê Phiếu đăng ký Tư vấn<br/>(Đã liên lạc / Chờ liên lạc / Chuyển đổi)"]
    F6 --> F6_2["6.2 Thống kê Tình hình Mở lớp, Sĩ số,<br/>Tỷ lệ lấp đầy & Sử dụng Phòng/Ca"]
    F6 --> F6_3["6.3 Thống kê Tình trạng Nộp bài tập<br/>rèn luyện theo Lớp học & Buổi học"]
```
*Hình 4‑3. Sơ đồ phân rã chức năng (BFD) của hệ thống (Cập nhật theo Báo cáo Tuần 3)*

---

### 4.4 Sơ đồ use-case tổng quát
Sơ đồ Use-case tổng quát mô tả sự tương tác giữa **04 tác nhân (Actors)** với các Use-case chính của hệ thống (tương ứng với 07 chức năng xử lý và 03 chức năng thống kê trong Báo cáo Tuần 3) được thể hiện tại Hình 4‑4:

```mermaid
flowchart LR
    HV(["Actor: Học viên /<br/>Người quan tâm"])
    GVU(["Actor: Nhân viên Giáo vụ"])
    GV(["Actor: Giảng viên"])
    QTV(["Actor: Quản trị viên /<br/>Quản lý Trung tâm"])

    subgraph SYS["HỆ THỐNG QUẢN LÝ ĐÀO TẠO VÀ HỖ TRỢ HỌC TẬP"]
        UC01(("UC01: Đăng nhập &<br/>Quản lý Tài khoản"))
        UC02(("UC02: Khách gửi TT Đăng ký<br/>Tư vấn & Câu hỏi Web (CN1 - BM-01)"))
        UC03(("UC03: Tiếp nhận, Liên hệ Tư vấn<br/>Zalo/FB/SĐT/Email & Chuyển HV (CN1)"))
        UC04(("UC04: Thiết lập 02 Khóa, Giai đoạn/LT,<br/>Khung Bài học, Tài liệu, Phòng, Ca, GV (CN2)"))
        UC05(("UC05: Mở Lớp học cố định & Kiểm tra<br/>4 ràng buộc Phòng/Ca/GV (CN3 - BM-03,04)"))
        UC06(("UC06: Ghi danh Xếp lớp, Bảo lưu/Hủy<br/>& Kiểm tra 3 ràng buộc (CN4 - BM-05)"))
        UC07(("UC07: Quản lý Bài học & Đăng tải<br/>Đa file Tài liệu theo Buổi (CN5 - BM-02)"))
        UC08(("UC08: Giao Bài tập & Nộp/Nộp lại<br/>bài trực tuyến theo buổi (CN6 - BM-06)"))
        UC09(("UC09: Chấm bài tập & Ghi nhận xét<br/>sửa bài chi tiết (CN7 - BM-06)"))
        UC10(("UC10: Thống kê Tư vấn, Lớp học/Sĩ số<br/>& Bài tập rèn luyện (BM-07)"))
    end

    HV --- UC01 & UC02 & UC07 & UC08 & UC09
    GVU --- UC01 & UC03 & UC04 & UC05 & UC06 & UC10
    GV --- UC01 & UC05 & UC07 & UC08 & UC09
    QTV --- UC01 & UC10
```
*Hình 4‑4. Sơ đồ Use-case tổng quát của hệ thống (Cập nhật theo Báo cáo Tuần 3)*

**Thuyết minh kịch bản hoạt động tổng quát của hệ thống (theo 07 Chức năng & Thống kê của Báo cáo Tuần 3):**
1. **Tiếp nhận đăng ký tư vấn & Liên hệ tư vấn trực tiếp (`UC02`, `UC03` – Chức năng 1 – `BM-01`):** Khách truy cập trang Web (chưa cần đăng nhập) nhập thông tin liên hệ (`Họ tên` kèm ít nhất 01 kênh `SĐT`, `Email`, hoặc `Facebook / Zalo`), chọn khóa/giai đoạn hoặc lộ trình quan tâm (`KH-ENG: TOEIC 450+ / 650+` hoặc `KH-THCB` Tin học văn phòng) và gửi câu hỏi thắc mắc. Hệ thống tạo phiếu `DANGKY_TUVAN` trạng thái `Chờ liên lạc`. **Nhân viên Giáo vụ** mở danh sách phiếu chờ, chủ động liên hệ trực tiếp qua kênh phù hợp (Zalo, Facebook, SĐT hoặc Email), ghi nhận `ghichu_tuvan`, cập nhật trạng thái phiếu sang `Đã liên lạc` và có thể chuyển đổi 1 chạm sang hồ sơ Học viên (`mahv_chuyendoi`) khi khách đồng ý học.
2. **Thiết lập danh mục đào tạo chuẩn (`UC04` – Chức năng 2 – `BM-02`, `BM-03`, `BM-04`):** **Nhân viên Giáo vụ** khai báo đúng **02 Khóa học (`KHOAHOC`)** và **Giai đoạn / Lộ trình (`GIAIDOAN_LOTRINH`)**: `KH-ENG` chia 02 giai đoạn `GD-ENG-450` 24 buổi & `GD-ENG-650` 30 buổi; `KH-THCB` gồm 01 lộ trình chuẩn `LT-THCB` 18 buổi; thiết lập Khung Bài học chuẩn `KHUNG_BAIHOC` từ Buổi 1 đến Buổi $N$ kèm nhiều file tài liệu gốc (`TAILIEU_BAIHOC`), danh mục Phòng học cố định (`PHONG_LT`, `PHONG_MAY` kèm sức chứa), danh mục Ca học cố định (`Thứ 2-4-6`, `Thứ 3-5-7` theo Sáng/Chiều/Tối) và hồ sơ Giảng viên theo tổ chuyên môn (`TIENG_ANH`, `TIN_HOC`).
3. **Mở lớp học cố định & Kiểm tra 4 ràng buộc (`UC05` – Chức năng 3 – `BM-03`, `BM-04`):** **Nhân viên Giáo vụ** mở lớp học mới gắn cố định với 01 Giai đoạn / Lộ trình (`magiaidoan`), 01 Phòng học, 01 Ca học và 01 Giảng viên với 04 trạng thái vòng đời lớp (`Đang tuyển sinh`, `Đang học`, `Đã kết thúc`, `Đã hủy`). Hệ thống tự động tính `Ngày kết thúc` theo tổng số buổi (cho phép chỉnh tay nếu có ngày nghỉ lễ), kiểm tra 04 ràng buộc (Lớp Tin học phải vào `PHONG_MAY`, `Sĩ số tối đa <= Sức chứa phòng`, Không trùng Phòng cố định cùng Ca, Đúng chuyên môn & Không trùng lịch Giảng viên cùng Ca) và sao chép danh sách Bài học chuẩn `KHUNG_BAIHOC` $\rightarrow$ `BAIHOC_LOP` cùng tài liệu gốc `TAILIEU_BAIHOC` Buổi $1..N$ cho lớp.
4. **Ghi danh xếp học viên vào lớp chính thức (`UC06` – Chức năng 4 – `BM-05`):** Khi học viên đăng ký học, **Nhân viên Giáo vụ** chọn/tạo hồ sơ Học viên (`sodienthoai` bắt buộc, cảnh báo nếu trùng SĐT; tự động cấp tài khoản `NGUOIDUNG` liên kết qua `HOCVIEN.mand`) và Lớp học đang tuyển sinh. Hệ thống kiểm tra 03 ràng buộc (Lớp còn chỗ trống `siso_hientai < siso_toida`, Học viên chưa có ghi danh hiệu lực trong lớp này, Học viên không bị trùng `Ca học cố định` với lớp khác đang học), lập `Phiếu Đăng ký Ghi danh Xếp lớp (BM-05)` và tăng `siso_hientai + 1` (tự động giảm `-1` nếu chuyển `Bảo lưu` hoặc `Đã hủy`).
5. **Quản lý bài học, giao – nộp/nộp lại bài tập và nhận xét sửa bài (`UC07`, `UC08`, `UC09` – Chức năng 5, 6, 7 – `BM-06`):** Trong quá trình dạy học theo lịch cố định, **Giảng viên** cập nhật bài học từng buổi (`BAIHOC_LOP`) và đăng tải một hoặc nhiều file tài liệu (`TAILIEU_BAIHOC`: `.mp3`, `.pdf`, `.docx`, `.xlsx`, `.pptx`) để **Học viên** tải về ôn tập (`UC07`). Sau buổi học, **Giảng viên** giao bài tập rèn luyện (`BAITAP` gắn `mabaihoc`) kèm hạn nộp; **Học viên** nộp/nộp lại file bài làm trực tuyến khi giảng viên chưa chấm (`nhanxet_gv IS NULL`), hệ thống tự động gắn `Đúng hạn` hoặc `Trễ hạn` (còn `Quá hạn` được tính động cho học viên đang học chưa nộp khi qua hạn) (`UC08`). **Giảng viên** tải bài nộp về kiểm tra và ghi **Nhận xét sửa bài chi tiết** để học viên xem trực tiếp trên Web (`UC09`).
6. **Thống kê báo cáo đào tạo (`UC10` – Mục I.3 – `BM-07`):** Hệ thống tự động tổng hợp 03 bảng thống kê (Thống kê Phiếu đăng ký tư vấn & tỷ lệ chuyển đổi; Thống kê tình hình mở lớp, sĩ số, tỷ lệ lấp đầy & sử dụng phòng/ca cố định; Thống kê tình trạng nộp bài tập rèn luyện theo lớp) phục vụ **Nhân viên Giáo vụ** và **Quản lý Trung tâm**.
