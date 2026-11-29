# CHECKLIST GIAI ĐOẠN 4: PHÂN TÍCH & THIẾT KẾ THÀNH PHẦN DỮ LIỆU 10 BẢNG CHUẨN 3NF (CHƯƠNG 5)

* **Đề tài:** **Xây dựng Website Hỗ trợ Học tập Tin học Văn phòng Chuẩn MOS**
* **Trạng thái Giai đoạn 4:** ✅ **ĐÃ HOÀN THÀNH – CHỜ SINH VIÊN DUYỆT ĐỂ SANG GIAI ĐOẠN 5**

---

## Các hạng mục đã hoàn thành trong [01_Chuong5_ThanhPhanDuLieu.md](./01_Chuong5_ThanhPhanDuLieu.md):
- [x] **5.1. Mô hình thực thể kết hợp (ERD – Mức Quan niệm):**
  * Chuẩn hóa đúng **10 thực thể cốt lõi** (loại bỏ hoàn toàn 6 bảng dư thừa của đề tài cũ là `GIAIDOAN_LOTRINH`, `KHUNG_BAIHOC`, `PHONGHOC`, `CAHOC`, `NHANVIEN_GIAOVU`, `DANGKY_TUVAN`).
  * `Bảng 5-1`: Tổng hợp 10 mối kết hợp và bản số.
  * `Hình 5-1`: Sơ đồ ERD mức quan niệm.
- [x] **5.2. Mô hình dữ liệu mức luận lý / quan hệ:**
  * 10 lược đồ quan hệ đạt chuẩn `3NF` chỉ rõ Khóa chính (`PK`) và Khóa ngoại (`FK`).
- [x] **5.3. Bảng mô tả chi tiết 10 thực thể vật lý trên MySQL:**
  * Đầy đủ 10 bảng từ `1. NGUOIDUNG` đến `10. BAINOP_HV` theo đúng mẫu bảng chuẩn Khoa CNTT – STU (`Thuộc tính | Kiểu dữ liệu | K | U | M | F | Diễn giải`).
- [x] **5.4. Mã SQL chuẩn 10 bảng cho Draw.io:**
  * Cung cấp sẵn khối lệnh `CREATE TABLE` 10 bảng để dán trực tiếp vào Draw.io (`Arrange -> Insert -> Advanced -> SQL...`).
