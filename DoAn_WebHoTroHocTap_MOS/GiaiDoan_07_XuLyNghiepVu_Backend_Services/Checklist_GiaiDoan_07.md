# CHECKLIST GIAI ĐOẠN 7: LẬP TRÌNH XỬ LÝ NGHIỆP VỤ 09 CHỨC NĂNG & 06 QUY TẮC (`BR01`–`BR06`)

* **Đề tài:** **Xây dựng Website Hỗ trợ Học tập Tin học Văn phòng Chuẩn MOS**
* **Trạng thái Giai đoạn 7:** ✅ **ĐÃ HOÀN THÀNH – CHỜ SINH VIÊN DUYỆT ĐỂ SANG GIAI ĐOẠN 8**

---

## Các hạng mục đã hoàn thành trong [01_GiaiThich_Code_Va_XuLy_9ChucNang.md](./01_GiaiThich_Code_Va_XuLy_9ChucNang.md):
- [x] **Nhóm 1 (`M1`):**
  * `FR1.1`: Quản lý 03 môn học MOS & Bài học khung (kiểm tra trùng mã, khóa mềm `BR01`).
  * `FR1.2`: Quản lý Lớp học MOS & Xếp Học viên vào lớp (kiểm tra `siso_hientai < siso_toida`, chống trùng học viên trong cùng lớp `BR03`, tự sinh buổi học `BR04`).
  * `FR1.3`: Đăng nhập xác thực `SHA-256`, đổi mật khẩu và phân quyền/khóa mềm tài khoản 03 vai trò (`BR01`, `BR02`).
- [x] **Nhóm 2 (`M2`):**
  * `FR2.1`: Quản lý Buổi học & Đăng tải Học liệu thực hành (`.docx`, `.xlsx`, `.pptx`, `.pdf`, `.mp3` $\le 25\text{MB}$ – `BR05`).
  * `FR2.2`: Ghi nhận Điểm danh chuyên cần theo buổi học ($\le$ `UTC+7`, tích sẵn *Có mặt*, cảnh báo vắng $> 20\%$ – `BR04`).
  * `FR2.3`: Xem lịch buổi học, phát trực tiếp Audio `.mp3` và tải tập tin thực hành mẫu (`BR02`, `BR04`).
- [x] **Nhóm 3 (`M3`):**
  * `FR3.1`: Giao Bài tập thực hành MOS theo buổi học (`hannop >= ngaygiao`, chặn xóa khi đã có bài nộp – `BR01`, `BR05`).
  * `FR3.2`: Nộp Bài tập thực hành trực tuyến ($\le 10\text{MB}$, phân loại `Đúng hạn` / `Trễ hạn`, nộp đè khi chưa chấm – `BR05`, `BR06`).
  * `FR3.3`: Chấm điểm (`0–10`), nhận xét sửa bài, khóa nộp đè và thống kê kết quả học tập theo lớp (`BR04`, `BR06`).
