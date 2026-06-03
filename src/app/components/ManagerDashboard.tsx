import React, { useState, useRef, useMemo, useEffect } from "react";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, CartesianGrid, Legend,
} from "recharts";
import { motion, AnimatePresence } from "motion/react";
import {
  LayoutDashboard, Users, FileBarChart2, Package, Tag,
  MessageSquare, CalendarClock, LogOut, HelpCircle,
  Search, Bell, Settings, ChevronDown, Download,
  TrendingUp, TrendingDown, AlertTriangle, Calendar,
  Star, Clock, ArrowRight, Stethoscope,
  User, Shield, Activity, UserPlus, Filter, X,
  ChevronLeft, ChevronRight, Mail, Phone, MoreHorizontal,
  Pencil, Trash2, Eye, UserCheck, UserMinus, Briefcase,
  CircleDollarSign, Receipt, Plus, ArrowDown, ArrowUp,
  PackageOpen, PackageX, CalendarX, CheckCircle2, Send,
  Heart, MessageCircle, Zap, Radio,
} from "lucide-react";

// ── Theme tokens ──────────────────────────────────────────────────────────────
const PRIMARY   = "#16594A";
const ACCENT    = "#C85A32";
const BG        = "#F9F6F0";
const DARK      = "#1C3328";

// ── Nav items ─────────────────────────────────────────────────────────────────
const NAV = [
  { id: "overview",     icon: LayoutDashboard,  label: "Tổng quan" },
  { id: "staff",        icon: Users,            label: "Nhân sự" },
  { id: "revenue",      icon: FileBarChart2,    label: "Doanh thu & Báo cáo" },
  { id: "pharmacy",     icon: Package,          label: "Dược & Kho vật tư" },
  { id: "pricing",      icon: Tag,              label: "Bảng giá dịch vụ" },
  { id: "feedback",     icon: MessageSquare,    label: "Phản hồi khách hàng" },
  { id: "schedule",     icon: CalendarClock,    label: "Quản lý lịch trình" },
  { id: "care-circle",  icon: Heart,            label: "Vòng tròn gia đình" },
];

// ── Mock data ─────────────────────────────────────────────────────────────────
const CHART_MONTH = [
  { t: "T1",  revenue: 820,  visits: 310 },
  { t: "T2",  revenue: 740,  visits: 285 },
  { t: "T3",  revenue: 900,  visits: 340 },
  { t: "T4",  revenue: 860,  visits: 325 },
  { t: "T5",  revenue: 1050, visits: 398 },
  { t: "T6",  revenue: 980,  visits: 370 },
  { t: "T7",  revenue: 1120, visits: 420 },
  { t: "T8",  revenue: 1080, visits: 405 },
  { t: "T9",  revenue: 1240, visits: 460 },
  { t: "T10", revenue: 1180, visits: 440 },
  { t: "T11", revenue: 1320, visits: 495 },
  { t: "T12", revenue: 1180, visits: 442 },
];
const CHART_WEEK = [
  { t: "T2",  revenue: 162, visits: 58 },
  { t: "T3",  revenue: 228, visits: 74 },
  { t: "T4",  revenue: 195, visits: 66 },
  { t: "T5",  revenue: 270, visits: 88 },
  { t: "T6",  revenue: 312, visits: 97 },
  { t: "T7",  revenue: 285, visits: 92 },
  { t: "CN",  revenue: 138, visits: 48 },
];

const PHARMACY_ITEMS = [
  { name: "Khẩu trang y tế N95",        stock: 15,  unit: "hộp",  status: "critical", threshold: 50 },
  { name: "Cồn sát khuẩn 70 độ",        stock: 5,   unit: "lít",  status: "critical", threshold: 20 },
  { name: "Găng tay cao su Vglove",      stock: 20,  unit: "hộp",  status: "low",      threshold: 30 },
  { name: "Băng gạc vô trùng 10×10",    stock: 35,  unit: "túi",  status: "low",      threshold: 60 },
  { name: "Paracetamol 500mg",           stock: 210, unit: "vỉ",   status: "ok",       threshold: 100 },
];

const STAFF_ON_DUTY = [
  { name: "BS. Trần Văn Hùng",   role: "Khoa Nội tổng hợp",           avatar: "photo-1612349317150-e413f6a5b16d", online: true },
  { name: "BS. Nguyễn Thị Mai",  role: "Khoa Nhi",                     avatar: "photo-1594824476967-48c8b964273f", online: true },
  { name: "Yt. Lê Kiều Oanh",    role: "Lễ tân / Điều phối (Bận)",    avatar: "photo-1580489944761-15a19d654956", online: false },
  { name: "DS. Phạm Minh Tuấn",  role: "Dược sĩ trực",                avatar: "photo-1507003211169-0a1dd7228f2d", online: true },
];

const REVIEWS = [
  { name: "Phạm V. A.",   stars: 5, text: "Bác sĩ tư vấn rất nhiệt tình, phòng khám sạch sẽ và quy trình lấy thuốc nhanh gọn.",   time: "2 giờ trước" },
  { name: "Lê T. H.",     stars: 2, text: "Phải chờ đợi lâu ở khu vực xét nghiệm, cần cải thiện tốc độ.",                          time: "4 giờ trước" },
  { name: "Nguyễn B. T.", stars: 4, text: "Dịch vụ tốt, bác sĩ chuyên nghiệp. Khu vực đậu xe hơi chật.",                          time: "Hôm qua" },
];

const SCHEDULE = [
  { time: "09:00 – 10:30", title: "Khám sức khỏe tổng quát (Đoàn)", sub: "Công ty TNHH ABC · 25 người",      color: PRIMARY },
  { time: "14:00 – 15:00", title: "Họp giao ban nội bộ",             sub: "Phòng họp tầng 2",                color: "#2E86AB" },
  { time: "15:30 – 17:00", title: "Tiếp đoàn kiểm tra Sở Y tế",     sub: "Phòng giám đốc · Quan trọng",     color: ACCENT },
];

const STAT_CARDS = [
  {
    label: "Tổng doanh thu", value: "1,24B", unit: "VND",
    change: "+12.5%", up: true,  sub: "So với tháng trước",
    bg: `${PRIMARY}12`, iconBg: `${PRIMARY}20`, iconColor: PRIMARY,
    icon: FileBarChart2,
  },
  {
    label: "Ca khám mới",    value: "3,420", unit: "lượt",
    change: "+8.2%",  up: true,  sub: "Trong 30 ngày qua",
    bg: "#F0FDF4",    iconBg: "#DCFCE7",      iconColor: "#16A34A",
    icon: Activity,
  },
  {
    label: "Phản hồi tích cực", value: "94.8", unit: "%",
    change: "~0%",    up: null,  sub: "Tương đương tháng trước",
    bg: "#FFF7ED",    iconBg: "#FED7AA",      iconColor: "#EA580C",
    icon: Star,
  },
  {
    label: "Vật tư sắp hết", value: "12",    unit: "mặt hàng",
    change: "Cần chú ý", up: false, sub: "Cần nhập hàng sớm",
    bg: "#FFF1F2",    iconBg: "#FFE4E6",      iconColor: "#E11D48",
    icon: Package,
  },
];

// ── Real-time lobby queue data ────────────────────────────────────────────────
const LOBBY_DATA_INIT = [
  { id: "L1", name: "Sảnh A – Nội khoa",   queue: 18, capacity: 15, doctor: "BS. Nguyễn Thị A" },
  { id: "L2", name: "Sảnh B – Tim mạch",   queue: 7,  capacity: 12, doctor: "BS. Lê Thị C" },
  { id: "L3", name: "Sảnh C – Nhi khoa",   queue: 22, capacity: 15, doctor: "BS. Trần Văn B" },
  { id: "L4", name: "Sảnh D – Xét nghiệm", queue: 4,  capacity: 10, doctor: "KTV. Nguyễn Q" },
];

// ── Custom chart tooltip ───────────────────────────────────────────────────────
function ChartTooltip({ active, payload, label }: { active?: boolean; payload?: { value: number; name: string }[]; label?: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-gray-100 rounded-xl shadow-lg px-4 py-3 text-xs">
      <p className="font-bold text-gray-700 mb-1.5">{label}</p>
      {payload.map((p, i) => (
        <div key={i} className="flex items-center gap-2 mb-0.5">
          <span className="w-2 h-2 rounded-full inline-block" style={{ background: p.name === "revenue" ? PRIMARY : ACCENT }} />
          <span className="text-gray-500">{p.name === "revenue" ? "Doanh thu" : "Lượt khám"}:</span>
          <span className="font-semibold text-gray-800">{p.name === "revenue" ? `${p.value}M đ` : `${p.value}`}</span>
        </div>
      ))}
    </div>
  );
}

// ── User dropdown ─────────────────────────────────────────────────────────────
function UserDropdown({ userName, onLogout }: { userName: string; onLogout: () => void }) {
  const [open, setOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const show = () => { if (timer.current) clearTimeout(timer.current); setOpen(true); };
  const hide = () => { timer.current = setTimeout(() => setOpen(false), 150); };

  return (
    <div className="relative" onMouseEnter={show} onMouseLeave={hide}>
      <button onClick={() => setOpen(!open)}
        className="flex items-center gap-2.5 px-2 py-1.5 rounded-xl hover:bg-gray-100 transition-colors">
        <img
          src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=80&q=80"
          className="w-8 h-8 rounded-full object-cover border-2 border-[#16594A]/20"
          alt="avatar"
        />
        <div className="hidden md:block text-left">
          <p className="text-sm font-semibold text-gray-800 leading-tight max-w-[120px] truncate">{userName}</p>
          <p className="text-[10px] text-gray-400">Quản lý phòng khám</p>
        </div>
        <ChevronDown size={14} className={`text-gray-400 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.14 }}
            className="absolute right-0 top-full mt-1.5 w-56 bg-white rounded-2xl border border-gray-200 shadow-xl z-50 overflow-hidden"
            onMouseEnter={show} onMouseLeave={hide}
          >
            <div className="px-4 py-3.5 border-b border-gray-100" style={{ background: `linear-gradient(135deg, ${PRIMARY}10, transparent)` }}>
              <div className="flex items-center gap-3">
                <img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=80&q=80"
                  className="w-10 h-10 rounded-full object-cover border-2 border-[#16594A]/20" alt="avatar" />
                <div className="min-w-0">
                  <p className="text-sm font-bold text-gray-900 truncate">{userName}</p>
                  <span className="inline-block text-[10px] px-2 py-0.5 rounded-full font-medium mt-0.5"
                    style={{ background: `${PRIMARY}15`, color: PRIMARY }}>
                    Quản lý phòng khám
                  </span>
                </div>
              </div>
            </div>
            <div className="py-1">
              {[
                { icon: User,       label: "Thông tin cá nhân" },
                { icon: Shield,     label: "Bảo mật tài khoản" },
                { icon: Settings,   label: "Cài đặt hệ thống" },
                { icon: HelpCircle, label: "Trợ giúp & Hỗ trợ" },
              ].map(({ icon: Icon, label }) => (
                <button key={label}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 hover:bg-gray-50 transition-colors"
                  style={{ "--tw-text-opacity": "1" } as React.CSSProperties}
                  onMouseEnter={e => (e.currentTarget.style.color = PRIMARY)}
                  onMouseLeave={e => (e.currentTarget.style.color = "")}
                >
                  <Icon size={15} className="text-gray-400" /> {label}
                </button>
              ))}
            </div>
            <div className="border-t border-gray-100 py-1">
              <button onClick={onLogout}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors">
                <LogOut size={15} /> Đăng xuất
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── Overview page ─────────────────────────────────────────────────────────────
function OverviewPage({ onNavigate }: { onNavigate: (section: string) => void }) {
  const [period, setPeriod] = useState<"week" | "month">("month");
  const chartData = period === "week" ? CHART_WEEK : CHART_MONTH;
  const uid = useRef(Math.random().toString(36).slice(2)).current;
  const gRevId = `gRev-${uid}`;
  const gVisId = `gVis-${uid}`;

  return (
    <div className="p-6 space-y-6 max-w-[1400px]">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "Lora, serif" }}>
            Tổng quan hệ thống
          </h1>
          <p className="text-sm text-gray-500 mt-0.5">Hiệu suất và hoạt động phòng khám trong 30 ngày qua.</p>
        </div>
        <button
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border transition-all shadow-sm hover:shadow-md text-white"
          style={{ background: PRIMARY, borderColor: PRIMARY }}
        >
          <Download size={15} /> Xuất báo cáo
        </button>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {STAT_CARDS.map((s, i) => {
          const Icon = s.icon;
          return (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all cursor-default"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: s.iconBg }}>
                  <Icon size={19} style={{ color: s.iconColor }} />
                </div>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1 ${
                  s.up === true  ? "bg-emerald-50 text-emerald-600" :
                  s.up === false ? "bg-rose-50    text-rose-600"    :
                                   "bg-amber-50   text-amber-600"
                }`}>
                  {s.up === true  && <TrendingUp   size={10} />}
                  {s.up === false && <TrendingDown  size={10} />}
                  {s.change}
                </span>
              </div>
              <div className="flex items-baseline gap-1.5 mt-1">
                <span className="text-2xl font-bold text-gray-900">{s.value}</span>
                <span className="text-sm text-gray-400">{s.unit}</span>
              </div>
              <p className="text-sm text-gray-600 mt-0.5">{s.label}</p>
              <p className="text-[11px] text-gray-400 mt-1">{s.sub}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Real-time Command Center */}
      <motion.div
        initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
        className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5"
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-bold text-gray-800" style={{ fontFamily: "Lora, serif" }}>
              Trung tâm điều phối thời gian thực
            </h3>
            <p className="text-xs text-gray-400 mt-0.5">Số bệnh nhân đang xếp hàng tại các sảnh</p>
          </div>
          <span className="flex items-center gap-1.5 text-[10px] font-bold px-2.5 py-1 rounded-full"
            style={{ background: "#DCFCE7", color: "#16A34A" }}>
            <Radio size={9} /> TRỰC TIẾP
          </span>
        </div>
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
          {LOBBY_DATA_INIT.map(lobby => {
            const over = lobby.queue >= lobby.capacity;
            const pct  = Math.min(100, Math.round((lobby.queue / lobby.capacity) * 100));
            return (
              <div key={lobby.id}
                className={`relative p-4 rounded-xl border-2 transition-all ${over ? "border-red-300 bg-red-50" : "border-gray-100 bg-gray-50/50"}`}>
                <div className="flex items-start justify-between mb-1">
                  <p className="text-xs font-bold text-gray-700 leading-tight pr-2">{lobby.name}</p>
                  {over && (
                    <span className="text-[9px] font-extrabold px-1.5 py-0.5 rounded-full text-white shrink-0 animate-pulse"
                      style={{ background: "#EF4444" }}>QUÁ TẢI</span>
                  )}
                </div>
                <div className="flex items-end gap-1 mt-2">
                  <span className="text-3xl font-extrabold leading-none" style={{ color: over ? "#EF4444" : PRIMARY }}>
                    {lobby.queue}
                  </span>
                  <span className="text-xs text-gray-400 mb-0.5">/ {lobby.capacity}</span>
                </div>
                <div className="mt-2 w-full bg-gray-200 rounded-full h-1.5 overflow-hidden">
                  <div className="h-1.5 rounded-full transition-all"
                    style={{ width: `${pct}%`, background: over ? "#EF4444" : PRIMARY }} />
                </div>
                <p className="text-[10px] text-gray-400 mt-1.5 truncate">{lobby.doctor}</p>
                {over && (
                  <button className="mt-2.5 w-full py-1.5 rounded-lg text-xs font-semibold text-white flex items-center justify-center gap-1 hover:opacity-90 transition-opacity"
                    style={{ background: "#EF4444" }}>
                    <Zap size={11} /> Điều động bác sĩ
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* Chart + Pharmacy */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-5">
        {/* Area chart */}
        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.32 }}
          className="xl:col-span-3 bg-white rounded-2xl border border-gray-100 p-5 shadow-sm"
        >
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="font-bold text-gray-800" style={{ fontFamily: "Lora, serif" }}>
                Doanh thu & Lượt khám
              </h3>
              <p className="text-xs text-gray-400 mt-0.5">Biểu đồ xu hướng tổng hợp</p>
            </div>
            <div className="flex items-center bg-gray-100 rounded-xl p-1 gap-0.5">
              {(["week", "month"] as const).map(p => (
                <button key={p} onClick={() => setPeriod(p)}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
                  style={period === p
                    ? { background: "white", color: PRIMARY, boxShadow: "0 1px 3px rgba(0,0,0,0.08)" }
                    : { color: "#9CA3AF" }}
                >
                  {p === "week" ? "Tuần này" : "Tháng này"}
                </button>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={chartData} margin={{ top: 4, right: 4, left: -22, bottom: 0 }}>
              <defs>
                <linearGradient id={gRevId} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor={PRIMARY} stopOpacity={0.18} />
                  <stop offset="95%" stopColor={PRIMARY} stopOpacity={0} />
                </linearGradient>
                <linearGradient id={gVisId} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor={ACCENT} stopOpacity={0.18} />
                  <stop offset="95%" stopColor={ACCENT} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false} />
              <XAxis dataKey="t" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
              <Tooltip content={<ChartTooltip />} />
              <Area key="revenue" type="monotone" dataKey="revenue" stroke={PRIMARY} strokeWidth={2.5}
                fill={`url(#${gRevId})`} dot={false} activeDot={{ r: 4, fill: PRIMARY }} />
              <Area key="visits" type="monotone" dataKey="visits"  stroke={ACCENT}  strokeWidth={2}
                fill={`url(#${gVisId})`} dot={false} activeDot={{ r: 4, fill: ACCENT }} />
            </AreaChart>
          </ResponsiveContainer>
          <div className="flex items-center gap-5 mt-3">
            <div className="flex items-center gap-1.5 text-xs text-gray-500">
              <span className="w-3 h-0.5 rounded inline-block" style={{ background: PRIMARY }} />
              Doanh thu (M đ)
            </div>
            <div className="flex items-center gap-1.5 text-xs text-gray-500">
              <span className="w-3 h-0.5 rounded inline-block" style={{ background: ACCENT }} />
              Lượt khám
            </div>
          </div>
        </motion.div>

        {/* Pharmacy alert */}
        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.42 }}
          className="xl:col-span-2 bg-white rounded-2xl border border-gray-100 p-5 shadow-sm"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: `${ACCENT}15` }}>
                <Package size={17} style={{ color: ACCENT }} />
              </div>
              <div>
                <h3 className="font-bold text-gray-800 text-sm" style={{ fontFamily: "Lora, serif" }}>
                  Kho dược (Cần nhập)
                </h3>
                <p className="text-[11px] text-gray-400">Mặt hàng sắp hết tồn kho</p>
              </div>
            </div>
            <button onClick={() => onNavigate("pharmacy")} className="text-xs font-semibold flex items-center gap-0.5 hover:underline" style={{ color: PRIMARY }}>
              Xem tất cả <ArrowRight size={12} />
            </button>
          </div>

          <div className="space-y-3">
            {PHARMACY_ITEMS.filter(i => i.status !== "ok").map(item => (
              <div key={item.name} className="flex items-center justify-between py-2.5 border-b border-gray-50 last:border-0">
                <div className="flex-1 min-w-0 pr-3">
                  <p className="text-sm font-medium text-gray-800 truncate">{item.name}</p>
                  <p className="text-[11px] text-gray-400 mt-0.5">Kho: {item.stock} {item.unit}</p>
                  <div className="mt-1.5 w-full bg-gray-100 rounded-full h-1.5 overflow-hidden">
                    <div
                      className="h-1.5 rounded-full transition-all"
                      style={{
                        width: `${Math.max(4, Math.min(100, (item.stock / item.threshold) * 100))}%`,
                        background: item.status === "critical" ? "#E11D48" : ACCENT,
                      }}
                    />
                  </div>
                </div>
                <span className="shrink-0 text-[10px] font-bold px-2 py-1 rounded-full"
                  style={item.status === "critical"
                    ? { background: "#FFF1F2", color: "#E11D48" }
                    : { background: `${ACCENT}18`, color: ACCENT }}>
                  {item.status === "critical" ? "Thiếu hụt" : "Sắp hết"}
                </span>
              </div>
            ))}
          </div>

          <button onClick={() => onNavigate("pharmacy")} className="mt-3 w-full flex items-center justify-center gap-2 text-sm font-semibold py-2.5 rounded-xl transition-colors"
            style={{ background: `${ACCENT}12`, color: ACCENT }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = `${ACCENT}22`; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = `${ACCENT}12`; }}
          >
            <AlertTriangle size={14} /> Tạo yêu cầu nhập hàng
          </button>
        </motion.div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        {/* Staff on duty */}
        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
          className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-800" style={{ fontFamily: "Lora, serif" }}>
              Nhân sự đang trực
            </h3>
            <span className="text-[11px] font-bold px-2.5 py-1 rounded-full"
              style={{ background: `${PRIMARY}15`, color: PRIMARY }}>
              Ca sáng
            </span>
          </div>
          <div className="space-y-1">
            {STAFF_ON_DUTY.map(s => (
              <div key={s.name}
                className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#F9F6F0] transition-colors group cursor-default">
                <div className="relative shrink-0">
                  <img
                    src={`https://images.unsplash.com/${s.avatar}?auto=format&fit=crop&w=80&q=80`}
                    className="w-9 h-9 rounded-full object-cover"
                    alt={s.name}
                  />
                  <span className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white`}
                    style={{ background: s.online ? "#22C55E" : "#D1D5DB" }} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-800 truncate group-hover:text-[#16594A] transition-colors">
                    {s.name}
                  </p>
                  <p className="text-[11px] text-gray-400 truncate">{s.role}</p>
                </div>
              </div>
            ))}
          </div>
          <button onClick={() => onNavigate("staff")} className="mt-3 w-full flex items-center justify-center gap-1.5 text-sm font-semibold py-2.5 rounded-xl transition-colors"
            style={{ background: `${PRIMARY}10`, color: PRIMARY }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = `${PRIMARY}1E`; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = `${PRIMARY}10`; }}
          >
            Xem đầy đủ danh sách <ArrowRight size={13} />
          </button>
        </motion.div>

        {/* Reviews */}
        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.56 }}
          className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-800" style={{ fontFamily: "Lora, serif" }}>
              Phản hồi mới nhất
            </h3>
            <button onClick={() => onNavigate("feedback")} className="text-xs font-semibold flex items-center gap-0.5 hover:underline" style={{ color: PRIMARY }}>
              Tất cả <ArrowRight size={12} />
            </button>
          </div>
          <div className="space-y-3">
            {REVIEWS.map(r => (
              <div key={r.name}
                className="p-3.5 rounded-xl border border-gray-100 hover:border-[#16594A]/20 transition-all group cursor-default"
                style={{ "--hover-bg": `${PRIMARY}08` } as React.CSSProperties}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = `${PRIMARY}06`; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = ""; }}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm font-bold text-gray-800">{r.name}</span>
                  <div className="flex items-center gap-0.5">
                    {[1,2,3,4,5].map(i => (
                      <Star key={i} size={11}
                        className={i <= r.stars ? "fill-amber-400 text-amber-400" : "text-gray-200"} />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">{r.text}</p>
                <p className="text-[11px] text-gray-400 mt-1.5">{r.time}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Schedule */}
        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.62 }}
          className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-800" style={{ fontFamily: "Lora, serif" }}>
              Lịch trình sắp tới
            </h3>
            <button onClick={() => onNavigate("schedule")} className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center transition-colors">
              <Calendar size={15} className="text-gray-500" />
            </button>
          </div>
          <div className="space-y-2">
            {SCHEDULE.map((s, i) => (
              <div key={i}
                className="flex gap-3 p-3.5 rounded-xl transition-colors group cursor-default hover:bg-[#F9F6F0]">
                <div className="w-1 rounded-full shrink-0 my-0.5" style={{ background: s.color }} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <Clock size={11} className="text-gray-400 shrink-0" />
                    <span className="text-[11px] text-gray-400 font-medium">{s.time}</span>
                  </div>
                  <p className="text-sm font-semibold text-gray-800 group-hover:text-[#16594A] transition-colors">
                    {s.title}
                  </p>
                  <p className="text-[11px] text-gray-400 mt-0.5">{s.sub}</p>
                </div>
              </div>
            ))}
          </div>
          <button onClick={() => onNavigate("schedule")} className="mt-3 w-full flex items-center justify-center gap-2 text-sm font-semibold py-2.5 rounded-xl transition-colors"
            style={{ background: `${PRIMARY}10`, color: PRIMARY }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = `${PRIMARY}1E`; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = `${PRIMARY}10`; }}
          >
            <Calendar size={14} /> Xem toàn bộ lịch
          </button>
        </motion.div>
      </div>
    </div>
  );
}

// ── Staff data ────────────────────────────────────────────────────────────────
type StaffStatus = "working" | "leave" | "off" | "probation";
interface StaffMember {
  id: string; name: string; role: string; specialty: string;
  email: string; phone: string; joined: string;
  status: StaffStatus; avatar?: string; avatarLetter?: string; avatarColor?: string;
}

const STAFF_LIST: StaffMember[] = [
  { id:"EMP-001", name:"Nguyễn Thị Anh",    role:"Bác sĩ trưởng",       specialty:"Nội khoa",    email:"anh.nguyen@medcare.vn",   phone:"0901 234 567", joined:"15/03/2020", status:"working", avatar:"photo-1594824476967-48c8b964273f" },
  { id:"EMP-045", name:"Trần Văn Bình",      role:"Bác sĩ chuyên khoa",  specialty:"Ngoại khoa",  email:"binh.tran@medcare.vn",    phone:"0987 654 321", joined:"10/11/2021", status:"leave",   avatar:"photo-1612349317150-e413f6a5b16d" },
  { id:"EMP-089", name:"Lê Thị Hoa",         role:"Điều dưỡng trưởng",   specialty:"Nhi khoa",    email:"hoa.le@medcare.vn",       phone:"0912 345 678", joined:"05/06/2019", status:"working", avatarLetter:"L", avatarColor:"#16594A" },
  { id:"EMP-012", name:"Phạm Minh Tuấn",     role:"Dược sĩ",             specialty:"Dược lâm sàng",email:"tuan.pham@medcare.vn",   phone:"0903 111 222", joined:"20/08/2018", status:"working", avatar:"photo-1507003211169-0a1dd7228f2d" },
  { id:"EMP-034", name:"Hoàng Thanh Nga",    role:"Bác sĩ",              specialty:"Tim mạch",    email:"nga.hoang@medcare.vn",    phone:"0978 333 444", joined:"03/01/2022", status:"working", avatar:"photo-1580489944761-15a19d654956" },
  { id:"EMP-067", name:"Vũ Đức Thành",       role:"Kỹ thuật viên",       specialty:"Xét nghiệm",  email:"thanh.vu@medcare.vn",     phone:"0965 555 666", joined:"14/07/2020", status:"off",     avatarLetter:"V", avatarColor:"#2E86AB" },
  { id:"EMP-078", name:"Đặng Thị Kim Oanh",  role:"Điều dưỡng",          specialty:"Ngoại khoa",  email:"oanh.dang@medcare.vn",    phone:"0912 777 888", joined:"22/09/2021", status:"working", avatarLetter:"Đ", avatarColor:"#C85A32" },
  { id:"EMP-091", name:"Bùi Quang Hiếu",     role:"Bác sĩ chuyên khoa",  specialty:"Thần kinh",   email:"hieu.bui@medcare.vn",     phone:"0901 999 000", joined:"01/04/2019", status:"leave",   avatarLetter:"B", avatarColor:"#7C3AED" },
  { id:"EMP-103", name:"Lý Thị Mỹ Duyên",   role:"Lễ tân",              specialty:"Hành chính",  email:"duyen.ly@medcare.vn",     phone:"0933 123 456", joined:"11/06/2023", status:"working", avatarLetter:"L", avatarColor:"#DB2777" },
  { id:"EMP-115", name:"Ngô Văn Kiệt",       role:"Bác sĩ nội trú",      specialty:"Nội khoa",    email:"kiet.ngo@medcare.vn",     phone:"0944 654 321", joined:"28/02/2024", status:"probation",avatarLetter:"N", avatarColor:"#D97706" },
  { id:"EMP-120", name:"Trương Minh Khoa",   role:"Bác sĩ",              specialty:"Da liễu",     email:"khoa.truong@medcare.vn",  phone:"0956 789 012", joined:"07/05/2022", status:"working", avatarLetter:"T", avatarColor:"#059669" },
  { id:"EMP-133", name:"Phan Thị Lan",       role:"Điều dưỡng",          specialty:"Nhi khoa",    email:"lan.phan@medcare.vn",     phone:"0967 890 123", joined:"19/10/2020", status:"working", avatarLetter:"P", avatarColor:"#16594A" },
  { id:"EMP-141", name:"Cao Thanh Tùng",     role:"Kỹ thuật viên",       specialty:"Chẩn đoán hình ảnh",email:"tung.cao@medcare.vn",phone:"0978 901 234",joined:"30/01/2023", status:"leave",   avatarLetter:"C", avatarColor:"#0891B2" },
  { id:"EMP-055", name:"Mai Xuân Phúc",      role:"Bác sĩ chuyên khoa",  specialty:"Tim mạch",    email:"phuc.mai@medcare.vn",     phone:"0989 012 345", joined:"06/09/2019", status:"working", avatarLetter:"M", avatarColor:"#7C3AED" },
  { id:"EMP-062", name:"Đinh Thị Thảo",      role:"Bác sĩ",              specialty:"Sản phụ khoa",email:"thao.dinh@medcare.vn",    phone:"0990 123 456", joined:"15/12/2021", status:"working", avatarLetter:"Đ", avatarColor:"#C85A32" },
];

const SPECIALTIES = ["Tất cả chuyên khoa", "Nội khoa", "Ngoại khoa", "Nhi khoa", "Tim mạch", "Thần kinh", "Da liễu", "Sản phụ khoa", "Dược lâm sàng", "Xét nghiệm", "Chẩn đoán hình ảnh", "Hành chính"];
const ROLES_FILTER = ["Tất cả vai trò", "Bác sĩ trưởng", "Bác sĩ chuyên khoa", "Bác sĩ", "Bác sĩ nội trú", "Điều dưỡng trưởng", "Điều dưỡng", "Dược sĩ", "Kỹ thuật viên", "Lễ tân"];

const STATUS_CFG: Record<StaffStatus, { label: string; bg: string; color: string; dot: string }> = {
  working:   { label: "Đang làm việc",  bg: "#DCFCE7", color: "#16A34A", dot: "#22C55E" },
  leave:     { label: "Nghỉ phép",      bg: "#F1F5F9", color: "#64748B", dot: "#94A3B8" },
  off:       { label: "Nghỉ việc",      bg: "#FEF2F2", color: "#DC2626", dot: "#EF4444" },
  probation: { label: "Thử việc",       bg: "#FEF9C3", color: "#CA8A04", dot: "#EAB308" },
};

const PAGE_SIZE = 10;

// ── Staff form fields ─────────────────────────────────────────────────────────
const EMPTY_STAFF_FORM = { name:"", role:"Bác sĩ", specialty:"Nội khoa", email:"", phone:"", joined:"", status:"working" as StaffStatus };

// ── Staff page ────────────────────────────────────────────────────────────────
function StaffPage() {
  const [staffList, setStaffList]   = useState<StaffMember[]>(STAFF_LIST);
  const [search, setSearch]         = useState("");
  const [specialty, setSpecialty]   = useState("Tất cả chuyên khoa");
  const [roleFilter, setRoleFilter] = useState("Tất cả vai trò");
  const [selected, setSelected]     = useState<Set<string>>(new Set());
  const [page, setPage]             = useState(1);
  const [actionMenu, setActionMenu] = useState<string | null>(null);

  // modal states
  const [addModal, setAddModal]       = useState(false);
  const [viewStaff, setViewStaff]     = useState<StaffMember | null>(null);
  const [editStaff, setEditStaff]     = useState<StaffMember | null>(null);
  const [statusStaff, setStatusStaff] = useState<StaffMember | null>(null);
  const [deleteStaff, setDeleteStaff] = useState<StaffMember | null>(null);

  // form state for add/edit
  const [form, setForm] = useState(EMPTY_STAFF_FORM);
  const [formErrors, setFormErrors] = useState<Record<string,string>>({});

  const openAdd = () => { setForm(EMPTY_STAFF_FORM); setFormErrors({}); setAddModal(true); };
  const openEdit = (s: StaffMember) => {
    setForm({ name: s.name, role: s.role, specialty: s.specialty, email: s.email, phone: s.phone, joined: s.joined, status: s.status });
    setFormErrors({});
    setEditStaff(s);
  };

  const validateForm = () => {
    const errs: Record<string,string> = {};
    if (!form.name.trim()) errs.name = "Họ tên không được để trống";
    if (!form.email.trim()) errs.email = "Email không được để trống";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Email không hợp lệ";
    if (!form.phone.trim()) errs.phone = "Số điện thoại không được để trống";
    if (!form.joined.trim()) errs.joined = "Ngày gia nhập không được để trống";
    return errs;
  };

  const handleAddSubmit = () => {
    const errs = validateForm();
    if (Object.keys(errs).length > 0) { setFormErrors(errs); return; }
    const newId = `EMP-${String(Math.floor(Math.random() * 900) + 100)}`;
    setStaffList(prev => [{ ...form, id: newId, avatarLetter: form.name.trim().split(" ").pop()?.[0].toUpperCase(), avatarColor: PRIMARY } as StaffMember, ...prev]);
    setAddModal(false);
  };

  const handleEditSubmit = () => {
    if (!editStaff) return;
    const errs = validateForm();
    if (Object.keys(errs).length > 0) { setFormErrors(errs); return; }
    setStaffList(prev => prev.map(s => s.id === editStaff.id ? { ...s, ...form } : s));
    setEditStaff(null);
  };

  const handleStatusChange = (status: StaffStatus) => {
    if (!statusStaff) return;
    setStaffList(prev => prev.map(s => s.id === statusStaff.id ? { ...s, status } : s));
    setStatusStaff(null);
  };

  const handleDelete = () => {
    if (!deleteStaff) return;
    setStaffList(prev => prev.filter(s => s.id !== deleteStaff.id));
    setSelected(prev => { const n = new Set(prev); n.delete(deleteStaff.id); return n; });
    setDeleteStaff(null);
  };

  // ── Shared form UI ──────────────────────────────────────────────────────────
  const StaffFormModal = ({ title, onSubmit, onClose }: { title: string; onSubmit: () => void; onClose: () => void }) => (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.45)" }} onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="font-bold text-gray-900" style={{ fontFamily: "Lora, serif" }}>{title}</h2>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-xl hover:bg-gray-100 text-gray-400 transition-colors"><X size={16} /></button>
        </div>
        <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
          <div className="grid grid-cols-2 gap-4">
            {/* Name */}
            <div className="col-span-2 space-y-1">
              <label className="text-xs font-semibold text-gray-600">Họ và tên <span className="text-red-500">*</span></label>
              <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                placeholder="Nguyễn Văn A"
                className={`w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none transition-all ${formErrors.name ? "border-red-300 bg-red-50/30" : "border-gray-200 focus:border-[#16594A] focus:ring-1 focus:ring-[#16594A]/20"}`} />
              {formErrors.name && <p className="text-red-500 text-xs">{formErrors.name}</p>}
            </div>
            {/* Role */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-gray-600">Chức vụ</label>
              <select value={form.role} onChange={e => setForm(f => ({ ...f, role: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#16594A] bg-white">
                {ROLES_FILTER.filter(r => r !== "Tất cả vai trò").map(r => <option key={r}>{r}</option>)}
              </select>
            </div>
            {/* Specialty */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-gray-600">Chuyên khoa</label>
              <select value={form.specialty} onChange={e => setForm(f => ({ ...f, specialty: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#16594A] bg-white">
                {SPECIALTIES.filter(s => s !== "Tất cả chuyên khoa").map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
            {/* Email */}
            <div className="col-span-2 space-y-1">
              <label className="text-xs font-semibold text-gray-600">Email <span className="text-red-500">*</span></label>
              <input value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                placeholder="example@medcare.vn" type="email"
                className={`w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none transition-all ${formErrors.email ? "border-red-300 bg-red-50/30" : "border-gray-200 focus:border-[#16594A] focus:ring-1 focus:ring-[#16594A]/20"}`} />
              {formErrors.email && <p className="text-red-500 text-xs">{formErrors.email}</p>}
            </div>
            {/* Phone */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-gray-600">Số điện thoại <span className="text-red-500">*</span></label>
              <input value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value.replace(/\D/g,"").slice(0,10) }))}
                placeholder="09xxxxxxxx"
                className={`w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none transition-all ${formErrors.phone ? "border-red-300 bg-red-50/30" : "border-gray-200 focus:border-[#16594A] focus:ring-1 focus:ring-[#16594A]/20"}`} />
              {formErrors.phone && <p className="text-red-500 text-xs">{formErrors.phone}</p>}
            </div>
            {/* Joined */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-gray-600">Ngày gia nhập <span className="text-red-500">*</span></label>
              <input value={form.joined} onChange={e => setForm(f => ({ ...f, joined: e.target.value }))}
                placeholder="dd/mm/yyyy"
                className={`w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none transition-all ${formErrors.joined ? "border-red-300 bg-red-50/30" : "border-gray-200 focus:border-[#16594A] focus:ring-1 focus:ring-[#16594A]/20"}`} />
              {formErrors.joined && <p className="text-red-500 text-xs">{formErrors.joined}</p>}
            </div>
            {/* Status */}
            <div className="col-span-2 space-y-1">
              <label className="text-xs font-semibold text-gray-600">Trạng thái</label>
              <div className="grid grid-cols-2 gap-2">
                {(Object.entries(STATUS_CFG) as [StaffStatus, typeof STATUS_CFG[StaffStatus]][]).map(([key, cfg]) => (
                  <button key={key} type="button" onClick={() => setForm(f => ({ ...f, status: key }))}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl border-2 text-sm font-medium transition-all text-left"
                    style={form.status === key ? { borderColor: cfg.color, background: cfg.bg, color: cfg.color } : { borderColor: "#E5E7EB", color: "#6B7280" }}>
                    <span className="w-2 h-2 rounded-full shrink-0" style={{ background: cfg.dot }} />
                    {cfg.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="flex justify-end gap-3 px-6 py-4 border-t border-gray-100">
          <button onClick={onClose} className="px-5 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">Hủy</button>
          <button onClick={onSubmit} className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-colors hover:opacity-90" style={{ background: PRIMARY }}>Lưu</button>
        </div>
      </div>
    </div>
  );

  const filtered = useMemo(() => staffList.filter(s => {
    const q = search.toLowerCase();
    const matchSearch = !q || s.name.toLowerCase().includes(q) || s.id.toLowerCase().includes(q) || s.email.toLowerCase().includes(q);
    const matchSpec   = specialty === "Tất cả chuyên khoa" || s.specialty === specialty;
    const matchRole   = roleFilter === "Tất cả vai trò"    || s.role === roleFilter;
    return matchSearch && matchSpec && matchRole;
  }), [staffList, search, specialty, roleFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated  = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const toggleRow = (id: string) => setSelected(prev => {
    const next = new Set(prev);
    next.has(id) ? next.delete(id) : next.add(id);
    return next;
  });
  const toggleAll = () => {
    if (paginated.every(s => selected.has(s.id))) {
      setSelected(prev => { const n = new Set(prev); paginated.forEach(s => n.delete(s.id)); return n; });
    } else {
      setSelected(prev => { const n = new Set(prev); paginated.forEach(s => n.add(s.id)); return n; });
    }
  };

  const clearFilters = () => { setSpecialty("Tất cả chuyên khoa"); setRoleFilter("Tất cả vai trò"); setSearch(""); };
  const hasFilters = specialty !== "Tất cả chuyên khoa" || roleFilter !== "Tất cả vai trò" || search;

  const stats = [
    { label: "TỔNG NHÂN SỰ",      value: staffList.length,                                     icon: Users,    color: PRIMARY,   bg: `${PRIMARY}12` },
    { label: "ĐANG TRỰC",         value: staffList.filter(s => s.status === "working").length,  icon: Briefcase,color: "#16A34A", bg: "#DCFCE7" },
    { label: "NGHỈ PHÉP",         value: staffList.filter(s => s.status === "leave").length,    icon: Calendar, color: "#D97706", bg: "#FEF3C7" },
    { label: "MỚI TRONG THÁNG",   value: "+5",                                                   icon: UserPlus, color: "#2E86AB", bg: "#DBEAFE" },
  ];

  return (
    <div className="p-6 space-y-5 max-w-[1400px]">
      {/* Page header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "Lora, serif" }}>
            Danh sách nhân sự
          </h1>
          <p className="text-sm text-gray-500 mt-0.5">Quản lý và theo dõi thông tin nhân viên y tế</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border border-gray-200 bg-white hover:border-[#16594A]/30 hover:text-[#16594A] transition-all shadow-sm text-gray-700">
            <Download size={15} /> Xuất báo cáo
          </button>
          <button onClick={openAdd} className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white shadow-sm hover:opacity-90 transition-all"
            style={{ background: PRIMARY }}>
            <UserPlus size={15} /> Thêm nhân sự mới
          </button>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((s, i) => {
          const Icon = s.icon;
          return (
            <motion.div key={s.label}
              initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
              className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm flex items-center justify-between hover:shadow-md transition-all"
            >
              <div>
                <p className="text-[11px] font-bold text-gray-400 tracking-wide mb-1">{s.label}</p>
                <p className="text-3xl font-bold" style={{ color: s.color }}>{s.value}</p>
              </div>
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: s.bg }}>
                <Icon size={22} style={{ color: s.color }} />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Table card */}
      <motion.div
        initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.28 }}
        className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
      >
        {/* Filter bar */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 flex-wrap gap-3">
          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex items-center gap-1.5 text-sm font-semibold text-gray-600">
              <Filter size={14} style={{ color: PRIMARY }} /> Bộ lọc:
            </div>
            {/* Specialty select */}
            <div className="relative">
              <select value={specialty} onChange={e => { setSpecialty(e.target.value); setPage(1); }}
                className="appearance-none bg-gray-50 border border-gray-200 rounded-xl pl-3 pr-8 py-2 text-sm font-medium text-gray-700 outline-none cursor-pointer hover:border-[#16594A]/40 transition-colors"
                style={{ backgroundImage: "none" }}>
                {SPECIALTIES.map(s => <option key={s}>{s}</option>)}
              </select>
              <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
            {/* Role select */}
            <div className="relative">
              <select value={roleFilter} onChange={e => { setRoleFilter(e.target.value); setPage(1); }}
                className="appearance-none bg-gray-50 border border-gray-200 rounded-xl pl-3 pr-8 py-2 text-sm font-medium text-gray-700 outline-none cursor-pointer hover:border-[#16594A]/40 transition-colors">
                {ROLES_FILTER.map(r => <option key={r}>{r}</option>)}
              </select>
              <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
            {/* Search */}
            <div className="relative">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }}
                placeholder="Tìm tên, mã, email..."
                className="bg-gray-50 border border-gray-200 rounded-xl pl-8 pr-4 py-2 text-sm outline-none w-48 hover:border-[#16594A]/40 focus:border-[#16594A]/60 focus:ring-2 transition-all"
                style={{ "--tw-ring-color": `${PRIMARY}20` } as React.CSSProperties}
              />
            </div>
          </div>
          {hasFilters && (
            <button onClick={clearFilters}
              className="text-sm font-semibold flex items-center gap-1 hover:underline transition-colors"
              style={{ color: PRIMARY }}>
              <X size={13} /> Xóa bộ lọc
            </button>
          )}
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="pl-5 pr-3 py-3 w-10">
                  <input type="checkbox"
                    checked={paginated.length > 0 && paginated.every(s => selected.has(s.id))}
                    onChange={toggleAll}
                    className="w-4 h-4 rounded accent-[#16594A] cursor-pointer"
                  />
                </th>
                {["NHÂN VIÊN", "CHỨC VỤ / CHUYÊN KHOA", "THÔNG TIN LIÊN HỆ", "NGÀY GIA NHẬP", "TRẠNG THÁI", "HÀNH ĐỘNG"].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-[11px] font-bold text-gray-400 tracking-wide whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {paginated.map(s => {
                const st = STATUS_CFG[s.status];
                const isChecked = selected.has(s.id);
                return (
                  <tr key={s.id}
                    className={`transition-colors hover:bg-[#F9F6F0] ${isChecked ? "bg-[#F9F6F0]" : ""}`}>
                    {/* Checkbox */}
                    <td className="pl-5 pr-3 py-3.5">
                      <input type="checkbox" checked={isChecked} onChange={() => toggleRow(s.id)}
                        className="w-4 h-4 rounded accent-[#16594A] cursor-pointer" />
                    </td>

                    {/* Staff info */}
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        {s.avatar ? (
                          <img src={`https://images.unsplash.com/${s.avatar}?auto=format&fit=crop&w=80&q=80`}
                            className="w-9 h-9 rounded-full object-cover shrink-0" alt={s.name} />
                        ) : (
                          <div className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0"
                            style={{ background: s.avatarColor }}>
                            {s.avatarLetter}
                          </div>
                        )}
                        <div>
                          <p className="text-sm font-semibold text-gray-800">{s.name}</p>
                          <p className="text-[11px] text-gray-400 font-medium">ID: {s.id}</p>
                        </div>
                      </div>
                    </td>

                    {/* Role / Specialty */}
                    <td className="px-4 py-3.5">
                      <p className="text-sm font-medium text-gray-800">{s.role}</p>
                      <p className="text-[11px] mt-0.5 font-medium" style={{ color: PRIMARY }}>{s.specialty}</p>
                    </td>

                    {/* Contact */}
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-1.5 text-xs text-gray-600 mb-1">
                        <Mail size={11} className="text-gray-400 shrink-0" /> {s.email}
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-gray-600">
                        <Phone size={11} className="text-gray-400 shrink-0" /> {s.phone}
                      </div>
                    </td>

                    {/* Join date */}
                    <td className="px-4 py-3.5">
                      <p className="text-sm text-gray-700">{s.joined}</p>
                    </td>

                    {/* Status */}
                    <td className="px-4 py-3.5">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full"
                        style={{ background: st.bg, color: st.color }}>
                        <span className="w-1.5 h-1.5 rounded-full" style={{ background: st.dot }} />
                        {st.label}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="px-4 py-3.5">
                      <div className="relative">
                        <button onClick={() => setActionMenu(actionMenu === s.id ? null : s.id)}
                          className="w-8 h-8 rounded-xl flex items-center justify-center hover:bg-gray-100 transition-colors text-gray-500">
                          <MoreHorizontal size={16} />
                        </button>
                        <AnimatePresence>
                          {actionMenu === s.id && (
                            <motion.div
                              initial={{ opacity: 0, scale: 0.95, y: -4 }}
                              animate={{ opacity: 1, scale: 1, y: 0 }}
                              exit={{ opacity: 0, scale: 0.95, y: -4 }}
                              transition={{ duration: 0.12 }}
                              className="absolute right-0 top-9 z-30 w-44 bg-white rounded-xl border border-gray-200 shadow-xl overflow-hidden"
                            >
                              {[
                                { icon: Eye,       label: "Xem chi tiết",   color: "text-gray-600", action: () => { setViewStaff(s); setActionMenu(null); } },
                                { icon: Pencil,    label: "Chỉnh sửa",      color: "text-gray-600", action: () => { openEdit(s); setActionMenu(null); } },
                                { icon: UserCheck, label: "Đổi trạng thái", color: "text-gray-600", action: () => { setStatusStaff(s); setActionMenu(null); } },
                                { icon: Trash2,    label: "Xóa nhân sự",    color: "text-red-500",  action: () => { setDeleteStaff(s); setActionMenu(null); } },
                              ].map(({ icon: Icon, label, color, action }) => (
                                <button key={label} onClick={action}
                                  className={`w-full flex items-center gap-2.5 px-4 py-2.5 text-sm hover:bg-gray-50 transition-colors ${color}`}>
                                  <Icon size={14} /> {label}
                                </button>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {paginated.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-16 text-center text-sm text-gray-400">
                    Không tìm thấy nhân sự phù hợp với bộ lọc.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-5 py-4 border-t border-gray-100">
          <p className="text-xs text-gray-500">
            Hiển thị {filtered.length === 0 ? 0 : (page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} của <span className="font-semibold text-gray-700">{filtered.length} nhân sự</span>
          </p>
          <div className="flex items-center gap-1">
            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
              className="w-8 h-8 rounded-lg flex items-center justify-center border border-gray-200 hover:border-[#16594A]/40 disabled:opacity-40 disabled:cursor-not-allowed transition-all text-gray-600">
              <ChevronLeft size={14} />
            </button>
            {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
              const p = totalPages <= 5 ? i + 1 : page <= 3 ? i + 1 : page >= totalPages - 2 ? totalPages - 4 + i : page - 2 + i;
              return (
                <button key={p} onClick={() => setPage(p)}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-semibold border transition-all"
                  style={page === p
                    ? { background: PRIMARY, color: "white", borderColor: PRIMARY }
                    : { background: "white", color: "#374151", borderColor: "#E5E7EB" }}
                  onMouseEnter={e => { if (page !== p) (e.currentTarget as HTMLElement).style.borderColor = `${PRIMARY}50`; }}
                  onMouseLeave={e => { if (page !== p) (e.currentTarget as HTMLElement).style.borderColor = "#E5E7EB"; }}
                >
                  {p}
                </button>
              );
            })}
            <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
              className="w-8 h-8 rounded-lg flex items-center justify-center border border-gray-200 hover:border-[#16594A]/40 disabled:opacity-40 disabled:cursor-not-allowed transition-all text-gray-600">
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </motion.div>

      {/* ── Add modal ── */}
      {addModal && <StaffFormModal title="Thêm nhân sự mới" onSubmit={handleAddSubmit} onClose={() => setAddModal(false)} />}

      {/* ── Edit modal ── */}
      {editStaff && <StaffFormModal title={`Chỉnh sửa — ${editStaff.name}`} onSubmit={handleEditSubmit} onClose={() => setEditStaff(null)} />}

      {/* ── View detail modal ── */}
      {viewStaff && (() => {
        const st = STATUS_CFG[viewStaff.status];
        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.45)" }} onClick={() => setViewStaff(null)}>
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md" onClick={e => e.stopPropagation()}>
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                <h2 className="font-bold text-gray-900" style={{ fontFamily: "Lora, serif" }}>Hồ sơ nhân viên</h2>
                <button onClick={() => setViewStaff(null)} className="w-8 h-8 flex items-center justify-center rounded-xl hover:bg-gray-100 text-gray-400 transition-colors"><X size={16} /></button>
              </div>
              <div className="p-6 space-y-5">
                <div className="flex items-center gap-4">
                  {viewStaff.avatar
                    ? <img src={`https://images.unsplash.com/${viewStaff.avatar}?auto=format&fit=crop&w=150&q=80`} className="w-16 h-16 rounded-2xl object-cover" alt={viewStaff.name} />
                    : <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-white text-2xl font-bold" style={{ background: viewStaff.avatarColor }}>{viewStaff.avatarLetter}</div>
                  }
                  <div>
                    <p className="font-bold text-gray-900 text-lg">{viewStaff.name}</p>
                    <p className="text-sm font-medium mt-0.5" style={{ color: PRIMARY }}>{viewStaff.role} · {viewStaff.specialty}</p>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full mt-1.5" style={{ background: st.bg, color: st.color }}>
                      <span className="w-1.5 h-1.5 rounded-full" style={{ background: st.dot }} />{st.label}
                    </span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  {[
                    { label: "Mã nhân viên", value: viewStaff.id },
                    { label: "Ngày gia nhập", value: viewStaff.joined },
                    { label: "Email", value: viewStaff.email },
                    { label: "Điện thoại", value: viewStaff.phone },
                  ].map(row => (
                    <div key={row.label} className="bg-gray-50 rounded-xl p-3">
                      <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide mb-1">{row.label}</p>
                      <p className="text-gray-800 font-medium truncate">{row.value}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex justify-end gap-3 px-6 py-4 border-t border-gray-100">
                <button onClick={() => { setViewStaff(null); openEdit(viewStaff); }} className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-colors hover:opacity-90" style={{ background: PRIMARY }}>
                  <span className="flex items-center gap-2"><Pencil size={13} /> Chỉnh sửa</span>
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      {/* ── Change status modal ── */}
      {statusStaff && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.45)" }} onClick={() => setStatusStaff(null)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h2 className="font-bold text-gray-900" style={{ fontFamily: "Lora, serif" }}>Đổi trạng thái</h2>
              <button onClick={() => setStatusStaff(null)} className="w-8 h-8 flex items-center justify-center rounded-xl hover:bg-gray-100 text-gray-400 transition-colors"><X size={16} /></button>
            </div>
            <div className="p-5 space-y-2">
              <p className="text-sm text-gray-500 mb-4">Chọn trạng thái mới cho <span className="font-semibold text-gray-800">{statusStaff.name}</span></p>
              {(Object.entries(STATUS_CFG) as [StaffStatus, typeof STATUS_CFG[StaffStatus]][]).map(([key, cfg]) => (
                <button key={key} onClick={() => handleStatusChange(key)}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl border-2 text-sm font-medium transition-all text-left"
                  style={statusStaff.status === key
                    ? { borderColor: cfg.color, background: cfg.bg, color: cfg.color }
                    : { borderColor: "#E5E7EB", color: "#374151" }}>
                  <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: cfg.dot }} />
                  {cfg.label}
                  {statusStaff.status === key && <CheckCircle2 size={15} className="ml-auto" style={{ color: cfg.color }} />}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── Delete confirm modal ── */}
      {deleteStaff && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.45)" }} onClick={() => setDeleteStaff(null)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm" onClick={e => e.stopPropagation()}>
            <div className="p-6 text-center">
              <div className="w-14 h-14 rounded-full bg-red-50 flex items-center justify-center mx-auto mb-4">
                <Trash2 size={22} className="text-red-500" />
              </div>
              <h2 className="font-bold text-gray-900 text-lg mb-2">Xóa nhân sự?</h2>
              <p className="text-sm text-gray-500 leading-relaxed">
                Bạn có chắc muốn xóa <span className="font-semibold text-gray-800">{deleteStaff.name}</span>? Hành động này không thể hoàn tác.
              </p>
            </div>
            <div className="flex gap-3 px-6 pb-6">
              <button onClick={() => setDeleteStaff(null)} className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">Hủy</button>
              <button onClick={handleDelete} className="flex-1 px-4 py-2.5 rounded-xl bg-red-500 hover:bg-red-600 text-sm font-semibold text-white transition-colors">Xóa</button>
            </div>
          </div>
        </div>
      )}

      {/* ── Bulk Action Toolbar ── */}
      <AnimatePresence>
        {selected.size >= 2 && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 flex items-center gap-2 px-4 py-3 bg-gray-900 text-white rounded-2xl shadow-2xl"
          >
            <span className="text-sm font-semibold text-white/70 mr-1">
              Đã chọn <span className="font-extrabold text-white">{selected.size}</span>
            </span>
            <div className="w-px h-5 bg-white/20 mx-1" />
            <button
              onClick={() => {
                setStaffList(prev => prev.filter(s => !selected.has(s.id)));
                setSelected(new Set());
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-semibold transition-colors"
              style={{ background: "rgba(239,68,68,0.2)", color: "#FCA5A5" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "rgba(239,68,68,0.3)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "rgba(239,68,68,0.2)"; }}
            >
              <Trash2 size={13} /> Xóa các mục chọn
            </button>
            <button
              onClick={() => {
                const names = staffList.filter(s => selected.has(s.id)).map(s => s.name).join(", ");
                alert(`Đã gán ca trực khẩn cấp cho: ${names}`);
                setSelected(new Set());
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-semibold transition-colors"
              style={{ background: "rgba(245,158,11,0.2)", color: "#FCD34D" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "rgba(245,158,11,0.3)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "rgba(245,158,11,0.2)"; }}
            >
              <Zap size={13} /> Gán ca trực khẩn cấp
            </button>
            <button
              onClick={() => {
                setStaffList(prev => prev.map(s =>
                  selected.has(s.id) ? { ...s, status: s.status === "working" ? "leave" : "working" } : s
                ));
                setSelected(new Set());
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-semibold transition-colors"
              style={{ background: "rgba(96,165,250,0.2)", color: "#93C5FD" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "rgba(96,165,250,0.3)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "rgba(96,165,250,0.2)"; }}
            >
              <UserCheck size={13} /> Đổi trạng thái
            </button>
            <button onClick={() => setSelected(new Set())}
              className="ml-1 w-6 h-6 flex items-center justify-center rounded-lg text-white/40 hover:text-white transition-colors">
              <X size={14} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── Revenue data ──────────────────────────────────────────────────────────────
const REV_WEEK = [
  { t: "T2 20/5",  revenue: 162, profit: 58,  visits: 54  },
  { t: "T3 21/5",  revenue: 228, profit: 82,  visits: 76  },
  { t: "T4 22/5",  revenue: 195, profit: 70,  visits: 65  },
  { t: "T5 23/5",  revenue: 270, profit: 97,  visits: 90  },
  { t: "T6 24/5",  revenue: 312, profit: 112, visits: 104 },
  { t: "T7 25/5",  revenue: 285, profit: 102, visits: 95  },
  { t: "CN 26/5",  revenue: 138, profit: 50,  visits: 46  },
];
const REV_MONTH = [
  { t: "T1",  revenue: 820,  profit: 295, visits: 310 },
  { t: "T2",  revenue: 740,  profit: 266, visits: 285 },
  { t: "T3",  revenue: 900,  profit: 324, visits: 340 },
  { t: "T4",  revenue: 860,  profit: 309, visits: 325 },
  { t: "T5",  revenue: 1050, profit: 378, visits: 398 },
  { t: "T6",  revenue: 980,  profit: 352, visits: 370 },
  { t: "T7",  revenue: 1120, profit: 403, visits: 420 },
  { t: "T8",  revenue: 1080, profit: 389, visits: 405 },
  { t: "T9",  revenue: 1240, profit: 446, visits: 460 },
  { t: "T10", revenue: 1180, profit: 425, visits: 440 },
  { t: "T11", revenue: 1320, profit: 475, visits: 495 },
  { t: "T12", revenue: 1246, profit: 453, visits: 442 },
];
const REV_YEAR = [
  { t: "2020", revenue: 4200, profit: 1512, visits: 1540 },
  { t: "2021", revenue: 5100, profit: 1836, visits: 1870 },
  { t: "2022", revenue: 5800, profit: 2088, visits: 2130 },
  { t: "2023", revenue: 6600, profit: 2376, visits: 2420 },
  { t: "2024", revenue: 7400, profit: 2664, visits: 2716 },
  { t: "2025", revenue: 8200, profit: 2952, visits: 3010 },
  { t: "2026", revenue: 3900, profit: 1404, visits: 1430 },
];

const SPECIALTY_DATA = [
  { name: "Nội khoa",    revenue: 342 },
  { name: "Tim mạch",    revenue: 285 },
  { name: "Nhi khoa",    revenue: 198 },
  { name: "Ngoại khoa",  revenue: 174 },
  { name: "Da liễu",     revenue: 132 },
  { name: "Sản phụ",     revenue: 115 },
];

const TRANSACTIONS = [
  { id:"#INV-2041", patient:"Nguyễn Văn A", service:"Khám Tổng quát + Xét nghiệm máu", amount:"1,250,000đ", status:"paid",    time:"10:45 – 24/10" },
  { id:"#INV-2040", patient:"Trần Thị B",   service:"Siêu âm Tim + Điện tâm đồ",       amount:"850,000đ",   status:"paid",    time:"09:30 – 24/10" },
  { id:"#INV-2039", patient:"Lê Văn C",     service:"Khám Nhi + Thuốc",                amount:"420,000đ",   status:"pending", time:"08:15 – 24/10" },
  { id:"#INV-2038", patient:"Phạm Thị D",   service:"Nội soi dạ dày (Có mê)",          amount:"2,800,000đ", status:"paid",    time:"16:20 – 23/10" },
  { id:"#INV-2037", patient:"Hoàng Văn E",  service:"Khám Tim mạch định kỳ",           amount:"350,000đ",   status:"paid",    time:"14:00 – 23/10" },
  { id:"#INV-2036", patient:"Nguyễn Thị F", service:"Tiêm vaccine + Tư vấn",           amount:"680,000đ",   status:"refund",  time:"11:30 – 23/10" },
  { id:"#INV-2035", patient:"Trần Văn G",   service:"Xét nghiệm máu tổng quát",        amount:"290,000đ",   status:"paid",    time:"09:00 – 23/10" },
];

const TX_STATUS: Record<string, { label: string; bg: string; color: string }> = {
  paid:    { label: "Đã thanh toán", bg: "#DCFCE7", color: "#16A34A" },
  pending: { label: "Chờ xử lý",     bg: "#FEF9C3", color: "#CA8A04" },
  refund:  { label: "Hoàn tiền",     bg: "#FEF2F2", color: "#DC2626" },
};

type RevPeriod = "week" | "month" | "year";

const PERIOD_META: Record<RevPeriod, {
  label: string; data: typeof REV_MONTH;
  stats: { revenue: string; profit: string; visits: string; avg: string };
  unit: string;
}> = {
  week:  { label: "Tuần này", data: REV_WEEK,  unit: "M đ",
    stats: { revenue: "1,590M", profit: "571M", visits: "530", avg: "300K" } },
  month: { label: "Tháng này", data: REV_MONTH, unit: "M đ",
    stats: { revenue: "1,245.5M", profit: "452.8M", visits: "3,420", avg: "364K" } },
  year:  { label: "Năm 2026", data: REV_YEAR,  unit: "M đ",
    stats: { revenue: "8,200M", profit: "2,952M", visits: "30,116", avg: "272K" } },
};

function RevTooltip({ active, payload, label }: { active?: boolean; payload?: { value: number; name: string; color: string }[]; label?: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-gray-100 rounded-xl shadow-lg px-4 py-3 text-xs">
      <p className="font-bold text-gray-700 mb-1.5">{label}</p>
      {payload.map((p, i) => (
        <div key={i} className="flex items-center gap-2 mb-0.5">
          <span className="w-2 h-2 rounded-full inline-block" style={{ background: p.color }} />
          <span className="text-gray-500">
            {p.name === "revenue" ? "Doanh thu" : p.name === "profit" ? "Lợi nhuận" : "Lượt khám"}:
          </span>
          <span className="font-semibold text-gray-800">
            {p.name === "visits" ? p.value : `${p.value}M đ`}
          </span>
        </div>
      ))}
    </div>
  );
}

function SpecialtyTooltip({ active, payload, label }: { active?: boolean; payload?: { value: number }[]; label?: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-gray-100 rounded-xl shadow-lg px-4 py-3 text-xs">
      <p className="font-bold text-gray-700 mb-1">{label}</p>
      <p className="text-gray-600">Doanh thu: <span className="font-semibold text-gray-800">{payload[0].value}M đ</span></p>
    </div>
  );
}

// ── Revenue page ──────────────────────────────────────────────────────────────
const TX_PAGE_SIZE = 4;

function RevenuePage() {
  const [period, setPeriod] = useState<RevPeriod>("month");
  const [txPage, setTxPage]   = useState(1);
  const meta = PERIOD_META[period];
  const txTotalPages = Math.max(1, Math.ceil(TRANSACTIONS.length / TX_PAGE_SIZE));
  const uid = useRef(Math.random().toString(36).slice(2)).current;
  const gRevId  = `gRevR-${uid}`;
  const gProfId = `gProf-${uid}`;

  const revenueStats = [
    { label: "Tổng doanh thu",  value: meta.stats.revenue, unit: "đ", change: "+12.5%", up: true,  icon: CircleDollarSign, iconBg: `${PRIMARY}18`, iconColor: PRIMARY },
    { label: "Lợi nhuận ròng",  value: meta.stats.profit,  unit: "đ", change: "+8.2%",  up: true,  icon: TrendingUp,       iconBg: "#DCFCE7",      iconColor: "#16A34A" },
    { label: "Lượt khám (Ca)",  value: meta.stats.visits,  unit: "",  change: "-2.1%",  up: false, icon: Activity,         iconBg: "#FEF3C7",      iconColor: "#D97706" },
    { label: "Giá trị TB / Ca", value: meta.stats.avg,     unit: "đ", change: "+4.5%",  up: true,  icon: Receipt,          iconBg: "#EFF6FF",      iconColor: "#2563EB" },
  ];

  const displayedTx = TRANSACTIONS.slice((txPage - 1) * TX_PAGE_SIZE, txPage * TX_PAGE_SIZE);

  return (
    <div className="p-6 space-y-5 max-w-[1400px]">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "Lora, serif" }}>
            Doanh thu & Báo cáo
          </h1>
          <p className="text-sm text-gray-500 mt-0.5">Theo dõi hiệu quả kinh doanh và dòng tiền phòng khám</p>
        </div>
        <div className="flex items-center gap-3">
          {/* Period selector */}
          <div className="flex items-center bg-gray-100 rounded-xl p-1 gap-0.5">
            {(["week", "month", "year"] as RevPeriod[]).map(p => (
              <button key={p} onClick={() => setPeriod(p)}
                className="px-4 py-1.5 rounded-lg text-xs font-semibold transition-all"
                style={period === p
                  ? { background: "white", color: PRIMARY, boxShadow: "0 1px 4px rgba(0,0,0,0.1)" }
                  : { color: "#9CA3AF" }}>
                {p === "week" ? "Tuần" : p === "month" ? "Tháng" : "Năm"}
              </button>
            ))}
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white shadow-sm hover:opacity-90 transition-all"
            style={{ background: PRIMARY }}>
            <Download size={15} /> Xuất báo cáo
          </button>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {revenueStats.map((s, i) => {
          const Icon = s.icon;
          return (
            <motion.div key={s.label}
              initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
              className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: s.iconBg }}>
                  <Icon size={19} style={{ color: s.iconColor }} />
                </div>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1 ${
                  s.up ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"
                }`}>
                  {s.up ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
                  {s.change}
                </span>
              </div>
              <p className="text-2xl font-bold text-gray-900">{s.value}{s.unit && <span className="text-base font-semibold"> {s.unit}</span>}</p>
              <p className="text-sm text-gray-500 mt-0.5">{s.label}</p>
              <p className="text-[11px] text-gray-400 mt-1">so với {period === "week" ? "tuần" : period === "month" ? "tháng" : "năm"} trước</p>
            </motion.div>
          );
        })}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-5">
        {/* Trend line chart */}
        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="xl:col-span-3 bg-white rounded-2xl border border-gray-100 p-5 shadow-sm"
        >
          <div className="flex items-center justify-between mb-1">
            <div>
              <h3 className="font-bold text-gray-800" style={{ fontFamily: "Lora, serif" }}>Xu hướng doanh thu</h3>
              <p className="text-xs text-gray-400 mt-0.5">{meta.label} · Đơn vị: M đ</p>
            </div>
            <button className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center transition-colors text-gray-400">
              <MoreHorizontal size={16} />
            </button>
          </div>

          <ResponsiveContainer width="100%" height={230}>
            <AreaChart data={meta.data} margin={{ top: 8, right: 4, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id={gRevId} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor={PRIMARY} stopOpacity={0.2} />
                  <stop offset="95%" stopColor={PRIMARY} stopOpacity={0} />
                </linearGradient>
                <linearGradient id={gProfId} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#16A34A" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#16A34A" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false} />
              <XAxis dataKey="t" tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
              <Tooltip content={<RevTooltip />} />
              <Area key="revenue" type="monotone" dataKey="revenue" stroke={PRIMARY}  strokeWidth={2.5} fill={`url(#${gRevId})`}  dot={false} activeDot={{ r: 4, fill: PRIMARY }} />
              <Area key="profit"  type="monotone" dataKey="profit"  stroke="#16A34A" strokeWidth={2}   fill={`url(#${gProfId})`} dot={false} activeDot={{ r: 4, fill: "#16A34A" }} />
            </AreaChart>
          </ResponsiveContainer>

          <div className="flex items-center gap-5 mt-2">
            <span className="flex items-center gap-1.5 text-xs text-gray-500">
              <span className="w-3 h-0.5 rounded inline-block" style={{ background: PRIMARY }} /> Doanh thu
            </span>
            <span className="flex items-center gap-1.5 text-xs text-gray-500">
              <span className="w-3 h-0.5 rounded inline-block bg-green-600" /> Lợi nhuận
            </span>
          </div>
        </motion.div>

        {/* Specialty bar chart */}
        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="xl:col-span-2 bg-white rounded-2xl border border-gray-100 p-5 shadow-sm"
        >
          <div className="flex items-center justify-between mb-1">
            <div>
              <h3 className="font-bold text-gray-800" style={{ fontFamily: "Lora, serif" }}>Doanh thu theo Chuyên khoa</h3>
              <p className="text-xs text-gray-400 mt-0.5">{meta.label} · Đơn vị: M đ</p>
            </div>
            <button className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center transition-colors text-gray-400">
              <MoreHorizontal size={16} />
            </button>
          </div>

          <ResponsiveContainer width="100%" height={230}>
            <BarChart data={SPECIALTY_DATA} margin={{ top: 8, right: 4, left: -20, bottom: 0 }} barSize={20}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
              <Tooltip content={<SpecialtyTooltip />} />
              <Bar dataKey="revenue" radius={[6, 6, 0, 0]}
                fill={PRIMARY}
              />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Recent transactions */}
      <motion.div
        initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
        className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <div>
            <h3 className="font-bold text-gray-800" style={{ fontFamily: "Lora, serif" }}>Giao dịch gần đây</h3>
            <p className="text-xs text-gray-400 mt-0.5">Các giao dịch thanh toán mới nhất</p>
          </div>
          <span className="text-xs text-gray-400">
            {(txPage - 1) * TX_PAGE_SIZE + 1}–{Math.min(txPage * TX_PAGE_SIZE, TRANSACTIONS.length)} / {TRANSACTIONS.length} giao dịch
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50/60">
                {["Mã HB", "Bệnh nhân", "Dịch vụ", "Số Tiền", "Trạng thái", "Thời gian"].map(h => (
                  <th key={h} className="px-5 py-3 text-left text-[11px] font-bold text-gray-400 tracking-wide whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              <AnimatePresence>
                {displayedTx.map((tx, i) => {
                  const st = TX_STATUS[tx.status];
                  return (
                    <motion.tr key={tx.id}
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                      transition={{ delay: i * 0.04 }}
                      className="hover:bg-[#F9F6F0] transition-colors"
                    >
                      <td className="px-5 py-3.5">
                        <span className="text-sm font-bold" style={{ color: PRIMARY }}>{tx.id}</span>
                      </td>
                      <td className="px-5 py-3.5">
                        <p className="text-sm font-semibold text-gray-800">{tx.patient}</p>
                      </td>
                      <td className="px-5 py-3.5">
                        <p className="text-sm text-gray-600">{tx.service}</p>
                      </td>
                      <td className="px-5 py-3.5">
                        <p className="text-sm font-bold text-gray-800">{tx.amount}</p>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full"
                          style={{ background: st.bg, color: st.color }}>
                          <span className="w-1.5 h-1.5 rounded-full" style={{ background: st.color }} />
                          {st.label}
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        <p className="text-xs text-gray-500">{tx.time}</p>
                      </td>
                    </motion.tr>
                  );
                })}
              </AnimatePresence>
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between px-5 py-4 border-t border-gray-100">
          <p className="text-xs text-gray-500">
            Trang <span className="font-semibold text-gray-700">{txPage}</span> / {txTotalPages}
          </p>
          <div className="flex items-center gap-1">
            <button onClick={() => setTxPage(p => Math.max(1, p - 1))} disabled={txPage === 1}
              className="w-8 h-8 rounded-lg flex items-center justify-center border border-gray-200 hover:border-[#16594A]/40 disabled:opacity-40 disabled:cursor-not-allowed transition-all text-gray-600">
              <ChevronLeft size={14} />
            </button>
            {Array.from({ length: txTotalPages }, (_, i) => i + 1).map(p => (
              <button key={p} onClick={() => setTxPage(p)}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-semibold border transition-all"
                style={txPage === p
                  ? { background: PRIMARY, color: "white", borderColor: PRIMARY }
                  : { background: "white", color: "#374151", borderColor: "#E5E7EB" }}>
                {p}
              </button>
            ))}
            <button onClick={() => setTxPage(p => Math.min(txTotalPages, p + 1))} disabled={txPage === txTotalPages}
              className="w-8 h-8 rounded-lg flex items-center justify-center border border-gray-200 hover:border-[#16594A]/40 disabled:opacity-40 disabled:cursor-not-allowed transition-all text-gray-600">
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// ── Pharmacy data ─────────────────────────────────────────────────────────────
type PharmacyStatus = "Còn hàng" | "Sắp hết" | "Hết hàng";
interface PharmacyItem {
  id: string;
  name: string;
  category: string;
  qty: number;
  unit: string;
  price: string;
  expiry: string;
  status: PharmacyStatus;
  lowThreshold: number;
}

const PHARMACY_LIST: PharmacyItem[] = [
  { id:"MED-001", name:"Paracetamol 500mg",        category:"Dược phẩm",  qty:1500, unit:"Viên", price:"500đ",     expiry:"12/10/2025", status:"Còn hàng", lowThreshold:100 },
  { id:"MED-002", name:"Khẩu trang y tế N95",      category:"Thiết bị",   qty:50,   unit:"Hộp",  price:"45,000đ",  expiry:"-",          status:"Sắp hết",  lowThreshold:100 },
  { id:"MED-003", name:"Amoxicillin 250mg",         category:"Dược phẩm",  qty:0,    unit:"Vỉ",   price:"12,000đ",  expiry:"01/05/2024", status:"Hết hàng", lowThreshold:50  },
  { id:"MED-004", name:"Cồn sát khuẩn 70 độ",      category:"Thiết bị",   qty:5,    unit:"Lít",  price:"85,000đ",  expiry:"-",          status:"Sắp hết",  lowThreshold:20  },
  { id:"MED-005", name:"Găng tay cao su Vglove",   category:"Thiết bị",   qty:20,   unit:"Hộp",  price:"38,000đ",  expiry:"-",          status:"Sắp hết",  lowThreshold:30  },
  { id:"MED-006", name:"Vitamin C 1000mg",          category:"Dược phẩm",  qty:800,  unit:"Viên", price:"1,200đ",   expiry:"05/03/2026", status:"Còn hàng", lowThreshold:100 },
  { id:"MED-007", name:"Ibuprofen 400mg",           category:"Dược phẩm",  qty:320,  unit:"Viên", price:"800đ",     expiry:"20/07/2025", status:"Còn hàng", lowThreshold:50  },
  { id:"MED-008", name:"Băng gạc vô trùng 10x10",  category:"Thiết bị",   qty:35,   unit:"Túi",  price:"5,000đ",   expiry:"-",          status:"Sắp hết",  lowThreshold:60  },
  { id:"MED-009", name:"Amoxicillin 500mg",         category:"Dược phẩm",  qty:0,    unit:"Vỉ",   price:"15,000đ",  expiry:"15/01/2024", status:"Hết hàng", lowThreshold:50  },
  { id:"MED-010", name:"Nhiệt kế điện tử",          category:"Thiết bị",   qty:8,    unit:"Cái",  price:"120,000đ", expiry:"-",          status:"Còn hàng", lowThreshold:5   },
];

const PHARMACY_STATUS_CFG: Record<PharmacyStatus, { bg: string; color: string }> = {
  "Còn hàng": { bg: "#DCFCE7", color: "#16A34A" },
  "Sắp hết":  { bg: "#FEF3C7", color: "#D97706" },
  "Hết hàng": { bg: "#FEE2E2", color: "#DC2626" },
};

interface HistoryEntry {
  type: "nhap" | "xuat";
  item: string;
  detail: string;
  time: string;
}

const PHARMACY_HISTORY: HistoryEntry[] = [
  { type:"nhap", item:"Khẩu trang y tế N95",     detail:"Số lượng: 200 Hộp • Bởi: Nguyễn Văn A",   time:"10:30, Hôm nay" },
  { type:"xuat", item:"Paracetamol 500mg",        detail:"Số lượng: 50 Viên • Phòng khám 02",        time:"09:15, Hôm nay" },
  { type:"nhap", item:"Cồn sát khuẩn 70 độ",     detail:"Số lượng: 10 Lít • Bởi: Trần Thị B",       time:"16:00, Hôm qua" },
  { type:"xuat", item:"Ibuprofen 400mg",          detail:"Số lượng: 100 Viên • Phòng khám 01",       time:"14:30, Hôm qua" },
  { type:"nhap", item:"Băng gạc vô trùng 10x10", detail:"Số lượng: 50 Túi • Bởi: Nguyễn Văn A",    time:"11:00, 20/05"   },
];

const PHARM_PAGE_SIZE = 10;

// ── Import modal ──────────────────────────────────────────────────────────────
interface ImportForm {
  name: string; category: string; qty: string; unit: string; price: string; expiry: string; note: string;
}
const EMPTY_FORM: ImportForm = { name: "", category: "Dược phẩm", qty: "", unit: "", price: "", expiry: "", note: "" };

function ImportModal({ onClose, onSubmit }: { onClose: () => void; onSubmit: (f: ImportForm) => void }) {
  const [form, setForm] = useState<ImportForm>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<ImportForm>>({});

  const set = (field: keyof ImportForm) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm(prev => ({ ...prev, [field]: e.target.value }));

  const validate = () => {
    const e: Partial<ImportForm> = {};
    if (!form.name.trim())   e.name = "Vui lòng nhập tên vật tư";
    if (!form.qty.trim() || isNaN(Number(form.qty)) || Number(form.qty) <= 0) e.qty = "Số lượng phải là số dương";
    if (!form.unit.trim())   e.unit = "Vui lòng nhập đơn vị";
    return e;
  };

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length > 0) { setErrors(e); return; }
    onSubmit(form);
    onClose();
  };

  const inputCls = "w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none transition-all hover:border-[#16594A]/40 focus:border-[#16594A]/60 focus:ring-2";
  const inputStyle = { "--tw-ring-color": `${PRIMARY}20` } as React.CSSProperties;
  const labelCls = "block text-xs font-bold text-gray-600 mb-1 uppercase tracking-wide";
  const errorCls = "text-[11px] text-red-500 mt-1";

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      >
        {/* Backdrop */}
        <motion.div
          className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          onClick={onClose}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        />

        {/* Modal */}
        <motion.div
          className="relative bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden"
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100"
            style={{ background: `linear-gradient(135deg, ${PRIMARY}0D, transparent)` }}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${PRIMARY}15` }}>
                <PackageOpen size={20} style={{ color: PRIMARY }} />
              </div>
              <div>
                <h2 className="font-bold text-gray-900" style={{ fontFamily: "Lora, serif" }}>Nhập kho mới</h2>
                <p className="text-xs text-gray-500">Thêm vật tư / dược phẩm vào kho</p>
              </div>
            </div>
            <button onClick={onClose}
              className="w-8 h-8 rounded-xl flex items-center justify-center text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-all">
              <X size={16} />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4 max-h-[70vh] overflow-y-auto">
            {/* Name */}
            <div>
              <label className={labelCls}>Tên vật tư / dược phẩm <span className="text-red-500">*</span></label>
              <input value={form.name} onChange={set("name")} placeholder="Vd: Paracetamol 500mg..." className={inputCls} style={inputStyle} />
              {errors.name && <p className={errorCls}>{errors.name}</p>}
            </div>

            {/* Category + Unit row */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={labelCls}>Loại</label>
                <div className="relative">
                  <select value={form.category} onChange={set("category")}
                    className={`${inputCls} appearance-none pr-8 cursor-pointer`} style={inputStyle}>
                    <option>Dược phẩm</option>
                    <option>Thiết bị</option>
                  </select>
                  <ChevronDown size={13} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
              </div>
              <div>
                <label className={labelCls}>Đơn vị <span className="text-red-500">*</span></label>
                <input value={form.unit} onChange={set("unit")} placeholder="Viên, Hộp, Lít..." className={inputCls} style={inputStyle} />
                {errors.unit && <p className={errorCls}>{errors.unit}</p>}
              </div>
            </div>

            {/* Qty + Price row */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={labelCls}>Số lượng nhập <span className="text-red-500">*</span></label>
                <input value={form.qty} onChange={set("qty")} type="number" min="1" placeholder="0" className={inputCls} style={inputStyle} />
                {errors.qty && <p className={errorCls}>{errors.qty}</p>}
              </div>
              <div>
                <label className={labelCls}>Đơn giá</label>
                <input value={form.price} onChange={set("price")} placeholder="Vd: 500đ" className={inputCls} style={inputStyle} />
              </div>
            </div>

            {/* Expiry */}
            <div>
              <label className={labelCls}>Ngày hết hạn</label>
              <input value={form.expiry} onChange={set("expiry")} type="date" className={inputCls} style={inputStyle} />
            </div>

            {/* Note */}
            <div>
              <label className={labelCls}>Ghi chú</label>
              <textarea value={form.note} onChange={set("note")} rows={2}
                placeholder="Thông tin thêm về lô hàng, nhà cung cấp..."
                className={`${inputCls} resize-none`} style={inputStyle} />
            </div>
          </form>

          {/* Footer */}
          <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-end gap-3 bg-gray-50/50">
            <button type="button" onClick={onClose}
              className="px-5 py-2.5 rounded-xl text-sm font-semibold text-gray-600 border border-gray-200 hover:bg-gray-100 transition-all">
              Hủy bỏ
            </button>
            <button
              onClick={(e) => handleSubmit(e as unknown as React.FormEvent)}
              className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white flex items-center gap-2 shadow-sm hover:opacity-90 transition-all"
              style={{ background: PRIMARY }}
            >
              <CheckCircle2 size={15} /> Xác nhận nhập kho
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// ── Pharmacy page ─────────────────────────────────────────────────────────────
function PharmacyPage() {
  const [pharmList, setPharmList]   = useState<PharmacyItem[]>(PHARMACY_LIST);
  const [search, setSearch]         = useState("");
  const [catFilter, setCatFilter]   = useState("Tất cả loại");
  const [statFilter, setStatFilter] = useState("Tất cả trạng thái");
  const [page, setPage]             = useState(1);
  const [showImportModal, setShowImportModal] = useState(false);
  const [history, setHistory] = useState<HistoryEntry[]>(PHARMACY_HISTORY);
  const [editItem, setEditItem]     = useState<PharmacyItem | null>(null);
  const [deleteItem, setDeleteItem] = useState<PharmacyItem | null>(null);
  const [editForm, setEditForm]     = useState<{ name:string; category:string; qty:string; unit:string; price:string; expiry:string; status:PharmacyStatus }>({ name:"", category:"Dược phẩm", qty:"", unit:"", price:"", expiry:"", status:"Còn hàng" });
  const [editErrors, setEditErrors] = useState<Record<string,string>>({});

  const openEdit = (item: PharmacyItem) => {
    setEditForm({ name: item.name, category: item.category, qty: String(item.qty), unit: item.unit, price: item.price, expiry: item.expiry === "-" ? "" : item.expiry, status: item.status });
    setEditErrors({});
    setEditItem(item);
  };

  const handleEditSave = () => {
    const errs: Record<string,string> = {};
    if (!editForm.name.trim()) errs.name = "Tên không được để trống";
    if (!editForm.qty.trim() || isNaN(Number(editForm.qty)) || Number(editForm.qty) < 0) errs.qty = "Số lượng phải là số không âm";
    if (!editForm.unit.trim()) errs.unit = "Đơn vị không được để trống";
    if (Object.keys(errs).length > 0) { setEditErrors(errs); return; }
    setPharmList(prev => prev.map(p => p.id === editItem!.id
      ? { ...p, name: editForm.name, category: editForm.category as PharmacyItem["category"], qty: Number(editForm.qty), unit: editForm.unit, price: editForm.price, expiry: editForm.expiry || "-", status: editForm.status }
      : p
    ));
    setEditItem(null);
  };

  const handleDelete = () => {
    if (!deleteItem) return;
    setPharmList(prev => prev.filter(p => p.id !== deleteItem.id));
    setDeleteItem(null);
  };

  const filtered = useMemo(() => pharmList.filter(item => {
    const q = search.toLowerCase();
    const matchSearch = !q
      || item.name.toLowerCase().includes(q)
      || item.id.toLowerCase().includes(q)
      || item.category.toLowerCase().includes(q)
      || item.unit.toLowerCase().includes(q)
      || item.status.toLowerCase().includes(q);
    const matchCat    = catFilter === "Tất cả loại"        || item.category === catFilter;
    const matchStat   = statFilter === "Tất cả trạng thái" || item.status   === statFilter;
    return matchSearch && matchCat && matchStat;
  }), [pharmList, search, catFilter, statFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PHARM_PAGE_SIZE));
  const paginated  = filtered.slice((page - 1) * PHARM_PAGE_SIZE, page * PHARM_PAGE_SIZE);

  const outOfStock   = pharmList.filter(i => i.status === "Hết hàng").length;
  const lowStock     = pharmList.filter(i => i.status === "Sắp hết").length;
  const nearExpiry   = pharmList.filter(i => i.expiry !== "-" && i.status !== "Hết hàng").length;

  return (
    <div className="p-6 space-y-5 max-w-[1400px]">
      {/* Page header */}
      <motion.div
        initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
        className="flex items-start justify-between"
      >
        <div>
          <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "Lora, serif" }}>
            Quản lý kho dược & vật tư
          </h1>
          <p className="text-sm text-gray-500 mt-0.5">Theo dõi và quản lý tình trạng tồn kho vật tư y tế.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              placeholder="Tìm kiếm thuốc, thiết bị..."
              className="bg-white border border-gray-200 rounded-xl pl-8 pr-4 py-2.5 text-sm outline-none w-56 shadow-sm hover:border-[#16594A]/40 focus:border-[#16594A]/60 transition-all"
              onFocus={e => { e.currentTarget.style.boxShadow = `0 0 0 3px ${PRIMARY}12`; }}
              onBlur={e => { e.currentTarget.style.boxShadow = ""; }}
            />
          </div>
          <button
            onClick={() => setShowImportModal(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white shadow-sm hover:opacity-90 transition-all"
            style={{ background: PRIMARY }}
          >
            <Plus size={15} /> Nhập kho mới
          </button>
        </div>
      </motion.div>

      {/* Alert stat cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {([
          {
            label: "SẮP HẾT HÀNG", value: lowStock,   sub: "Vật tư cần nhập thêm",
            bg: "#F8FAFF", border: "#BFDBFE", color: "#1D4ED8", iconColor: "#2563EB",
            iconBg: "#DBEAFE", Icon: PackageOpen,
            desc: "mặt hàng sắp cạn",
          },
          {
            label: "HẾT HÀNG",    value: outOfStock,  sub: "Cần xử lý khẩn cấp",
            bg: "#FEF2F2", border: "#FECACA", color: "#DC2626", iconColor: "#DC2626",
            iconBg: "#FEE2E2", Icon: PackageX,
            desc: "mặt hàng đã hết",
          },
          {
            label: "SẮP HẾT HẠN", value: nearExpiry,  sub: "Trong vòng 30 ngày tới",
            bg: "#FFFBEB", border: "#FDE68A", color: "#D97706", iconColor: "#D97706",
            iconBg: "#FEF3C7", Icon: CalendarX,
            desc: "mặt hàng sắp hết hạn",
          },
        ] as const).map((card, i) => {
          const Icon = card.Icon;
          return (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
            className="rounded-2xl border p-5 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow cursor-default"
            style={{ background: card.bg, borderColor: card.border }}
          >
            {/* Icon block */}
            <div className="relative shrink-0">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center"
                style={{ background: card.iconBg }}>
                <Icon size={30} style={{ color: card.iconColor }} />
              </div>
              {/* Badge number */}
              <div
                className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-extrabold text-white shadow"
                style={{ background: card.color }}
              >
                {card.value}
              </div>
            </div>
            {/* Text */}
            <div className="flex-1 min-w-0">
              <p className="text-[10px] font-extrabold tracking-widest uppercase mb-0.5" style={{ color: card.iconColor }}>{card.label}</p>
              <p className="text-3xl font-extrabold leading-none" style={{ color: card.color }}>
                {card.value} <span className="text-sm font-semibold" style={{ color: card.color + "99" }}>mục</span>
              </p>
              <p className="text-xs mt-1.5 font-medium" style={{ color: card.color + "CC" }}>{card.desc}</p>
              <p className="text-[11px] mt-0.5" style={{ color: card.iconColor + "80" }}>{card.sub}</p>
            </div>
          </motion.div>
          );
        })}
      </div>

      {/* Inventory table */}
      <motion.div
        initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.26 }}
        className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
      >
        {/* Table header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 flex-wrap gap-3">
          <h3 className="font-bold text-gray-800" style={{ fontFamily: "Lora, serif" }}>Danh sách vật tư</h3>
          <div className="flex items-center gap-2 flex-wrap">
            {/* Category filter */}
            <div className="relative">
              <select
                value={catFilter}
                onChange={e => { setCatFilter(e.target.value); setPage(1); }}
                className="appearance-none bg-gray-50 border border-gray-200 rounded-xl pl-3 pr-8 py-2 text-sm font-medium text-gray-700 outline-none cursor-pointer hover:border-[#16594A]/40 transition-colors"
              >
                {["Tất cả loại", "Dược phẩm", "Thiết bị"].map(o => <option key={o}>{o}</option>)}
              </select>
              <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
            {/* Status filter */}
            <div className="relative">
              <select
                value={statFilter}
                onChange={e => { setStatFilter(e.target.value); setPage(1); }}
                className="appearance-none bg-gray-50 border border-gray-200 rounded-xl pl-3 pr-8 py-2 text-sm font-medium text-gray-700 outline-none cursor-pointer hover:border-[#16594A]/40 transition-colors"
              >
                {["Tất cả trạng thái", "Còn hàng", "Sắp hết", "Hết hàng"].map(o => <option key={o}>{o}</option>)}
              </select>
              <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
            {/* Search */}
            <div className="relative">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                value={search}
                onChange={e => { setSearch(e.target.value); setPage(1); }}
                placeholder="Tìm tên, mã, loại..."
                className="bg-gray-50 border border-gray-200 rounded-xl pl-8 pr-4 py-2 text-sm outline-none w-48 hover:border-[#16594A]/40 focus:border-[#16594A]/60 transition-all"
              />
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50/50">
                {["Tên vật tư", "Loại", "Số lượng", "Đơn giá", "Ngày hết hạn", "Trạng thái", "Hành động"].map(h => (
                  <th key={h} className="px-5 py-3 text-left text-[11px] font-bold text-gray-400 tracking-wide whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {paginated.map(item => {
                const st = PHARMACY_STATUS_CFG[item.status];
                const qtyRed    = item.qty === 0;
                const qtyOrange = !qtyRed && item.qty <= item.lowThreshold;
                const qtyColor  = qtyRed ? "#DC2626" : qtyOrange ? "#D97706" : "#374151";
                return (
                  <tr key={item.id} className="hover:bg-[#F9F6F0] transition-colors group">
                    {/* Name */}
                    <td className="px-5 py-3.5">
                      <p className="text-sm font-semibold text-gray-800">{item.name}</p>
                      <p className="text-[11px] text-gray-400 mt-0.5">{item.id}</p>
                    </td>
                    {/* Category */}
                    <td className="px-5 py-3.5">
                      <span className="text-xs font-medium px-2.5 py-1 rounded-full"
                        style={item.category === "Dược phẩm"
                          ? { background: `${PRIMARY}12`, color: PRIMARY }
                          : { background: "#EFF6FF", color: "#2563EB" }}>
                        {item.category}
                      </span>
                    </td>
                    {/* Quantity */}
                    <td className="px-5 py-3.5">
                      <p className="text-sm font-bold" style={{ color: qtyColor }}>
                        {item.qty.toLocaleString("vi-VN")} {item.unit}
                      </p>
                    </td>
                    {/* Price */}
                    <td className="px-5 py-3.5">
                      <p className="text-sm text-gray-700">{item.price}</p>
                    </td>
                    {/* Expiry */}
                    <td className="px-5 py-3.5">
                      <p className="text-sm text-gray-600">{item.expiry}</p>
                    </td>
                    {/* Status */}
                    <td className="px-5 py-3.5">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full"
                        style={{ background: st.bg, color: st.color }}>
                        <span className="w-1.5 h-1.5 rounded-full" style={{ background: st.color }} />
                        {item.status}
                      </span>
                    </td>
                    {/* Actions */}
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => openEdit(item)}
                          className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors text-gray-400"
                          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = `${PRIMARY}12`; (e.currentTarget as HTMLElement).style.color = PRIMARY; }}
                          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = ""; (e.currentTarget as HTMLElement).style.color = ""; }}
                          title="Chỉnh sửa"
                        >
                          <Pencil size={14} />
                        </button>
                        <button
                          onClick={() => setDeleteItem(item)}
                          className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors text-gray-400"
                          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "#FEE2E2"; (e.currentTarget as HTMLElement).style.color = "#DC2626"; }}
                          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = ""; (e.currentTarget as HTMLElement).style.color = ""; }}
                          title="Xóa"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {paginated.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-16 text-center text-sm text-gray-400">
                    Không tìm thấy vật tư phù hợp với bộ lọc.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-5 py-4 border-t border-gray-100">
          <p className="text-xs text-gray-500">
            Hiển thị {filtered.length === 0 ? 0 : (page - 1) * PHARM_PAGE_SIZE + 1}–{Math.min(page * PHARM_PAGE_SIZE, filtered.length)} của{" "}
            <span className="font-semibold text-gray-700">{filtered.length} vật tư</span>
          </p>
          <div className="flex items-center gap-1">
            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
              className="w-8 h-8 rounded-lg flex items-center justify-center border border-gray-200 hover:border-[#16594A]/40 disabled:opacity-40 disabled:cursor-not-allowed transition-all text-gray-600">
              <ChevronLeft size={14} />
            </button>
            {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
              const p = totalPages <= 5 ? i + 1 : page <= 3 ? i + 1 : page >= totalPages - 2 ? totalPages - 4 + i : page - 2 + i;
              return (
                <button key={p} onClick={() => setPage(p)}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-semibold border transition-all"
                  style={page === p
                    ? { background: PRIMARY, color: "white", borderColor: PRIMARY }
                    : { background: "white", color: "#374151", borderColor: "#E5E7EB" }}
                  onMouseEnter={e => { if (page !== p) (e.currentTarget as HTMLElement).style.borderColor = `${PRIMARY}50`; }}
                  onMouseLeave={e => { if (page !== p) (e.currentTarget as HTMLElement).style.borderColor = "#E5E7EB"; }}
                >
                  {p}
                </button>
              );
            })}
            <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
              className="w-8 h-8 rounded-lg flex items-center justify-center border border-gray-200 hover:border-[#16594A]/40 disabled:opacity-40 disabled:cursor-not-allowed transition-all text-gray-600">
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </motion.div>

      {/* History section */}
      <motion.div
        initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.36 }}
        className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5"
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-bold text-gray-800" style={{ fontFamily: "Lora, serif" }}>
              Lịch sử nhập/xuất gần đây
            </h3>
            <p className="text-xs text-gray-400 mt-0.5">Các thao tác kho dược được ghi nhận gần nhất</p>
          </div>
          <button className="text-xs font-semibold flex items-center gap-0.5 hover:underline" style={{ color: PRIMARY }}>
            Xem tất cả <ArrowRight size={12} />
          </button>
        </div>

        <div className="space-y-1">
          {history.map((entry, i) => {
            const isNhap = entry.type === "nhap";
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.38 + i * 0.06 }}
                className="flex items-center gap-4 p-3.5 rounded-xl hover:bg-[#F9F6F0] transition-colors group cursor-default"
              >
                {/* Icon circle */}
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
                  style={{
                    background: isNhap ? "#DCFCE7" : "#FEF3C7",
                  }}
                >
                  {isNhap
                    ? <ArrowDown size={16} style={{ color: "#16A34A" }} />
                    : <ArrowUp   size={16} style={{ color: "#D97706" }} />
                  }
                </div>

                {/* Left accent bar */}
                <div
                  className="w-0.5 h-10 rounded-full shrink-0"
                  style={{ background: isNhap ? "#86EFAC" : "#FCD34D" }}
                />

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span
                      className="text-xs font-bold px-2 py-0.5 rounded-full"
                      style={isNhap
                        ? { background: "#DCFCE7", color: "#16A34A" }
                        : { background: "#FEF3C7", color: "#D97706" }
                      }
                    >
                      {isNhap ? "Nhập kho" : "Xuất kho"}
                    </span>
                    <p className="text-sm font-semibold text-gray-800 truncate">{entry.item}</p>
                  </div>
                  <p className="text-xs text-gray-500">{entry.detail}</p>
                </div>

                {/* Time */}
                <div className="shrink-0 flex items-center gap-1.5 text-xs text-gray-400 whitespace-nowrap">
                  <Clock size={11} />
                  {entry.time}
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Import modal */}
      {showImportModal && (
        <ImportModal
          onClose={() => setShowImportModal(false)}
          onSubmit={(f) => {
            const now = new Date();
            const timeStr = `${now.getHours().toString().padStart(2, "0")}:${now.getMinutes().toString().padStart(2, "0")}, Hôm nay`;
            setHistory(prev => [{ type: "nhap", item: f.name, detail: `Số lượng: ${f.qty} ${f.unit}${f.note ? " • " + f.note : ""}`, time: timeStr }, ...prev]);
            const existing = pharmList.find(p => p.name.toLowerCase() === f.name.toLowerCase());
            if (existing) {
              setPharmList(prev => prev.map(p => p.id === existing.id ? { ...p, qty: p.qty + Number(f.qty), status: "Còn hàng" } : p));
            } else {
              const newId = `MED-${String(pharmList.length + 1).padStart(3, "0")}`;
              setPharmList(prev => [...prev, { id: newId, name: f.name, category: f.category as PharmacyItem["category"], qty: Number(f.qty), unit: f.unit, price: f.price || "-", expiry: f.expiry || "-", status: "Còn hàng", lowThreshold: 20 }]);
            }
          }}
        />
      )}

      {/* Edit modal */}
      {editItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.45)" }} onClick={() => setEditItem(null)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100" style={{ background: `linear-gradient(135deg, ${PRIMARY}0D, transparent)` }}>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: `${PRIMARY}15` }}>
                  <Pencil size={16} style={{ color: PRIMARY }} />
                </div>
                <div>
                  <h2 className="font-bold text-gray-900" style={{ fontFamily: "Lora, serif" }}>Chỉnh sửa vật tư</h2>
                  <p className="text-xs text-gray-400">{editItem.id}</p>
                </div>
              </div>
              <button onClick={() => setEditItem(null)} className="w-8 h-8 flex items-center justify-center rounded-xl hover:bg-gray-100 text-gray-400 transition-colors"><X size={16} /></button>
            </div>
            <div className="p-6 space-y-4 max-h-[65vh] overflow-y-auto">
              {/* Name */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Tên vật tư <span className="text-red-500">*</span></label>
                <input value={editForm.name} onChange={e => setEditForm(f => ({ ...f, name: e.target.value }))}
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none transition-all ${editErrors.name ? "border-red-300 bg-red-50/30" : "border-gray-200 focus:border-[#16594A]"}`} />
                {editErrors.name && <p className="text-red-500 text-xs">{editErrors.name}</p>}
              </div>
              <div className="grid grid-cols-2 gap-4">
                {/* Category */}
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Loại</label>
                  <select value={editForm.category} onChange={e => setEditForm(f => ({ ...f, category: e.target.value }))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#16594A] bg-white">
                    <option>Dược phẩm</option><option>Thiết bị</option>
                  </select>
                </div>
                {/* Status */}
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Trạng thái</label>
                  <select value={editForm.status} onChange={e => setEditForm(f => ({ ...f, status: e.target.value as PharmacyStatus }))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#16594A] bg-white">
                    <option>Còn hàng</option><option>Sắp hết</option><option>Hết hàng</option>
                  </select>
                </div>
                {/* Qty */}
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Số lượng <span className="text-red-500">*</span></label>
                  <input value={editForm.qty} onChange={e => setEditForm(f => ({ ...f, qty: e.target.value }))} type="number" min="0"
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none transition-all ${editErrors.qty ? "border-red-300 bg-red-50/30" : "border-gray-200 focus:border-[#16594A]"}`} />
                  {editErrors.qty && <p className="text-red-500 text-xs">{editErrors.qty}</p>}
                </div>
                {/* Unit */}
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Đơn vị <span className="text-red-500">*</span></label>
                  <input value={editForm.unit} onChange={e => setEditForm(f => ({ ...f, unit: e.target.value }))} placeholder="Viên, Hộp..."
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none transition-all ${editErrors.unit ? "border-red-300 bg-red-50/30" : "border-gray-200 focus:border-[#16594A]"}`} />
                  {editErrors.unit && <p className="text-red-500 text-xs">{editErrors.unit}</p>}
                </div>
                {/* Price */}
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Đơn giá</label>
                  <input value={editForm.price} onChange={e => setEditForm(f => ({ ...f, price: e.target.value }))} placeholder="500đ"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#16594A] transition-all" />
                </div>
                {/* Expiry */}
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Hết hạn</label>
                  <input value={editForm.expiry} onChange={e => setEditForm(f => ({ ...f, expiry: e.target.value }))} type="date"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#16594A] transition-all" />
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-3 px-6 py-4 border-t border-gray-100 bg-gray-50/50">
              <button onClick={() => setEditItem(null)} className="px-5 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">Hủy</button>
              <button onClick={handleEditSave} className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white hover:opacity-90 transition-all" style={{ background: PRIMARY }}>
                <span className="flex items-center gap-2"><CheckCircle2 size={14} /> Lưu thay đổi</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete confirm */}
      {deleteItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.45)" }} onClick={() => setDeleteItem(null)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm" onClick={e => e.stopPropagation()}>
            <div className="p-6 text-center">
              <div className="w-14 h-14 rounded-full bg-red-50 flex items-center justify-center mx-auto mb-4">
                <Trash2 size={22} className="text-red-500" />
              </div>
              <h2 className="font-bold text-gray-900 text-lg mb-2">Xóa vật tư?</h2>
              <p className="text-sm text-gray-500 leading-relaxed">
                Bạn có chắc muốn xóa <span className="font-semibold text-gray-800">{deleteItem.name}</span>? Hành động này không thể hoàn tác.
              </p>
            </div>
            <div className="flex gap-3 px-6 pb-6">
              <button onClick={() => setDeleteItem(null)} className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">Hủy</button>
              <button onClick={handleDelete} className="flex-1 px-4 py-2.5 rounded-xl bg-red-500 hover:bg-red-600 text-sm font-semibold text-white transition-colors">Xóa</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Pricing data ─────────────────────────────────────────────────────────────
const SPEC_COLORS: Record<string, string> = {
  "Nội khoa":       "#2563EB",
  "Tim mạch":       "#DC2626",
  "Nhi khoa":       "#D97706",
  "Da liễu":        "#7C3AED",
  "Mắt":            "#0891B2",
  "Tai mũi họng":   "#16A34A",
  "Xét nghiệm":     "#4F46E5",
  "Chỉnh hình":     "#0F766E",
};
const ALL_SPECIALTIES = ["Tất cả chuyên khoa", ...Object.keys(SPEC_COLORS)];

type ServiceStatus = "active" | "suspended";
interface Service {
  id: string; name: string; specialty: string; currentPrice: number; status: ServiceStatus;
}

const INITIAL_SERVICES: Service[] = [
  { id: "NK001",  name: "Khám nội tổng quát",          specialty: "Nội khoa",     currentPrice: 150000, status: "active"    },
  { id: "TM012",  name: "Đo điện tâm đồ (ECG)",        specialty: "Tim mạch",     currentPrice: 250000, status: "active"    },
  { id: "NK005",  name: "Khám nhi tiêu chuẩn",         specialty: "Nhi khoa",     currentPrice: 200000, status: "suspended" },
  { id: "DL003",  name: "Khám da liễu tổng quát",      specialty: "Da liễu",      currentPrice: 180000, status: "active"    },
  { id: "MT007",  name: "Khám mắt cơ bản",             specialty: "Mắt",          currentPrice: 120000, status: "active"    },
  { id: "XN001",  name: "Xét nghiệm máu tổng quát",    specialty: "Xét nghiệm",   currentPrice: 350000, status: "active"    },
  { id: "XN002",  name: "Siêu âm ổ bụng",              specialty: "Xét nghiệm",   currentPrice: 280000, status: "active"    },
  { id: "TM008",  name: "Siêu âm tim",                 specialty: "Tim mạch",     currentPrice: 450000, status: "active"    },
  { id: "TMH002", name: "Nội soi tai mũi họng",        specialty: "Tai mũi họng", currentPrice: 320000, status: "suspended" },
  { id: "NK009",  name: "Tiêm vaccine cúm",            specialty: "Nội khoa",     currentPrice: 250000, status: "active"    },
  { id: "CH004",  name: "Khám chỉnh hình cơ bản",      specialty: "Chỉnh hình",   currentPrice: 200000, status: "active"    },
  { id: "MT010",  name: "Đo thị lực & khúc xạ",        specialty: "Mắt",          currentPrice: 85000,  status: "active"    },
];

interface PriceHistoryEntry {
  time: string; admin: string;
  desc: string; oldVal?: string; newVal?: string;
  dot: string;
}
const INITIAL_PRICE_HISTORY: PriceHistoryEntry[] = [
  { time: "Hôm nay, 14:30", admin: "Admin Nguyễn A", desc: "Cập nhật giá: Đo điện tâm đồ (ECG)", oldVal: "250,000đ", newVal: "280,000đ", dot: PRIMARY },
  { time: "Hôm nay, 09:15", admin: "Hệ thống",       desc: "Tạm ngừng dịch vụ",                   oldVal: undefined,  newVal: "Khám nhi tiêu chuẩn (NK005)", dot: "#6B7280" },
  { time: "Hôm qua, 16:00", admin: "Admin Trần B",   desc: "Thêm dịch vụ mới",                    oldVal: undefined,  newVal: "Tiêm vaccine cúm (NK009)",    dot: "#16A34A" },
  { time: "Hôm qua, 11:30", admin: "Admin Nguyễn A", desc: "Cập nhật giá: Siêu âm ổ bụng",        oldVal: "250,000đ", newVal: "280,000đ", dot: PRIMARY },
  { time: "20/05, 09:00",   admin: "Admin Trần B",   desc: "Kích hoạt lại dịch vụ",               oldVal: undefined,  newVal: "Khám da liễu tổng quát (DL003)", dot: "#16A34A" },
];

// ── Add service modal ─────────────────────────────────────────────────────────
interface AddServiceForm {
  id: string; name: string; specialty: string; price: string; status: ServiceStatus; desc: string;
}
const EMPTY_SVC_FORM: AddServiceForm = { id: "", name: "", specialty: "Nội khoa", price: "", status: "active", desc: "" };

function AddServiceModal({ onClose, onSubmit }: { onClose: () => void; onSubmit: (s: Service) => void }) {
  const [form, setForm] = useState<AddServiceForm>(EMPTY_SVC_FORM);
  const [errors, setErrors] = useState<Partial<AddServiceForm>>({});

  const set = (f: keyof AddServiceForm) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm(prev => ({ ...prev, [f]: e.target.value }));

  const validate = () => {
    const e: Partial<AddServiceForm> = {};
    if (!form.name.trim()) e.name = "Vui lòng nhập tên dịch vụ";
    if (!form.id.trim())   e.id   = "Vui lòng nhập mã dịch vụ";
    if (!form.price.trim() || isNaN(Number(form.price.replace(/[,.]/g, ""))) || Number(form.price.replace(/[,.]/g, "")) <= 0)
      e.price = "Đơn giá phải là số dương";
    return e;
  };

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length > 0) { setErrors(e); return; }
    onSubmit({
      id: form.id.trim().toUpperCase(),
      name: form.name.trim(),
      specialty: form.specialty,
      currentPrice: Number(form.price.replace(/[,.]/g, "")),
      status: form.status,
    });
    onClose();
  };

  const inputCls = "w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none transition-all hover:border-[#16594A]/40 focus:border-[#16594A]/60";
  const labelCls = "block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wide";
  const errCls   = "text-[11px] text-red-500 mt-1";

  return (
    <motion.div className="fixed inset-0 z-50 flex items-center justify-center p-4"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <motion.div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} />
      <motion.div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden"
        initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }} transition={{ duration: 0.2 }}>

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100"
          style={{ background: `linear-gradient(135deg, ${PRIMARY}0D, transparent)` }}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${PRIMARY}15` }}>
              <Tag size={19} style={{ color: PRIMARY }} />
            </div>
            <div>
              <h2 className="font-bold text-gray-900" style={{ fontFamily: "Lora, serif" }}>Thêm dịch vụ mới</h2>
              <p className="text-xs text-gray-500">Điền đầy đủ thông tin và đơn giá dịch vụ</p>
            </div>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-xl flex items-center justify-center text-gray-400 hover:bg-gray-100 transition-all">
            <X size={16} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4 max-h-[68vh] overflow-y-auto">
          {/* Name */}
          <div>
            <label className={labelCls}>Tên dịch vụ <span className="text-red-500">*</span></label>
            <input value={form.name} onChange={set("name")} placeholder="Vd: Khám nội tổng quát..." className={inputCls} />
            {errors.name && <p className={errCls}>{errors.name}</p>}
          </div>
          {/* ID + Specialty */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelCls}>Mã dịch vụ <span className="text-red-500">*</span></label>
              <input value={form.id} onChange={set("id")} placeholder="Vd: NK001" className={`${inputCls} uppercase`} />
              {errors.id && <p className={errCls}>{errors.id}</p>}
            </div>
            <div>
              <label className={labelCls}>Chuyên khoa</label>
              <div className="relative">
                <select value={form.specialty} onChange={set("specialty")}
                  className={`${inputCls} appearance-none pr-8 cursor-pointer`}>
                  {Object.keys(SPEC_COLORS).map(s => <option key={s}>{s}</option>)}
                </select>
                <ChevronDown size={13} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </div>
          {/* Price + Status */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelCls}>Đơn giá (VNĐ) <span className="text-red-500">*</span></label>
              <input value={form.price} onChange={set("price")} type="number" min="0" step="1000" placeholder="0" className={inputCls} />
              {errors.price && <p className={errCls}>{errors.price}</p>}
            </div>
            <div>
              <label className={labelCls}>Trạng thái</label>
              <div className="relative">
                <select value={form.status} onChange={set("status")}
                  className={`${inputCls} appearance-none pr-8 cursor-pointer`}>
                  <option value="active">Đang áp dụng</option>
                  <option value="suspended">Tạm ngừng</option>
                </select>
                <ChevronDown size={13} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </div>
          {/* Description */}
          <div>
            <label className={labelCls}>Mô tả dịch vụ</label>
            <textarea value={form.desc} onChange={set("desc")} rows={2}
              placeholder="Mô tả ngắn về dịch vụ, bao gồm các nội dung khám..."
              className={`${inputCls} resize-none`} />
          </div>
        </form>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-end gap-3 bg-gray-50/50">
          <button type="button" onClick={onClose}
            className="px-5 py-2.5 rounded-xl text-sm font-semibold text-gray-600 border border-gray-200 hover:bg-gray-100 transition-all">
            Hủy bỏ
          </button>
          <button onClick={(e) => handleSubmit(e as unknown as React.FormEvent)}
            className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white flex items-center gap-2 shadow-sm hover:opacity-90 transition-all"
            style={{ background: PRIMARY }}>
            <CheckCircle2 size={15} /> Thêm dịch vụ
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ── Pricing page ──────────────────────────────────────────────────────────────
const SVC_PAGE_SIZE = 6;

function PricingPage() {
  const [services, setServices]           = useState<Service[]>(INITIAL_SERVICES);
  const [editedPrices, setEditedPrices]   = useState<Record<string, string>>({});
  const [specFilter, setSpecFilter]       = useState("Tất cả chuyên khoa");
  const [statFilter, setStatFilter]       = useState("Tất cả trạng thái");
  const [pendingSpec, setPendingSpec]     = useState("Tất cả chuyên khoa");
  const [pendingStat, setPendingStat]     = useState("Tất cả trạng thái");
  const [svcPage, setSvcPage]             = useState(1);
  const [priceHistory, setPriceHistory]   = useState<PriceHistoryEntry[]>(INITIAL_PRICE_HISTORY);
  const [showAddModal, setShowAddModal]   = useState(false);
  const [savedRows, setSavedRows]         = useState<Set<string>>(new Set());
  const [editSvc, setEditSvc]             = useState<Service | null>(null);
  const [editSvcForm, setEditSvcForm]     = useState<{ name: string; specialty: string; price: string; status: ServiceStatus }>({ name: "", specialty: "Nội khoa", price: "", status: "active" });
  const [editSvcErrors, setEditSvcErrors] = useState<Record<string, string>>({});

  const openEditSvc = (svc: Service) => {
    setEditSvcForm({ name: svc.name, specialty: svc.specialty, price: String(svc.currentPrice), status: svc.status });
    setEditSvcErrors({});
    setEditSvc(svc);
  };

  const handleSaveEditSvc = () => {
    const errs: Record<string, string> = {};
    if (!editSvcForm.name.trim()) errs.name = "Tên dịch vụ không được để trống";
    const priceNum = Number(editSvcForm.price);
    if (!editSvcForm.price.trim() || isNaN(priceNum) || priceNum <= 0) errs.price = "Đơn giá phải là số dương";
    if (Object.keys(errs).length > 0) { setEditSvcErrors(errs); return; }
    const now = new Date();
    const timeStr = `Hôm nay, ${now.getHours().toString().padStart(2, "0")}:${now.getMinutes().toString().padStart(2, "0")}`;
    const old = editSvc!;
    setServices(prev => prev.map(s => s.id === old.id
      ? { ...s, name: editSvcForm.name, specialty: editSvcForm.specialty, currentPrice: priceNum, status: editSvcForm.status }
      : s
    ));
    if (priceNum !== old.currentPrice) {
      setPriceHistory(prev => [{ time: timeStr, admin: "Admin", desc: `Cập nhật dịch vụ: ${editSvcForm.name}`, oldVal: `${fmt(old.currentPrice)}đ`, newVal: `${fmt(priceNum)}đ`, dot: PRIMARY }, ...prev]);
    }
    setEditSvc(null);
  };

  const fmt = (n: number) => n.toLocaleString("vi-VN");

  const filtered = useMemo(() => services.filter(s => {
    const mSpec = specFilter === "Tất cả chuyên khoa" || s.specialty === specFilter;
    const mStat = statFilter === "Tất cả trạng thái"  ||
      (statFilter === "Đang áp dụng" ? s.status === "active" : s.status === "suspended");
    return mSpec && mStat;
  }), [services, specFilter, statFilter]);

  const handlePriceChange = (id: string, val: string) => {
    setEditedPrices(prev => ({ ...prev, [id]: val }));
    setSavedRows(prev => { const n = new Set(prev); n.delete(id); return n; });
  };

  const handleSavePrice = (svc: Service) => {
    const raw = editedPrices[svc.id]?.replace(/[,.]/g, "") ?? "";
    const newPrice = Number(raw);
    if (!raw || isNaN(newPrice) || newPrice <= 0) return;
    const now = new Date();
    const timeStr = `Hôm nay, ${now.getHours().toString().padStart(2, "0")}:${now.getMinutes().toString().padStart(2, "0")}`;
    setServices(prev => prev.map(s => s.id === svc.id ? { ...s, currentPrice: newPrice } : s));
    setEditedPrices(prev => { const n = { ...prev }; delete n[svc.id]; return n; });
    setSavedRows(prev => new Set([...prev, svc.id]));
    setPriceHistory(prev => [{
      time: timeStr, admin: "Admin",
      desc: `Cập nhật giá: ${svc.name}`,
      oldVal: `${fmt(svc.currentPrice)}đ`, newVal: `${fmt(newPrice)}đ`,
      dot: PRIMARY,
    }, ...prev]);
    setTimeout(() => setSavedRows(prev => { const n = new Set(prev); n.delete(svc.id); return n; }), 2000);
  };

  const handleAddService = (svc: Service) => {
    setServices(prev => [svc, ...prev]);
    const now = new Date();
    setPriceHistory(prev => [{
      time: `Hôm nay, ${now.getHours().toString().padStart(2, "0")}:${now.getMinutes().toString().padStart(2, "0")}`,
      admin: "Admin",
      desc: "Thêm dịch vụ mới",
      newVal: `${svc.name} (${svc.id})`,
      dot: "#16A34A",
    }, ...prev]);
  };

  const hasEdited = (id: string) => {
    const raw = editedPrices[id]?.replace(/[,.]/g, "");
    if (!raw) return false;
    const svc = services.find(s => s.id === id);
    return svc ? Number(raw) !== svc.currentPrice : true;
  };

  return (
    <div className="p-6 space-y-5 max-w-[1400px]">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
        className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "Lora, serif" }}>
            Thiết lập bảng giá dịch vụ
          </h1>
          <p className="text-sm text-gray-500 mt-0.5">Quản lý và cập nhật giá các dịch vụ khám chữa bệnh</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border border-gray-200 bg-white hover:border-[#16594A]/40 text-gray-700 transition-all shadow-sm">
            <Download size={14} /> Cập nhật giá hàng loạt
          </button>
          <button onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white shadow-sm hover:opacity-90 transition-all"
            style={{ background: PRIMARY }}>
            <Plus size={15} /> Thêm dịch vụ
          </button>
        </div>
      </motion.div>

      {/* Filter bar */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.06 }}
        className="bg-white rounded-2xl border border-gray-100 shadow-sm px-5 py-4">
        <div className="flex items-end gap-4 flex-wrap">
          <div className="flex-1 min-w-[180px]">
            <p className="text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wide">Chuyên khoa</p>
            <div className="relative">
              <select value={pendingSpec} onChange={e => setPendingSpec(e.target.value)}
                className="w-full appearance-none bg-gray-50 border border-gray-200 rounded-xl pl-3 pr-8 py-2.5 text-sm font-medium text-gray-700 outline-none cursor-pointer hover:border-[#16594A]/40 transition-colors">
                {ALL_SPECIALTIES.map(s => <option key={s}>{s}</option>)}
              </select>
              <ChevronDown size={13} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
          </div>
          <div className="flex-1 min-w-[180px]">
            <p className="text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wide">Trạng thái</p>
            <div className="relative">
              <select value={pendingStat} onChange={e => setPendingStat(e.target.value)}
                className="w-full appearance-none bg-gray-50 border border-gray-200 rounded-xl pl-3 pr-8 py-2.5 text-sm font-medium text-gray-700 outline-none cursor-pointer hover:border-[#16594A]/40 transition-colors">
                {["Tất cả trạng thái", "Đang áp dụng", "Tạm ngừng"].map(s => <option key={s}>{s}</option>)}
              </select>
              <ChevronDown size={13} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
          </div>
          <div className="flex items-center gap-2 pb-0.5">
            <button onClick={() => { setPendingSpec("Tất cả chuyên khoa"); setPendingStat("Tất cả trạng thái"); setSpecFilter("Tất cả chuyên khoa"); setStatFilter("Tất cả trạng thái"); }}
              className="px-4 py-2.5 rounded-xl text-sm font-semibold border border-gray-200 bg-white hover:bg-gray-50 text-gray-600 transition-all">
              Bỏ lọc
            </button>
            <button onClick={() => { setSpecFilter(pendingSpec); setStatFilter(pendingStat); setSvcPage(1); }}
              className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white shadow-sm hover:opacity-90 transition-all"
              style={{ background: PRIMARY }}>
              Áp dụng
            </button>
          </div>
        </div>
      </motion.div>

      {/* Main 2-column area */}
      <div className="flex gap-5 items-start">

        {/* ── Left: service table ── */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 }}
          className="flex-1 min-w-0 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          {/* Table header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
            <h3 className="font-bold text-gray-800" style={{ fontFamily: "Lora, serif" }}>Danh sách dịch vụ</h3>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full"
              style={{ background: `${PRIMARY}12`, color: PRIMARY }}>
              {filtered.length} dịch vụ
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50/50">
                  {["Mã DV", "Tên dịch vụ & Chuyên khoa", "Đơn giá hiện tại (VNĐ)", "Đơn giá mới (VNĐ)", "Trạng thái", "Thao tác"].map(h => (
                    <th key={h} className="px-4 py-3 text-left text-[11px] font-bold text-gray-400 tracking-wide whitespace-nowrap first:pl-5">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                <AnimatePresence>
                  {filtered.slice((svcPage - 1) * SVC_PAGE_SIZE, svcPage * SVC_PAGE_SIZE).map((svc, i) => {
                    const specColor = SPEC_COLORS[svc.specialty] ?? PRIMARY;
                    const edited    = hasEdited(svc.id);
                    const saved     = savedRows.has(svc.id);
                    const inputVal  = editedPrices[svc.id] ?? String(svc.currentPrice);
                    return (
                      <motion.tr key={svc.id}
                        initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 8 }}
                        transition={{ delay: i * 0.04 }}
                        className="hover:bg-[#F9F6F0] transition-colors">
                        {/* ID */}
                        <td className="pl-5 pr-4 py-3.5">
                          <span className="text-xs font-bold text-gray-500 bg-gray-100 px-2 py-1 rounded-lg">{svc.id}</span>
                        </td>
                        {/* Name + Specialty */}
                        <td className="px-4 py-3.5">
                          <p className="text-sm font-semibold text-gray-800">{svc.name}</p>
                          <p className="text-[11px] font-semibold mt-0.5" style={{ color: specColor }}>
                            {svc.specialty}
                          </p>
                        </td>
                        {/* Current price */}
                        <td className="px-4 py-3.5">
                          <p className="text-sm font-semibold text-gray-700">{fmt(svc.currentPrice)}</p>
                        </td>
                        {/* Editable new price */}
                        <td className="px-4 py-3.5">
                          <input
                            type="number"
                            value={inputVal}
                            onChange={e => handlePriceChange(svc.id, e.target.value)}
                            className="w-28 bg-gray-50 border rounded-xl px-3 py-1.5 text-sm font-semibold outline-none transition-all"
                            style={edited
                              ? { borderColor: PRIMARY, boxShadow: `0 0 0 2px ${PRIMARY}20`, color: PRIMARY }
                              : { borderColor: "#E5E7EB", color: "#374151" }}
                            min="0"
                          />
                        </td>
                        {/* Status */}
                        <td className="px-4 py-3.5">
                          {svc.status === "active" ? (
                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-600">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> Đang áp dụng
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-gray-100 text-gray-500">
                              <span className="w-1.5 h-1.5 rounded-full bg-gray-400" /> Tạm ngừng
                            </span>
                          )}
                        </td>
                        {/* Action */}
                        <td className="px-4 py-3.5">
                          <AnimatePresence mode="wait">
                            {saved ? (
                              <motion.div key="saved"
                                initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }}
                                className="w-8 h-8 rounded-xl flex items-center justify-center bg-emerald-50">
                                <CheckCircle2 size={16} className="text-emerald-500" />
                              </motion.div>
                            ) : edited ? (
                              <motion.button key="save"
                                initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }}
                                onClick={() => handleSavePrice(svc)}
                                className="w-8 h-8 rounded-xl flex items-center justify-center text-white shadow-sm hover:opacity-90 transition-all"
                                style={{ background: PRIMARY }}
                                title="Lưu giá mới">
                                <Download size={14} />
                              </motion.button>
                            ) : (
                              <motion.button key="edit"
                                initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }}
                                onClick={() => openEditSvc(svc)}
                                className="w-8 h-8 rounded-xl flex items-center justify-center text-gray-400 hover:bg-gray-100 hover:text-gray-700 transition-all"
                                title="Chỉnh sửa">
                                <Pencil size={14} />
                              </motion.button>
                            )}
                          </AnimatePresence>
                        </td>
                      </motion.tr>
                    );
                  })}
                </AnimatePresence>
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={6} className="py-16 text-center text-sm text-gray-400">
                      Không tìm thấy dịch vụ phù hợp với bộ lọc.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pricing pagination */}
          {filtered.length > SVC_PAGE_SIZE && (() => {
            const svcTotal = Math.max(1, Math.ceil(filtered.length / SVC_PAGE_SIZE));
            return (
              <div className="flex items-center justify-between px-5 py-4 border-t border-gray-100">
                <p className="text-xs text-gray-500">
                  Hiển thị {(svcPage - 1) * SVC_PAGE_SIZE + 1}–{Math.min(svcPage * SVC_PAGE_SIZE, filtered.length)} của{" "}
                  <span className="font-semibold text-gray-700">{filtered.length} dịch vụ</span>
                </p>
                <div className="flex items-center gap-1">
                  <button onClick={() => setSvcPage(p => Math.max(1, p - 1))} disabled={svcPage === 1}
                    className="w-8 h-8 rounded-lg flex items-center justify-center border border-gray-200 hover:border-[#16594A]/40 disabled:opacity-40 disabled:cursor-not-allowed transition-all text-gray-600">
                    <ChevronLeft size={14} />
                  </button>
                  {Array.from({ length: svcTotal }, (_, i) => i + 1).map(p => (
                    <button key={p} onClick={() => setSvcPage(p)}
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-semibold border transition-all"
                      style={svcPage === p
                        ? { background: PRIMARY, color: "white", borderColor: PRIMARY }
                        : { background: "white", color: "#374151", borderColor: "#E5E7EB" }}>
                      {p}
                    </button>
                  ))}
                  <button onClick={() => setSvcPage(p => Math.min(svcTotal, p + 1))} disabled={svcPage === svcTotal}
                    className="w-8 h-8 rounded-lg flex items-center justify-center border border-gray-200 hover:border-[#16594A]/40 disabled:opacity-40 disabled:cursor-not-allowed transition-all text-gray-600">
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            );
          })()}
        </motion.div>

        {/* ── Right: history panel ── */}
        <motion.div initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.18 }}
          className="w-72 shrink-0 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
            <h3 className="font-bold text-gray-800" style={{ fontFamily: "Lora, serif" }}>Lịch sử thay đổi</h3>
            <button className="text-xs font-semibold hover:underline" style={{ color: PRIMARY }}>Xem tất cả</button>
          </div>

          <div className="p-4 space-y-0">
            {priceHistory.slice(0, 7).map((entry, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.05 }}
                className="relative pl-5 pb-5 last:pb-0">
                {/* Timeline line */}
                {i < Math.min(priceHistory.length - 1, 6) && (
                  <div className="absolute left-[7px] top-5 bottom-0 w-0.5 bg-gray-100" />
                )}
                {/* Dot */}
                <div className="absolute left-0 top-1 w-3.5 h-3.5 rounded-full border-2 border-white shadow-sm"
                  style={{ background: entry.dot }} />

                <div className="bg-gray-50 rounded-xl p-3 hover:bg-[#F0F7F4] transition-colors cursor-default">
                  <p className="text-[10px] font-bold text-gray-400 mb-0.5">{entry.time} · {entry.admin}</p>
                  <p className="text-xs font-semibold text-gray-700 mb-1">{entry.desc}</p>
                  {entry.oldVal && entry.newVal ? (
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-[11px] font-medium text-gray-400 line-through">{entry.oldVal}</span>
                      <ArrowRight size={10} className="text-gray-400 shrink-0" />
                      <span className="text-[11px] font-bold" style={{ color: PRIMARY }}>{entry.newVal}</span>
                    </div>
                  ) : entry.newVal ? (
                    <span className="text-[11px] font-medium text-gray-500">{entry.newVal}</span>
                  ) : null}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Add service modal */}
      <AnimatePresence>
        {showAddModal && (
          <AddServiceModal
            onClose={() => setShowAddModal(false)}
            onSubmit={handleAddService}
          />
        )}
      </AnimatePresence>

      {/* Edit service modal */}
      <AnimatePresence>
        {editSvc && (
          <motion.div
            key="edit-svc-overlay"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: "rgba(0,0,0,0.45)" }}
            onClick={() => setEditSvc(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden"
              onClick={e => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                <h3 className="font-bold text-gray-900" style={{ fontFamily: "Lora, serif" }}>Chỉnh sửa dịch vụ</h3>
                <button onClick={() => setEditSvc(null)} className="w-8 h-8 rounded-xl flex items-center justify-center text-gray-400 hover:bg-gray-100 transition-colors">
                  <X size={16} />
                </button>
              </div>

              {/* Body */}
              <div className="px-6 py-5 space-y-4">
                {/* Name */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Tên dịch vụ <span className="text-red-500">*</span></label>
                  <input
                    value={editSvcForm.name}
                    onChange={e => setEditSvcForm(f => ({ ...f, name: e.target.value }))}
                    className="w-full border rounded-xl px-3 py-2.5 text-sm outline-none transition-all"
                    style={editSvcErrors.name ? { borderColor: "#EF4444" } : { borderColor: "#E5E7EB" }}
                    placeholder="Nhập tên dịch vụ"
                  />
                  {editSvcErrors.name && <p className="text-xs text-red-500 mt-1">{editSvcErrors.name}</p>}
                </div>

                {/* Specialty */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Chuyên khoa</label>
                  <select
                    value={editSvcForm.specialty}
                    onChange={e => setEditSvcForm(f => ({ ...f, specialty: e.target.value }))}
                    className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none bg-white"
                  >
                    {ALL_SPECIALTIES.filter(s => s !== "Tất cả chuyên khoa").map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>

                {/* Price */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Đơn giá (VNĐ) <span className="text-red-500">*</span></label>
                  <input
                    type="number"
                    value={editSvcForm.price}
                    onChange={e => setEditSvcForm(f => ({ ...f, price: e.target.value }))}
                    className="w-full border rounded-xl px-3 py-2.5 text-sm outline-none transition-all"
                    style={editSvcErrors.price ? { borderColor: "#EF4444" } : { borderColor: "#E5E7EB" }}
                    placeholder="Nhập đơn giá"
                    min={0}
                  />
                  {editSvcErrors.price && <p className="text-xs text-red-500 mt-1">{editSvcErrors.price}</p>}
                </div>

                {/* Status */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Trạng thái</label>
                  <div className="flex gap-3">
                    {(["active", "suspended"] as ServiceStatus[]).map(st => (
                      <button
                        key={st}
                        onClick={() => setEditSvcForm(f => ({ ...f, status: st }))}
                        className="flex-1 py-2.5 rounded-xl border text-sm font-semibold transition-all"
                        style={editSvcForm.status === st
                          ? { background: PRIMARY, borderColor: PRIMARY, color: "#fff" }
                          : { borderColor: "#E5E7EB", color: "#6B7280" }}
                      >
                        {st === "active" ? "Đang hoạt động" : "Tạm ngưng"}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-gray-100 bg-gray-50">
                <button onClick={() => setEditSvc(null)} className="px-5 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-100 transition-colors">
                  Hủy
                </button>
                <button
                  onClick={handleSaveEditSvc}
                  className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-colors"
                  style={{ background: PRIMARY }}
                >
                  Lưu thay đổi
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── Feedback data ─────────────────────────────────────────────────────────────
type FbStatus = "pending" | "replied" | "closed";
interface FeedbackItem {
  id: string; name: string; avatarLetter: string; avatarColor: string;
  date: string; stars: number; text: string; specialty: string; doctor: string;
  status: FbStatus; source: string;
}

const FB_STATUS_CFG: Record<FbStatus, { label: string; dot: string; bg: string; color: string }> = {
  pending: { label: "Đang chờ",    dot: "#F97316", bg: "#FFF7ED", color: "#C2410C" },
  replied: { label: "Đã phản hồi", dot: "#22C55E", bg: "#F0FDF4", color: "#15803D" },
  closed:  { label: "Đã đóng",     dot: "#9CA3AF", bg: "#F9FAFB", color: "#6B7280" },
};

const FEEDBACK_LIST: FeedbackItem[] = [
  { id:"FB001", name:"Nguyễn Văn A", avatarLetter:"N", avatarColor:"#6366F1",
    date:"Hôm nay, 09:30", stars:4, status:"pending", specialty:"Khoa Nội tổng hợp", doctor:"BS. Trần Thị B",
    source:"Website", text:"Bác sĩ tư vấn rất nhiệt tình, tuy nhiên thời gian chờ đợi lấy kết quả xét nghiệm hơi lâu so với dự kiến. Cơ sở vật chất cần được cải thiện thêm." },
  { id:"FB002", name:"Lê Thị C", avatarLetter:"L", avatarColor:"#0891B2",
    date:"Hôm qua, 14:10", stars:5, status:"replied", specialty:"Nha khoa", doctor:"BS. Phạm Văn D",
    source:"Ứng dụng", text:"Rất hài lòng với dịch vụ nha khoa tại đây. Bác sĩ làm nhẹ nhàng, không đau. Sẽ giới thiệu cho bạn bè và người thân." },
  { id:"FB003", name:"Phạm Văn E", avatarLetter:"P", avatarColor:"#DC2626",
    date:"12/10/2023", stars:2, status:"closed", specialty:"Chăm sóc khách hàng", doctor:"Hệ thống App",
    source:"App", text:"Ứng dụng đặt lịch thỉnh thoảng bị lỗi không load được giờ khám trống. Cần khắc phục sớm." },
  { id:"FB004", name:"Trần Thị F", avatarLetter:"T", avatarColor:"#D97706",
    date:"Hôm nay, 08:45", stars:5, status:"pending", specialty:"Khoa Nhi", doctor:"BS. Nguyễn Văn G",
    source:"Website", text:"Con tôi rất thích bác sĩ tại đây, luôn nhẹ nhàng và kiên nhẫn với trẻ em. Phòng khờ dành cho trẻ con rất tiện nghi." },
  { id:"FB005", name:"Võ Minh H", avatarLetter:"V", avatarColor:"#7C3AED",
    date:"Hôm qua, 11:20", stars:3, status:"replied", specialty:"Tim mạch", doctor:"BS. Lê Thị K",
    source:"Ứng dụng", text:"Chất lượng khám ổn nhưng thời gian chờ khá lâu, khoảng 45 phút mới được vào gặp bác sĩ. Mong cải thiện quy trình tiếp đón." },
  { id:"FB006", name:"Bùi Thị L", avatarLetter:"B", avatarColor:"#059669",
    date:"11/10/2023", stars:5, status:"closed", specialty:"Da liễu", doctor:"BS. Phạm Thị M",
    source:"Website", text:"Bác sĩ chuyên khoa da liễu rất giỏi, chẩn đoán chính xác và giải thích cặn kẽ. Thuốc phát đơn hiệu quả ngay sau 1 tuần điều trị." },
  { id:"FB007", name:"Đặng Quốc N", avatarLetter:"Đ", avatarColor:"#2563EB",
    date:"Hôm nay, 13:00", stars:4, status:"pending", specialty:"Mắt", doctor:"BS. Trần Văn O",
    source:"App", text:"Dịch vụ khám mắt rất chuyên nghiệp, thiết bị hiện đại. Chỉ tiếc là bãi đỗ xe hơi chật, cần mở rộng thêm." },
  { id:"FB008", name:"Hoàng Thị P", avatarLetter:"H", avatarColor:"#BE185D",
    date:"10/10/2023", stars:1, status:"pending", specialty:"Xét nghiệm", doctor:"KTV. Nguyễn Văn Q",
    source:"Website", text:"Kết quả xét nghiệm trả về chậm hơn 2 ngày so với hẹn, không có ai thông báo. Gọi điện hỏi thì nhân viên không biết lịch." },
  { id:"FB009", name:"Lý Văn R", avatarLetter:"L", avatarColor:"#0F766E",
    date:"09/10/2023", stars:5, status:"replied", specialty:"Tai mũi họng", doctor:"BS. Lê Thị S",
    source:"Ứng dụng", text:"Phòng khám sạch sẽ, bác sĩ nhiệt tình. Lần đầu đến nhưng cảm giác như quen biết lâu rồi. Nhất định sẽ quay lại." },
];

const FB_PAGE_SIZE = 3;

// ── Feedback page ─────────────────────────────────────────────────────────────
function FeedbackPage() {
  const [period,   setPeriod]   = useState("7 ngày qua");
  const [starFlt,  setStarFlt]  = useState("Tất cả sao");
  const [specFlt,  setSpecFlt]  = useState("Tất cả chuyên khoa");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [page,     setPage]     = useState(1);
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const [fbList,   setFbList]   = useState<FeedbackItem[]>(FEEDBACK_LIST);
  const [replyItem, setReplyItem] = useState<FeedbackItem | null>(null);
  const [viewItem,  setViewItem]  = useState<FeedbackItem | null>(null);
  const [replyText, setReplyText] = useState("");
  const [replyErr,  setReplyErr]  = useState("");
  const [replies,   setReplies]   = useState<Record<string, string>>({});

  const filtered = useMemo(() => fbList.filter(fb => {
    const mStar = starFlt === "Tất cả sao" || fb.stars === Number(starFlt[0]);
    const mSpec = specFlt === "Tất cả chuyên khoa" || fb.specialty === specFlt;
    return mStar && mSpec;
  }), [starFlt, specFlt, fbList]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / FB_PAGE_SIZE));
  const paginated  = filtered.slice((page - 1) * FB_PAGE_SIZE, page * FB_PAGE_SIZE);

  const avgStars   = (FEEDBACK_LIST.reduce((s, f) => s + f.stars, 0) / FEEDBACK_LIST.length).toFixed(1);
  const posRate    = Math.round(FEEDBACK_LIST.filter(f => f.stars >= 4).length / FEEDBACK_LIST.length * 100);

  const toggleExpand = (id: string) =>
    setExpanded(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });

  const Stars = ({ count, size = 14 }: { count: number; size?: number }) => (
    <div className="flex items-center gap-0.5">
      {[1,2,3,4,5].map(i => (
        <Star key={i} size={size}
          fill={i <= count ? "#FBBF24" : "none"}
          stroke={i <= count ? "#FBBF24" : "#D1D5DB"}
          strokeWidth={1.5} />
      ))}
    </div>
  );

  return (
    <div className="p-6 space-y-5 max-w-[1400px]">

      {/* ── Header ── */}
      <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
        className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "Lora, serif" }}>
            Theo dõi phản hồi khách hàng
          </h1>
          <p className="text-sm text-gray-500 mt-0.5">Quản lý và đánh giá chất lượng dịch vụ phòng khám</p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          {/* Period */}
          <div className="relative">
            <select value={period} onChange={e => { setPeriod(e.target.value); setPage(1); }}
              className="appearance-none bg-white border border-gray-200 rounded-xl pl-3 pr-7 py-2 text-sm font-medium text-gray-700 outline-none cursor-pointer hover:border-[#16594A]/40 shadow-sm transition-colors">
              {["7 ngày qua","30 ngày qua","3 tháng qua","1 năm qua"].map(o => <option key={o}>{o}</option>)}
            </select>
            <ChevronDown size={12} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>
          {/* Star filter */}
          <div className="relative">
            <select value={starFlt} onChange={e => { setStarFlt(e.target.value); setPage(1); }}
              className="appearance-none bg-white border border-gray-200 rounded-xl pl-3 pr-7 py-2 text-sm font-medium text-gray-700 outline-none cursor-pointer hover:border-[#16594A]/40 shadow-sm transition-colors">
              {["Tất cả sao","5 sao","4 sao","3 sao","2 sao","1 sao"].map(o => <option key={o}>{o}</option>)}
            </select>
            <ChevronDown size={12} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>
          {/* Specialty filter */}
          <div className="relative">
            <select value={specFlt} onChange={e => { setSpecFlt(e.target.value); setPage(1); }}
              className="appearance-none bg-white border border-gray-200 rounded-xl pl-3 pr-7 py-2 text-sm font-medium text-gray-700 outline-none cursor-pointer hover:border-[#16594A]/40 shadow-sm transition-colors">
              {["Tất cả chuyên khoa","Khoa Nội tổng hợp","Nha khoa","Khoa Nhi","Tim mạch","Da liễu","Mắt","Tai mũi họng","Xét nghiệm","Chăm sóc khách hàng"].map(o => <option key={o}>{o}</option>)}
            </select>
            <ChevronDown size={12} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>
          <button className="w-9 h-9 flex items-center justify-center bg-white border border-gray-200 rounded-xl hover:border-[#16594A]/40 shadow-sm transition-colors text-gray-500">
            <Download size={15} />
          </button>
        </div>
      </motion.div>

      {/* ── Stat cards ── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {([
          {
            label: "ĐIỂM HÀI LÒNG (CSAT)", value: avgStars, sub: "/5.0",
            change: "+0.2 so với tháng trước", up: true,
            icon: Star, iconFill: "#FBBF24", iconBg: "#FEF3C7", bg: "#FFFBEB", border: "#FDE68A",
          },
          {
            label: "TỔNG PHẢN HỒI", value: "1,248", sub: "phản hồi",
            change: "+15% so với tháng trước", up: true,
            icon: MessageSquare, iconFill: PRIMARY, iconBg: `${PRIMARY}15`, bg: "#F0FDF4", border: "#BBF7D0",
          },
          {
            label: "TỶ LỆ TÍCH CỰC", value: `${posRate}%`, sub: "",
            change: "— Không đổi so với tháng trước", up: null,
            icon: TrendingUp, iconFill: "#059669", iconBg: "#DCFCE7", bg: "#F0FDF4", border: "#BBF7D0",
          },
        ] as const).map((c, i) => {
          const Icon = c.icon;
          return (
            <motion.div key={c.label}
              initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
              className="rounded-2xl border p-5 shadow-sm hover:shadow-md transition-shadow cursor-default"
              style={{ background: c.bg, borderColor: c.border }}>
              <div className="flex items-start justify-between mb-3">
                <p className="text-[11px] font-extrabold tracking-widest text-gray-500">{c.label}</p>
                <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: c.iconBg }}>
                  <Icon size={17} style={{ color: c.iconFill }} fill={c.iconFill} />
                </div>
              </div>
              <div className="flex items-baseline gap-1.5 mb-2">
                <span className="text-4xl font-extrabold text-gray-900">{c.value}</span>
                {c.sub && <span className="text-sm text-gray-500 font-medium">{c.sub}</span>}
              </div>
              <div className={`flex items-center gap-1.5 text-xs font-semibold ${
                c.up === true ? "text-emerald-600" : c.up === false ? "text-red-500" : "text-gray-500"
              }`}>
                {c.up === true  && <TrendingUp   size={12} />}
                {c.up === false && <TrendingDown  size={12} />}
                {c.change}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* ── Feedback list ── */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.22 }}
        className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">

        {/* Section header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <h3 className="font-bold text-gray-800" style={{ fontFamily: "Lora, serif" }}>
            Danh sách phản hồi mới nhất
          </h3>
          <div className="flex items-center gap-1.5">
            <button onClick={() => setViewMode("grid")}
              className="w-8 h-8 rounded-lg flex items-center justify-center transition-all"
              style={viewMode === "grid"
                ? { background: PRIMARY, color: "white" }
                : { background: "transparent", color: "#9CA3AF" }}>
              <LayoutDashboard size={15} />
            </button>
            <button onClick={() => setViewMode("list")}
              className="w-8 h-8 rounded-lg flex items-center justify-center transition-all"
              style={viewMode === "list"
                ? { background: PRIMARY, color: "white" }
                : { background: "transparent", color: "#9CA3AF" }}>
              <Filter size={15} />
            </button>
          </div>
        </div>

        {/* Cards */}
        <div className={`p-5 ${viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4" : "space-y-3"}`}>
          <AnimatePresence mode="popLayout">
            {paginated.map((fb, i) => {
              const st  = FB_STATUS_CFG[fb.status];
              const exp = expanded.has(fb.id);
              return (
                <motion.div key={fb.id}
                  initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }} transition={{ delay: i * 0.06 }}
                  className={`border border-gray-100 rounded-2xl p-4 hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col gap-3 ${
                    viewMode === "list" ? "flex-row items-start" : ""
                  }`}
                  style={{ background: fb.status === "pending" ? "#FFFDF8" : "white" }}
                >
                  {/* Top row: avatar + name + status badge + action icon */}
                  <div className="flex items-start gap-2">
                    <div className="flex items-center gap-2.5 flex-1 min-w-0">
                      <div className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0"
                        style={{ background: fb.avatarColor }}>
                        {fb.avatarLetter}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-gray-800 leading-tight truncate">{fb.name}</p>
                        <p className="text-[11px] text-gray-400">{fb.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full"
                        style={{ background: st.bg, color: st.color }}>
                        <span className="w-1.5 h-1.5 rounded-full" style={{ background: st.dot }} />
                        {st.label}
                      </span>
                      {fb.status === "pending" ? (
                        <button
                          onClick={() => { setReplyText(""); setReplyErr(""); setReplyItem(fb); }}
                          className="w-7 h-7 rounded-lg flex items-center justify-center text-white hover:opacity-90 transition-all shadow-sm"
                          style={{ background: PRIMARY }}
                          title="Phản hồi ngay">
                          <MessageCircle size={13} />
                        </button>
                      ) : (
                        <button
                          onClick={() => setViewItem(fb)}
                          className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-400 hover:bg-gray-100 transition-all"
                          title="Xem chi tiết">
                          <Eye size={13} />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Stars */}
                  <Stars count={fb.stars} size={13} />

                  {/* Text — 3-line clamp */}
                  <div className="flex-1">
                    <p className="text-sm text-gray-600 leading-relaxed"
                      style={exp ? {} : {
                        display: "-webkit-box",
                        WebkitLineClamp: 3,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                      } as React.CSSProperties}>
                      "{fb.text}"
                    </p>
                    {fb.text.length > 100 && (
                      <button onClick={() => toggleExpand(fb.id)}
                        className="text-xs font-semibold mt-1 hover:underline"
                        style={{ color: PRIMARY }}>
                        {exp ? "Thu gọn" : "Xem thêm"}
                      </button>
                    )}
                  </div>

                  {/* Specialty + doctor */}
                  <div className="flex items-center gap-2 text-xs text-gray-500 pt-1 border-t border-gray-50">
                    <div className="w-6 h-6 rounded-lg flex items-center justify-center shrink-0"
                      style={{ background: `${PRIMARY}12` }}>
                      <Stethoscope size={11} style={{ color: PRIMARY }} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-700">{fb.specialty}</p>
                      <p className="text-gray-400">{fb.doctor}</p>
                    </div>
                    <span className="ml-auto text-[10px] font-medium text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">
                      {fb.source}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>

          {paginated.length === 0 && (
            <div className="col-span-3 py-16 text-center text-sm text-gray-400">
              Không tìm thấy phản hồi phù hợp với bộ lọc.
            </div>
          )}
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-5 py-4 border-t border-gray-100">
          <p className="text-xs text-gray-500">
            Hiển thị {filtered.length === 0 ? 0 : (page - 1) * FB_PAGE_SIZE + 1}–{Math.min(page * FB_PAGE_SIZE, filtered.length)} của{" "}
            <span className="font-semibold text-gray-700">1,248 phản hồi</span>
          </p>
          <div className="flex items-center gap-1">
            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
              className="w-8 h-8 rounded-lg flex items-center justify-center border border-gray-200 hover:border-[#16594A]/40 disabled:opacity-40 disabled:cursor-not-allowed transition-all text-gray-600">
              <ChevronLeft size={14} />
            </button>
            {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
              const p = totalPages <= 5 ? i + 1 : page <= 3 ? i + 1 : page >= totalPages - 2 ? totalPages - 4 + i : page - 2 + i;
              return (
                <button key={p} onClick={() => setPage(p)}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-semibold border transition-all"
                  style={page === p
                    ? { background: PRIMARY, color: "white", borderColor: PRIMARY }
                    : { background: "white", color: "#374151", borderColor: "#E5E7EB" }}
                  onMouseEnter={e => { if (page !== p) (e.currentTarget as HTMLElement).style.borderColor = `${PRIMARY}50`; }}
                  onMouseLeave={e => { if (page !== p) (e.currentTarget as HTMLElement).style.borderColor = "#E5E7EB"; }}>
                  {p}
                </button>
              );
            })}
            {totalPages > 5 && <span className="text-gray-400 text-xs px-1">...</span>}
            <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
              className="w-8 h-8 rounded-lg flex items-center justify-center border border-gray-200 hover:border-[#16594A]/40 disabled:opacity-40 disabled:cursor-not-allowed transition-all text-gray-600">
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </motion.div>

      {/* ── Reply modal ── */}
      <AnimatePresence>
        {replyItem && (
          <motion.div key="reply-overlay"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: "rgba(0,0,0,0.45)" }}
            onClick={() => setReplyItem(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden"
              onClick={e => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                <div>
                  <h3 className="font-bold text-gray-900" style={{ fontFamily: "Lora, serif" }}>Phản hồi khách hàng</h3>
                  <p className="text-xs text-gray-400 mt-0.5">{replyItem.name} · {replyItem.date}</p>
                </div>
                <button onClick={() => setReplyItem(null)} className="w-8 h-8 rounded-xl flex items-center justify-center text-gray-400 hover:bg-gray-100 transition-colors">
                  <X size={16} />
                </button>
              </div>

              {/* Original feedback */}
              <div className="px-6 pt-5 pb-3">
                <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
                      style={{ background: replyItem.avatarColor }}>{replyItem.avatarLetter}</div>
                    <div>
                      <p className="text-sm font-semibold text-gray-800">{replyItem.name}</p>
                      <p className="text-[11px] text-gray-400">{replyItem.specialty} · {replyItem.doctor}</p>
                    </div>
                    <div className="flex items-center gap-0.5 ml-auto">
                      {[1,2,3,4,5].map(i => (
                        <Star key={i} size={11} fill={i <= replyItem.stars ? "#FBBF24" : "none"} stroke={i <= replyItem.stars ? "#FBBF24" : "#D1D5DB"} strokeWidth={1.5} />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">"{replyItem.text}"</p>
                </div>
              </div>

              {/* Reply compose */}
              <div className="px-6 pb-5 space-y-3">
                <label className="block text-sm font-semibold text-gray-700">Soạn phản hồi</label>
                <textarea
                  value={replyText}
                  onChange={e => { setReplyText(e.target.value); if (e.target.value.trim()) setReplyErr(""); }}
                  rows={4}
                  placeholder="Nhập nội dung phản hồi gửi đến khách hàng..."
                  className="w-full border rounded-xl px-3 py-2.5 text-sm outline-none resize-none transition-all"
                  style={replyErr ? { borderColor: "#EF4444" } : { borderColor: "#E5E7EB" }}
                />
                {replyErr && <p className="text-xs text-red-500">{replyErr}</p>}
              </div>

              {/* Footer */}
              <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-gray-100 bg-gray-50">
                <button onClick={() => setReplyItem(null)} className="px-5 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-100 transition-colors">
                  Hủy
                </button>
                <button
                  onClick={() => {
                    if (!replyText.trim()) { setReplyErr("Vui lòng nhập nội dung phản hồi"); return; }
                    setReplies(prev => ({ ...prev, [replyItem.id]: replyText.trim() }));
                    setFbList(prev => prev.map(f => f.id === replyItem.id ? { ...f, status: "replied" as FbStatus } : f));
                    setReplyItem(null);
                  }}
                  className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-colors flex items-center gap-2"
                  style={{ background: PRIMARY }}
                >
                  <Send size={14} /> Gửi phản hồi
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── View detail modal ── */}
      <AnimatePresence>
        {viewItem && (
          <motion.div key="view-overlay"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: "rgba(0,0,0,0.45)" }}
            onClick={() => setViewItem(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden"
              onClick={e => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                <div>
                  <h3 className="font-bold text-gray-900" style={{ fontFamily: "Lora, serif" }}>Chi tiết phản hồi</h3>
                  <p className="text-xs text-gray-400 mt-0.5">{viewItem.specialty} · {viewItem.source}</p>
                </div>
                <button onClick={() => setViewItem(null)} className="w-8 h-8 rounded-xl flex items-center justify-center text-gray-400 hover:bg-gray-100 transition-colors">
                  <X size={16} />
                </button>
              </div>

              <div className="px-6 py-5 space-y-4">
                {/* Customer info */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold shrink-0"
                    style={{ background: viewItem.avatarColor }}>{viewItem.avatarLetter}</div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-800">{viewItem.name}</p>
                    <p className="text-xs text-gray-400">{viewItem.date} · {viewItem.doctor}</p>
                  </div>
                  <div className="flex items-center gap-0.5">
                    {[1,2,3,4,5].map(i => (
                      <Star key={i} size={13} fill={i <= viewItem.stars ? "#FBBF24" : "none"} stroke={i <= viewItem.stars ? "#FBBF24" : "#D1D5DB"} strokeWidth={1.5} />
                    ))}
                  </div>
                </div>

                {/* Feedback text */}
                <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                  <p className="text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wide">Nội dung phản hồi</p>
                  <p className="text-sm text-gray-700 leading-relaxed">"{viewItem.text}"</p>
                </div>

                {/* Staff reply */}
                {(replies[viewItem.id] || viewItem.status !== "pending") && (
                  <div className="rounded-xl p-4 border" style={{ background: `${PRIMARY}08`, borderColor: `${PRIMARY}25` }}>
                    <p className="text-xs font-semibold mb-2 uppercase tracking-wide" style={{ color: PRIMARY }}>Phản hồi từ phòng khám</p>
                    <p className="text-sm text-gray-700 leading-relaxed">
                      {replies[viewItem.id] ?? "Cảm ơn quý khách đã chia sẻ phản hồi. Chúng tôi ghi nhận và sẽ cải thiện chất lượng dịch vụ trong thời gian sớm nhất."}
                    </p>
                    <p className="text-[11px] text-gray-400 mt-2">Quản lý phòng khám · Hôm nay</p>
                  </div>
                )}
              </div>

              <div className="flex justify-end px-6 py-4 border-t border-gray-100 bg-gray-50">
                <button onClick={() => setViewItem(null)} className="px-5 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-100 transition-colors">
                  Đóng
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── Placeholder page ──────────────────────────────────────────────────────────
function PlaceholderPage({ icon: Icon, title }: {
  icon: React.ComponentType<{ size?: number; className?: string; style?: React.CSSProperties }>;
  title: string;
}) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-12 text-center">
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
        className="w-20 h-20 rounded-2xl flex items-center justify-center mb-5"
        style={{ background: `${PRIMARY}15` }}
      >
        <Icon size={36} style={{ color: PRIMARY }} />
      </motion.div>
      <h2 className="text-xl font-bold text-gray-700 mb-2" style={{ fontFamily: "Lora, serif" }}>{title}</h2>
      <p className="text-sm text-gray-400 max-w-xs leading-relaxed">
        Màn hình này đang được phát triển và sẽ hoàn thiện trong giai đoạn tiếp theo.
      </p>
    </div>
  );
}

// ── Schedule data ─────────────────────────────────────────────────────────────
type ShiftType = "morning" | "afternoon" | "evening";
const SHIFT_CFG: Record<ShiftType, { label: string; time: string; color: string; bg: string }> = {
  morning:   { label: "Sáng",  time: "08:00 – 12:00", color: PRIMARY,   bg: `${PRIMARY}15` },
  afternoon: { label: "Chiều", time: "13:00 – 17:00", color: "#D97706", bg: "#FEF3C7"      },
  evening:   { label: "Tối",   time: "18:00 – 06:00", color: "#4F46E5", bg: "#EEF2FF"      },
};

interface ShiftEntry {
  id: string; date: string; type: ShiftType;
  staffId: string; staffName: string; specialty: string;
  avatarLetter: string; avatarColor: string;
  booked: number; capacity: number;
}

const INITIAL_SHIFTS: ShiftEntry[] = [
  { id:"S001", date:"2026-05-22", type:"morning",   staffId:"D001", staffName:"BS. Nguyễn Thị A", specialty:"Nội khoa",    avatarLetter:"N", avatarColor:"#6366F1", booked:12, capacity:20 },
  { id:"S002", date:"2026-05-22", type:"morning",   staffId:"D002", staffName:"BS. Trần Văn B",   specialty:"Nhi khoa",    avatarLetter:"T", avatarColor:"#0891B2", booked:5,  capacity:15 },
  { id:"S003", date:"2026-05-22", type:"afternoon", staffId:"D003", staffName:"BS. Lê Thị C",     specialty:"Tim mạch",    avatarLetter:"L", avatarColor:"#DC2626", booked:8,  capacity:15 },
  { id:"S004", date:"2026-05-22", type:"evening",   staffId:"D004", staffName:"BS. Phạm Văn D",   specialty:"Cấp cứu",     avatarLetter:"P", avatarColor:"#D97706", booked:3,  capacity:5  },
  { id:"S005", date:"2026-05-23", type:"morning",   staffId:"D001", staffName:"BS. Nguyễn Thị A", specialty:"Nội khoa",    avatarLetter:"N", avatarColor:"#6366F1", booked:10, capacity:20 },
  { id:"S006", date:"2026-05-23", type:"afternoon", staffId:"D005", staffName:"BS. Võ Minh E",    specialty:"Da liễu",     avatarLetter:"V", avatarColor:"#7C3AED", booked:6,  capacity:12 },
  { id:"S007", date:"2026-05-24", type:"morning",   staffId:"D003", staffName:"BS. Lê Thị C",     specialty:"Tim mạch",    avatarLetter:"L", avatarColor:"#DC2626", booked:9,  capacity:15 },
  { id:"S008", date:"2026-05-24", type:"evening",   staffId:"D006", staffName:"BS. Đặng Văn F",   specialty:"Chỉnh hình",  avatarLetter:"Đ", avatarColor:"#0F766E", booked:2,  capacity:8  },
  { id:"S009", date:"2026-05-26", type:"morning",   staffId:"D002", staffName:"BS. Trần Văn B",   specialty:"Nhi khoa",    avatarLetter:"T", avatarColor:"#0891B2", booked:7,  capacity:15 },
  { id:"S010", date:"2026-05-26", type:"afternoon", staffId:"D007", staffName:"BS. Hoàng Thị G",  specialty:"Mắt",         avatarLetter:"H", avatarColor:"#BE185D", booked:4,  capacity:10 },
  { id:"S011", date:"2026-05-27", type:"morning",   staffId:"D004", staffName:"BS. Phạm Văn D",   specialty:"Cấp cứu",     avatarLetter:"P", avatarColor:"#D97706", booked:6,  capacity:8  },
  { id:"S012", date:"2026-05-27", type:"afternoon", staffId:"D005", staffName:"BS. Võ Minh E",    specialty:"Da liễu",     avatarLetter:"V", avatarColor:"#7C3AED", booked:5,  capacity:12 },
  { id:"S013", date:"2026-05-28", type:"morning",   staffId:"D001", staffName:"BS. Nguyễn Thị A", specialty:"Nội khoa",    avatarLetter:"N", avatarColor:"#6366F1", booked:15, capacity:20 },
  { id:"S014", date:"2026-05-28", type:"evening",   staffId:"D008", staffName:"BS. Bùi Thị H",    specialty:"Tai mũi họng",avatarLetter:"B", avatarColor:"#16A34A", booked:3,  capacity:6  },
  { id:"S015", date:"2026-05-29", type:"afternoon", staffId:"D003", staffName:"BS. Lê Thị C",     specialty:"Tim mạch",    avatarLetter:"L", avatarColor:"#DC2626", booked:11, capacity:15 },
  { id:"S016", date:"2026-05-20", type:"morning",   staffId:"D006", staffName:"BS. Đặng Văn F",   specialty:"Chỉnh hình",  avatarLetter:"Đ", avatarColor:"#0F766E", booked:4,  capacity:8  },
  { id:"S017", date:"2026-05-20", type:"afternoon", staffId:"D007", staffName:"BS. Hoàng Thị G",  specialty:"Mắt",         avatarLetter:"H", avatarColor:"#BE185D", booked:8,  capacity:10 },
  { id:"S018", date:"2026-05-15", type:"morning",   staffId:"D002", staffName:"BS. Trần Văn B",   specialty:"Nhi khoa",    avatarLetter:"T", avatarColor:"#0891B2", booked:12, capacity:15 },
  { id:"S019", date:"2026-05-15", type:"evening",   staffId:"D004", staffName:"BS. Phạm Văn D",   specialty:"Cấp cứu",     avatarLetter:"P", avatarColor:"#D97706", booked:2,  capacity:5  },
  { id:"S020", date:"2026-05-07", type:"morning",   staffId:"D005", staffName:"BS. Võ Minh E",    specialty:"Da liễu",     avatarLetter:"V", avatarColor:"#7C3AED", booked:9,  capacity:12 },
  { id:"S021", date:"2026-05-07", type:"afternoon", staffId:"D008", staffName:"BS. Bùi Thị H",    specialty:"Tai mũi họng",avatarLetter:"B", avatarColor:"#16A34A", booked:4,  capacity:6  },
  { id:"S022", date:"2026-05-14", type:"morning",   staffId:"D006", staffName:"BS. Đặng Văn F",   specialty:"Chỉnh hình",  avatarLetter:"Đ", avatarColor:"#0F766E", booked:3,  capacity:8  },
  { id:"S023", date:"2026-05-14", type:"evening",   staffId:"D001", staffName:"BS. Nguyễn Thị A", specialty:"Nội khoa",    avatarLetter:"N", avatarColor:"#6366F1", booked:7,  capacity:10 },
];

const SCHED_STAFF = [
  { id:"D001", name:"BS. Nguyễn Thị A", specialty:"Nội khoa",    color:"#6366F1" },
  { id:"D002", name:"BS. Trần Văn B",   specialty:"Nhi khoa",    color:"#0891B2" },
  { id:"D003", name:"BS. Lê Thị C",     specialty:"Tim mạch",    color:"#DC2626" },
  { id:"D004", name:"BS. Phạm Văn D",   specialty:"Cấp cứu",     color:"#D97706" },
  { id:"D005", name:"BS. Võ Minh E",    specialty:"Da liễu",     color:"#7C3AED" },
  { id:"D006", name:"BS. Đặng Văn F",   specialty:"Chỉnh hình",  color:"#0F766E" },
  { id:"D007", name:"BS. Hoàng Thị G",  specialty:"Mắt",         color:"#BE185D" },
  { id:"D008", name:"BS. Bùi Thị H",    specialty:"Tai mũi họng",color:"#16A34A" },
];

// ── Add shift modal ───────────────────────────────────────────────────────────
interface AddShiftForm { date: string; type: ShiftType; staffId: string; note: string; }

function AddShiftModal({ onClose, onSubmit, defaultDate, existingShifts }: {
  onClose: () => void; onSubmit: (s: ShiftEntry) => void; defaultDate?: string;
  existingShifts: ShiftEntry[];
}) {
  const [form, setForm] = useState<AddShiftForm>({
    date: defaultDate ?? new Date().toISOString().split("T")[0],
    type: "morning", staffId: SCHED_STAFF[0].id, note: "",
  });
  const [errors, setErrors] = useState<{ date?: string }>({});
  const [conflictInfo, setConflictInfo] = useState<{ staffName: string; date: string; shiftLabel: string } | null>(null);
  const selectedStaff = SCHED_STAFF.find(s => s.id === form.staffId)!;

  const validate = () => {
    const e: typeof errors = {};
    if (!form.date) e.date = "Vui lòng chọn ngày";
    return e;
  };

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length > 0) { setErrors(e); return; }
    const staff = SCHED_STAFF.find(s => s.id === form.staffId)!;
    const conflict = existingShifts.find(s => s.staffId === form.staffId && s.date === form.date && s.type === form.type);
    if (conflict) {
      setConflictInfo({ staffName: staff.name, date: form.date, shiftLabel: SHIFT_CFG[form.type].label });
      return;
    }
    onSubmit({
      id: `S${Date.now()}`,
      date: form.date, type: form.type,
      staffId: staff.id, staffName: staff.name, specialty: staff.specialty,
      avatarLetter: staff.name.split(" ").at(-1)![0],
      avatarColor: staff.color,
      booked: 0, capacity: 20,
    });
    onClose();
  };

  const inputCls = "w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none transition-all hover:border-[#16594A]/40 focus:border-[#16594A]/60";
  const labelCls = "block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wide";

  return (
    <motion.div className="fixed inset-0 z-50 flex items-center justify-center p-4"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <motion.div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} />
      <motion.div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden"
        initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }} transition={{ duration: 0.2 }}>

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100"
          style={{ background: `linear-gradient(135deg, ${PRIMARY}0D, transparent)` }}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${PRIMARY}15` }}>
              <CalendarClock size={19} style={{ color: PRIMARY }} />
            </div>
            <div>
              <h2 className="font-bold text-gray-900" style={{ fontFamily: "Lora, serif" }}>Thêm ca trực</h2>
              <p className="text-xs text-gray-500">Phân công nhân sự cho ca làm việc</p>
            </div>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-xl flex items-center justify-center text-gray-400 hover:bg-gray-100 transition-all">
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
          {/* Date */}
          <div>
            <label className={labelCls}>Ngày làm việc <span className="text-red-500">*</span></label>
            <input type="date" value={form.date} onChange={e => setForm(p => ({ ...p, date: e.target.value }))}
              className={inputCls} />
            {errors.date && <p className="text-[11px] text-red-500 mt-1">{errors.date}</p>}
          </div>

          {/* Shift type */}
          <div>
            <label className={labelCls}>Ca làm việc</label>
            <div className="flex gap-2">
              {(Object.entries(SHIFT_CFG) as [ShiftType, (typeof SHIFT_CFG)[ShiftType]][]).map(([key, cfg]) => (
                <button key={key} type="button" onClick={() => setForm(p => ({ ...p, type: key }))}
                  className="flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all border-2"
                  style={form.type === key
                    ? { background: cfg.color, color: "white", borderColor: cfg.color }
                    : { background: "transparent", color: "#6B7280", borderColor: "#E5E7EB" }}>
                  {cfg.label}
                  <span className="block text-[10px] font-medium mt-0.5 opacity-80">
                    {cfg.time.split("–")[0].trim()}
                  </span>
                </button>
              ))}
            </div>
            <p className="text-xs text-gray-400 mt-1.5 flex items-center gap-1">
              <Clock size={11} /> Giờ làm: <span className="font-semibold text-gray-600">{SHIFT_CFG[form.type].time}</span>
            </p>
          </div>

          {/* Staff */}
          <div>
            <label className={labelCls}>Nhân sự</label>
            <div className="relative">
              <select value={form.staffId} onChange={e => setForm(p => ({ ...p, staffId: e.target.value }))}
                className={`${inputCls} appearance-none pr-8 cursor-pointer`}>
                {SCHED_STAFF.map(s => <option key={s.id} value={s.id}>{s.name} — {s.specialty}</option>)}
              </select>
              <ChevronDown size={13} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
            <div className="mt-2 flex items-center gap-2 px-3 py-2 rounded-xl" style={{ background: `${PRIMARY}08` }}>
              <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-[10px] font-bold shrink-0"
                style={{ background: selectedStaff.color }}>
                {selectedStaff.name.split(" ").at(-1)![0]}
              </div>
              <p className="text-xs text-gray-600">Chuyên khoa: <span className="font-semibold" style={{ color: PRIMARY }}>{selectedStaff.specialty}</span></p>
            </div>
          </div>

          {/* Note */}
          <div>
            <label className={labelCls}>Ghi chú</label>
            <textarea value={form.note} onChange={e => setForm(p => ({ ...p, note: e.target.value }))} rows={2}
              placeholder="Ghi chú thêm về ca trực, yêu cầu đặc biệt..."
              className={`${inputCls} resize-none`} />
          </div>
        </form>

        <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-end gap-3 bg-gray-50/50">
          <button type="button" onClick={onClose}
            className="px-5 py-2.5 rounded-xl text-sm font-semibold text-gray-600 border border-gray-200 hover:bg-gray-100 transition-all">
            Hủy bỏ
          </button>
          <button onClick={(e) => handleSubmit(e as unknown as React.FormEvent)}
            className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white flex items-center gap-2 shadow-sm hover:opacity-90 transition-all"
            style={{ background: PRIMARY }}>
            <CheckCircle2 size={15} /> Thêm ca trực
          </button>
        </div>
      </motion.div>

      {/* Conflict warning modal */}
      <AnimatePresence>
        {conflictInfo && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4"
            style={{ background: "rgba(0,0,0,0.55)" }}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.92, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 26 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden"
            >
              <div className="px-6 pt-6 pb-4 text-center">
                <div className="w-14 h-14 rounded-full bg-red-50 flex items-center justify-center mx-auto mb-3">
                  <AlertTriangle size={26} className="text-red-500" />
                </div>
                <h3 className="font-bold text-gray-900 mb-1.5" style={{ fontFamily: "Lora, serif" }}>Phát hiện xung đột lịch!</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  <span className="font-bold text-red-600">{conflictInfo.staffName}</span> đã có ca{" "}
                  <span className="font-semibold">{conflictInfo.shiftLabel}</span> vào ngày{" "}
                  <span className="font-semibold">{conflictInfo.date}</span>. Vui lòng chọn khung giờ trống khác.
                </p>
              </div>
              <div className="px-6 pb-4 space-y-2">
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-2">Khung giờ trống gợi ý</p>
                {(Object.entries(SHIFT_CFG) as [ShiftType, (typeof SHIFT_CFG)[ShiftType]][])
                  .filter(([key]) => key !== form.type && !existingShifts.find(s => s.staffId === form.staffId && s.date === form.date && s.type === (key as ShiftType)))
                  .map(([key, cfg]) => (
                    <button key={key}
                      onClick={() => { setForm(p => ({ ...p, type: key as ShiftType })); setConflictInfo(null); }}
                      className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl border-2 text-sm font-semibold transition-all hover:opacity-90"
                      style={{ borderColor: cfg.color, color: cfg.color, background: cfg.bg }}>
                      <span>Ca {cfg.label}</span>
                      <span className="text-xs opacity-70">{cfg.time}</span>
                    </button>
                  ))
                }
                {(Object.entries(SHIFT_CFG) as [ShiftType, (typeof SHIFT_CFG)[ShiftType]][])
                  .filter(([key]) => key !== form.type && !existingShifts.find(s => s.staffId === form.staffId && s.date === form.date && s.type === (key as ShiftType)))
                  .length === 0 && (
                    <p className="text-sm text-gray-500 text-center py-2">Không còn ca trống nào trong ngày này cho bác sĩ đã chọn.</p>
                  )}
              </div>
              <div className="px-6 pb-6">
                <button onClick={() => setConflictInfo(null)}
                  className="w-full py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-colors">
                  Đóng
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ── Schedule page ─────────────────────────────────────────────────────────────
function SchedulePage() {
  const TODAY = new Date(2026, 4, 22);
  const toDateStr = (d: Date) =>
    `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
  const fmt2 = (n: number) => String(n).padStart(2, "0");

  const [calView,     setCalView]     = useState<"month" | "week">("month");
  const [viewYear,    setViewYear]    = useState(2026);
  const [viewMonth,   setViewMonth]   = useState(4);
  const [selectedDate, setSelectedDate] = useState(TODAY);
  const [shiftFilter,  setShiftFilter]  = useState<ShiftType>("morning");
  const [specFilter,   setSpecFilter]   = useState("Tất cả chuyên khoa");
  const [staffSearch,  setStaffSearch]  = useState("");
  const [showAlert,    setShowAlert]    = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [shifts, setShifts]             = useState<ShiftEntry[]>(INITIAL_SHIFTS);

  const VN_MONTHS = ["Tháng 1","Tháng 2","Tháng 3","Tháng 4","Tháng 5","Tháng 6","Tháng 7","Tháng 8","Tháng 9","Tháng 10","Tháng 11","Tháng 12"];
  const VN_DAYS   = ["T2","T3","T4","T5","T6","T7","CN"];
  const selectedStr = toDateStr(selectedDate);
  const todayStr    = toDateStr(TODAY);

  // Week: Monday of selectedDate's week
  const weekStart = useMemo(() => {
    const d = new Date(selectedDate);
    const dow = (d.getDay() + 6) % 7;
    d.setDate(d.getDate() - dow);
    return d;
  }, [selectedDate]);

  const weekDays = useMemo(() =>
    Array.from({ length: 7 }, (_, i) => {
      const d = new Date(weekStart);
      d.setDate(d.getDate() + i);
      return d;
    }), [weekStart]);

  const calendarDays = useMemo(() => {
    const firstDay = new Date(viewYear, viewMonth, 1);
    const lastDate = new Date(viewYear, viewMonth + 1, 0).getDate();
    const startDow = (firstDay.getDay() + 6) % 7;
    const days: Date[] = [];
    for (let i = startDow - 1; i >= 0; i--)
      days.push(new Date(viewYear, viewMonth, -i));
    for (let d = 1; d <= lastDate; d++)
      days.push(new Date(viewYear, viewMonth, d));
    while (days.length % 7 !== 0)
      days.push(new Date(viewYear, viewMonth + 1, days.length - lastDate - startDow + 1));
    return days;
  }, [viewYear, viewMonth]);

  const shiftsByDate = useMemo(() => {
    const map: Record<string, ShiftEntry[]> = {};
    shifts.forEach(s => { (map[s.date] ??= []).push(s); });
    return map;
  }, [shifts]);

  const selectedShifts = useMemo(() =>
    (shiftsByDate[selectedStr] ?? [])
      .filter(s => s.type === shiftFilter)
      .filter(s => specFilter === "Tất cả chuyên khoa" || s.specialty === specFilter)
      .filter(s => !staffSearch.trim() || s.staffName.toLowerCase().includes(staffSearch.toLowerCase())),
  [shiftsByDate, selectedStr, shiftFilter, specFilter, staffSearch]);

  const prevPeriod = () => {
    if (calView === "week") {
      const d = new Date(selectedDate); d.setDate(d.getDate() - 7); setSelectedDate(d);
    } else {
      if (viewMonth === 0) { setViewYear(y => y-1); setViewMonth(11); } else setViewMonth(m => m-1);
    }
  };
  const nextPeriod = () => {
    if (calView === "week") {
      const d = new Date(selectedDate); d.setDate(d.getDate() + 7); setSelectedDate(d);
    } else {
      if (viewMonth === 11) { setViewYear(y => y+1); setViewMonth(0); } else setViewMonth(m => m+1);
    }
  };

  const periodLabel = () => {
    if (calView === "week") {
      const end = weekDays[6];
      return `${fmt2(weekDays[0].getDate())}/${fmt2(weekDays[0].getMonth()+1)} – ${fmt2(end.getDate())}/${fmt2(end.getMonth()+1)}/${end.getFullYear()}`;
    }
    return `${VN_MONTHS[viewMonth]}, ${viewYear}`;
  };

  const formatSelected = () => {
    const dow = ["CN","T2","T3","T4","T5","T6","T7"][selectedDate.getDay()];
    return `${dow}, ${fmt2(selectedDate.getDate())}/${fmt2(selectedDate.getMonth()+1)}/${selectedDate.getFullYear()}`;
  };

  // Switch to week view: sync viewMonth/viewYear to selectedDate's month
  const switchToWeek = () => {
    setCalView("week");
    setViewYear(selectedDate.getFullYear());
    setViewMonth(selectedDate.getMonth());
  };

  return (
    <div className="p-6 space-y-4 max-w-[1400px]">

      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
        className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "Lora, serif" }}>
            Quản lý lịch làm việc
          </h1>
          <p className="text-sm text-gray-500 mt-0.5">Quản lý và điều phối ca trực của nhân sự</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border border-gray-200 bg-white hover:border-[#16594A]/40 text-gray-700 transition-all shadow-sm">
            <Download size={14} /> Xuất báo cáo
          </button>
          <button onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white shadow-sm hover:opacity-90 transition-all"
            style={{ background: PRIMARY }}>
            <Plus size={15} /> Thêm ca trực
          </button>
        </div>
      </motion.div>

      {/* Alert */}
      <AnimatePresence>
        {showAlert && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.2 }} className="overflow-hidden">
            <div className="flex items-start gap-3 px-4 py-3.5 rounded-xl border border-amber-300 bg-amber-50">
              <AlertTriangle size={17} className="text-amber-600 shrink-0 mt-0.5" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-amber-800">Cảnh báo thiếu nhân sự</p>
                <p className="text-sm text-amber-700 mt-0.5">
                  Khoa Cấp cứu đang thiếu 1 Bác sĩ trực ca Tối (18:00 – 06:00) ngày hôm nay. Vui lòng điều phối thêm.
                </p>
              </div>
              <button onClick={() => setShowAlert(false)} className="text-amber-500 hover:text-amber-700 transition-colors shrink-0 mt-0.5">
                <X size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Filter bar */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.06 }}
        className="bg-white rounded-2xl border border-gray-100 shadow-sm px-5 py-3.5">
        <div className="flex items-center gap-3 flex-wrap">
          <div>
            <p className="text-[10px] font-bold text-gray-400 mb-1 uppercase tracking-wide">Chuyên khoa</p>
            <div className="relative">
              <select value={specFilter} onChange={e => setSpecFilter(e.target.value)}
                className="appearance-none bg-gray-50 border border-gray-200 rounded-xl pl-3 pr-8 py-2 text-sm font-medium text-gray-700 outline-none cursor-pointer hover:border-[#16594A]/40 transition-colors min-w-[160px]">
                {["Tất cả chuyên khoa","Nội khoa","Nhi khoa","Tim mạch","Cấp cứu","Da liễu","Chỉnh hình","Mắt","Tai mũi họng"].map(o => <option key={o}>{o}</option>)}
              </select>
              <ChevronDown size={12} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
          </div>
          <div>
            <p className="text-[10px] font-bold text-gray-400 mb-1 uppercase tracking-wide">Bác sĩ / Nhân sự</p>
            <div className="relative">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input value={staffSearch} onChange={e => setStaffSearch(e.target.value)}
                placeholder="Tìm tên nhân sự..."
                className="bg-gray-50 border border-gray-200 rounded-xl pl-8 pr-4 py-2 text-sm outline-none w-52 hover:border-[#16594A]/40 focus:border-[#16594A]/60 transition-all" />
            </div>
          </div>
          <div className="ml-auto">
            <p className="text-[10px] font-bold text-gray-400 mb-1 uppercase tracking-wide">Ca làm việc</p>
            <div className="flex gap-0 border border-gray-200 rounded-xl overflow-hidden bg-gray-50 p-0.5">
              {(Object.entries(SHIFT_CFG) as [ShiftType, (typeof SHIFT_CFG)[ShiftType]][]).map(([key, cfg]) => (
                <button key={key} onClick={() => setShiftFilter(key)}
                  className="px-4 py-1.5 rounded-lg text-sm font-semibold transition-all"
                  style={shiftFilter === key ? { background: cfg.color, color: "white" } : { background: "transparent", color: "#6B7280" }}>
                  {cfg.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Main layout */}
      <div className="flex gap-5 items-start">

        {/* ── Calendar panel ── */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="flex-1 min-w-0 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">

          {/* Cal header: nav + period label + view toggle */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <button onClick={prevPeriod} className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors text-gray-500">
                <ChevronLeft size={16} />
              </button>
              <h3 className="font-bold text-gray-800 min-w-[180px] text-center" style={{ fontFamily: "Lora, serif" }}>
                {periodLabel()}
              </h3>
              <button onClick={nextPeriod} className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors text-gray-500">
                <ChevronRight size={16} />
              </button>
            </div>
            <div className="flex gap-0 border border-gray-200 rounded-xl overflow-hidden bg-gray-50 p-0.5">
              {(["Tuần","Tháng"] as const).map(v => {
                const active = v === "Tuần" ? calView === "week" : calView === "month";
                return (
                  <button key={v} onClick={() => v === "Tuần" ? switchToWeek() : setCalView("month")}
                    className="px-4 py-1 rounded-lg text-sm font-semibold transition-all"
                    style={active ? { background: "white", color: "#374151", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" } : { background: "transparent", color: "#9CA3AF" }}>
                    {v}
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            {calView === "month" ? (
              <motion.div key="month" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
                {/* Day names */}
                <div className="grid grid-cols-7 bg-gray-50/50 border-b border-gray-100">
                  {VN_DAYS.map(d => (
                    <div key={d} className="py-2.5 text-center text-[11px] font-extrabold text-gray-400 tracking-widest">{d}</div>
                  ))}
                </div>
                {/* Month grid */}
                <div className="grid grid-cols-7">
                  {calendarDays.map((date, i) => {
                    const ds       = toDateStr(date);
                    const inMonth  = date.getMonth() === viewMonth;
                    const isToday  = ds === todayStr;
                    const isSelect = ds === selectedStr;
                    const dots     = Array.from(new Set((shiftsByDate[ds] ?? []).map(s => s.type)));
                    const cnt      = (shiftsByDate[ds] ?? []).length;
                    return (
                      <div key={i} onClick={() => setSelectedDate(new Date(date))}
                        className={`relative min-h-[80px] p-2.5 border-r border-b border-gray-50 cursor-pointer transition-colors ${!inMonth ? "bg-gray-50/30" : isSelect ? "" : "hover:bg-gray-50"}`}
                        style={isSelect ? { background: `${PRIMARY}09` } : {}}>
                        <div className={`w-7 h-7 flex items-center justify-center rounded-full text-sm transition-all ${!inMonth ? "text-gray-300" : isToday ? "text-white font-bold" : "text-gray-700 font-medium"}`}
                          style={isToday ? { background: PRIMARY } : isSelect && inMonth ? { color: PRIMARY, fontWeight: "700" } : {}}>
                          {date.getDate()}
                        </div>
                        {inMonth && dots.length > 0 && (
                          <div className="flex items-center gap-1 mt-1.5 flex-wrap">
                            {dots.map(t => <span key={t} className="w-2 h-2 rounded-full" style={{ background: SHIFT_CFG[t].color }} />)}
                          </div>
                        )}
                        {inMonth && cnt > 0 && (
                          <div className="absolute bottom-1.5 right-2 text-[10px] font-bold text-gray-400">{cnt}</div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            ) : (
              <motion.div key="week" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
                {/* Week header: empty label col + 7 day cols */}
                <div className="grid border-b border-gray-100 bg-gray-50/50" style={{ gridTemplateColumns: "80px repeat(7, 1fr)" }}>
                  <div className="py-3" />
                  {weekDays.map((d, i) => {
                    const ds      = toDateStr(d);
                    const isToday = ds === todayStr;
                    const isSel   = ds === selectedStr;
                    return (
                      <div key={i} onClick={() => setSelectedDate(new Date(d))}
                        className="py-3 text-center cursor-pointer hover:bg-gray-100 transition-colors"
                        style={isSel ? { background: `${PRIMARY}10` } : {}}>
                        <p className="text-[11px] font-extrabold text-gray-400 tracking-widest">{VN_DAYS[i]}</p>
                        <div className={`w-7 h-7 flex items-center justify-center rounded-full mx-auto mt-0.5 text-sm font-bold transition-all`}
                          style={isToday ? { background: PRIMARY, color: "white" } : isSel ? { color: PRIMARY } : { color: "#374151" }}>
                          {d.getDate()}
                        </div>
                        <p className="text-[10px] text-gray-400 mt-0.5">{fmt2(d.getMonth()+1)}/{d.getFullYear().toString().slice(2)}</p>
                      </div>
                    );
                  })}
                </div>

                {/* Week rows: one per shift type */}
                {(Object.entries(SHIFT_CFG) as [ShiftType, (typeof SHIFT_CFG)[ShiftType]][]).map(([shiftKey, cfg]) => (
                  <div key={shiftKey} className="grid border-b border-gray-50 last:border-b-0"
                    style={{ gridTemplateColumns: "80px repeat(7, 1fr)" }}>
                    {/* Shift label */}
                    <div className="flex flex-col items-center justify-center py-3 px-2 border-r border-gray-50">
                      <span className="w-2 h-2 rounded-full mb-1" style={{ background: cfg.color }} />
                      <p className="text-[11px] font-bold" style={{ color: cfg.color }}>{cfg.label}</p>
                      <p className="text-[9px] text-gray-400 text-center leading-tight mt-0.5">{cfg.time.replace(" – ", "\n")}</p>
                    </div>

                    {/* Day cells */}
                    {weekDays.map((d, di) => {
                      const ds       = toDateStr(d);
                      const isSel    = ds === selectedStr && shiftKey === shiftFilter;
                      const isToday  = ds === todayStr;
                      const dayShifts = (shiftsByDate[ds] ?? []).filter(s => s.type === shiftKey);
                      const visible   = dayShifts.slice(0, 2);
                      const extra     = dayShifts.length - visible.length;

                      return (
                        <div key={di}
                          onClick={() => { setSelectedDate(new Date(d)); setShiftFilter(shiftKey); }}
                          className="min-h-[90px] p-1.5 border-r border-gray-50 last:border-r-0 cursor-pointer transition-colors hover:bg-gray-50/60"
                          style={isSel ? { background: `${cfg.color}12` } : isToday ? { background: `${PRIMARY}05` } : {}}>
                          {visible.map(s => (
                            <div key={s.id} className="mb-1 px-2 py-1 rounded-lg text-[11px] font-semibold truncate flex items-center gap-1"
                              style={{ background: s.avatarColor + "18", color: s.avatarColor }}>
                              <span className="w-4 h-4 rounded-full flex items-center justify-center text-white text-[9px] font-bold shrink-0"
                                style={{ background: s.avatarColor, fontSize: "9px" }}>
                                {s.avatarLetter}
                              </span>
                              <span className="truncate">{s.staffName.replace("BS. ","").replace("Yt. ","")}</span>
                            </div>
                          ))}
                          {extra > 0 && (
                            <div className="px-2 py-0.5 rounded-lg text-[10px] font-bold text-gray-400 bg-gray-100">
                              +{extra} khác
                            </div>
                          )}
                          {dayShifts.length === 0 && (
                            <button onClick={e => { e.stopPropagation(); setSelectedDate(new Date(d)); setShiftFilter(shiftKey); setShowAddModal(true); }}
                              className="w-full h-full min-h-[60px] flex items-center justify-center rounded-lg border border-dashed transition-all opacity-0 hover:opacity-100 group-hover:opacity-60"
                              style={{ borderColor: `${cfg.color}40`, color: cfg.color }}>
                              <Plus size={14} />
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Legend */}
          <div className="flex items-center gap-5 px-5 py-3 border-t border-gray-100 bg-gray-50/30 flex-wrap">
            {(Object.entries(SHIFT_CFG) as [ShiftType, (typeof SHIFT_CFG)[ShiftType]][]).map(([key, cfg]) => (
              <div key={key} className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: cfg.color }} />
                <span className="text-xs text-gray-500">Ca {cfg.label} · {cfg.time}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ── Detail panel ── */}
        <motion.div initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.16 }}
          className="w-[280px] shrink-0 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100"
            style={{ background: `linear-gradient(135deg, ${PRIMARY}08, transparent)` }}>
            <h3 className="font-bold text-gray-800" style={{ fontFamily: "Lora, serif" }}>Ca làm việc</h3>
            <p className="text-xs mt-0.5 font-semibold" style={{ color: PRIMARY }}>
              {formatSelected()}
              <span className="mx-1.5 text-gray-300">•</span>
              <span style={{ color: SHIFT_CFG[shiftFilter].color }}>Ca {SHIFT_CFG[shiftFilter].label}</span>
            </p>
          </div>

          <div className="p-4 space-y-3">
            <AnimatePresence mode="popLayout">
              {selectedShifts.map((s, i) => {
                const full = s.booked >= s.capacity;
                return (
                  <motion.div key={s.id}
                    initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }} transition={{ delay: i * 0.06 }}
                    className="border border-gray-100 rounded-xl p-3 hover:shadow-sm transition-all">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0"
                          style={{ background: s.avatarColor }}>
                          {s.avatarLetter}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-gray-800 leading-tight">{s.staffName}</p>
                          <p className="text-[11px] font-semibold" style={{ color: SPEC_COLORS[s.specialty] ?? PRIMARY }}>
                            {s.specialty}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-0.5">
                        <button className="w-6 h-6 rounded-lg flex items-center justify-center text-gray-300 transition-all"
                          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = `${PRIMARY}12`; (e.currentTarget as HTMLElement).style.color = PRIMARY; }}
                          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = ""; (e.currentTarget as HTMLElement).style.color = ""; }}>
                          <Pencil size={11} />
                        </button>
                        <button className="w-6 h-6 rounded-lg flex items-center justify-center text-gray-300 transition-all"
                          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "#FEE2E2"; (e.currentTarget as HTMLElement).style.color = "#DC2626"; }}
                          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = ""; (e.currentTarget as HTMLElement).style.color = ""; }}>
                          <Trash2 size={11} />
                        </button>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5 text-xs text-gray-500">
                        <Clock size={11} className="text-gray-400" /> {SHIFT_CFG[s.type].time}
                      </div>
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded-full"
                        style={full ? { background: "#FEE2E2", color: "#DC2626" } : { background: `${PRIMARY}12`, color: PRIMARY }}>
                        {s.booked}/{s.capacity}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
              {selectedShifts.length === 0 && (
                <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="py-8 text-center">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-3"
                    style={{ background: `${PRIMARY}10` }}>
                    <CalendarClock size={22} style={{ color: PRIMARY, opacity: 0.5 }} />
                  </div>
                  <p className="text-sm text-gray-400">Chưa có ca {SHIFT_CFG[shiftFilter].label.toLowerCase()} ngày này</p>
                </motion.div>
              )}
            </AnimatePresence>

            <button onClick={() => setShowAddModal(true)}
              className="w-full py-2.5 rounded-xl text-sm font-semibold border-2 border-dashed flex items-center justify-center gap-1.5 transition-all"
              style={{ borderColor: `${PRIMARY}35`, color: PRIMARY }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = `${PRIMARY}08`; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "transparent"; }}>
              <Plus size={14} /> Thêm bác sĩ ca này
            </button>
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {showAddModal && (
          <AddShiftModal
            onClose={() => setShowAddModal(false)}
            defaultDate={selectedStr}
            existingShifts={shifts}
            onSubmit={s => setShifts(prev => [...prev, s])}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

// ── Care Circle CRM data ─────────────────────────────────────────────────────
const FAMILY_PATIENTS = [
  { id: "FP001", name: "Nguyễn Gia Đình",   badge: true,  lastVisit: "10/04/2026", phone: "0901 111 222", members: 4, specialty: "Gia đình", chatbot: true },
  { id: "FP002", name: "Trần Thị Hương",    badge: true,  lastVisit: "15/03/2026", phone: "0912 333 444", members: 3, specialty: "Gia đình", chatbot: true },
  { id: "FP003", name: "Lê Văn Phong",      badge: false, lastVisit: "20/05/2026", phone: "0923 555 666", members: 2, specialty: "Nội khoa", chatbot: false },
  { id: "FP004", name: "Phạm Minh Tâm",     badge: true,  lastVisit: "01/05/2026", phone: "0934 777 888", members: 5, specialty: "Gia đình", chatbot: true },
  { id: "FP005", name: "Hoàng Thị Lan",     badge: false, lastVisit: "25/04/2026", phone: "0945 999 000", members: 1, specialty: "Tim mạch", chatbot: false },
  { id: "FP006", name: "Vũ Đức Minh",       badge: true,  lastVisit: "05/04/2026", phone: "0956 123 456", members: 3, specialty: "Gia đình", chatbot: true },
];

const CAMPAIGN_TEMPLATES = [
  { id: "T1", name: "Nhắc tiêm chủng",      icon: "💉", desc: "Gửi nhắc lịch tiêm vaccine định kỳ cho trẻ em trong gia đình", color: "#7C3AED" },
  { id: "T2", name: "Khám sức khỏe định kỳ", icon: "🩺", desc: "Nhắc lịch khám tổng quát hàng năm cho tất cả thành viên", color: PRIMARY },
  { id: "T3", name: "Chương trình ưu đãi",  icon: "🎁", desc: "Thông báo gói khám gia đình giảm giá 20% trong tháng 6", color: "#D97706" },
  { id: "T4", name: "Tư vấn dinh dưỡng",   icon: "🥗", desc: "Mời tham gia hội thảo dinh dưỡng miễn phí cho hội viên Family Badge", color: "#16A34A" },
];

// ── Care Circle CRM page ─────────────────────────────────────────────────────
function CareCirclePage() {
  const [familyOnly, setFamilyOnly]     = useState(true);
  const [selected, setSelected]         = useState<Set<string>>(new Set());
  const [sentCampaign, setSentCampaign] = useState<string | null>(null);
  const [sentCount, setSentCount]       = useState(0);
  const [activeTpl, setActiveTpl]       = useState<string | null>(null);
  const [customMsg, setCustomMsg]       = useState("");

  const displayed = familyOnly
    ? FAMILY_PATIENTS.filter(p => p.badge)
    : FAMILY_PATIENTS;

  const toggleSelect = (id: string) => setSelected(prev => {
    const n = new Set(prev);
    n.has(id) ? n.delete(id) : n.add(id);
    return n;
  });
  const selectAll = () => {
    if (selected.size === displayed.length) setSelected(new Set());
    else setSelected(new Set(displayed.map(p => p.id)));
  };

  const handleSend = () => {
    const tpl = CAMPAIGN_TEMPLATES.find(t => t.id === activeTpl);
    if (!tpl) return;
    const targets = selected.size > 0 ? selected.size : displayed.filter(p => p.chatbot).length;
    setSentCampaign(tpl.name);
    setSentCount(targets);
    setTimeout(() => setSentCampaign(null), 3500);
    setSelected(new Set());
    setActiveTpl(null);
  };

  const chatbotReady = displayed.filter(p => p.chatbot && (selected.size === 0 || selected.has(p.id)));

  return (
    <div className="p-6 space-y-5 max-w-[1400px]">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
        className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "Lora, serif" }}>
            Vòng tròn chăm sóc gia đình
          </h1>
          <p className="text-sm text-gray-500 mt-0.5">Gắn kết người dùng dài hạn qua chiến dịch tự động & huy hiệu Family Badge</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold px-3 py-1.5 rounded-full flex items-center gap-1.5"
            style={{ background: `${PRIMARY}15`, color: PRIMARY }}>
            <Heart size={12} fill={PRIMARY} /> {FAMILY_PATIENTS.filter(p => p.badge).length} hội viên Family Badge
          </span>
        </div>
      </motion.div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label: "Tổng hội viên Family Badge", value: FAMILY_PATIENTS.filter(p => p.badge).length, icon: Heart, color: "#C85A32", bg: "#FFF5F0" },
          { label: "Kết nối Chatbot AI",          value: FAMILY_PATIENTS.filter(p => p.chatbot).length, icon: MessageCircle, color: PRIMARY, bg: `${PRIMARY}12` },
          { label: "Chiến dịch đã gửi tháng này", value: 8, icon: Send, color: "#7C3AED", bg: "#EEF2FF" },
        ].map((s, i) => {
          const Icon = s.icon;
          return (
            <motion.div key={s.label}
              initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
              className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm flex items-center gap-4 hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0" style={{ background: s.bg }}>
                <Icon size={22} style={{ color: s.color }} />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-0.5">{s.label}</p>
                <p className="text-3xl font-extrabold" style={{ color: s.color }}>{s.value}</p>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-5 gap-5 items-start">

        {/* Patient list */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18 }}
          className="xl:col-span-3 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
            <h3 className="font-bold text-gray-800" style={{ fontFamily: "Lora, serif" }}>Danh sách bệnh nhân</h3>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setFamilyOnly(v => !v)}
                className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-xl border transition-all"
                style={familyOnly
                  ? { background: `${PRIMARY}15`, borderColor: `${PRIMARY}40`, color: PRIMARY }
                  : { background: "white", borderColor: "#E5E7EB", color: "#6B7280" }}>
                <Heart size={11} fill={familyOnly ? PRIMARY : "none"} /> Family Badge
              </button>
              {selected.size > 0 && (
                <span className="text-xs font-semibold px-2 py-1 rounded-full text-white" style={{ background: ACCENT }}>
                  {selected.size} đã chọn
                </span>
              )}
            </div>
          </div>

          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50/50">
                <th className="pl-5 pr-3 py-3 w-10">
                  <input type="checkbox"
                    checked={displayed.length > 0 && selected.size === displayed.length}
                    onChange={selectAll}
                    className="w-4 h-4 rounded accent-[#16594A] cursor-pointer" />
                </th>
                {["Bệnh nhân", "Huy hiệu", "Kết nối AI", "Lần cuối khám", "Thành viên"].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-[11px] font-bold text-gray-400 tracking-wide whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {displayed.map(p => (
                <tr key={p.id}
                  className={`transition-colors hover:bg-[#F9F6F0] ${selected.has(p.id) ? "bg-[#F9F6F0]" : ""}`}>
                  <td className="pl-5 pr-3 py-3">
                    <input type="checkbox" checked={selected.has(p.id)} onChange={() => toggleSelect(p.id)}
                      className="w-4 h-4 rounded accent-[#16594A] cursor-pointer" />
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-sm font-semibold text-gray-800">{p.name}</p>
                    <p className="text-[11px] text-gray-400">{p.phone}</p>
                  </td>
                  <td className="px-4 py-3">
                    {p.badge ? (
                      <span className="inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full"
                        style={{ background: "#FFF5F0", color: ACCENT }}>
                        <Heart size={10} fill={ACCENT} /> Family
                      </span>
                    ) : (
                      <span className="text-xs text-gray-400">—</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    {p.chatbot ? (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full"
                        style={{ background: `${PRIMARY}12`, color: PRIMARY }}>
                        <MessageCircle size={10} /> Kết nối
                      </span>
                    ) : (
                      <span className="text-xs text-gray-400">Chưa liên kết</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-sm text-gray-600">{p.lastVisit}</p>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-sm font-semibold" style={{ color: PRIMARY }}>{p.members} người</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        {/* Campaign builder */}
        <motion.div initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.24 }}
          className="xl:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100"
            style={{ background: `linear-gradient(135deg, ${PRIMARY}08, transparent)` }}>
            <h3 className="font-bold text-gray-800" style={{ fontFamily: "Lora, serif" }}>Tạo chiến dịch tin nhắn</h3>
            <p className="text-xs text-gray-400 mt-0.5">Gửi tự động qua Chatbot AI bệnh nhân</p>
          </div>

          <div className="p-5 space-y-4">
            {/* Template selection */}
            <div>
              <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">Chọn mẫu chiến dịch</p>
              <div className="space-y-2">
                {CAMPAIGN_TEMPLATES.map(tpl => (
                  <button key={tpl.id}
                    onClick={() => setActiveTpl(activeTpl === tpl.id ? null : tpl.id)}
                    className="w-full text-left flex items-start gap-3 px-4 py-3 rounded-xl border-2 transition-all"
                    style={activeTpl === tpl.id
                      ? { borderColor: tpl.color, background: tpl.color + "10" }
                      : { borderColor: "#E5E7EB", background: "white" }}>
                    <span className="text-lg leading-none shrink-0 mt-0.5">{tpl.icon}</span>
                    <div>
                      <p className="text-sm font-bold" style={{ color: activeTpl === tpl.id ? tpl.color : "#374151" }}>
                        {tpl.name}
                      </p>
                      <p className="text-xs text-gray-500 mt-0.5 leading-snug">{tpl.desc}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Custom message */}
            <div>
              <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">Ghi chú thêm (tuỳ chọn)</p>
              <textarea value={customMsg} onChange={e => setCustomMsg(e.target.value)} rows={2}
                placeholder="Thêm thông điệp cá nhân hoá..."
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none resize-none transition-all focus:border-[#16594A]/60"
              />
            </div>

            {/* Target info */}
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl" style={{ background: `${PRIMARY}08` }}>
              <Users size={13} style={{ color: PRIMARY }} />
              <p className="text-xs text-gray-600">
                Gửi đến: <span className="font-semibold" style={{ color: PRIMARY }}>
                  {selected.size > 0
                    ? `${chatbotReady.length} / ${selected.size} người đã chọn (có Chatbot AI)`
                    : `${displayed.filter(p => p.chatbot).length} hội viên kết nối Chatbot`}
                </span>
              </p>
            </div>

            {/* Send button */}
            <button
              onClick={handleSend}
              disabled={!activeTpl}
              className="w-full py-3 rounded-xl text-sm font-bold text-white flex items-center justify-center gap-2 transition-all disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-90"
              style={{ background: activeTpl ? PRIMARY : "#9CA3AF" }}>
              <Send size={15} /> Gửi chiến dịch 1-Click
            </button>
          </div>
        </motion.div>
      </div>

      {/* Success toast */}
      <AnimatePresence>
        {sentCampaign && (
          <motion.div
            initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 60, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 28 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-5 py-3.5 rounded-2xl shadow-2xl text-white"
            style={{ background: PRIMARY }}>
            <CheckCircle2 size={18} />
            <span className="text-sm font-semibold">
              Đã gửi chiến dịch "{sentCampaign}" đến <span className="font-extrabold">{sentCount}</span> bệnh nhân qua Chatbot AI!
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── Settings toggle row (module-level so ref is stable) ───────────────────────
function MgrToggleRow({ label, sub, checked, onToggle }: { label: string; sub?: string; checked: boolean; onToggle: () => void }) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
      <div>
        <p className="text-sm font-semibold text-gray-700">{label}</p>
        {sub && <p className="text-xs text-gray-400 mt-0.5">{sub}</p>}
      </div>
      <button
        onClick={onToggle}
        className="relative w-10 h-6 rounded-full transition-colors shrink-0 overflow-hidden focus:outline-none"
        style={{ background: checked ? PRIMARY : "#D1D5DB" }}
        aria-checked={checked} role="switch"
      >
        <span className="absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-transform"
          style={{ transform: checked ? "translateX(16px)" : "translateX(0)" }} />
      </button>
    </div>
  );
}

// ── Shared helper ─────────────────────────────────────────────────────────────
function useClickOutsideMgr(ref: React.RefObject<HTMLElement | null>, handler: () => void) {
  useEffect(() => {
    const listener = (e: MouseEvent) => {
      if (!ref.current || ref.current.contains(e.target as Node)) return;
      handler();
    };
    document.addEventListener("mousedown", listener);
    return () => document.removeEventListener("mousedown", listener);
  }, [ref, handler]);
}

// ── Manager notification data ─────────────────────────────────────────────────
const MGR_NOTIFS_INIT = [
  { id: "n1", type: "error",   icon: "pkg",     title: "Vật tư nguy cấp",           body: "Cồn sát khuẩn 70°: còn 5/20 lít",             time: "10 phút trước", read: false },
  { id: "n2", type: "warning", icon: "pkg",     title: "Vật tư sắp hết",            body: "Khẩu trang N95: còn 15/50 hộp",               time: "30 phút trước", read: false },
  { id: "n3", type: "info",    icon: "msg",     title: "3 phản hồi mới chờ xử lý",  body: "Nguyễn Văn A, Trần Thị F, Đặng Quốc N...",   time: "1 giờ trước",   read: false },
  { id: "n4", type: "success", icon: "cal",     title: "Lịch họp hôm nay",          body: "Họp giao ban nội bộ lúc 14:00 – P.họp T2",    time: "2 giờ trước",   read: true  },
  { id: "n5", type: "info",    icon: "user",    title: "Nhân sự mới được thêm",     body: "BS. Nguyễn Thị Lan – Khoa Nội tổng hợp",      time: "Hôm qua",       read: true  },
];

// ── Notif icon config (module-level, static) ──────────────────────────────────
const NOTIF_ICON_CFG: Record<string, { color: string; bg: string; iconName: "pkg" | "msg" | "cal" | "user" }> = {
  pkg:  { color: "#DC2626", bg: "#FEF2F2",       iconName: "pkg"  },
  msg:  { color: "#D97706", bg: "#FFF7ED",       iconName: "msg"  },
  cal:  { color: PRIMARY,   bg: `${PRIMARY}15`,  iconName: "cal"  },
  user: { color: "#4F46E5", bg: "#EEF2FF",       iconName: "user" },
};

function NotifIcon({ name }: { name: string }) {
  if (name === "pkg")  return <Package     size={14} />;
  if (name === "msg")  return <MessageSquare size={14} />;
  if (name === "cal")  return <Calendar    size={14} />;
  return <Users size={14} />;
}

// ── Manager notification panel ────────────────────────────────────────────────
function MgrNotifPanel({ onClose }: { onClose: () => void }) {
  const [notifs, setNotifs] = useState(MGR_NOTIFS_INIT);

  const markAllRead = () => setNotifs(prev => prev.map(n => ({ ...n, read: true })));
  const dismiss     = (id: string) => setNotifs(prev => prev.filter(n => n.id !== id));
  const markRead    = (id: string) => setNotifs(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  const unreadCount = notifs.filter(n => !n.read).length;

  return (
    <motion.div
      initial={{ opacity: 0, y: -8, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -8, scale: 0.97 }}
      transition={{ duration: 0.15 }}
      className="absolute right-0 top-full mt-2 w-80 bg-white rounded-2xl border border-gray-200 shadow-2xl z-50 overflow-hidden"
    >
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100"
        style={{ background: `linear-gradient(135deg, ${PRIMARY}10, transparent)` }}>
        <div className="flex items-center gap-2">
          <Bell size={15} style={{ color: PRIMARY }} />
          <span className="font-bold text-gray-800" style={{ fontFamily: "Lora, serif" }}>Thông báo</span>
          {unreadCount > 0 && (
            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full text-white" style={{ background: ACCENT }}>
              {unreadCount}
            </span>
          )}
        </div>
        {unreadCount > 0 && (
          <button onClick={markAllRead} className="text-xs font-semibold hover:underline" style={{ color: PRIMARY }}>
            Đọc tất cả
          </button>
        )}
      </div>

      <div className="max-h-72 overflow-y-auto divide-y divide-gray-50">
        {notifs.length === 0 ? (
          <p className="text-sm text-gray-400 text-center py-10">Không có thông báo nào</p>
        ) : notifs.map(n => {
          const cfg = NOTIF_ICON_CFG[n.icon] ?? NOTIF_ICON_CFG["msg"];
          return (
            <div key={n.id} onClick={() => markRead(n.id)}
              className={`flex items-start gap-3 px-4 py-3 cursor-pointer transition-colors hover:bg-gray-50 ${!n.read ? "bg-blue-50/30" : ""}`}>
              <div className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5"
                style={{ background: cfg.bg, color: cfg.color }}>
                <NotifIcon name={cfg.iconName} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-1">
                  <p className={`text-sm leading-tight ${n.read ? "text-gray-700" : "font-semibold text-gray-900"}`}>{n.title}</p>
                  {!n.read && <span className="w-2 h-2 rounded-full shrink-0 mt-1" style={{ background: PRIMARY }} />}
                </div>
                <p className="text-xs text-gray-500 mt-0.5 leading-snug truncate">{n.body}</p>
                <p className="text-[10px] text-gray-400 mt-1">{n.time}</p>
              </div>
              <button onClick={e => { e.stopPropagation(); dismiss(n.id); }}
                className="text-gray-300 hover:text-gray-500 transition-colors shrink-0 mt-0.5">
                <X size={13} />
              </button>
            </div>
          );
        })}
      </div>

      <div className="border-t border-gray-100 px-4 py-2.5 text-center">
        <button className="text-xs font-semibold hover:underline" style={{ color: PRIMARY }}>
          Xem tất cả hoạt động
        </button>
      </div>
    </motion.div>
  );
}

// ── Manager settings modal ─────────────────────────────────────────────────────
function MgrSettingsModal({ onClose }: { onClose: () => void }) {
  const [tab, setTab]   = useState<"notif" | "display" | "system">("notif");
  const [notifToggles, setNotifToggles] = useState({
    stockAlert:     true,
    feedbackAlert:  true,
    scheduleRemind: true,
    systemNotif:    false,
    emailDigest:    true,
  });
  const [displaySettings, setDisplaySettings] = useState({
    compactMode:   false,
    showAvatars:   true,
    animationsOn:  true,
    language:      "vi",
  });
  const [saved, setSaved] = useState(false);

  const toggleNotif = (key: keyof typeof notifToggles) =>
    setNotifToggles(p => ({ ...p, [key]: !p[key] }));

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => { setSaved(false); onClose(); }, 1000);
  };

  const TABS = [
    { id: "notif",   label: "Thông báo" },
    { id: "display", label: "Giao diện" },
    { id: "system",  label: "Hệ thống" },
  ] as const;

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.45)" }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100"
          style={{ background: `linear-gradient(135deg, ${PRIMARY}10, transparent)` }}>
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: `${PRIMARY}20` }}>
              <Settings size={15} style={{ color: PRIMARY }} />
            </div>
            <div>
              <h3 className="font-bold text-gray-900" style={{ fontFamily: "Lora, serif" }}>Cài đặt hệ thống</h3>
              <p className="text-[11px] text-gray-400">Tùy chỉnh trải nghiệm quản lý</p>
            </div>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-xl flex items-center justify-center text-gray-400 hover:bg-gray-100 transition-colors">
            <X size={16} />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-100 px-6 gap-1 pt-2">
          {TABS.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              className="px-4 py-2 text-sm font-semibold rounded-t-lg transition-colors -mb-px"
              style={tab === t.id
                ? { color: PRIMARY, borderBottom: `2px solid ${PRIMARY}` }
                : { color: "#9CA3AF" }}>
              {t.label}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="px-6 py-5 max-h-80 overflow-y-auto">
          {tab === "notif" && (
            <div>
              <MgrToggleRow label="Cảnh báo vật tư sắp hết" sub="Thông báo khi tồn kho xuống dưới ngưỡng" checked={notifToggles.stockAlert}     onToggle={() => toggleNotif("stockAlert")} />
              <MgrToggleRow label="Phản hồi khách hàng mới"  sub="Thông báo khi có feedback chờ xử lý"    checked={notifToggles.feedbackAlert}   onToggle={() => toggleNotif("feedbackAlert")} />
              <MgrToggleRow label="Nhắc nhở lịch trình"       sub="Nhắc 30 phút trước sự kiện"             checked={notifToggles.scheduleRemind}  onToggle={() => toggleNotif("scheduleRemind")} />
              <MgrToggleRow label="Thông báo hệ thống"         sub="Cập nhật phần mềm và bảo trì"          checked={notifToggles.systemNotif}     onToggle={() => toggleNotif("systemNotif")} />
              <MgrToggleRow label="Báo cáo qua email hàng ngày" sub="Tóm tắt hoạt động gửi vào 8:00 sáng" checked={notifToggles.emailDigest}     onToggle={() => toggleNotif("emailDigest")} />
            </div>
          )}

          {tab === "display" && (
            <div>
              <MgrToggleRow label="Chế độ gọn" sub="Thu nhỏ bảng dữ liệu để hiển thị nhiều hơn" checked={displaySettings.compactMode}  onToggle={() => setDisplaySettings(p => ({ ...p, compactMode: !p.compactMode }))} />
              <MgrToggleRow label="Hiển thị ảnh đại diện"    sub="Ảnh nhân sự trong bảng và danh sách"   checked={displaySettings.showAvatars}   onToggle={() => setDisplaySettings(p => ({ ...p, showAvatars: !p.showAvatars }))} />
              <MgrToggleRow label="Hiệu ứng chuyển trang"    sub="Bật/tắt animation khi điều hướng"      checked={displaySettings.animationsOn}  onToggle={() => setDisplaySettings(p => ({ ...p, animationsOn: !p.animationsOn }))} />
              <div className="py-3 border-b border-gray-50">
                <p className="text-sm font-semibold text-gray-700 mb-2">Ngôn ngữ</p>
                <div className="flex gap-2">
                  {[["vi", "Tiếng Việt"], ["en", "English"]].map(([code, label]) => (
                    <button key={code} onClick={() => setDisplaySettings(p => ({ ...p, language: code }))}
                      className="flex-1 py-2 rounded-xl border text-sm font-semibold transition-all"
                      style={displaySettings.language === code
                        ? { background: PRIMARY, borderColor: PRIMARY, color: "#fff" }
                        : { borderColor: "#E5E7EB", color: "#6B7280" }}>
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === "system" && (
            <div className="space-y-3">
              <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">Thông tin hệ thống</p>
                {[
                  ["Phiên bản phần mềm", "MedCare v2.0.1"],
                  ["Cơ sở dữ liệu",      "Kết nối ổn định"],
                  ["Sao lưu cuối",        "Hôm nay, 06:00"],
                  ["Giấy phép",           "Còn hạn đến 31/12/2026"],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between py-1.5 text-sm border-b border-gray-100 last:border-0">
                    <span className="text-gray-500">{k}</span>
                    <span className="font-semibold text-gray-800">{v}</span>
                  </div>
                ))}
              </div>
              <div className="bg-amber-50 rounded-xl p-4 border border-amber-100 text-sm text-amber-700">
                <p className="font-semibold mb-1">Lịch bảo trì sắp tới</p>
                <p className="text-xs leading-relaxed">Hệ thống sẽ bảo trì vào 02:00–04:00 ngày 28/05/2026. Vui lòng lưu công việc trước đó.</p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-gray-100 bg-gray-50">
          <button onClick={onClose} className="px-5 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-100 transition-colors">
            Hủy
          </button>
          <button onClick={handleSave}
            className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-all flex items-center gap-2"
            style={{ background: saved ? "#16A34A" : PRIMARY }}>
            {saved ? <><CheckCircle2 size={14} /> Đã lưu</> : "Lưu thay đổi"}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ── Search dropdown ───────────────────────────────────────────────────────────
function MgrSearchDropdown({ query, onNavigate, onClose }: { query: string; onNavigate: (section: string) => void; onClose: () => void }) {
  const q = query.toLowerCase().trim();

  const matchedStaff = q ? STAFF_LIST.filter(s =>
    s.name.toLowerCase().includes(q) || s.role.toLowerCase().includes(q) || s.specialty.toLowerCase().includes(q) || s.id.toLowerCase().includes(q)
  ).slice(0, 3) : [];

  const matchedPharmacy = q ? PHARMACY_LIST.filter(p =>
    p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
  ).slice(0, 4) : [];

  const matchedFeedback = q ? FEEDBACK_LIST.filter(f =>
    f.name.toLowerCase().includes(q) || f.specialty.toLowerCase().includes(q) || f.doctor.toLowerCase().includes(q)
  ).slice(0, 2) : [];

  const navShortcuts = q ? NAV.filter(n => n.label.toLowerCase().includes(q)).slice(0, 3) : [];

  const hasResults = matchedStaff.length > 0 || matchedPharmacy.length > 0 || matchedFeedback.length > 0 || navShortcuts.length > 0;

  const pharmStatusColor: Record<string, string> = {
    "Còn hàng": "#16A34A",
    "Sắp hết":  "#D97706",
    "Hết hàng": "#DC2626",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.13 }}
      className="absolute left-0 top-full mt-1.5 w-full bg-white rounded-2xl border border-gray-200 shadow-2xl z-50 overflow-hidden"
    >
      {!hasResults ? (
        <p className="text-sm text-gray-400 text-center py-6">Không tìm thấy kết quả cho "{query}"</p>
      ) : (
        <div className="max-h-96 overflow-y-auto py-2">
          {navShortcuts.length > 0 && (
            <div>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-4 py-1.5">Điều hướng nhanh</p>
              {navShortcuts.map(n => {
                const Icon = n.icon;
                return (
                  <button key={n.id} onClick={() => { onNavigate(n.id); onClose(); }}
                    className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 transition-colors text-left">
                    <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0" style={{ background: `${PRIMARY}15`, color: PRIMARY }}>
                      <Icon size={14} />
                    </div>
                    <span className="text-sm font-medium text-gray-700">{n.label}</span>
                  </button>
                );
              })}
            </div>
          )}

          {matchedPharmacy.length > 0 && (
            <div>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-4 py-1.5 mt-1">Dược & Kho vật tư</p>
              {matchedPharmacy.map(p => (
                <button key={p.id} onClick={() => { onNavigate("pharmacy"); onClose(); }}
                  className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 transition-colors text-left">
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: p.category === "Dược phẩm" ? `${PRIMARY}15` : "#EFF6FF", color: p.category === "Dược phẩm" ? PRIMARY : "#2563EB" }}>
                    {p.category === "Dược phẩm" ? <Package size={14} /> : <Activity size={14} />}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-gray-800 truncate">{p.name}</p>
                    <p className="text-xs text-gray-400 truncate">{p.category} · {p.qty} {p.unit} · {p.price}/đơn vị</p>
                  </div>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full shrink-0"
                    style={{ background: pharmStatusColor[p.status] + "18", color: pharmStatusColor[p.status] }}>
                    {p.status}
                  </span>
                </button>
              ))}
            </div>
          )}

          {matchedStaff.length > 0 && (
            <div>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-4 py-1.5 mt-1">Nhân sự</p>
              {matchedStaff.map(s => (
                <button key={s.id} onClick={() => { onNavigate("staff"); onClose(); }}
                  className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 transition-colors text-left">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-white text-xs font-bold"
                    style={{ background: PRIMARY }}>
                    {s.name.charAt(0)}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-gray-800 truncate">{s.name}</p>
                    <p className="text-xs text-gray-400 truncate">{s.role} · {s.specialty}</p>
                  </div>
                  <span className="text-[10px] font-medium text-gray-400 ml-auto shrink-0">{s.id}</span>
                </button>
              ))}
            </div>
          )}

          {matchedFeedback.length > 0 && (
            <div>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-4 py-1.5 mt-1">Phản hồi khách hàng</p>
              {matchedFeedback.map(f => (
                <button key={f.id} onClick={() => { onNavigate("feedback"); onClose(); }}
                  className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 transition-colors text-left">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-white text-xs font-bold"
                    style={{ background: f.avatarColor }}>
                    {f.avatarLetter}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-gray-800 truncate">{f.name}</p>
                    <p className="text-xs text-gray-400 truncate">{f.specialty} · {f.doctor}</p>
                  </div>
                  <div className="flex items-center gap-0.5 ml-auto shrink-0">
                    {[1,2,3,4,5].map(i => (
                      <Star key={i} size={9} fill={i <= f.stars ? "#FBBF24" : "none"} stroke={i <= f.stars ? "#FBBF24" : "#D1D5DB"} strokeWidth={1.5} />
                    ))}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </motion.div>
  );
}

// ── Main export ───────────────────────────────────────────────────────────────
export function ManagerDashboard({ onLogout, userName }: { onLogout: () => void; userName: string }) {
  const [section, setSection] = useState("overview");
  const [searchQuery, setSearchQuery] = useState("");
  const [notifOpen,   setNotifOpen]   = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [searchFocus,  setSearchFocus]  = useState(false);
  const notifBtnRef = useRef<HTMLDivElement>(null);
  const searchRef   = useRef<HTMLDivElement>(null);

  useClickOutsideMgr(searchRef, () => setSearchFocus(false));

  const currentNav = NAV.find(n => n.id === section);

  const renderContent = () => {
    if (section === "overview")  return <OverviewPage onNavigate={setSection} />;
    if (section === "staff")     return <StaffPage />;
    if (section === "revenue")   return <RevenuePage />;
    if (section === "pharmacy")  return <PharmacyPage />;
    if (section === "pricing")   return <PricingPage />;
    if (section === "feedback")  return <FeedbackPage />;
    if (section === "schedule")    return <SchedulePage />;
    if (section === "care-circle") return <CareCirclePage />;
    return <PlaceholderPage icon={currentNav?.icon ?? LayoutDashboard} title={currentNav?.label ?? section} />;
  };

  return (
    <div className="flex h-screen overflow-hidden font-sans" style={{ background: BG }}>

      {/* ── Sidebar ── */}
      <aside className="w-60 shrink-0 bg-white border-r border-gray-100 flex flex-col h-full shadow-sm">
        {/* Logo */}
        <button onClick={() => setSection("overview")}
          className="p-5 flex items-center gap-3 border-b border-gray-50 w-full text-left hover:bg-gray-50 transition-colors">
          <div className="p-2 rounded-lg" style={{ background: `${PRIMARY}1A` }}>
            <Stethoscope size={18} style={{ color: PRIMARY }} />
          </div>
          <div>
            <span className="font-bold text-lg tracking-tight" style={{ fontFamily: "Lora, serif", color: PRIMARY }}>
              MedCare
            </span>
            <p className="text-[10px] text-gray-400 leading-tight">Clinic Network Manager</p>
          </div>
        </button>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
          {NAV.map(({ id, icon: Icon, label }) => {
            const active = section === id;
            return (
              <button key={id} onClick={() => setSection(id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  active
                    ? "text-white shadow-sm"
                    : "text-gray-500 hover:text-[#16594A]"
                }`}
                style={active
                  ? { background: PRIMARY, boxShadow: `0 2px 8px ${PRIMARY}30` }
                  : {}}
                onMouseEnter={e => { if (!active) (e.currentTarget as HTMLElement).style.background = `${PRIMARY}0D`; }}
                onMouseLeave={e => { if (!active) (e.currentTarget as HTMLElement).style.background = ""; }}
              >
                <Icon size={16} className="shrink-0" />
                {label}
              </button>
            );
          })}
        </nav>

        {/* Bottom */}
        <div className="px-3 pb-4 pt-2 border-t border-gray-100">
          <p className="text-[10px] text-gray-400 text-center py-2">MedCare v2.0 · Quản lý phòng khám</p>
        </div>
      </aside>

      {/* ── Main ── */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Top bar */}
        <header className="bg-white border-b border-gray-100 px-6 py-3 flex items-center justify-between shrink-0 z-20 shadow-sm">
          {/* Search */}
          <div ref={searchRef} className="relative w-72">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              value={searchQuery}
              onChange={e => { setSearchQuery(e.target.value); setSearchFocus(true); }}
              onFocus={() => setSearchFocus(true)}
              placeholder="Tìm kiếm bác sĩ, bệnh nhân, mục..."
              className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-9 pr-4 py-2 text-sm outline-none transition-all placeholder:text-gray-400"
              onKeyDown={e => { if (e.key === "Escape") { setSearchFocus(false); setSearchQuery(""); } }}
              style={searchFocus && searchQuery ? { borderColor: `${PRIMARY}60`, boxShadow: `0 0 0 3px ${PRIMARY}12` } : {}}
            />
            <AnimatePresence>
              {searchFocus && searchQuery.trim() ? (
                <MgrSearchDropdown
                  key="search-dropdown"
                  query={searchQuery}
                  onNavigate={s => { setSection(s); setSearchQuery(""); setSearchFocus(false); }}
                  onClose={() => { setSearchFocus(false); setSearchQuery(""); }}
                />
              ) : null}
            </AnimatePresence>
          </div>

          <div className="flex items-center gap-1">
            {/* Bell */}
            <div ref={notifBtnRef} className="relative">
              <button onClick={() => setNotifOpen(o => !o)}
                className="relative w-9 h-9 flex items-center justify-center rounded-xl hover:bg-gray-100 transition-colors text-gray-500">
                <Bell size={17} />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full border border-white" style={{ background: ACCENT }} />
              </button>
              <AnimatePresence>
                {notifOpen ? <MgrNotifPanel key="notif-panel" onClose={() => setNotifOpen(false)} /> : null}
              </AnimatePresence>
            </div>

            {/* Settings */}
            <button onClick={() => setSettingsOpen(true)}
              className="w-9 h-9 flex items-center justify-center rounded-xl hover:bg-gray-100 transition-colors text-gray-500">
              <Settings size={17} />
            </button>

            <div className="w-px h-5 bg-gray-200 mx-2" />
            <UserDropdown userName={userName} onLogout={onLogout} />
          </div>
        </header>

        {/* Settings modal */}
        <AnimatePresence>
          {settingsOpen ? <MgrSettingsModal key="settings-modal" onClose={() => setSettingsOpen(false)} /> : null}
        </AnimatePresence>

        {/* Content */}
        <main className="flex-1 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={section}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.18 }}
              className="h-full"
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
