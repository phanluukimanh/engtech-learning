# CHƯƠNG 5. THÀNH PHẦN DỮ LIỆU

Chương 5 trình bày quá trình phân tích và thiết kế Cơ sở dữ liệu (CSDL) cho **Website Hỗ trợ Học tập Tin học Văn phòng Chuẩn MOS** qua 3 mức: **Mô hình Thực thể – Kết hợp (ERD – Mức Quan niệm)**, **Mô hình Dữ liệu Quan hệ (Mức Logic)** và **Bảng Đặc tả Thực thể Vật lý trên MySQL (Mức Vật lý)**. Toàn bộ CSDL được thu gọn chuẩn hóa gồm đúng **10 bảng đạt chuẩn 3NF**, liên kết khóa ngoại chặt chẽ, dễ hiểu và bám sát 09 yêu cầu chức năng (`FR1.1` $\rightarrow$ `FR3.3`).

---

## 5.1. Mô hình thực thể kết hợp (ERD – Mức Quan niệm)

### 5.1.1. Xác định 10 tập thực thể cốt lõi
1. **`NGUOIDUNG` *(Tài khoản đăng nhập & Phân quyền 03 vai trò)*:** Lưu thông tin xác thực tập trung (`mand`, `tendangnhap`, `matkhau_hash` chuẩn `SHA-256`, `vaitro` gồm `QUAN_TRI` / `GIANG_VIEN` / `HOC_VIEN`, `trangthai`).
2. **`GIANGVIEN` *(Hồ sơ Giảng viên dạy MOS)*:** Lưu thông tin lý lịch và chứng chỉ chuyên môn của giảng viên đứng lớp, liên kết `1 - 0..1` với `NGUOIDUNG` qua khóa ngoại `mand`.
3. **`HOCVIEN` *(Hồ sơ Học viên)*:** Lưu thông tin cá nhân và Email duy nhất (`UQ_HOCVIEN_EMAIL`) của học viên, liên kết `1 - 0..1` với `NGUOIDUNG` qua khóa ngoại `mand`.
4. **`KHOAHOC` *(Danh mục Môn học chuẩn MOS)*:** Lưu thông tin 03 môn học cốt lõi (`MOS-WORD`, `MOS-EXCEL`, `MOS-PPT`), phiên bản bộ Office (`Office 2019/365`), tổng số buổi chuẩn và trạng thái hoạt động.
5. **`LOPHOC` *(Lớp học MOS – Thực thể trung tâm)*:** Lưu thông tin lớp học mở theo từng môn học MOS (`makhoahoc`) và giảng viên phụ trách (`magv`), lịch học, ngày khai giảng – kết thúc, sĩ số tối đa, sĩ số hiện tại và trạng thái lớp.
6. **`GHIDANH` *(Danh sách Học viên trong Lớp học)*:** Thực thể giao dịch liên kết giữa `HOCVIEN` và `LOPHOC`, ghi nhận ngày học viên tham gia lớp và trạng thái học tập (`Đang học`, `Hoàn thành`, `Đã nghỉ`).
7. **`BAIHOC_LOP` *(Buổi học chuyên đề & Điểm danh của Lớp)*:** Lưu danh sách các buổi học từ `Buổi 1` đến `Buổi N` của từng lớp (`malop`), ngày học dự kiến, ngày học điểm danh thực tế, tên bài học, kỹ năng trọng tâm và ghi chú điểm danh buổi học.
8. **`TAILIEU_BAIHOC` *(Kho Học liệu & Tập tin thực hành mẫu)*:** Lưu danh sách nhiều tập tin đính kèm cho mỗi buổi học (`mabaihoc`) gồm tập tin thực hành gốc (`.docx`, `.xlsx`, `.pptx`), đề hướng dẫn (`.pdf`) và âm thanh giải thích thuật ngữ MOS (`.mp3`).
9. **`BAITAP` *(Đề Bài tập thực hành MOS)*:** Lưu thông tin bài tập thực hành giảng viên giao gắn với từng buổi học của lớp (`mabaihoc`), nhóm kỹ năng đánh giá (*Lý thuyết MOS* / *Thực hành Office*), tệp đề bài và hạn chót nộp bài (`hannop`).
10. **`BAINOP_HV` *(Bài nộp trực tuyến, Điểm số & Nhận xét sửa bài)*:** Lưu tệp bài làm học viên nộp cho từng bài tập (`mabaitap`, `mahv`), thời điểm nộp, trạng thái hạn nộp (`Đúng hạn`, `Trễ hạn`, `Đã chấm`), điểm số thang `10` và lời nhận xét sửa lỗi từng Task của giảng viên.

### 5.1.2. Bảng tổng hợp các mối kết hợp và bản số

| STT | Thực thể 1   | Mối kết hợp       | Thực thể 2             |   Bản số   | Ý nghĩa nghiệp vụ thực tế                                                                                           |
| :-: | :----------- | :---------------- | :--------------------- | :--------: | :------------------------------------------------------------------------------------------------------------------ |
|  1  | `NGUOIDUNG`  | Cấp tài khoản cho | `GIANGVIEN`, `HOCVIEN` | `1 – 0..1` | Mỗi giảng viên và học viên liên kết với 01 tài khoản đăng nhập duy nhất (`QUAN_TRI` lưu trực tiếp tại `NGUOIDUNG`). |
|  2  | `KHOAHOC`    | Mở thành          | `LOPHOC`               |  `1 – N`   | Một môn học MOS (*Word / Excel / PowerPoint*) được mở thành nhiều lớp học theo từng đợt.                            |
|  3  | `GIANGVIEN`  | Phụ trách dạy     | `LOPHOC`               |  `1 – N`   | Mỗi lớp học có 01 giảng viên phụ trách; 01 giảng viên có thể dạy nhiều lớp MOS.                                     |
|  4  | `LOPHOC`     | Tiếp nhận         | `GHIDANH`              |  `1 – N`   | Một lớp học có nhiều học viên tham gia ($\le$ `siso_toida`).                                                        |
|  5  | `HOCVIEN`    | Tham gia          | `GHIDANH`              |  `1 – N`   | Một học viên có thể học nhiều lớp thuộc các môn MOS khác nhau (mỗi lớp tối đa 01 lần).                              |
|  6  | `LOPHOC`     | Gồm các           | `BAIHOC_LOP`           |  `1 – N`   | Mỗi lớp học có lộ trình các buổi học từ `Buổi 1` đến `Buổi N`.                                                      |
|  7  | `BAIHOC_LOP` | Đính kèm          | `TAILIEU_BAIHOC`       |  `1 – N`   | Một buổi học đính kèm nhiều tập tin thực hành mẫu (`.docx`, `.xlsx`, `.pptx`, `.pdf`, `.mp3`).                      |
|  8  | `BAIHOC_LOP` | Giao              | `BAITAP`               |  `1 – N`   | Một buổi học có thể giao một hoặc nhiều bài tập thực hành về nhà.                                                   |
|  9  | `BAITAP`     | Thu nhận          | `BAINOP_HV`            |  `1 – N`   | Một đề bài tập nhận nhiều lượt bài làm từ các học viên trong lớp.                                                   |
| 10  | `HOCVIEN`    | Nộp               | `BAINOP_HV`            |  `1 – N`   | Mỗi học viên nộp bài làm và nhận điểm chấm + lời sửa bài cho từng bài tập.                                          |

*Bảng 5-1: Tổng hợp các mối kết hợp và bản số giữa 10 thực thể*

### 5.1.3. Sơ đồ thực thể kết hợp (ERD)

```mermaid
erDiagram
    NGUOIDUNG ||--o| GIANGVIEN : "cap_tk_gv"
    NGUOIDUNG ||--o| HOCVIEN : "cap_tk_hv"
    KHOAHOC ||--o{ LOPHOC : "mo_lop_mos"
    GIANGVIEN ||--o{ LOPHOC : "phu_trach_day"
    LOPHOC ||--o{ GHIDANH : "danh_sach_lop"
    HOCVIEN ||--o{ GHIDANH : "tham_gia_hoc"
    LOPHOC ||--|{ BAIHOC_LOP : "lo_trinh_buoi_hoc"
    BAIHOC_LOP ||--o{ TAILIEU_BAIHOC : "tep_thuc_hanh_mau"
    BAIHOC_LOP ||--o{ BAITAP : "giao_bai_tap"
    BAITAP ||--o{ BAINOP_HV : "thu_nhan_bai"
    HOCVIEN ||--o{ BAINOP_HV : "nop_bai_lam"
```
*Hình 5-1. Sơ đồ thực thể kết hợp (ERD) gồm 10 thực thể của hệ thống*

---

## 5.2. Mô hình dữ liệu mức luận lý / quan hệ (Chuẩn 3NF)

Lược đồ cơ sở dữ liệu quan hệ gồm **10 quan hệ đạt chuẩn 3NF** (gạch chân là Khóa chính `PK`, in nghiêng có dấu `#` là Khóa ngoại `FK`):

1. **NGUOIDUNG** (<u>mand</u>, tendangnhap, matkhau_hash, vaitro, trangthai)
2. **GIANGVIEN** (<u>magv</u>, *#mand*, hoten, ngaysinh, gioitinh, sodienthoai, email, bangcap, trangthai)
3. **HOCVIEN** (<u>mahv</u>, *#mand*, hoten, ngaysinh, gioitinh, sodienthoai, email, diachi, ngaytao)
4. **KHOAHOC** (<u>makhoahoc</u>, tenkhoahoc, phienban_office, sobuoi, mota, trangthai)
5. **LOPHOC** (<u>malop</u>, tenlop, *#makhoahoc*, *#magv*, lichhoc, ngaykhaigiang, ngayketthuc, siso_toida, siso_hientai, trangthai)
6. **GHIDANH** (<u>maghidanh</u>, ngaydangky, *#mahv*, *#malop*, trangthai, ghichu)
7. **BAIHOC_LOP** (<u>mabaihoc</u>, *#malop*, buoithu, ngayhoc_dukien, ngayhoc_thucte, tenbaihoc, kynang_trongtam, tomtat_noidung)
8. **TAILIEU_BAIHOC** (<u>matailieu</u>, *#mabaihoc*, ten_file, loai_file, duongdan_file, ngaytao)
9. **BAITAP** (<u>mabaitap</u>, *#mabaihoc*, tenbaitap, loai_baitap, noidung_yeucau, file_debai, ngaygiao, hannop)
10. **BAINOP_HV** (<u>mabainop</u>, *#mabaitap*, *#mahv*, ngaynop, file_bailam, ghichu_nop, trangthai_nop, diemso, nhanxet_gv, ngaynhanxet)

---

## 5.3. Bảng mô tả chi tiết 10 thực thể vật lý trên MySQL

*Quy ước ký hiệu đánh dấu `x`: **K** = Khóa chính (Primary Key), **U** = Duy nhất (Unique), **M** = Bắt buộc khác rỗng (Mandatory / Not Null), **F** = Khóa ngoại (Foreign Key).*

### 1. Bảng: `NGUOIDUNG`
*Mô tả: Lưu trữ thông tin tài khoản đăng nhập tập trung và phân quyền cho 03 vai trò (`QUAN_TRI`, `GIANG_VIEN`, `HOC_VIEN`).*
| Thuộc tính | Kiểu dữ liệu | K | U | M | F | Diễn giải |
| :--- | :--- | :-: | :-: | :-: | :-: | :--- |
| `mand` | `varchar(20)` | x | x | x | | Mã định danh người dùng (Khóa chính) |
| `tendangnhap` | `varchar(50)` | | x | x | | Tên đăng nhập duy nhất (`UQ_NGUOIDUNG_USERNAME`) |
| `matkhau_hash` | `varchar(255)` | | | x | | Chuỗi băm mật khẩu một chiều chuẩn `SHA-256` |
| `vaitro` | `varchar(30)` | | | x | | Vai trò phân quyền (`QUAN_TRI`, `GIANG_VIEN`, `HOC_VIEN`) |
| `trangthai` | `varchar(30)` | | | x | | Trạng thái tài khoản (`Hoạt động` / `Đã khóa` – Soft Delete) |

### 2. Bảng: `GIANGVIEN`
*Mô tả: Lưu trữ hồ sơ lý lịch và chứng chỉ chuyên môn của giảng viên giảng dạy Tin học Văn phòng chuẩn MOS.*
| Thuộc tính | Kiểu dữ liệu | K | U | M | F | Diễn giải |
| :--- | :--- | :-: | :-: | :-: | :-: | :--- |
| `magv` | `varchar(20)` | x | x | x | | Mã định danh giảng viên (VD: `GV001`, `GV002`) |
| `mand` | `varchar(20)` | | x | | x | Khóa ngoại tham chiếu đến `NGUOIDUNG(mand)` |
| `hoten` | `varchar(100)` | | | x | | Họ và tên đầy đủ của giảng viên |
| `ngaysinh` | `date` | | | | | Ngày tháng năm sinh |
| `gioitinh` | `varchar(10)` | | | | | Giới tính (`Nam` / `Nữ`) |
| `sodienthoai` | `varchar(15)` | | | x | | Số điện thoại liên hệ của giảng viên |
| `email` | `varchar(100)` | | x | x | | Địa chỉ Email công tác của giảng viên |
| `bangcap` | `varchar(250)` | | | x | | Chứng chỉ chuyên môn (VD: `MOS Master`, `ThS CNTT`) |
| `trangthai` | `varchar(30)` | | | x | | Trạng thái công tác (`Đang dạy` / `Tạm nghỉ`) |

### 3. Bảng: `HOCVIEN`
*Mô tả: Lưu trữ hồ sơ cá nhân của học viên theo học các lớp Tin học Văn phòng chuẩn MOS.*
| Thuộc tính | Kiểu dữ liệu | K | U | M | F | Diễn giải |
| :--- | :--- | :-: | :-: | :-: | :-: | :--- |
| `mahv` | `varchar(20)` | x | x | x | | Mã định danh học viên tự sinh (VD: `HV001`, `HV002`) |
| `mand` | `varchar(20)` | | x | | x | Khóa ngoại tham chiếu đến `NGUOIDUNG(mand)` |
| `hoten` | `varchar(100)` | | | x | | Họ và tên đầy đủ của học viên |
| `ngaysinh` | `date` | | | | | Ngày tháng năm sinh |
| `gioitinh` | `varchar(10)` | | | | | Giới tính (`Nam` / `Nữ`) |
| `sodienthoai` | `varchar(15)` | | | x | | Số điện thoại liên hệ của học viên |
| `email` | `varchar(100)` | | x | x | | Email cá nhân duy nhất dùng đăng nhập (`UQ_HOCVIEN_EMAIL`) |
| `diachi` | `varchar(250)` | | | | | Địa chỉ liên hệ của học viên |
| `ngaytao` | `date` | | | x | | Ngày khởi tạo hồ sơ học viên |

### 4. Bảng: `KHOAHOC`
*Mô tả: Lưu trữ danh mục 03 môn học Tin học Văn phòng chuẩn MOS (`MOS Word`, `MOS Excel`, `MOS PowerPoint`).*
| Thuộc tính | Kiểu dữ liệu | K | U | M | F | Diễn giải |
| :--- | :--- | :-: | :-: | :-: | :-: | :--- |
| `makhoahoc` | `varchar(20)` | x | x | x | | Mã định danh môn học MOS (VD: `MOS-WORD`, `MOS-EXCEL`, `MOS-PPT`) |
| `tenkhoahoc` | `varchar(150)` | | x | x | | Tên môn học chuẩn MOS duy nhất |
| `phienban_office` | `varchar(30)` | | | x | | Phiên bản bộ công cụ áp dụng (`Office 2019 / 365`) |
| `sobuoi` | `int` | | | x | | Tổng số buổi học tiêu chuẩn của môn (`CHECK sobuoi > 0`) |
| `mota` | `varchar(500)` | | | | | Mô tả chuẩn kỹ năng đầu ra của môn học |
| `trangthai` | `varchar(30)` | | | x | | Trạng thái môn học (`Đang mở` / `Ngưng áp dụng` – Soft Delete) |

### 5. Bảng: `LOPHOC`
*Mô tả: Lưu trữ thông tin lớp học mở theo từng môn MOS, giảng viên phụ trách và kiểm soát sĩ số học viên.*
| Thuộc tính | Kiểu dữ liệu | K | U | M | F | Diễn giải |
| :--- | :--- | :-: | :-: | :-: | :-: | :--- |
| `malop` | `varchar(20)` | x | x | x | | Mã lớp học duy nhất (VD: `LOP-WORD-01`, `LOP-EXCEL-01`) |
| `tenlop` | `varchar(150)` | | | x | | Tên lớp học hiển thị |
| `makhoahoc` | `varchar(20)` | | | x | x | Khóa ngoại tham chiếu đến `KHOAHOC(makhoahoc)` |
| `magv` | `varchar(20)` | | | x | x | Khóa ngoại tham chiếu đến `GIANGVIEN(magv)` |
| `lichhoc` | `varchar(100)` | | | x | | Khung lịch học và phòng máy (VD: `Tối 2-4-6 (18:00-19:30) - Lab 201`) |
| `ngaykhaigiang` | `date` | | | x | | Ngày bắt đầu khai giảng lớp học |
| `ngayketthuc` | `date` | | | x | | Ngày kết thúc khóa học (`CHECK ngayketthuc >= ngaykhaigiang`) |
| `siso_toida` | `int` | | | x | | Sĩ số tối đa của lớp (mặc định `25` máy) |
| `siso_hientai` | `int` | | | x | | Sĩ số học viên đang học thực tế (`0 <= siso_hientai <= siso_toida`) |
| `trangthai` | `varchar(30)` | | | x | | Trạng thái lớp (`Đang học`, `Đã kết thúc`, `Tạm ngưng`) |

### 6. Bảng: `GHIDANH`
*Mô tả: Lưu trữ danh sách xếp học viên vào từng lớp học MOS.*
| Thuộc tính | Kiểu dữ liệu | K | U | M | F | Diễn giải |
| :--- | :--- | :-: | :-: | :-: | :-: | :--- |
| `maghidanh` | `varchar(20)` | x | x | x | | Mã định danh bản ghi xếp lớp (VD: `GD-2026-0001`) |
| `ngaydangky` | `date` | | | x | | Ngày thêm học viên vào danh sách lớp |
| `mahv` | `varchar(20)` | | | x | x | Khóa ngoại tham chiếu đến `HOCVIEN(mahv)` |
| `malop` | `varchar(20)` | | | x | x | Khóa ngoại tham chiếu đến `LOPHOC(malop)` |
| `trangthai` | `varchar(30)` | | | x | | Trạng thái tham gia (`Đang học`, `Hoàn thành`, `Đã nghỉ`) |
| `ghichu` | `varchar(250)` | | | | | Ghi chú học vụ khi thêm hoặc cập nhật trạng thái học viên |

### 7. Bảng: `BAIHOC_LOP`
*Mô tả: Lưu trữ lộ trình các buổi học chuyên đề từ Buổi 1 đến Buổi N và thông tin điểm danh chuyên cần của lớp.*
| Thuộc tính | Kiểu dữ liệu | K | U | M | F | Diễn giải |
| :--- | :--- | :-: | :-: | :-: | :-: | :--- |
| `mabaihoc` | `varchar(30)` | x | x | x | | Mã định danh buổi học / bài học của lớp |
| `malop` | `varchar(20)` | | | x | x | Khóa ngoại tham chiếu đến `LOPHOC(malop)` |
| `buoithu` | `int` | | | x | | Thứ tự buổi học trong lộ trình lớp (`1..N`) |
| `ngayhoc_dukien` | `date` | | | x | | Ngày học theo lịch trình của lớp |
| `ngayhoc_thucte` | `date` | | | | | Ngày thực hiện điểm danh buổi học (`<= UTC+7`) |
| `tenbaihoc` | `varchar(200)` | | | x | | Tên chuyên đề thực hành MOS của buổi học |
| `kynang_trongtam` | `varchar(50)` | | | x | | Kỹ năng trọng tâm (`Lý thuyết MOS` / `Thực hành Office`) |
| `tomtat_noidung` | `varchar(1000)` | | | | | Nội dung trọng tâm buổi học và danh sách điểm danh buổi |

### 8. Bảng: `TAILIEU_BAIHOC`
*Mô tả: Lưu trữ kho tập tin thực hành mẫu (`.docx`, `.xlsx`, `.pptx`), đề hướng dẫn (`.pdf`) và âm thanh thuật ngữ (`.mp3`) theo buổi học.*
| Thuộc tính | Kiểu dữ liệu | K | U | M | F | Diễn giải |
| :--- | :--- | :-: | :-: | :-: | :-: | :--- |
| `matailieu` | `varchar(30)` | x | x | x | | Mã định danh tệp học liệu thực hành |
| `mabaihoc` | `varchar(30)` | | | x | x | Khóa ngoại tham chiếu đến `BAIHOC_LOP(mabaihoc)` |
| `ten_file` | `varchar(200)` | | | x | | Tên hiển thị của tập tin thực hành / tài liệu |
| `loai_file` | `varchar(20)` | | | x | | Định dạng tập tin (`DOCX`, `XLSX`, `PPTX`, `PDF`, `MP3`) |
| `duongdan_file` | `varchar(300)` | | | x | | Đường dẫn lưu trữ tệp an toàn trên máy chủ ($\le 25\text{MB}$) |
| `ngaytao` | `datetime` | | | x | | Thời điểm giảng viên đăng tải học liệu |

### 9. Bảng: `BAITAP`
*Mô tả: Lưu trữ đề bài tập thực hành MOS giảng viên giao theo từng buổi học kèm thời hạn nộp.*
| Thuộc tính | Kiểu dữ liệu | K | U | M | F | Diễn giải |
| :--- | :--- | :-: | :-: | :-: | :-: | :--- |
| `mabaitap` | `varchar(20)` | x | x | x | | Mã định danh bài tập thực hành MOS |
| `mabaihoc` | `varchar(30)` | | | x | x | Khóa ngoại tham chiếu đến `BAIHOC_LOP(mabaihoc)` |
| `tenbaitap` | `varchar(200)` | | | x | | Tiêu đề bài tập / Project thực hành MOS |
| `loai_baitap` | `varchar(100)` | | | x | | Nhóm kỹ năng đánh giá (`Lý thuyết MOS` / `Thực hành Office`) |
| `noidung_yeucau` | `varchar(1000)` | | | x | | Mô tả các Task yêu cầu học viên thực hiện trên file mẫu |
| `file_debai` | `varchar(255)` | | | | | Đường dẫn tập tin đề thực hành gốc đính kèm ($\le 25\text{MB}$) |
| `ngaygiao` | `datetime` | | | x | | Thời điểm giảng viên công bố bài tập |
| `hannop` | `datetime` | | | x | | Thời hạn chót nộp bài (`CHECK hannop >= ngaygiao`) |

### 10. Bảng: `BAINOP_HV`
*Mô tả: Lưu trữ tập tin bài làm trực tuyến của học viên, trạng thái hạn nộp, điểm số và nhận xét sửa lỗi của giảng viên.*
| Thuộc tính | Kiểu dữ liệu | K | U | M | F | Diễn giải |
| :--- | :--- | :-: | :-: | :-: | :-: | :--- |
| `mabainop` | `varchar(20)` | x | x | x | | Mã định danh lượt nộp bài của học viên |
| `mabaitap` | `varchar(20)` | | | x | x | Khóa ngoại tham chiếu đến `BAITAP(mabaitap)` |
| `mahv` | `varchar(20)` | | | x | x | Khóa ngoại tham chiếu đến `HOCVIEN(mahv)` |
| `ngaynop` | `datetime` | | | x | | Thời điểm học viên tải tệp bài làm lên hệ thống (`UTC+7`) |
| `file_bailam` | `varchar(255)` | | | x | | Đường dẫn tập tin bài làm của học viên ($\le 10\text{MB}$) |
| `ghichu_nop` | `varchar(500)` | | | | | Ghi chú của học viên gửi kèm bài làm |
| `trangthai_nop` | `varchar(30)` | | | x | | Trạng thái bài nộp (`Đúng hạn`, `Trễ hạn`, `Đã chấm`) |
| `diemso` | `decimal(4,1)` | | | | | Điểm chấm thực hành trên thang `0,0 – 10,0` |
| `nhanxet_gv` | `varchar(2000)` | | | | | Nhận xét sửa lỗi chi tiết theo từng Task của giảng viên |
| `ngaynhanxet` | `datetime` | | | | | Thời điểm giảng viên hoàn tất chấm điểm và khóa nộp đè |

---

## 5.4. Mã SQL chuẩn 10 bảng để vẽ Sơ đồ ERD Vật lý trên Draw.io
*(Vào Draw.io chọn **`Arrange -> Insert -> Advanced -> SQL...`** và dán đoạn mã dưới đây)*:

```sql
CREATE TABLE NGUOIDUNG (
  mand VARCHAR(20) PRIMARY KEY,
  tendangnhap VARCHAR(50) NOT NULL,
  matkhau_hash VARCHAR(255) NOT NULL,
  vaitro VARCHAR(30) NOT NULL,
  trangthai VARCHAR(30) NOT NULL
);

CREATE TABLE GIANGVIEN (
  magv VARCHAR(20) PRIMARY KEY,
  mand VARCHAR(20) REFERENCES NGUOIDUNG(mand),
  hoten VARCHAR(100) NOT NULL,
  sodienthoai VARCHAR(15) NOT NULL,
  email VARCHAR(100) NOT NULL,
  bangcap VARCHAR(250) NOT NULL,
  trangthai VARCHAR(30) NOT NULL
);

CREATE TABLE HOCVIEN (
  mahv VARCHAR(20) PRIMARY KEY,
  mand VARCHAR(20) REFERENCES NGUOIDUNG(mand),
  hoten VARCHAR(100) NOT NULL,
  ngaysinh DATE,
  sodienthoai VARCHAR(15) NOT NULL,
  email VARCHAR(100) NOT NULL,
  ngaytao DATE NOT NULL
);

CREATE TABLE KHOAHOC (
  makhoahoc VARCHAR(20) PRIMARY KEY,
  tenkhoahoc VARCHAR(150) NOT NULL,
  phienban_office VARCHAR(30) NOT NULL,
  sobuoi INT NOT NULL,
  mota VARCHAR(500),
  trangthai VARCHAR(30) NOT NULL
);

CREATE TABLE LOPHOC (
  malop VARCHAR(20) PRIMARY KEY,
  tenlop VARCHAR(150) NOT NULL,
  makhoahoc VARCHAR(20) NOT NULL REFERENCES KHOAHOC(makhoahoc),
  magv VARCHAR(20) NOT NULL REFERENCES GIANGVIEN(magv),
  lichhoc VARCHAR(100) NOT NULL,
  ngaykhaigiang DATE NOT NULL,
  ngayketthuc DATE NOT NULL,
  siso_toida INT NOT NULL,
  siso_hientai INT NOT NULL,
  trangthai VARCHAR(30) NOT NULL
);

CREATE TABLE GHIDANH (
  maghidanh VARCHAR(20) PRIMARY KEY,
  ngaydangky DATE NOT NULL,
  mahv VARCHAR(20) NOT NULL REFERENCES HOCVIEN(mahv),
  malop VARCHAR(20) NOT NULL REFERENCES LOPHOC(malop),
  trangthai VARCHAR(30) NOT NULL,
  ghichu VARCHAR(250)
);

CREATE TABLE BAIHOC_LOP (
  mabaihoc VARCHAR(30) PRIMARY KEY,
  malop VARCHAR(20) NOT NULL REFERENCES LOPHOC(malop),
  buoithu INT NOT NULL,
  ngayhoc_dukien DATE NOT NULL,
  ngayhoc_thucte DATE,
  tenbaihoc VARCHAR(200) NOT NULL,
  kynang_trongtam VARCHAR(50) NOT NULL,
  tomtat_noidung VARCHAR(1000)
);

CREATE TABLE TAILIEU_BAIHOC (
  matailieu VARCHAR(30) PRIMARY KEY,
  mabaihoc VARCHAR(30) NOT NULL REFERENCES BAIHOC_LOP(mabaihoc),
  ten_file VARCHAR(200) NOT NULL,
  loai_file VARCHAR(20) NOT NULL,
  duongdan_file VARCHAR(300) NOT NULL,
  ngaytao DATETIME NOT NULL
);

CREATE TABLE BAITAP (
  mabaitap VARCHAR(20) PRIMARY KEY,
  mabaihoc VARCHAR(30) NOT NULL REFERENCES BAIHOC_LOP(mabaihoc),
  tenbaitap VARCHAR(200) NOT NULL,
  loai_baitap VARCHAR(100) NOT NULL,
  noidung_yeucau VARCHAR(1000) NOT NULL,
  file_debai VARCHAR(255),
  ngaygiao DATETIME NOT NULL,
  hannop DATETIME NOT NULL
);

CREATE TABLE BAINOP_HV (
  mabainop VARCHAR(20) PRIMARY KEY,
  mabaitap VARCHAR(20) NOT NULL REFERENCES BAITAP(mabaitap),
  mahv VARCHAR(20) NOT NULL REFERENCES HOCVIEN(mahv),
  ngaynop DATETIME NOT NULL,
  file_bailam VARCHAR(255) NOT NULL,
  trangthai_nop VARCHAR(30) NOT NULL,
  diemso DECIMAL(4,1),
  nhanxet_gv VARCHAR(2000),
  ngaynhanxet DATETIME
);
```
