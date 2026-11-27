// =============================================================================
// ENGTECH LEARNING - HỆ THỐNG QUẢN LÝ ĐÀO TẠO & HỖ TRỢ HỌC TẬP
// Tệp: src/services/reportService.ts
// Mô tả: Xử lý nghiệp vụ Mục I.3 - 03 Chức năng Thống kê Đào tạo Tự động (Biểu mẫu BM-07)
//        áp dụng chính xác các công thức tại BR15 và tính động trạng thái 'Quá hạn' (BR13)
// =============================================================================

import { DatabaseSchema16Tables } from '../types/database';
import { getAssignmentRosterWithDynamicStatus } from './lmsService';

export interface ConsultationStatsSummary {
  tongSoPhieu: number;
  daLienLac: number;
  choLienLac: number;
  daChuyenDoiHocVien: number;
  tyLeLienLacPhanTram: number;
  tyLeChuyenDoiPhanTram: number;
  phanBoTheoGiaiDoan: {
    magiaidoan: string;
    tenlotrinh: string;
    tenkhoahoc: string;
    tongPhieu: number;
    daLienLac: number;
    choLienLac: number;
    daChuyenDoi: number;
  }[];
}

export interface ClassOccupancyRow {
  malop: string;
  tenlop: string;
  tenkhoahoc: string;
  tenlotrinh: string;
  tenphong: string;
  loaiphong: string;
  tencahoc: string;
  tengiangvien: string;
  ngaykhaigiang: string;
  ngayketthuc: string;
  siso_toida: number;
  siso_hientai: number;
  soChoTrong: number; // BR15: siso_toida - siso_hientai
  tyLeLapDayPhanTram: number; // BR15: (siso_hientai / siso_toida) * 100%
  trangthai: string;
}

export interface RoomShiftMatrixCell {
  maphong: string;
  tenphong: string;
  loaiphong: string;
  macahoc: string;
  tencahoc: string;
  trangThaiSuDung: 'Đang có lớp' | 'Còn trống';
  malopHienTai: string | null;
  tenlopHienTai: string | null;
}

export interface ClassAndRoomReport {
  tongSoLop: number;
  soLopDangTuyenSinh: number;
  soLopDangHoc: number;
  soLopDaKetThuc: number;
  soLopDaHuy: number;
  tongSiSoHienTai: number;
  tongSucChua: number;
  tyLeLapDayTrungBinh: number;
  danhSachLop: ClassOccupancyRow[];
  maTranPhongCa: RoomShiftMatrixCell[];
}

export interface AssignmentClassReportRow {
  malop: string;
  tenlop: string;
  mabaitap: string;
  tenbaitap: string;
  buoithu: number;
  hannop: string;
  siSoHienTai: number;
  soHocVienDaGhiDanhReport: number;
  soNopDungHan: number;
  soNopTreHan: number;
  soQuaHan: number; // Tính động qua GHIDANH LEFT JOIN BAINOP_HV
  soChuaNopConHan: number;
  soDaNhanXet: number;
  tyLeHoanThanhNopBai: number; // BR15: ((Đúng hạn + Trễ hạn) / siso_hientai) * 100%
}

/**
 * Thống kê 1 (BM-07): Thống kê Phiếu đăng ký Tư vấn theo trạng thái, khóa/giai đoạn & chuyển đổi HV
 */
export function getConsultationStatistics(
  db: DatabaseSchema16Tables,
  filters?: { fromDate?: string; toDate?: string; makhoahoc?: string },
): ConsultationStatsSummary {
  const list = db.DANGKY_TUVAN.filter((p) => {
    const dateOnly = p.ngaygui.slice(0, 10);
    if (filters?.fromDate && dateOnly < filters.fromDate) return false;
    if (filters?.toDate && dateOnly > filters.toDate) return false;
    if (
      filters?.makhoahoc &&
      filters.makhoahoc !== 'ALL' &&
      p.makhoahoc_quantam !== filters.makhoahoc
    ) {
      return false;
    }
    return true;
  });

  const tongSoPhieu = list.length;
  const daLienLac = list.filter((p) => p.trangthai === 'Đã liên lạc').length;
  const choLienLac = list.filter((p) => p.trangthai === 'Chờ liên lạc').length;
  const daChuyenDoiHocVien = list.filter((p) => p.mahv_chuyendoi !== null).length;

  const tyLeLienLacPhanTram =
    tongSoPhieu > 0 ? Math.round((daLienLac / tongSoPhieu) * 1000) / 10 : 0;
  const tyLeChuyenDoiPhanTram =
    tongSoPhieu > 0 ? Math.round((daChuyenDoiHocVien / tongSoPhieu) * 1000) / 10 : 0;

  const phanBoTheoGiaiDoan = db.GIAIDOAN_LOTRINH.map((gd) => {
    const kh = db.KHOAHOC.find((k) => k.makhoahoc === gd.makhoahoc);
    const sub = list.filter(
      (p) =>
        p.magiaidoan_quantam === gd.magiaidoan ||
        (!p.magiaidoan_quantam && p.makhoahoc_quantam === gd.makhoahoc && gd.thutu === 1),
    );
    return {
      magiaidoan: gd.magiaidoan,
      tenlotrinh: gd.tenlotrinh,
      tenkhoahoc: kh?.tenkhoahoc || gd.makhoahoc,
      tongPhieu: sub.length,
      daLienLac: sub.filter((p) => p.trangthai === 'Đã liên lạc').length,
      choLienLac: sub.filter((p) => p.trangthai === 'Chờ liên lạc').length,
      daChuyenDoi: sub.filter((p) => p.mahv_chuyendoi !== null).length,
    };
  });

  return {
    tongSoPhieu,
    daLienLac,
    choLienLac,
    daChuyenDoiHocVien,
    tyLeLienLacPhanTram,
    tyLeChuyenDoiPhanTram,
    phanBoTheoGiaiDoan,
  };
}

/**
 * Thống kê 2 (BM-07 Phần A - BR15): Thống kê Tình hình Mở lớp, Sĩ số, Chỗ trống,
 * Tỷ lệ lấp đầy (%) và Ma trận sử dụng Phòng học cố định x Ca học cố định
 */
export function getClassAndRoomOccupancyStatistics(
  db: DatabaseSchema16Tables,
  filters?: { makhoahoc?: string; trangthai?: string },
): ClassAndRoomReport {
  const classes = db.LOPHOC.filter((l) => {
    const gd = db.GIAIDOAN_LOTRINH.find((g) => g.magiaidoan === l.magiaidoan);
    if (
      filters?.makhoahoc &&
      filters.makhoahoc !== 'ALL' &&
      gd?.makhoahoc !== filters.makhoahoc
    ) {
      return false;
    }
    if (filters?.trangthai && filters.trangthai !== 'ALL' && l.trangthai !== filters.trangthai) {
      return false;
    }
    return true;
  });

  const danhSachLop: ClassOccupancyRow[] = classes.map((l) => {
    const gd = db.GIAIDOAN_LOTRINH.find((g) => g.magiaidoan === l.magiaidoan);
    const kh = gd ? db.KHOAHOC.find((k) => k.makhoahoc === gd.makhoahoc) : undefined;
    const phong = db.PHONGHOC.find((p) => p.maphong === l.maphong);
    const ca = db.CAHOC.find((c) => c.macahoc === l.macahoc);
    const gv = db.GIANGVIEN.find((g) => g.magv === l.magv);

    // Công thức BR15:
    const soChoTrong = Math.max(0, l.siso_toida - l.siso_hientai);
    const tyLeLapDayPhanTram =
      l.siso_toida > 0 ? Math.round((l.siso_hientai / l.siso_toida) * 1000) / 10 : 0;

    return {
      malop: l.malop,
      tenlop: l.tenlop,
      tenkhoahoc: kh?.tenkhoahoc || '',
      tenlotrinh: gd?.tenlotrinh || l.magiaidoan,
      tenphong: phong?.tenphong || l.maphong,
      loaiphong: phong?.loaiphong || 'PHONG_LT',
      tencahoc: ca?.tencahoc || l.macahoc,
      tengiangvien: gv?.hoten || l.magv,
      ngaykhaigiang: l.ngaykhaigiang,
      ngayketthuc: l.ngayketthuc,
      siso_toida: l.siso_toida,
      siso_hientai: l.siso_hientai,
      soChoTrong,
      tyLeLapDayPhanTram,
      trangthai: l.trangthai,
    };
  });

  const tongSiSoHienTai = danhSachLop.reduce((acc, r) => acc + r.siso_hientai, 0);
  const tongSucChua = danhSachLop.reduce((acc, r) => acc + r.siso_toida, 0);
  const tyLeLapDayTrungBinh =
    tongSucChua > 0 ? Math.round((tongSiSoHienTai / tongSucChua) * 1000) / 10 : 0;

  // Ma trận sử dụng Phòng học cố định x Ca học cố định
  const activeClasses = db.LOPHOC.filter(
    (l) => l.trangthai === 'Đang tuyển sinh' || l.trangthai === 'Đang học',
  );
  const maTranPhongCa: RoomShiftMatrixCell[] = [];
  db.PHONGHOC.forEach((p) => {
    db.CAHOC.forEach((c) => {
      const occ = activeClasses.find(
        (l) => l.maphong === p.maphong && l.macahoc === c.macahoc,
      );
      maTranPhongCa.push({
        maphong: p.maphong,
        tenphong: p.tenphong,
        loaiphong: p.loaiphong,
        macahoc: c.macahoc,
        tencahoc: c.tencahoc,
        trangThaiSuDung: occ ? 'Đang có lớp' : 'Còn trống',
        malopHienTai: occ?.malop || null,
        tenlopHienTai: occ?.tenlop || null,
      });
    });
  });

  return {
    tongSoLop: classes.length,
    soLopDangTuyenSinh: classes.filter((l) => l.trangthai === 'Đang tuyển sinh').length,
    soLopDangHoc: classes.filter((l) => l.trangthai === 'Đang học').length,
    soLopDaKetThuc: classes.filter((l) => l.trangthai === 'Đã kết thúc').length,
    soLopDaHuy: classes.filter((l) => l.trangthai === 'Đã hủy').length,
    tongSiSoHienTai,
    tongSucChua,
    tyLeLapDayTrungBinh,
    danhSachLop,
    maTranPhongCa,
  };
}

/**
 * Thống kê 3 (BM-07 Phần B - BR13, BR15): Thống kê Tình trạng Nộp Bài tập rèn luyện theo Lớp học
 * Kết hợp dữ liệu thực trong BAINOP_HV và trạng thái 'Quá hạn' tính động qua LEFT JOIN
 */
export function getAssignmentStatisticsByClass(
  db: DatabaseSchema16Tables,
  filters?: { malop?: string },
  referenceNow: string = '2026-11-26 15:00:00',
): AssignmentClassReportRow[] {
  return db.BAITAP.map((bt) => {
    const lesson = db.BAIHOC_LOP.find((b) => b.mabaihoc === bt.mabaihoc);
    const cls = lesson ? db.LOPHOC.find((l) => l.malop === lesson.malop) : undefined;
    const malop = cls?.malop || lesson?.malop || '';

    const roster = getAssignmentRosterWithDynamicStatus(db, bt.mabaitap, referenceNow);
    const soNopDungHan = roster.filter((r) => r.trangthai_hienthi === 'Đúng hạn').length;
    const soNopTreHan = roster.filter((r) => r.trangthai_hienthi === 'Trễ hạn').length;
    const soQuaHan = roster.filter((r) => r.trangthai_hienthi === 'Quá hạn').length;
    const soChuaNopConHan = roster.filter(
      (r) => r.trangthai_hienthi === 'Chưa nộp (Còn hạn)',
    ).length;
    const soDaNhanXet = roster.filter((r) => r.nhanxet_gv !== null).length;

    // Mẫu số chuẩn theo danh sách học viên đang học thực tế trong roster (hoặc siso_hientai)
    const denominator = roster.length > 0 ? roster.length : cls?.siso_hientai || 1;
    const tyLeHoanThanhNopBai =
      Math.round(((soNopDungHan + soNopTreHan) / denominator) * 1000) / 10;

    return {
      malop,
      tenlop: cls?.tenlop || malop,
      mabaitap: bt.mabaitap,
      tenbaitap: bt.tenbaitap,
      buoithu: lesson?.buoithu || 1,
      hannop: bt.hannop,
      siSoHienTai: cls?.siso_hientai || roster.length,
      soHocVienDaGhiDanhReport: roster.length,
      soNopDungHan,
      soNopTreHan,
      soQuaHan,
      soChuaNopConHan,
      soDaNhanXet,
      tyLeHoanThanhNopBai,
    };
  }).filter((row) => !filters?.malop || filters.malop === 'ALL' || row.malop === filters.malop);
}
