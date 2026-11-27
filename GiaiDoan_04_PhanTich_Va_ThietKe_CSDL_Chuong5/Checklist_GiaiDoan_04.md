# Checklist Giai đoạn 4: Phân tích & Thiết kế Cơ sở dữ liệu (Chương 5)

- [x] **5.1 Mô hình thực thể kết hợp (ERD – Mức Quan niệm)**
  - [x] Xác định đầy đủ **16 tập thực thể** chuẩn 1NF–3NF xoay quanh `LOPHOC` (`KHOAHOC`, `GIAIDOAN_LOTRINH`, `KHUNG_BAIHOC`, `BAIHOC_LOP`, `TAILIEU_BAIHOC`, `NGUOIDUNG`,...).
  - [x] Đảo chiều khóa ngoại `mand -> NGUOIDUNG(mand)` tại `GIANGVIEN`, `NHANVIEN_GIAOVU`, `HOCVIEN` để toàn bộ ERD dùng FK thực thụ.
  - [x] Vẽ sơ đồ ERD mức quan niệm bằng Mermaid (`Hình 5-1`).
- [x] **5.2 Mô hình dữ liệu quan hệ (Mức Logic)**
  - [x] Chuẩn hóa **16 lược đồ quan hệ chuẩn 1NF – 3NF** (loại bỏ `makhoahoc` thừa ở `LOPHOC` và `malop` thừa ở `BAITAP`, tách `TAILIEU_BAIHOC` cho đính kèm nhiều file).
- [x] **5.3 Mô hình cơ sở dữ liệu vật lý (Mức Vật lý)**
  - [x] Đặc tả chi tiết 16 bảng dữ liệu vật lý (`Bảng 5-2` $\rightarrow$ `Bảng 5-17`).
  - [x] Chuẩn hóa `DANGKY_TUVAN` thuần khách tìm hiểu khóa học (ít nhất 1 kênh `SĐT`/`Email`/`Facebook-Zalo`, có `ghichu_tuvan` và `mahv_chuyendoi`).
  - [x] Bổ sung quy tắc vòng đời `LOPHOC` / `GHIDANH`, cho phép nộp lại `BAINOP_HV` trước khi GV nhận xét, tính động `Quá hạn`.
  - [x] Tổng hợp 08 nhóm ràng buộc toàn vẹn (`RB01` $\rightarrow$ `RB08`) tại `Bảng 5-18`.
- [x] **Đồng bộ Báo cáo chính & Kế hoạch:** Cập nhật Chương 1–5 và Danh sách các bảng vào `BaoCao_DoAn_PTTKHTTT_2026.md` và `ke_hoach_doan.md`.
