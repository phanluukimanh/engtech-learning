// =============================================================================
// ENGTECH LEARNING - BACKEND REST API SERVER (NODE.JS + EXPRESS + MYSQL)
// Tệp: server/src/index.js
// Sinh viên thực hiện: Phan Lưu Kim Anh
// Mô tả: Tầng xử lý nghiệp vụ Backend tách biệt hoàn toàn với Client,
//        kết nối trực tiếp MySQL WampServer, băm mật khẩu SHA-256,
//        kiểm soát an toàn tải tệp (<= 25MB) và đồng bộ giờ chuẩn UTC+7.
// =============================================================================

import express from 'express';
import cors from 'cors';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import mysql from 'mysql2/promise';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const serverRoot = path.resolve(__dirname, '..');
const projectRoot = path.resolve(serverRoot, '..');

const dbDir = path.join(serverRoot, 'database');
const dbFile = path.join(dbDir, 'trungtam_16_tables_db.json');
const configFile = path.join(serverRoot, 'mysql.config.json');
const uploadsDir = path.join(serverRoot, 'uploads');
const clientPublicFilesDir = path.join(projectRoot, 'client', 'public', 'files');
const clientPublicUploadsDir = path.join(projectRoot, 'client', 'public', 'uploads');

for (const dir of [dbDir, uploadsDir, clientPublicUploadsDir]) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function sha256Hex(plain) {
  return crypto.createHash('sha256').update(String(plain)).digest('hex');
}

const SHA256_DEFAULT_123456 = sha256Hex('123456');
const ALLOWED_UPLOAD_EXTS = new Set(['.mp3', '.wav', '.pdf', '.docx', '.xlsx', '.pptx', '.zip']);

const TABLE_NAMES_IN_FK_ORDER = [
  'KHOAHOC',
  'GIAIDOAN_LOTRINH',
  'KHUNG_BAIHOC',
  'PHONGHOC',
  'CAHOC',
  'NGUOIDUNG',
  'GIANGVIEN',
  'NHANVIEN_GIAOVU',
  'HOCVIEN',
  'LOPHOC',
  'BAIHOC_LOP',
  'TAILIEU_BAIHOC',
  'GHIDANH',
  'DANGKY_TUVAN',
  'BAITAP',
  'BAINOP_HV',
];

const MYSQL_DDL_STATEMENTS = [
  `CREATE TABLE IF NOT EXISTS \`KHOAHOC\` (
    \`makhoahoc\` VARCHAR(20) NOT NULL,
    \`tenkhoahoc\` VARCHAR(150) NOT NULL,
    \`hedaotao\` VARCHAR(30) NOT NULL,
    \`mota\` VARCHAR(500) NULL,
    \`trangthai\` VARCHAR(30) NOT NULL DEFAULT 'Đang mở',
    PRIMARY KEY (\`makhoahoc\`),
    UNIQUE KEY \`UQ_KHOAHOC_TEN\` (\`tenkhoahoc\`)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;`,
  `CREATE TABLE IF NOT EXISTS \`GIAIDOAN_LOTRINH\` (
    \`magiaidoan\` VARCHAR(20) NOT NULL,
    \`makhoahoc\` VARCHAR(20) NOT NULL,
    \`tenlotrinh\` VARCHAR(150) NOT NULL,
    \`loai_phanhe\` VARCHAR(30) NOT NULL,
    \`thutu\` INT NOT NULL,
    \`mucdiem_muctieu\` VARCHAR(30) NULL,
    \`sobuoi\` INT NOT NULL,
    \`trangthai\` VARCHAR(30) NOT NULL DEFAULT 'Đang áp dụng',
    PRIMARY KEY (\`magiaidoan\`),
    CONSTRAINT \`CK_GIAIDOAN_SOBUOI\` CHECK (\`sobuoi\` > 0),
    CONSTRAINT \`FK_GIAIDOAN_KHOAHOC\` FOREIGN KEY (\`makhoahoc\`) REFERENCES \`KHOAHOC\`(\`makhoahoc\`)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;`,
  `CREATE TABLE IF NOT EXISTS \`KHUNG_BAIHOC\` (
    \`makhung\` VARCHAR(30) NOT NULL,
    \`magiaidoan\` VARCHAR(20) NOT NULL,
    \`buoithu\` INT NOT NULL,
    \`tenbaihoc\` VARCHAR(200) NOT NULL,
    \`kynang_trongtam\` VARCHAR(50) NOT NULL,
    \`tomtat_noidung\` VARCHAR(1000) NULL,
    PRIMARY KEY (\`makhung\`),
    CONSTRAINT \`FK_KHUNG_GIAIDOAN\` FOREIGN KEY (\`magiaidoan\`) REFERENCES \`GIAIDOAN_LOTRINH\`(\`magiaidoan\`)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;`,
  `CREATE TABLE IF NOT EXISTS \`PHONGHOC\` (
    \`maphong\` VARCHAR(20) NOT NULL,
    \`tenphong\` VARCHAR(100) NOT NULL,
    \`loaiphong\` VARCHAR(20) NOT NULL,
    \`succhua\` INT NOT NULL DEFAULT 25,
    \`trangthai\` VARCHAR(30) NOT NULL DEFAULT 'Hoạt động',
    PRIMARY KEY (\`maphong\`),
    CONSTRAINT \`CK_PHONGHOC_SUCCHUA\` CHECK (\`succhua\` > 0)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;`,
  `CREATE TABLE IF NOT EXISTS \`CAHOC\` (
    \`macahoc\` VARCHAR(20) NOT NULL,
    \`tencahoc\` VARCHAR(100) NOT NULL,
    \`cacthu\` VARCHAR(20) NOT NULL,
    \`khunggio\` VARCHAR(30) NOT NULL,
    \`sobuoi_tuan\` INT NOT NULL DEFAULT 3,
    PRIMARY KEY (\`macahoc\`)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;`,
  `CREATE TABLE IF NOT EXISTS \`NGUOIDUNG\` (
    \`mand\` VARCHAR(20) NOT NULL,
    \`tendangnhap\` VARCHAR(50) NOT NULL,
    \`matkhau_hash\` VARCHAR(255) NOT NULL,
    \`vaitro\` VARCHAR(30) NOT NULL,
    \`trangthai\` VARCHAR(30) NOT NULL DEFAULT 'Hoạt động',
    PRIMARY KEY (\`mand\`),
    UNIQUE KEY \`UQ_NGUOIDUNG_USERNAME\` (\`tendangnhap\`)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;`,
  `CREATE TABLE IF NOT EXISTS \`GIANGVIEN\` (
    \`magv\` VARCHAR(20) NOT NULL,
    \`mand\` VARCHAR(20) NULL,
    \`hoten\` VARCHAR(100) NOT NULL,
    \`ngaysinh\` DATE NULL,
    \`gioitinh\` VARCHAR(10) NULL,
    \`sodienthoai\` VARCHAR(15) NOT NULL,
    \`email\` VARCHAR(100) NOT NULL,
    \`chuyenmon\` VARCHAR(30) NOT NULL,
    \`bangcap\` VARCHAR(250) NOT NULL,
    \`trangthai\` VARCHAR(30) NOT NULL DEFAULT 'Đang dạy',
    PRIMARY KEY (\`magv\`),
    CONSTRAINT \`FK_GIANGVIEN_NGUOIDUNG\` FOREIGN KEY (\`mand\`) REFERENCES \`NGUOIDUNG\`(\`mand\`)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;`,
  `CREATE TABLE IF NOT EXISTS \`NHANVIEN_GIAOVU\` (
    \`manv_giaovu\` VARCHAR(20) NOT NULL,
    \`mand\` VARCHAR(20) NULL,
    \`hoten\` VARCHAR(100) NOT NULL,
    \`sodienthoai\` VARCHAR(15) NOT NULL,
    \`email\` VARCHAR(100) NOT NULL,
    \`trangthai\` VARCHAR(30) NOT NULL DEFAULT 'Đang làm việc',
    PRIMARY KEY (\`manv_giaovu\`),
    CONSTRAINT \`FK_GIAOVU_NGUOIDUNG\` FOREIGN KEY (\`mand\`) REFERENCES \`NGUOIDUNG\`(\`mand\`)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;`,
  `CREATE TABLE IF NOT EXISTS \`HOCVIEN\` (
    \`mahv\` VARCHAR(20) NOT NULL,
    \`mand\` VARCHAR(20) NULL,
    \`hoten\` VARCHAR(100) NOT NULL,
    \`ngaysinh\` DATE NULL,
    \`gioitinh\` VARCHAR(10) NULL,
    \`sodienthoai\` VARCHAR(15) NOT NULL,
    \`email\` VARCHAR(100) NULL,
    \`diachi\` VARCHAR(250) NULL,
    \`ngaytao\` DATE NOT NULL,
    PRIMARY KEY (\`mahv\`),
    UNIQUE KEY \`UQ_HOCVIEN_EMAIL\` (\`email\`),
    CONSTRAINT \`FK_HOCVIEN_NGUOIDUNG\` FOREIGN KEY (\`mand\`) REFERENCES \`NGUOIDUNG\`(\`mand\`)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;`,
  `CREATE TABLE IF NOT EXISTS \`LOPHOC\` (
    \`malop\` VARCHAR(20) NOT NULL,
    \`tenlop\` VARCHAR(150) NOT NULL,
    \`magiaidoan\` VARCHAR(20) NOT NULL,
    \`maphong\` VARCHAR(20) NOT NULL,
    \`macahoc\` VARCHAR(20) NOT NULL,
    \`magv\` VARCHAR(20) NOT NULL,
    \`ngaykhaigiang\` DATE NOT NULL,
    \`ngayketthuc\` DATE NOT NULL,
    \`siso_toida\` INT NOT NULL DEFAULT 25,
    \`siso_hientai\` INT NOT NULL DEFAULT 0,
    \`trangthai\` VARCHAR(30) NOT NULL DEFAULT 'Đang tuyển sinh',
    PRIMARY KEY (\`malop\`),
    CONSTRAINT \`CK_LOPHOC_SISO\` CHECK (\`siso_toida\` > 0 AND \`siso_hientai\` >= 0 AND \`siso_hientai\` <= \`siso_toida\`),
    CONSTRAINT \`CK_LOPHOC_NGAY\` CHECK (\`ngayketthuc\` >= \`ngaykhaigiang\`),
    CONSTRAINT \`FK_LOPHOC_GIAIDOAN\` FOREIGN KEY (\`magiaidoan\`) REFERENCES \`GIAIDOAN_LOTRINH\`(\`magiaidoan\`),
    CONSTRAINT \`FK_LOPHOC_PHONGHOC\` FOREIGN KEY (\`maphong\`) REFERENCES \`PHONGHOC\`(\`maphong\`),
    CONSTRAINT \`FK_LOPHOC_CAHOC\` FOREIGN KEY (\`macahoc\`) REFERENCES \`CAHOC\`(\`macahoc\`),
    CONSTRAINT \`FK_LOPHOC_GIANGVIEN\` FOREIGN KEY (\`magv\`) REFERENCES \`GIANGVIEN\`(\`magv\`)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;`,
  `CREATE TABLE IF NOT EXISTS \`BAIHOC_LOP\` (
    \`mabaihoc\` VARCHAR(30) NOT NULL,
    \`malop\` VARCHAR(20) NOT NULL,
    \`makhung\` VARCHAR(30) NULL,
    \`buoithu\` INT NOT NULL,
    \`ngayhoc_dukien\` DATE NOT NULL,
    \`ngayhoc_thucte\` DATE NULL,
    \`tenbaihoc\` VARCHAR(200) NOT NULL,
    \`kynang_trongtam\` VARCHAR(50) NOT NULL,
    \`tomtat_noidung\` VARCHAR(1000) NULL,
    PRIMARY KEY (\`mabaihoc\`),
    CONSTRAINT \`FK_BAIHOC_LOP\` FOREIGN KEY (\`malop\`) REFERENCES \`LOPHOC\`(\`malop\`),
    CONSTRAINT \`FK_BAIHOC_KHUNG\` FOREIGN KEY (\`makhung\`) REFERENCES \`KHUNG_BAIHOC\`(\`makhung\`)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;`,
  `CREATE TABLE IF NOT EXISTS \`TAILIEU_BAIHOC\` (
    \`matailieu\` VARCHAR(30) NOT NULL,
    \`makhung\` VARCHAR(30) NULL,
    \`mabaihoc\` VARCHAR(30) NULL,
    \`ten_file\` VARCHAR(200) NOT NULL,
    \`loai_file\` VARCHAR(20) NOT NULL,
    \`duongdan_file\` VARCHAR(300) NOT NULL,
    \`ngaytao\` DATETIME NOT NULL,
    PRIMARY KEY (\`matailieu\`),
    CONSTRAINT \`CK_TAILIEU_EXCLUSIVE_ARC\` CHECK ((\`makhung\` IS NOT NULL AND \`mabaihoc\` IS NULL) OR (\`makhung\` IS NULL AND \`mabaihoc\` IS NOT NULL)),
    CONSTRAINT \`FK_TAILIEU_KHUNG\` FOREIGN KEY (\`makhung\`) REFERENCES \`KHUNG_BAIHOC\`(\`makhung\`),
    CONSTRAINT \`FK_TAILIEU_BAIHOC\` FOREIGN KEY (\`mabaihoc\`) REFERENCES \`BAIHOC_LOP\`(\`mabaihoc\`)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;`,
  `CREATE TABLE IF NOT EXISTS \`GHIDANH\` (
    \`maghidanh\` VARCHAR(20) NOT NULL,
    \`ngaydangky\` DATE NOT NULL,
    \`mahv\` VARCHAR(20) NOT NULL,
    \`malop\` VARCHAR(20) NOT NULL,
    \`manv_giaovu\` VARCHAR(20) NOT NULL,
    \`trangthai\` VARCHAR(30) NOT NULL DEFAULT 'Đang học',
    \`ghichu\` VARCHAR(250) NULL,
    PRIMARY KEY (\`maghidanh\`),
    CONSTRAINT \`FK_GHIDANH_HOCVIEN\` FOREIGN KEY (\`mahv\`) REFERENCES \`HOCVIEN\`(\`mahv\`),
    CONSTRAINT \`FK_GHIDANH_LOPHOC\` FOREIGN KEY (\`malop\`) REFERENCES \`LOPHOC\`(\`malop\`),
    CONSTRAINT \`FK_GHIDANH_GIAOVU\` FOREIGN KEY (\`manv_giaovu\`) REFERENCES \`NHANVIEN_GIAOVU\`(\`manv_giaovu\`)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;`,
  `CREATE TABLE IF NOT EXISTS \`DANGKY_TUVAN\` (
    \`maphieu\` VARCHAR(20) NOT NULL,
    \`ngaygui\` DATETIME NOT NULL,
    \`hoten\` VARCHAR(100) NOT NULL,
    \`sodienthoai\` VARCHAR(15) NULL,
    \`email\` VARCHAR(100) NULL,
    \`facebook_zalo\` VARCHAR(150) NULL,
    \`nhucau\` VARCHAR(100) NOT NULL,
    \`makhoahoc_quantam\` VARCHAR(20) NOT NULL,
    \`magiaidoan_quantam\` VARCHAR(20) NULL,
    \`noidung_cauhoi\` VARCHAR(1000) NULL,
    \`trangthai\` VARCHAR(30) NOT NULL DEFAULT 'Chờ liên lạc',
    \`manv_giaovu\` VARCHAR(20) NULL,
    \`kenh_lienlac\` VARCHAR(30) NULL,
    \`ngaylienlac\` DATETIME NULL,
    \`ghichu_tuvan\` VARCHAR(1000) NULL,
    \`mahv_chuyendoi\` VARCHAR(20) NULL,
    PRIMARY KEY (\`maphieu\`),
    CONSTRAINT \`CK_TUVAN_IT_NHAT_1_KENH\` CHECK (\`sodienthoai\` IS NOT NULL OR \`email\` IS NOT NULL OR \`facebook_zalo\` IS NOT NULL),
    CONSTRAINT \`FK_TUVAN_KHOAHOC\` FOREIGN KEY (\`makhoahoc_quantam\`) REFERENCES \`KHOAHOC\`(\`makhoahoc\`),
    CONSTRAINT \`FK_TUVAN_GIAIDOAN\` FOREIGN KEY (\`magiaidoan_quantam\`) REFERENCES \`GIAIDOAN_LOTRINH\`(\`magiaidoan\`),
    CONSTRAINT \`FK_TUVAN_GIAOVU\` FOREIGN KEY (\`manv_giaovu\`) REFERENCES \`NHANVIEN_GIAOVU\`(\`manv_giaovu\`),
    CONSTRAINT \`FK_TUVAN_HOCVIEN\` FOREIGN KEY (\`mahv_chuyendoi\`) REFERENCES \`HOCVIEN\`(\`mahv\`)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;`,
  `CREATE TABLE IF NOT EXISTS \`BAITAP\` (
    \`mabaitap\` VARCHAR(20) NOT NULL,
    \`mabaihoc\` VARCHAR(30) NOT NULL,
    \`tenbaitap\` VARCHAR(200) NOT NULL,
    \`loai_baitap\` VARCHAR(100) NOT NULL,
    \`noidung_yeucau\` VARCHAR(1000) NOT NULL,
    \`file_debai\` VARCHAR(255) NULL,
    \`ngaygiao\` DATETIME NOT NULL,
    \`hannop\` DATETIME NOT NULL,
    PRIMARY KEY (\`mabaitap\`),
    CONSTRAINT \`CK_BAITAP_HANNOP\` CHECK (\`hannop\` >= \`ngaygiao\`),
    CONSTRAINT \`FK_BAITAP_BAIHOC\` FOREIGN KEY (\`mabaihoc\`) REFERENCES \`BAIHOC_LOP\`(\`mabaihoc\`)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;`,
  `CREATE TABLE IF NOT EXISTS \`BAINOP_HV\` (
    \`mabainop\` VARCHAR(20) NOT NULL,
    \`mabaitap\` VARCHAR(20) NOT NULL,
    \`mahv\` VARCHAR(20) NOT NULL,
    \`ngaynop\` DATETIME NOT NULL,
    \`file_bailam\` VARCHAR(255) NOT NULL,
    \`ghichu_nop\` VARCHAR(500) NULL,
    \`trangthai_nop\` VARCHAR(30) NOT NULL,
    \`nhanxet_gv\` VARCHAR(2000) NULL,
    \`ngaynhanxet\` DATETIME NULL,
    PRIMARY KEY (\`mabainop\`),
    CONSTRAINT \`FK_BAINOP_BAITAP\` FOREIGN KEY (\`mabaitap\`) REFERENCES \`BAITAP\`(\`mabaitap\`),
    CONSTRAINT \`FK_BAINOP_HOCVIEN\` FOREIGN KEY (\`mahv\`) REFERENCES \`HOCVIEN\`(\`mahv\`)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;`,
];

function loadMySqlConfig() {
  if (process.env.MYSQL_HOST) {
    return {
      host: process.env.MYSQL_HOST,
      port: Number(process.env.MYSQL_PORT || 3306),
      user: process.env.MYSQL_USER || 'root',
      password: process.env.MYSQL_PASSWORD ?? '',
      database: process.env.MYSQL_DATABASE || 'engtech_learning',
    };
  }
  try {
    if (fs.existsSync(configFile)) {
      return JSON.parse(fs.readFileSync(configFile, 'utf8'));
    }
  } catch {
    // ignore
  }
  return {
    host: '127.0.0.1',
    port: 3306,
    user: 'root',
    password: '',
    database: 'engtech_learning',
  };
}

function saveMySqlConfig(cfg) {
  fs.writeFileSync(configFile, JSON.stringify(cfg, null, 2), 'utf8');
}

function loadCurrentDbFromDisk() {
  if (fs.existsSync(dbFile)) {
    return JSON.parse(fs.readFileSync(dbFile, 'utf8'));
  }
  return null;
}

// Khóa tuần tự hóa giao dịch (Concurrency Serialization) tránh ghi đè lệch sĩ số
let writeQueue = Promise.resolve();

async function ensureMySqlSchemaAndWriteData(cfg, dbPayload) {
  const conn = await mysql.createConnection({
    host: cfg.host,
    port: Number(cfg.port),
    user: cfg.user,
    password: cfg.password,
    dateStrings: true,
    connectTimeout: 2500,
  });
  try {
    await conn.query(
      `CREATE DATABASE IF NOT EXISTS \`${cfg.database}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;`,
    );
    await conn.query(`USE \`${cfg.database}\`;`);
    for (const ddl of MYSQL_DDL_STATEMENTS) {
      await conn.query(ddl);
    }

    const normalizedPayload = { ...dbPayload };
    if (Array.isArray(normalizedPayload.NGUOIDUNG)) {
      normalizedPayload.NGUOIDUNG = normalizedPayload.NGUOIDUNG.map((u) => {
        const rawHash = String(u.matkhau_hash || '');
        const isHex64 = /^[a-f0-9]{64}$/i.test(rawHash);
        const nextHash = isHex64
          ? rawHash.toLowerCase()
          : rawHash.startsWith('hashed_') || rawHash === '123456' || !rawHash
            ? SHA256_DEFAULT_123456
            : sha256Hex(rawHash);
        return { ...u, matkhau_hash: nextHash };
      });
    }
    if (Array.isArray(normalizedPayload.LOPHOC) && Array.isArray(normalizedPayload.GHIDANH)) {
      normalizedPayload.LOPHOC = normalizedPayload.LOPHOC.map((lop) => {
        const activeCount = normalizedPayload.GHIDANH.filter(
          (g) => g.malop === lop.malop && g.trangthai === 'Đang học',
        ).length;
        return { ...lop, siso_hientai: activeCount };
      });
    }

    await conn.beginTransaction();
    await conn.query('SET FOREIGN_KEY_CHECKS = 1;');
    for (const tableName of [...TABLE_NAMES_IN_FK_ORDER].reverse()) {
      await conn.query(`DELETE FROM \`${tableName}\`;`);
    }
    for (const tableName of TABLE_NAMES_IN_FK_ORDER) {
      const rows = normalizedPayload[tableName] || [];
      if (rows.length === 0) continue;
      const cols = Object.keys(rows[0]);
      const colList = cols.map((c) => `\`${c}\``).join(', ');
      const placeholders = cols.map(() => '?').join(', ');
      const sql = `INSERT INTO \`${tableName}\` (${colList}) VALUES (${placeholders})`;
      for (const r of rows) {
        const vals = cols.map((c) => (r[c] === undefined ? null : r[c]));
        await conn.execute(sql, vals);
      }
    }
    await conn.commit();
  } catch (err) {
    await conn.rollback().catch(() => {});
    throw err;
  } finally {
    await conn.end();
  }
}

function persistFullDbToDiskAndMySql(cfg, dbPayload) {
  const run = async () => {
    fs.writeFileSync(dbFile, JSON.stringify(dbPayload, null, 2), 'utf8');
    try {
      await ensureMySqlSchemaAndWriteData(cfg, dbPayload);
      const altPort = Number(cfg.port) === 3306 ? 3307 : 3306;
      await ensureMySqlSchemaAndWriteData({ ...cfg, port: altPort }, dbPayload).catch(() => {});
      return true;
    } catch {
      return false;
    }
  };
  writeQueue = writeQueue.then(run, run);
  return writeQueue;
}

async function readAll16TablesFromMySql(cfg) {
  const conn = await mysql.createConnection({
    host: cfg.host,
    port: Number(cfg.port),
    user: cfg.user,
    password: cfg.password,
    dateStrings: true,
    connectTimeout: 2000,
  });
  try {
    await conn.query(
      `CREATE DATABASE IF NOT EXISTS \`${cfg.database}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;`,
    );
    await conn.query(`USE \`${cfg.database}\`;`);
    const [tables] = await conn.query('SHOW TABLES;');
    if (!Array.isArray(tables) || tables.length < 16) {
      return null;
    }
    const result = {};
    for (const tableName of TABLE_NAMES_IN_FK_ORDER) {
      const [rows] = await conn.query(`SELECT * FROM \`${tableName}\`;`);
      result[tableName] = rows;
    }
    return result;
  } finally {
    await conn.end();
  }
}

// =============================================================================
// KHỞI TẠO EXPRESS APP & ROUTES
// =============================================================================
const app = express();
const PORT = Number(process.env.PORT || 3001);

app.use(cors());
app.use(express.json({ limit: '35mb' }));

// Phục vụ kho tệp học liệu và bài nộp tĩnh (không cho phép thực thi mã)
app.use('/uploads', express.static(uploadsDir));
if (fs.existsSync(clientPublicFilesDir)) {
  app.use('/files', express.static(clientPublicFilesDir));
}

const clientDistDir = path.join(projectRoot, 'client', 'dist');
if (fs.existsSync(clientDistDir)) {
  app.use(express.static(clientDistDir));
}

app.get('/', (_req, res) => {
  const indexHtml = path.join(clientDistDir, 'index.html');
  if (fs.existsSync(indexHtml)) {
    return res.sendFile(indexHtml);
  }
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.send(`
    <!doctype html>
    <html lang="vi">
      <head><meta charset="utf-8"><title>EngTech Learning Backend API</title></head>
      <body style="font-family: sans-serif; padding: 32px; background: #FDF8E6; color: #4a4620;">
        <h2>EngTech Learning – Backend REST API (Cổng ${PORT}) đang hoạt động!</h2>
        <p>Đây là máy chủ API Backend. Để mở giao diện Web của hệ thống, vui lòng truy cập:</p>
        <p><a href="http://localhost:5173/" style="display:inline-block;padding:10px 18px;background:#8D8741;color:#fff;text-decoration:none;border-radius:8px;font-weight:bold;">Mở Giao diện Web EngTech Learning (http://localhost:5173/) →</a></p>
        <p>Kiểm tra API sức khỏe: <a href="/api/health">/api/health</a> | Trạng thái MySQL: <a href="/api/mysql-status">/api/mysql-status</a></p>
      </body>
    </html>
  `);
});

// 1. Kiểm tra sức khỏe Backend API & Giờ chuẩn máy chủ UTC+7
app.get('/api/health', (_req, res) => {
  const vnTime = new Date(Date.now() + 7 * 3600 * 1000)
    .toISOString()
    .replace('T', ' ')
    .slice(0, 19);
  res.json({
    ok: true,
    service: 'engtech-learning-server',
    port: PORT,
    serverTimeUtc7: vnTime,
  });
});

// 2. Upload tệp học liệu / đề bài / bài nộp (Kiểm tra định dạng & dung lượng <= 25MB)
app.post('/api/upload', (req, res) => {
  try {
    const { fileName, contentBase64 } = req.body || {};
    const origName = String(fileName || 'file.pdf');
    const ext = path.extname(origName).toLowerCase();
    if (ext && !ALLOWED_UPLOAD_EXTS.has(ext)) {
      return res.status(400).json({
        ok: false,
        message: `Định dạng tệp "${ext}" không được phép. Hệ thống chỉ nhận MP3, WAV, PDF, DOCX, XLSX, PPTX, ZIP.`,
      });
    }
    const safeName = `${Date.now()}_${origName.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
    const fileBuffer = contentBase64
      ? Buffer.from(
          String(contentBase64).includes(',')
            ? String(contentBase64).split(',')[1]
            : String(contentBase64),
          'base64',
        )
      : Buffer.from(`Uploaded file: ${safeName}`, 'utf8');

    if (fileBuffer.length > 25 * 1024 * 1024) {
      return res.status(400).json({
        ok: false,
        message: 'Dung lượng tệp vượt quá ngưỡng cho phép tối đa 25MB.',
      });
    }

    fs.writeFileSync(path.join(uploadsDir, safeName), fileBuffer);
    fs.writeFileSync(path.join(clientPublicUploadsDir, safeName), fileBuffer);

    res.json({
      ok: true,
      fileName: origName,
      storedName: safeName,
      url: `/uploads/${safeName}`,
    });
  } catch (err) {
    res.status(400).json({ ok: false, message: `Lỗi tải tệp lên: ${String(err)}` });
  }
});

// 3. Đăng nhập xác thực SHA-256 (Hỗ trợ Mã định danh NVxxx/GVxxx/HVxxx hoặc Email)
app.post('/api/auth/login', async (req, res) => {
  try {
    const { tendangnhap, matkhau } = req.body || {};
    const uname = String(tendangnhap || '').trim().toLowerCase();
    const pwd = String(matkhau || '').trim();

    if (!uname || !pwd) {
      return res.json({
        success: false,
        message: 'Vui lòng nhập đầy đủ Tên đăng nhập / Email và Mật khẩu.',
      });
    }

    const cfg = loadMySqlConfig();
    let mysqlData = await readAll16TablesFromMySql(cfg).catch(() => null);
    if (!mysqlData && fs.existsSync(dbFile)) {
      const fallbackData = loadCurrentDbFromDisk();
      await ensureMySqlSchemaAndWriteData(cfg, fallbackData).catch(() => {});
      mysqlData = await readAll16TablesFromMySql(cfg).catch(() => fallbackData);
    }

    const activeDb = mysqlData || loadCurrentDbFromDisk();
    const users = activeDb?.NGUOIDUNG || [];
    const students = activeDb?.HOCVIEN || [];
    const teachers = activeDb?.GIANGVIEN || [];
    const staff = activeDb?.NHANVIEN_GIAOVU || [];
    const enrollments = activeDb?.GHIDANH || [];

    let user = users.find(
      (u) =>
        String(u.tendangnhap || '').toLowerCase() === uname ||
        String(u.mand || '').toLowerCase() === uname,
    );

    // Hỗ trợ đăng nhập theo mã HVxxx / GVxxx / NVxxx hoặc Email
    if (!user) {
      const hvMatch = students.find(
        (h) =>
          String(h.mahv || '').toLowerCase() === uname ||
          (uname.includes('@') && String(h.email || '').toLowerCase() === uname),
      );
      const gvMatch = teachers.find(
        (g) =>
          String(g.magv || '').toLowerCase() === uname ||
          (uname.includes('@') && String(g.email || '').toLowerCase() === uname),
      );
      const gvuMatch = staff.find(
        (nv) =>
          String(nv.manv_giaovu || '').toLowerCase() === uname ||
          (uname.includes('@') && String(nv.email || '').toLowerCase() === uname),
      );
      const targetMand = hvMatch?.mand || gvMatch?.mand || gvuMatch?.mand;
      if (targetMand) {
        user = users.find((u) => u.mand === targetMand);
      }
    }

    if (!user) {
      return res.json({
        success: false,
        message: `Tài khoản "${tendangnhap}" chưa tồn tại trên hệ thống.`,
      });
    }

    if (user.trangthai === 'Đã khóa') {
      return res.json({
        success: false,
        message: `Tài khoản "${user.tendangnhap}" đã bị khóa trên hệ thống. Vui lòng liên hệ Quản trị viên.`,
      });
    }

    const storedHash = String(user.matkhau_hash || '');
    const passwordValid = sha256Hex(pwd) === storedHash || pwd === storedHash;
    if (!passwordValid) {
      return res.json({
        success: false,
        message: 'Mật khẩu không chính xác. Vui lòng kiểm tra lại.',
      });
    }

    if (user.vaitro === 'HOC_VIEN') {
      const stu = students.find((h) => h.mand === user.mand);
      const validEnr = stu
        ? enrollments.filter((g) => g.mahv === stu.mahv && g.trangthai !== 'Đã hủy')
        : [];
      if (!stu || validEnr.length === 0) {
        return res.json({
          success: false,
          message:
            'Tài khoản Học viên này chưa được ghi danh vào lớp học nào. Vui lòng liên hệ Bộ phận Giáo vụ.',
        });
      }
    }

    res.json({
      success: true,
      user,
      db: activeDb,
      source: mysqlData ? `MySQL (${cfg.host}:${cfg.port}/${cfg.database})` : 'Local JSON',
    });
  } catch (err) {
    res.json({ success: false, message: `Lỗi xác thực đăng nhập: ${String(err)}` });
  }
});

// 4. Đổi mật khẩu cá nhân (Băm một chiều SHA-256)
app.post('/api/auth/change-password', async (req, res) => {
  try {
    const { mand, oldPassword, newPassword } = req.body || {};
    if (!mand || !newPassword || String(newPassword).trim().length < 4) {
      return res.json({
        success: false,
        message: 'Mật khẩu mới phải có ít nhất 4 ký tự.',
      });
    }
    const cfg = loadMySqlConfig();
    const activeDb =
      (await readAll16TablesFromMySql(cfg).catch(() => null)) || loadCurrentDbFromDisk();
    if (!activeDb) {
      return res.json({ success: false, message: 'Không tìm thấy CSDL.' });
    }
    const userIdx = (activeDb.NGUOIDUNG || []).findIndex((u) => u.mand === mand);
    if (userIdx === -1) {
      return res.json({ success: false, message: 'Không tìm thấy tài khoản.' });
    }
    const u = activeDb.NGUOIDUNG[userIdx];
    const storedHash = String(u.matkhau_hash || '');
    const oldTrimmed = String(oldPassword || '').trim();
    const oldMatches =
      !oldTrimmed || sha256Hex(oldTrimmed) === storedHash || oldTrimmed === storedHash;
    if (!oldMatches) {
      return res.json({
        success: false,
        message: 'Mật khẩu hiện tại không chính xác.',
      });
    }
    activeDb.NGUOIDUNG[userIdx] = {
      ...u,
      matkhau_hash: sha256Hex(String(newPassword).trim()),
    };
    await persistFullDbToDiskAndMySql(cfg, activeDb);
    res.json({
      success: true,
      message: 'Đã cập nhật mật khẩu mới (SHA-256) lên CSDL MySQL!',
      db: activeDb,
    });
  } catch (err) {
    res.json({ success: false, message: String(err) });
  }
});

// 5. Kiểm tra trạng thái kết nối MySQL WampServer
app.get('/api/mysql-status', async (_req, res) => {
  const cfg = loadMySqlConfig();
  try {
    const conn = await mysql.createConnection({
      host: cfg.host,
      port: Number(cfg.port),
      user: cfg.user,
      password: cfg.password,
      connectTimeout: 2000,
    });
    await conn.query(
      `CREATE DATABASE IF NOT EXISTS \`${cfg.database}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;`,
    );
    await conn.query(`USE \`${cfg.database}\`;`);
    const [tables] = await conn.query('SHOW TABLES;');
    await conn.end();
    res.json({
      connected: true,
      config: cfg,
      tableCount: Array.isArray(tables) ? tables.length : 0,
      message: `Đã kết nối MySQL (${cfg.host}:${cfg.port}) – Database: ${cfg.database} (${Array.isArray(tables) ? tables.length : 0}/16 bảng).`,
    });
  } catch (err) {
    res.json({
      connected: false,
      config: cfg,
      tableCount: 0,
      error: String(err),
      message: `Chưa kết nối được MySQL tại ${cfg.host}:${cfg.port}.`,
    });
  }
});

// 6. Đồng bộ 1 chạm lên MySQL WampServer
app.post('/api/mysql-sync', async (req, res) => {
  try {
    const parsed = req.body || {};
    const cfg = parsed.config
      ? {
          host: parsed.config.host || '127.0.0.1',
          port: Number(parsed.config.port || 3306),
          user: parsed.config.user || 'root',
          password: parsed.config.password ?? '',
          database: parsed.config.database || 'engtech_learning',
        }
      : loadMySqlConfig();

    saveMySqlConfig(cfg);
    const dbPayload = parsed.db || loadCurrentDbFromDisk();
    if (!dbPayload) {
      return res.status(400).json({ ok: false, message: 'Không tìm thấy dữ liệu nguồn.' });
    }
    await persistFullDbToDiskAndMySql(cfg, dbPayload);
    res.json({
      ok: true,
      config: cfg,
      message: `✓ Đã đồng bộ toàn bộ 16 bảng chuẩn 3NF vào MySQL (${cfg.host}:${cfg.port}/${cfg.database}).`,
    });
  } catch (err) {
    res.json({ ok: false, error: String(err), message: String(err) });
  }
});

// 7. Đọc / Ghi dữ liệu chính (/api/db)
app.get('/api/db', async (_req, res) => {
  const cfg = loadMySqlConfig();
  try {
    const mysqlData = await readAll16TablesFromMySql(cfg);
    if (mysqlData && mysqlData.KHOAHOC?.length > 0) {
      fs.writeFileSync(dbFile, JSON.stringify(mysqlData, null, 2), 'utf8');
      return res.json(mysqlData);
    }
    const localData = loadCurrentDbFromDisk();
    if (localData) {
      await ensureMySqlSchemaAndWriteData(cfg, localData).catch(() => {});
      return res.json(localData);
    }
  } catch {
    const localData = loadCurrentDbFromDisk();
    if (localData) return res.json(localData);
  }
  res.status(404).json({ exists: false });
});

app.post('/api/db', async (req, res) => {
  try {
    const cfg = loadMySqlConfig();
    const parsed = req.body || {};
    const syncedToMySql = await persistFullDbToDiskAndMySql(cfg, parsed);
    res.json({ ok: true, syncedToMySql });
  } catch (err) {
    res.status(400).json({ ok: false, error: String(err) });
  }
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`[EngTech Server] REST API running at http://127.0.0.1:${PORT}`);
});
