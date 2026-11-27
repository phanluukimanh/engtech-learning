// =============================================================================
// ENGTECH LEARNING - HỆ THỐNG QUẢN LÝ ĐÀO TẠO & HỖ TRỢ HỌC TẬP
// Tệp: src/pages/ReportsPage.tsx
// Mô tả: Giao diện Phân hệ 6 (03 Chức năng Thống kê Đào tạo + Biểu đồ Tròn SVG CyberSoft LMS)
//        1. Thống kê Phiếu đăng ký tư vấn & Tỷ lệ chuyển đổi Học viên
//        2. Thống kê Mở lớp, Sĩ số, Chỗ trống, Tỷ lệ lấp đầy (%) & Ma trận Phòng x Ca cố định
//        3. Thống kê Tình hình Nộp bài tập rèn luyện theo Lớp (Đúng hạn / Trễ hạn / Quá hạn động)
// =============================================================================

import React, { useState } from 'react';
import { BarChart3, PhoneIncoming, Building, ClipboardCheck, PieChart, Printer } from 'lucide-react';
import { DatabaseSchema16Tables } from '../types/database';
import {
  getAssignmentStatisticsByClass,
  getClassAndRoomOccupancyStatistics,
  getConsultationStatistics,
} from '../services/reportService';

interface Props {
  db: DatabaseSchema16Tables;
}

interface PieSliceInput {
  label: string;
  count: number;
  color: string;
}

function SvgPieChartCard({
  title,
  subtitle,
  slices,
}: {
  title: string;
  subtitle: string;
  slices: PieSliceInput[];
}) {
  const rawTotal = slices.reduce((acc, s) => acc + Math.max(0, s.count), 0);
  const total = Math.max(1, rawTotal);

  let cumulativeAngle = 0;
  const computedSlices = slices.map((item) => {
    const val = Math.max(0.1, item.count);
    const pct = (item.count / total) * 100;
    const angle = (val / slices.reduce((a, b) => a + Math.max(0.1, b.count), 0)) * 360;
    const startAngle = cumulativeAngle;
    const endAngle = cumulativeAngle + angle;
    cumulativeAngle = endAngle;

    const toRad = (deg: number) => ((deg - 90) * Math.PI) / 180;
    const r = 74;
    const cx = 90;
    const cy = 90;
    const x1 = cx + r * Math.cos(toRad(startAngle));
    const y1 = cy + r * Math.sin(toRad(startAngle));
    const x2 = cx + r * Math.cos(toRad(endAngle));
    const y2 = cy + r * Math.sin(toRad(endAngle));
    const largeArcFlag = angle > 180 ? 1 : 0;

    const midAngle = startAngle + angle / 2;
    const lx = cx + r * 0.62 * Math.cos(toRad(midAngle));
    const ly = cy + r * 0.62 * Math.sin(toRad(midAngle));

    const pathD =
      angle >= 359.9
        ? `M ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${cx - 0.01} ${cy - r} Z`
        : `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArcFlag} 1 ${x2} ${y2} Z`;

    return {
      ...item,
      pct: pct.toFixed(1),
      pathD,
      lx,
      ly,
      showLabel: angle >= 22 && rawTotal > 0,
    };
  });

  return (
    <div className="bg-white rounded-2xl border border-[#DAAD86]/60 p-4 shadow-sm flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between gap-2 mb-1">
          <h4 className="text-xs font-extrabold text-slate-900 flex items-center gap-1.5">
            <PieChart className="w-4 h-4 text-[#8D8741]" />
            {title}
          </h4>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FBEEC1] text-[#4a4620] border border-[#DAAD86]/50">
            {subtitle}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-center my-2">
        <svg viewBox="0 0 180 180" className="w-40 h-40">
          {computedSlices.map((s, idx) => (
            <g key={idx}>
              <path d={s.pathD} fill={s.color} stroke="#ffffff" strokeWidth="2" />
              {s.showLabel && (
                <text
                  x={s.lx}
                  y={s.ly}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill="#ffffff"
                  fontSize="9"
                  fontWeight="800"
                >
                  {s.pct}%
                </text>
              )}
            </g>
          ))}
        </svg>
      </div>

      <div className="space-y-1.5 pt-2 border-t border-slate-100">
        {computedSlices.map((s, idx) => (
          <div key={idx} className="flex items-center justify-between text-[11px]">
            <div className="flex items-center gap-1.5 min-w-0">
              <span
                className="w-2.5 h-2.5 rounded-sm shrink-0"
                style={{ backgroundColor: s.color }}
              />
              <span className="font-semibold text-slate-700 truncate">{s.label}</span>
            </div>
            <span className="font-extrabold text-slate-900 shrink-0">
              {s.count} ({s.pct}%)
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ReportsPage({ db }: Props) {
  const [courseFilter, setCourseFilter] = useState<string>('ALL');

  const tvStats = getConsultationStatistics(db, { makhoahoc: courseFilter });
  const classStats = getClassAndRoomOccupancyStatistics(db, { makhoahoc: courseFilter });
  const btStats = getAssignmentStatisticsByClass(db);

  // Tổng hợp số liệu cho 3 Biểu đồ Tròn SVG
  const daLienLacChuaChuyenDoi = Math.max(0, tvStats.daLienLac - tvStats.daChuyenDoiHocVien);
  const tongChoTrong = Math.max(0, classStats.tongSucChua - classStats.tongSiSoHienTai);

  const tongNopDungHan = btStats.reduce((acc, r) => acc + r.soNopDungHan, 0);
  const tongNopTreHan = btStats.reduce((acc, r) => acc + r.soNopTreHan, 0);
  const tongQuaHan = btStats.reduce((acc, r) => acc + r.soQuaHan, 0);

  return (
    <div className="space-y-6 text-xs">
      {/* Header & Bộ lọc tổng hợp */}
      <div className="bg-white rounded-2xl border border-[#DAAD86]/60 p-5 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <BarChart3 className="w-6 h-6 text-[#8D8741]" />
          <div>
            <span className="text-[11px] font-bold text-[#8D8741] uppercase">
              Báo cáo &amp; Thống kê Đào tạo Tổng hợp (EngTech Learning LMS)
            </span>
            <h2 className="text-sm font-bold text-[#4a4620]">
              THỐNG KÊ TÌNH HÌNH TƯ VẤN, LỚP HỌC – PHÒNG/CA &amp; KẾT QUẢ BÀI TẬP
            </h2>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="font-semibold text-slate-700">Lọc theo Khóa học:</span>
          <select
            value={courseFilter}
            onChange={(e) => setCourseFilter(e.target.value)}
            className="rounded-lg border border-[#DAAD86] px-3 py-1.5 bg-[#FDF8E6] font-bold text-[#4a4620]"
          >
            <option value="ALL">Tất cả 02 Khóa học (KH-ENG &amp; KH-THCB)</option>
            {db.KHOAHOC.map((k) => (
              <option key={k.makhoahoc} value={k.makhoahoc}>
                {k.makhoahoc} – {k.tenkhoahoc}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => window.print()}
            className="px-3 py-1.5 rounded-lg bg-[#8D8741] hover:bg-[#757034] text-white font-bold flex items-center gap-1.5 shadow-sm cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" /> In báo cáo tổng hợp
          </button>
        </div>
      </div>

      {/* BỘ 03 BIỂU ĐỒ TRÒN SVG TRỰC QUAN (CYBERSOFT LMS ANALYTICS STYLE) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <SvgPieChartCard
          title="1. Tỷ lệ Chuyển đổi Phiếu Tư vấn"
          subtitle={`Tổng: ${tvStats.tongSoPhieu} phiếu`}
          slices={[
            {
              label: 'Đã ghi danh thành Học viên',
              count: tvStats.daChuyenDoiHocVien,
              color: '#8D8741',
            },
            {
              label: 'Đã liên lạc (Đang cân nhắc)',
              count: daLienLacChuaChuyenDoi,
              color: '#659DBD',
            },
            {
              label: 'Chờ bộ phận Giáo vụ liên lạc',
              count: tvStats.choLienLac,
              color: '#DAAD86',
            },
          ]}
        />

        <SvgPieChartCard
          title="2. Tỷ lệ Lấp đầy Sĩ số Lớp học"
          subtitle={`TB: ${classStats.tyLeLapDayTrungBinh}%`}
          slices={[
            {
              label: 'Chỗ đã có Học viên ghi danh',
              count: classStats.tongSiSoHienTai,
              color: '#659DBD',
            },
            {
              label: 'Chỗ còn trống (Đang tuyển sinh)',
              count: tongChoTrong,
              color: '#BC986A',
            },
          ]}
        />

        <SvgPieChartCard
          title="3. Tình trạng Nộp Bài tập Rèn luyện"
          subtitle={`${btStats.length} đầu bài tập`}
          slices={[
            {
              label: 'Nộp Đúng hạn (On-time)',
              count: tongNopDungHan,
              color: '#10b981',
            },
            {
              label: 'Nộp Trễ hạn (Late)',
              count: tongNopTreHan,
              color: '#f59e0b',
            },
            {
              label: 'Chưa nộp / Quá hạn động',
              count: tongQuaHan,
              color: '#ef4444',
            },
          ]}
        />
      </div>

      {/* BÁO CÁO THỐNG KÊ 1: THỐNG KÊ PHIẾU ĐĂNG KÝ TƯ VẤN & CHUYỂN ĐỔI HỌC VIÊN */}
      <div className="bg-white rounded-2xl border border-[#DAAD86]/60 p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <PhoneIncoming className="w-4 h-4 text-[#8D8741]" />
            Thống kê 1: Tình hình Tiếp nhận &amp; Liên lạc Phiếu Đăng ký Tư vấn
          </h3>
          <div className="flex flex-wrap gap-2">
            <span className="px-2.5 py-1 rounded bg-[#FDF8E6] border border-[#DAAD86]/60 text-[#4a4620] font-bold">
              Tổng số phiếu: {tvStats.tongSoPhieu}
            </span>
            <span className="px-2.5 py-1 rounded bg-emerald-50 text-emerald-800 font-bold">
              Đã liên lạc: {tvStats.daLienLac} ({tvStats.tyLeLienLacPhanTram}%)
            </span>
            <span className="px-2.5 py-1 rounded bg-amber-50 text-amber-800 font-bold">
              Chờ liên lạc: {tvStats.choLienLac}
            </span>
            <span className="px-2.5 py-1 rounded bg-sky-50 text-sky-900 font-bold">
              Đã chuyển thành Học viên: {tvStats.daChuyenDoiHocVien} ({tvStats.tyLeChuyenDoiPhanTram}%)
            </span>
          </div>
        </div>

        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#FDF8E6] border-b border-[#DAAD86]/50 text-[#4a4620]">
              <th className="p-2.5">Mã Giai đoạn / Lộ trình</th>
              <th className="p-2.5">Thuộc Khóa học</th>
              <th className="p-2.5">Tên Giai đoạn / Lộ trình</th>
              <th className="p-2.5">Tổng phiếu</th>
              <th className="p-2.5">Đã liên lạc</th>
              <th className="p-2.5">Chờ liên lạc</th>
              <th className="p-2.5">Đã chuyển đổi HV</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {tvStats.phanBoTheoGiaiDoan.map((row) => (
              <tr key={row.magiaidoan} className="hover:bg-[#FDF8E6]/40">
                <td className="p-2.5 font-bold text-[#4a4620]">{row.magiaidoan}</td>
                <td className="p-2.5">{row.tenkhoahoc}</td>
                <td className="p-2.5 font-semibold">{row.tenlotrinh}</td>
                <td className="p-2.5 font-bold">{row.tongPhieu}</td>
                <td className="p-2.5 text-emerald-700 font-bold">{row.daLienLac}</td>
                <td className="p-2.5 text-amber-700 font-bold">{row.choLienLac}</td>
                <td className="p-2.5 text-sky-800 font-bold">{row.daChuyenDoi}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* BÁO CÁO THỐNG KÊ 2: MỞ LỚP, SĨ SỐ, TỶ LỆ LẤP ĐẦY & MA TRẬN PHÒNG x CA */}
      <div className="bg-white rounded-2xl border border-[#DAAD86]/60 p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Building className="w-4 h-4 text-[#659DBD]" />
            Thống kê 2: Tình hình Mở lớp, Sĩ số, Chỗ trống, Tỷ lệ lấp đầy (%) &amp; Phòng/Ca cố định
          </h3>
          <span className="px-3 py-1 rounded bg-emerald-50 border border-emerald-200 text-emerald-900 font-bold">
            Tổng sĩ số: {classStats.tongSiSoHienTai}/{classStats.tongSucChua} chỗ (Tỷ lệ lấp đầy TB:{' '}
            {classStats.tyLeLapDayTrungBinh}%)
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#FDF8E6] border-b border-[#DAAD86]/50 text-[#4a4620]">
                <th className="p-2.5">Mã &amp; Tên lớp</th>
                <th className="p-2.5">Khóa &amp; Giai đoạn/LT</th>
                <th className="p-2.5">Phòng &amp; Ca cố định</th>
                <th className="p-2.5">Sĩ số hiện tại / tối đa</th>
                <th className="p-2.5">Số chỗ còn trống</th>
                <th className="p-2.5">Tỷ lệ lấp đầy %</th>
                <th className="p-2.5">Trạng thái</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {classStats.danhSachLop.map((l) => (
                <tr key={l.malop} className="hover:bg-[#FDF8E6]/40">
                  <td className="p-2.5">
                    <div className="font-bold text-[#4a4620]">{l.malop}</div>
                    <div className="text-slate-600">{l.tenlop}</div>
                  </td>
                  <td className="p-2.5">
                    <div className="font-semibold">{l.tenkhoahoc}</div>
                    <div className="text-slate-500">{l.tenlotrinh}</div>
                  </td>
                  <td className="p-2.5">
                    <div className="font-semibold">
                      {l.tenphong} ({l.loaiphong})
                    </div>
                    <div className="text-slate-500">{l.tencahoc}</div>
                  </td>
                  <td className="p-2.5 font-bold">
                    {l.siso_hientai} / {l.siso_toida}
                  </td>
                  <td className="p-2.5 font-bold text-emerald-700">{l.soChoTrong} chỗ</td>
                  <td className="p-2.5">
                    <div className="flex items-center gap-2">
                      <div className="w-24 bg-slate-200 h-2.5 rounded-full overflow-hidden">
                        <div
                          className="bg-[#8D8741] h-full"
                          style={{ width: `${Math.min(100, l.tyLeLapDayPhanTram)}%` }}
                        />
                      </div>
                      <span className="font-bold">{l.tyLeLapDayPhanTram}%</span>
                    </div>
                  </td>
                  <td className="p-2.5 font-semibold">{l.trangthai}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Ma trận trạng thái sử dụng Phòng học cố định x Ca học cố định */}
        <div className="pt-2">
          <div className="font-bold text-slate-800 mb-2">
            Ma trận Trạng thái Sử dụng Phòng học cố định × Ca học cố định:
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {classStats.maTranPhongCa
              .filter(
                (cell) =>
                  cell.trangThaiSuDung === 'Đang có lớp' ||
                  cell.macahoc.includes('TOI') ||
                  cell.macahoc.includes('SANG')
              )
              .slice(0, 12)
              .map((cell) => (
                <div
                  key={`${cell.maphong}-${cell.macahoc}`}
                  className={`p-2.5 rounded-xl border ${
                    cell.trangThaiSuDung === 'Đang có lớp'
                      ? 'bg-[#FDF8E6] border-[#DAAD86]'
                      : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between font-bold">
                    <span>
                      {cell.maphong} ({cell.loaiphong})
                    </span>
                    <span
                      className={`px-1.5 py-0.5 rounded text-[10px] ${
                        cell.trangThaiSuDung === 'Đang có lớp'
                          ? 'bg-[#8D8741] text-white'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {cell.trangThaiSuDung}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-600 mt-0.5">{cell.macahoc}</div>
                  {cell.malopHienTai && (
                    <div className="text-[11px] font-semibold text-[#4a4620] mt-0.5">
                      Lớp: {cell.malopHienTai}
                    </div>
                  )}
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* BÁO CÁO THỐNG KÊ 3: TÌNH HÌNH NỘP BÀI TẬP RÈN LUYỆN THEO LỚP */}
      <div className="bg-white rounded-2xl border border-[#DAAD86]/60 p-5 shadow-sm space-y-4">
        <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
          <ClipboardCheck className="w-4 h-4 text-[#8D8741]" />
          Thống kê 3: Tình trạng Nộp Bài tập Rèn luyện theo Lớp học (`Đúng hạn` / `Trễ hạn` / `Quá hạn` tính động)
        </h3>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#FDF8E6] border-b border-[#DAAD86]/50 text-[#4a4620]">
              <th className="p-2.5">Lớp học</th>
              <th className="p-2.5">Mã &amp; Tên Bài tập</th>
              <th className="p-2.5">Hạn nộp</th>
              <th className="p-2.5">HV Đang học (Roster)</th>
              <th className="p-2.5">Nộp Đúng hạn</th>
              <th className="p-2.5">Nộp Trễ hạn</th>
              <th className="p-2.5">Chưa nộp (Quá hạn động)</th>
              <th className="p-2.5">Đã nhận xét</th>
              <th className="p-2.5">Tỷ lệ % Hoàn thành</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {btStats.map((row) => (
              <tr key={row.mabaitap} className="hover:bg-[#FDF8E6]/40">
                <td className="p-2.5 font-bold text-[#4a4620]">{row.malop}</td>
                <td className="p-2.5">
                  <div className="font-semibold">{row.mabaitap}</div>
                  <div className="text-slate-600">{row.tenbaitap}</div>
                </td>
                <td className="p-2.5">{row.hannop}</td>
                <td className="p-2.5 font-bold">{row.soHocVienDaGhiDanhReport} HV</td>
                <td className="p-2.5 font-bold text-emerald-700">{row.soNopDungHan}</td>
                <td className="p-2.5 font-bold text-amber-700">{row.soNopTreHan}</td>
                <td className="p-2.5 font-bold text-rose-700">{row.soQuaHan}</td>
                <td className="p-2.5 font-semibold text-[#659DBD]">{row.soDaNhanXet}</td>
                <td className="p-2.5">
                  <div className="flex items-center gap-2">
                    <div className="w-20 bg-slate-200 h-2.5 rounded-full overflow-hidden">
                      <div
                        className="bg-emerald-500 h-full"
                        style={{ width: `${Math.min(100, row.tyLeHoanThanhNopBai)}%` }}
                      />
                    </div>
                    <span className="font-bold text-slate-900">{row.tyLeHoanThanhNopBai}%</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
