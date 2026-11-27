// =============================================================================
// ENGTECH LEARNING - HỆ THỐNG QUẢN LÝ ĐÀO TẠO & HỖ TRỢ HỌC TẬP
// Tệp: src/pages/ConsultationPage.tsx
// Mô tả: Giao diện Phân hệ 2 (Chức năng 1 - BM-01: Input F2, F3 & Output R1)
//        - Khách truy cập Web để lại TT đăng ký tư vấn (CHECK >= 1 kênh liên hệ)
//        - Nhân viên Giáo vụ liên hệ qua Zalo/Facebook/SĐT/Email, ghi chú & chuyển đổi 1 chạm sang HOCVIEN
// =============================================================================

import React, { useState } from 'react';
import {
  MessageSquarePlus,
  PhoneCall,
  UserPlus,
  CheckCircle2,
  Clock,
  AlertCircle,
  Search,
  Send,
  Trash2,
  ArrowRight,
} from 'lucide-react';
import {
  DangKyTuVan,
  DatabaseSchema16Tables,
  KenhLienLac,
  TrangThaiTuVan,
  VaiTroNguoiDung,
} from '../types/database';
import {
  convertConsultationToStudent,
  filterConsultations,
  markConsultationContacted,
  submitConsultationRequest,
} from '../services/consultationService';

interface Props {
  db: DatabaseSchema16Tables;
  updateDb: (updater: (prev: DatabaseSchema16Tables) => DatabaseSchema16Tables) => void;
  role: VaiTroNguoiDung;
  currentGiaoVuCode?: string;
  onGoToEnrollStudent?: (mahv: string) => void;
}

export default function ConsultationPage({
  db,
  updateDb,
  role,
  currentGiaoVuCode = 'NV01',
  onGoToEnrollStudent,
}: Props) {
  // Form F2: Khách truy cập Web gửi phiếu đăng ký tư vấn
  const [hoten, setHoten] = useState('');
  const [sodienthoai, setSodienthoai] = useState('');
  const [email, setEmail] = useState('');
  const [facebookZalo, setFacebookZalo] = useState('');
  const [nhucau, setNhucau] = useState<DangKyTuVan['nhucau']>('Tư vấn lộ trình TOEIC');
  const [makhoahoc, setMakhoahoc] = useState('KH-ENG');
  const [magiaidoan, setMagiaidoan] = useState('GD-ENG-450');
  const [cauhoi, setCauhoi] = useState('');

  // Bộ lọc & Xử lý F3 (Nhân viên Giáo vụ)
  const [filterStatus, setFilterStatus] = useState<TrangThaiTuVan | 'ALL'>('ALL');
  const [filterCourse, setFilterCourse] = useState<string>('ALL');
  const [keyword, setKeyword] = useState('');
  const [selectedPhieu, setSelectedPhieu] = useState<DangKyTuVan | null>(
    db.DANGKY_TUVAN[1] || db.DANGKY_TUVAN[0] || null,
  );
  const [kenhLienLac, setKenhLienLac] = useState<KenhLienLac>('Zalo');
  const [ghichuTuvan, setGhichuTuvan] = useState(
    'Đã liên hệ Zalo tư vấn lộ trình, báo giá học phí và gửi thông tin tài khoản ngân hàng của Trung tâm.',
  );
  const [convertPhone, setConvertPhone] = useState('');
  const [convertEmail, setConvertEmail] = useState('');
  const [convertNgaysinh, setConvertNgaysinh] = useState('2004-05-15');
  const [convertGioitinh, setConvertGioitinh] = useState<'Nam' | 'Nữ'>('Nam');
  const [convertDiachi, setConvertDiachi] = useState('TP. Hồ Chí Minh');
  const [convertMalop, setConvertMalop] = useState(db.LOPHOC[0]?.malop || 'LOP-ENG-01');
  const [paymentConfirmed, setPaymentConfirmed] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error' | 'warning';
    text: string;
  } | null>(null);

  const hasAtLeastOneChannel = Boolean(
    sodienthoai.trim() || email.trim() || facebookZalo.trim(),
  );

  const availableStages = db.GIAIDOAN_LOTRINH.filter((g) => g.makhoahoc === makhoahoc);
  const filteredList = filterConsultations(db, {
    trangthai: filterStatus,
    makhoahoc: filterCourse,
    keyword,
  });

  const handleCourseChange = (newCourse: string) => {
    setMakhoahoc(newCourse);
    const firstStage = db.GIAIDOAN_LOTRINH.find((g) => g.makhoahoc === newCourse);
    setMagiaidoan(firstStage?.magiaidoan || '');
  };

  const handleWebSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { nextDb, result } = submitConsultationRequest(db, {
      hoten,
      sodienthoai,
      email,
      facebook_zalo: facebookZalo,
      nhucau,
      makhoahoc_quantam: makhoahoc,
      magiaidoan_quantam: magiaidoan || null,
      noidung_cauhoi: cauhoi,
    });
    if (!result.success) {
      setFeedback({ type: 'error', text: result.message });
      return;
    }
    updateDb(() => nextDb);
    setFeedback({ type: 'success', text: result.message });
    if (result.data) setSelectedPhieu(result.data);
    setHoten('');
    setSodienthoai('');
    setEmail('');
    setFacebookZalo('');
    setCauhoi('');
  };

  const handleMarkContacted = () => {
    if (!selectedPhieu) return;
    const { nextDb, result } = markConsultationContacted(db, {
      maphieu: selectedPhieu.maphieu,
      manv_giaovu: currentGiaoVuCode,
      kenh_lienlac: kenhLienLac,
      ghichu_tuvan: ghichuTuvan,
    });
    if (!result.success) {
      setFeedback({ type: 'error', text: result.message });
      return;
    }
    updateDb(() => nextDb);
    if (result.data) setSelectedPhieu(result.data);
    setFeedback({ type: 'success', text: result.message });
  };

  const handleConvertStudent = () => {
    if (!selectedPhieu) return;
    if (!paymentConfirmed) {
      setFeedback({
        type: 'error',
        text: 'Vui lòng tích xác nhận Học viên đã hoàn tất chuyển khoản học phí trước khi tạo tài khoản và xếp lớp.',
      });
      return;
    }
    const phoneToUse = convertPhone.trim() || selectedPhieu.sodienthoai || '';
    const emailToUse = convertEmail.trim() || selectedPhieu.email || '';
    const { nextDb, result } = convertConsultationToStudent(db, {
      maphieu: selectedPhieu.maphieu,
      sodienthoai: phoneToUse,
      email: emailToUse,
      malop: convertMalop,
      manv_giaovu: currentGiaoVuCode,
      ngaysinh: convertNgaysinh,
      gioitinh: convertGioitinh,
      diachi: convertDiachi,
    });
    if (!result.success) {
      setFeedback({ type: 'error', text: result.message });
      return;
    }
    updateDb(() => nextDb);
    const updatedPhieu = nextDb.DANGKY_TUVAN.find((p) => p.maphieu === selectedPhieu.maphieu);
    if (updatedPhieu) setSelectedPhieu(updatedPhieu);
    setFeedback({
      type: result.warning ? 'warning' : 'success',
      text: result.warning ? `${result.message} | ${result.warning}` : result.message,
    });
  };

  return (
    <div className="space-y-6">
      {/* Thông báo phản hồi nghiệp vụ */}
      {feedback && (
        <div
          className={`p-3.5 rounded-lg border flex items-start gap-2.5 text-xs font-medium ${
            feedback.type === 'success'
              ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
              : feedback.type === 'warning'
                ? 'bg-amber-50 border-amber-300 text-amber-900'
                : 'bg-rose-50 border-rose-300 text-rose-900'
          }`}
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <div className="flex-1">{feedback.text}</div>
          <button
            onClick={() => setFeedback(null)}
            className="text-xs underline opacity-75 hover:opacity-100"
          >
            Đóng
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* CỘT TRÁI (5 CỘT): TIẾP NHẬN PHIẾU ĐĂNG KÝ TƯ VẤN */}
        <div className="lg:col-span-5 bg-white rounded-xl shadow-sm border border-[#DAAD86]/60 p-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
            <div className="flex items-center gap-2">
              <MessageSquarePlus className="w-5 h-5 text-[#8D8741]" />
              <div>
                <h2 className="text-sm font-bold text-[#4a4620]">
                  Tạo Phiếu Đăng ký Tư vấn Khóa học
                </h2>
                <p className="text-xs text-slate-500">
                  Ghi nhận thông tin khách hàng liên hệ tìm hiểu khóa học
                </p>
              </div>
            </div>
            {hasAtLeastOneChannel && (
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full border bg-emerald-50 text-emerald-700 border-emerald-200">
                ✓ Đã có kênh liên hệ
              </span>
            )}
          </div>

          <form onSubmit={handleWebSubmit} className="space-y-3 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Họ và tên khách hàng <span className="text-rose-600">*</span>
              </label>
              <input
                type="text"
                value={hoten}
                onChange={(e) => setHoten(e.target.value)}
                placeholder="VD: Nguyễn Minh Khôi"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:outline-none focus:border-indigo-600"
              />
            </div>

            <div className="p-3 rounded-lg bg-[#FBEEC1]/50 border border-[#DAAD86]/50 space-y-2.5">
              <div className="text-[11px] font-semibold text-[#4a4620]">
                Nhập ít nhất 01 trong 03 kênh liên hệ dưới đây:
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-slate-600 mb-1">1. Số điện thoại</label>
                  <input
                    type="text"
                    value={sodienthoai}
                    onChange={(e) => setSodienthoai(e.target.value)}
                    placeholder="VD: 0909123456"
                    className="w-full rounded border border-slate-300 px-2.5 py-1.5 bg-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 mb-1">2. Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="VD: khoi.nm@gmail.com"
                    className="w-full rounded border border-slate-300 px-2.5 py-1.5 bg-white"
                  />
                </div>
              </div>
              <div>
                <label className="block text-slate-600 mb-1">
                  3. Link Facebook hoặc Số Zalo
                </label>
                <input
                  type="text"
                  value={facebookZalo}
                  onChange={(e) => setFacebookZalo(e.target.value)}
                  placeholder="VD: Zalo 0909123456 hoặc fb.com/minhkhoi"
                  className="w-full rounded border border-slate-300 px-2.5 py-1.5 bg-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Nhu cầu tư vấn</label>
                <select
                  value={nhucau}
                  onChange={(e) => setNhucau(e.target.value as DangKyTuVan['nhucau'])}
                  className="w-full rounded-lg border border-slate-300 px-2.5 py-2 bg-white"
                >
                  <option value="Tư vấn lộ trình TOEIC">Tư vấn lộ trình TOEIC</option>
                  <option value="Tư vấn Tin học VP">Tư vấn Tin học VP</option>
                  <option value="Tìm hiểu khóa học">Tìm hiểu khóa học</option>
                  <option value="Hỏi lịch khai giảng">Hỏi lịch khai giảng</option>
                </select>
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Chọn Khóa học (02 Khóa)
                </label>
                <select
                  value={makhoahoc}
                  onChange={(e) => handleCourseChange(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-2.5 py-2 bg-white"
                >
                  {db.KHOAHOC.map((k) => (
                    <option key={k.makhoahoc} value={k.makhoahoc}>
                      {k.makhoahoc} – {k.tenkhoahoc}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Giai đoạn TOEIC / Lộ trình Tin học quan tâm
              </label>
              <select
                value={magiaidoan}
                onChange={(e) => setMagiaidoan(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-2.5 py-2 bg-white"
              >
                {availableStages.map((g) => (
                  <option key={g.magiaidoan} value={g.magiaidoan}>
                    {g.tenlotrinh} ({g.sobuoi} buổi)
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Nội dung câu hỏi / thời gian mong muốn học
              </label>
              <textarea
                rows={2}
                value={cauhoi}
                onChange={(e) => setCauhoi(e.target.value)}
                placeholder="VD: Mình muốn học ca tối 3-5-7 để thi TOEIC 650+ thì tuần sau có lớp mới không?"
                className="w-full rounded-lg border border-slate-300 px-3 py-2"
              />
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-1.5 bg-[#8D8741] hover:bg-[#757033] text-white font-semibold py-2.5 px-4 rounded-lg shadow-sm"
            >
              <Send className="w-3.5 h-3.5" /> Lưu Phiếu Đăng ký Tư vấn
            </button>
          </form>
        </div>

        {/* CỘT PHẢI (7 CỘT): HỘP THƯ GIÁO VỤ LIÊN LẠC & CHUYỂN ĐỔI HỌC VIÊN */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-white rounded-xl shadow-sm border border-[#DAAD86]/60 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <PhoneCall className="w-5 h-5 text-[#659DBD]" />
                <div>
                  <h2 className="text-sm font-bold text-[#4a4620]">
                    Danh sách Phiếu Đăng ký Tư vấn &amp; Liên hệ Khách hàng
                  </h2>
                  <p className="text-xs text-slate-500">
                    Lọc phiếu Chờ liên lạc, ghi nhận kết quả tư vấn qua Zalo/FB/SĐT/Email &amp; Chuyển đổi Học viên
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value as TrangThaiTuVan | 'ALL')}
                  className="rounded border border-slate-300 px-2 py-1 bg-white"
                >
                  <option value="ALL">Tất cả trạng thái ({db.DANGKY_TUVAN.length})</option>
                  <option value="Chờ liên lạc">Chờ liên lạc</option>
                  <option value="Đã liên lạc">Đã liên lạc</option>
                </select>
                <select
                  value={filterCourse}
                  onChange={(e) => setFilterCourse(e.target.value)}
                  className="rounded border border-slate-300 px-2 py-1 bg-white"
                >
                  <option value="ALL">Tất cả khóa học</option>
                  {db.KHOAHOC.map((k) => (
                    <option key={k.makhoahoc} value={k.makhoahoc}>
                      {k.makhoahoc}
                    </option>
                  ))}
                </select>
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2 top-1.5" />
                  <input
                    type="text"
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    placeholder="Tìm tên, SĐT, mã..."
                    className="rounded border border-slate-300 pl-7 pr-2 py-1 text-xs"
                  />
                </div>
              </div>
            </div>

            {/* Danh sách bảng BM-01 */}
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="bg-slate-100 text-slate-700 border-b border-slate-200">
                    <th className="py-2 px-2.5">Mã phiếu</th>
                    <th className="py-2 px-2.5">Khách hàng & Kênh liên hệ</th>
                    <th className="py-2 px-2.5">Khóa / Giai đoạn</th>
                    <th className="py-2 px-2.5">Trạng thái</th>
                    <th className="py-2 px-2.5">Kênh đã gọi & HV</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {filteredList.map((item) => {
                    const isSelected = selectedPhieu?.maphieu === item.maphieu;
                    return (
                      <tr
                        key={item.maphieu}
                        onClick={() => {
                          setSelectedPhieu(item);
                          setPaymentConfirmed(false);
                        }}
                        className={`cursor-pointer transition ${
                          isSelected ? 'bg-indigo-50/80' : 'hover:bg-slate-50'
                        }`}
                      >
                        <td className="py-2.5 px-2.5 font-bold text-indigo-950">
                          {item.maphieu}
                          <div className="text-[10px] font-normal text-slate-500">
                            {item.ngaygui.slice(0, 16)}
                          </div>
                        </td>
                        <td className="py-2.5 px-2.5">
                          <div className="font-semibold text-slate-900">{item.hoten}</div>
                          <div className="text-[11px] text-slate-600">
                            {[
                              item.sodienthoai ? `SĐT: ${item.sodienthoai}` : null,
                              item.email ? `Email: ${item.email}` : null,
                              item.facebook_zalo ? `${item.facebook_zalo}` : null,
                            ]
                              .filter(Boolean)
                              .join(' | ')}
                          </div>
                        </td>
                        <td className="py-2.5 px-2.5">
                          <span className="font-semibold text-indigo-700">
                            {item.makhoahoc_quantam}
                          </span>
                          <div className="text-[11px] text-slate-600">
                            {item.magiaidoan_quantam || 'Chưa chọn giai đoạn'}
                          </div>
                        </td>
                        <td className="py-2.5 px-2.5">
                          {item.trangthai === 'Đã liên lạc' ? (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-100 text-emerald-800">
                              <CheckCircle2 className="w-3 h-3" /> Đã liên lạc
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-100 text-amber-800">
                              <Clock className="w-3 h-3" /> Chờ liên lạc
                            </span>
                          )}
                        </td>
                        <td className="py-2.5 px-2.5">
                          {item.kenh_lienlac ? (
                            <span className="font-medium text-slate-800">
                              Qua {item.kenh_lienlac} ({item.manv_giaovu})
                            </span>
                          ) : (
                            <span className="text-slate-400">Chưa xử lý</span>
                          )}
                          {item.mahv_chuyendoi && (
                            <div className="text-[11px] font-bold text-emerald-700">
                              → Đã chuyển: {item.mahv_chuyendoi}
                            </div>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Chi tiết xử lý phiếu đang chọn */}
          {selectedPhieu && (
            <div className="bg-white rounded-xl shadow-sm border border-[#DAAD86] p-5 text-xs space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div>
                  <span className="text-xs font-bold text-[#8D8741] uppercase">
                    Chi tiết Xử lý Phiếu Tư vấn
                  </span>
                  <h3 className="text-sm font-bold text-[#4a4620]">
                    Phiếu {selectedPhieu.maphieu} – Khách hàng: {selectedPhieu.hoten}
                  </h3>
                </div>
                <span className="text-[11px] bg-[#FBEEC1] px-2.5 py-1 rounded text-[#4a4620] font-semibold">
                  Chức vụ: <strong>{role}</strong>
                </span>
              </div>

              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                <div>
                  <strong>Câu hỏi / Nhu cầu ({selectedPhieu.nhucau}):</strong>{' '}
                  {selectedPhieu.noidung_cauhoi}
                </div>
                <div>
                  <strong>Thông tin liên hệ khách để lại:</strong>{' '}
                  SĐT: <code>{selectedPhieu.sodienthoai || 'Không có'}</code> | Email:{' '}
                  <code>{selectedPhieu.email || 'Không có'}</code> | FB/Zalo:{' '}
                  <code>{selectedPhieu.facebook_zalo || 'Không có'}</code>
                </div>
                <div className="text-[#8D8741] font-semibold pt-0.5">
                  <strong>Biểu phí chuẩn để báo giá qua Zalo:</strong>{' '}
                  {selectedPhieu.magiaidoan_quantam === 'GD-ENG-650'
                    ? '3.500.000đ / khóa 30 buổi (TOEIC 650+)'
                    : selectedPhieu.makhoahoc_quantam === 'KH-THCB'
                      ? '2.200.000đ / khóa 18 buổi (Tin học Văn phòng Chuẩn)'
                      : '2.800.000đ / khóa 24 buổi (TOEIC 450+)'}{' '}
                  • STK Trung tâm: <code>1029384756 – Vietcombank (CTY ENGTECH LEARNING)</code>
                </div>
                {selectedPhieu.ghichu_tuvan && (
                  <div className="text-emerald-800 pt-1">
                    <strong>Ghi chú kết quả tư vấn (ghichu_tuvan):</strong>{' '}
                    {selectedPhieu.ghichu_tuvan}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
                <div className="md:col-span-3">
                  <label className="block font-semibold text-slate-700 mb-1">
                    Kênh Giáo vụ đã liên hệ
                  </label>
                  <select
                    value={kenhLienLac}
                    onChange={(e) => setKenhLienLac(e.target.value as KenhLienLac)}
                    className="w-full rounded border border-slate-300 px-2.5 py-2 bg-white"
                  >
                    <option value="Zalo">Zalo</option>
                    <option value="Facebook">Facebook</option>
                    <option value="SĐT">Số điện thoại (SĐT)</option>
                    <option value="Email">Email</option>
                  </select>
                </div>
                <div className="md:col-span-6">
                  <label className="block font-semibold text-slate-700 mb-1">
                    Ghi chú kết quả tư vấn (ghichu_tuvan)
                  </label>
                  <input
                    type="text"
                    value={ghichuTuvan}
                    onChange={(e) => setGhichuTuvan(e.target.value)}
                    placeholder="Nhập nội dung đã trao đổi với khách..."
                    className="w-full rounded border border-slate-300 px-2.5 py-2"
                  />
                </div>
                <div className="md:col-span-3">
                  <button
                    type="button"
                    onClick={handleMarkContacted}
                    className="w-full flex items-center justify-center gap-1 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2 px-3 rounded"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" /> Cập nhật Đã liên lạc
                  </button>
                </div>
              </div>

              {/* Giai đoạn 2: Sau khi khách đồng ý mua & chuyển khoản -> Cung cấp Email & thông tin để Trung tâm tạo tài khoản */}
              <div className="pt-3 border-t border-slate-200 space-y-3">
                <div>
                  <span className="font-bold text-[#4a4620] block text-xs">
                    Bước 2 (Sau khi tư vấn &amp; báo giá qua Zalo): Xác nhận Chuyển khoản &amp; Tạo Tài khoản từ Email Học viên cung cấp
                  </span>
                  <span className="text-[11px] text-slate-500">
                    Khi khách đồng ý mua khóa học, đã chuyển khoản học phí và gửi Email cá nhân + thông tin liên quan, Giáo vụ nhập vào dưới đây để tạo tài khoản học viên và xếp vào lớp.
                  </span>
                </div>

                {selectedPhieu.mahv_chuyendoi ? (
                  (() => {
                    const hv = db.HOCVIEN.find((h) => h.mahv === selectedPhieu.mahv_chuyendoi);
                    const acc = db.NGUOIDUNG.find((u) => u.mand === hv?.mand);
                    const enrList = db.GHIDANH.filter((g) => g.mahv === hv?.mahv);
                    return (
                      <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-300 space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-extrabold text-emerald-900 text-xs">
                            ✓ Đã tạo Tài khoản từ Email của Học viên &amp; Xếp lớp thành công ({hv?.mahv} – {hv?.hoten})
                          </span>
                          {onGoToEnrollStudent && (
                            <button
                              type="button"
                              onClick={() => onGoToEnrollStudent(selectedPhieu.mahv_chuyendoi!)}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#8D8741] hover:bg-[#757033] text-white font-bold text-xs cursor-pointer"
                            >
                              Xem Phiếu Ghi danh &amp; Hồ sơ <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 bg-white p-3 rounded-lg border border-emerald-200 text-xs">
                          <div>
                            <span className="text-slate-500 block text-[11px]">Email Học viên dùng đăng nhập:</span>
                            <code className="font-extrabold text-[#659DBD]">{hv?.email || '—'}</code>
                          </div>
                          <div>
                            <span className="text-slate-500 block text-[11px]">Mã TK / Mật khẩu khởi tạo:</span>
                            <code className="font-extrabold text-[#4a4620]">
                              {acc?.tendangnhap} / 123456
                            </code>
                            <span className="block text-[10px] text-slate-400">
                              (Học viên đăng nhập rồi tự đổi mật khẩu)
                            </span>
                          </div>
                          <div>
                            <span className="text-slate-500 block text-[11px]">Lớp học đã kích hoạt:</span>
                            <span className="font-extrabold text-emerald-800">
                              {enrList.map((e) => e.malop).join(', ') || 'Chưa xếp lớp'}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })()
                ) : (
                  <div className="p-3.5 rounded-xl bg-[#FDF8E6] border border-[#DAAD86] space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      <div>
                        <label className="block font-bold text-[#4a4620] mb-1 text-[11px]">
                          1. Email cá nhân Học viên cung cấp *
                        </label>
                        <input
                          type="email"
                          value={convertEmail}
                          onChange={(e) => setConvertEmail(e.target.value)}
                          placeholder={selectedPhieu.email || 'Nhập Email học viên gửi *'}
                          className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs bg-white font-semibold"
                        />
                      </div>
                      <div>
                        <label className="block font-bold text-[#4a4620] mb-1 text-[11px]">
                          2. Số điện thoại / Zalo Học viên *
                        </label>
                        <input
                          type="text"
                          value={convertPhone}
                          onChange={(e) => setConvertPhone(e.target.value)}
                          placeholder={selectedPhieu.sodienthoai || 'Nhập SĐT Học viên *'}
                          className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs bg-white font-semibold"
                        />
                      </div>
                      <div>
                        <label className="block font-bold text-[#4a4620] mb-1 text-[11px]">
                          3. Lớp học khách đã chọn mua *
                        </label>
                        <select
                          value={convertMalop}
                          onChange={(e) => setConvertMalop(e.target.value)}
                          className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs bg-white font-semibold"
                        >
                          {db.LOPHOC.filter((l) => l.siso_hientai < l.siso_toida).map((l) => (
                            <option key={l.malop} value={l.malop}>
                              {l.malop} – {l.tenlop} (Còn {l.siso_toida - l.siso_hientai} chỗ)
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      <div>
                        <label className="block font-bold text-[#4a4620] mb-1 text-[11px]">
                          4. Ngày sinh Học viên cung cấp
                        </label>
                        <input
                          type="date"
                          value={convertNgaysinh}
                          onChange={(e) => setConvertNgaysinh(e.target.value)}
                          className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs bg-white"
                        />
                      </div>
                      <div>
                        <label className="block font-bold text-[#4a4620] mb-1 text-[11px]">
                          5. Giới tính
                        </label>
                        <select
                          value={convertGioitinh}
                          onChange={(e) => setConvertGioitinh(e.target.value as 'Nam' | 'Nữ')}
                          className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs bg-white"
                        >
                          <option value="Nam">Nam</option>
                          <option value="Nữ">Nữ</option>
                        </select>
                      </div>
                      <div>
                        <label className="block font-bold text-[#4a4620] mb-1 text-[11px]">
                          6. Địa chỉ Học viên cung cấp
                        </label>
                        <input
                          type="text"
                          value={convertDiachi}
                          onChange={(e) => setConvertDiachi(e.target.value)}
                          placeholder="Địa chỉ liên hệ của học viên"
                          className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs bg-white"
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <label className="inline-flex items-center gap-2 text-xs font-bold text-emerald-800 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={paymentConfirmed}
                          onChange={(e) => setPaymentConfirmed(e.target.checked)}
                          className="rounded border-emerald-500 text-emerald-700"
                        />
                        <span>
                          Đã nhận chuyển khoản học phí của Học viên (Kích hoạt tài khoản theo Email trên, mật khẩu ban đầu: <code>123456</code>)
                        </span>
                      </label>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={handleConvertStudent}
                          className="flex items-center gap-1.5 bg-[#8D8741] hover:bg-[#757033] text-white font-bold px-3.5 py-2 rounded-lg shadow-sm cursor-pointer"
                        >
                          <UserPlus className="w-3.5 h-3.5" /> Tạo Tài khoản cho Học viên &amp; Xếp vào Lớp
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            const code = selectedPhieu.maphieu;
                            updateDb((prev) => ({
                              ...prev,
                              DANGKY_TUVAN: prev.DANGKY_TUVAN.filter((p) => p.maphieu !== code),
                            }));
                            setSelectedPhieu(null);
                            setFeedback({
                              type: 'success',
                              text: `Đã xóa phiếu tư vấn ${code} khỏi CSDL MySQL.`,
                            });
                          }}
                          className="inline-flex items-center gap-1 px-2.5 py-2 rounded-lg border border-rose-300 text-rose-700 hover:bg-rose-50 font-semibold cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" /> Xóa phiếu
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
