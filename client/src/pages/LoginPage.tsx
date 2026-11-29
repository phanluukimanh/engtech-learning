// =============================================================================
// ENGTECH LEARNING - HỆ THỐNG QUẢN LÝ ĐÀO TẠO & HỖ TRỢ HỌC TẬP
// Tệp: src/pages/LoginPage.tsx
// Mô tả: Cổng Đăng nhập Hệ thống LMS Thực tế (Giống mô hình CyberSoft LMS):
//        - Người dùng chỉ đăng nhập bằng Tài khoản / Email do Trung tâm cấp & Mật khẩu.
//        - Hệ thống tự động nhận diện tài khoản thuộc Học viên (của lớp học đã đăng ký),
//          Giảng viên, Nhân viên Giáo vụ hoặc Quản trị viên để chuyển vào đúng giao diện.
//        - Học viên mới chưa mua khóa học không tự tạo tài khoản tại đây mà đăng ký tư vấn
//          để Trung tâm xếp lớp và cấp tài khoản qua Email.
// =============================================================================

import React, { useState } from 'react';
import {
  LogIn,
  AlertCircle,
  CheckCircle2,
  ArrowLeft,
  Eye,
  EyeOff,
  BookOpen,
  ClipboardCheck,
  Award,
  Mail,
  Lock,
  Sparkles,
} from 'lucide-react';
import { DatabaseSchema16Tables } from '../types/database';
import {
  AuthenticatedSession,
  authenticateUser,
  buildSessionFromUser,
} from '../services/authService';

interface Props {
  db: DatabaseSchema16Tables;
  updateDb?: (updater: (prev: DatabaseSchema16Tables) => DatabaseSchema16Tables) => void;
  onLoginSuccess: (session: AuthenticatedSession) => void;
  onBackToPublic: () => void;
  initialMode?: 'LOGIN' | 'REGISTER';
  pendingClassCode?: string | null;
}

export default function LoginPage({
  db,
  updateDb,
  onLoginSuccess,
  onBackToPublic,
}: Props) {
  const [tendangnhapOrEmail, setTendangnhapOrEmail] = useState('');
  const [matkhau, setMatkhau] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const executeLogin = async (identifier: string, pwd: string) => {
    setErrorMsg(null);

    if (!identifier.trim() || !pwd.trim()) {
      setErrorMsg('Vui lòng nhập đầy đủ Email / Tên đăng nhập và Mật khẩu do Trung tâm cấp.');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tendangnhap: identifier.trim(), matkhau: pwd.trim() }),
      });

      if (response.ok) {
        const data = await response.json();
        if (!data.success) {
          setErrorMsg(data.message || 'Email / Tên đăng nhập hoặc mật khẩu không chính xác.');
          setLoading(false);
          return;
        }
        const latestDb: DatabaseSchema16Tables = data.db || db;
        if (updateDb && data.db) {
          updateDb(() => latestDb);
        }
        const session = buildSessionFromUser(latestDb, data.user);
        setLoading(false);
        onLoginSuccess(session);
        return;
      }
    } catch {
      // Fallback xác thực cục bộ nếu máy chủ chưa phản hồi
    }

    const res = authenticateUser(db, identifier, pwd);
    setLoading(false);
    if (!res.success || !res.data) {
      setErrorMsg(res.message);
      return;
    }
    onLoginSuccess(res.data);
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await executeLogin(tendangnhapOrEmail, matkhau);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-5 py-4">
      {/* Thanh điều hướng quay lại Trang chủ */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBackToPublic}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#4a4620] hover:text-[#8D8741] bg-white px-4 py-2 rounded-xl border border-[#DAAD86] shadow-sm transition cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Quay lại Trang chủ EngTech Learning
        </button>
      </div>

      {/* KHUNG ĐĂNG NHẬP HỆ THỐNG LMS DUY NHẤT (CHUẨN THỰC TẾ TRUNG TÂM ĐÀO TẠO) */}
      <div className="bg-white rounded-3xl border-2 border-[#DAAD86] shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* CỘT TRÁI (5 CỘT): QUY TRÌNH CẤP TÀI KHOẢN HỌC TẬP CỦA TRUNG TÂM */}
        <div className="lg:col-span-5 bg-gradient-to-br from-[#8D8741] via-[#757034] to-[#4a4620] text-white p-7 flex flex-col justify-between">
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-[#FBEEC1] text-[#8D8741] font-black text-lg flex items-center justify-center shadow-md">
                ET
              </div>
              <div>
                <div className="text-base font-extrabold tracking-tight text-white">
                  MOS Learning
                </div>
                <div className="text-[11px] text-[#FBEEC1]/90 font-medium">
                  Website Hỗ trợ Học tập Tin học Văn phòng Chuẩn MOS
                </div>
              </div>
            </div>

            <div className="pt-1 space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-[#FBEEC1] text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Tin học Văn phòng Chuẩn MOS</span>
              </div>
              <h2 className="text-xl font-extrabold text-white leading-snug">
                Cổng Đăng nhập Học tập MOS Learning
              </h2>
              <p className="text-xs text-[#FBEEC1]/90 leading-relaxed">
                Đăng nhập bằng Email cá nhân hoặc Mã định danh (HVxxx, GVxxx, admin) để vào lớp thực hành MOS Word, MOS Excel, MOS PowerPoint.
              </p>
            </div>

            <div className="space-y-2.5 pt-1">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#FBEEC1]">
                Quy trình học tập thực hành trên hệ thống:
              </div>
              <div className="flex items-start gap-2.5 text-xs text-white/95 bg-black/15 p-2.5 rounded-xl border border-white/10">
                <CheckCircle2 className="w-4 h-4 text-[#FBEEC1] shrink-0 mt-0.5" />
                <span>
                  <strong>1. Cấp tài khoản lớp học:</strong> Quản trị viên cấp tài khoản cho Giảng viên và Học viên rồi thêm trực tiếp vào danh sách lớp MOS.
                </span>
              </div>
              <div className="flex items-start gap-2.5 text-xs text-white/95 bg-black/15 p-2.5 rounded-xl border border-white/10">
                <CheckCircle2 className="w-4 h-4 text-[#FBEEC1] shrink-0 mt-0.5" />
                <span>
                  <strong>2. Tải tệp thực hành mẫu:</strong> Xem lộ trình từng buổi, nghe hướng dẫn thuật ngữ tiếng Anh (.mp3) và tải tệp mẫu .docx, .xlsx, .pptx về làm.
                </span>
              </div>
              <div className="flex items-start gap-2.5 text-xs text-white/95 bg-black/15 p-2.5 rounded-xl border border-white/10">
                <CheckCircle2 className="w-4 h-4 text-[#FBEEC1] shrink-0 mt-0.5" />
                <span>
                  <strong>3. Nộp bài &amp; Xem nhận xét:</strong> Nộp bài trực tuyến đúng hạn, xem điểm chấm (0–10), lời sửa lỗi từng Task và tỷ lệ chuyên cần.
                </span>
              </div>
            </div>
          </div>

          <div className="pt-6 mt-6 border-t border-white/15 flex items-center justify-between text-[11px] text-[#FBEEC1]/80">
            <span className="inline-flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5" /> MOS Word
            </span>
            <span className="inline-flex items-center gap-1">
              <ClipboardCheck className="w-3.5 h-3.5" /> MOS Excel
            </span>
            <span className="inline-flex items-center gap-1">
              <Award className="w-3.5 h-3.5" /> MOS PowerPoint
            </span>
          </div>
        </div>

        {/* CỘT PHẢI (7 CỘT): FORM ĐĂNG NHẬP DUY NHẤT BẰNG EMAIL / TÊN ĐĂNG NHẬP */}
        <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-center">
          <div className="max-w-md mx-auto w-full space-y-6">
            <div className="space-y-1.5">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#8D8741]">
                Cổng Đăng nhập 03 Vai trò
              </span>
              <h3 className="text-2xl font-extrabold text-[#4a4620]">
                Đăng nhập MOS Learning
              </h3>
              <p className="text-xs text-slate-500">
                Nhập <strong>Email</strong> hoặc <strong>Tên đăng nhập</strong> và mật khẩu để truy cập không gian của Quản trị viên, Giảng viên hoặc Học viên.
              </p>
            </div>

            {errorMsg && (
              <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-300 text-rose-900 text-xs font-medium flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <div>{errorMsg}</div>
              </div>
            )}

            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Tên đăng nhập hoặc Email <span className="text-rose-600">*</span>
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="text"
                    autoFocus
                    value={tendangnhapOrEmail}
                    onChange={(e) => setTendangnhapOrEmail(e.target.value)}
                    placeholder="Nhập Email hoặc tên đăng nhập của bạn"
                    className="w-full rounded-xl border border-slate-300 pl-10 pr-3.5 py-2.5 text-sm font-semibold focus:outline-none focus:border-[#8D8741] focus:ring-2 focus:ring-[#8D8741]/20"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Mật khẩu <span className="text-rose-600">*</span>
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={matkhau}
                    onChange={(e) => setMatkhau(e.target.value)}
                    placeholder="Nhập mật khẩu của bạn"
                    className="w-full rounded-xl border border-slate-300 pl-10 pr-10 py-2.5 text-sm font-semibold focus:outline-none focus:border-[#8D8741] focus:ring-2 focus:ring-[#8D8741]/20"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 bg-[#8D8741] hover:bg-[#757033] disabled:opacity-60 text-white font-bold text-sm py-3 px-4 rounded-xl shadow-md transition cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                {loading ? 'Đang kiểm tra tài khoản & khóa học...' : 'Đăng nhập vào Hệ thống'}
              </button>
            </form>

            <div className="p-4 rounded-2xl bg-[#FDF8E6] border border-[#DAAD86]/70 space-y-2 text-xs">
              <div className="font-extrabold text-[#4a4620]">
                Đăng nhập nhanh theo 03 Vai trò mẫu (Mật khẩu chung: 123456):
              </div>
              <div className="grid grid-cols-3 gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => executeLogin('admin', '123456')}
                  className="px-2.5 py-2 rounded-lg bg-[#8D8741] hover:bg-[#757033] text-white font-bold text-[11px] cursor-pointer transition"
                >
                  Quản trị viên
                </button>
                <button
                  type="button"
                  onClick={() => executeLogin('gv.tuan', '123456')}
                  className="px-2.5 py-2 rounded-lg bg-[#659DBD] hover:bg-[#4f86a6] text-white font-bold text-[11px] cursor-pointer transition"
                >
                  Giảng viên MOS
                </button>
                <button
                  type="button"
                  onClick={() => executeLogin('minhanh.tran@gmail.com', '123456')}
                  className="px-2.5 py-2 rounded-lg bg-[#BC986A] hover:bg-[#a68356] text-white font-bold text-[11px] cursor-pointer transition"
                >
                  Học viên MOS
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
