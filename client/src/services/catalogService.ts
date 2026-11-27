// =============================================================================
// ENGTECH LEARNING - HỆ THỐNG QUẢN LÝ ĐÀO TẠO & HỖ TRỢ HỌC TẬP
// Tệp: src/services/catalogService.ts
// Mô tả: Xử lý nghiệp vụ Chức năng 2 (BM-02, BM-03, BM-04) - Quản lý Danh mục
//        02 Khóa học, Giai đoạn/Lộ trình, Khung Bài học, Kho Tài liệu đa file 1NF,
//        Phòng học cố định, Ca học cố định, Hồ sơ Giảng viên & Tài khoản 04 vai trò
// =============================================================================

import {
  CaHoc,
  DatabaseSchema16Tables,
  GiaiDoanLoTrinh,
  GiangVien,
  KhungBaiHoc,
  KyNangTrongTam,
  LoaiFileTaiLieu,
  NguoiDung,
  PhongHoc,
  TaiLieuBaiHoc,
  VaiTroNguoiDung,
} from '../types/database';
import { ServiceResult } from './consultationService';

/**
 * BR02: Thêm hoặc cập nhật bài học chuẩn trong KHUNG_BAIHOC (1 <= buoithu <= sobuoi)
 * kèm đính kèm nhiều tệp học liệu gốc vào TAILIEU_BAIHOC (Exclusive Arc: makhung != null, mabaihoc == null)
 */
export function saveSyllabusLessonWithMaterials(
  db: DatabaseSchema16Tables,
  input: {
    magiaidoan: string;
    buoithu: number;
    tenbaihoc: string;
    kynang_trongtam: KyNangTrongTam;
    tomtat_noidung: string;
    files?: { ten_file: string; loai_file: LoaiFileTaiLieu }[];
  },
): { nextDb: DatabaseSchema16Tables; result: ServiceResult<KhungBaiHoc> } {
  const gd = db.GIAIDOAN_LOTRINH.find((g) => g.magiaidoan === input.magiaidoan);
  if (!gd) {
    return {
      nextDb: db,
      result: { success: false, message: `Không tìm thấy Giai đoạn / Lộ trình ${input.magiaidoan}.` },
    };
  }

  if (input.buoithu < 1 || input.buoithu > gd.sobuoi) {
    return {
      nextDb: db,
      result: {
        success: false,
        message: `Vi phạm BR02: Thứ tự buổi học (${input.buoithu}) phải nằm trong khoảng từ Buổi 1 đến Buổi ${gd.sobuoi} của "${gd.tenlotrinh}".`,
      },
    };
  }

  if (!input.tenbaihoc.trim()) {
    return {
      nextDb: db,
      result: { success: false, message: 'Tên bài học chuẩn không được để trống.' },
    };
  }

  const existing = db.KHUNG_BAIHOC.find(
    (k) => k.magiaidoan === input.magiaidoan && k.buoithu === input.buoithu,
  );

  const makhung =
    existing?.makhung ||
    `KBH-${input.magiaidoan.replace(/[^A-Z0-9]/g, '')}-${String(input.buoithu).padStart(2, '0')}`;

  const record: KhungBaiHoc = {
    makhung,
    magiaidoan: input.magiaidoan,
    buoithu: input.buoithu,
    tenbaihoc: input.tenbaihoc.trim(),
    kynang_trongtam: input.kynang_trongtam,
    tomtat_noidung: input.tomtat_noidung.trim(),
  };

  const nextKhungList = existing
    ? db.KHUNG_BAIHOC.map((k) => (k.makhung === makhung ? record : k))
    : [...db.KHUNG_BAIHOC, record].sort((a, b) => a.buoithu - b.buoithu);

  // Đính kèm nhiều tệp học liệu gốc vào TAILIEU_BAIHOC theo chuẩn 1NF (Exclusive Arc)
  const newMaterials: TaiLieuBaiHoc[] = (input.files || []).map((f, idx) => ({
    matailieu: `TL-KHUNG-${Date.now()}-${idx + 1}`,
    makhung,
    mabaihoc: null, // Exclusive Arc: thuộc khung chuẩn nên mabaihoc = null
    ten_file: f.ten_file.trim(),
    loai_file: f.loai_file,
    duongdan_file: `/files/khung/${f.ten_file.trim()}`,
    ngaytao: new Date().toISOString().slice(0, 19).replace('T', ' '),
  }));

  return {
    nextDb: {
      ...db,
      KHUNG_BAIHOC: nextKhungList,
      TAILIEU_BAIHOC: [...db.TAILIEU_BAIHOC, ...newMaterials],
    },
    result: {
      success: true,
      message: `Đã lưu bài học chuẩn Buổi ${input.buoithu} (${makhung}) kèm ${newMaterials.length} tệp học liệu gốc.`,
      data: record,
    },
  };
}

/**
 * Thêm hoặc cập nhật Phòng học cố định (BM-03 - PHONG_LT / PHONG_MAY)
 */
export function saveFixedRoom(
  db: DatabaseSchema16Tables,
  room: PhongHoc,
): { nextDb: DatabaseSchema16Tables; result: ServiceResult<PhongHoc> } {
  if (!room.maphong.trim() || !room.tenphong.trim()) {
    return {
      nextDb: db,
      result: { success: false, message: 'Mã phòng và Tên phòng học không được để trống.' },
    };
  }
  if (room.succhua <= 0) {
    return {
      nextDb: db,
      result: { success: false, message: 'Vi phạm BR05: Sức chứa tối đa của phòng phải lớn hơn 0.' },
    };
  }

  const exists = db.PHONGHOC.some((p) => p.maphong === room.maphong);
  const nextRooms = exists
    ? db.PHONGHOC.map((p) => (p.maphong === room.maphong ? room : p))
    : [...db.PHONGHOC, room];

  return {
    nextDb: { ...db, PHONGHOC: nextRooms },
    result: {
      success: true,
      message: `Đã lưu Phòng học cố định ${room.maphong} (${room.loaiphong === 'PHONG_MAY' ? 'Phòng Máy tính' : 'Phòng Lý thuyết'}, sức chứa ${room.succhua} chỗ).`,
      data: room,
    },
  };
}

/**
 * Thêm hoặc cập nhật Ca học cố định (BM-03 - Thứ 2-4-6 / 3-5-7)
 */
export function saveFixedShift(
  db: DatabaseSchema16Tables,
  shift: CaHoc,
): { nextDb: DatabaseSchema16Tables; result: ServiceResult<CaHoc> } {
  if (!shift.macahoc.trim() || !shift.tencahoc.trim() || !shift.khunggio.trim()) {
    return {
      nextDb: db,
      result: { success: false, message: 'Vui lòng nhập đầy đủ Mã ca, Tên ca và Khung giờ học.' },
    };
  }

  const exists = db.CAHOC.some((c) => c.macahoc === shift.macahoc);
  const nextShifts = exists
    ? db.CAHOC.map((c) => (c.macahoc === shift.macahoc ? shift : c))
    : [...db.CAHOC, shift];

  return {
    nextDb: { ...db, CAHOC: nextShifts },
    result: {
      success: true,
      message: `Đã lưu Ca học cố định ${shift.macahoc} (Thứ ${shift.cacthu}, ${shift.khunggio}).`,
      data: shift,
    },
  };
}

/**
 * Thêm mới Hồ sơ Giảng viên theo Tổ chuyên môn (BM-04 - TIENG_ANH / TIN_HOC)
 * kèm tự động sinh tài khoản NGUOIDUNG liên kết qua GIANGVIEN.mand (UNIQUE)
 */
export function createTeacherWithAccount(
  db: DatabaseSchema16Tables,
  input: Omit<GiangVien, 'mand'>,
): { nextDb: DatabaseSchema16Tables; result: ServiceResult<GiangVien> } {
  if (!input.magv.trim() || !input.hoten.trim() || !input.sodienthoai.trim() || !input.bangcap.trim()) {
    return {
      nextDb: db,
      result: {
        success: false,
        message: 'Vui lòng nhập đầy đủ Mã GV, Họ tên, SĐT và Bằng cấp/Chứng chỉ chuyên môn.',
      },
    };
  }

  if (db.GIANGVIEN.some((g) => g.magv === input.magv)) {
    return {
      nextDb: db,
      result: { success: false, message: `Mã giảng viên ${input.magv} đã tồn tại.` },
    };
  }

  const mand = `ND-${input.magv}`;
  const username = `gv.${input.magv.toLowerCase()}`;

  const newAccount: NguoiDung = {
    mand,
    tendangnhap: username,
    matkhau_hash: '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92',
    vaitro: 'GIANG_VIEN',
    trangthai: 'Hoạt động',
  };

  const newTeacher: GiangVien = {
    ...input,
    mand,
  };

  return {
    nextDb: {
      ...db,
      NGUOIDUNG: [...db.NGUOIDUNG, newAccount],
      GIANGVIEN: [...db.GIANGVIEN, newTeacher],
    },
    result: {
      success: true,
      message: `Đã thêm Giảng viên ${newTeacher.hoten} (${newTeacher.magv} – Tổ ${newTeacher.chuyenmon}) kèm tài khoản ${username}.`,
      data: newTeacher,
    },
  };
}

/**
 * Cập nhật Giai đoạn / Lộ trình (GIAIDOAN_LOTRINH) trong phạm vi đúng 02 Khóa học chuẩn (BR01)
 */
export function updateStageOrTrack(
  db: DatabaseSchema16Tables,
  stage: GiaiDoanLoTrinh,
): { nextDb: DatabaseSchema16Tables; result: ServiceResult<GiaiDoanLoTrinh> } {
  if (stage.makhoahoc !== 'KH-ENG' && stage.makhoahoc !== 'KH-THCB') {
    return {
      nextDb: db,
      result: {
        success: false,
        message: 'Vi phạm BR01: Trung tâm chỉ quản lý đúng 02 khóa học là KH-ENG (TOEIC 2 kỹ năng) và KH-THCB (Tin học văn phòng).',
      },
    };
  }
  if (stage.sobuoi <= 0) {
    return {
      nextDb: db,
      result: { success: false, message: 'Tổng số buổi học của Giai đoạn / Lộ trình phải lớn hơn 0.' },
    };
  }

  const nextStages = db.GIAIDOAN_LOTRINH.map((g) =>
    g.magiaidoan === stage.magiaidoan ? stage : g,
  );

  return {
    nextDb: { ...db, GIAIDOAN_LOTRINH: nextStages },
    result: {
      success: true,
      message: `Đã cập nhật thông tin "${stage.tenlotrinh}" (${stage.sobuoi} buổi).`,
      data: stage,
    },
  };
}

/**
 * Quản trị viên tạo hoặc khóa/mở khóa tài khoản NGUOIDUNG (04 vai trò)
 */
export function toggleUserAccountStatus(
  db: DatabaseSchema16Tables,
  mand: string,
): { nextDb: DatabaseSchema16Tables; result: ServiceResult<NguoiDung> } {
  const user = db.NGUOIDUNG.find((u) => u.mand === mand);
  if (!user) {
    return {
      nextDb: db,
      result: { success: false, message: `Không tìm thấy tài khoản ${mand}.` },
    };
  }

  const updated: NguoiDung = {
    ...user,
    trangthai: user.trangthai === 'Hoạt động' ? 'Đã khóa' : 'Hoạt động',
  };

  return {
    nextDb: {
      ...db,
      NGUOIDUNG: db.NGUOIDUNG.map((u) => (u.mand === mand ? updated : u)),
    },
    result: {
      success: true,
      message: `Đã chuyển trạng thái tài khoản ${updated.tendangnhap} sang "${updated.trangthai}".`,
      data: updated,
    },
  };
}

export function createSystemUserAccount(
  db: DatabaseSchema16Tables,
  input: { tendangnhap: string; vaitro: VaiTroNguoiDung },
): { nextDb: DatabaseSchema16Tables; result: ServiceResult<NguoiDung> } {
  const uname = input.tendangnhap.trim();
  if (!uname) {
    return {
      nextDb: db,
      result: { success: false, message: 'Tên đăng nhập không được để trống.' },
    };
  }
  if (db.NGUOIDUNG.some((u) => u.tendangnhap.toLowerCase() === uname.toLowerCase())) {
    return {
      nextDb: db,
      result: { success: false, message: `Tên đăng nhập "${uname}" đã tồn tại (UNIQUE).` },
    };
  }

  const mand = `ND-USR${String(db.NGUOIDUNG.length + 1).padStart(2, '0')}`;
  const newUser: NguoiDung = {
    mand,
    tendangnhap: uname,
    matkhau_hash: '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92',
    vaitro: input.vaitro,
    trangthai: 'Hoạt động',
  };

  return {
    nextDb: { ...db, NGUOIDUNG: [...db.NGUOIDUNG, newUser] },
    result: {
      success: true,
      message: `Đã tạo tài khoản ${uname} với vai trò ${input.vaitro}.`,
      data: newUser,
    },
  };
}
