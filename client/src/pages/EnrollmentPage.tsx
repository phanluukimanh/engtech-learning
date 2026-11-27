// =============================================================================
// ENGTECH LEARNING - HỆ THỐNG QUẢN LÝ ĐÀO TẠO & HỖ TRỢ HỌC TẬP
// Tệp: src/pages/EnrollmentPage.tsx
// Mô tả: Giao diện Phân hệ 4 (Chức năng 4 - BM-05: Input F6 & Output R5)
//        - Quản lý Hồ sơ Học viên (sodienthoai NOT NULL + cảnh báo trùng SĐT trên UI)
//        - Ghi danh Xếp lớp với 03 bước Validation trực quan (BR08, BR09, BR10)
//        - Xuất Phiếu Ghi danh Xếp lớp BM-05 (+1 sĩ số) & Bảo lưu / Hủy (-1 sĩ số)
// =============================================================================

import React, { useState, useEffect } from 'react';
import {
  UserCheck,
  UserPlus,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  FileBadge,
  Printer,
  Search,
} from 'lucide-react';
import { DatabaseSchema16Tables, GhiDanh, TrangThaiGhiDanh } from '../types/database';
import {
  checkDuplicateStudentPhone,
  createStudentProfile,
  enrollStudent,
  updateEnrollmentStatus,
  validateEnrollment,
} from '../services/enrollmentService';

interface Props {
  db: DatabaseSchema16Tables;
  updateDb: (updater: (prev: DatabaseSchema16Tables) => DatabaseSchema16Tables) => void;
  currentGiaoVuCode?: string;
  initialStudentCode?: string | null;
}

export default function EnrollmentPage({
  db,
  updateDb,
  currentGiaoVuCode = 'NV01',
  initialStudentCode = null,
}: Props) {
  const [selectedMahv, setSelectedMahv] = useState(initialStudentCode || 'HV002');
  const [studentSearch, setStudentSearch] = useState('');

  useEffect(() => {
    if (initialStudentCode) {
      setSelectedMahv(initialStudentCode);
    }
  }, [initialStudentCode]);
  const [selectedMalop, setSelectedMalop] = useState('LOP-THVP-01');
  const [ghichuGhiDanh, setGhichuGhiDanh] = useState(
    '[x] Sĩ số hợp lệ; [x] Không trùng Ca học cố định.',
  );
  const [selectedPhieuBM05, setSelectedPhieuBM05] = useState<GhiDanh | null>(
    db.GHIDANH.find((g) => g.maghidanh === 'GD-2026-0115') || db.GHIDANH[0] || null,
  );

  // Form thêm mới học viên (kiểm tra cảnh báo trùng SĐT)
  const [newHoten, setNewHoten] = useState('');
  const [newSdt, setNewSdt] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newDiachi, setNewDiachi] = useState('Quận 8, TP.HCM');
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error' | 'warning';
    text: string;
  } | null>(null);

  const liveDupPhoneWarning = checkDuplicateStudentPhone(db, newSdt);
  const liveValidation = validateEnrollment(db, selectedMahv, selectedMalop);

  const handleCreateStudent = (e: React.FormEvent) => {
    e.preventDefault();
    const { nextDb, result } = createStudentProfile(db, {
      hoten: newHoten,
      ngaysinh: '2005-05-10',
      gioitinh: 'Nam',
      sodienthoai: newSdt,
      email: newEmail,
      diachi: newDiachi,
    });
    if (!result.success) {
      setFeedback({ type: 'error', text: result.message });
      return;
    }
    updateDb(() => nextDb);
    if (result.data) setSelectedMahv(result.data.mahv);
    setFeedback({
      type: result.warning ? 'warning' : 'success',
      text: result.warning ? `${result.message} | ${result.warning}` : result.message,
    });
    setNewHoten('');
    setNewSdt('');
    setNewEmail('');
  };

  const handleEnroll = (e: React.FormEvent) => {
    e.preventDefault();
    const { nextDb, result } = enrollStudent(db, {
      mahv: selectedMahv,
      malop: selectedMalop,
      manv_giaovu: currentGiaoVuCode,
      ghichu: ghichuGhiDanh,
    });
    if (!result.success) {
      setFeedback({ type: 'error', text: result.message });
      return;
    }
    updateDb(() => nextDb);
    if (result.data) setSelectedPhieuBM05(result.data);
    setFeedback({ type: 'success', text: result.message });
  };

  return (
    <div className="space-y-6">
      {feedback && (
        <div
          className={`p-3.5 rounded-lg border text-xs font-medium ${
            feedback.type === 'success'
              ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
              : feedback.type === 'warning'
                ? 'bg-amber-50 border-amber-300 text-amber-900'
                : 'bg-rose-50 border-rose-300 text-rose-900'
          }`}
        >
          {feedback.text}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* CỘT TRÁI (5 CỘT): MÀN HÌNH INPUT F6 - GHI DANH XẾP LỚP & TẠO HỒ SƠ HỌC VIÊN */}
        <div className="lg:col-span-5 space-y-5">
          {/* Form Ghi danh Xếp lớp */}
          <div className="bg-white rounded-xl border border-[#DAAD86]/60 p-5 shadow-sm space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <UserCheck className="w-5 h-5 text-[#8D8741]" />
              <div>
                <h2 className="text-sm font-bold text-[#4a4620]">
                  Ghi danh Xếp lớp Học viên
                </h2>
                <p className="text-xs text-slate-500">
                  Kiểm tra tự động Chỗ trống – Không trùng lớp – Không trùng Ca học
                </p>
              </div>
            </div>

            <form onSubmit={handleEnroll} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold mb-1">1. Chọn Hồ sơ Học viên</label>
                <select
                  value={selectedMahv}
                  onChange={(e) => setSelectedMahv(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-2.5 py-2 bg-white"
                >
                  {db.HOCVIEN.map((hv) => (
                    <option key={hv.mahv} value={hv.mahv}>
                      {hv.mahv} – {hv.hoten} (SĐT: {hv.sodienthoai})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-semibold mb-1">
                  2. Chọn Lớp học cố định
                </label>
                <select
                  value={selectedMalop}
                  onChange={(e) => setSelectedMalop(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-2.5 py-2 bg-white"
                >
                  {db.LOPHOC.map((l) => (
                    <option key={l.malop} value={l.malop}>
                      {l.malop} – {l.tenlop} [{l.macahoc} | Sĩ số: {l.siso_hientai}/{l.siso_toida}]
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-semibold mb-1">Ghi chú Phiếu Ghi danh</label>
                <input
                  type="text"
                  value={ghichuGhiDanh}
                  onChange={(e) => setGhichuGhiDanh(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5"
                />
              </div>

              <button
                type="submit"
                className={`w-full font-extrabold py-2.5 px-4 rounded-xl text-white shadow transition ${
                  liveValidation.isValid
                    ? 'bg-[#8D8741] hover:bg-[#757033]'
                    : 'bg-rose-600 hover:bg-rose-700'
                }`}
              >
                {liveValidation.isValid
                  ? 'Xác nhận Ghi danh Xếp lớp & Xuất Phiếu (+1 Sĩ số)'
                  : 'Chưa đủ điều kiện ghi danh (Xem kiểm tra bên phải)'}
              </button>
            </form>
          </div>

          {/* Form Tạo mới Hồ sơ Học viên (Cảnh báo trùng SĐT theo BR08) */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3 text-xs">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
              <UserPlus className="w-4 h-4 text-indigo-600" /> Tạo mới Hồ sơ Học viên (`HOCVIEN` + Tự động cấp `NGUOIDUNG`)
            </h3>

            {liveDupPhoneWarning && (
              <div className="p-2.5 rounded-lg bg-amber-50 border border-amber-300 text-amber-900 flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div>{liveDupPhoneWarning}</div>
              </div>
            )}

            <form onSubmit={handleCreateStudent} className="space-y-2.5">
              <input
                type="text"
                value={newHoten}
                onChange={(e) => setNewHoten(e.target.value)}
                placeholder="Họ và tên Học viên *"
                className="w-full rounded border border-slate-300 px-2.5 py-1.5"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={newSdt}
                  onChange={(e) => setNewSdt(e.target.value)}
                  placeholder="Số điện thoại (NOT NULL) *"
                  className="rounded border border-slate-300 px-2.5 py-1.5"
                />
                <input
                  type="email"
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  placeholder="Email (tùy chọn)"
                  className="rounded border border-slate-300 px-2.5 py-1.5"
                />
              </div>
              <input
                type="text"
                value={newDiachi}
                onChange={(e) => setNewDiachi(e.target.value)}
                placeholder="Địa chỉ liên hệ"
                className="w-full rounded border border-slate-300 px-2.5 py-1.5"
              />
              <button
                type="submit"
                className="w-full bg-slate-800 hover:bg-slate-900 text-white font-semibold py-2 rounded-lg"
              >
                Tạo Hồ sơ Học viên & Sinh Tài khoản HOC_VIEN
              </button>
            </form>
          </div>
        </div>

        {/* CỘT PHẢI (7 CỘT): KIỂM TRA 03 VALIDATION, PHIẾU IN BM-05 & BẢO LƯU / HỦY */}
        <div className="lg:col-span-7 space-y-5">
          {/* Hộp kiểm tra 03 Validation */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-slate-900">
                Trình Kiểm tra Tự động 03 Ràng buộc Ghi danh (`Validation 1 → 3`)
              </h3>
              <span
                className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                  liveValidation.isValid
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-rose-100 text-rose-800'
                }`}
              >
                {liveValidation.isValid ? 'Hợp lệ (3/3 Đạt)' : 'Chặn Ghi danh'}
              </span>
            </div>

            <div className="space-y-2.5">
              {liveValidation.steps.map((step) => (
                <div
                  key={step.code}
                  className={`p-3 rounded-lg border flex items-start gap-2.5 text-xs ${
                    step.passed
                      ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                      : 'bg-rose-50 border-rose-300 text-rose-950'
                  }`}
                >
                  {step.passed ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <div className="font-bold">
                      {step.title} ({step.ruleCode})
                    </div>
                    <div className="mt-0.5">{step.message}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mẫu Phiếu Đăng ký Ghi danh Xếp lớp Học viên (BM-05 - Output R5) */}
          {selectedPhieuBM05 && (
            <div className="bg-white rounded-xl border-2 border-indigo-200 p-5 shadow-sm text-xs space-y-3">
              {(() => {
                const hv = db.HOCVIEN.find((h) => h.mahv === selectedPhieuBM05.mahv);
                const lop = db.LOPHOC.find((l) => l.malop === selectedPhieuBM05.malop);
                const gd = db.GIAIDOAN_LOTRINH.find((g) => g.magiaidoan === lop?.magiaidoan);
                const kh = db.KHOAHOC.find((k) => k.makhoahoc === gd?.makhoahoc);
                const phong = db.PHONGHOC.find((p) => p.maphong === lop?.maphong);
                const ca = db.CAHOC.find((c) => c.macahoc === lop?.macahoc);
                const gv = db.GIANGVIEN.find((g) => g.magv === lop?.magv);
                return (
                  <>
                    <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
                      <div className="flex items-center gap-2">
                        <FileBadge className="w-5 h-5 text-[#8D8741]" />
                        <div>
                          <span className="text-[11px] font-bold text-[#8D8741] uppercase">
                            Phiếu xác nhận ghi danh chính thức
                          </span>
                          <h3 className="text-sm font-bold text-[#4a4620]">
                            PHIẾU ĐĂNG KÝ GHI DANH XẾP LỚP HỌC VIÊN ({selectedPhieuBM05.maghidanh})
                          </h3>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-1 rounded bg-[#FBEEC1] text-[#4a4620] font-bold">
                          Trạng thái: {selectedPhieuBM05.trangthai}
                        </span>
                        <button
                          type="button"
                          onClick={() => window.print()}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#8D8741] hover:bg-[#757033] text-white font-bold"
                        >
                          <Printer className="w-3.5 h-3.5" /> In phiếu
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-50 p-3.5 rounded-lg border border-slate-200">
                      <div>
                        <div>
                          <strong>Học viên:</strong> {hv?.hoten} (<code>{hv?.mahv}</code>)
                        </div>
                        <div>
                          <strong>Số điện thoại:</strong> {hv?.sodienthoai}
                        </div>
                        <div>
                          <strong>Tài khoản học tập:</strong> <code>{hv?.mand}</code>
                        </div>
                      </div>
                      <div>
                        <div>
                          <strong>Khóa học:</strong> {kh?.tenkhoahoc}
                        </div>
                        <div>
                          <strong>Giai đoạn / Lộ trình:</strong> {gd?.tenlotrinh}
                        </div>
                        <div>
                          <strong>Lớp xếp cố định:</strong> {lop?.malop} – Phòng {phong?.maphong} ({ca?.tencahoc})
                        </div>
                        <div>
                          <strong>Giảng viên phụ trách:</strong> {gv?.hoten}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-emerald-800 font-semibold">
                      <span>[x] Sĩ số hợp lệ ({lop?.siso_hientai}/{lop?.siso_toida})</span>
                      <span>[x] Không trùng lặp trong cùng lớp</span>
                      <span>[x] Không trùng Ca học cố định ({lop?.macahoc})</span>
                    </div>
                  </>
                );
              })()}
            </div>
          )}

          {/* Danh sách toàn bộ phiếu ghi danh & Cập nhật Bảo lưu / Đã hủy (-1 sĩ số) */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 mb-3">
              Danh sách Phiếu Ghi danh (`GHIDANH`) – Tự động `-1` sĩ số khi chuyển `Bảo lưu` hoặc `Đã hủy`
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="bg-slate-100 border-b border-slate-200">
                    <th className="p-2">Mã phiếu</th>
                    <th className="p-2">Học viên</th>
                    <th className="p-2">Lớp học</th>
                    <th className="p-2">Ngày ĐK</th>
                    <th className="p-2">Trạng thái (Điều chỉnh sĩ số)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {db.GHIDANH.map((g) => {
                    const hv = db.HOCVIEN.find((h) => h.mahv === g.mahv);
                    return (
                      <tr
                        key={g.maghidanh}
                        onClick={() => setSelectedPhieuBM05(g)}
                        className="cursor-pointer hover:bg-slate-50"
                      >
                        <td className="p-2 font-bold text-indigo-950">{g.maghidanh}</td>
                        <td className="p-2">
                          <span className="font-semibold">{hv?.hoten}</span> ({g.mahv})
                        </td>
                        <td className="p-2 font-semibold">{g.malop}</td>
                        <td className="p-2">{g.ngaydangky}</td>
                        <td className="p-2" onClick={(e) => e.stopPropagation()}>
                          <select
                            value={g.trangthai}
                            onChange={(e) => {
                              const { nextDb, result } = updateEnrollmentStatus(db, {
                                maghidanh: g.maghidanh,
                                trangthaiMoi: e.target.value as TrangThaiGhiDanh,
                              });
                              updateDb(() => nextDb);
                              setFeedback({
                                type: result.success ? 'success' : 'error',
                                text: result.message,
                              });
                            }}
                            className="rounded border border-slate-300 px-2 py-1 text-xs font-semibold bg-white"
                          >
                            <option value="Đang học">Đang học (+1 chỗ)</option>
                            <option value="Hoàn thành">Hoàn thành</option>
                            <option value="Bảo lưu">Bảo lưu (-1 trả chỗ)</option>
                            <option value="Đã hủy">Đã hủy (-1 trả chỗ)</option>
                          </select>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
          {/* Danh sách toàn bộ Hồ sơ Học viên & Chọn nhanh để Ghi danh */}
          <div className="bg-white rounded-xl border border-[#DAAD86]/60 p-5 shadow-sm space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-[#4a4620]">
                Danh sách Hồ sơ Học viên (`HOCVIEN` – {db.HOCVIEN.length} học viên)
              </h3>
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2" />
                <input
                  type="text"
                  value={studentSearch}
                  onChange={(e) => setStudentSearch(e.target.value)}
                  placeholder="Tìm mã HV, họ tên, SĐT..."
                  className="rounded-lg border border-slate-300 pl-8 pr-3 py-1 text-xs"
                />
              </div>
            </div>
            <div className="overflow-x-auto max-h-56 overflow-y-auto">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="bg-slate-100 border-b border-slate-200">
                    <th className="p-2">Mã HV</th>
                    <th className="p-2">Họ tên &amp; Ngày sinh</th>
                    <th className="p-2">Số điện thoại &amp; Email</th>
                    <th className="p-2">Tài khoản</th>
                    <th className="p-2">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {db.HOCVIEN.filter((h) => {
                    const kw = studentSearch.trim().toLowerCase();
                    if (!kw) return true;
                    return (
                      h.mahv.toLowerCase().includes(kw) ||
                      h.hoten.toLowerCase().includes(kw) ||
                      h.sodienthoai.includes(kw)
                    );
                  }).map((h) => (
                    <tr key={h.mahv} className="hover:bg-slate-50">
                      <td className="p-2 font-bold text-[#8D8741]">{h.mahv}</td>
                      <td className="p-2">
                        <div className="font-semibold text-[#4a4620]">{h.hoten}</div>
                        <div className="text-[10px] text-slate-500">
                          {h.ngaysinh || '—'} ({h.gioitinh || '—'})
                        </div>
                      </td>
                      <td className="p-2">
                        <div className="font-semibold">{h.sodienthoai}</div>
                        <div className="text-[10px] text-slate-500">{h.email || '—'}</div>
                      </td>
                      <td className="p-2 font-mono text-[11px]">{h.mand}</td>
                      <td className="p-2">
                        <button
                          type="button"
                          onClick={() => setSelectedMahv(h.mahv)}
                          className={`px-2.5 py-1 rounded font-bold text-[11px] ${
                            selectedMahv === h.mahv
                              ? 'bg-[#8D8741] text-white'
                              : 'bg-[#FBEEC1] text-[#4a4620] hover:bg-[#DAAD86]'
                          }`}
                        >
                          {selectedMahv === h.mahv ? 'Đang chọn' : 'Chọn xếp lớp'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
