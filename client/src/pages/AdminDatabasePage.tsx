// =============================================================================
// ENGTECH LEARNING - HỆ THỐNG QUẢN LÝ ĐÀO TẠO & HỖ TRỢ HỌC TẬP
// Tệp: src/pages/AdminDatabasePage.tsx
// Mô tả: Không gian Quản trị Cơ sở dữ liệu 16 Bảng Chuẩn 1NF–3NF,
//        Liên kết trực tiếp MySQL WampServer (phpMyAdmin) & Xuất File SQL Vật lý
// =============================================================================

import React, { useState, useEffect } from 'react';
import {
  Database,
  Download,
  RotateCcw,
  CheckCircle2,
  Table2,
  FileCode2,
  Server,
  RefreshCw,
  ExternalLink,
  AlertCircle,
  Zap,
} from 'lucide-react';
import { DatabaseSchema16Tables } from '../types/database';
import { generateLiveSqlDump } from '../services/authService';
import { reloadFromBackend } from '../data/dbStore';

interface Props {
  db: DatabaseSchema16Tables;
  onResetSeed: () => void;
}

type TableNameKey = keyof DatabaseSchema16Tables;

interface MySqlConfigState {
  host: string;
  port: number;
  user: string;
  password: string;
  database: string;
}

const TABLE_METADATA: {
  key: TableNameKey;
  order: number;
  title: string;
  pk: string;
  fkInfo: string;
}[] = [
  { key: 'KHOAHOC', order: 1, title: 'Danh mục 02 Khóa học chuẩn', pk: 'makhoahoc', fkInfo: '-' },
  {
    key: 'GIAIDOAN_LOTRINH',
    order: 2,
    title: '02 Giai đoạn TOEIC & 01 Lộ trình Tin học',
    pk: 'magiaidoan',
    fkInfo: 'makhoahoc → KHOAHOC',
  },
  {
    key: 'KHUNG_BAIHOC',
    order: 3,
    title: 'Khung Bài học chuẩn (Buổi 1..N)',
    pk: 'makhung',
    fkInfo: 'magiaidoan → GIAIDOAN_LOTRINH',
  },
  {
    key: 'BAIHOC_LOP',
    order: 4,
    title: 'Buổi học thực tế của từng Lớp',
    pk: 'mabaihoc',
    fkInfo: 'malop → LOPHOC, makhung → KHUNG_BAIHOC',
  },
  {
    key: 'TAILIEU_BAIHOC',
    order: 5,
    title: 'Kho Tài liệu đa file chuẩn 1NF (Exclusive Arc)',
    pk: 'matailieu',
    fkInfo: 'makhung XOR mabaihoc',
  },
  {
    key: 'PHONGHOC',
    order: 6,
    title: 'Danh mục Phòng học cố định (PHONG_LT / PHONG_MAY)',
    pk: 'maphong',
    fkInfo: '-',
  },
  {
    key: 'CAHOC',
    order: 7,
    title: 'Danh mục Ca học cố định (2-4-6 / 3-5-7)',
    pk: 'macahoc',
    fkInfo: '-',
  },
  {
    key: 'NGUOIDUNG',
    order: 8,
    title: 'Tài khoản đăng nhập & Phân quyền 04 chức vụ',
    pk: 'mand',
    fkInfo: '-',
  },
  {
    key: 'GIANGVIEN',
    order: 9,
    title: 'Hồ sơ Giảng viên theo Tổ chuyên môn',
    pk: 'magv',
    fkInfo: 'mand (UNIQUE) → NGUOIDUNG',
  },
  {
    key: 'NHANVIEN_GIAOVU',
    order: 10,
    title: 'Hồ sơ Nhân viên Giáo vụ',
    pk: 'manv_giaovu',
    fkInfo: 'mand (UNIQUE) → NGUOIDUNG',
  },
  {
    key: 'HOCVIEN',
    order: 11,
    title: 'Hồ sơ Học viên (sodienthoai NOT NULL)',
    pk: 'mahv',
    fkInfo: 'mand (UNIQUE) → NGUOIDUNG',
  },
  {
    key: 'LOPHOC',
    order: 12,
    title: 'Lớp học cố định (Bảng trung tâm chuẩn 3NF)',
    pk: 'malop',
    fkInfo: 'magiaidoan, maphong, macahoc, magv',
  },
  {
    key: 'GHIDANH',
    order: 13,
    title: 'Phiếu Đăng ký Ghi danh Xếp lớp (BM-05)',
    pk: 'maghidanh',
    fkInfo: 'mahv, malop, manv_giaovu',
  },
  {
    key: 'DANGKY_TUVAN',
    order: 14,
    title: 'Phiếu Đăng ký Tư vấn Khách Web (BM-01)',
    pk: 'maphieu',
    fkInfo: 'makhoahoc_quantam, magiaidoan_quantam, manv_giaovu, mahv_chuyendoi',
  },
  {
    key: 'BAITAP',
    order: 15,
    title: 'Bài tập rèn luyện theo buổi (BM-06 Phần A)',
    pk: 'mabaitap',
    fkInfo: 'mabaihoc → BAIHOC_LOP',
  },
  {
    key: 'BAINOP_HV',
    order: 16,
    title: 'Bài nộp Học viên & Nhận xét sửa bài (BM-06 Phần B)',
    pk: 'mabainop',
    fkInfo: 'mabaitap → BAITAP, mahv → HOCVIEN',
  },
];

export default function AdminDatabasePage({ db, onResetSeed }: Props) {
  const [selectedTable, setSelectedTable] = useState<TableNameKey>('LOPHOC');
  const [showSqlModal, setShowSqlModal] = useState(false);

  // Trạng thái kết nối MySQL WampServer (phpMyAdmin)
  const [mysqlConfig, setMysqlConfig] = useState<MySqlConfigState>({
    host: '127.0.0.1',
    port: 3306,
    user: 'root',
    password: '',
    database: 'engtech_learning',
  });
  const [mysqlStatus, setMysqlStatus] = useState<{
    connected: boolean;
    tableCount: number;
    message: string;
    loading: boolean;
  }>({
    connected: false,
    tableCount: 0,
    message: 'Đang kiểm tra kết nối MySQL WampServer...',
    loading: true,
  });

  const checkMySqlConnection = async () => {
    setMysqlStatus((prev) => ({ ...prev, loading: true }));
    try {
      const res = await fetch('/api/mysql-status');
      const data = await res.json();
      if (data.config) {
        setMysqlConfig(data.config);
      }
      setMysqlStatus({
        connected: Boolean(data.connected),
        tableCount: data.tableCount || 0,
        message: data.message || '',
        loading: false,
      });
    } catch {
      setMysqlStatus({
        connected: false,
        tableCount: 0,
        message: 'Không kết nối được API kiểm tra MySQL.',
        loading: false,
      });
    }
  };

  useEffect(() => {
    checkMySqlConnection();
  }, []);

  const handleSyncToMySql = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setMysqlStatus((prev) => ({
      ...prev,
      loading: true,
      message: 'Đang tạo Database & đồng bộ 16 bảng vào MySQL WampServer...',
    }));
    try {
      const res = await fetch('/api/mysql-sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ config: mysqlConfig, db }),
      });
      const data = await res.json();
      setMysqlStatus({
        connected: Boolean(data.ok),
        tableCount: data.ok ? 16 : 0,
        message: data.message || '',
        loading: false,
      });
    } catch (err) {
      setMysqlStatus({
        connected: false,
        tableCount: 0,
        message: `Lỗi kết nối MySQL: ${String(err)}`,
        loading: false,
      });
    }
  };

  const handlePullFromMySql = async () => {
    setMysqlStatus((prev) => ({
      ...prev,
      loading: true,
      message: 'Đang tải dữ liệu mới nhất từ MySQL (phpMyAdmin) lên ứng dụng Web...',
    }));
    const ok = await reloadFromBackend();
    await checkMySqlConnection();
    if (ok) {
      setMysqlStatus((prev) => ({
        ...prev,
        message:
          '✓ Đã tải toàn bộ dữ liệu 16 bảng mới nhất từ MySQL (phpMyAdmin) lên giao diện Web!',
      }));
    }
  };

  const rows = db[selectedTable] as unknown as Record<string, unknown>[];
  const columns = rows.length > 0 ? Object.keys(rows[0]) : [];
  const meta = TABLE_METADATA.find((t) => t.key === selectedTable)!;

  const handleDownloadSql = () => {
    const sqlText = generateLiveSqlDump(db);
    const blob = new Blob([sqlText], { type: 'text/sql;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'EngTech_MySQL_WampServer_16_Tables.sql';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 text-xs">
      {/* BẢNG ĐIỀU KHIỂN KẾT NỐI TRỰC TIẾP MYSQL WAMPSERVER & PHPMYADMIN */}
      <div
        className={`rounded-2xl border-2 p-5 shadow-sm space-y-4 ${
          mysqlStatus.connected
            ? 'bg-emerald-50/60 border-emerald-300'
            : 'bg-white border-indigo-200'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 pb-3">
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white shadow-sm ${
                mysqlStatus.connected ? 'bg-emerald-600' : 'bg-indigo-600'
              }`}
            >
              <Server className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold uppercase text-indigo-700">
                  Kết nối Hệ Quản trị CSDL MySQL / MariaDB (WampServer – phpMyAdmin)
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                    mysqlStatus.connected
                      ? 'bg-emerald-600 text-white'
                      : 'bg-amber-100 text-amber-900 border border-amber-300'
                  }`}
                >
                  {mysqlStatus.connected
                    ? `🟢 Đang kết nối MySQL (${mysqlStatus.tableCount}/16 bảng)`
                    : '🟠 Chờ bật WampServer MySQL'}
                </span>
              </div>
              <h2 className="text-sm font-extrabold text-slate-900 mt-0.5">
                LIÊN KẾT TRỰC TIẾP VỚI LOCALHOST PHPMYADMIN (WAMPSERVER)
              </h2>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href="http://localhost/phpmyadmin"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold shadow-sm"
            >
              <ExternalLink className="w-3.5 h-3.5" /> Mở http://localhost/phpmyadmin
            </a>
            <button
              type="button"
              onClick={handlePullFromMySql}
              disabled={mysqlStatus.loading}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 font-bold"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${mysqlStatus.loading ? 'animate-spin' : ''}`} />
              Tải dữ liệu từ MySQL lên Web
            </button>
          </div>
        </div>

        {/* Form cấu hình thông số kết nối WampServer MySQL */}
        <form onSubmit={handleSyncToMySql} className="grid grid-cols-1 sm:grid-cols-6 gap-2.5 items-end">
          <div>
            <label className="block font-bold text-slate-700 mb-1">MySQL Host</label>
            <input
              type="text"
              value={mysqlConfig.host}
              onChange={(e) => setMysqlConfig({ ...mysqlConfig, host: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 bg-white font-mono font-bold"
            />
          </div>
          <div>
            <label className="block font-bold text-slate-700 mb-1">
              Port (3306 / 3308)
            </label>
            <input
              type="number"
              value={mysqlConfig.port}
              onChange={(e) => setMysqlConfig({ ...mysqlConfig, port: Number(e.target.value) })}
              className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 bg-white font-mono font-bold"
            />
          </div>
          <div>
            <label className="block font-bold text-slate-700 mb-1">User (Mặc định: root)</label>
            <input
              type="text"
              value={mysqlConfig.user}
              onChange={(e) => setMysqlConfig({ ...mysqlConfig, user: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 bg-white font-mono font-bold"
            />
          </div>
          <div>
            <label className="block font-bold text-slate-700 mb-1">Password (Để trống)</label>
            <input
              type="password"
              value={mysqlConfig.password}
              onChange={(e) => setMysqlConfig({ ...mysqlConfig, password: e.target.value })}
              placeholder="(Trống)"
              className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 bg-white font-mono"
            />
          </div>
          <div>
            <label className="block font-bold text-slate-700 mb-1">Tên Database</label>
            <input
              type="text"
              value={mysqlConfig.database}
              onChange={(e) => setMysqlConfig({ ...mysqlConfig, database: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 bg-white font-mono font-bold text-indigo-800"
            />
          </div>
          <div>
            <button
              type="submit"
              disabled={mysqlStatus.loading}
              className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold shadow-sm"
            >
              <Zap className="w-3.5 h-3.5" /> Kết nối &amp; Nạp 16 Bảng vào MySQL
            </button>
          </div>
        </form>

        <div
          className={`p-3 rounded-xl border flex items-start gap-2 ${
            mysqlStatus.connected
              ? 'bg-emerald-100/70 border-emerald-300 text-emerald-950'
              : 'bg-amber-50 border-amber-200 text-amber-950'
          }`}
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <div className="font-bold">{mysqlStatus.message}</div>
            <div className="text-[11px] opacity-90">
              • <strong>Cách 1 (Tự động 100%):</strong> Bật <strong>WampServer</strong> lên (icon màu xanh lá), sau đó nhấn nút{' '}
              <strong>"Kết nối &amp; Nạp 16 Bảng vào MySQL"</strong> ở trên. Web sẽ tự tạo Database{' '}
              <code>{mysqlConfig.database}</code> kèm đủ 16 bảng trong phpMyAdmin và tự động đồng bộ 2 chiều!
              <br />• <strong>Cách 2 (Import thủ công trong phpMyAdmin):</strong> Mở{' '}
              <code>http://localhost/phpmyadmin</code> → Nhấn tab <strong>Import (Nhập)</strong> → Chọn file{' '}
              <code>d:\11.Thực Tập Chuyên Nganh\database\EngTech_MySQL_WampServer_16_Tables.sql</code> → Nhấn{' '}
              <strong>Import</strong>.
            </div>
          </div>
        </div>
      </div>

      {/* Header Quản trị CSDL 16 bảng */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Database className="w-6 h-6 text-indigo-600" />
          <div>
            <span className="text-[11px] font-bold text-indigo-600 uppercase">
              Quản trị Cơ sở dữ liệu Vật lý (16 Bảng Chuẩn 1NF–3NF)
            </span>
            <h2 className="text-sm font-bold text-slate-900">
              TRÌNH QUẢN LÝ &amp; TRUY VẤN TRỰC TIẾP 16 BẢNG CSDL ENGTECH LEARNING
            </h2>
            <p className="text-slate-500">
              File SQL chuẩn phpMyAdmin: `database/EngTech_MySQL_WampServer_16_Tables.sql`
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setShowSqlModal((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 text-indigo-900 font-bold"
          >
            <FileCode2 className="w-4 h-4" /> {showSqlModal ? 'Ẩn mã SQL' : 'Xem mã SQL MySQL'}
          </button>
          <button
            onClick={handleDownloadSql}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold shadow-sm"
          >
            <Download className="w-4 h-4" /> Tải file .SQL (Import phpMyAdmin)
          </button>
          <button
            onClick={onResetSeed}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold shadow-sm"
          >
            <RotateCcw className="w-4 h-4" /> Khôi phục Seed Data gốc
          </button>
        </div>
      </div>

      {showSqlModal && (
        <div className="bg-slate-900 text-slate-100 rounded-xl p-4 shadow-inner space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-bold text-amber-400">
              Kịch bản SQL chuẩn MySQL / phpMyAdmin (WampServer) trực tiếp từ dữ liệu 16 bảng hiện hành:
            </span>
            <span className="text-[11px] text-slate-400">
              Tệp gốc đầy đủ DDL + Seed: database/EngTech_MySQL_WampServer_16_Tables.sql
            </span>
          </div>
          <pre className="max-h-64 overflow-auto text-[11px] font-mono bg-slate-950 p-3 rounded-lg border border-slate-800">
            {generateLiveSqlDump(db)}
          </pre>
        </div>
      )}

      {/* Lưới chọn 16 bảng CSDL */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-4 gap-2.5">
        {TABLE_METADATA.map((t) => {
          const count = (db[t.key] as unknown[]).length;
          const active = selectedTable === t.key;
          return (
            <button
              key={t.key}
              onClick={() => setSelectedTable(t.key)}
              className={`p-3 rounded-xl border text-left transition ${
                active
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                  : 'bg-white text-slate-800 border-slate-200 hover:border-indigo-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono font-bold text-xs">
                  {t.order}. {t.key}
                </span>
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    active ? 'bg-indigo-800 text-white' : 'bg-indigo-50 text-indigo-800'
                  }`}
                >
                  {count} dòng
                </span>
              </div>
              <div
                className={`text-[11px] mt-1 truncate ${
                  active ? 'text-indigo-100' : 'text-slate-500'
                }`}
              >
                {t.title}
              </div>
            </button>
          );
        })}
      </div>

      {/* Bảng hiển thị dữ liệu vật lý của bảng đang chọn */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <Table2 className="w-4 h-4 text-indigo-600" />
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                Bảng {meta.order}: `{meta.key}` – {meta.title} ({rows.length} bản ghi)
              </h3>
              <p className="text-[11px] text-slate-500">
                Khóa chính (PK): <code>{meta.pk}</code> | Khóa ngoại / Ràng buộc:{' '}
                <code>{meta.fkInfo}</code>
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 text-emerald-700 font-bold text-[11px]">
            <CheckCircle2 className="w-3.5 h-3.5" /> Chuẩn 1NF–3NF (MySQL InnoDB)
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-100 border-b border-slate-200">
                {columns.map((col) => (
                  <th key={col} className="p-2 font-mono text-[11px] text-indigo-950">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {rows.map((row, rIdx) => (
                <tr key={rIdx} className="hover:bg-slate-50">
                  {columns.map((col) => {
                    const val = row[col];
                    return (
                      <td key={col} className="p-2 align-top max-w-xs break-words">
                        {val === null || val === undefined ? (
                          <span className="text-slate-400 italic">NULL</span>
                        ) : (
                          String(val)
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
