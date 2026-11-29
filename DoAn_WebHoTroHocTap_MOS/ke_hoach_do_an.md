# KẾ HOẠCH TỔNG THỂ 10 GIAI ĐOẠN XÂY DỰNG ĐỒ ÁN (ĐỀ TÀI MỚI ĐÃ THU GỌN)

* **Tên đề tài:** **XÂY DỰNG WEBSITE HỖ TRỢ HỌC TẬP TIN HỌC VĂN PHÒNG CHUẨN MOS**
* **Giảng viên hướng dẫn:** Thạc sĩ Trịnh Thanh Duy
* **Sinh viên thực hiện:** Phan Lưu Kim Anh – MSSV: `DH52300071`
* **Cơ sở dữ liệu:** **10 bảng chuẩn 1NF–3NF** trên MySQL (`WampServer / phpMyAdmin`)
* **Phạm vi cốt lõi:** **03 Tác nhân (`Học viên`, `Giảng viên`, `Quản trị viên`)** – **03 Nhóm / 09 Chức năng (`FR1.1` $\rightarrow$ `FR3.3`)** – **04 Biểu mẫu thực tế (`BM-01` $\rightarrow$ `BM-04`)**

> **Quy tắc thực hiện:**
> * Nghiên cứu và hoàn thiện lần lượt từng giai đoạn từ **Giai đoạn 1** đến **Giai đoạn 10**.
> * Mỗi giai đoạn hoàn thành phải được sinh viên **duyệt** rồi mới chuyển sang giai đoạn kế tiếp.
> * Sau khi hoàn tất cả 10 giai đoạn, tổng hợp lại thành bài báo cáo hoàn chỉnh theo đúng khung sườn chuẩn (Chương 1 $\rightarrow$ Chương 8).

---

## GIAI ĐOẠN 1: KHẢO SÁT HIỆN TRẠNG, XÁC ĐỊNH MỤC TIÊU & PHẠM VI HỆ THỐNG (CHƯƠNG 1) – [ĐÃ DUYỆT]
*(Thư mục: `GiaiDoan_01_KhaoSat_Va_TongQuan_Chuong1/`)*

- [x] **1.1. Khảo sát nghiệp vụ thực tế (Bước 1 & Bước 2 – 4 phương pháp thu thập thông tin):**
  - [x] Xác định đặc thù 03 môn học chuẩn MOS (`MOS Word`, `MOS Excel`, `MOS PowerPoint` trên bộ Microsoft Office 2019/365) học theo mô hình *Project & Task thực hành trên file mẫu*.
  - [x] Chuẩn hóa **03 tác nhân trực tiếp (`Actors`)**: `1. Học viên`, `2. Giảng viên`, `3. Quản trị viên` (cùng đối tượng liên quan bên ngoài: Ban Quản lý / Đơn vị khảo thí MOS IIG).
  - [x] Phân tích **04 biểu mẫu thực tế (`BM-01` $\rightarrow$ `BM-04`)**:
    * `BM-01`: Danh mục Môn học MOS, Khung bài học & Danh sách Lớp học.
    * `BM-02`: Sổ Điểm danh Chuyên cần & Tiến độ Buổi học của Lớp.
    * `BM-03`: Phiếu Giao Bài tập Thực hành MOS & Nhận xét – Chấm điểm theo Task.
    * `BM-04`: Bảng Tổng hợp Chuyên cần & Kết quả Rèn luyện Lớp học MOS.
- [x] **1.2. Biên soạn chính thức Chương 1. Tổng quan bài toán (`02_Chuong1_TongQuanBaiToan.md`):**
  - [x] `1.1. Giới thiệu bài toán`
  - [x] `1.2. Hiện trạng và vấn đề cần giải quyết`
  - [x] `1.3. Mục tiêu của hệ thống`
  - [x] `1.4. Phạm vi` *(nêu rõ phạm vi thực hiện và giới hạn ngoài phạm vi: không bán khóa học/thu học phí, không tư vấn tuyển sinh/xếp phòng ca phức tạp, không thi cấp chứng chỉ nội bộ)*
  - [x] `1.5. Đối tượng sử dụng` (`Bảng 1-1: Đối tượng sử dụng hệ thống và đối tượng liên quan`)

---

## GIAI ĐOẠN 2: PHÂN TÍCH YÊU CẦU HỆ THỐNG & CÁC HỆ THỐNG TƯƠNG TỰ (CHƯƠNG 2 & CHƯƠNG 3) – [ĐÃ DUYỆT]
*(Thư mục: `GiaiDoan_02_PhanTichYeuCau_Chuong2_3/`)*

- [x] `2.1. Các tác nhân và vai trò (Actors)` (`Bảng 2-1` – 03 Actors).
- [x] `2.2. Yêu cầu chức năng (Functional Requirements)` (`Bảng 2-2` – 03 nhóm, **09 yêu cầu chức năng `FR1.1` $\rightarrow$ `FR3.3`**, mỗi chức năng đặc tả chi tiết 4–5 câu đủ 5 yếu tố: đối tượng, nhiệm vụ, đầu vào, cách thực hiện, đầu ra).
- [x] `2.3. Yêu cầu phi chức năng (Non-Functional Requirements)` (`Bảng 2-3` – 05 nhóm tiêu chuẩn `NFR-01` $\rightarrow$ `NFR-05`).
- [x] `2.4. Quy tắc nghiệp vụ (Business Rules)` (`Bảng 2-4` – **06 quy tắc nghiệp vụ cốt lõi `BR01` $\rightarrow$ `BR06`**).
- [x] `2.5. Bảng tổng hợp phần phân tích yêu cầu` (`Bảng 2-5` ánh xạ `FR` – `Actor` – `BR`).
- [x] `Chương 3. Các hệ thống tương tự` (Khảo sát Google Classroom & CyberSoft LMS).

---

## GIAI ĐOẠN 3: THIẾT KẾ GIẢI PHÁP ĐỀ XUẤT & MÔ HÌNH TỔNG QUÁT (CHƯƠNG 4) – [ĐÃ DUYỆT]
*(Thư mục: `GiaiDoan_03_ThietKeGiaiPhap_Chuong4/`)*

- [x] `4.1. Kiến trúc tổng thể` (`Hình 4-1` & mô tả 03 Module nghiệp vụ `M1`, `M2`, `M3`).
- [x] `4.2. Giải pháp công nghệ` (`Bảng 4-1`: ReactJS + Tailwind CSS, Node.js + Express REST API, MySQL, File Storage).
- [x] `4.3. Sơ đồ chức năng (BPC / BFD)` (`Hình 4-2` – Cây phân cấp 03 nhóm, 09 chức năng).
- [x] `4.4. Sơ đồ Use-case tổng quát` (`Hình 4-3` – 03 Actors tương tác với các Use Case tổng quát).

---

## GIAI ĐOẠN 4: PHÂN TÍCH & THIẾT KẾ THÀNH PHẦN DỮ LIỆU 10 BẢNG CHUẨN 3NF (CHƯƠNG 5) – [ĐÃ DUYỆT]
*(Thư mục: `GiaiDoan_04_ThietKeCSDL_10Bang_Chuong5/`)*

- [x] Thiết kế sơ đồ ERD và lược đồ quan hệ **10 bảng chuẩn 1NF–3NF**:
  `1. NGUOIDUNG`, `2. GIANGVIEN`, `3. HOCVIEN`, `4. KHOAHOC` *(03 môn MOS)*, `5. LOPHOC`, `6. GHIDANH`, `7. BAIHOC_LOP` *(gồm điểm danh buổi học)*, `8. TAILIEU_BAIHOC`, `9. BAITAP`, `10. BAINOP_HV`.
- [x] Lập bảng đặc tả chi tiết từng bảng dữ liệu vật lý (`Thuộc tính | Kiểu | K | U | M | F | Diễn giải`) và mã SQL vẽ ERD trên Draw.io.

---

## GIAI ĐOẠN 5: THIẾT KẾ CHI TIẾT CÁC CHỨC NĂNG TRỌNG TÂM & GIAO DIỆN (CHƯƠNG 6, 7, 8) – [ĐÃ DUYỆT]
*(Thư mục: `GiaiDoan_05_ThietKeChiTiet_Chuong6_7_8/`)*

- [x] **Chương 6 – Thiết kế Chức năng Trọng tâm 1: Quản lý Lớp học MOS, Buổi học – Điểm danh & Đăng tải Học liệu thực hành:**
  `6.1` Sơ đồ chức năng, `6.2` Sơ đồ Use Case chi tiết + Bảng kịch bản đặc tả, `6.3` Sơ đồ dữ liệu, `6.4` Sơ đồ tuần tự.
- [x] **Chương 7 – Thiết kế Chức năng Trọng tâm 2: Giao Bài tập Thực hành MOS, Nộp bài trực tuyến & Chấm điểm – Nhận xét:**
  `7.1` Sơ đồ chức năng, `7.2` Sơ đồ Use Case chi tiết + Bảng kịch bản đặc tả, `7.3` Sơ đồ dữ liệu, `7.4` Sơ đồ tuần tự.
- [x] **Chương 8 – Thành phần Giao diện:** Thiết kế màn hình cho 03 vai trò (`Quản trị viên`, `Giảng viên`, `Học viên`).

---

## GIAI ĐOẠN 6: KHỞI TẠO CƠ SỞ DỮ LIỆU MYSQL 10 BẢNG & SEED DATA CHUẨN MOS – [ĐÃ DUYỆT]
*(Thư mục: `GiaiDoan_06_CSDL_Va_SeedData_MOS/`)*

- [x] Viết kịch bản SQL DDL (`01_Schema_10_Tables_3NF.sql`) & Seed Data (`02_SeedData_10_Tables_MOS.sql`) chuẩn cho 03 môn: **MOS Word 2019/365**, **MOS Excel 2019/365**, **MOS PowerPoint 2019/365** kèm các tệp thực hành mẫu thật (`.docx`, `.xlsx`, `.pptx`, `.pdf`, `.mp3`).

---

## GIAI ĐOẠN 7: LẬP TRÌNH XỬ LÝ NGHIỆP VỤ 09 CHỨC NĂNG & 06 QUY TẮC (`BR01`–`BR06`) – [ĐÃ DUYỆT]
*(Thư mục: `GiaiDoan_07_XuLyNghiepVu_Backend_Services/`)*

- [x] Chuẩn hóa và giải thích chi tiết logic xử lý trong code (`server/src/index.js` & `client/src/services/`) cho đúng 09 chức năng (`FR1.1` $\rightarrow$ `FR3.3`) và 06 quy tắc nghiệp vụ (`BR01` $\rightarrow$ `BR06`) của hệ thống Hỗ trợ Học tập Tin học Văn phòng Chuẩn MOS.

---

## GIAI ĐOẠN 8: TINH GỌN GIAO DIỆN WEB 03 VAI TRÒ (`QUẢN TRỊ` – `GIẢNG VIÊN` – `HỌC VIÊN`) – [ĐÃ DUYỆT]
*(Thư mục: `GiaiDoan_08_GiaoDienWeb_3VaiTro/`)*

- [x] Đặc tả cây Menu điều hướng 03 vai trò, 06 màn hình nhập liệu (`Input F1` $\rightarrow$ `F6`), 04 màn hình kết xuất (`Output R1` $\rightarrow$ `R4` khớp `BM-01` $\rightarrow$ `BM-04`) và khung Wireframe chuẩn bị cho Figma xoay quanh thực hành MOS Word/Excel/PowerPoint.

---

## GIAI ĐOẠN 9: KIỂM THỬ NGHIỆP VỤ (TEST CASES) & ĐỐI CHIẾU `BR01`–`BR06` – [ĐÃ DUYỆT]
*(Thư mục: `GiaiDoan_09_KiemThu_TestCases/`)*

- [x] Xây dựng bộ 12 Test Cases (`TC_01` $\rightarrow$ `TC_12`), bảng tổng hợp kết quả (`12/12 Pass`) và bảng xử lý 04 trường hợp ngoại lệ (`EL_01` $\rightarrow$ `EL_04`) kiểm chứng đầy đủ 09 chức năng và 06 quy tắc nghiệp vụ.

---

## GIAI ĐOẠN 10: TỔNG HỢP BÁO CÁO HOÀN CHỈNH THEO KHUNG SƯỜN CHUẨN, SƠ ĐỒ DRAW.IO & THIẾT KẾ FIGMA – [ĐÃ HOÀN THÀNH 100%]
*(Thư mục: `GiaiDoan_10_TongHopBaoCao_Va_Deploy/`)*

- [x] Xuất bản báo cáo hoàn chỉnh theo đúng khung sườn Chương 1 $\rightarrow$ Chương 8 ([BaoCao_DoAn_WebHoTroHocTap_MOS_2026.md](./BaoCao_DoAn_WebHoTroHocTap_MOS_2026.md)).
- [x] Tạo bộ code vẽ Draw.io mới chuẩn 03 Actor – 09 Chức năng – 10 Bảng ([SourceCode_Ve_DrawIO_MOS_10Bang.md](./SourceCode_Ve_DrawIO_MOS_10Bang.md)).
- [x] Tạo tệp thiết kế giao diện Vector `.svg` kéo – thả trực tiếp vào **Figma** ([ThietKe_Figma_3ManHinh_MOS.svg](./ThietKe_Figma_3ManHinh_MOS.svg)).
