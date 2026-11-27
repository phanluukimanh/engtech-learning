// =============================================================================
// ENGTECH LEARNING - HỆ THỐNG QUẢN LÝ ĐÀO TẠO & HỖ TRỢ HỌC TẬP
// Tệp: src/pages/OpenClassPage.tsx
// Mô tả: Giao diện Phân hệ 3 (Chức năng 3 - BM-03, BM-04: Input F5 & Output R3, R4)
//        - Mở lớp học cố định (Giai đoạn/Lộ trình + Phòng cố định + Ca cố định + GV cố định)
//        - Trình kiểm tra trực quan 04 bước Validation theo thời gian thực (BR04..BR07)
//        - Tự động tính Ngày kết thúc dự kiến (BR03) & Sao chép Bài học + Tài liệu 1..N
// =============================================================================

import React, { useState } from 'react';
import {
  CalendarPlus,
  CheckCircle2,
  XCircle,
  Sparkles,
  AlertTriangle,
  Layers,
} from 'lucide-react';
import { DatabaseSchema16Tables, TrangThaiLopHoc } from '../types/database';
import {
  calculateExpectedEndDate,
  createFixedClass,
  updateClassStatus,
  validateOpenClass,
} from '../services/classService';

interface Props {
  db: DatabaseSchema16Tables;
  updateDb: (updater: (prev: DatabaseSchema16Tables) => DatabaseSchema16Tables) => void;
}

export default function OpenClassPage({ db, updateDb }: Props) {
  const [malop, setMalop] = useState('LOP-THVP-02');
  const [tenlop, setTenlop] = useState('Lớp Tin học Văn phòng Chuẩn K02 (Sáng 2-4-6)');
  const [magiaidoan, setMagiaidoan] = useState('LT-THCB');
  const [maphong, setMaphong] = useState('PM202');
  const [macahoc, setMacahoc] = useState('CA-246-SANG');
  const [magv, setMagv] = useState('GV003');
  const [ngaykhaigiang, setNgaykhaigiang] = useState('2026-11-16');
  const [ngayketthucOverride, setNgayketthucOverride] = useState('');
  const [sisoToida, setSisoToida] = useState(25);
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  const selectedStage = db.GIAIDOAN_LOTRINH.find((g) => g.magiaidoan === magiaidoan);
  const selectedShift = db.CAHOC.find((c) => c.macahoc === macahoc);
  const expectedEndDate =
    selectedStage && selectedShift
      ? calculateExpectedEndDate(ngaykhaigiang, selectedStage.sobuoi, selectedShift.cacthu)
      : ngaykhaigiang;

  // Kiểm tra 04 ràng buộc theo thời gian thực (Real-time 4-Step Validation)
  const liveValidation = validateOpenClass(db, {
    malop,
    tenlop,
    magiaidoan,
    maphong,
    macahoc,
    magv,
    ngaykhaigiang,
    ngayketthuc_override: ngayketthucOverride || null,
    siso_toida: Number(sisoToida),
  });

  const handleOpenClass = (e: React.FormEvent) => {
    e.preventDefault();
    const { nextDb, result } = createFixedClass(db, {
      malop,
      tenlop,
      magiaidoan,
      maphong,
      macahoc,
      magv,
      ngaykhaigiang,
      ngayketthuc_override: ngayketthucOverride || null,
      siso_toida: Number(sisoToida),
    });
    setFeedback({ ok: result.success, msg: result.message });
    if (result.success) {
      updateDb(() => nextDb);
      setMalop(`LOP-NEW-0${nextDb.LOPHOC.length + 1}`);
    }
  };

  return (
    <div className="space-y-6">
      {feedback && (
        <div
          className={`p-3.5 rounded-lg border text-xs font-medium ${
            feedback.ok
              ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
              : 'bg-rose-50 border-rose-300 text-rose-900'
          }`}
        >
          {feedback.msg}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* CỘT TRÁI (5 CỘT): FORM MỞ LỚP HỌC CỐ ĐỊNH */}
        <div className="lg:col-span-5 bg-white rounded-xl border border-[#DAAD86]/60 p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <CalendarPlus className="w-5 h-5 text-[#8D8741]" />
              <div>
                <h2 className="text-sm font-bold text-[#4a4620]">
                  Mở Lớp học Mới &amp; Phân bổ Phòng – Ca – Giảng viên
                </h2>
                <p className="text-xs text-slate-500">
                  Cố định Giai đoạn/Lộ trình – Phòng – Ca – Giảng viên xuyên suốt khóa
                </p>
              </div>
            </div>
          </div>

          <form onSubmit={handleOpenClass} className="space-y-3 text-xs">
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block font-semibold mb-1">Mã lớp học *</label>
                <input
                  type="text"
                  value={malop}
                  onChange={(e) => setMalop(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 font-bold"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Sĩ số tối đa *</label>
                <input
                  type="number"
                  value={sisoToida}
                  onChange={(e) => setSisoToida(Number(e.target.value))}
                  className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold mb-1">Tên lớp học *</label>
              <input
                type="text"
                value={tenlop}
                onChange={(e) => setTenlop(e.target.value)}
                className="w-full rounded border border-slate-300 px-2.5 py-1.5"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">
                1. Chọn Giai đoạn / Lộ trình (`GIAIDOAN_LOTRINH` - chuẩn 3NF suy ra Khóa học)
              </label>
              <select
                value={magiaidoan}
                onChange={(e) => setMagiaidoan(e.target.value)}
                className="w-full rounded border border-slate-300 px-2.5 py-2 bg-white"
              >
                {db.GIAIDOAN_LOTRINH.map((g) => (
                  <option key={g.magiaidoan} value={g.magiaidoan}>
                    [{g.makhoahoc}] {g.tenlotrinh} ({g.sobuoi} buổi)
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label className="block font-semibold mb-1">2. Phòng học cố định (`PHONGHOC`)</label>
                <select
                  value={maphong}
                  onChange={(e) => setMaphong(e.target.value)}
                  className="w-full rounded border border-slate-300 px-2.5 py-2 bg-white"
                >
                  {db.PHONGHOC.map((p) => (
                    <option key={p.maphong} value={p.maphong}>
                      {p.maphong} – {p.loaiphong} ({p.succhua} chỗ)
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-semibold mb-1">3. Ca học cố định (`CAHOC`)</label>
                <select
                  value={macahoc}
                  onChange={(e) => setMacahoc(e.target.value)}
                  className="w-full rounded border border-slate-300 px-2.5 py-2 bg-white"
                >
                  {db.CAHOC.map((c) => (
                    <option key={c.macahoc} value={c.macahoc}>
                      {c.macahoc} (Thứ {c.cacthu})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block font-semibold mb-1">4. Giảng viên phụ trách cố định (`GIANGVIEN`)</label>
              <select
                value={magv}
                onChange={(e) => setMagv(e.target.value)}
                className="w-full rounded border border-slate-300 px-2.5 py-2 bg-white"
              >
                {db.GIANGVIEN.map((g) => (
                  <option key={g.magv} value={g.magv}>
                    {g.magv} – {g.hoten} (Tổ {g.chuyenmon})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block font-semibold mb-1">Ngày khai giảng *</label>
                <input
                  type="date"
                  value={ngaykhaigiang}
                  onChange={(e) => setNgaykhaigiang(e.target.value)}
                  className="w-full rounded border border-slate-300 px-2.5 py-1.5"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">
                  Ngày kết thúc (Tự tính: {expectedEndDate})
                </label>
                <input
                  type="date"
                  value={ngayketthucOverride || expectedEndDate}
                  onChange={(e) => setNgayketthucOverride(e.target.value)}
                  className="w-full rounded border border-slate-300 px-2.5 py-1.5 bg-slate-50"
                />
              </div>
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
                ? 'Xác nhận Mở Lớp & Khởi tạo Danh sách Buổi học (Lưu MySQL)'
                : 'Chưa đủ điều kiện mở lớp (Xem kiểm tra bên phải)'}
            </button>
          </form>
        </div>

        {/* CỘT PHẢI (7 CỘT): BẢNG KIỂM TRA 04 ĐIỀU KIỆN TRỰC QUAN & DANH SÁCH LỚP CỐ ĐỊNH */}
        <div className="lg:col-span-7 space-y-5">
          <div className="bg-white rounded-xl border border-[#DAAD86]/60 p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-[#4a4620]">
                Kiểm tra Tự động 04 Điều kiện Mở Lớp Học Mới
              </h3>
              <span
                className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                  liveValidation.isValid
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-rose-100 text-rose-800'
                }`}
              >
                {liveValidation.isValid ? 'Hợp lệ (4/4 Đạt)' : 'Phát hiện Xung đột Lịch / Phòng'}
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

          {/* Danh sách lớp học cố định */}
          <div className="bg-white rounded-xl border border-[#DAAD86]/60 p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <Layers className="w-4 h-4 text-[#659DBD]" />
              <h3 className="text-sm font-bold text-[#4a4620]">
                Danh sách Lớp học &amp; Phân bổ Phòng – Ca – Giảng viên
              </h3>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="bg-slate-100 border-b border-slate-200">
                    <th className="p-2.5">Mã & Tên lớp</th>
                    <th className="p-2.5">Giai đoạn / Lộ trình</th>
                    <th className="p-2.5">Phòng & Ca cố định</th>
                    <th className="p-2.5">Giảng viên</th>
                    <th className="p-2.5">Sĩ số</th>
                    <th className="p-2.5">Trạng thái vòng đời</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {db.LOPHOC.map((lop) => {
                    const gd = db.GIAIDOAN_LOTRINH.find((g) => g.magiaidoan === lop.magiaidoan);
                    const phong = db.PHONGHOC.find((p) => p.maphong === lop.maphong);
                    const gv = db.GIANGVIEN.find((g) => g.magv === lop.magv);
                    const lessonCount = db.BAIHOC_LOP.filter((b) => b.malop === lop.malop).length;
                    return (
                      <tr key={lop.malop} className="hover:bg-slate-50">
                        <td className="p-2.5">
                          <div className="font-bold text-indigo-950">{lop.malop}</div>
                          <div className="text-slate-700 font-medium">{lop.tenlop}</div>
                          <div className="text-[11px] text-slate-500">
                            {lop.ngaykhaigiang} → {lop.ngayketthuc} ({lessonCount} buổi đã gắn)
                          </div>
                        </td>
                        <td className="p-2.5">
                          <span className="font-semibold text-indigo-700">{lop.magiaidoan}</span>
                          <div className="text-[11px] text-slate-500">{gd?.sobuoi} buổi chuẩn</div>
                        </td>
                        <td className="p-2.5">
                          <div className="font-semibold">
                            {lop.maphong} ({phong?.loaiphong})
                          </div>
                          <div className="text-[11px] text-slate-600">{lop.macahoc}</div>
                        </td>
                        <td className="p-2.5">
                          <div className="font-semibold">{gv?.hoten}</div>
                          <div className="text-[11px] text-slate-500">Tổ {gv?.chuyenmon}</div>
                        </td>
                        <td className="p-2.5 font-bold">
                          {lop.siso_hientai}/{lop.siso_toida}
                        </td>
                         <td className="p-2.5">
                          <div className="flex items-center gap-1.5">
                            <select
                              value={lop.trangthai}
                              onChange={(e) => {
                                const { nextDb, result } = updateClassStatus(
                                  db,
                                  lop.malop,
                                  e.target.value as TrangThaiLopHoc,
                                );
                                updateDb(() => nextDb);
                                setFeedback({ ok: result.success, msg: result.message });
                              }}
                              className="rounded border border-slate-300 px-2 py-1 text-xs font-semibold bg-white"
                            >
                              <option value="Đang tuyển sinh">Đang tuyển sinh</option>
                              <option value="Đang học">Đang học</option>
                              <option value="Đã kết thúc">Đã kết thúc</option>
                              <option value="Đã hủy">Đã hủy</option>
                            </select>
                            {lop.siso_hientai === 0 && (
                              <button
                                type="button"
                                onClick={() => {
                                  updateDb((prev) => ({
                                    ...prev,
                                    TAILIEU_BAIHOC: prev.TAILIEU_BAIHOC.filter(
                                      (t) =>
                                        !prev.BAIHOC_LOP.some(
                                          (b) => b.malop === lop.malop && b.mabaihoc === t.mabaihoc,
                                        ),
                                    ),
                                    BAIHOC_LOP: prev.BAIHOC_LOP.filter(
                                      (b) => b.malop !== lop.malop,
                                    ),
                                    LOPHOC: prev.LOPHOC.filter((l) => l.malop !== lop.malop),
                                  }));
                                  setFeedback({
                                    ok: true,
                                    msg: `Đã xóa lớp ${lop.malop} (chưa có học viên) khỏi MySQL.`,
                                  });
                                }}
                                className="px-2 py-1 rounded border border-rose-300 text-rose-700 hover:bg-rose-50 font-bold text-[11px]"
                              >
                                Xóa
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
