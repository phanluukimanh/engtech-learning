# KẾ HOẠCH TỔNG THỂ XÂY DỰNG ĐỒ ÁN TỪ ĐẦU ĐẾN KHI HOÀN THÀNH (NGHIỆP VỤ & HIỆN THỰC)

* **Hệ thống:** EngTech Learning – Hệ thống Quản lý Đào tạo và Hỗ trợ Học tập cho Trung tâm Ngoại ngữ và Tin học Văn phòng
* **Cơ sở dữ liệu:** 16 bảng chuẩn 1NF–3NF kết nối trực tiếp MySQL / MariaDB trên WampServer (`http://localhost/phpmyadmin`)

> **Hướng dẫn sử dụng bảng kế hoạch này:**
> * Kế hoạch được thiết kế xuyên suốt từ **Khảo sát & Phân tích thiết kế nghiệp vụ (Báo cáo chuẩn STU Chương 1 $\rightarrow$ Chương 12)** đến **Hiện thực hóa phần mềm Web hoàn chỉnh (Database $\rightarrow$ Backend Logic $\rightarrow$ Frontend UI $\rightarrow$ Kiểm thử & Bảo vệ)**.
> * Các mục đã hoàn thành trong **Báo cáo Tuần 2 (Week 2)** đã được đánh dấu `[x]`.
> * Các bước tiếp theo có ô `- [ ]` để nhóm tích vào (`- [x]`) khi hoàn thành từng hạng mục.

---

# PHẦN A: KẾ HOẠCH PHÂN TÍCH & THIẾT KẾ NGHIỆP VỤ (HỒ SƠ BÁO CÁO ĐỒ ÁN)

## GIAI ĐOẠN 1: KHẢO SÁT HIỆN TRẠNG, XÁC ĐỊNH MỤC TIÊU & PHẠM VI HỆ THỐNG (CHƯƠNG 1 – CẬP NHẬT BÁO CÁO TUẦN 3)
*(Mục tiêu: Hoàn thành khảo sát nghiệp vụ và chuẩn hóa **Chương 1: Tổng quan bài toán** theo Báo cáo Công việc Tuần 3)*

### 1.1. Khảo sát & Chuẩn hóa Phạm vi Nghiệp vụ (Từ Báo cáo Tuần 2 $\rightarrow$ Báo cáo Tuần 3)
- [x] **Xác định đặc thù 02 hệ đào tạo của Trung tâm (`KHOAHOC`):**
  - [x] **Hệ Tiếng Anh TOEIC 2 kỹ năng (Nghe – Đọc) (`TIENG_ANH_2KN`):** Khóa `KH-ENG` (*Tiếng Anh TOEIC – 2 kỹ năng Nghe & Đọc*), học viên đăng ký theo 02 mốc điểm mục tiêu đầu ra: `TOEIC 450+` (`24 buổi`) và `TOEIC 650+` (`30 buổi`).
  - [x] **Hệ Tin học văn phòng (`TIN_HOC_VP`):** Khóa `KH-THCB` (*Tin học Văn phòng Chuẩn Word – Excel – PowerPoint*, `18 buổi`, Lý thuyết kết hợp Thực hành trên `PHONG_MAY`).
- [x] **Chuẩn hóa 04 nhóm đối tượng sử dụng trực tiếp (`Actors` – `Bảng 1-1`):**
  - [x] `1. Nhân viên Giáo vụ` (Tiếp nhận thông tin đăng ký tư vấn & chủ động liên lạc lại qua Zalo/Facebook/SĐT/Email, quản lý danh mục khóa học – khung bài học – phòng – ca – giảng viên, mở lớp cố định, ghi danh xếp lớp, xem thống kê).
  - [x] `2. Giảng viên` (Tổ Tiếng Anh & Tổ Tin học: cập nhật bài học & đăng tài liệu từng buổi `Buổi 1..N`, giao bài tập rèn luyện, chấm & ghi nhận xét sửa bài chi tiết `nhanxet_gv`).
  - [x] `3. Học viên / Người quan tâm` (Để lại thông tin đăng ký tư vấn & câu hỏi, xem lịch học cố định, xem bài học & tải tài liệu từng buổi, nộp bài tập trực tuyến, xem nhận xét sửa bài).
  - [x] `4. Quản trị viên / Quản lý Trung tâm` (Quản lý tài khoản phân quyền 04 vai trò & khai thác 03 báo cáo thống kê đào tạo).
- [x] **Xác định 05 khó khăn cốt lõi hiện tại, 05 mục tiêu hệ thống mới và Giới hạn phạm vi dự án (`Hình 1-1`):**
  - [x] Chốt rõ các nội dung **Ngoài phạm vi**: Không quản lý tài chính – kế toán/học phí/lương thưởng; không tổ chức thi sát hạch/cấp chứng chỉ; không chấm điểm số định lượng thang 10 và không quản lý sổ điểm danh buổi học; phòng học – ca học – giảng viên cố định xuyên suốt khóa (không đổi phòng lẻ/dời lịch lẻ); Tiếng Anh chỉ gồm 2 kỹ năng Nghe – Đọc (`450+`, `650+`).
- [x] **Chuẩn hóa 07 biểu mẫu nghiệp vụ thực tế (`BM-01` $\rightarrow$ `BM-07` tại `Bảng 1-2` và luồng luân chuyển `Hình 1-2`).**

### 1.2. Biên soạn chính thức Chương 1 vào Báo cáo Đồ án (`BaoCao_DoAn_PTTKHTTT_2026.md`)
- [x] **Viết mục `1.1 Giới thiệu bài toán`:** Trình bày 02 hệ đào tạo (`KH-ENG` mốc `450+`/`650+`, `KH-THCB`), quy tắc lớp học cố định (Phòng cố định – Ca cố định – Giảng viên cố định), 07 chức năng xử lý + 03 chức năng thống kê, `Bảng 1-2` (`BM-01` $\rightarrow$ `BM-07`) và `Hình 1-2`.
- [x] **Viết mục `1.2 Hiện trạng và vấn đề cần giải quyết`:** Trình bày chi tiết 05 khó khăn khi quản lý bằng Excel và Zalo/Facebook/SĐT/Email.
- [x] **Viết mục `1.3 Mục tiêu của hệ thống`:** Trình bày 05 mục tiêu giải quyết trực tiếp 05 khó khăn trên.
- [x] **Viết mục `1.4 Phạm vi`:** Trình bày Điểm bắt đầu, Khâu xử lý trong quá trình dạy – học, Điểm kết thúc và các giới hạn Ngoài phạm vi.
- [x] **Viết mục `1.5 Đối tượng sử dụng` (`Bảng 1-1`):** Chuẩn hóa bảng 04 nhóm đối tượng sử dụng và công việc thực hiện trên hệ thống.

---

## GIAI ĐOẠN 2: PHÂN TÍCH YÊU CẦU HỆ THỐNG & KHẢO SÁT HỆ THỐNG TƯƠNG TỰ (CHƯƠNG 2 & CHƯƠNG 3 – CẬP NHẬT BÁO CÁO TUẦN 3)
*(Mục tiêu: Chuẩn hóa danh sách 04 Actors, 24 Yêu cầu chức năng `FR`, 08 Yêu cầu phi chức năng `NFR`, 15 Quy tắc nghiệp vụ `BR` và đối chiếu hệ thống tương tự theo Báo cáo Tuần 3)*

### 2.1. Phân tích Yêu cầu Hệ thống (Chương 2)
- [x] **Viết mục `2.1 Các tác nhân và vai trò - Actors` (`Bảng 2-1`):** Mô tả 04 Actors (`Nhân viên Giáo vụ`, `Giảng viên`, `Học viên / Người quan tâm`, `Quản trị viên / Quản lý Trung tâm`).
- [x] **Viết mục `2.2 Yêu cầu chức năng – Functional Requirements` (`Bảng 2-2`) chia theo 6 nhóm phân hệ (`FR01` $\rightarrow$ `FR24`):**
  - [x] **Nhóm 1 – Quản lý Danh mục Đào tạo (`FR01` $\rightarrow$ `FR06` – `Chức năng 2` – `BM-02, BM-03, BM-04`):** Đăng nhập/phân quyền 04 vai trò, quản lý tài khoản, Khóa học (`KH-ENG`, `KH-THCB`), Khung Bài học chuẩn (`Buổi 1..N`), Phòng học cố định (`PHONG_LT`/`PHONG_MAY`), Ca học cố định, Hồ sơ Giảng viên.
  - [x] **Nhóm 2 – Đăng ký Tư vấn & Giáo vụ Liên lạc (`FR07` $\rightarrow$ `FR09` – `Chức năng 1` – `BM-01`):** Người quan tâm/Học viên để lại thông tin đăng ký tư vấn & câu hỏi (`Chờ liên lạc`), tra cứu chỗ trống lớp đang mở, Nhân viên Giáo vụ liên lạc qua Zalo/Facebook/SĐT/Email và cập nhật `Đã liên lạc`.
  - [x] **Nhóm 3 – Mở Lớp học Cố định (`FR10` $\rightarrow$ `FR12` – `Chức năng 3` – `BM-03, BM-04`):** Mở lớp gắn cố định Khóa – Phòng – Ca – Giảng viên, tự động kiểm tra **04 ràng buộc (`Validation 1 -> 4`)**, tự động tính Ngày kết thúc & khởi tạo danh sách Bài học `Buổi 1..N`.
  - [x] **Nhóm 4 – Ghi danh Xếp lớp Học viên (`FR13` $\rightarrow$ `FR15` – `Chức năng 4` – `BM-05`):** Tiếp nhận hồ sơ Học viên, tự động kiểm tra **03 ràng buộc (`Validation 1 -> 3`)**, lập Phiếu Ghi danh Xếp lớp `BM-05` & tăng sĩ số lớp `+1`.
  - [x] **Nhóm 5 – Bài học, Tài liệu & Bài tập LMS (`FR16` $\rightarrow$ `FR21` – `Chức năng 5, 6, 7` – `BM-02, BM-06`):** Giảng viên đăng bài học & tài liệu từng buổi; giao bài tập có `Deadline`; Học viên nộp bài trực tuyến tự động gắn `Đúng hạn` / `Trễ hạn` / `Quá hạn`; Giảng viên ghi **nhận xét sửa bài chi tiết (`nhanxet_gv`)**; Học viên xem tiến độ & lời sửa bài.
  - [x] **Nhóm 6 – Thống kê Đào tạo (`FR22` $\rightarrow$ `FR24` – `Mục I.3` – `BM-07`):** 03 báo cáo thống kê (Thống kê Phiếu đăng ký tư vấn; Thống kê Mở lớp, Sĩ số, Tỷ lệ lấp đầy `%` & Phòng/Ca cố định; Thống kê Tình trạng Nộp bài tập theo lớp).
- [x] **Viết mục `2.3 Yêu cầu phi chức năng – Non-Functional Requirements` (`Bảng 2-3` từ `NFR01` $\rightarrow$ `NFR08`).**
- [x] **Viết mục `2.4 Quy tắc nghiệp vụ – Business Rules` (`Bảng 2-4` từ `BR01` $\rightarrow$ `BR15`) bám sát 100% Báo cáo Tuần 3.**
- [x] **Viết mục `2.5 Bảng tổng hợp phần phân tích yêu cầu` (`Bảng 2-5`):** Ánh xạ `FR01` $\rightarrow$ `FR24` với 04 `Actors`, `BR01` $\rightarrow$ `BR15` và `BM-01` $\rightarrow$ `BM-07`.

### 2.2. Khảo sát các hệ thống tương tự (Chương 3)
- [x] **Viết mục `3.1 Hệ thống tương tự 1 (Phần mềm quản lý trung tâm EasyEdu)`** & `Bảng 3-1`.
- [x] **Viết mục `3.2 Hệ thống tương tự 2 (Hệ thống hỗ trợ học tập Canvas LMS)`** & `Bảng 3-2`.
- [x] **Viết mục `3.3 Nhận xét và định hướng cho hệ thống đề xuất`** & `Bảng 3-3` (Đối chiếu 06 tiêu chí nghiệp vụ cốt lõi của Báo cáo Tuần 3).

---

## GIAI ĐOẠN 3: THIẾT KẾ GIẢI PHÁP ĐỀ XUẤT & MÔ HÌNH TỔNG QUÁT (CHƯƠNG 4 – CẬP NHẬT BÁO CÁO TUẦN 3)
*(Mục tiêu: Thiết kế kiến trúc 6 phân hệ tương ứng với 07 Chức năng xử lý + 03 Chức năng Thống kê Tuần 3, 04 Actors, 08 Nhóm thực thể thông tin và 07 Biểu mẫu `BM-01` $\rightarrow$ `BM-07`, kèm sơ đồ BFD và Use-case tổng quát)*

- [x] **Viết mục `4.1 Kiến trúc tổng thể` (`Hình 4-1`, `Bảng 4-1a` & `Bảng 4-1b`):**
  - [x] `4.1.1 Module M1`: Đăng ký Tư vấn & Khách Đăng ký Tư vấn & Giáo vụ Liên lạc (Người quan tâm để lại thông tin & câu hỏi; Nhân viên Giáo vụ liên lạc lại qua Zalo/Facebook/SĐT/Email và cập nhật `Chờ liên lạc` $\rightarrow$ `Đã liên lạc` – `BM-01`).
  - [x] `4.1.2 Module M2`: Thiết lập & Quản lý Danh mục Đào tạo (Khóa học `KH-ENG` mốc `450+` 24 buổi / `650+` 30 buổi & `KH-THCB` 18 buổi, `GIAIDOAN_LOTRINH`, `KHUNG_BAIHOC` & `TAILIEU_BAIHOC` Buổi $1..N$, Phòng học cố định `PHONG_LT`/`PHONG_MAY`, Ca học cố định, Giảng viên – `BM-02`, `BM-03`, `BM-04`).
  - [x] `4.1.3 Module M3`: Mở Lớp học mới với Phòng học cố định, Ca học cố định và Giảng viên cố định (Kiểm tra 4 ràng buộc Validation 1–4 & tự động khởi tạo Bài học Buổi $1..N$ – `BM-03`, `BM-04`).
  - [x] `4.1.4 Module M4`: Ghi danh xếp Học viên vào Lớp học chính thức (Kiểm tra 3 ràng buộc Validation 1–3 chống quá tải phòng, chống trùng lặp, chống trùng Ca học cố định – `BM-05`).
  - [x] `4.1.5 Module M5`: Quản lý Bài học, Đăng tải Tài liệu, Giao – Nộp Bài tập & Nhận xét Sửa bài (`Đúng hạn` / `Trễ hạn` / `Quá hạn` & `nhanxet_gv` – `BM-02`, `BM-06`).
  - [x] `4.1.6 Module M6`: Thống kê Tình hình Tư vấn, Mở lớp – Sĩ số & Kết quả Nộp Bài tập (03 báo cáo thống kê – `BM-07`).
- [x] **Viết mục `4.2 Giải pháp công nghệ` (`Bảng 4-2` & `Hình 4-2`):** Kiến trúc Web Client – Server 3 tầng phục vụ 04 Actors.
- [x] **Viết mục `4.3 Sơ đồ chức năng (BFD)` (`Hình 4-3`):** Sơ đồ phân rã chức năng hình cây gồm 6 nhánh chính và 24 chức năng lá.
- [x] **Viết mục `4.4 Sơ đồ Use-case tổng quát` (`Hình 4-4` & `Bảng 4-3`):** Sơ đồ Use-case tổng quát gồm **04 Actors** (`Nhân viên Giáo vụ`, `Giảng viên`, `Học viên / Người quan tâm`, `Quản trị viên / Quản lý Trung tâm`) tương tác với 22 Use-case chính của hệ thống.

---

## GIAI ĐOẠN 4: PHÂN TÍCH & THIẾT KẾ THÀNH PHẦN DỮ LIỆU (CHƯƠNG 5 – CẬP NHẬT 16 BẢNG CHUẨN 1NF–3NF)
*(Mục tiêu: Thiết kế Cơ sở dữ liệu chuẩn hóa **16 thực thể & 16 bảng chuẩn 1NF–3NF** bao quát trọn vẹn 02 khóa học, giai đoạn/lộ trình, khung/lớp/đa file tài liệu và 07 biểu mẫu `BM-01` $\rightarrow$ `BM-07`)*

### 4.1. Phân tích dữ liệu ở mức quan niệm (Mục 5.1)
- [x] **Vẽ `Hình 5-1. Sơ đồ quan niệm dữ liệu (ERD)`** thể hiện đầy đủ **16 thực thể kết nối chặt chẽ** (bao gồm `NGUOIDUNG` liên kết khóa ngoại từ các bảng hồ sơ và `TAILIEU_BAIHOC` dùng Exclusive Arc chuẩn 1NF).
- [x] **Lập Bảng tổng hợp mối kết hợp (`Bảng 5-1`) & Mô tả chi tiết 16 bảng dữ liệu vật lý chuẩn 1NF–3NF (`Bảng 5-2` $\rightarrow$ `Bảng 5-17` – `Thuộc tính | Kiểu | K | U | M | FK | Diễn giải`):**
  - [x] `1. KHOAHOC` (`BM-02`): `KH-ENG` (*TOEIC 2 kỹ năng Nghe – Đọc*, `TIENG_ANH_2KN`) và `KH-THCB` (*Tin học văn phòng*, `TIN_HOC_VP`).
  - [x] `2. GIAIDOAN_LOTRINH`: `GD-ENG-450` (24 buổi), `GD-ENG-650` (30 buổi) loại `GIAI_DOAN`, và `LT-THCB` (18 buổi) loại `LO_TRINH_CHUAN`.
  - [x] `3. KHUNG_BAIHOC` & `4. BAIHOC_LOP` (`BM-02`): Tách biệt khung bài học mẫu theo Giai đoạn/Lộ trình với buổi học thực tế gắn ngày học từng lớp.
  - [x] `5. TAILIEU_BAIHOC` (`BM-02`): Chuẩn hóa 1NF theo mô hình Exclusive Arc (`makhung` XOR `mabaihoc`) cho phép đính kèm nhiều file (`.mp3`, `.pdf`, `.docx`, `.xlsx`, `.pptx`) trên một buổi học.
  - [x] `6. PHONGHOC` & `7. CAHOC` (`BM-03`): Quản lý phòng cố định (`PHONG_LT`, `PHONG_MAY`, sức chứa `25`) và ca học cố định (`2-4-6` / `3-5-7`, Sáng/Chiều/Tối).
  - [x] `8. NGUOIDUNG`, `9. GIANGVIEN` (`BM-04`), `10. NHANVIEN_GIAOVU` & `11. HOCVIEN` (`BM-05`): Đảo `mand` (`UNIQUE`, FK $\rightarrow$ `NGUOIDUNG`) vào các bảng hồ sơ để toàn vẹn tham chiếu SQL chuẩn 3NF; `HOCVIEN.sodienthoai` bắt buộc `NOT NULL` kèm cảnh báo trùng SĐT trên UI.
  - [x] `12. LOPHOC` (`BM-03`, `BM-04`, `BM-07` – Trung tâm): Chỉ giữ `magiaidoan` (bỏ FK thừa `makhoahoc`), 04 trạng thái (`Đang tuyển sinh`, `Đang học`, `Đã kết thúc`, `Đã hủy`).
  - [x] `13. GHIDANH` (`BM-05`): Gắn trạng thái `Đang học`, `Hoàn thành`, `Bảo lưu`, `Đã hủy` (bỏ cột suy diễn `mucdiem_dangky`); tự động điều chỉnh `siso_hientai` (`+1` / `-1`).
  - [x] `14. DANGKY_TUVAN` (`BM-01`): Thuần cho khách truy cập Web tìm hiểu khóa học; bắt buộc ít nhất 01 kênh (`SĐT` / `Email` / `Facebook-Zalo`); bổ sung `kenh_lienlac` (`Zalo / Facebook / SĐT / Email`), `ghichu_tuvan` và `mahv_chuyendoi` chuyển đổi 1 chạm sang `HOCVIEN`.
  - [x] `15. BAITAP` & `16. BAINOP_HV` (`BM-06`, `BM-07`): `BAITAP` chỉ nối `mabaihoc` $\rightarrow$ `BAIHOC_LOP` (bỏ FK tam giác thừa `malop`); `BAINOP_HV` lưu `Đúng hạn` / `Trễ hạn`, cho phép nộp lại trước khi chấm (`nhanxet_gv IS NULL`) và tính động `Quá hạn` (`GHIDANH LEFT JOIN BAINOP_HV`).

### 4.2. Thiết kế dữ liệu ở mức luận lý / quan hệ (Mục 5.2 & 5.3)
- [x] **Viết mục `5.2 Sơ đồ logic dữ liệu (Mô hình quan hệ - Hình 5-2)`:** Liệt kê đầy đủ 16 dòng Lược đồ quan hệ chuẩn 1NF–3NF chỉ rõ Khóa chính (`PK`) và Khóa ngoại (`FK`).
- [x] **Viết mục `5.3 Tổng hợp Ràng buộc Toàn vẹn (Bảng 5-18)`:** Thiết lập đầy đủ các nhóm ràng buộc Miền giá trị, Duy nhất, Tham chiếu, Exclusive Arc và Nghiệp vụ ánh xạ từ `BR01` $\rightarrow$ `BR15`.
---

## GIAI ĐOẠN 5: THIẾT KẾ CHI TIẾT CHO 6 PHÂN HỆ CHỨC NĂNG (CHƯƠNG 6 $\rightarrow$ CHƯƠNG 11) & GIAO DIỆN (CHƯƠNG 12)
*(Mục tiêu: Mỗi chương thiết kế đầy đủ 4 phần theo đúng quy chuẩn STU: `Sơ đồ chức năng`, `Sơ đồ Use-case + Bảng đặc tả có <Extend Use Case> & Rẽ nhánh`, `Sơ đồ dữ liệu`, `Sơ đồ tuần tự` trên nền 16 bảng chuẩn 1NF–3NF)*

- [x] **Chương 6 – Thiết kế cho Phân hệ 1 (Chức năng 2 Tuần 3 – `BM-02`, `BM-03`, `BM-04`): Quản lý Danh mục 02 Khóa học, Giai đoạn / Lộ trình, Khung Bài học, Tài liệu gốc, Phòng, Ca & Giảng viên**
  - [x] `6.1` Sơ đồ chức năng (`Hình 6-1`), `6.2` Sơ đồ Use-case (`Hình 6-2`) & `Bảng 6-1`, `6.3` Sơ đồ dữ liệu (`Hình 6-3`), `6.4` Sơ đồ tuần tự (`Hình 6-4`).
- [x] **Chương 7 – Thiết kế cho Phân hệ 2 (Chức năng 1 Tuần 3 – `BM-01`): Khách Đăng ký Tư vấn & Giáo vụ Liên lạc qua Zalo / Facebook / SĐT / Email**
  - [x] `7.1` Sơ đồ chức năng (`Hình 7-1`), `7.2` Sơ đồ Use-case (`Hình 7-2`) & `Bảng 7-1`, `7.3` Sơ đồ dữ liệu (`Hình 7-3`), `7.4` Sơ đồ tuần tự (`Hình 7-4`).
- [x] **Chương 8 – Thiết kế cho Phân hệ 3 (Chức năng 3 Tuần 3 – `BM-03`, `BM-04`): Mở Lớp học mới với Phòng cố định, Ca cố định & Giảng viên cố định**
  - [x] `8.1` Sơ đồ chức năng (`Hình 8-1`), `8.2` Sơ đồ Use-case (`Hình 8-2`) & `Bảng 8-1` (kiểm tra 4 ràng buộc `Validation 1 -> 4` & sao chép `KHUNG_BAIHOC` $\rightarrow$ `BAIHOC_LOP` + `TAILIEU_BAIHOC`), `8.3` Sơ đồ dữ liệu (`Hình 8-3`), `8.4` Sơ đồ tuần tự (`Hình 8-4`).
- [x] **Chương 9 – Thiết kế cho Phân hệ 4 (Chức năng 4 Tuần 3 – `BM-05`): Quản lý Hồ sơ Học viên & Ghi danh Xếp lớp chính thức**
  - [x] `9.1` Sơ đồ chức năng (`Hình 9-1`), `9.2` Sơ đồ Use-case (`Hình 9-2`) & `Bảng 9-1` (kiểm tra 3 ràng buộc `Validation 1 -> 3`, cảnh báo trùng SĐT & Bảo lưu/Hủy `-1` sĩ số), `9.3` Sơ đồ dữ liệu (`Hình 9-3`), `9.4` Sơ đồ tuần tự (`Hình 9-4`).
- [x] **Chương 10 – Thiết kế cho Phân hệ 5 (Chức năng 5, 6, 7 Tuần 3 – `BM-02`, `BM-06`): Quản lý Bài học, Đa file Tài liệu & Giao – Nộp/Nộp lại – Nhận xét Bài tập (LMS)**
  - [x] `10.1` Sơ đồ chức năng (`Hình 10-1`), `10.2` Sơ đồ Use-case (`Hình 10-2`) & `Bảng 10-1`, `10.3` Sơ đồ dữ liệu (`Hình 10-3`), `10.4` Sơ đồ tuần tự (`Hình 10-4`).
- [x] **Chương 11 – Thiết kế cho Phân hệ 6 (Mục I.3 Tuần 3 – `BM-07`): Thống kê Tình hình Tư vấn, Mở lớp – Sĩ số & Bài tập rèn luyện**
  - [x] `11.1` Sơ đồ chức năng (`Hình 11-1`), `11.2` Sơ đồ Use-case (`Hình 11-2`) & `Bảng 11-1`, `11.3` Sơ đồ dữ liệu (`Hình 11-3`), `11.4` Sơ đồ tuần tự (`Hình 11-4`).
- [x] **Chương 12 – Thành phần Giao diện (`Input F1 -> F8`, `Output R1 -> R7`, Menu 04 vai trò `Hình 12-1`, User Guide `12.4`).**

---

## GIAI ĐOẠN 6: KHỞI TẠO DỰ ÁN WEB & XÂY DỰNG CƠ SỞ DỮ LIỆU 16 BẢNG + SEED DATA THỰC TẾ (CHUẨN 1NF–3NF)
*(Mục tiêu: Khởi tạo mã nguồn ứng dụng Web chạy mượt trên trình duyệt, thiết lập kịch bản SQL 16 bảng chuẩn 1NF–3NF và nạp sẵn dữ liệu mẫu chuẩn xác theo Báo cáo Tuần 3)*

### 6.1. Khởi tạo cấu trúc dự án Web & Kịch bản SQL 16 bảng
- [x] Xây dựng kịch bản SQL DDL (`01_Schema_16_Tables_3NF.sql`) & Seed Data (`02_SeedData_16_Tables.sql`) trong thư mục `GiaiDoan_06_KhoiTaoDuAn_Va_CSDL_SeedData/`.
- [x] Khởi tạo ứng dụng Web (`webapp/`: React 18 + TypeScript + Vite + Tailwind CSS + Lucide Icons) ngay trong thư mục dự án.
- [x] Thiết kế kiến trúc 3 tầng rõ ràng:
  - [x] `src/types/database.ts` & `src/data/seedData.ts`, `src/data/dbStore.ts`: Định nghĩa Schema **16 bảng CSDL chuẩn 1NF–3NF** và bộ Seed Data khớp 07 biểu mẫu `BM-01` $\rightarrow$ `BM-07` kèm lưu trữ bền vững (`LocalStorage` có nút `Reset Seed Data`).
  - [x] Chuẩn bị khung kết nối cho `src/services` (Giai đoạn 7) và `src/components`, `src/pages` (Giai đoạn 8).

### 6.2. Xây dựng bộ Dữ liệu mẫu (Seed Data) bám sát 16 bảng chuẩn 1NF–3NF
- [x] **04 Nhóm Tài khoản đại diện cho 04 Vai trò (`NGUOIDUNG`, `NHANVIEN_GIAOVU`, `GIANGVIEN`, `HOCVIEN` có `mand` `UNIQUE` FK):**
  - [x] `Nhân viên Giáo vụ`: Cô Trần Thị Mai (`NV01`), Cô Phạm Ngọc Lan (`NV02`).
  - [x] `Giảng viên`: ThS. Nguyễn Văn Hùng (`GV001` – `TIENG_ANH`), Cô Lê Thị Thanh Thảo (`GV002` – `TIENG_ANH`), ThS. Trần Minh Tuấn (`GV003` – `TIN_HOC`).
  - [x] `Học viên / Người quan tâm`: Trần Ngọc Minh Anh (`HV001`), Phạm Quốc Khánh (`HV002`), Lê Hoàng Nam (`HV015`), Nguyễn Thị Thanh Hà (`HV016`).
  - [x] `Quản trị viên / Quản lý Trung tâm`: Ban Quản lý Trung tâm (`ND-ADMIN` – `admin`).
- [x] **Danh mục 02 Khóa học (`KHOAHOC`), Giai đoạn / Lộ trình (`GIAIDOAN_LOTRINH`), Khung Bài học (`KHUNG_BAIHOC`), Buổi học Lớp (`BAIHOC_LOP`) & Kho Tài liệu đa file (`TAILIEU_BAIHOC` – `BM-02`):**
  - [x] `KH-ENG`: **Tiếng Anh TOEIC 2 kỹ năng (Nghe – Đọc)** chia 02 giai đoạn `GD-ENG-450` (24 buổi) và `GD-ENG-650` (30 buổi) thuộc loại `GIAI_DOAN`.
  - [x] `KH-THCB`: **Tin học Văn phòng Chuẩn (Word – Excel – PowerPoint)** gồm 01 lộ trình chuẩn `LT-THCB` (18 buổi) thuộc loại `LO_TRINH_CHUAN`.
  - [x] `TAILIEU_BAIHOC`: Đính kèm nhiều tệp trên cùng 1 buổi học theo Exclusive Arc (`makhung` XOR `mabaihoc`: `.mp3` + `.pdf`, `.pptx` + `.xlsx`).
- [x] **Danh mục Phòng học cố định (`PHONGHOC`) & Ca học cố định (`CAHOC` – `BM-03`):**
  - [x] Phòng học: `P101`, `P102` (`PHONG_LT` – 25 chỗ); `PM201`, `PM202` (`PHONG_MAY` – 25 máy).
  - [x] Ca học: `CA-246-SANG`, `CA-246-CHIEU`, `CA-246-TOI`, `CA-357-SANG`, `CA-357-TOI`.
- [x] **Dữ liệu sẵn có của 07 Biểu mẫu (`BM-01` $\rightarrow$ `BM-07`):**
  - [x] Phiếu đăng ký tư vấn khách Web `TV-2026-008` (`Đã liên lạc` qua `Zalo`, có `ghichu_tuvan` và đã chuyển đổi 1 chạm sang `mahv_chuyendoi = 'HV015'`), `TV-2026-009`, `TV-2026-010` (`Chờ liên lạc`) (`BM-01`).
  - [x] Các lớp học cố định `LOP-ENG-01` (25/25 – `Đang học`), `LOP-ENG-02` (18/25 – `Đang tuyển sinh`), `LOP-THVP-01` (22/25 – `Đang học`) (`BM-03`, `BM-04`).
  - [x] Phiếu ghi danh `GD-2026-0115` (`BM-05`), bài tập `BT-ENG01-03` & `BT-THVP01-03` gắn trực tiếp `mabaihoc`, cùng danh sách bài nộp `BAINOP_HV` (`Đúng hạn`, `Trễ hạn`, có bài đã chấm `nhanxet_gv`, bài chưa chấm để demo nộp lại, và học viên chưa nộp qua hạn để tính động `Quá hạn`) (`BM-06`, `BM-07`).

---

## GIAI ĐOẠN 7: LẬP TRÌNH XỬ LÝ 07 CHỨC NĂNG NGHIỆP VỤ & 03 CHỨC NĂNG THỐNG KÊ (BACKEND / BUSINESS LOGIC)
*(Mục tiêu: Hiện thực hóa đầy đủ các hàm xử lý và bộ kiểm tra quy tắc nghiệp vụ `BR01` $\rightarrow$ `BR15` trên nền 16 bảng chuẩn 1NF–3NF)*

- [x] **Chức năng 1 – Khách Đăng ký Tư vấn & Giáo vụ Liên lạc lại (`BM-01` – `src/services/consultationService.ts`):**
  - [x] Khách truy cập Web gửi phiếu tư vấn / câu hỏi thắc mắc (`TV-2026-xxx`), kiểm tra `CHECK >= 1 kênh` (`SĐT`, `Email` hoặc `Facebook / Zalo` – `BR11`) $\rightarrow$ Lưu trạng thái `Chờ liên lạc`.
  - [x] Nhân viên Giáo vụ lọc phiếu theo trạng thái (`Chờ liên lạc` / `Đã liên lạc`) và khóa/giai đoạn quan tâm (`GD-ENG-450`, `GD-ENG-650`, `LT-THCB`), chủ động liên lạc qua Zalo/Facebook/SĐT/Email, ghi nhận `ghichu_tuvan`, cập nhật `Đã liên lạc` và hỗ trợ chuyển đổi 1 chạm thành Học viên (`mahv_chuyendoi`).
- [x] **Chức năng 2 – Quản lý Danh mục Khóa học, Giai đoạn/Lộ trình, Khung Bài học, Tài liệu gốc, Phòng học & Ca học cố định (`BM-02`, `BM-03`, `BM-04` – `src/services/catalogService.ts`):**
  - [x] Quản lý 02 Khóa học (`KH-ENG`, `KH-THCB`), Giai đoạn/Lộ trình (`GIAIDOAN_LOTRINH`), Khung Bài học chuẩn (`KHUNG_BAIHOC` `Buổi 1..N`) kèm đính kèm nhiều tệp vào `TAILIEU_BAIHOC` (Exclusive Arc chuẩn 1NF), Phòng học cố định (`PHONG_LT` / `PHONG_MAY`), Ca học cố định, Giảng viên (`TIENG_ANH` / `TIN_HOC`) và Tài khoản 04 vai trò (`NGUOIDUNG`).
- [x] **Chức năng 3 – Mở Lớp học Cố định & Kiểm tra 4 Ràng buộc Tự động (`BM-03`, `BM-04` – `src/services/classService.ts`):**
  - [x] `Validation 1 (Loại phòng học - BR04)`: Nếu mở lớp Tin học văn phòng (`TIN_HOC_VP`) mà chọn `PHONG_LT` $\rightarrow$ Chặn và yêu cầu chọn `PHONG_MAY`.
  - [x] `Validation 2 (Sức chứa phòng - BR05)`: Kiểm tra `Sĩ số tối đa <= Sức chứa tối đa của phòng`.
  - [x] `Validation 3 (Chống trùng Phòng học cố định - BR06)`: Kiểm tra không có lớp đang hoạt động nào khác dùng chung `(maphong, macahoc)` trong khoảng thời gian giao nhau.
  - [x] `Validation 4 (Tổ chuyên môn & Chống trùng Giảng viên - BR07)`: Kiểm tra Giảng viên đúng Tổ chuyên môn và không dạy lớp khác đang hoạt động cùng `macahoc`.
  - [x] Tự động tính `Ngày kết thúc dự kiến` (`BR03`), sao chép `KHUNG_BAIHOC` $\rightarrow$ `BAIHOC_LOP` (`Buổi 1..N`) và nhân bản liên kết `TAILIEU_BAIHOC`.
- [x] **Chức năng 4 – Ghi danh xếp Học viên vào Lớp học & Kiểm tra 3 Ràng buộc (`BM-05` – `src/services/enrollmentService.ts`):**
  - [x] Kiểm tra cảnh báo trùng `sodienthoai` khi tạo hồ sơ `HOCVIEN` (`BR08`) kèm tự động cấp tài khoản `NGUOIDUNG` (`mand`).
  - [x] `Validation 1 (Kiểm tra chỗ trống - BR08)`: `Sĩ số hiện tại < Sĩ số tối đa`.
  - [x] `Validation 2 (Chống ghi danh trùng lặp - BR09)`: Học viên chưa có phiếu ghi danh hiệu lực trong danh sách lớp.
  - [x] `Validation 3 (Chống trùng Ca học cố định - BR10)`: Học viên không đang theo học lớp khác có cùng `macahoc` trong thời gian giao nhau.
  - [x] Lưu phiếu `GHIDANH` (trạng thái `Đang học`; tự động `-1` sĩ số khi chuyển `Bảo lưu` / `Đã hủy`), tăng `siso_hientai = siso_hientai + 1` và xuất Phiếu Ghi danh `BM-05`.
- [x] **Chức năng 5, 6, 7 – Quản lý Bài học, Đa file Tài liệu, Giao – Nộp/Nộp lại Bài tập & Nhận xét Sửa bài (`BM-02`, `BM-06` – `src/services/lmsService.ts`):**
  - [x] Giảng viên cập nhật nội dung Bài học từng buổi (`BAIHOC_LOP`) và tải lên đa file vào `TAILIEU_BAIHOC` (`.mp3`, `.pdf`, `.docx`, `.xlsx`, `.pptx`).
  - [x] Giảng viên tạo Bài tập rèn luyện (`BAITAP`) gắn trực tiếp `mabaihoc` và thiết lập `hannop`.
  - [x] Học viên nộp/nộp lại file bài làm trực tuyến (`BAINOP_HV` khi `nhanxet_gv === null`), hệ thống tự động đối chiếu `ngaynop` với `hannop` để gắn nhãn `Đúng hạn` hoặc `Trễ hạn`, và tính động `Quá hạn` (`GHIDANH LEFT JOIN BAINOP_HV`).
  - [x] Giảng viên xem bài làm và ghi nhận xét sửa bài chi tiết (`nhanxet_gv`) cho từng học viên (khóa quyền nộp lại sau khi đã chấm).
- [x] **Mục I.3 – 03 Chức năng Thống kê Đào tạo (`BM-07` – `src/services/reportService.ts`):**
  - [x] Thống kê 1: Phiếu đăng ký tư vấn (`Tổng số phiếu`, `Đã liên lạc`, `Chờ liên lạc`, tỷ lệ chuyển đổi Học viên & phân bố theo giai đoạn/lộ trình).
  - [x] Thống kê 2: Tình hình mở lớp, sĩ số, `Số chỗ trống` & `Tỷ lệ lấp đầy (%) = (Sĩ số hiện tại / Sĩ số tối đa) * 100%`, ma trận trạng thái Phòng – Ca cố định.
  - [x] Thống kê 3: Tình hình nộp bài tập theo lớp (`Số bài tập đã giao`, `Đúng hạn`, `Trễ hạn`, `Quá hạn` tính động, `Tỷ lệ % hoàn thành nộp bài`).

---

## GIAI ĐOẠN 8: XÂY DỰNG GIAO DIỆN NGƯỜI DÙNG TRỰC QUAN (FRONTEND UI – MÀN HÌNH INPUT & OUTPUT)
*(Mục tiêu: Hoàn thiện toàn bộ các màn hình chức năng khớp với 04 vai trò, 16 bảng CSDL chuẩn 1NF–3NF và 07 biểu mẫu `BM-01` $\rightarrow$ `BM-07`)*

### 8.1. Khung giao diện chung & Tiện ích Demo (`src/App.tsx`)
- [x] Xây dựng **Sidebar Menu** (`Hình 12-1`) tự động hiển thị chức năng theo 04 vai trò đang đăng nhập.
- [x] Xây dựng **Thanh chuyển đổi nhanh 04 Vai trò (Quick Role Switcher)** trên Header (`Nhân viên Giáo vụ` | `Giảng viên` | `Học viên / Người quan tâm` | `Quản trị viên / Quản lý`) để Hội đồng chấm đồ án trải nghiệm liền mạch chỉ với 1 cú click.
- [x] Xây dựng nút **Khôi phục Dữ liệu Mẫu (Reset Seed Data)**.

### 8.2. Các màn hình Nhập liệu (`Input F1 -> F8`) & Biểu mẫu Đầu ra (`Output R1 -> R7` khớp `BM-01 -> BM-07`)
- [x] **`BM-01` (`src/pages/ConsultationPage.tsx`):** Màn hình Khách truy cập Web gửi Phiếu Đăng ký Tư vấn (`F2` – kiểm tra `CHECK >= 1 kênh` SĐT/Email/FB-Zalo) + Màn hình Giáo vụ Theo dõi Liên lạc lại qua Zalo/Facebook/SĐT/Email, ghi `ghichu_tuvan`, cập nhật `Đã liên lạc` & Chuyển đổi 1 chạm thành Học viên (`F3, R1`).
- [x] **`BM-02` (`src/pages/CatalogPage.tsx`):** Màn hình Quản lý Danh mục 02 Khóa học (`KH-ENG`, `KH-THCB`), Giai đoạn/Lộ trình (`GD-ENG-450`, `GD-ENG-650`, `LT-THCB`), Khung Bài học chuẩn (`Buổi 1..N`) kèm đính kèm đa file học liệu gốc vào `TAILIEU_BAIHOC` (`F4, R2`), và Quản lý Tài khoản 04 vai trò (`F1`).
- [x] **`BM-03` & `BM-04` (`src/pages/CatalogPage.tsx` & `src/pages/OpenClassPage.tsx`):** Màn hình Quản lý Phòng học cố định, Ca học cố định, Hồ sơ Giảng viên & Mở Lớp học mới (`F5, R3, R4` – hiển thị trực quan 4 bước kiểm tra Validation 1–4 & sao chép Bài học + Tài liệu `1..N`).
- [x] **`BM-05` (`src/pages/EnrollmentPage.tsx`):** Màn hình Tạo hồ sơ Học viên (cảnh báo trùng SĐT), Ghi danh Xếp lớp Học viên (`F6, R5` – hiển thị trực quan 3 bước kiểm tra Validation 1–3), Xuất Phiếu Đăng ký Ghi danh Xếp lớp & Cập nhật Bảo lưu / Đã hủy (`-1` sĩ số).
- [x] **`BM-06` (`src/pages/LmsPage.tsx`):** Màn hình Không gian Học tập Lớp học (`F7, F8, R6` – Xem Bài học & Tải đa file Tài liệu từng buổi, Giao Bài tập gắn `mabaihoc`, Nộp/Nộp lại Bài tập trực tuyến khi chưa chấm, tính động `Quá hạn` & Xem Nhận xét sửa bài chi tiết của Giảng viên).
- [x] **`BM-07` (`src/pages/ReportsPage.tsx`):** Màn hình Dashboard & Báo cáo Thống kê Đào tạo (`R7` – 3 bảng thống kê Tư vấn & chuyển đổi, Sĩ số Lớp – Ma trận Phòng $\times$ Ca, và Tình hình Nộp Bài tập).

---

## GIAI ĐOẠN 9: KIỂM THỬ NGHIỆP VỤ (TESTING) & ĐỐI CHIẾU QUY TẮC TUẦN 3
*(Mục tiêu: Kiểm tra toàn bộ các tình huống đúng và tình huống vi phạm quy tắc nghiệp vụ `BR01` $\rightarrow$ `BR15` trên nền 16 bảng chuẩn 1NF–3NF để chuẩn bị Demo)*

- [x] **Kịch bản Test 1 (`BM-01` – `BR01`, `BR11`):** Khách truy cập Web thử gửi phiếu thiếu kênh liên hệ $\rightarrow$ Hệ thống chặn (`CK_TUVAN_IT_NHAT_1_KENH`); khi gửi kèm Zalo/SĐT hợp lệ $\rightarrow$ Sinh phiếu trạng thái `Chờ liên lạc` $\rightarrow$ Nhân viên Giáo vụ lọc phiếu, liên lạc qua Zalo, nhập `ghichu_tuvan`, cập nhật `Đã liên lạc` và chuyển đổi 1 chạm thành Hồ sơ Học viên (`mahv_chuyendoi`).
- [x] **Kịch bản Test 2 (`BM-02`, `BM-03`, `BM-04` – `BR01..BR07`):** Giáo vụ thử mở lớp Tin học văn phòng vào `Phòng Lý thuyết P101` (`Validation 1`), vượt sức chứa `30 > 25` (`Validation 2`), trùng `(Phòng, Ca)` (`Validation 3`) hoặc sai chuyên môn / trùng `(Giảng viên, Ca)` (`Validation 4`) $\rightarrow$ Hệ thống chặn và báo lỗi rõ ràng; khi chọn cấu hình hợp lệ $\rightarrow$ Mở lớp thành công, tự tính `ngayketthuc` và sao chép `KHUNG_BAIHOC` $\rightarrow$ `BAIHOC_LOP` + đa file `TAILIEU_BAIHOC`.
- [x] **Kịch bản Test 3 (`BM-05` – `BR08..BR10`):** Cảnh báo trùng SĐT khi tạo học viên; chặn ghi danh vào lớp đầy `25/25` (`Validation 1`), chặn ghi danh trùng trong cùng lớp (`Validation 2`) và chặn trùng `Ca học cố định` với lớp khác đang học (`Validation 3`); khi chọn lớp hợp lệ $\rightarrow$ Ghi danh thành công (`+1` sĩ số), xuất Phiếu `BM-05`, và khi chuyển `Bảo lưu` / `Đã hủy` $\rightarrow$ Tự động giảm `-1` sĩ số.
- [x] **Kịch bản Test 4 (`BM-02`, `BM-06`, `BM-07` – `BR12..BR15`):** Giảng viên đăng đa file học liệu vào `TAILIEU_BAIHOC` + giao bài tập `BAITAP` gắn `mabaihoc` $\rightarrow$ Học viên nộp/nộp lại bài khi `nhanxet_gv === null` (`Đúng hạn` / `Trễ hạn`), học viên chưa nộp qua hạn được tính động `Quá hạn` (`GHIDANH LEFT JOIN BAINOP_HV`) $\rightarrow$ Giảng viên ghi nhận xét sửa bài chi tiết (`nhanxet_gv`, khóa nộp lại) $\rightarrow$ 03 Báo cáo thống kê `BM-07` tự động cập nhật chính xác.

---

## GIAI ĐOẠN 10: ĐỒNG BỘ BÁO CÁO – PHẦN MỀM & HOÀN TẤT NỘP ĐỒ ÁN
*(Mục tiêu: Hoàn thiện 100% quyển báo cáo và ứng dụng Web sẵn sàng bảo vệ)*

- [x] Đồng bộ toàn bộ nội dung file [BaoCao_DoAn_PTTKHTTT_2026.md](./BaoCao_DoAn_PTTKHTTT_2026.md) (Chương 1 $\rightarrow$ Chương 12) theo mô hình **16 bảng CSDL chuẩn 1NF–3NF** của hệ thống **EngTech Learning**.
- [x] Kiểm tra biên dịch (`tsc --noEmit`), đóng gói (`vite build`) và vượt qua 21/21 bài kiểm thử tự động cho toàn bộ 07 chức năng xử lý + 03 chức năng thống kê và 07 biểu mẫu `BM-01` $\rightarrow$ `BM-07`.
- [x] Tạo file khởi chạy nhanh [Chay_Ung_Dung_Web.bat](./Chay_Ung_Dung_Web.bat) và tài liệu hướng dẫn chạy máy cá nhân + kịch bản thuyết trình Demo 04 vai trò trên Web ([01_HuongDan_ChayUngDung_Va_KichBanDemo.md](./GiaiDoan_10_DongBoBaoCao_Va_HuongDanDemo/01_HuongDan_ChayUngDung_Va_KichBanDemo.md)).

