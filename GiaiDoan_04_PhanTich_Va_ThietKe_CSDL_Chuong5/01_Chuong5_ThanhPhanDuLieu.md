# Chương 5. THÀNH PHẦN DỮ LIỆU

Chương 5 trình bày đầy đủ quá trình phân tích và thiết kế Cơ sở dữ liệu (CSDL) cho **Hệ thống Quản lý Đào tạo và Hỗ trợ Học tập cho Trung tâm Ngoại ngữ và Tin học Văn phòng** qua 3 mức: **Mô hình Thực thể – Kết hợp (ERD – Mức Quan niệm)**, **Mô hình Dữ liệu Quan hệ (Mức Logic)** và **Mô hình CSDL Vật lý (Mức Vật lý)**. Thiết kế đảm bảo chuẩn hóa **1NF – 3NF chặt chẽ**, toàn bộ quan hệ sử dụng **Khóa ngoại (`FOREIGN KEY`) hợp lệ**, loại bỏ triệt để phụ thuộc bắc cầu và ánh xạ 1-1 với 07 biểu mẫu nghiệp vụ thực tế (`BM-01` $\rightarrow$ `BM-07`).

---

### 5.1 Mô hình thực thể kết hợp (ERD – Mức Quan niệm)

#### 5.1.1 Xác định các tập thực thể và thuộc tính
Qua chuẩn hóa nghiệp vụ và 07 biểu mẫu (`BM-01` $\rightarrow$ `BM-07`), CSDL gồm **16 tập thực thể** cốt lõi xoay quanh thực thể trung tâm `LOPHOC`:

1. **`KHOAHOC` *(Khóa học – `BM-02` Phần A)*:** Lưu đúng **02 khóa học** của trung tâm gồm `KH-ENG` (*Tiếng Anh TOEIC – 2 kỹ năng Nghe & Đọc*) và `KH-THCB` (*Tin học Văn phòng Chuẩn Word – Excel – PowerPoint*). Thuộc tính: `makhoahoc` *(PK)*, `tenkhoahoc`, `hedaotao` (`TIENG_ANH_2KN` / `TIN_HOC_VP`), `mota`, `trangthai`.
2. **`GIAIDOAN_LOTRINH` *(Giai đoạn / Lộ trình Khóa học – `BM-02` Phần A)*:** Phân tách lộ trình học cụ thể trong từng khóa học: Khóa `KH-ENG` chia thành **02 giai đoạn** theo 02 mốc điểm mục tiêu (`GD-ENG-450` – Giai đoạn 1 TOEIC `450+` 24 buổi; `GD-ENG-650` – Giai đoạn 2 TOEIC `650+` 30 buổi); Khóa `KH-THCB` gồm **01 lộ trình trọn khóa** (`LT-THCB` – Lộ trình chuẩn Word – Excel – PowerPoint 18 buổi). Thuộc tính: `magiaidoan` *(PK)*, `tengiaidoan`, `thutu`, `mucdiem_muctieu`, `sobuoi`, `mota`, `trangthai`.
3. **`KHUNG_BAIHOC` *(Khung Bài học chuẩn – `BM-02` Phần B)*:** Lưu danh sách bài học chuẩn cố định theo từng giai đoạn/lộ trình từ `Buổi 1` đến `Buổi N`. Thuộc tính: `makhung` *(PK)*, `buoithu`, `tenbaihoc`, `kynang_trongtam`, `tomtat_noidung`.
4. **`BAIHOC_LOP` *(Bài học theo buổi của Lớp – `BM-02` Phần B)*:** Khi mở lớp mới (`LOPHOC`), hệ thống tự động sao chép khung từ `KHUNG_BAIHOC` sang `BAIHOC_LOP` kèm `ngayhoc` cụ thể để giảng viên cập nhật tiến độ và bài tập của lớp. Thuộc tính: `mabaihoc` *(PK)*, `buoithu`, `ngayhoc`, `tenbaihoc`, `kynang_trongtam`, `tomtat_noidung`, `ngaycapnhat`.
5. **`TAILIEU_BAIHOC` *(Tài liệu học tập theo Buổi học – `BM-02` Phần B)*:** Cho phép **01 buổi học đính kèm nhiều tập tin** khác định dạng (VD: vừa file nghe `.mp3` vừa file đề `.pdf`, hoặc vừa slide `.pptx` vừa file thực hành `.xlsx`). Mỗi tài liệu gắn với 01 dòng của `KHUNG_BAIHOC` *(tài liệu mẫu)* hoặc `BAIHOC_LOP` *(tài liệu lớp thực tế)*. Thuộc tính: `matailieu` *(PK)*, `tentailieu`, `loai_file`, `duongdan_file`, `ngaydang`.
6. **`PHONGHOC` *(Phòng học cố định – `BM-03`)*:** Lưu phòng vật lý cố định (`PHONG_LT` hoặc `PHONG_MAY`). Thuộc tính: `maphong` *(PK)*, `tenphong`, `loaiphong`, `succhua`, `trangthai`.
7. **`CAHOC` *(Ca học cố định – `BM-03`)*:** Lưu khung lịch học cố định trong tuần (`Thứ 2-4-6` / `Thứ 3-5-7`, 3 buổi/tuần, Sáng/Chiều/Tối). Thuộc tính: `macahoc` *(PK)*, `tencahoc`, `cacthu`, `giobatdau`, `gioketthuc`, `sobuoi_tuan`.
8. **`NGUOIDUNG` *(Tài khoản đăng nhập & Phân quyền 04 vai trò)*:** Lưu thông tin đăng nhập cho 04 vai trò (`GIAO_VU`, `GIANG_VIEN`, `HOC_VIEN`, `QUAN_TRI`). Thuộc tính: `mand` *(PK)*, `tendangnhap`, `matkhau_hash`, `hoten`, `vaitro`, `trangthai`, `ngaytao`.
9. **`GIANGVIEN` *(Giảng viên – `BM-04`)*:** Lưu hồ sơ giảng viên theo tổ chuyên môn (`TIENG_ANH` / `TIN_HOC`), liên kết FK tới tài khoản `NGUOIDUNG`. Thuộc tính: `magv` *(PK)*, `hoten`, `ngaysinh`, `gioitinh`, `sodienthoai`, `email`, `chuyenmon`, `bangcap`, `trangthai`.
10. **`NHANVIEN_GIAOVU` *(Nhân viên Giáo vụ – `BM-01, BM-05`)*:** Lưu hồ sơ cán bộ giáo vụ phụ trách tư vấn, mở lớp và ghi danh, liên kết FK tới `NGUOIDUNG`. Thuộc tính: `manv_giaovu` *(PK)*, `hoten`, `sodienthoai`, `email`, `trangthai`.
11. **`HOCVIEN` *(Học viên – `BM-05`)*:** Lưu hồ sơ học viên chính thức (khi tạo mới hồ sơ, hệ thống tự động cấp tài khoản `NGUOIDUNG` vai trò `HOC_VIEN`). Thuộc tính: `mahv` *(PK)*, `hoten`, `ngaysinh`, `gioitinh`, `sodienthoai`, `email`, `diachi`, `ngaytao`.
12. **`LOPHOC` *(Lớp học cố định – Thực thể trung tâm – `BM-03, BM-04`)*:** Kết nối cố định 01 Giai đoạn/Lộ trình (`GIAIDOAN_LOTRINH`) + 01 Phòng học + 01 Ca học + 01 Giảng viên. Thuộc tính: `malop` *(PK)*, `tenlop`, `ngaykhaigiang`, `ngayketthuc`, `siso_toida`, `siso_hientai`, `trangthai`.
13. **`GHIDANH` *(Phiếu Ghi danh Xếp lớp – `BM-05`)*:** Lưu kết quả xếp học viên vào lớp học chính thức (kế thừa khóa học & giai đoạn/lộ trình từ `LOPHOC`). Thuộc tính: `maghidanh` *(PK)*, `ngayghidanh`, `ghichu`, `trangthai`.
14. **`DANGKY_TUVAN` *(Phiếu Đăng ký Tư vấn Khách tìm hiểu – `BM-01`)*:** Lưu thông tin khách vào Web đăng ký tư vấn khóa học (chỉ cần nhập `Họ tên` và ít nhất 01 trong 03 kênh: `sodienthoai`, `email`, `facebook_zalo`), khóa/giai đoạn quan tâm, câu hỏi; kết quả liên hệ lại của Giáo vụ (`kenh_lienlac`, `ngaylienlac`, `ghichu_tuvan`, `trangthai`) và liên kết chuyển đổi `mahv_chuyendoi` khi khách chốt ghi danh. Thuộc tính: `matuvan` *(PK)*, `ngaygui`, `hoten`, `sodienthoai`, `email`, `facebook_zalo`, `noidung_tuvan`, `kenh_lienlac`, `ngaylienlac`, `ghichu_tuvan`, `trangthai`.
15. **`BAITAP` *(Bài tập rèn luyện – `BM-06` Phần A)*:** Lưu bài tập giảng viên giao gắn trực tiếp với buổi học của lớp (`BAIHOC_LOP`, suy diễn chuẩn 3NF sang `LOPHOC`) kèm hạn nộp. Thuộc tính: `mabaitap` *(PK)*, `tenbaitap`, `noidung_yeucau`, `file_debai`, `ngaygiao`, `hannop`.
16. **`BAINOP_HV` *(Bài nộp & Nhận xét sửa bài – `BM-06` Phần B)*:** Chỉ lưu các lượt học viên **đã nộp bài** (`ngaynop` và `file_bailam` luôn có giá trị), tự động gán `Đúng hạn` hoặc `Trễ hạn`, cho phép học viên nộp cập nhật lại file trước khi giảng viên chấm nhận xét (`nhanxet_gv`). *(Trạng thái `Quá hạn` được tính động bằng `GHIDANH LEFT JOIN BAINOP_HV` cho học viên chưa nộp khi `NOW() > BAITAP.hannop`)*. Thuộc tính: `mabainop` *(PK)*, `ngaynop`, `file_bailam`, `ghichu_hv`, `trangthai_nop`, `nhanxet_gv`, `ngaynhanxet`.

#### 5.1.2 Mô tả các mối kết hợp giữa các thực thể
Bảng 5‑1 tóm tắt các mối kết hợp nghiệp vụ cốt lõi và bản số (`Cardinality`) giữa 16 thực thể:

| STT | Thực thể 1 | Mối kết hợp | Thực thể 2 | Bản số | Ý nghĩa nghiệp vụ thực tế |
| :---: | :--- | :--- | :--- | :---: | :--- |
| 1 | `KHOAHOC` | Gồm | `GIAIDOAN_LOTRINH` | `1 – N` | Khóa `KH-ENG` chia 02 giai đoạn (`450+`, `650+`); khóa `KH-THCB` có 01 lộ trình chuẩn (`LT-THCB`). |
| 2 | `GIAIDOAN_LOTRINH` | Quy định | `KHUNG_BAIHOC` | `1 – N` | Mỗi giai đoạn/lộ trình có khung bài học mẫu từ `Buổi 1` đến `Buổi N`. |
| 3 | `GIAIDOAN_LOTRINH` | Mở các | `LOPHOC` | `1 – N` | Mỗi lớp học mở thuộc đúng 01 giai đoạn/lộ trình (qua đó suy diễn ra Khóa học). |
| 4 | `PHONGHOC` | Bố trí cho | `LOPHOC` | `1 – N` | Mỗi lớp gắn 01 phòng cố định; 01 phòng dùng cho nhiều lớp khác ca hoặc khác đợt. |
| 5 | `CAHOC` | Sắp xếp cho | `LOPHOC` | `1 – N` | Mỗi lớp gắn 01 ca cố định; 01 ca dùng cho nhiều lớp khác phòng. |
| 6 | `GIANGVIEN` | Phụ trách | `LOPHOC` | `1 – N` | Mỗi lớp có 01 giảng viên cố định đúng tổ chuyên môn; 01 giảng viên dạy nhiều lớp khác ca. |
| 7 | `NHANVIEN_GIAOVU` | Tạo | `LOPHOC` | `1 – N` | Nhân viên Giáo vụ thực hiện kiểm tra 4 ràng buộc và mở lớp học mới. |
| 8 | `LOPHOC` | Triển khai | `BAIHOC_LOP` | `1 – N` | Khi mở lớp, hệ thống sao chép `KHUNG_BAIHOC` sang `BAIHOC_LOP` kèm `ngayhoc` cụ thể. |
| 9 | `KHUNG_BAIHOC` | Làm mẫu cho | `BAIHOC_LOP` | `1 – N` | Mỗi buổi học của lớp tham chiếu về bài học chuẩn gốc trong khung. |
| 10 | `KHUNG_BAIHOC` / `BAIHOC_LOP` | Đính kèm | `TAILIEU_BAIHOC` | `1 – N` | Một buổi học có thể đính kèm nhiều file (`.mp3` + `.pdf`, `.pptx` + `.xlsx`...). |
| 11 | `NGUOIDUNG` | Cấp cho | `GIANGVIEN`, `NHANVIEN_GIAOVU`, `HOCVIEN` | `1 – 0..1` | Mỗi đối tượng liên kết chặt qua FK tới 01 tài khoản đăng nhập (`QUAN_TRI` chỉ nằm ở `NGUOIDUNG`). |
| 12 | `HOCVIEN` | Ghi danh | `LOPHOC` | `N – M` *(qua `GHIDANH`)* | Một học viên học nhiều lớp khác ca; một lớp chứa nhiều học viên ($\le$ sức chứa phòng). |
| 13 | `BAIHOC_LOP` | Giao | `BAITAP` | `1 – N` | Mỗi bài tập rèn luyện gắn với 01 buổi học cụ thể của lớp (suy diễn ra `LOPHOC`). |
| 14 | `BAITAP` | Nhận lượt nộp | `BAINOP_HV` | `1 – N` | Mỗi bài tập nhận bài nộp của học viên trong lớp (`Đúng hạn` / `Trễ hạn`). |
| 15 | `HOCVIEN` | Nộp | `BAINOP_HV` | `1 – N` | Mỗi học viên có tối đa 01 bản ghi cho mỗi bài tập (`UNIQUE(mabaitap, mahv)`). |
| 16 | `NHANVIEN_GIAOVU` | Liên hệ xử lý | `DANGKY_TUVAN` | `1 – N` | Giáo vụ liên hệ khách qua Zalo/FB/SĐT/Email, ghi `ghichu_tuvan` và chốt `Đã liên lạc`. |
| 17 | `KHOAHOC` / `GIAIDOAN_LOTRINH` | Được quan tâm | `DANGKY_TUVAN` | `1 – N` | Khách chọn khóa học (và giai đoạn nếu đã biết mục tiêu) khi gửi form tư vấn. |
| 18 | `HOCVIEN` | Chuyển đổi từ | `DANGKY_TUVAN` | `0..1 – N` | Khi khách đã tư vấn chốt đi học, Giáo vụ chuyển phiếu tư vấn thành hồ sơ `HOCVIEN` và ghi nhận `mahv_chuyendoi`. |

*Bảng 5‑1: Bảng tổng hợp các mối kết hợp và bản số trong ERD*

#### 5.1.3 Sơ đồ thực thể kết hợp (ERD – Mức Quan niệm)
Sơ đồ ERD mức quan niệm với đầy đủ **16 tập thực thể** và các đường kết nối khóa ngoại hoàn chỉnh được minh họa tại Hình 5‑1:

```mermaid
erDiagram
    KHOAHOC ||--|{ GIAIDOAN_LOTRINH : "gom"
    GIAIDOAN_LOTRINH ||--|{ KHUNG_BAIHOC : "co_khung"
    GIAIDOAN_LOTRINH ||--o{ LOPHOC : "mo_lop"
    PHONGHOC ||--o{ LOPHOC : "bo_tri_co_dinh"
    CAHOC ||--o{ LOPHOC : "xep_ca_co_dinh"
    GIANGVIEN ||--o{ LOPHOC : "phu_trach"
    NHANVIEN_GIAOVU ||--o{ LOPHOC : "tao_lop"
    NGUOIDUNG ||--o| GIANGVIEN : "tai_khoan_gv"
    NGUOIDUNG ||--o| NHANVIEN_GIAOVU : "tai_khoan_gvu"
    NGUOIDUNG ||--o| HOCVIEN : "tai_khoan_hv"
    LOPHOC ||--o{ BAIHOC_LOP : "trien_khai"
    KHUNG_BAIHOC ||--o{ BAIHOC_LOP : "lam_mau"
    KHUNG_BAIHOC ||--o{ TAILIEU_BAIHOC : "dinh_kem_mau"
    BAIHOC_LOP ||--o{ TAILIEU_BAIHOC : "dinh_kem_lop"
    LOPHOC ||--o{ GHIDANH : "tiep_nhan"
    HOCVIEN ||--o{ GHIDANH : "dang_ky"
    NHANVIEN_GIAOVU ||--o{ GHIDANH : "lap_phieu"
    BAIHOC_LOP ||--o{ BAITAP : "giao_bai"
    BAITAP ||--o{ BAINOP_HV : "nhan_bai"
    HOCVIEN ||--o{ BAINOP_HV : "nop_bai"
    KHOAHOC ||--o{ DANGKY_TUVAN : "quan_tam_khoa"
    GIAIDOAN_LOTRINH ||--o{ DANGKY_TUVAN : "quan_tam_gd"
    NHANVIEN_GIAOVU ||--o{ DANGKY_TUVAN : "lien_he_tv"
    HOCVIEN ||--o{ DANGKY_TUVAN : "chuyen_doi_hv"

    KHOAHOC {
        string makhoahoc PK
        string tenkhoahoc
        string hedaotao
        string trangthai
    }
    GIAIDOAN_LOTRINH {
        string magiaidoan PK
        string tengiaidoan
        int thutu
        string mucdiem_muctieu
        int sobuoi
    }
    KHUNG_BAIHOC {
        string makhung PK
        int buoithu
        string tenbaihoc
        string kynang_trongtam
    }
    BAIHOC_LOP {
        string mabaihoc PK
        int buoithu
        date ngayhoc
        string tenbaihoc
    }
    TAILIEU_BAIHOC {
        string matailieu PK
        string tentailieu
        string loai_file
        string duongdan_file
    }
    PHONGHOC {
        string maphong PK
        string tenphong
        string loaiphong
        int succhua
    }
    CAHOC {
        string macahoc PK
        string tencahoc
        string cacthu
        time giobatdau
        time gioketthuc
    }
    NGUOIDUNG {
        string mand PK
        string tendangnhap
        string vaitro
        string trangthai
    }
    GIANGVIEN {
        string magv PK
        string hoten
        string sodienthoai
        string chuyenmon
    }
    NHANVIEN_GIAOVU {
        string manv_giaovu PK
        string hoten
        string sodienthoai
    }
    HOCVIEN {
        string mahv PK
        string hoten
        date ngaysinh
        string sodienthoai
    }
    LOPHOC {
        string malop PK
        string tenlop
        date ngaykhaigiang
        date ngayketthuc
        int siso_toida
        int siso_hientai
        string trangthai
    }
    GHIDANH {
        string maghidanh PK
        datetime ngayghidanh
        string trangthai
    }
    DANGKY_TUVAN {
        string matuvan PK
        datetime ngaygui
        string hoten
        string sodienthoai
        string email
        string facebook_zalo
        string kenh_lienlac
        string ghichu_tuvan
        string trangthai
    }
    BAITAP {
        string mabaitap PK
        string tenbaitap
        string file_debai
        datetime ngaygiao
        datetime hannop
    }
    BAINOP_HV {
        string mabainop PK
        datetime ngaynop
        string file_bailam
        string trangthai_nop
        string nhanxet_gv
    }
```
*Hình 5‑1. Sơ đồ Thực thể – Kết hợp (ERD mức Quan niệm) gồm 16 tập thực thể*

---

### 5.2 Mô hình dữ liệu quan hệ (Mức Logic)

Chuyển đổi từ mô hình ERD sang **16 lược đồ quan hệ chuẩn 1NF – 3NF** (tất cả thuộc tính đều đơn trị, không có nhóm lặp, không có phụ thuộc bắc cầu):

1. **`KHOAHOC`**(`<u>makhoahoc</u>`, `tenkhoahoc`, `hedaotao`, `mota`, `trangthai`)
2. **`GIAIDOAN_LOTRINH`**(`<u>magiaidoan</u>`, *`makhoahoc`*, `tengiaidoan`, `thutu`, `mucdiem_muctieu`, `sobuoi`, `mota`, `trangthai`)
3. **`KHUNG_BAIHOC`**(`<u>makhung</u>`, *`magiaidoan`*, `buoithu`, `tenbaihoc`, `kynang_trongtam`, `tomtat_noidung`)
4. **`BAIHOC_LOP`**(`<u>mabaihoc</u>`, *`malop`*, *`makhung`*, `buoithu`, `ngayhoc`, `tenbaihoc`, `kynang_trongtam`, `tomtat_noidung`, `ngaycapnhat`)
5. **`TAILIEU_BAIHOC`**(`<u>matailieu</u>`, *`makhung`*, *`mabaihoc`*, `tentailieu`, `loai_file`, `duongdan_file`, `ngaydang`)
6. **`PHONGHOC`**(`<u>maphong</u>`, `tenphong`, `loaiphong`, `succhua`, `trangthai`)
7. **`CAHOC`**(`<u>macahoc</u>`, `tencahoc`, `cacthu`, `giobatdau`, `gioketthuc`, `sobuoi_tuan`)
8. **`NGUOIDUNG`**(`<u>mand</u>`, `tendangnhap`, `matkhau_hash`, `hoten`, `vaitro`, `trangthai`, `ngaytao`)
9. **`GIANGVIEN`**(`<u>magv</u>`, *`mand`*, `hoten`, `ngaysinh`, `gioitinh`, `sodienthoai`, `email`, `chuyenmon`, `bangcap`, `trangthai`)
10. **`NHANVIEN_GIAOVU`**(`<u>manv_giaovu</u>`, *`mand`*, `hoten`, `sodienthoai`, `email`, `trangthai`)
11. **`HOCVIEN`**(`<u>mahv</u>`, *`mand`*, `hoten`, `ngaysinh`, `gioitinh`, `sodienthoai`, `email`, `diachi`, `ngaytao`)
12. **`LOPHOC`**(`<u>malop</u>`, `tenlop`, *`magiaidoan`*, *`maphong`*, *`macahoc`*, *`magv`*, *`manv_tao`*, `ngaykhaigiang`, `ngayketthuc`, `siso_toida`, `siso_hientai`, `trangthai`)
13. **`GHIDANH`**(`<u>maghidanh</u>`, *`mahv`*, *`malop`*, *`manv_giaovu`*, `ngayghidanh`, `ghichu`, `trangthai`)
14. **`DANGKY_TUVAN`**(`<u>matuvan</u>`, `ngaygui`, `hoten`, `sodienthoai`, `email`, `facebook_zalo`, `noidung_tuvan`, *`makhoahoc_quantam`*, *`magiaidoan_quantam`*, *`manv_giaovu`*, `kenh_lienlac`, `ngaylienlac`, `ghichu_tuvan`, *`mahv_chuyendoi`*, `trangthai`)
15. **`BAITAP`**(`<u>mabaitap</u>`, *`mabaihoc`*, `tenbaitap`, `noidung_yeucau`, `file_debai`, `ngaygiao`, `hannop`)
16. **`BAINOP_HV`**(`<u>mabainop</u>`, *`mabaitap`*, *`mahv`*, `ngaynop`, `file_bailam`, `ghichu_hv`, `trangthai_nop`, `nhanxet_gv`, `ngaynhanxet`)

---

### 5.3 Mô hình cơ sở dữ liệu vật lý (Mức Vật lý)

Mô tả chi tiết cấu trúc vật lý của **16 bảng dữ liệu** (kiểu dữ liệu SQL chuẩn, độ dài, `NOT NULL`, `DEFAULT`, `PRIMARY KEY`, `FOREIGN KEY`, `UNIQUE` và `CHECK`).

#### Bảng 5‑2: Bảng `KHOAHOC` (Danh mục 02 Khóa học)
| STT | Tên cột | Kiểu dữ liệu | Ràng buộc | Diễn giải |
| :---: | :--- | :--- | :--- | :--- |
| 1 | `makhoahoc` | `VARCHAR(20)` | `PRIMARY KEY` | Mã khóa học (`KH-ENG`, `KH-THCB`) |
| 2 | `tenkhoahoc` | `NVARCHAR(150)` | `NOT NULL` | Tên khóa học |
| 3 | `hedaotao` | `VARCHAR(30)` | `NOT NULL, CHECK (hedaotao IN ('TIENG_ANH_2KN', 'TIN_HOC_VP'))` | Hệ đào tạo |
| 4 | `mota` | `NVARCHAR(500)` | `NULL` | Mô tả tổng quan khóa học |
| 5 | `trangthai` | `NVARCHAR(30)` | `NOT NULL, DEFAULT N'Đang mở'` | `Đang mở` / `Tạm ngưng` |

#### Bảng 5‑3: Bảng `GIAIDOAN_LOTRINH` (Giai đoạn / Lộ trình trong Khóa học)
| STT | Tên cột | Kiểu dữ liệu | Ràng buộc | Diễn giải |
| :---: | :--- | :--- | :--- | :--- |
| 1 | `magiaidoan` | `VARCHAR(20)` | `PRIMARY KEY` | Mã giai đoạn/lộ trình (`GD-ENG-450`, `GD-ENG-650`, `LT-THCB`) |
| 2 | `makhoahoc` | `VARCHAR(20)` | `NOT NULL, FK -> KHOAHOC(makhoahoc)` | Thuộc khóa học nào |
| 3 | `tengiaidoan` | `NVARCHAR(150)` | `NOT NULL` | VD: `Giai đoạn 1 – Mốc TOEIC 450+` hoặc `Lộ trình chuẩn Tin học VP` |
| 4 | `thutu` | `INT` | `NOT NULL, CHECK (thutu >= 1)` | Thứ tự (`1`, `2`) |
| 5 | `mucdiem_muctieu` | `NVARCHAR(50)` | `NULL` | Mốc mục tiêu (`TOEIC 450+`, `TOEIC 650+`, `Chuẩn kỹ năng VP`) |
| 6 | `sobuoi` | `INT` | `NOT NULL, CHECK (sobuoi > 0)` | Tổng số buổi học (`24`, `30`, `18`) |
| 7 | `mota` | `NVARCHAR(500)` | `NULL` | Mô tả chi tiết lộ trình |
| 8 | `trangthai` | `NVARCHAR(30)` | `NOT NULL, DEFAULT N'Đang áp dụng'` | Trạng thái áp dụng |

#### Bảng 5‑4: Bảng `KHUNG_BAIHOC` (Khung Bài học chuẩn theo Giai đoạn / Lộ trình)
| STT | Tên cột | Kiểu dữ liệu | Ràng buộc | Diễn giải |
| :---: | :--- | :--- | :--- | :--- |
| 1 | `makhung` | `VARCHAR(30)` | `PRIMARY KEY` | Mã khung bài học (`KBH-ENG450-01`...) |
| 2 | `magiaidoan` | `VARCHAR(20)` | `NOT NULL, FK -> GIAIDOAN_LOTRINH(magiaidoan)` | Thuộc giai đoạn / lộ trình nào |
| 3 | `buoithu` | `INT` | `NOT NULL, CHECK (buoithu >= 1)` | Buổi học thứ `1..N` (`UNIQUE(magiaidoan, buoithu)`) |
| 4 | `tenbaihoc` | `NVARCHAR(200)` | `NOT NULL` | Tên bài học chuẩn |
| 5 | `kynang_trongtam` | `NVARCHAR(100)` | `NOT NULL` | `Listening` / `Reading` / `Word` / `Excel` / `PowerPoint` |
| 6 | `tomtat_noidung` | `NVARCHAR(1000)` | `NULL` | Tóm tắt kiến thức chuẩn |

#### Bảng 5‑5: Bảng `BAIHOC_LOP` (Bài học thực tế theo từng buổi của Lớp)
| STT | Tên cột | Kiểu dữ liệu | Ràng buộc | Diễn giải |
| :---: | :--- | :--- | :--- | :--- |
| 1 | `mabaihoc` | `VARCHAR(30)` | `PRIMARY KEY` | Mã bài học của lớp (`BH-LOP01-01`...) |
| 2 | `malop` | `VARCHAR(20)` | `NOT NULL, FK -> LOPHOC(malop)` | Thuộc lớp học nào |
| 3 | `makhung` | `VARCHAR(30)` | `NULL, FK -> KHUNG_BAIHOC(makhung)` | Tham chiếu khung bài học gốc |
| 4 | `buoithu` | `INT` | `NOT NULL, CHECK (buoithu >= 1)` | Buổi học thứ `1..N` (`UNIQUE(malop, buoithu)`) |
| 5 | `ngayhoc` | `DATE` | `NOT NULL` | Ngày học cụ thể (sinh tự động khi mở lớp, chỉnh được nếu nghỉ lễ) |
| 6 | `tenbaihoc` | `NVARCHAR(200)` | `NOT NULL` | Tên bài học |
| 7 | `kynang_trongtam` | `NVARCHAR(100)` | `NOT NULL` | `Listening` / `Reading` / `Word` / `Excel` / `PowerPoint` |
| 8 | `tomtat_noidung` | `NVARCHAR(1000)` | `NULL` | Tóm tắt nội dung giảng dạy |
| 9 | `ngaycapnhat` | `DATETIME` | `NOT NULL, DEFAULT GETDATE()` | Thời điểm giảng viên cập nhật |

#### Bảng 5‑6: Bảng `TAILIEU_BAIHOC` (Kho Tài liệu đính kèm 1-N theo Buổi học)
| STT | Tên cột | Kiểu dữ liệu | Ràng buộc | Diễn giải |
| :---: | :--- | :--- | :--- | :--- |
| 1 | `matailieu` | `VARCHAR(30)` | `PRIMARY KEY` | Mã tài liệu (`TL001`...) |
| 2 | `makhung` | `VARCHAR(30)` | `NULL, FK -> KHUNG_BAIHOC(makhung)` | Gắn khung mẫu *(hoặc NULL nếu là tài liệu lớp)* |
| 3 | `mabaihoc` | `VARCHAR(30)` | `NULL, FK -> BAIHOC_LOP(mabaihoc)` | Gắn buổi học của lớp *(Exclusive Arc với `makhung`)* |
| 4 | `tentailieu` | `NVARCHAR(200)` | `NOT NULL` | Tên hiển thị (VD: `Audio Part 2 - Nghe hiểu`, `Bài tập Excel.xlsx`) |
| 5 | `loai_file` | `VARCHAR(20)` | `NOT NULL` | `AUDIO_MP3` / `PDF` / `DOCX` / `XLSX` / `PPTX` |
| 6 | `duongdan_file` | `VARCHAR(255)` | `NOT NULL` | Đường dẫn tập tin lưu trữ |
| 7 | `ngaydang` | `DATETIME` | `NOT NULL, DEFAULT GETDATE()` | Thời điểm tải lên |

#### Bảng 5‑7: Bảng `PHONGHOC` (Danh mục Phòng học cố định)
| STT | Tên cột | Kiểu dữ liệu | Ràng buộc | Diễn giải |
| :---: | :--- | :--- | :--- | :--- |
| 1 | `maphong` | `VARCHAR(20)` | `PRIMARY KEY` | Mã phòng (`P101`, `P102`, `PM201`...) |
| 2 | `tenphong` | `NVARCHAR(100)` | `NOT NULL` | Tên phòng học |
| 3 | `loaiphong` | `VARCHAR(20)` | `NOT NULL, CHECK (loaiphong IN ('PHONG_LT', 'PHONG_MAY'))` | Loại phòng (`PHONG_LT` / `PHONG_MAY`) |
| 4 | `succhua` | `INT` | `NOT NULL, CHECK (succhua > 0)` | Sức chứa tối đa (`25`) |
| 5 | `trangthai` | `NVARCHAR(30)` | `NOT NULL, DEFAULT N'Sẵn sàng'` | `Sẵn sàng` / `Bảo trì` |

#### Bảng 5‑8: Bảng `CAHOC` (Danh mục Ca học cố định)
| STT | Tên cột | Kiểu dữ liệu | Ràng buộc | Diễn giải |
| :---: | :--- | :--- | :--- | :--- |
| 1 | `macahoc` | `VARCHAR(20)` | `PRIMARY KEY` | Mã ca (`CA-246-TOI`, `CA-357-TOI`...) |
| 2 | `tencahoc` | `NVARCHAR(100)` | `NOT NULL` | Tên ca học |
| 3 | `cacthu` | `VARCHAR(20)` | `NOT NULL` | Tổ hợp thứ (`2-4-6`, `3-5-7`) |
| 4 | `giobatdau` | `TIME` | `NOT NULL` | Giờ bắt đầu (`08:00`, `14:00`, `18:00`) |
| 5 | `gioketthuc` | `TIME` | `NOT NULL` | Giờ kết thúc (`10:00`, `16:00`, `20:00`) |
| 6 | `sobuoi_tuan` | `INT` | `NOT NULL, DEFAULT 3` | Số buổi mỗi tuần (`3`) |

#### Bảng 5‑9: Bảng `NGUOIDUNG` (Tài khoản đăng nhập & Phân quyền 04 vai trò)
| STT | Tên cột | Kiểu dữ liệu | Ràng buộc | Diễn giải |
| :---: | :--- | :--- | :--- | :--- |
| 1 | `mand` | `VARCHAR(20)` | `PRIMARY KEY` | Mã tài khoản (`ND001`...) |
| 2 | `tendangnhap` | `VARCHAR(50)` | `NOT NULL, UNIQUE` | Tên đăng nhập duy nhất |
| 3 | `matkhau_hash` | `VARCHAR(255)` | `NOT NULL` | Mật khẩu đã băm mã hóa |
| 4 | `hoten` | `NVARCHAR(100)` | `NOT NULL` | Họ tên hiển thị |
| 5 | `vaitro` | `VARCHAR(20)` | `NOT NULL, CHECK (vaitro IN ('GIAO_VU', 'GIANG_VIEN', 'HOC_VIEN', 'QUAN_TRI'))` | Phân quyền 04 vai trò |
| 6 | `trangthai` | `NVARCHAR(30)` | `NOT NULL, DEFAULT N'Hoạt động'` | `Hoạt động` / `Bị khóa` |
| 7 | `ngaytao` | `DATETIME` | `NOT NULL, DEFAULT GETDATE()` | Ngày tạo tài khoản |

#### Bảng 5‑10: Bảng `GIANGVIEN` (Hồ sơ Giảng viên theo Tổ chuyên môn)
| STT | Tên cột | Kiểu dữ liệu | Ràng buộc | Diễn giải |
| :---: | :--- | :--- | :--- | :--- |
| 1 | `magv` | `VARCHAR(20)` | `PRIMARY KEY` | Mã giảng viên (`GV001`, `GV002`...) |
| 2 | `mand` | `VARCHAR(20)` | `NOT NULL, UNIQUE, FK -> NGUOIDUNG(mand)` | Tài khoản đăng nhập của giảng viên |
| 3 | `hoten` | `NVARCHAR(100)` | `NOT NULL` | Họ và tên |
| 4 | `ngaysinh` | `DATE` | `NULL` | Ngày sinh |
| 5 | `gioitinh` | `NVARCHAR(10)` | `NULL` | `Nam` / `Nữ` |
| 6 | `sodienthoai` | `VARCHAR(15)` | `NOT NULL, UNIQUE` | Số điện thoại |
| 7 | `email` | `VARCHAR(100)` | `NOT NULL, UNIQUE` | Email liên hệ |
| 8 | `chuyenmon` | `VARCHAR(20)` | `NOT NULL, CHECK (chuyenmon IN ('TIENG_ANH', 'TIN_HOC'))` | Tổ chuyên môn |
| 9 | `bangcap` | `NVARCHAR(150)` | `NULL` | Bằng cấp / Chứng chỉ (`TOEIC 950`, `MOS Master`...) |
| 10 | `trangthai` | `NVARCHAR(30)` | `NOT NULL, DEFAULT N'Đang giảng dạy'` | Trạng thái công tác |

#### Bảng 5‑11: Bảng `NHANVIEN_GIAOVU` (Nhân viên Giáo vụ)
| STT | Tên cột | Kiểu dữ liệu | Ràng buộc | Diễn giải |
| :---: | :--- | :--- | :--- | :--- |
| 1 | `manv_giaovu` | `VARCHAR(20)` | `PRIMARY KEY` | Mã nhân viên giáo vụ (`NV001`...) |
| 2 | `mand` | `VARCHAR(20)` | `NOT NULL, UNIQUE, FK -> NGUOIDUNG(mand)` | Tài khoản đăng nhập của giáo vụ |
| 3 | `hoten` | `NVARCHAR(100)` | `NOT NULL` | Họ và tên |
| 4 | `sodienthoai` | `VARCHAR(15)` | `NOT NULL, UNIQUE` | Số điện thoại |
| 5 | `email` | `VARCHAR(100)` | `NOT NULL, UNIQUE` | Email |
| 6 | `trangthai` | `NVARCHAR(30)` | `NOT NULL, DEFAULT N'Đang làm việc'` | Trạng thái làm việc |

#### Bảng 5‑12: Bảng `HOCVIEN` (Hồ sơ Học viên)
| STT | Tên cột | Kiểu dữ liệu | Ràng buộc | Diễn giải |
| :---: | :--- | :--- | :--- | :--- |
| 1 | `mahv` | `VARCHAR(20)` | `PRIMARY KEY` | Mã học viên (`HV001`, `HV002`...) |
| 2 | `mand` | `VARCHAR(20)` | `NOT NULL, UNIQUE, FK -> NGUOIDUNG(mand)` | Tài khoản `HOC_VIEN` cấp tự động |
| 3 | `hoten` | `NVARCHAR(100)` | `NOT NULL` | Họ và tên |
| 4 | `ngaysinh` | `DATE` | `NULL` | Ngày sinh |
| 5 | `gioitinh` | `NVARCHAR(10)` | `NULL` | `Nam` / `Nữ` |
| 6 | `sodienthoai` | `VARCHAR(15)` | `NOT NULL` | Số điện thoại *(cảnh báo trùng trên UI, không khóa cứng)* |
| 7 | `email` | `VARCHAR(100)` | `NULL` | Email |
| 8 | `diachi` | `NVARCHAR(255)` | `NULL` | Địa chỉ |
| 9 | `ngaytao` | `DATETIME` | `NOT NULL, DEFAULT GETDATE()` | Ngày lập hồ sơ |

#### Bảng 5‑13: Bảng `LOPHOC` (Lớp học cố định – Bảng trung tâm)
| STT | Tên cột | Kiểu dữ liệu | Ràng buộc | Diễn giải |
| :---: | :--- | :--- | :--- | :--- |
| 1 | `malop` | `VARCHAR(20)` | `PRIMARY KEY` | Mã lớp học (`LOP-ENG-01`, `LOP-TH-01`...) |
| 2 | `tenlop` | `NVARCHAR(150)` | `NOT NULL` | Tên lớp học |
| 3 | `magiaidoan` | `VARCHAR(20)` | `NOT NULL, FK -> GIAIDOAN_LOTRINH(magiaidoan)` | Giai đoạn / Lộ trình (suy diễn ra `KHOAHOC`, chuẩn 3NF) |
| 4 | `maphong` | `VARCHAR(20)` | `NOT NULL, FK -> PHONGHOC(maphong)` | Phòng học cố định |
| 5 | `macahoc` | `VARCHAR(20)` | `NOT NULL, FK -> CAHOC(macahoc)` | Ca học cố định |
| 6 | `magv` | `VARCHAR(20)` | `NOT NULL, FK -> GIANGVIEN(magv)` | Giảng viên phụ trách cố định |
| 7 | `manv_tao` | `VARCHAR(20)` | `NOT NULL, FK -> NHANVIEN_GIAOVU(manv_giaovu)` | Giáo vụ mở lớp |
| 8 | `ngaykhaigiang` | `DATE` | `NOT NULL` | Ngày khai giảng |
| 9 | `ngayketthuc` | `DATE` | `NOT NULL` | Ngày kết thúc (tính tự động, cho phép chỉnh nếu nghỉ lễ) |
| 10 | `siso_toida` | `INT` | `NOT NULL, CHECK (siso_toida > 0)` | Sĩ số tối đa ($\le$ sức chứa phòng) |
| 11 | `siso_hientai` | `INT` | `NOT NULL, DEFAULT 0, CHECK (siso_hientai >= 0 AND siso_hientai <= siso_toida)` | Sĩ số hiện tại (`COUNT` bản ghi `Đang học` trong `GHIDANH`) |
| 12 | `trangthai` | `NVARCHAR(30)` | `NOT NULL, DEFAULT N'Đang tuyển sinh'` | `Đang tuyển sinh` / `Đang học` / `Đã kết thúc` / `Đã hủy` |

#### Bảng 5‑14: Bảng `GHIDANH` (Phiếu Đăng ký Ghi danh Xếp lớp – `BM-05`)
| STT | Tên cột | Kiểu dữ liệu | Ràng buộc | Diễn giải |
| :---: | :--- | :--- | :--- | :--- |
| 1 | `maghidanh` | `VARCHAR(25)` | `PRIMARY KEY` | Mã phiếu ghi danh (`GD-2026-0115`) |
| 2 | `mahv` | `VARCHAR(20)` | `NOT NULL, FK -> HOCVIEN(mahv)` | Học viên ghi danh (`UNIQUE(mahv, malop)`) |
| 3 | `malop` | `VARCHAR(20)` | `NOT NULL, FK -> LOPHOC(malop)` | Lớp học chính thức (kế thừa khóa & giai đoạn) |
| 4 | `manv_giaovu` | `VARCHAR(20)` | `NOT NULL, FK -> NHANVIEN_GIAOVU(manv_giaovu)` | Nhân viên giáo vụ lập phiếu |
| 5 | `ngayghidanh` | `DATETIME` | `NOT NULL, DEFAULT GETDATE()` | Thời điểm ghi danh |
| 6 | `ghichu` | `NVARCHAR(300)` | `NULL` | Ghi chú thêm (nếu có) |
| 7 | `trangthai` | `NVARCHAR(30)` | `NOT NULL, DEFAULT N'Đang học'` | `Đang học` / `Hoàn thành` / `Bảo lưu` / `Đã hủy` |

#### Bảng 5‑15: Bảng `DANGKY_TUVAN` (Phiếu Đăng ký Tư vấn Khách tìm hiểu – `BM-01`)
| STT | Tên cột | Kiểu dữ liệu | Ràng buộc | Diễn giải |
| :---: | :--- | :--- | :--- | :--- |
| 1 | `matuvan` | `VARCHAR(25)` | `PRIMARY KEY` | Mã phiếu (`TV-2026-008`) |
| 2 | `ngaygui` | `DATETIME` | `NOT NULL, DEFAULT GETDATE()` | Ngày giờ khách gửi trên Web |
| 3 | `hoten` | `NVARCHAR(100)` | `NOT NULL` | Họ tên khách hàng cần tư vấn |
| 4 | `sodienthoai` | `VARCHAR(15)` | `NULL` | SĐT *(ít nhất 1 trong 3: SĐT, Email, FB/Zalo khác NULL)* |
| 5 | `email` | `VARCHAR(100)` | `NULL` | Email liên hệ |
| 6 | `facebook_zalo` | `NVARCHAR(150)` | `NULL` | Link Facebook hoặc số/tên Zalo |
| 7 | `makhoahoc_quantam` | `VARCHAR(20)` | `NULL, FK -> KHOAHOC(makhoahoc)` | Khóa học quan tâm (`KH-ENG` / `KH-THCB`) |
| 8 | `magiaidoan_quantam` | `VARCHAR(20)` | `NULL, FK -> GIAIDOAN_LOTRINH(magiaidoan)` | Giai đoạn quan tâm *(nếu khách đã xác định 450+ / 650+)* |
| 9 | `noidung_tuvan` | `NVARCHAR(1000)` | `NULL` | Nội dung nhu cầu / câu hỏi của khách |
| 10 | `manv_giaovu` | `VARCHAR(20)` | `NULL, FK -> NHANVIEN_GIAOVU(manv_giaovu)` | Giáo vụ tiếp nhận & liên hệ |
| 11 | `kenh_lienlac` | `NVARCHAR(50)` | `NULL` | Kênh đã liên hệ (`Zalo` / `Facebook` / `SĐT` / `Email`) |
| 12 | `ngaylienlac` | `DATETIME` | `NULL` | Thời điểm liên hệ tư vấn |
| 13 | `ghichu_tuvan` | `NVARCHAR(1000)` | `NULL` | Kết quả trao đổi / hẹn lịch ghi danh của khách |
| 14 | `mahv_chuyendoi` | `VARCHAR(20)` | `NULL, FK -> HOCVIEN(mahv)` | Liên kết `mahv` khi khách chốt tư vấn chuyển sang ghi danh |
| 15 | `trangthai` | `NVARCHAR(30)` | `NOT NULL, DEFAULT N'Chờ liên lạc'` | `Chờ liên lạc` / `Đã liên lạc` |

#### Bảng 5‑16: Bảng `BAITAP` (Bài tập rèn luyện theo buổi học – `BM-06` Phần A)
| STT | Tên cột | Kiểu dữ liệu | Ràng buộc | Diễn giải |
| :---: | :--- | :--- | :--- | :--- |
| 1 | `mabaitap` | `VARCHAR(30)` | `PRIMARY KEY` | Mã bài tập (`BT-ENG01-03`) |
| 2 | `mabaihoc` | `VARCHAR(30)` | `NOT NULL, FK -> BAIHOC_LOP(mabaihoc)` | Buổi học của lớp *(suy diễn chuẩn 3NF sang `LOPHOC`)* |
| 3 | `tenbaitap` | `NVARCHAR(200)` | `NOT NULL` | Tên bài tập |
| 4 | `noidung_yeucau` | `NVARCHAR(1000)` | `NOT NULL` | Nội dung yêu cầu làm bài |
| 5 | `file_debai` | `VARCHAR(255)` | `NULL` | File đề bài đính kèm |
| 6 | `ngaygiao` | `DATETIME` | `NOT NULL, DEFAULT GETDATE()` | Ngày giao bài |
| 7 | `hannop` | `DATETIME` | `NOT NULL, CHECK (hannop > ngaygiao)` | Hạn chót nộp bài (`Deadline`) |

#### Bảng 5‑17: Bảng `BAINOP_HV` (Bài nộp của Học viên & Nhận xét sửa bài – `BM-06` Phần B)
| STT | Tên cột | Kiểu dữ liệu | Ràng buộc | Diễn giải |
| :---: | :--- | :--- | :--- | :--- |
| 1 | `mabainop` | `VARCHAR(30)` | `PRIMARY KEY` | Mã bài nộp |
| 2 | `mabaitap` | `VARCHAR(30)` | `NOT NULL, FK -> BAITAP(mabaitap)` | Thuộc bài tập (`UNIQUE(mabaitap, mahv)`) |
| 3 | `mahv` | `VARCHAR(20)` | `NOT NULL, FK -> HOCVIEN(mahv)` | Học viên nộp bài |
| 4 | `ngaynop` | `DATETIME` | `NOT NULL, DEFAULT GETDATE()` | Thời điểm nộp (cập nhật nếu HV nộp lại trước khi GV nhận xét) |
| 5 | `file_bailam` | `VARCHAR(255)` | `NOT NULL` | File bài làm trực tuyến |
| 6 | `ghichu_hv` | `NVARCHAR(500)` | `NULL` | Ghi chú của học viên khi nộp |
| 7 | `trangthai_nop` | `NVARCHAR(30)` | `NOT NULL, CHECK (trangthai_nop IN (N'Đúng hạn', N'Trễ hạn'))` | Tự động gán (`Quá hạn` tính động cho HV chưa nộp & quá hạn) |
| 8 | `nhanxet_gv` | `NVARCHAR(2000)` | `NULL` | Nhận xét / Sửa bài chi tiết của Giảng viên |
| 9 | `ngaynhanxet` | `DATETIME` | `NULL` | Thời điểm giảng viên ghi nhận xét |

#### Bảng 5‑18: Tổng hợp các Ràng buộc Toàn vẹn Nghiệp vụ mức CSDL & Ứng dụng
| Mã RB | Nhóm nghiệp vụ | Bảng liên quan | Quy tắc toàn vẹn thực thi (`Trigger / Business Logic / Constraint`) |
| :---: | :--- | :--- | :--- |
| **RB01** | Mở lớp Tin học (`Validation 1`) | `LOPHOC`, `GIAIDOAN_LOTRINH`, `KHOAHOC`, `PHONGHOC` | Suy diễn `KHOAHOC` qua `LOPHOC.magiaidoan`; nếu `hedaotao == 'TIN_HOC_VP'` thì `PHONGHOC.loaiphong` bắt buộc `'PHONG_MAY'`. |
| **RB02** | Sức chứa phòng (`Validation 2`) | `LOPHOC`, `PHONGHOC` | `LOPHOC.siso_toida <= PHONGHOC.succhua` và `LOPHOC.siso_hientai <= LOPHOC.siso_toida`. |
| **RB03** | Chống trùng Phòng cố định (`Validation 3`) | `LOPHOC`, `CAHOC` | Không tồn tại 2 lớp `trangthai IN (N'Đang tuyển sinh', N'Đang học')` cùng `maphong`, trùng ca/khung giờ giao nhau và giao nhau `[ngaykhaigiang, ngayketthuc]`. |
| **RB04** | Đúng chuyên môn & Chống trùng GV (`Validation 4`) | `LOPHOC`, `GIAIDOAN_LOTRINH`, `KHOAHOC`, `GIANGVIEN` | `GIANGVIEN.chuyenmon` khớp `KHOAHOC.hedaotao`; không tồn tại 2 lớp hoạt động cùng `magv`, trùng ca/giờ và giao nhau thời gian. |
| **RB05** | Còn chỗ & Sĩ số đồng bộ (`Validation 1, 2`) | `GHIDANH`, `LOPHOC` | Chỉ ghi danh vào lớp `Đang tuyển sinh` hoặc `Đang học` khi `siso_hientai < siso_toida`; `UNIQUE(mahv, malop)`; lưu mới `+1` sĩ số, chuyển `Đã hủy`/`Bảo lưu` giảm `-1`. |
| **RB06** | Chống trùng Ca học Học viên (`Validation 3`) | `GHIDANH`, `LOPHOC` | Học viên (`GHIDANH.trangthai = N'Đang học'`) không được ghi danh vào lớp mới có cùng `macahoc` và giao nhau thời gian với lớp khác mà HV đang theo (`Đang tuyển sinh` / `Đang học`). |
| **RB07** | Tài khoản, Khung bài học, Tài liệu & Tư vấn | `NGUOIDUNG`, `KHUNG_BAIHOC`, `BAIHOC_LOP`, `TAILIEU_BAIHOC`, `DANGKY_TUVAN` | Tạo `GIANGVIEN`/`NHANVIEN_GIAOVU`/`HOCVIEN` bắt buộc gắn `NGUOIDUNG` (`mand UNIQUE`); `TAILIEU_BAIHOC` thỏa Exclusive Arc (`makhung` XOR `mabaihoc`); `DANGKY_TUVAN` có ít nhất 1 trong 3 kênh (`SĐT`/`Email`/`FB-Zalo`) và khớp khóa–giai đoạn khi cùng chọn. |
| **RB08** | Nộp lại, Phân loại hạn & Tính động Quá hạn | `BAITAP`, `BAINOP_HV`, `GHIDANH` | `UNIQUE(mabaitap, mahv)`; cho phép nộp đè file nếu `nhanxet_gv IS NULL`; `BAINOP_HV` lưu `Đúng hạn` / `Trễ hạn`; danh sách `Quá hạn` tính động qua `GHIDANH LEFT JOIN BAINOP_HV` khi chưa nộp và `NOW() > hannop`. |
