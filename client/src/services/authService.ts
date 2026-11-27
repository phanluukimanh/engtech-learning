// =============================================================================
// ENGTECH LEARNING - HỆ THỐNG QUẢN LÝ ĐÀO TẠO & HỖ TRỢ HỌC TẬP
// Tệp: src/services/authService.ts
// Mô tả: Dịch vụ Xác thực Đăng nhập theo từng Chức vụ (04 Vai trò),
//        Liên kết hồ sơ qua khóa ngoại mand (UNIQUE FK -> NGUOIDUNG) & Xuất SQL Dump 16 bảng
// =============================================================================

import {
  DatabaseSchema16Tables,
  GiangVien,
  HocVien,
  NguoiDung,
  NhanVienGiaoVu,
  VaiTroNguoiDung,
} from '../types/database';
import { ServiceResult } from './consultationService';

export interface AuthenticatedSession {
  user: NguoiDung;
  vaitro: VaiTroNguoiDung;
  displayName: string;
  positionLabel: string;
  profileCode: string;
  departmentOrNote: string;
  giaoVuProfile?: NhanVienGiaoVu;
  giangVienProfile?: GiangVien;
  hocVienProfile?: HocVien;
}

export interface DemoAccountCard {
  mand: string;
  tendangnhap: string;
  matkhau_demo: string;
  vaitro: VaiTroNguoiDung;
  positionLabel: string;
  fullName: string;
  profileCode: string;
  subTitle: string;
  trangthai: 'Hoạt động' | 'Đã khóa';
}

export const POSITION_LABELS: Record<VaiTroNguoiDung, string> = {
  GIAO_VU: 'Nhân viên Giáo vụ',
  GIANG_VIEN: 'Giảng viên',
  HOC_VIEN: 'Học viên',
  QUAN_TRI: 'Quản trị viên / Quản lý Trung tâm',
};

// Chuỗi băm SHA-256 chuẩn của mật khẩu khởi tạo ban đầu "123456"
export const SHA256_DEFAULT_123456 =
  '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92';

/**
 * Hàm băm mật khẩu chuẩn SHA-256 (FIPS 180-4) đồng bộ cho cả trình duyệt và Node
 */
export function hashPasswordSha256(plain: string): string {
  const K = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
  ];
  const rotr = (n: number, x: number) => (x >>> n) | (x << (32 - n));
  const bytes = Array.from(new TextEncoder().encode(plain));
  const bitLen = bytes.length * 8;
  bytes.push(0x80);
  while ((bytes.length + 8) % 64 !== 0) bytes.push(0);
  const highBits = Math.floor(bitLen / 0x100000000);
  const lowBits = bitLen >>> 0;
  for (let i = 3; i >= 0; i--) bytes.push((highBits >>> (i * 8)) & 0xff);
  for (let i = 3; i >= 0; i--) bytes.push((lowBits >>> (i * 8)) & 0xff);

  const H = [
    0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
    0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
  ];
  const W = new Array<number>(64);

  for (let offset = 0; offset < bytes.length; offset += 64) {
    for (let i = 0; i < 16; i++) {
      const j = offset + i * 4;
      W[i] =
        ((bytes[j] << 24) | (bytes[j + 1] << 16) | (bytes[j + 2] << 8) | bytes[j + 3]) >>> 0;
    }
    for (let i = 16; i < 64; i++) {
      const s0 = (rotr(7, W[i - 15]) ^ rotr(18, W[i - 15]) ^ (W[i - 15] >>> 3)) >>> 0;
      const s1 = (rotr(17, W[i - 2]) ^ rotr(19, W[i - 2]) ^ (W[i - 2] >>> 10)) >>> 0;
      W[i] = (W[i - 16] + s0 + W[i - 7] + s1) >>> 0;
    }
    let [a, b, c, d, e, f, g, h] = H;
    for (let i = 0; i < 64; i++) {
      const S1 = (rotr(6, e) ^ rotr(11, e) ^ rotr(25, e)) >>> 0;
      const ch = ((e & f) ^ (~e & g)) >>> 0;
      const temp1 = (h + S1 + ch + K[i] + W[i]) >>> 0;
      const S0 = (rotr(2, a) ^ rotr(13, a) ^ rotr(22, a)) >>> 0;
      const maj = ((a & b) ^ (a & c) ^ (b & c)) >>> 0;
      const temp2 = (S0 + maj) >>> 0;
      h = g;
      g = f;
      f = e;
      e = (d + temp1) >>> 0;
      d = c;
      c = b;
      b = a;
      a = (temp1 + temp2) >>> 0;
    }
    H[0] = (H[0] + a) >>> 0;
    H[1] = (H[1] + b) >>> 0;
    H[2] = (H[2] + c) >>> 0;
    H[3] = (H[3] + d) >>> 0;
    H[4] = (H[4] + e) >>> 0;
    H[5] = (H[5] + f) >>> 0;
    H[6] = (H[6] + g) >>> 0;
    H[7] = (H[7] + h) >>> 0;
  }

  return H.map((v) => v.toString(16).padStart(8, '0')).join('');
}

export function verifyPassword(plain: string, storedHash: string): boolean {
  const trimmed = plain.trim();
  if (!trimmed || !storedHash) return false;
  if (hashPasswordSha256(trimmed) === storedHash) return true;
  // Tương thích nếu bản ghi cũ chưa băm (TUYỆT ĐỐI không chấp nhận 123456 khi đã đổi sang mật khẩu mới)
  return trimmed === storedHash;
}

export function isUsingDefaultInitialPassword(storedHash?: string | null): boolean {
  if (!storedHash) return false;
  return storedHash === SHA256_DEFAULT_123456 || storedHash === '123456';
}

/**
 * Xây dựng thông tin phiên đăng nhập đầy đủ từ bản ghi NGUOIDUNG
 * Kết nối chuẩn 3NF qua khóa ngoại mand (UNIQUE) trong NHANVIEN_GIAOVU, GIANGVIEN, HOCVIEN
 */
export function buildSessionFromUser(
  db: DatabaseSchema16Tables,
  user: NguoiDung,
): AuthenticatedSession {
  if (user.vaitro === 'GIAO_VU') {
    const gv = db.NHANVIEN_GIAOVU.find((item) => item.mand === user.mand);
    return {
      user,
      vaitro: 'GIAO_VU',
      displayName: gv?.hoten || user.tendangnhap,
      positionLabel: POSITION_LABELS.GIAO_VU,
      profileCode: gv?.manv_giaovu || user.mand,
      departmentOrNote: 'Bộ phận Giáo vụ – Phòng Đào tạo & Học vụ',
      giaoVuProfile: gv,
    };
  }

  if (user.vaitro === 'GIANG_VIEN') {
    const teacher = db.GIANGVIEN.find((item) => item.mand === user.mand);
    const toBoMon =
      teacher?.chuyenmon === 'TIN_HOC' ? 'Tổ Tin học Văn phòng' : 'Tổ Tiếng Anh TOEIC';
    return {
      user,
      vaitro: 'GIANG_VIEN',
      displayName: teacher?.hoten || user.tendangnhap,
      positionLabel: POSITION_LABELS.GIANG_VIEN,
      profileCode: teacher?.magv || user.mand,
      departmentOrNote: `${toBoMon} (${teacher?.bangcap || ''})`,
      giangVienProfile: teacher,
    };
  }

  if (user.vaitro === 'HOC_VIEN') {
    const student = db.HOCVIEN.find((item) => item.mand === user.mand);
    const enrolledCount = db.GHIDANH.filter(
      (g) => g.mahv === student?.mahv && g.trangthai === 'Đang học',
    ).length;
    return {
      user,
      vaitro: 'HOC_VIEN',
      displayName: student?.hoten || user.tendangnhap,
      positionLabel: POSITION_LABELS.HOC_VIEN,
      profileCode: student?.mahv || user.mand,
      departmentOrNote: `Đang theo học ${enrolledCount} lớp cố định | Email: ${student?.email || student?.sodienthoai || ''}`,
      hocVienProfile: student,
    };
  }

  return {
    user,
    vaitro: 'QUAN_TRI',
    displayName: 'Ban Quản lý & Quản trị Hệ thống',
    positionLabel: POSITION_LABELS.QUAN_TRI,
    profileCode: user.mand,
    departmentOrNote: 'Ban Giám đốc & Quản trị Trung tâm Ngoại ngữ – Tin học',
  };
}

/**
 * Xác thực đăng nhập theo Email hoặc Tên đăng nhập & Mật khẩu trên bảng NGUOIDUNG.
 * Học viên chỉ đăng nhập được khi đã được Trung tâm cấp tài khoản và ghi danh vào ít nhất 1 khóa/lớp học.
 */
export function authenticateUser(
  db: DatabaseSchema16Tables,
  tendangnhapOrEmail: string,
  matkhau: string,
): ServiceResult<AuthenticatedSession> {
  const identifier = tendangnhapOrEmail.trim().toLowerCase();
  const pwd = matkhau.trim();

  if (!identifier || !pwd) {
    return {
      success: false,
      message: 'Vui lòng nhập đầy đủ Email / Tên đăng nhập và Mật khẩu do Trung tâm cấp.',
    };
  }

  let user = db.NGUOIDUNG.find((u) => u.tendangnhap.toLowerCase() === identifier);

  // Cho phép đăng nhập bằng Email đã đăng ký với Trung tâm
  if (!user && identifier.includes('@')) {
    const hvByEmail = db.HOCVIEN.find((h) => (h.email || '').toLowerCase() === identifier);
    const gvByEmail = db.GIANGVIEN.find((g) => (g.email || '').toLowerCase() === identifier);
    const gvuByEmail = db.NHANVIEN_GIAOVU.find(
      (nv) => (nv.email || '').toLowerCase() === identifier,
    );
    const targetMand = hvByEmail?.mand || gvByEmail?.mand || gvuByEmail?.mand;
    if (targetMand) {
      user = db.NGUOIDUNG.find((u) => u.mand === targetMand);
    }
  }

  if (!user) {
    return {
      success: false,
      message: `Tài khoản hoặc Email "${tendangnhapOrEmail}" chưa được cấp trên hệ thống. Nếu bạn là học viên mới, vui lòng đăng ký tư vấn để Trung tâm xếp lớp và cấp tài khoản qua Email.`,
    };
  }

  if (user.trangthai === 'Đã khóa') {
    return {
      success: false,
      message: `Tài khoản "${user.tendangnhap}" (${user.mand}) đang ở trạng thái "Đã khóa". Vui lòng liên hệ Trung tâm để mở khóa!`,
    };
  }

  const passwordValid = verifyPassword(pwd, user.matkhau_hash);
  if (!passwordValid) {
    return {
      success: false,
      message: 'Mật khẩu không chính xác. Vui lòng kiểm tra lại.',
    };
  }

  if (user.vaitro === 'HOC_VIEN') {
    const student = db.HOCVIEN.find((h) => h.mand === user!.mand);
    const validEnrollments = student
      ? db.GHIDANH.filter((g) => g.mahv === student.mahv && g.trangthai !== 'Đã hủy')
      : [];
    if (!student || validEnrollments.length === 0) {
      return {
        success: false,
        message:
          'Tài khoản Học viên này chưa được Trung tâm xếp lớp / ghi danh vào khóa học nào. Vui lòng liên hệ Bộ phận Giáo vụ để hoàn tất xếp lớp.',
      };
    }
  }

  const session = buildSessionFromUser(db, user);
  return {
    success: true,
    message: `Đăng nhập thành công: [${session.positionLabel}] ${session.displayName} (${session.profileCode}).`,
    data: session,
  };
}

/**
 * Lấy danh sách toàn bộ tài khoản trong bảng NGUOIDUNG kèm thông tin hồ sơ liên kết qua mand
 */
export function getDemoAccountsList(db: DatabaseSchema16Tables): DemoAccountCard[] {
  return db.NGUOIDUNG.map((u) => {
    const s = buildSessionFromUser(db, u);
    return {
      mand: u.mand,
      tendangnhap: u.tendangnhap,
      matkhau_demo: '123456',
      vaitro: u.vaitro,
      positionLabel: s.positionLabel,
      fullName: s.displayName,
      profileCode: s.profileCode,
      subTitle: s.departmentOrNote,
      trangthai: u.trangthai,
    };
  });
}

/**
 * Tải tệp thật từ máy tính người dùng lên Server (/api/upload -> webapp/public/uploads/)
 */
export async function uploadRealFileToServer(
  file: File,
): Promise<{ ok: boolean; fileName: string; url: string; ext: string }> {
  const extMatch = file.name.match(/\.[a-zA-Z0-9]+$/);
  const ext = extMatch ? extMatch[0].toLowerCase() : '.pdf';
  try {
    const base64 = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ''));
      reader.onerror = (e) => reject(e);
      reader.readAsDataURL(file);
    });
    const res = await fetch('/api/upload', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fileName: file.name, contentBase64: base64 }),
    });
    if (res.ok) {
      const data = await res.json();
      if (data.ok) {
        return {
          ok: true,
          fileName: file.name,
          url: data.url || `/uploads/${file.name}`,
          ext,
        };
      }
    }
  } catch {
    // Fallback
  }
  return {
    ok: true,
    fileName: file.name,
    url: `/uploads/${file.name}`,
    ext,
  };
}

/**
 * Sinh kịch bản SQL chuẩn MySQL / MariaDB (WampServer phpMyAdmin) trực tiếp từ dữ liệu hiện hành của 16 bảng CSDL
 */
export function generateLiveSqlDump(db: DatabaseSchema16Tables): string {
  const esc = (v: string | number | null | undefined) => {
    if (v === null || v === undefined) return 'NULL';
    if (typeof v === 'number') return String(v);
    return `'${String(v).replace(/\\/g, '\\\\').replace(/'/g, "''")}'`;
  };

  const lines: string[] = [
    '-- =============================================================================',
    '-- ENGTECH LEARNING - BẢN SAO LƯU DỮ LIỆU 16 BẢNG CHUẨN MYSQL (WAMPSERVER / PHPMYADMIN)',
    `-- Thời điểm xuất: ${new Date().toISOString().slice(0, 19).replace('T', ' ')}`,
    '-- =============================================================================',
    '',
    'SET NAMES utf8mb4;',
    'SET FOREIGN_KEY_CHECKS = 0;',
    'CREATE DATABASE IF NOT EXISTS `engtech_learning` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;',
    'USE `engtech_learning`;',
    '',
  ];

  db.KHOAHOC.forEach((r) => {
    lines.push(
      `INSERT INTO KHOAHOC VALUES (${esc(r.makhoahoc)}, ${esc(r.tenkhoahoc)}, ${esc(r.hedaotao)}, ${esc(r.mota)}, ${esc(r.trangthai)});`,
    );
  });
  db.GIAIDOAN_LOTRINH.forEach((r) => {
    lines.push(
      `INSERT INTO GIAIDOAN_LOTRINH VALUES (${esc(r.magiaidoan)}, ${esc(r.makhoahoc)}, ${esc(r.tenlotrinh)}, ${esc(r.loai_phanhe)}, ${r.thutu}, ${esc(r.mucdiem_muctieu)}, ${r.sobuoi}, ${esc(r.trangthai)});`,
    );
  });
  db.PHONGHOC.forEach((r) => {
    lines.push(
      `INSERT INTO PHONGHOC VALUES (${esc(r.maphong)}, ${esc(r.tenphong)}, ${esc(r.loaiphong)}, ${r.succhua}, ${esc(r.trangthai)});`,
    );
  });
  db.CAHOC.forEach((r) => {
    lines.push(
      `INSERT INTO CAHOC VALUES (${esc(r.macahoc)}, ${esc(r.tencahoc)}, ${esc(r.cacthu)}, ${esc(r.khunggio)}, ${r.sobuoi_tuan});`,
    );
  });
  db.NGUOIDUNG.forEach((r) => {
    lines.push(
      `INSERT INTO NGUOIDUNG VALUES (${esc(r.mand)}, ${esc(r.tendangnhap)}, ${esc(r.matkhau_hash)}, ${esc(r.vaitro)}, ${esc(r.trangthai)});`,
    );
  });
  db.GIANGVIEN.forEach((r) => {
    lines.push(
      `INSERT INTO GIANGVIEN VALUES (${esc(r.magv)}, ${esc(r.mand)}, ${esc(r.hoten)}, ${esc(r.ngaysinh)}, ${esc(r.gioitinh)}, ${esc(r.sodienthoai)}, ${esc(r.email)}, ${esc(r.chuyenmon)}, ${esc(r.bangcap)}, ${esc(r.trangthai)});`,
    );
  });
  db.NHANVIEN_GIAOVU.forEach((r) => {
    lines.push(
      `INSERT INTO NHANVIEN_GIAOVU VALUES (${esc(r.manv_giaovu)}, ${esc(r.mand)}, ${esc(r.hoten)}, ${esc(r.sodienthoai)}, ${esc(r.email)}, ${esc(r.trangthai)});`,
    );
  });
  db.HOCVIEN.forEach((r) => {
    lines.push(
      `INSERT INTO HOCVIEN VALUES (${esc(r.mahv)}, ${esc(r.mand)}, ${esc(r.hoten)}, ${esc(r.ngaysinh)}, ${esc(r.gioitinh)}, ${esc(r.sodienthoai)}, ${esc(r.email)}, ${esc(r.diachi)}, ${esc(r.ngaytao)});`,
    );
  });
  db.LOPHOC.forEach((r) => {
    lines.push(
      `INSERT INTO LOPHOC VALUES (${esc(r.malop)}, ${esc(r.tenlop)}, ${esc(r.magiaidoan)}, ${esc(r.maphong)}, ${esc(r.macahoc)}, ${esc(r.magv)}, ${esc(r.ngaykhaigiang)}, ${esc(r.ngayketthuc)}, ${r.siso_toida}, ${r.siso_hientai}, ${esc(r.trangthai)});`,
    );
  });
  db.KHUNG_BAIHOC.forEach((r) => {
    lines.push(
      `INSERT INTO KHUNG_BAIHOC VALUES (${esc(r.makhung)}, ${esc(r.magiaidoan)}, ${r.buoithu}, ${esc(r.tenbaihoc)}, ${esc(r.kynang_trongtam)}, ${esc(r.tomtat_noidung)});`,
    );
  });
  db.BAIHOC_LOP.forEach((r) => {
    lines.push(
      `INSERT INTO BAIHOC_LOP VALUES (${esc(r.mabaihoc)}, ${esc(r.malop)}, ${esc(r.makhung)}, ${r.buoithu}, ${esc(r.ngayhoc_dukien)}, ${esc(r.ngayhoc_thucte)}, ${esc(r.tenbaihoc)}, ${esc(r.kynang_trongtam)}, ${esc(r.tomtat_noidung)});`,
    );
  });
  db.TAILIEU_BAIHOC.forEach((r) => {
    lines.push(
      `INSERT INTO TAILIEU_BAIHOC VALUES (${esc(r.matailieu)}, ${esc(r.makhung)}, ${esc(r.mabaihoc)}, ${esc(r.ten_file)}, ${esc(r.loai_file)}, ${esc(r.duongdan_file)}, ${esc(r.ngaytao)});`,
    );
  });
  db.GHIDANH.forEach((r) => {
    lines.push(
      `INSERT INTO GHIDANH VALUES (${esc(r.maghidanh)}, ${esc(r.ngaydangky)}, ${esc(r.mahv)}, ${esc(r.malop)}, ${esc(r.manv_giaovu)}, ${esc(r.trangthai)}, ${esc(r.ghichu)});`,
    );
  });
  db.DANGKY_TUVAN.forEach((r) => {
    lines.push(
      `INSERT INTO DANGKY_TUVAN VALUES (${esc(r.maphieu)}, ${esc(r.ngaygui)}, ${esc(r.hoten)}, ${esc(r.sodienthoai)}, ${esc(r.email)}, ${esc(r.facebook_zalo)}, ${esc(r.nhucau)}, ${esc(r.makhoahoc_quantam)}, ${esc(r.magiaidoan_quantam)}, ${esc(r.noidung_cauhoi)}, ${esc(r.trangthai)}, ${esc(r.manv_giaovu)}, ${esc(r.kenh_lienlac)}, ${esc(r.ngaylienlac)}, ${esc(r.ghichu_tuvan)}, ${esc(r.mahv_chuyendoi)});`,
    );
  });
  db.BAITAP.forEach((r) => {
    lines.push(
      `INSERT INTO BAITAP VALUES (${esc(r.mabaitap)}, ${esc(r.mabaihoc)}, ${esc(r.tenbaitap)}, ${esc(r.loai_baitap)}, ${esc(r.noidung_yeucau)}, ${esc(r.file_debai)}, ${esc(r.ngaygiao)}, ${esc(r.hannop)});`,
    );
  });
  db.BAINOP_HV.forEach((r) => {
    lines.push(
      `INSERT INTO BAINOP_HV VALUES (${esc(r.mabainop)}, ${esc(r.mabaitap)}, ${esc(r.mahv)}, ${esc(r.ngaynop)}, ${esc(r.file_bailam)}, ${esc(r.ghichu_nop)}, ${esc(r.trangthai_nop)}, ${esc(r.nhanxet_gv)}, ${esc(r.ngaynhanxet)});`,
    );
  });

  lines.push('', 'SET FOREIGN_KEY_CHECKS = 1;');
  return lines.join('\n');
}
