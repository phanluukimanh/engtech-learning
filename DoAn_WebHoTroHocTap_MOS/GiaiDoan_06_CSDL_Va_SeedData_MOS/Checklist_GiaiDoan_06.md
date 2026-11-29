# CHECKLIST GIAI ĐOẠN 6: KHỞI TẠO CƠ SỞ DỮ LIỆU MYSQL 10 BẢNG & SEED DATA CHUẨN MOS

* **Đề tài:** **Xây dựng Website Hỗ trợ Học tập Tin học Văn phòng Chuẩn MOS**
* **Trạng thái Giai đoạn 6:** ✅ **ĐÃ HOÀN THÀNH – CHỜ SINH VIÊN DUYỆT ĐỂ SANG GIAI ĐOẠN 7**

---

## Các tệp sản phẩm trong Giai đoạn 6:
1. [01_Schema_10_Tables_3NF.sql](./01_Schema_10_Tables_3NF.sql): Kịch bản SQL DDL khởi tạo cơ sở dữ liệu `web_hotro_hoctap_mos` gồm đúng **10 bảng chuẩn 3NF** (`NGUOIDUNG`, `GIANGVIEN`, `HOCVIEN`, `KHOAHOC`, `LOPHOC`, `GHIDANH`, `BAIHOC_LOP`, `TAILIEU_BAIHOC`, `BAITAP`, `BAINOP_HV`) với đầy đủ khóa chính, khóa ngoại và ràng buộc `CHECK`.
2. [02_SeedData_10_Tables_MOS.sql](./02_SeedData_10_Tables_MOS.sql): Bộ dữ liệu mẫu thực tế cho 03 môn học chuẩn MOS (`MOS-WORD`, `MOS-EXCEL`, `MOS-PPT`), các lớp thực hành MOS, buổi học chuyên đề, tập tin thực hành `.xlsx`/`.pptx`/`.mp3` và bài nộp đã chấm điểm thang `10` kèm nhận xét theo từng Task.
