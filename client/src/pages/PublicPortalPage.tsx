// =============================================================================
// ENGTECH LEARNING - HỆ THỐNG QUẢN LÝ ĐÀO TẠO & HỖ TRỢ HỌC TẬP
// Tệp: src/pages/PublicPortalPage.tsx
// Mô tả: Trang chủ công khai (bố cục tham khảo website đào tạo thực tế)
//        Bảng màu: #8D8741 (olive) · #659DBD (xanh) · #DAAD86 (be) · #BC986A (nâu) · #FBEEC1 (kem)
//        Toàn bộ số liệu khóa học, lộ trình, lớp, giảng viên đọc trực tiếp từ CSDL (MySQL WampServer)
// =============================================================================

import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  Download,
  Eye,
  FileText,
  GraduationCap,
  Headphones,
  LayoutDashboard,
  LogIn,
  LogOut,
  Mail,
  MapPin,
  Menu,
  MessageSquareQuote,
  Monitor,
  Paperclip,
  Phone,
  Search,
  Send,
  Star,
  Target,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { DangKyTuVan, DatabaseSchema16Tables } from '../types/database';
import { submitConsultationRequest } from '../services/consultationService';
import { AuthenticatedSession } from '../services/authService';

interface Props {
  db: DatabaseSchema16Tables;
  updateDb: (updater: (prev: DatabaseSchema16Tables) => DatabaseSchema16Tables) => void;
  onGoToLogin: () => void;
  onGoToRegister?: () => void;
  onEnrollClass?: (malop: string) => void;
  session?: AuthenticatedSession | null;
  onGoToWorkspace?: () => void;
  onLogout?: () => void;
}

const NAV_ITEMS = [
  { id: 'trang-chu', label: 'Trang chủ' },
  { id: 'khoa-hoc', label: 'Khóa học' },
  { id: 'lo-trinh', label: 'Lộ trình' },
  { id: 'lich-khai-giang', label: 'Lịch khai giảng' },
  { id: 'giang-vien', label: 'Giảng viên' },
  { id: 'tra-cuu', label: 'Tra cứu tư vấn' },
];

const CARD_COLORS = ['#659DBD', '#8D8741', '#BC986A', '#DAAD86'];

const TRACK_TUITION_FEES: Record<string, string> = {
  'GD-ENG-450': '2.800.000đ',
  'GD-ENG-650': '3.500.000đ',
  'LT-THCB': '2.200.000đ',
};

const FEATURES = [
  {
    icon: Building2,
    title: 'Lớp cố định Phòng – Ca – Giảng viên',
    desc: 'Mỗi lớp học xuyên suốt một phòng, một ca và một giảng viên, giúp lịch học ổn định và dễ theo dõi.',
  },
  {
    icon: Users,
    title: 'Sĩ số tối đa 25 học viên',
    desc: 'Lớp nhỏ để giảng viên theo sát từng học viên, sửa bài và giải đáp kịp thời.',
  },
  {
    icon: Monitor,
    title: 'Phòng máy thực hành 1 người 1 máy',
    desc: 'Khóa Tin học Văn phòng học 100% tại phòng máy, thực hành trực tiếp Word – Excel – PowerPoint.',
  },
  {
    icon: FileText,
    title: 'Học liệu trực tuyến theo từng buổi',
    desc: 'Audio, slide, handout, file thực hành được đăng sau mỗi buổi học, tải về bất cứ lúc nào.',
  },
  {
    icon: MessageSquareQuote,
    title: 'Nộp bài online & nhận xét chi tiết',
    desc: 'Học viên nộp bài trên hệ thống, giảng viên chấm và ghi nhận xét sửa lỗi cụ thể cho từng bài.',
  },
  {
    icon: Award,
    title: 'Giảng viên có chứng chỉ chuyên môn',
    desc: 'Đội ngũ Thạc sĩ, TOEIC 950+ và MOS Master, nhiều năm kinh nghiệm luyện thi và đào tạo.',
  },
];

const PROCESS_STEPS = [
  {
    title: '1. Đăng ký nhận tư vấn',
    desc: 'Chọn khóa học quan tâm và để lại Số điện thoại / Zalo trên website của Trung tâm.',
  },
  {
    title: '2. Tư vấn & Báo giá qua Zalo',
    desc: 'Bộ phận Giáo vụ liên hệ Zalo tư vấn lộ trình, lịch khai giảng và gửi báo giá học phí.',
  },
  {
    title: '3. Chuyển khoản & Cung cấp Email',
    desc: 'Sau khi chuyển khoản học phí, bạn gửi Email cá nhân và thông tin để Trung tâm tạo tài khoản vào lớp.',
  },
  {
    title: '4. Đăng nhập học & Đổi mật khẩu',
    desc: 'Đăng nhập bằng Email của bạn, tự đổi lại mật khẩu theo ý mình và bắt đầu học, tải tài liệu, nộp bài.',
  },
];

const TESTIMONIALS = [
  {
    name: 'Lê Hoàng Nam',
    course: 'TOEIC 450+',
    text: 'Mình mất gốc tiếng Anh nhưng nhờ lộ trình rõ ràng và thầy sửa bài rất kỹ từng câu nên tự tin hơn hẳn khi đi thi.',
  },
  {
    name: 'Nguyễn Thị Thanh Hà',
    course: 'Tin học Văn phòng',
    text: 'Học ở phòng máy, mỗi buổi đều có file thực hành. Giờ mình làm báo cáo Excel ở công ty nhanh hơn rất nhiều.',
  },
  {
    name: 'Trần Ngọc Minh Anh',
    course: 'TOEIC & Tin học VP',
    text: 'Lịch học cố định nên mình học song song được 2 khóa. Tài liệu và bài tập đều xem trên hệ thống rất tiện.',
  },
];

function getInitials(name: string): string {
  return name
    .replace(/^(ThS\.|Cô|Thầy|KS\.)\s*/i, '')
    .split(' ')
    .filter(Boolean)
    .slice(-2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
}

function SectionTitle({
  eyebrow,
  title,
  desc,
  light = false,
}: {
  eyebrow: string;
  title: string;
  desc?: string;
  light?: boolean;
}) {
  return (
    <div className="text-center max-w-2xl mx-auto mb-10">
      <div
        className={`inline-block text-xs font-bold uppercase tracking-[0.2em] mb-2 ${
          light ? 'text-[#FBEEC1]' : 'text-[#BC986A]'
        }`}
      >
        {eyebrow}
      </div>
      <h2
        className={`text-2xl sm:text-3xl font-extrabold leading-tight ${
          light ? 'text-white' : 'text-[#4a4620]'
        }`}
      >
        {title}
      </h2>
      <div className="w-16 h-1 rounded-full bg-[#DAAD86] mx-auto mt-3" />
      {desc && (
        <p className={`mt-3 text-sm ${light ? 'text-white/85' : 'text-slate-600'}`}>{desc}</p>
      )}
    </div>
  );
}

export default function PublicPortalPage({
  db,
  updateDb,
  onGoToLogin,
  onGoToRegister,
  onEnrollClass,
  session,
  onGoToWorkspace,
  onLogout,
}: Props) {
  const [mobileOpen, setMobileOpen] = useState(false);

  // State Màn hình 1.2: Modal Chi tiết Khóa học & Đề cương Buổi học
  const [detailTrackId, setDetailTrackId] = useState<string | null>(null);
  const [detailTab, setDetailTab] = useState<'SYLLABUS' | 'CLASSES'>('SYLLABUS');

  // Form đăng ký tư vấn
  const [hoten, setHoten] = useState('');
  const [sodienthoai, setSodienthoai] = useState('');
  const [email, setEmail] = useState('');
  const [facebookZalo, setFacebookZalo] = useState('');
  const [nhucau, setNhucau] = useState<DangKyTuVan['nhucau']>('Tư vấn lộ trình TOEIC');
  const [makhoahoc, setMakhoahoc] = useState(db.KHOAHOC[0]?.makhoahoc || 'KH-ENG');
  const [magiaidoan, setMagiaidoan] = useState(
    db.GIAIDOAN_LOTRINH.find((g) => g.makhoahoc === (db.KHOAHOC[0]?.makhoahoc || 'KH-ENG'))
      ?.magiaidoan || '',
  );
  const [cauhoi, setCauhoi] = useState('');
  const [submitResult, setSubmitResult] = useState<{
    ok: boolean;
    msg: string;
    phieu?: DangKyTuVan;
  } | null>(null);

  // Lộ trình & tra cứu
  const [selectedTrack, setSelectedTrack] = useState(db.GIAIDOAN_LOTRINH[0]?.magiaidoan || '');
  const [lookupKey, setLookupKey] = useState('');

  const availableStages = db.GIAIDOAN_LOTRINH.filter((g) => g.makhoahoc === makhoahoc);
  const hasAtLeastOneChannel = Boolean(
    sodienthoai.trim() || email.trim() || facebookZalo.trim(),
  );

  // Số liệu thống kê đọc trực tiếp từ CSDL
  const activeClasses = db.LOPHOC.filter(
    (l) => l.trangthai === 'Đang học' || l.trangthai === 'Đang tuyển sinh',
  );
  const totalStudentsLearning = db.LOPHOC.reduce((sum, l) => sum + l.siso_hientai, 0);
  const stats = [
    { value: db.GIAIDOAN_LOTRINH.length, label: 'Lộ trình đào tạo', icon: Target },
    { value: activeClasses.length, label: 'Lớp đang mở', icon: Calendar },
    { value: totalStudentsLearning, label: 'Học viên đang theo học', icon: Users },
    { value: db.GIANGVIEN.length, label: 'Giảng viên chuyên môn', icon: GraduationCap },
  ];

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setMobileOpen(false);
  };

  const handleCourseSelect = (khCode: string, gdCode?: string) => {
    setMakhoahoc(khCode);
    if (gdCode) {
      setMagiaidoan(gdCode);
    } else {
      const first = db.GIAIDOAN_LOTRINH.find((g) => g.makhoahoc === khCode);
      setMagiaidoan(first?.magiaidoan || '');
    }
    setNhucau(khCode === 'KH-ENG' ? 'Tư vấn lộ trình TOEIC' : 'Tư vấn Tin học VP');
  };

  const handleRegisterFor = (khCode: string, gdCode?: string) => {
    handleCourseSelect(khCode, gdCode);
    scrollTo('dang-ky');
  };

  const handleSubmit = (e: React.FormEvent) => {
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
      setSubmitResult({ ok: false, msg: result.message });
      return;
    }
    updateDb(() => nextDb);
    setSubmitResult({ ok: true, msg: result.message, phieu: result.data });
    setHoten('');
    setSodienthoai('');
    setEmail('');
    setFacebookZalo('');
    setCauhoi('');
  };

  const keyword = lookupKey.trim().toLowerCase();
  const lookupResults =
    keyword.length >= 3
      ? db.DANGKY_TUVAN.filter(
          (p) =>
            p.maphieu.toLowerCase().includes(keyword) ||
            (p.sodienthoai && p.sodienthoai.includes(keyword)) ||
            (p.email && p.email.toLowerCase().includes(keyword)),
        )
      : [];

  const trackLessons = db.KHUNG_BAIHOC.filter((k) => k.magiaidoan === selectedTrack).sort(
    (a, b) => a.buoithu - b.buoithu,
  );
  const currentTrack = db.GIAIDOAN_LOTRINH.find((g) => g.magiaidoan === selectedTrack);
  const currentTrackCourse = db.KHOAHOC.find((k) => k.makhoahoc === currentTrack?.makhoahoc);

  return (
    <div className="bg-[#FDF8E6] text-slate-800">
      {/* ===================== TOP BAR LIÊN HỆ ===================== */}
      <div className="bg-[#8D8741] text-[#FBEEC1] text-xs">
        <div className="max-w-7xl mx-auto px-4 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span className="inline-flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5" /> Hotline: 0909 123 456
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5" /> tuvan@engtechlearning.edu.vn
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" /> Số 25 Nguyễn Văn Cừ, Quận 5, TP.HCM
            </span>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => scrollTo('tra-cuu')} className="hover:text-white">
              Tra cứu yêu cầu tư vấn
            </button>
            <span className="opacity-50">|</span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" /> 08:00 – 21:00 (T2 – CN)
            </span>
          </div>
        </div>
      </div>

      {/* ===================== MAIN NAV ===================== */}
      <nav className="bg-white sticky top-0 z-40 shadow-sm border-b-4 border-[#DAAD86]">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <button onClick={() => scrollTo('trang-chu')} className="flex items-center gap-2.5">
            <div className="w-11 h-11 rounded-xl bg-[#8D8741] text-[#FBEEC1] flex items-center justify-center font-black text-lg shadow">
              ET
            </div>
            <div className="text-left leading-tight">
              <div className="text-lg font-extrabold text-[#4a4620]">
                EngTech <span className="text-[#659DBD]">Learning</span>
              </div>
              <div className="text-[10px] font-semibold uppercase tracking-wider text-[#BC986A]">
                Ngoại ngữ &amp; Tin học Văn phòng
              </div>
            </div>
          </button>

          <div className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:text-[#8D8741] hover:bg-[#FBEEC1]/60 transition"
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-2">
            <button
              onClick={() => scrollTo('dang-ky')}
              className="px-4 py-2 rounded-xl text-sm font-bold text-[#8D8741] border-2 border-[#8D8741] hover:bg-[#8D8741] hover:text-white transition"
            >
              Đăng ký tư vấn
            </button>
            {session ? (
              <>
                <button
                  onClick={onGoToWorkspace}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-bold bg-[#659DBD] hover:bg-[#4f87a8] text-white shadow transition"
                >
                  <LayoutDashboard className="w-4 h-4" /> Vào hệ thống
                </button>
                <button
                  onClick={onLogout}
                  title={`Đăng xuất (${session.displayName})`}
                  className="p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </>
            ) : (
              <button
                onClick={onGoToLogin}
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl text-sm font-bold bg-[#659DBD] hover:bg-[#4f87a8] text-white shadow transition cursor-pointer"
              >
                <LogIn className="w-4 h-4" /> Đăng nhập
              </button>
            )}
          </div>

          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden p-2 rounded-lg border border-slate-200 text-slate-700"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="lg:hidden border-t border-slate-100 bg-white px-4 py-3 space-y-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="block w-full text-left px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:bg-[#FBEEC1]/60"
              >
                {item.label}
              </button>
            ))}
            <div className="flex gap-2 pt-2">
              <button
                onClick={() => scrollTo('dang-ky')}
                className="flex-1 px-4 py-2 rounded-xl text-sm font-bold text-[#8D8741] border-2 border-[#8D8741]"
              >
                Đăng ký tư vấn
              </button>
              <button
                onClick={session ? onGoToWorkspace : onGoToLogin}
                className="flex-1 px-4 py-2 rounded-xl text-sm font-bold bg-[#659DBD] text-white"
              >
                {session ? 'Vào hệ thống' : 'Đăng nhập'}
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* ===================== HERO + FORM ĐĂNG KÝ ===================== */}
      <section
        id="trang-chu"
        className="relative overflow-hidden bg-gradient-to-br from-[#659DBD] via-[#5b8fae] to-[#8D8741] scroll-mt-24"
      >
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#FBEEC1]/15" />
        <div className="absolute -bottom-32 -left-20 w-[28rem] h-[28rem] rounded-full bg-[#DAAD86]/20" />

        <div className="relative max-w-7xl mx-auto px-4 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 text-white space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-white/30 text-xs font-semibold">
              <Star className="w-3.5 h-3.5 text-[#FBEEC1]" /> Khai giảng liên tục các lớp TOEIC &amp; Tin học VP
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
              Học <span className="text-[#FBEEC1]">TOEIC</span> &amp;{' '}
              <span className="text-[#FBEEC1]">Tin học Văn phòng</span>
              <br />
              để tự tin đi làm
            </h1>
            <p className="text-sm sm:text-base text-white/90 max-w-xl leading-relaxed">
              Lộ trình rõ ràng theo mục tiêu đầu ra, lớp học cố định phòng – ca – giảng viên, học liệu
              và bài tập trực tuyến sau từng buổi học. Giảng viên chấm và nhận xét chi tiết từng bài làm.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
              {[
                'TOEIC 450+ và 650+ theo 2 giai đoạn',
                'Tin học VP thực hành 100% phòng máy',
                'Sĩ số tối đa 25 học viên/lớp',
                'Tài khoản học tập trực tuyến riêng',
              ].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#FBEEC1] shrink-0" /> {t}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => scrollTo('khoa-hoc')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#FBEEC1] text-[#4a4620] font-extrabold text-sm shadow-lg hover:bg-white transition"
              >
                Xem khóa học <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => scrollTo('lich-khai-giang')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border-2 border-white/80 text-white font-bold text-sm hover:bg-white/10 transition"
              >
                <Calendar className="w-4 h-4" /> Lịch khai giảng
              </button>
            </div>
          </div>

          {/* FORM ĐĂNG KÝ TƯ VẤN */}
          <div id="dang-ky" className="lg:col-span-5 scroll-mt-28">
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
              <div className="bg-[#8D8741] px-6 py-4 text-white">
                <h3 className="text-lg font-extrabold">Đăng ký tư vấn miễn phí</h3>
                <p className="text-xs text-[#FBEEC1]">
                  Để lại thông tin, bộ phận tư vấn sẽ liên hệ trong thời gian sớm nhất
                </p>
              </div>
              <form onSubmit={handleSubmit} className="p-6 space-y-3 text-sm">
                {submitResult && (
                  <div
                    className={`p-3.5 rounded-xl border text-xs space-y-1.5 ${
                      submitResult.ok
                        ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                        : 'bg-rose-50 border-rose-300 text-rose-900'
                    }`}
                  >
                    <div className="font-extrabold flex items-center gap-1.5">
                      {submitResult.ok && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                      <span>{submitResult.msg}</span>
                    </div>
                    {submitResult.phieu && (
                      <div className="pt-1 border-t border-emerald-200 flex flex-wrap items-center justify-between gap-2">
                        <span>
                          Mã phiếu: <strong className="text-emerald-800">{submitResult.phieu.maphieu}</strong> ({submitResult.phieu.hoten})
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setLookupKey(submitResult.phieu!.maphieu);
                            scrollTo('tra-cuu');
                          }}
                          className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px]"
                        >
                          Xem phiếu vừa gửi ↓
                        </button>
                      </div>
                    )}
                  </div>
                )}
                <input
                  type="text"
                  value={hoten}
                  onChange={(e) => {
                    setHoten(e.target.value);
                    if (submitResult?.ok) setSubmitResult(null);
                  }}
                  placeholder="Họ và tên *"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 focus:outline-none focus:border-[#659DBD] focus:ring-2 focus:ring-[#659DBD]/20"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={sodienthoai}
                    onChange={(e) => {
                      setSodienthoai(e.target.value);
                      if (submitResult) setSubmitResult(null);
                    }}
                    placeholder="Số điện thoại"
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 focus:outline-none focus:border-[#659DBD]"
                  />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (submitResult) setSubmitResult(null);
                    }}
                    placeholder="Email"
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 focus:outline-none focus:border-[#659DBD]"
                  />
                </div>
                <input
                  type="text"
                  value={facebookZalo}
                  onChange={(e) => {
                    setFacebookZalo(e.target.value);
                    if (submitResult) setSubmitResult(null);
                  }}
                  placeholder="Zalo / Link Facebook"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 focus:outline-none focus:border-[#659DBD]"
                />
                {hasAtLeastOneChannel && (
                  <p className="text-[11px] text-emerald-700 font-semibold">
                    ✓ Đã nhập thông tin liên hệ hợp lệ
                  </p>
                )}
                <div className="grid grid-cols-2 gap-2">
                  <select
                    value={makhoahoc}
                    onChange={(e) => handleCourseSelect(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2.5 bg-white"
                  >
                    {db.KHOAHOC.map((k) => (
                      <option key={k.makhoahoc} value={k.makhoahoc}>
                        {k.tenkhoahoc}
                      </option>
                    ))}
                  </select>
                  <select
                    value={magiaidoan}
                    onChange={(e) => setMagiaidoan(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2.5 bg-white"
                  >
                    {availableStages.map((g) => (
                      <option key={g.magiaidoan} value={g.magiaidoan}>
                        {g.mucdiem_muctieu || 'Lộ trình chuẩn'} ({g.sobuoi} buổi)
                      </option>
                    ))}
                  </select>
                </div>
                <select
                  value={nhucau}
                  onChange={(e) => setNhucau(e.target.value as DangKyTuVan['nhucau'])}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2.5 bg-white"
                >
                  <option value="Tư vấn lộ trình TOEIC">Tư vấn lộ trình TOEIC</option>
                  <option value="Tư vấn Tin học VP">Tư vấn Tin học VP</option>
                  <option value="Tìm hiểu khóa học">Tìm hiểu khóa học</option>
                  <option value="Hỏi lịch khai giảng">Hỏi lịch khai giảng</option>
                </select>
                <textarea
                  rows={2}
                  value={cauhoi}
                  onChange={(e) => setCauhoi(e.target.value)}
                  placeholder="Câu hỏi hoặc khung giờ bạn muốn học..."
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 focus:outline-none focus:border-[#659DBD]"
                />
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#DAAD86] hover:bg-[#BC986A] text-[#3d3a1c] font-extrabold py-3 rounded-xl shadow transition"
                >
                  <Send className="w-4 h-4" /> Gửi đăng ký tư vấn
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== THỐNG KÊ ===================== */}
      <section className="relative -mt-8 z-10">
        <div className="max-w-6xl mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-xl border border-[#DAAD86]/40 grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-slate-100">
            {stats.map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.label} className="p-6 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#FBEEC1] text-[#8D8741] flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-extrabold text-[#659DBD]">
                      {s.value}+
                    </div>
                    <div className="text-xs font-semibold text-slate-600">{s.label}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================== KHÓA HỌC NỔI BẬT ===================== */}
      <section id="khoa-hoc" className="max-w-7xl mx-auto px-4 py-16 scroll-mt-24">
        <SectionTitle
          eyebrow="Khóa học"
          title="Các khóa học nổi bật tại EngTech Learning"
          desc="Chọn lộ trình phù hợp với mục tiêu của bạn – mỗi lộ trình có khung bài học chuẩn theo từng buổi."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {db.GIAIDOAN_LOTRINH.map((gd, idx) => {
            const kh = db.KHOAHOC.find((k) => k.makhoahoc === gd.makhoahoc);
            const isEng = gd.makhoahoc === 'KH-ENG';
            const Icon = isEng ? Headphones : Monitor;
            const color = CARD_COLORS[idx % CARD_COLORS.length];
            const openClasses = db.LOPHOC.filter(
              (l) => l.magiaidoan === gd.magiaidoan && l.trangthai !== 'Đã hủy',
            ).length;
            const skills = Array.from(
              new Set(
                db.KHUNG_BAIHOC.filter((k) => k.magiaidoan === gd.magiaidoan).map(
                  (k) => k.kynang_trongtam,
                ),
              ),
            );
            return (
              <div
                key={gd.magiaidoan}
                className="group bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition"
              >
                <div className="relative h-40 flex items-center justify-center" style={{ backgroundColor: color }}>
                  <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-black/10" />
                  <Icon className="relative w-16 h-16 text-white/90" />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 text-[11px] font-bold text-[#4a4620]">
                    {kh?.tenkhoahoc.split('(')[0].trim()}
                  </span>
                  {gd.mucdiem_muctieu && (
                    <span className="absolute bottom-3 right-3 px-3 py-1 rounded-lg bg-[#FBEEC1] text-sm font-extrabold text-[#8D8741]">
                      {gd.mucdiem_muctieu}
                    </span>
                  )}
                </div>
                <div className="p-5 space-y-3">
                  <h3 className="text-base font-extrabold text-[#4a4620] leading-snug min-h-[3rem]">
                    {gd.tenlotrinh}
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {skills.map((s) => (
                      <span
                        key={s}
                        className="px-2 py-0.5 rounded-md bg-[#FBEEC1]/70 text-[11px] font-semibold text-[#8D8741]"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-600 border-t border-slate-100 pt-3">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#659DBD]" /> {gd.sobuoi} buổi
                    </span>
                    <span className="font-extrabold text-[#8D8741]">
                      Học phí: {TRACK_TUITION_FEES[gd.magiaidoan] || '2.500.000đ'}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#659DBD]" /> {openClasses} lớp mở
                    </span>
                  </div>
                  <div className="flex gap-2 pt-1">
                    <button
                      onClick={() => {
                        setDetailTrackId(gd.magiaidoan);
                        setDetailTab('SYLLABUS');
                      }}
                      className="flex-1 inline-flex items-center justify-center gap-1 px-3 py-2 rounded-xl border-2 border-[#659DBD] text-[#659DBD] text-xs font-extrabold hover:bg-[#659DBD] hover:text-white transition"
                    >
                      <Eye className="w-3.5 h-3.5" /> Chi tiết &amp; Đề cương
                    </button>
                    <button
                      onClick={() => {
                        setDetailTrackId(gd.magiaidoan);
                        setDetailTab('CLASSES');
                      }}
                      className="flex-1 px-3 py-2 rounded-xl bg-[#8D8741] hover:bg-[#757033] text-white text-xs font-extrabold transition"
                    >
                      Chọn lớp học
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ===================== LỘ TRÌNH HỌC ===================== */}
      <section id="lo-trinh" className="bg-[#FBEEC1]/60 py-16 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4">
          <SectionTitle
            eyebrow="Lộ trình"
            title="Lộ trình học tập rõ ràng theo từng buổi"
            desc="Khung bài học chuẩn được áp dụng cho mọi lớp – bạn biết trước mỗi buổi sẽ học gì."
          />
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {db.GIAIDOAN_LOTRINH.map((gd) => (
              <button
                key={gd.magiaidoan}
                onClick={() => setSelectedTrack(gd.magiaidoan)}
                className={`px-4 py-2 rounded-full text-sm font-bold border-2 transition ${
                  selectedTrack === gd.magiaidoan
                    ? 'bg-[#8D8741] border-[#8D8741] text-white shadow'
                    : 'bg-white border-[#DAAD86] text-[#8D8741] hover:bg-[#FBEEC1]'
                }`}
              >
                {gd.mucdiem_muctieu ? `TOEIC – ${gd.mucdiem_muctieu}` : 'Tin học Văn phòng'}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4 bg-white rounded-2xl shadow-sm border border-[#DAAD86]/50 p-6 space-y-4 h-fit">
              <div className="text-xs font-bold uppercase text-[#BC986A]">
                {currentTrackCourse?.tenkhoahoc}
              </div>
              <h3 className="text-xl font-extrabold text-[#4a4620]">{currentTrack?.tenlotrinh}</h3>
              <p className="text-sm text-slate-600">{currentTrackCourse?.mota}</p>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-[#659DBD]/10 text-center">
                  <div className="text-2xl font-extrabold text-[#659DBD]">{currentTrack?.sobuoi}</div>
                  <div className="text-[11px] font-semibold text-slate-600">Tổng số buổi</div>
                </div>
                <div className="p-3 rounded-xl bg-[#DAAD86]/20 text-center">
                  <div className="text-lg font-extrabold text-[#8D8741]">
                    {currentTrack?.mucdiem_muctieu || 'MOS'}
                  </div>
                  <div className="text-[11px] font-semibold text-slate-600">Mục tiêu đầu ra</div>
                </div>
              </div>
              {currentTrack && (
                <button
                  onClick={() => handleRegisterFor(currentTrack.makhoahoc, currentTrack.magiaidoan)}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#659DBD] hover:bg-[#4f87a8] text-white text-sm font-bold"
                >
                  Tư vấn lộ trình này <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="lg:col-span-8">
              <div className="relative pl-8 space-y-4">
                <div className="absolute left-3 top-2 bottom-2 w-0.5 bg-[#DAAD86]" />
                {trackLessons.length === 0 && (
                  <div className="text-sm text-slate-500">Khung bài học đang được cập nhật.</div>
                )}
                {trackLessons.map((lesson) => (
                  <div key={lesson.makhung} className="relative">
                    <div className="absolute -left-[26px] top-4 w-5 h-5 rounded-full bg-[#8D8741] border-4 border-[#FBEEC1]" />
                    <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm hover:border-[#659DBD] transition">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-extrabold text-[#659DBD] uppercase">
                          Buổi {lesson.buoithu}
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-[#FBEEC1] text-[11px] font-bold text-[#8D8741]">
                          {lesson.kynang_trongtam}
                        </span>
                      </div>
                      <div className="font-bold text-slate-800 mt-1">{lesson.tenbaihoc}</div>
                      {lesson.tomtat_noidung && (
                        <p className="text-xs text-slate-600 mt-1">{lesson.tomtat_noidung}</p>
                      )}
                    </div>
                  </div>
                ))}
                {currentTrack && trackLessons.length > 0 && trackLessons.length < currentTrack.sobuoi && (
                  <div className="relative text-xs font-semibold text-[#BC986A] pl-1">
                    … và {currentTrack.sobuoi - trackLessons.length} buổi tiếp theo trong lộ trình
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== VÌ SAO CHỌN ===================== */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <SectionTitle
          eyebrow="Vì sao chọn chúng tôi"
          title="Học hiệu quả – Theo dõi tiến độ minh bạch"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((f, idx) => {
            const Icon = f.icon;
            const color = CARD_COLORS[idx % CARD_COLORS.length];
            return (
              <div
                key={f.title}
                className="bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-lg transition"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-white mb-4"
                  style={{ backgroundColor: color }}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-extrabold text-[#4a4620]">{f.title}</h3>
                <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ===================== LỊCH KHAI GIẢNG ===================== */}
      <section id="lich-khai-giang" className="bg-[#659DBD] py-16 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4">
          <SectionTitle
            light
            eyebrow="Lịch khai giảng"
            title="Các lớp đang tuyển sinh & đang học"
            desc="Số chỗ trống được cập nhật trực tiếp từ hệ thống quản lý đào tạo."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {db.LOPHOC.filter((l) => l.trangthai !== 'Đã hủy').map((l) => {
              const gd = db.GIAIDOAN_LOTRINH.find((g) => g.magiaidoan === l.magiaidoan);
              const phong = db.PHONGHOC.find((p) => p.maphong === l.maphong);
              const ca = db.CAHOC.find((c) => c.macahoc === l.macahoc);
              const gv = db.GIANGVIEN.find((g) => g.magv === l.magv);
              const choTrong = Math.max(0, l.siso_toida - l.siso_hientai);
              const pct = Math.min(100, Math.round((l.siso_hientai / l.siso_toida) * 100));
              const isRecruiting = l.trangthai === 'Đang tuyển sinh';
              return (
                <div key={l.malop} className="bg-white rounded-2xl shadow-lg p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                        isRecruiting
                          ? 'bg-[#DAAD86]/30 text-[#8D8741]'
                          : l.trangthai === 'Đã kết thúc'
                            ? 'bg-slate-100 text-slate-500'
                            : 'bg-[#659DBD]/15 text-[#3f7697]'
                      }`}
                    >
                      {l.trangthai}
                    </span>
                    <span className="text-[11px] font-mono font-bold text-slate-400">{l.malop}</span>
                  </div>
                  <h3 className="font-extrabold text-[#4a4620] leading-snug">{l.tenlop}</h3>
                  <div className="text-xs text-slate-600 space-y-1.5">
                    <div className="flex items-center gap-2">
                      <BookOpen className="w-3.5 h-3.5 text-[#BC986A]" /> {gd?.tenlotrinh}
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-[#BC986A]" /> Khai giảng: <strong>{l.ngaykhaigiang}</strong>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-[#BC986A]" /> {ca?.tencahoc}
                    </div>
                    <div className="flex items-center gap-2">
                      <Building2 className="w-3.5 h-3.5 text-[#BC986A]" /> {phong?.tenphong}
                    </div>
                    <div className="flex items-center gap-2">
                      <GraduationCap className="w-3.5 h-3.5 text-[#BC986A]" /> {gv?.hoten}
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-[11px] font-semibold mb-1">
                      <span className="text-slate-500">
                        Sĩ số {l.siso_hientai}/{l.siso_toida}
                      </span>
                      <span className={choTrong > 0 ? 'text-[#8D8741]' : 'text-rose-600'}>
                        {choTrong > 0 ? `Còn ${choTrong} chỗ` : 'Đã đủ chỗ'}
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${pct}%`,
                          backgroundColor: choTrong > 0 ? '#DAAD86' : '#e11d48',
                        }}
                      />
                    </div>
                  </div>
                  <button
                    disabled={choTrong === 0 || l.trangthai === 'Đã kết thúc'}
                    onClick={() => {
                      if (gd) {
                        handleCourseSelect(gd.makhoahoc, gd.magiaidoan);
                      }
                      setCauhoi(
                        `Mình muốn đăng ký học lớp [${l.malop}] ${l.tenlop} (Khai giảng: ${l.ngaykhaigiang}). Nhờ Trung tâm tư vấn và cấp tài khoản học tập qua Email giúp mình.`,
                      );
                      scrollTo('dang-ky');
                    }}
                    className="w-full py-2.5 rounded-xl bg-[#8D8741] hover:bg-[#757033] disabled:bg-slate-300 disabled:cursor-not-allowed text-white text-xs font-extrabold shadow-sm transition cursor-pointer"
                  >
                    {choTrong === 0 || l.trangthai === 'Đã kết thúc'
                      ? 'Lớp đã đủ chỗ (Chọn lớp khác)'
                      : 'Đăng ký tư vấn lớp này →'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================== QUY TRÌNH ===================== */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <SectionTitle eyebrow="Quy trình" title="4 bước để bắt đầu học tại EngTech Learning" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PROCESS_STEPS.map((step, idx) => (
            <div key={step.title} className="relative bg-white rounded-2xl border border-slate-200 p-6 text-center">
              <div className="w-12 h-12 rounded-full bg-[#DAAD86] text-[#3d3a1c] font-black text-lg flex items-center justify-center mx-auto mb-3">
                {idx + 1}
              </div>
              <h3 className="font-extrabold text-[#4a4620]">{step.title}</h3>
              <p className="text-xs text-slate-600 mt-1.5">{step.desc}</p>
              {idx < PROCESS_STEPS.length - 1 && (
                <ChevronRight className="hidden lg:block absolute -right-4 top-1/2 -translate-y-1/2 w-6 h-6 text-[#BC986A]" />
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ===================== GIẢNG VIÊN ===================== */}
      <section id="giang-vien" className="bg-[#FBEEC1]/60 py-16 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4">
          <SectionTitle
            eyebrow="Đội ngũ"
            title="Giảng viên giàu kinh nghiệm"
            desc="Giảng viên được phân công cố định cho từng lớp, đồng hành cùng học viên suốt khóa học."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {db.GIANGVIEN.filter((g) => g.trangthai === 'Đang dạy').map((g, idx) => {
              const classCount = db.LOPHOC.filter((l) => l.magv === g.magv).length;
              return (
                <div key={g.magv} className="bg-white rounded-2xl shadow-sm border border-[#DAAD86]/50 p-6 text-center">
                  <div
                    className="w-20 h-20 rounded-full mx-auto flex items-center justify-center text-white text-2xl font-black shadow"
                    style={{ backgroundColor: CARD_COLORS[idx % CARD_COLORS.length] }}
                  >
                    {getInitials(g.hoten)}
                  </div>
                  <h3 className="mt-4 font-extrabold text-[#4a4620]">{g.hoten}</h3>
                  <div className="text-xs font-bold text-[#659DBD] mt-0.5">
                    {g.chuyenmon === 'TIN_HOC' ? 'Tổ Tin học Văn phòng' : 'Tổ Tiếng Anh TOEIC'}
                  </div>
                  <p className="text-xs text-slate-600 mt-2">{g.bangcap}</p>
                  <div className="mt-3 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FBEEC1] text-[11px] font-bold text-[#8D8741]">
                    <Calendar className="w-3 h-3" /> Phụ trách {classCount} lớp
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================== CẢM NHẬN HỌC VIÊN ===================== */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <SectionTitle eyebrow="Cảm nhận" title="Học viên nói gì về EngTech Learning" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, idx) => (
            <div key={t.name} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <div className="flex gap-0.5 mb-3">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="w-4 h-4 fill-[#DAAD86] text-[#DAAD86]" />
                ))}
              </div>
              <p className="text-sm text-slate-700 leading-relaxed italic">“{t.text}”</p>
              <div className="flex items-center gap-3 mt-5 pt-4 border-t border-slate-100">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold"
                  style={{ backgroundColor: CARD_COLORS[(idx + 1) % CARD_COLORS.length] }}
                >
                  {getInitials(t.name)}
                </div>
                <div>
                  <div className="font-bold text-[#4a4620] text-sm">{t.name}</div>
                  <div className="text-[11px] text-[#BC986A] font-semibold">Học viên {t.course}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===================== TRA CỨU + CTA ===================== */}
      <section id="tra-cuu" className="scroll-mt-24 pb-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="rounded-3xl bg-gradient-to-r from-[#8D8741] to-[#BC986A] p-8 sm:p-10 text-white grid grid-cols-1 lg:grid-cols-2 gap-8 items-center shadow-xl">
            <div className="space-y-3">
              <h2 className="text-2xl sm:text-3xl font-extrabold">Tra cứu yêu cầu tư vấn của bạn</h2>
              <p className="text-sm text-white/90">
                Nhập mã yêu cầu (VD: TV-2026-008), số điện thoại hoặc email đã đăng ký để xem trạng thái
                liên hệ và phản hồi từ bộ phận tư vấn.
              </p>
              <button
                onClick={() => scrollTo('dang-ky')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FBEEC1] text-[#4a4620] text-sm font-extrabold hover:bg-white"
              >
                Chưa đăng ký? Đăng ký tư vấn ngay <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <div className="bg-white rounded-2xl p-5 text-slate-800 space-y-3">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  value={lookupKey}
                  onChange={(e) => setLookupKey(e.target.value)}
                  placeholder="Mã yêu cầu / Số điện thoại / Email"
                  className="w-full rounded-xl border border-slate-300 pl-9 pr-3 py-2.5 text-sm focus:outline-none focus:border-[#659DBD]"
                />
              </div>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {keyword.length > 0 && keyword.length < 3 && (
                  <p className="text-xs text-slate-500">Nhập ít nhất 3 ký tự để tra cứu.</p>
                )}
                {keyword.length >= 3 && lookupResults.length === 0 && (
                  <p className="text-xs text-slate-500">Không tìm thấy yêu cầu tư vấn phù hợp.</p>
                )}
                {lookupResults.map((p) => (
                  <div key={p.maphieu} className="p-3 rounded-xl bg-[#FBEEC1]/50 border border-[#DAAD86]/50 text-xs space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-[#4a4620]">
                        {p.maphieu} – {p.hoten}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full font-bold text-[10px] ${
                          p.trangthai === 'Đã liên lạc'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {p.trangthai}
                      </span>
                    </div>
                    <div className="text-slate-600">Gửi lúc: {p.ngaygui}</div>
                    {p.ghichu_tuvan && (
                      <div className="text-[#3f7697] font-medium">
                        Phản hồi{p.kenh_lienlac ? ` (qua ${p.kenh_lienlac})` : ''}: {p.ghichu_tuvan}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== FOOTER ===================== */}
      <footer className="bg-[#4a4620] text-[#FBEEC1]/85">
        <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-sm">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-[#DAAD86] text-[#4a4620] flex items-center justify-center font-black">
                ET
              </div>
              <div className="text-lg font-extrabold text-white">EngTech Learning</div>
            </div>
            <p className="text-xs leading-relaxed">
              Trung tâm đào tạo Tiếng Anh TOEIC và Tin học Văn phòng với lộ trình rõ ràng, lớp học cố
              định và hệ thống hỗ trợ học tập trực tuyến.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-white mb-3">Khóa học</h4>
            <ul className="space-y-2 text-xs">
              {db.GIAIDOAN_LOTRINH.map((gd) => (
                <li key={gd.magiaidoan}>
                  <button
                    onClick={() => {
                      setSelectedTrack(gd.magiaidoan);
                      scrollTo('lo-trinh');
                    }}
                    className="hover:text-white text-left"
                  >
                    {gd.mucdiem_muctieu ? `TOEIC ${gd.mucdiem_muctieu}` : 'Tin học Văn phòng chuẩn'}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-3">Liên kết</h4>
            <ul className="space-y-2 text-xs">
              {NAV_ITEMS.map((n) => (
                <li key={n.id}>
                  <button onClick={() => scrollTo(n.id)} className="hover:text-white">
                    {n.label}
                  </button>
                </li>
              ))}
              <li>
                <button onClick={session ? onGoToWorkspace : onGoToLogin} className="hover:text-white">
                  {session ? 'Vào hệ thống' : 'Đăng nhập học viên / nhân viên'}
                </button>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-3">Liên hệ</h4>
            <ul className="space-y-2.5 text-xs">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 shrink-0 text-[#DAAD86]" /> Số 25 Nguyễn Văn Cừ, Quận 5, TP.HCM
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#DAAD86]" /> 0909 123 456
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#DAAD86]" /> tuvan@engtechlearning.edu.vn
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#DAAD86]" /> 08:00 – 21:00, Thứ 2 – Chủ nhật
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 py-4 text-center text-[11px] text-[#FBEEC1]/60">
          © {new Date().getFullYear()} EngTech Learning. Hệ thống Quản lý Đào tạo &amp; Hỗ trợ Học tập.
        </div>
      </footer>

      {/* ===================== MÀN HÌNH 1.2: MODAL CHI TIẾT KHÓA HỌC, ĐỀ CƯƠNG & CHỌN LỚP ===================== */}
      {detailTrackId &&
        (() => {
          const gd = db.GIAIDOAN_LOTRINH.find((g) => g.magiaidoan === detailTrackId);
          if (!gd) return null;
          const kh = db.KHOAHOC.find((k) => k.makhoahoc === gd.makhoahoc);
          const syllabus = db.KHUNG_BAIHOC.filter((k) => k.magiaidoan === gd.magiaidoan).sort(
            (a, b) => a.buoithu - b.buoithu,
          );
          const classes = db.LOPHOC.filter(
            (l) => l.magiaidoan === gd.magiaidoan && l.trangthai !== 'Đã hủy',
          );

          return (
            <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
              <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl border-2 border-[#DAAD86] overflow-hidden">
                {/* Header Modal Chi tiết Khóa học */}
                <div className="bg-gradient-to-r from-[#8D8741] to-[#659DBD] text-white p-6 flex items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-white/20 text-xs font-bold text-[#FBEEC1]">
                      <span>Mã lộ trình: {gd.magiaidoan}</span>
                      <span>•</span>
                      <span>{kh?.tenkhoahoc}</span>
                    </div>
                    <h2 className="text-xl sm:text-2xl font-extrabold">{gd.tenlotrinh}</h2>
                    <p className="text-xs sm:text-sm text-white/90">{kh?.mota}</p>
                    <div className="flex flex-wrap gap-3 pt-1 text-xs font-bold">
                      <span className="px-3 py-1 rounded-lg bg-[#FBEEC1] text-[#4a4620]">
                        Thời lượng: {gd.sobuoi} buổi chuẩn
                      </span>
                      <span className="px-3 py-1 rounded-lg bg-[#FBEEC1] text-[#8D8741]">
                        Học phí trọn khóa: {TRACK_TUITION_FEES[gd.magiaidoan] || '2.500.000đ'}
                      </span>
                      <span className="px-3 py-1 rounded-lg bg-white/20 text-white">
                        Mục tiêu đầu ra: {gd.mucdiem_muctieu || 'Chuẩn CNTT Văn phòng'}
                      </span>
                      <span className="px-3 py-1 rounded-lg bg-white/20 text-white">
                        Đang mở: {classes.length} lớp học
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => setDetailTrackId(null)}
                    className="p-2 rounded-xl bg-white/20 hover:bg-white/30 text-white transition"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Thanh chuyển Tab trong Chi tiết Khóa học */}
                <div className="flex border-b border-slate-200 bg-[#FDF8E6] px-6 pt-3 gap-2">
                  <button
                    onClick={() => setDetailTab('SYLLABUS')}
                    className={`px-4 py-2.5 rounded-t-xl text-xs sm:text-sm font-extrabold border-t border-x transition ${
                      detailTab === 'SYLLABUS'
                        ? 'bg-white text-[#8D8741] border-[#DAAD86]'
                        : 'bg-transparent text-slate-600 border-transparent hover:text-[#4a4620]'
                    }`}
                  >
                    1. Đề cương Bài học Chuẩn &amp; Tài liệu Mẫu ({syllabus.length} buổi tiêu biểu)
                  </button>
                  <button
                    onClick={() => setDetailTab('CLASSES')}
                    className={`px-4 py-2.5 rounded-t-xl text-xs sm:text-sm font-extrabold border-t border-x transition ${
                      detailTab === 'CLASSES'
                        ? 'bg-white text-[#659DBD] border-[#DAAD86]'
                        : 'bg-transparent text-slate-600 border-transparent hover:text-[#4a4620]'
                    }`}
                  >
                    2. Danh sách Lớp học Đang mở &amp; Đăng ký Học ({classes.length} lớp)
                  </button>
                </div>

                {/* Nội dung cuộn bên trong Modal */}
                <div className="p-6 overflow-y-auto space-y-4 flex-1 text-xs">
                  {detailTab === 'SYLLABUS' && (
                    <div className="space-y-3">
                      <div className="p-3.5 rounded-xl bg-[#FBEEC1]/60 border border-[#DAAD86] flex flex-wrap items-center justify-between gap-2">
                        <div className="font-bold text-[#4a4620]">
                          Khung chương trình chuẩn được đồng bộ tự động vào từng lớp học khi khai giảng.
                        </div>
                        <button
                          onClick={() => setDetailTab('CLASSES')}
                          className="px-3.5 py-1.5 rounded-lg bg-[#8D8741] text-white font-bold hover:bg-[#757033]"
                        >
                          Xem các lớp đang mở của khóa này →
                        </button>
                      </div>

                      {syllabus.map((lesson) => {
                        const sampleFiles = db.TAILIEU_BAIHOC.filter(
                          (t) => t.makhung === lesson.makhung,
                        );
                        return (
                          <div
                            key={lesson.makhung}
                            className="p-4 rounded-2xl border border-slate-200 hover:border-[#659DBD] bg-slate-50/60 space-y-2 transition"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="text-sm font-extrabold text-[#4a4620]">
                                Buổi {lesson.buoithu}: {lesson.tenbaihoc}
                              </span>
                              <span className="px-2.5 py-0.5 rounded-full bg-[#659DBD]/15 text-[#3f7697] font-bold">
                                Kỹ năng: {lesson.kynang_trongtam}
                              </span>
                            </div>
                            <p className="text-slate-600 leading-relaxed">
                              {lesson.tomtat_noidung}
                            </p>
                            {sampleFiles.length > 0 && (
                              <div className="pt-1.5 flex flex-wrap items-center gap-2">
                                <span className="font-bold text-slate-500 inline-flex items-center gap-1">
                                  <Paperclip className="w-3.5 h-3.5" /> Học liệu mẫu đính kèm:
                                </span>
                                {sampleFiles.map((f) => (
                                  <a
                                    key={f.matailieu}
                                    href={f.duongdan_file}
                                    download={f.ten_file}
                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-[#659DBD] text-[#3f7697] font-bold hover:bg-[#659DBD] hover:text-white transition"
                                  >
                                    <Download className="w-3 h-3" /> {f.ten_file}
                                  </a>
                                ))}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {detailTab === 'CLASSES' && (
                    <div className="space-y-3">
                      {classes.map((l) => {
                        const phong = db.PHONGHOC.find((p) => p.maphong === l.maphong);
                        const ca = db.CAHOC.find((c) => c.macahoc === l.macahoc);
                        const gv = db.GIANGVIEN.find((g) => g.magv === l.magv);
                        const choTrong = Math.max(0, l.siso_toida - l.siso_hientai);
                        return (
                          <div
                            key={l.malop}
                            className="p-4 rounded-2xl border-2 border-[#DAAD86]/80 bg-white flex flex-wrap items-center justify-between gap-4 shadow-sm"
                          >
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <span className="px-2.5 py-0.5 rounded-full bg-[#FBEEC1] text-[#8D8741] font-extrabold">
                                  {l.malop}
                                </span>
                                <span className="font-extrabold text-sm text-[#4a4620]">
                                  {l.tenlop}
                                </span>
                                <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 font-bold">
                                  {l.trangthai}
                                </span>
                              </div>
                              <div className="text-slate-600">
                                <strong>Lịch học cố định:</strong> {ca?.tencahoc} |{' '}
                                <strong>Phòng học:</strong> {phong?.tenphong} |{' '}
                                <strong>Giảng viên:</strong> {gv?.hoten}
                              </div>
                              <div className="text-slate-500">
                                Thời gian khóa học: <strong>{l.ngaykhaigiang}</strong> →{' '}
                                <strong>{l.ngayketthuc}</strong> | Sĩ số hiện tại:{' '}
                                <strong>
                                  {l.siso_hientai}/{l.siso_toida} học viên
                                </strong>{' '}
                                ({choTrong > 0 ? `Còn ${choTrong} chỗ trống` : 'Đã đủ 25/25 chỗ'})
                              </div>
                            </div>

                            <div className="flex items-center gap-2">
                              <button
                                disabled={choTrong === 0}
                                onClick={() => {
                                  setDetailTrackId(null);
                                  handleCourseSelect(gd.makhoahoc, gd.magiaidoan);
                                  setCauhoi(
                                    `Mình muốn đăng ký học lớp [${l.malop}] ${l.tenlop} (Khai giảng: ${l.ngaykhaigiang}). Nhờ Trung tâm tư vấn và cấp tài khoản học tập qua Email giúp mình.`,
                                  );
                                  scrollTo('dang-ky');
                                }}
                                className="px-4 py-2.5 rounded-xl bg-[#8D8741] hover:bg-[#757033] disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-extrabold shadow transition cursor-pointer"
                              >
                                {choTrong > 0 ? 'Đăng ký tư vấn lớp này →' : 'Đã đầy chỗ'}
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Footer Modal */}
                <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div className="text-slate-600">
                    Cần hỗ trợ chọn lớp phù hợp? Nhấn{' '}
                    <button
                      onClick={() => {
                        setDetailTrackId(null);
                        handleRegisterFor(gd.makhoahoc, gd.magiaidoan);
                      }}
                      className="font-extrabold text-[#8D8741] underline"
                    >
                      Gửi yêu cầu tư vấn miễn phí
                    </button>
                  </div>
                  <button
                    onClick={() => setDetailTrackId(null)}
                    className="px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 font-bold text-slate-700"
                  >
                    Đóng cửa sổ
                  </button>
                </div>
              </div>
            </div>
          );
        })()}
    </div>
  );
}
