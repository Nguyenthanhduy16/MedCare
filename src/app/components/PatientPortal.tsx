import { useState, useRef } from "react";
import {
  Calendar, MessageCircle, Stethoscope, Search, Star,
  LogOut, Bell, Clock, MapPin, Phone, Heart, Activity,
  ChevronRight, CheckCircle, Lock,
  Bot, FileText, User, Video, Shield, CreditCard, Settings,
} from "lucide-react";
import { BookingPage } from "./BookingPage";
import { ProfilePage } from "./ProfilePage";
import { DoctorsPage } from "./DoctorsPage";
import { ClinicsPage } from "./ClinicsPage";
import { PricingPage } from "./PricingPage";
import {
  ChatbotWidget, DoctorChatWidget, FloatingChatButtons, PhoneCallOverlay,
  type DoctorInfo, type Conversation, type ConvMsg,
} from "./ChatWidgets";

// ── Mock Data ─────────────────────────────────────────────────────────────────

const UPCOMING_APPT = {
  type: "Khám tổng quát",
  doctor: "BS. Trần Trọng Tú",
  time: "08:00 – 09:30",
  room: "Phòng 204",
  date: "Thứ Sáu, 22/05/2026",
};

// Simple sparkline points for heart rate
const HEART_POINTS = [68, 72, 70, 75, 69, 71, 72];
const WEIGHT_VALS = [61.0, 62.5, 63.0, 62.5, 63.5, 63.5, 63.5];

function HeartRateChart() {
  const w = 200, h = 56;
  const min = 60, max = 85;
  const pts = HEART_POINTS.map((v, i) => {
    const x = (i / (HEART_POINTS.length - 1)) * w;
    const y = h - ((v - min) / (max - min)) * h;
    return `${x},${y}`;
  }).join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-14">
      <polyline points={pts} fill="none" stroke="#16594A" strokeWidth="2" strokeLinejoin="round" />
      {HEART_POINTS.map((v, i) => {
        const x = (i / (HEART_POINTS.length - 1)) * w;
        const y = h - ((v - min) / (max - min)) * h;
        return i === HEART_POINTS.length - 1
          ? <circle key={i} cx={x} cy={y} r="3" fill="#16594A" />
          : null;
      })}
    </svg>
  );
}

function WeightChart() {
  const w = 200, h = 56;
  const min = 58, max = 66;
  const barW = (w / WEIGHT_VALS.length) * 0.6;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-14">
      {WEIGHT_VALS.map((v, i) => {
        const x = (i / WEIGHT_VALS.length) * w + (w / WEIGHT_VALS.length) * 0.2;
        const barH = ((v - min) / (max - min)) * h * 0.9 + h * 0.1;
        const y = h - barH;
        const isLast = i === WEIGHT_VALS.length - 1;
        return (
          <rect key={i} x={x} y={y} width={barW} height={barH}
            fill={isLast ? "#C85A32" : "#F2C4AE"} rx="2" />
        );
      })}
    </svg>
  );
}

// ── Navigation ─────────────────────────────────────────────────────────────────

function UserMenu({ userName, onLogout, onGoProfile, onGoBooking }: {
  userName: string; onLogout: () => void; onGoProfile: () => void; onGoBooking: () => void;
}) {
  const [open, setOpen] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const show = () => { if (timerRef.current) clearTimeout(timerRef.current); setOpen(true); };
  const hide = () => { timerRef.current = setTimeout(() => setOpen(false), 150); };

  const menuItems = [
    { icon: User,        label: "Thông tin cá nhân", onClick: () => { onGoProfile(); setOpen(false); } },
    { icon: Calendar,    label: "Lịch khám của tôi",  onClick: () => { setOpen(false); } },
    { icon: MessageCircle, label: "Tư vấn của tôi",  onClick: () => { setOpen(false); } },
    { icon: Shield,      label: "Tài khoản & Bảo mật", onClick: () => { onGoProfile(); setOpen(false); } },
    { icon: Settings,    label: "Cài đặt",            onClick: () => { setOpen(false); } },
  ];

  return (
    <div className="relative" onMouseEnter={show} onMouseLeave={hide}>
      <button
        className="flex items-center gap-2 px-2 py-1.5 rounded-xl hover:bg-gray-100 transition-colors"
        onClick={() => setOpen(!open)}
      >
        <div className="w-8 h-8 rounded-full bg-[#16594A]/15 flex items-center justify-center overflow-hidden">
          <img
            src="https://api.dicebear.com/7.x/notionists/svg?seed=patient&backgroundColor=e8f5e9"
            alt={userName}
            className="w-full h-full object-cover"
            onError={e => { (e.target as HTMLImageElement).style.display = "none"; }}
          />
        </div>
        <span className="text-sm font-medium text-gray-700 max-w-[100px] truncate">{userName}</span>
        <svg className={`w-3.5 h-3.5 text-gray-400 transition-transform ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-1.5 w-56 bg-white rounded-2xl border border-gray-200 shadow-xl z-50 overflow-hidden"
          onMouseEnter={show} onMouseLeave={hide}>
          {/* User info header */}
          <div className="px-4 py-3.5 border-b border-gray-100 bg-gray-50">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#16594A]/15 flex items-center justify-center overflow-hidden shrink-0">
                <img
                  src="https://api.dicebear.com/7.x/notionists/svg?seed=patient&backgroundColor=e8f5e9"
                  alt={userName}
                  className="w-full h-full object-cover"
                  onError={e => { (e.target as HTMLImageElement).style.display = "none"; }}
                />
              </div>
              <div className="min-w-0">
                <div className="text-sm font-semibold text-gray-900 truncate">{userName}</div>
                <span className="text-[10px] bg-[#16594A]/10 text-[#16594A] px-2 py-0.5 rounded-full font-medium">Bệnh nhân</span>
              </div>
            </div>
          </div>

          {/* Menu items */}
          <div className="py-1">
            {menuItems.map(item => {
              const Icon = item.icon;
              return (
                <button key={item.label} onClick={item.onClick}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors">
                  <Icon size={15} className="text-gray-400" />
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Logout */}
          <div className="border-t border-gray-100 py-1">
            <button onClick={() => { onLogout(); setOpen(false); }}
              className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors">
              <LogOut size={15} />
              Đăng xuất
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function NavBar({ userName, onLogout, activePage, onGoHome, onGoBooking, onGoProfile, onGoDoctors, onGoClinics, onGoPricing, onOpenBot, onOpenDoctor, unreadDoctor }: {
  userName: string; onLogout: () => void; activePage: string;
  onGoHome: () => void; onGoBooking: () => void; onGoProfile: () => void; onGoDoctors: () => void; onGoClinics: () => void; onGoPricing: () => void;
  onOpenBot: () => void; onOpenDoctor: () => void; unreadDoctor: number;
}) {
  const links = [
    { id: "home",     label: "Trang chủ",  action: onGoHome },
    { id: "services", label: "Dịch vụ",    action: onGoBooking },
    { id: "doctors",  label: "Bác sĩ",     action: onGoDoctors },
    { id: "clinics",  label: "Cơ sở",      action: onGoClinics },
    { id: "pricing",  label: "Bảng giá",   action: onGoPricing },
  ];
  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-6 flex items-center h-14 gap-6">
        <button onClick={onGoHome} className="font-bold text-lg text-[#16594A] shrink-0 hover:opacity-80 transition-opacity" style={{ fontFamily: "Lora, serif" }}>MedCare</button>
        <nav className="flex items-center gap-1 flex-1">
          {links.map(l => {
            const isActive =
              activePage === "booking"  ? l.id === "services" :
              activePage === "doctors"  ? l.id === "doctors"  :
              activePage === "clinics"  ? l.id === "clinics"  :
              activePage === "pricing"  ? l.id === "pricing"  :
              activePage === "profile"  ? l.id === "none"     :
              l.id === "home";
            return (
              <button key={l.id}
                onClick={l.action}
                className={`px-3 py-1.5 rounded-lg text-sm transition-colors font-medium ${
                  isActive ? "text-[#16594A] bg-[#16594A]/8" : "text-gray-500 hover:text-gray-800"
                }`}>
                {l.label}
              </button>
            );
          })}
        </nav>

        {/* Right icons group */}
        <div className="flex items-center gap-1 shrink-0">
          {/* Bell */}
          <button className="relative w-9 h-9 flex items-center justify-center hover:bg-gray-100 rounded-xl transition-colors" title="Thông báo">
            <Bell size={18} className="text-gray-500" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white" />
          </button>

          {/* Chat / messages */}
          <button onClick={onOpenDoctor}
            className="relative w-9 h-9 flex items-center justify-center hover:bg-gray-100 rounded-xl transition-colors" title="Tin nhắn bác sĩ">
            <MessageCircle size={18} className="text-gray-500" />
            {unreadDoctor > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#C85A32] rounded-full border border-white" />
            )}
          </button>

          {/* AI bot */}
          <button onClick={onOpenBot}
            className="w-9 h-9 flex items-center justify-center hover:bg-[#16594A]/10 rounded-xl transition-colors" title="Trợ lý AI">
            <Bot size={18} className="text-[#16594A]" />
          </button>

          {/* Person / profile */}
          <button onClick={onGoProfile}
            className="w-9 h-9 flex items-center justify-center hover:bg-gray-100 rounded-xl transition-colors" title="Hồ sơ">
            <User size={18} className="text-gray-500" />
          </button>

          <div className="w-px h-5 bg-gray-200 mx-1" />

          <UserMenu
            userName={userName}
            onLogout={onLogout}
            onGoProfile={onGoProfile}
            onGoBooking={onGoBooking}
          />

          <button onClick={onGoBooking}
            className="ml-2 bg-[#C85A32] text-white px-4 py-1.5 rounded-lg text-sm font-semibold hover:bg-[#A84820] transition-colors whitespace-nowrap">
            Đặt lịch khám
          </button>
        </div>
      </div>
    </header>
  );
}

// ── Footer ─────────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="bg-[#1C3328] text-white/80">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
          <div className="md:col-span-1">
            <div className="text-white font-bold text-xl mb-3" style={{ fontFamily: "Lora, serif" }}>MedCare</div>
            <p className="text-sm leading-relaxed mb-4">Chuỗi phòng khám gia đình hàng đầu TP.HCM — kết hợp công nghệ AI và đội ngũ bác sĩ chuyên nghiệp.</p>
            <div className="flex items-center gap-2 text-xs">
              <Lock className="w-3.5 h-3.5" />
              <span>Dữ liệu sức khỏe được bảo mật và mã hóa</span>
            </div>
          </div>
          <div>
            <div className="font-semibold text-white mb-4">Dịch vụ</div>
            <ul className="space-y-2.5 text-sm">
              {["Nội khoa tổng quát", "Tim mạch", "Nhi khoa", "Xét nghiệm", "Tiêm chủng"].map(s => (
                <li key={s}><a href="#" className="hover:text-white transition-colors">{s}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <div className="font-semibold text-white mb-4">Thông tin</div>
            <ul className="space-y-2.5 text-sm">
              {["Về MedCare", "Đội ngũ bác sĩ", "Cơ sở phòng khám", "Bảng giá", "Câu hỏi thường gặp"].map(s => (
                <li key={s}><a href="#" className="hover:text-white transition-colors">{s}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <div className="font-semibold text-white mb-4">Liên hệ</div>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-2"><Phone className="w-4 h-4" /> 1800 6789 (miễn phí)</div>
              <div className="flex items-center gap-2"><Clock className="w-4 h-4" /> 07:00 – 21:00 hàng ngày</div>
              <div className="flex items-center gap-2"><MapPin className="w-4 h-4" /> 4 cơ sở tại TP.HCM</div>
            </div>
            <div className="mt-5 pt-5 border-t border-white/10">
              <div className="text-xs font-semibold text-white mb-2">Chính sách</div>
              <div className="space-y-1.5 text-xs">
                <div><a href="#" className="hover:text-white transition-colors">Chính sách bảo mật dữ liệu</a></div>
                <div><a href="#" className="hover:text-white transition-colors">Điều khoản sử dụng</a></div>
                <div><a href="#" className="hover:text-white transition-colors">Giới hạn trách nhiệm chatbot</a></div>
              </div>
            </div>
          </div>
        </div>
        <div className="pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <div>© 2026 MedCare Family Clinic. Healthcare for generations.</div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Help Center</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ── Main Component ─────────────────────────────────────────────────────────────

export function PatientPortal({ onLogout, userName, initialView = "home" }: {
  onLogout: () => void;
  userName: string;
  initialView?: "home" | "booking" | "profile" | "doctors" | "clinics" | "pricing";
}) {
  const [view, setView] = useState<"home" | "booking" | "profile" | "doctors" | "clinics" | "pricing">(initialView);
  const [rating, setRating] = useState(0);
  const [reviewText, setReviewText] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [reviewSent, setReviewSent] = useState(false);
  const [botOpen, setBotOpen] = useState(false);
  const [doctorOpen, setDoctorOpen] = useState(false);
  const [callingDoctor, setCallingDoctor] = useState<DoctorInfo | undefined>(undefined);
  const [activeChatDoctor, setActiveChatDoctor] = useState<string>("BS. Trần Trọng Tú");
  const [conversations, setConversations] = useState<Record<string, Conversation>>({
    "BS. Trần Trọng Tú": {
      doctor: { name: "BS. Trần Trọng Tú", specialty: "Nội khoa tổng quát" },
      msgs: [
        { from: "doctor", text: "Xin chào anh/chị, kết quả xét nghiệm đã có rồi nhé. Nhìn chung khá ổn định.", time: "10:42" },
        { from: "user",   text: "Vâng thưa bác sĩ, tôi có thể xem ở đâu ạ?", time: "10:43" },
        { from: "doctor", text: "Anh/chị vào mục Hồ sơ sức khỏe → Kết quả xét nghiệm để xem chi tiết nhé.", time: "10:44" },
      ],
      unread: 1,
      lastMsg: "Anh/chị vào mục Hồ sơ sức khỏe → Kết quả xét nghiệm để xem chi tiết nhé.",
      lastTime: "10:44",
    },
  });

  const firstName = userName.split(" ").pop() || userName;

  const totalUnread = Object.values(conversations).reduce((s, c) => s + c.unread, 0);

  const navProps = {
    userName, onLogout,
    onGoHome:    () => setView("home"),
    onGoBooking: () => setView("booking"),
    onGoProfile: () => setView("profile"),
    onGoDoctors: () => setView("doctors"),
    onGoClinics:  () => setView("clinics"),
    onGoPricing:  () => setView("pricing"),
    onOpenBot:    () => setBotOpen(o => !o),
    onOpenDoctor: () => setDoctorOpen(o => !o),
    unreadDoctor: totalUnread,
    activePage: view,
  };

  const nowStr = () => {
    const d = new Date();
    return `${String(d.getHours()).padStart(2,"0")}:${String(d.getMinutes()).padStart(2,"0")}`;
  };

  const openDoctorChat = (info: DoctorInfo) => {
    setConversations(prev => {
      if (prev[info.name]) return prev;
      const greeting: ConvMsg = {
        from: "doctor",
        text: `Xin chào! Tôi là ${info.name}${info.specialty ? ` — chuyên khoa ${info.specialty}` : ""}. Tôi có thể giúp gì cho anh/chị?`,
        time: nowStr(),
      };
      return {
        ...prev,
        [info.name]: {
          doctor: info,
          msgs: [greeting],
          unread: 1,
          lastMsg: greeting.text,
          lastTime: greeting.time,
        },
      };
    });
    setActiveChatDoctor(info.name);
    setDoctorOpen(true);
  };

  const openDoctorCall = (info: DoctorInfo) => {
    setCallingDoctor(info);
  };

  const handleSendMessage = (doctorName: string, text: string) => {
    const msg: ConvMsg = { from: "user", text, time: nowStr() };
    setConversations(prev => {
      const conv = prev[doctorName];
      if (!conv) return prev;
      return { ...prev, [doctorName]: { ...conv, msgs: [...conv.msgs, msg], lastMsg: text, lastTime: msg.time, unread: 0 } };
    });
  };

  const handleDoctorReply = (doctorName: string, text: string) => {
    const msg: ConvMsg = { from: "doctor", text, time: nowStr() };
    setConversations(prev => {
      const conv = prev[doctorName];
      if (!conv) return prev;
      return { ...prev, [doctorName]: { ...conv, msgs: [...conv.msgs, msg], lastMsg: text, lastTime: msg.time } };
    });
  };

  // Shared chat widgets rendered on top of all views
  const chatWidgets = (
    <>
      <FloatingChatButtons
        onOpenBot={() => setBotOpen(o => !o)}
        onOpenDoctor={() => setDoctorOpen(o => !o)}
        botOpen={botOpen}
        doctorOpen={doctorOpen}
        unreadCount={totalUnread}
      />
      {botOpen && (
        <ChatbotWidget
          onClose={() => setBotOpen(false)}
          style={doctorOpen ? { right: 504 } : { right: 24 }}
        />
      )}
      <DoctorChatWidget
        onClose={() => setDoctorOpen(false)}
        style={{ right: 24 }}
        isOpen={doctorOpen}
        conversations={conversations}
        activeDoctorName={activeChatDoctor}
        onSelectDoctor={name => {
          setActiveChatDoctor(name);
          setConversations(prev => prev[name] ? { ...prev, [name]: { ...prev[name], unread: 0 } } : prev);
        }}
        onSendMessage={handleSendMessage}
        onDoctorReply={handleDoctorReply}
      />
      {callingDoctor && (
        <PhoneCallOverlay
          doctor={callingDoctor}
          onClose={() => setCallingDoctor(undefined)}
        />
      )}
    </>
  );

  if (view === "booking") {
    return (
      <div className="min-h-screen bg-[#F9F6F0] flex flex-col">
        <NavBar {...navProps} activePage="booking" />
        <main className="flex-1">
          <BookingPage onBack={() => setView("home")} />
        </main>
        <Footer />
        {chatWidgets}
      </div>
    );
  }

  if (view === "profile") {
    return (
      <div className="min-h-screen bg-[#F9F6F0] flex flex-col">
        <NavBar {...navProps} activePage="profile" />
        <main className="flex-1">
          <ProfilePage userName={userName} onBack={() => setView("home")} />
        </main>
        <Footer />
        {chatWidgets}
      </div>
    );
  }

  if (view === "doctors") {
    return (
      <div className="min-h-screen bg-[#F9F6F0] flex flex-col">
        <NavBar {...navProps} activePage="doctors" />
        <main className="flex-1">
          <DoctorsPage
            onBook={() => setView("booking")}
            onMessage={d => openDoctorChat({ name: d.name, photo: d.photo, specialty: d.specialty })}
            onCall={d => openDoctorCall({ name: d.name, photo: d.photo, specialty: d.specialty })}
          />
        </main>
        <Footer />
        {chatWidgets}
      </div>
    );
  }

  if (view === "clinics") {
    return (
      <div className="min-h-screen bg-[#F9F6F0] flex flex-col">
        <NavBar {...navProps} activePage="clinics" />
        <main className="flex-1">
          <ClinicsPage onBook={() => setView("booking")} />
        </main>
        <Footer />
        {chatWidgets}
      </div>
    );
  }

  if (view === "pricing") {
    return (
      <div className="min-h-screen bg-[#F9F6F0] flex flex-col">
        <NavBar {...navProps} activePage="pricing" />
        <main className="flex-1">
          <PricingPage onBook={() => setView("booking")} />
        </main>
        <Footer />
        {chatWidgets}
      </div>
    );
  }

  const quickActions = [
    {
      icon: Calendar,
      title: "Đặt lịch khám",
      desc: "Chọn bác sĩ và thời gian phù hợp",
      btn: "Bắt đầu ngay",
      color: "#16594A",
      bg: "#EBF5F1",
      onClick: () => setView("booking"),
    },
    {
      icon: Bot,
      title: "Tư vấn AI 24/7",
      desc: "Đánh giá triệu chứng ban đầu.",
      btn: "Bắt đầu chat",
      color: "#16594A",
      bg: "#EBF5F1",
      onClick: () => setBotOpen(true),
    },
    {
      icon: Video,
      title: "Chat với Bác sĩ",
      desc: "Nhắn tin trực tiếp với chuyên gia",
      btn: "Kết nối ngay",
      color: "#16594A",
      bg: "#EBF5F1",
      onClick: () => setDoctorOpen(true),
    },
  ];

  const specialties = ["Tim mạch", "Nhi khoa", "Tai Mũi Họng", "Nội khoa", "Da liễu"];

  return (
    <div className="min-h-screen bg-[#F9F6F0] flex flex-col">
      <NavBar {...navProps} activePage="home" />

      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-8">
        <div className="flex gap-6 items-start">

          {/* ── Left Column ── */}
          <div className="flex-1 min-w-0 space-y-6">

            {/* Greeting */}
            <div>
              <h1 className="text-2xl text-gray-900" style={{ fontFamily: "Lora, serif" }}>
                Xin chào, {firstName} <span>👋</span>
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                Chúc bạn một ngày nhiều sức khỏe. Dưới đây là thông tin tổng quan của bạn.
              </p>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-3 gap-4">
              {quickActions.map((action) => {
                const Icon = action.icon;
                return (
                  <div key={action.title} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ backgroundColor: action.bg }}>
                      <Icon size={20} style={{ color: action.color }} />
                    </div>
                    <div className="font-semibold text-sm text-gray-800 mb-1">{action.title}</div>
                    <p className="text-xs text-gray-400 mb-3 leading-relaxed">{action.desc}</p>
                    <button
                      onClick={action.onClick}
                      className="w-full py-2 rounded-xl text-xs font-semibold transition-colors border-2"
                      style={{ borderColor: action.color, color: action.color }}>
                      {action.btn}
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Upcoming Appointment */}
            <div>
              <h2 className="font-semibold text-gray-800 mb-3 text-sm">Lịch hẹn sắp tới</h2>
              <div className="rounded-2xl p-5 text-white" style={{ background: "linear-gradient(135deg, #16594A 0%, #1E7D6A 100%)" }}>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                      <Calendar size={20} className="text-white" />
                    </div>
                    <div>
                      <div className="font-semibold">{UPCOMING_APPT.type}</div>
                      <div className="text-white/80 text-sm mt-0.5">{UPCOMING_APPT.doctor}</div>
                      <div className="flex items-center gap-3 mt-2 text-white/70 text-xs">
                        <span className="flex items-center gap-1"><Clock size={12} /> {UPCOMING_APPT.time}</span>
                        <span className="flex items-center gap-1"><MapPin size={12} /> {UPCOMING_APPT.room}</span>
                      </div>
                    </div>
                  </div>
                  <button className="shrink-0 bg-white/20 hover:bg-white/30 text-white text-xs px-3 py-1.5 rounded-xl font-medium transition-colors whitespace-nowrap">
                    Khai báo thông tin trước khi khám
                  </button>
                </div>
                <div className="flex items-center gap-3 mt-4 pt-4 border-t border-white/20">
                  <span className="text-white/60 text-xs">{UPCOMING_APPT.date}</span>
                  <div className="flex gap-2 ml-auto">
                    <button className="bg-white/20 hover:bg-white/30 text-white text-xs px-4 py-1.5 rounded-xl font-medium transition-colors">Đổi lịch</button>
                    <button className="bg-white/10 hover:bg-white/20 text-white/80 text-xs px-4 py-1.5 rounded-xl font-medium transition-colors">Hủy</button>
                  </div>
                </div>
              </div>
            </div>

            {/* Health Metrics */}
            <div>
              <h2 className="font-semibold text-gray-800 mb-3 text-sm">Chỉ số sức khỏe</h2>
              <div className="grid grid-cols-2 gap-4">
                {/* Heart Rate */}
                <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <Heart size={14} className="text-red-500" />
                      <span className="text-xs text-gray-500">Nhịp tim</span>
                    </div>
                    <span className="text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">Bình thường</span>
                  </div>
                  <div className="text-2xl font-bold text-gray-900 mb-1">72 <span className="text-sm font-normal text-gray-400">bpm</span></div>
                  <HeartRateChart />
                  <div className="flex justify-between text-[10px] text-gray-400 mt-1">
                    <span>7 ngày trước</span>
                    <span>Hôm nay</span>
                  </div>
                </div>

                {/* Weight */}
                <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <Activity size={14} className="text-[#C85A32]" />
                      <span className="text-xs text-gray-500">Cân nặng</span>
                    </div>
                    <span className="text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">Ổn định</span>
                  </div>
                  <div className="text-2xl font-bold text-gray-900 mb-1">63.5 <span className="text-sm font-normal text-gray-400">kg</span></div>
                  <WeightChart />
                  <div className="flex justify-between text-[10px] text-gray-400 mt-1">
                    <span>1 tháng trước (60kg)</span>
                    <span>Hôm nay (65kg)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Search */}
            <div>
              <h2 className="font-semibold text-gray-800 mb-3 text-sm">Tra cứu nhanh</h2>
              <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
                <div className="relative mb-3">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    placeholder="Tìm kiếm bác sĩ, chuyên khoa hoặc cơ sở khám..."
                    className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-[#16594A]/20 transition-all"
                  />
                </div>
                <div className="flex flex-wrap gap-2">
                  {specialties.map(s => (
                    <button key={s}
                      onClick={() => setSearchQuery(s)}
                      className="text-xs bg-gray-100 text-gray-600 px-3 py-1.5 rounded-full hover:bg-[#16594A]/10 hover:text-[#16594A] transition-colors font-medium">
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ── Right Sidebar ── */}
          <div className="w-64 shrink-0 space-y-4">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <h3 className="font-semibold text-gray-800 mb-4 text-sm">Sức khỏe tổng quan</h3>

              {/* Stats */}
              <div className="space-y-3 mb-4">
                <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
                  <div className="w-8 h-8 rounded-lg bg-[#16594A]/10 flex items-center justify-center shrink-0">
                    <Calendar size={15} className="text-[#16594A]" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-medium text-gray-700">Lịch sử khám</span>
                      <span className="text-xs font-bold text-[#16594A]">3 lần</span>
                    </div>
                    <div className="text-[10px] text-gray-400 mt-0.5">Trong 6 tháng qua</div>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
                  <div className="w-8 h-8 rounded-lg bg-[#16594A]/10 flex items-center justify-center shrink-0">
                    <FileText size={15} className="text-[#16594A]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-medium text-gray-700">Trang thái hồ sơ</div>
                    <div className="text-[10px] text-gray-400 mt-0.5">1 thông tin y tế</div>
                    <span className="inline-block mt-1.5 text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">Hoàn thiện</span>
                  </div>
                </div>
              </div>

              {/* Rating section */}
              <div className="border-t border-gray-100 pt-4">
                <div className="text-xs text-gray-500 mb-1">Đánh giá buổi khám vừa qua</div>
                <div className="text-xs font-medium text-gray-700 mb-3">
                  Khám Răng Hàm Mặt – BS. Lê Minh
                </div>
                <div className="flex items-center gap-1 mb-3">
                  {[1, 2, 3, 4, 5].map(s => (
                    <button key={s} onClick={() => setRating(s)}
                      className="transition-transform hover:scale-110">
                      <Star size={20}
                        className={s <= rating ? "fill-amber-400 text-amber-400" : "text-gray-300"}
                      />
                    </button>
                  ))}
                </div>
                {reviewSent ? (
                  <div className="flex items-center gap-2 text-green-600 text-xs font-medium py-2">
                    <CheckCircle size={14} /> Cảm ơn bạn đã đánh giá!
                  </div>
                ) : (
                  <>
                    <textarea
                      value={reviewText}
                      onChange={e => setReviewText(e.target.value)}
                      rows={3}
                      placeholder="Chia sẻ trải nghiệm của bạn..."
                      className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-xs outline-none focus:ring-2 focus:ring-[#16594A]/20 bg-gray-50 resize-none transition-all"
                    />
                    <button
                      onClick={() => { if (rating > 0) setReviewSent(true); }}
                      className="mt-2 w-full py-2.5 rounded-xl text-xs font-semibold transition-colors"
                      style={{ backgroundColor: "#C85A32", color: "white" }}>
                      Gửi đánh giá
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Quick links */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
              <h3 className="font-semibold text-gray-800 text-xs mb-3">Truy cập nhanh</h3>
              <div className="space-y-1">
                {[
                  { icon: FileText, label: "Hồ sơ sức khỏe" },
                  { icon: Stethoscope, label: "Kết quả xét nghiệm" },
                  { icon: MessageCircle, label: "Tư vấn của tôi" },
                  { icon: User, label: "Thông tin cá nhân" },
                ].map(item => {
                  const Icon = item.icon;
                  return (
                    <button key={item.label}
                      className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-gray-50 transition-colors group">
                      <div className="flex items-center gap-2.5">
                        <Icon size={14} className="text-gray-400 group-hover:text-[#16594A] transition-colors" />
                        <span className="text-xs text-gray-600 group-hover:text-gray-900 transition-colors">{item.label}</span>
                      </div>
                      <ChevronRight size={13} className="text-gray-300 group-hover:text-gray-400 transition-colors" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
      {chatWidgets}
    </div>
  );
}
