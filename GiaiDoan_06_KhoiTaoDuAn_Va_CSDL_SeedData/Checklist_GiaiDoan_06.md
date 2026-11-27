# Checklist Giai đoạn 6: Khởi tạo Dự án Web, Cơ sở dữ liệu 16 Bảng Chuẩn 1NF–3NF & Seed Data Thực tế

*(Cập nhật đồng bộ với Chương 1 $\rightarrow$ Chương 12 trong `BaoCao_DoAn_PTTKHTTT_2026.md`)*

### 6.1. Kịch bản CSDL Vật lý & Khởi tạo Cấu trúc Dự án Web
- [x] Xây dựng kịch bản SQL DDL khởi tạo **16 bảng CSDL chuẩn 1NF–3NF** ([01_Schema_16_Tables_3NF.sql](./01_Schema_16_Tables_3NF.sql)) với đầy đủ `PRIMARY KEY`, `FOREIGN KEY`, `UNIQUE`, `CHECK` (bao gồm `CK_TAILIEU_EXCLUSIVE_ARC` cho `TAILIEU_BAIHOC` và `CK_TUVAN_IT_NHAT_1_KENH` cho `DANGKY_TUVAN`).
- [x] Xây dựng kịch bản SQL Seed Data ([02_SeedData_16_Tables.sql](./02_SeedData_16_Tables.sql)) nạp dữ liệu mẫu thực tế cho toàn bộ 16 bảng.
- [x] Khởi tạo ứng dụng Web (`webapp/`) sử dụng **React 18 + TypeScript + Vite + Tailwind CSS + Lucide Icons**.
- [x] Định nghĩa Schema TypeScript 16 bảng chuẩn 1NF–3NF ([database.ts](../webapp/src/types/database.ts)).
- [x] Xây dựng kho lưu trữ bền vững `LocalStorage` kèm nút `Reset Seed Data` ([dbStore.ts](../webapp/src/data/dbStore.ts)).

### 6.2. Bộ Dữ liệu mẫu (Seed Data) bám sát 16 bảng & 07 biểu mẫu (`BM-01` $\rightarrow$ `BM-07`)
- [x] **04 nhóm tài khoản cho 04 vai trò (`NGUOIDUNG`, `NHANVIEN_GIAOVU`, `GIANGVIEN`, `HOCVIEN`):**
  - Giáo vụ: Cô Trần Thị Mai (`NV01`), Cô Phạm Ngọc Lan (`NV02`).
  - Giảng viên: ThS. Nguyễn Văn Hùng (`GV001` – `TIENG_ANH`), Cô Lê Thị Thanh Thảo (`GV002` – `TIENG_ANH`), ThS. Trần Minh Tuấn (`GV003` – `TIN_HOC`).
  - Học viên: Phan Lưu Kim Anh (`HV001` / `DH52300071`), Nguyễn Hữu Bảo (`HV002` / `DH52302430`), Lê Hoàng Nam (`HV015`), Nguyễn Thị Thanh Hà (`HV016`).
  - Quản trị viên: `admin` (`ND-ADMIN`).
- [x] **02 Khóa học (`KHOAHOC`) & 03 Giai đoạn / Lộ trình (`GIAIDOAN_LOTRINH` – `BM-02` Phần A):**
  - `KH-ENG`: `GD-ENG-450` (24 buổi) & `GD-ENG-650` (30 buổi) thuộc loại `GIAI_DOAN`.
  - `KH-THCB`: `LT-THCB` (18 buổi) thuộc loại `LO_TRINH_CHUAN`.
- [x] **Khung Bài học (`KHUNG_BAIHOC`), Buổi học Lớp (`BAIHOC_LOP`) & Kho Tài liệu đa file (`TAILIEU_BAIHOC` – `BM-02` Phần B):**
  - Đính kèm nhiều tệp trên cùng 1 buổi học (`.mp3` + `.pdf` cho TOEIC; `.pptx` + `.xlsx` cho Tin học).
- [x] **Phòng học cố định (`PHONGHOC`), Ca học cố định (`CAHOC`) & Lớp học cố định (`LOPHOC` – `BM-03`, `BM-04`):**
  - `P101`, `P102` (`PHONG_LT`, 25 chỗ); `PM201`, `PM202` (`PHONG_MAY`, 25 máy).
  - `LOP-ENG-01` (`25/25` – `Đang học`), `LOP-ENG-02` (`18/25` – `Đang tuyển sinh`), `LOP-THVP-01` (`22/25` – `Đang học`).
- [x] **Phiếu Ghi danh (`GHIDANH` – `BM-05`), Phiếu Tư vấn Khách Web (`DANGKY_TUVAN` – `BM-01`), Bài tập (`BAITAP`) & Bài nộp (`BAINOP_HV` – `BM-06`, `BM-07`).**
