import { useState, useRef, useEffect } from "react";
import { motion } from "motion/react";
import {
  MessageCircle, X, ChevronDown, ChevronUp, MapPin, Phone, Clock,
  Star, Shield, Heart, Calendar, AlertTriangle, CheckCircle,
  ArrowRight, Menu, Stethoscope, Baby, Brain, Activity,
  Lock, Award, Users, Zap, SendHorizontal, RotateCcw
} from "lucide-react";
import { LoginModal } from "./components/LoginModal";
import { ManagerDashboard } from "./components/ManagerDashboard";
import { DoctorDashboard, PatientDashboard } from "./components/RoleDashboards";

// ── Data ─────────────────────────────────────────────────────────────────────

const SERVICES = [
  { icon: Stethoscope, title: "Nội khoa tổng quát", desc: "Khám, theo dõi và điều trị các bệnh lý nội khoa thường gặp", price: "200.000đ" },
  { icon: Heart, title: "Tim mạch", desc: "Đo ECG, siêu âm tim, tư vấn bệnh lý tim mạch và huyết áp", price: "350.000đ" },
  { icon: Baby, title: "Nhi khoa", desc: "Chăm sóc sức khỏe toàn diện cho trẻ từ sơ sinh đến 16 tuổi", price: "220.000đ" },
  { icon: Brain, title: "Thần kinh", desc: "Đau đầu, chóng mặt, rối loạn giấc ngủ, căng thẳng mạn tính", price: "300.000đ" },
  { icon: Activity, title: "Xét nghiệm", desc: "Xét nghiệm máu, nước tiểu, sinh hóa tổng quát & chuyên sâu", price: "từ 150.000đ" },
  { icon: Shield, title: "Tiêm chủng", desc: "Vaccine theo lịch khuyến nghị của Bộ Y tế cho mọi độ tuổi", price: "theo vaccine" },
];

const DOCTORS = [
  {
    name: "BS. Nguyễn Thị Lan Anh",
    specialty: "Nội khoa – Bệnh mạn tính",
    exp: "15 năm kinh nghiệm",
    rating: 4.9,
    reviews: 342,
    img: "photo-1559839734-2b71ea197ec2",
    clinic: "MedCare Hoàn Kiếm",
    education: "ĐH Y Hà Nội",
  },
  {
    name: "BS. Trần Văn Minh",
    specialty: "Tim mạch – Can thiệp mạch",
    exp: "12 năm kinh nghiệm",
    rating: 4.8,
    reviews: 218,
    img: "photo-1612349317150-e413f6a5b16d",
    clinic: "MedCare Cầu Giấy",
    education: "ĐH Y Hà Nội",
  },
  {
    name: "BS. Lê Thị Hương",
    specialty: "Nhi khoa – Dinh dưỡng",
    exp: "10 năm kinh nghiệm",
    rating: 4.9,
    reviews: 289,
    img: "photo-1594824476967-48c8b964273f",
    clinic: "MedCare Hai Bà Trưng",
    education: "ĐH Y Hà Nội",
  },
];

const CLINICS = [
  { name: "MedCare Hoàn Kiếm", addr: "45 Tràng Tiền, P. Tràng Tiền, Hoàn Kiếm", phone: "024 3823 1111", hours: "07:00 – 21:00", color: "#16594A" },
  { name: "MedCare Cầu Giấy", addr: "126 Xuân Thủy, P. Dịch Vọng Hậu, Cầu Giấy", phone: "024 3771 2222", hours: "07:00 – 21:00", color: "#1A6B5A" },
  { name: "MedCare Hai Bà Trưng", addr: "88 Minh Khai, P. Minh Khai, Hai Bà Trưng", phone: "024 3512 3333", hours: "07:30 – 20:30", color: "#1E7D6A" },
  { name: "MedCare Long Biên", addr: "210 Nguyễn Văn Cừ, P. Ngọc Lâm, Long Biên", phone: "024 3896 4444", hours: "07:30 – 20:00", color: "#228F7A" },
];

const FAQS = [
  {
    q: "Chatbot có thể chẩn đoán bệnh không?",
    a: "Không. Chatbot chỉ hỗ trợ khảo sát ban đầu và gợi ý mức độ cần thiết của việc đi khám. Chẩn đoán chính xác cần bác sĩ thực hiện sau khi thăm khám trực tiếp.",
  },
  {
    q: "Thông tin sức khỏe của tôi có được bảo mật không?",
    a: "Hoàn toàn. Dữ liệu của bạn được mã hóa và chỉ dùng để phục vụ tư vấn. Chúng tôi không chia sẻ thông tin sức khỏe với bên thứ ba khi chưa có sự đồng ý của bạn.",
  },
  {
    q: "Khi nào nên chọn tư vấn bác sĩ trả phí?",
    a: "Khi bạn cần tư vấn chuyên sâu, cá nhân hóa — đặc biệt khi triệu chứng phức tạp, kéo dài, hoặc khi muốn theo dõi lâu dài và nhận hướng dẫn điều trị cụ thể từ bác sĩ.",
  },
  {
    q: "Tôi có thể đặt lịch cho nhiều thành viên gia đình không?",
    a: "Có. Một tài khoản có thể quản lý hồ sơ sức khỏe và đặt lịch khám cho nhiều thành viên trong gia đình một cách tiện lợi.",
  },
  {
    q: "Trường hợp khẩn cấp phải làm gì?",
    a: "Gọi ngay 115 (cấp cứu quốc gia) hoặc đến cơ sở y tế gần nhất. Chatbot không xử lý các ca cấp cứu. Khi có triệu chứng nguy hiểm như đau ngực dữ dội, khó thở nghiêm trọng — đừng chờ đợi.",
  },
];

// ── Chatbot Types ─────────────────────────────────────────────────────────────

type ChatMsg = {
  from: "bot" | "user";
  text: string;
  options?: string[];
  isWarning?: boolean;
};

type BookingDraft = {
  clinic: string;
  specialty: string;
  slot: string;
};

const SYMPTOM_OPTS = [
  { icon: "🌡️", label: "Sốt / Ớn lạnh" },
  { icon: "🧠", label: "Đau đầu / Chóng mặt" },
  { icon: "🤧", label: "Ho / Sổ mũi" },
  { icon: "🤢", label: "Đau bụng" },
  { icon: "💔", label: "Đau ngực / Khó thở" },
  { icon: "😴", label: "Mệt mỏi" },
  { icon: "❓", label: "Vấn đề khác", full: true },
];

const INIT_MSGS: ChatMsg[] = [
  { from: "bot", text: "Xin chào! Tôi là trợ lý sức khỏe MedCare. 👋" },
  {
    from: "bot",
    text: "Tôi có thể hỗ trợ khảo sát triệu chứng ban đầu, nhưng không thay thế bác sĩ. Thông tin của bạn được bảo mật hoàn toàn.",
  },
  {
    from: "bot",
    text: "Hôm nay bạn đang gặp vấn đề gì?",
    options: ["Sốt / Ớn lạnh", "Đau đầu / Chóng mặt", "Ho / Sổ mũi", "Đau bụng", "Đau ngực / Khó thở", "Mệt mỏi", "Vấn đề khác"],
  },
];

// ── App Component ─────────────────────────────────────────────────────────────

export default function App() {
  const [currentRole, setCurrentRole] = useState<string | null>(null);
  const [currentUser, setCurrentUser] = useState<string>("");
  const [loginOpen, setLoginOpen] = useState(false);
  const [pendingBooking, setPendingBooking] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMinimized, setChatMinimized] = useState(false);
  const [chatStep, setChatStep] = useState(0);
  const [msgs, setMsgs] = useState<ChatMsg[]>(INIT_MSGS);
  const [symptom, setSymptom] = useState("");
  const [faqOpen, setFaqOpen] = useState<number | null>(null);
  const [navOpen, setNavOpen] = useState(false);
  const [activePage, setActivePage] = useState<"home" | "booking">("home");
  const [bookingDone, setBookingDone] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", clinic: "", specialty: "", date: "", time: "" });
  const [bookingDraft, setBookingDraft] = useState<BookingDraft>({ clinic: "", specialty: "", slot: "" });
  const chatEndRef = useRef<HTMLDivElement>(null);
  const chatInputRef = useRef<HTMLInputElement>(null);
  const [userInput, setUserInput] = useState("");

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs]);

  const handleLogin = (role: string, name: string) => {
    setCurrentRole(role);
    setCurrentUser(name);
    setLoginOpen(false);
    if (role !== "patient") setPendingBooking(false);
  };
  const handleLogout = () => {
    setCurrentRole(null);
    setCurrentUser("");
    setPendingBooking(false);
  };
  const handleBookingClick = () => {
    setPendingBooking(true);
    setLoginOpen(true);
  };

  if (currentRole === "manager") return <ManagerDashboard onLogout={handleLogout} userName={currentUser} />;
  if (currentRole === "doctor") return <DoctorDashboard onLogout={handleLogout} userName={currentUser} />;
  if (currentRole === "patient") return <PatientDashboard onLogout={handleLogout} userName={currentUser} onOpenChat={() => setChatOpen(true)} initialView={pendingBooking ? "booking" : "home"} />;

  const pushMsg = (msg: ChatMsg) => setMsgs(prev => {
    const updated = [...prev];
    if (updated.length > 0 && updated[updated.length - 1].options) {
      updated[updated.length - 1] = { ...updated[updated.length - 1], options: undefined };
    }
    return [...updated, msg];
  });

  const handleSend = () => {
    const text = userInput.trim();
    if (!text) return;
    setUserInput("");
    handleOption(text);
    setTimeout(() => chatInputRef.current?.focus(), 100);
  };

  const resetChat = () => {
    setMsgs(INIT_MSGS);
    setChatStep(0);
    setSymptom("");
    setUserInput("");
    setBookingDraft({ clinic: "", specialty: "", slot: "" });
  };

  const startBookingFlow = (urgent = false) => {
    pushMsg({
      from: "bot",
      text: urgent
        ? "Tôi sẽ ưu tiên lịch khám sớm nhất trong hôm nay. Bạn muốn đến cơ sở nào?"
        : "Được rồi — tôi sẽ giúp bạn giữ chỗ khám nhanh. Bạn muốn đến cơ sở nào?",
      options: ["MedCare Hoàn Kiếm", "MedCare Cầu Giấy", "MedCare Hai Bà Trưng", "MedCare Long Biên"],
    });
    setBookingDraft({ clinic: "", specialty: "", slot: "" });
    setChatStep(40);
  };

  const openBookingPageFromChat = () => {
    const [dayLabel = "", time = ""] = bookingDraft.slot.split(" · ");
    setForm(f => ({
      ...f,
      clinic: bookingDraft.clinic || f.clinic,
      specialty: bookingDraft.specialty || f.specialty,
      date: dayLabel.includes("Hôm nay") ? "2026-06-03" : bookingDraft.slot ? "2026-06-04" : f.date,
      time: time || f.time,
    }));
    setChatOpen(false);
    setActivePage("booking");
  };

  const handleOption = (opt: string) => {
    setMsgs(prev => {
      const updated = [...prev];
      if (updated[updated.length - 1].options) {
        updated[updated.length - 1] = { ...updated[updated.length - 1], options: undefined };
      }
      return [...updated, { from: "user", text: opt }];
    });

    setTimeout(() => {
      if ((chatStep === 0 || chatStep >= 3) && opt.includes("Đặt lịch")) {
        startBookingFlow(opt.includes("khẩn"));
        return;
      }

      if (chatStep === 0) {
        setSymptom(opt);
        const dangerous = opt.includes("Đau ngực") || opt.includes("Khó thở");
        if (dangerous) {
          pushMsg({
            from: "bot",
            text: "⚠️ CẢNH BÁO: Đau ngực và khó thở có thể là dấu hiệu nguy hiểm như nhồi máu cơ tim. Nếu triệu chứng nghiêm trọng — hãy gọi 115 NGAY!",
            isWarning: true,
          });
          setTimeout(() => pushMsg({
            from: "bot",
            text: "Triệu chứng xuất hiện từ bao lâu?",
            options: ["Vừa mới hôm nay", "1–3 ngày", "4–7 ngày", "Hơn 1 tuần"],
          }), 600);
        } else {
          pushMsg({
            from: "bot",
            text: "Triệu chứng này xuất hiện từ bao lâu rồi?",
            options: ["Vừa mới hôm nay", "1–3 ngày", "4–7 ngày", "Hơn 1 tuần"],
          });
        }
        setChatStep(1);
      } else if (chatStep === 1) {
        pushMsg({
          from: "bot",
          text: "Mức độ khó chịu hiện tại?",
          options: ["Nhẹ — vẫn sinh hoạt được", "Vừa — có ảnh hưởng sinh hoạt", "Nặng — khó chịu nhiều", "Rất nặng — cần trợ giúp ngay"],
        });
        setChatStep(2);
      } else if (chatStep === 2) {
        const severe = opt.includes("Rất nặng");
        if (severe) {
          pushMsg({ from: "bot", text: "⚠️ Mức độ này cần thăm khám sớm trong hôm nay. Bạn không nên trì hoãn.", isWarning: true });
          setTimeout(() => pushMsg({
            from: "bot",
            text: "Tôi có thể giúp gì cho bạn ngay bây giờ?",
            options: ["Đặt lịch khám khẩn", "Tư vấn bác sĩ ngay (150K)", "Tôi cần suy nghĩ thêm"],
          }), 600);
        } else {
          pushMsg({
            from: "bot",
            text: `Dựa trên triệu chứng "${symptom || opt}", tình trạng của bạn có thể cần theo dõi thêm. Uống đủ nước, nghỉ ngơi và quan sát 24–48 giờ.`,
          });
          setTimeout(() => pushMsg({
            from: "bot",
            text: "Nếu không cải thiện, nên gặp bác sĩ. Tôi có thể giúp gì thêm?",
            options: ["Đặt lịch khám", "Tư vấn bác sĩ (150K)", "Lời khuyên chăm sóc"],
          }), 600);
        }
        setChatStep(3);
      } else if (chatStep === 3) {
        if (opt.includes("Đặt lịch")) {
          startBookingFlow(opt.includes("khẩn"));
        } else if (opt.includes("Tư vấn bác sĩ")) {
          pushMsg({
            from: "bot",
            text: "Bác sĩ sẽ xem lại triệu chứng và tư vấn cá nhân hóa trong 30 phút. Phí: 150.000đ/lần. Thông tin đã được bảo mật.",
            options: ["Xác nhận — Tư vấn ngay", "Đặt lịch khám thay thế", "Thôi để sau"],
          });
          setChatStep(4);
        } else {
          pushMsg({
            from: "bot",
            text: "Một số lời khuyên: nghỉ ngơi đầy đủ, uống nhiều nước ấm, tránh thức khuya và thực phẩm kích thích. Nếu sốt trên 38.5°C kéo dài — hãy đến khám nhé.",
          });
          setTimeout(() => pushMsg({
            from: "bot",
            text: "Cần thêm hỗ trợ gì không?",
            options: ["Đặt lịch đề phòng", "Kết thúc tư vấn"],
          }), 600);
          setChatStep(4);
        }
      } else if (chatStep === 40) {
        const selectedClinic = CLINICS.find(c => opt.includes(c.name))?.name || opt;
        setBookingDraft(prev => ({ ...prev, clinic: selectedClinic }));
        pushMsg({
          from: "bot",
          text: `Đã chọn ${selectedClinic}. Bạn muốn khám chuyên khoa nào? Nếu chưa chắc, hãy chọn "Để MedCare gợi ý".`,
          options: ["Nội khoa tổng quát", "Tim mạch", "Nhi khoa", "Thần kinh", "Xét nghiệm", "Để MedCare gợi ý"],
        });
        setChatStep(41);
      } else if (chatStep === 41) {
        const selectedSpecialty = opt.includes("gợi ý")
          ? (symptom.includes("Đau ngực") || symptom.includes("Khó thở") ? "Tim mạch" : symptom.includes("Sốt") || symptom.includes("Ho") ? "Nội khoa tổng quát" : "Nội khoa tổng quát")
          : opt;
        setBookingDraft(prev => ({ ...prev, specialty: selectedSpecialty }));
        pushMsg({
          from: "bot",
          text: `Tốt, chuyên khoa ${selectedSpecialty}. Tôi tìm thấy 3 khung giờ còn trống gần nhất:`,
          options: ["Hôm nay · 16:30", "Ngày mai · 09:00", "Ngày mai · 14:30", "Chọn ngày khác"],
        });
        setChatStep(42);
      } else if (chatStep === 42) {
        if (opt.includes("Chọn ngày khác")) {
          pushMsg({
            from: "bot",
            text: "Bạn có thể chọn ngày/giờ chính xác ở form đặt lịch. Tôi sẽ chuyển sẵn cơ sở và chuyên khoa đã chọn.",
            options: ["Mở form đặt lịch", "Đổi cơ sở", "Kết thúc"],
          });
          setChatStep(43);
          return;
        }
        setBookingDraft(prev => ({ ...prev, slot: opt }));
        pushMsg({
          from: "bot",
          text: `Tôi đã tạm giữ lịch ${opt}. Bước cuối: mở form đặt lịch để nhập họ tên và số điện thoại. MedCare sẽ xác nhận qua SMS trong 15 phút.`,
          options: ["Mở form đặt lịch", "Đổi giờ khác", "Đổi cơ sở"],
        });
        setChatStep(43);
      } else if (chatStep === 43) {
        if (opt.includes("Mở form")) {
          openBookingPageFromChat();
        } else if (opt.includes("Đổi giờ")) {
          pushMsg({
            from: "bot",
            text: "Bạn muốn đổi sang khung giờ nào?",
            options: ["Hôm nay · 17:30", "Ngày mai · 09:00", "Ngày mai · 14:30", "Chọn ngày khác"],
          });
          setChatStep(42);
        } else if (opt.includes("Đổi cơ sở")) {
          startBookingFlow();
        } else {
          pushMsg({
            from: "bot",
            text: "Cảm ơn bạn đã tin tưởng MedCare! Khi cần đặt lịch, bạn có thể quay lại bất cứ lúc nào. 💚",
          });
          setChatStep(5);
        }
      } else {
        pushMsg({
          from: "bot",
          text: "Cảm ơn bạn đã tin tưởng MedCare! Lịch sử tư vấn đã được lưu lại. Chúc bạn mau khỏe! 💚",
        });
        setChatStep(5);
      }
    }, 300);
  };

  // ── Nav Links ───────────────────────────────────────────────────────────────

  const navLinks = [
    { label: "Trang chủ", href: "#home" },
    { label: "Dịch vụ", href: "#services" },
    { label: "Bác sĩ", href: "#doctors" },
    { label: "Cơ sở", href: "#clinics" },
    { label: "Bảng giá", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
  ];

  // ── Booking Page ────────────────────────────────────────────────────────────

  if (activePage === "booking") {
    return (
      <div className="min-h-screen bg-background">
        <Header navLinks={navLinks} navOpen={navOpen} setNavOpen={setNavOpen} onBookingClick={handleBookingClick} onLoginClick={() => setLoginOpen(true)} />
        <div className="max-w-2xl mx-auto px-6 py-16">
          <button onClick={() => setActivePage("home")} className="flex items-center gap-2 text-primary mb-8 hover:underline text-sm font-medium">
            ← Quay lại trang chủ
          </button>
          <h1 className="text-3xl font-bold text-foreground mb-2" style={{ fontFamily: "Lora, serif" }}>Đặt lịch khám</h1>
          <p className="text-muted-foreground mb-8">Điền thông tin bên dưới, chúng tôi sẽ xác nhận lịch hẹn của bạn trong 15 phút.</p>

          {bookingDone ? (
            <div className="bg-card rounded-2xl p-10 text-center shadow-sm border border-border">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-xl font-semibold mb-2" style={{ fontFamily: "Lora, serif" }}>Đặt lịch thành công!</h2>
              <p className="text-muted-foreground mb-6">Chúng tôi sẽ gửi xác nhận đến <strong>{form.phone}</strong> trong vòng 15 phút.</p>
              <button onClick={() => { setActivePage("home"); setBookingDone(false); setForm({ name: "", phone: "", clinic: "", specialty: "", date: "", time: "" }); }}
                className="bg-primary text-primary-foreground px-6 py-3 rounded-xl font-semibold hover:bg-primary/90 transition-colors">
                Về trang chủ
              </button>
            </div>
          ) : (
            <form className="bg-card rounded-2xl p-8 shadow-sm border border-border space-y-5"
              onSubmit={(e) => { e.preventDefault(); setBookingDone(true); }}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold mb-1.5">Họ và tên *</label>
                  <input required value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                    placeholder="Nguyễn Văn A"
                    className="w-full bg-input-background border border-border rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ring" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1.5">Số điện thoại *</label>
                  <input required value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                    placeholder="0901 234 567"
                    className="w-full bg-input-background border border-border rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ring" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1.5">Cơ sở khám *</label>
                <select required value={form.clinic} onChange={e => setForm(f => ({ ...f, clinic: e.target.value }))}
                  className="w-full bg-input-background border border-border rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ring">
                  <option value="">-- Chọn cơ sở --</option>
                  {CLINICS.map(c => <option key={c.name} value={c.name}>{c.name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1.5">Chuyên khoa</label>
                <select value={form.specialty} onChange={e => setForm(f => ({ ...f, specialty: e.target.value }))}
                  className="w-full bg-input-background border border-border rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ring">
                  <option value="">-- Chọn chuyên khoa --</option>
                  {SERVICES.map(s => <option key={s.title} value={s.title}>{s.title}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold mb-1.5">Ngày khám *</label>
                  <input required type="date" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))}
                    className="w-full bg-input-background border border-border rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ring" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1.5">Giờ khám</label>
                  <select value={form.time} onChange={e => setForm(f => ({ ...f, time: e.target.value }))}
                    className="w-full bg-input-background border border-border rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ring">
                    <option value="">-- Chọn giờ --</option>
                    {["07:30", "08:00", "08:30", "09:00", "09:30", "10:00", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30", "17:30"].map(t =>
                      <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
              </div>
              <div className="pt-2">
                <button type="submit"
                  className="w-full bg-primary text-primary-foreground py-3.5 rounded-xl font-semibold text-base hover:bg-primary/90 transition-colors">
                  Xác nhận đặt lịch
                </button>
                <p className="text-xs text-muted-foreground text-center mt-3 flex items-center justify-center gap-1.5">
                  <Lock className="w-3 h-3" /> Thông tin của bạn được bảo mật và mã hóa
                </p>
              </div>
            </form>
          )}
        </div>
        {loginOpen && (
        <LoginModal
          onClose={() => { setLoginOpen(false); if (!currentRole) setPendingBooking(false); }}
          onLogin={handleLogin}
          hint={pendingBooking ? "Đăng nhập để tiếp tục đặt lịch khám" : undefined}
          defaultRole={pendingBooking ? "patient" : undefined}
        />
      )}
      </div>
    );
  }

  // ── Home Page ───────────────────────────────────────────────────────────────

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      {/* Header */}
      <Header navLinks={navLinks} navOpen={navOpen} setNavOpen={setNavOpen} onBookingClick={handleBookingClick} onLoginClick={() => setLoginOpen(true)} />

      {/* Hero */}
      <section id="home" className="pt-20 pb-0 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-16 pb-0">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left */}
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-6">
                <Zap className="w-3.5 h-3.5" /> Chuỗi phòng khám gia đình #1 Hà Nội
              </div>
              <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight text-foreground mb-6" style={{ fontFamily: "Lora, serif" }}>
                Chăm Sóc Sức Khỏe{" "}
                <span className="text-primary italic">Toàn Diện</span>{" "}
                Cho Cả Gia Đình
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-lg">
                Trợ lý AI hỗ trợ khảo sát triệu chứng ban đầu, kết nối bác sĩ chuyên khoa, và đặt lịch khám tại 4 cơ sở khắp Hà Nội.
              </p>
              <div className="flex flex-wrap gap-4 mb-10">
                <button
                  onClick={() => setChatOpen(true)}
                  className="flex items-center gap-2.5 bg-accent text-accent-foreground px-7 py-4 rounded-2xl font-semibold text-base hover:bg-accent/90 transition-all hover:shadow-lg hover:-translate-y-0.5">
                  <MessageCircle className="w-5 h-5" /> Tư vấn miễn phí ngay
                </button>
                <button
                  onClick={handleBookingClick}
                  className="flex items-center gap-2.5 bg-card text-foreground border border-border px-7 py-4 rounded-2xl font-semibold text-base hover:border-primary/40 hover:bg-secondary transition-all">
                  <Calendar className="w-5 h-5" /> Đặt lịch khám
                </button>
              </div>
              {/* Trust row */}
              <div className="flex flex-wrap gap-6 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-primary" /> 50.000+ lượt khám</span>
                <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-primary" /> 4 cơ sở Hà Nội</span>
                <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-primary" /> Bác sĩ có chứng chỉ hành nghề</span>
              </div>
            </motion.div>

            {/* Right — image + floating card */}
            <motion.div initial={{ opacity: 0, x: 32 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
              className="relative">
              <div className="relative rounded-3xl overflow-hidden bg-secondary" style={{ aspectRatio: "4/4.5" }}>
                <img
                  src="https://images.unsplash.com/photo-1551076805-e1869033e561?w=700&h=800&fit=crop&auto=format"
                  alt="Bác sĩ gia đình đang tư vấn cho bệnh nhân"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
              </div>
              {/* Floating rating */}
              <div className="absolute top-8 -right-4 lg:-right-8 bg-card rounded-2xl shadow-xl p-4 border border-border">
                <div className="flex items-center gap-1 mb-1">
                  {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />)}
                </div>
                <div className="font-bold text-lg">4.9/5</div>
                <div className="text-xs text-muted-foreground">từ 850+ đánh giá</div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Trust bar */}
        <div className="bg-primary mt-16">
          <div className="max-w-7xl mx-auto px-6 lg:px-12 py-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-white">
              {[
                { icon: Shield, label: "Bảo mật thông tin tuyệt đối" },
                { icon: Award, label: "Bác sĩ có chứng chỉ hành nghề" },
                { icon: Clock, label: "Mở cửa 07:00 – 21:00 hàng ngày" },
                { icon: Users, label: "50.000+ bệnh nhân tin tưởng" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-3">
                  <Icon className="w-5 h-5 opacity-80 shrink-0" />
                  <span className="text-sm font-medium opacity-90">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <SectionHeader
            tag="Dịch vụ khám"
            title="Chuyên khoa đa dạng, đội ngũ chuyên nghiệp"
            sub="Phòng khám gia đình MedCare cung cấp đầy đủ dịch vụ y tế từ khám tổng quát đến chuyên khoa sâu."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-12">
            {SERVICES.map(({ icon: Icon, title, desc, price }) => (
              <motion.div key={title}
                whileHover={{ y: -4 }}
                className="bg-card rounded-2xl p-7 border border-border hover:border-primary/30 hover:shadow-lg transition-all group cursor-pointer">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2" style={{ fontFamily: "Lora, serif" }}>{title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">{desc}</p>
                <div className="flex items-center justify-between">
                  <span className="text-primary font-semibold text-sm">{price}</span>
                  <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Chatbot explanation */}
      <section className="py-20 bg-primary/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left: explanation */}
            <div>
              <SectionHeader
                tag="Trợ lý AI sức khỏe"
                title="Khảo sát triệu chứng thông minh, nhanh chóng"
                sub="Chatbot MedCare giúp bạn hiểu tình trạng sức khỏe ban đầu trước khi quyết định đi khám."
                left
              />
              <div className="mt-8 space-y-5">
                {[
                  { step: "01", title: "Mô tả triệu chứng", desc: "Trả lời các câu hỏi ngắn về triệu chứng, thời gian và mức độ." },
                  { step: "02", title: "Nhận đánh giá ban đầu", desc: "Chatbot phân loại mức độ và đưa ra gợi ý phù hợp — tự theo dõi, đi khám, hay liên hệ bác sĩ sớm." },
                  { step: "03", title: "Đặt lịch hoặc tư vấn bác sĩ", desc: "Đặt lịch khám trực tiếp hoặc nâng cấp lên tư vấn bác sĩ chuyên sâu (có phí)." },
                ].map(({ step, title, desc }) => (
                  <div key={step} className="flex gap-5">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0 text-primary font-bold text-sm">{step}</div>
                    <div>
                      <div className="font-semibold mb-1">{title}</div>
                      <div className="text-sm text-muted-foreground leading-relaxed">{desc}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 p-4 bg-amber-50 border border-amber-200 rounded-xl flex gap-3">
                <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <p className="text-sm text-amber-800">
                  <strong>Lưu ý quan trọng:</strong> Chatbot không kê đơn thuốc, không chẩn đoán bệnh, và không thay thế bác sĩ. Thông tin chỉ mang tính tham khảo ban đầu.
                </p>
              </div>
            </div>

            {/* Right: chatbot demo */}
            <div className="bg-card rounded-3xl shadow-xl overflow-hidden border border-border">
              <div className="bg-primary px-6 py-4 flex items-center gap-3">
                <div className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">Trợ lý MedCare</div>
                  <div className="text-white/70 text-xs">Hỗ trợ khảo sát ban đầu · Miễn phí</div>
                </div>
                <div className="ml-auto flex items-center gap-1.5 text-white/70 text-xs">
                  <Lock className="w-3 h-3" /> Bảo mật
                </div>
              </div>
              <div className="p-5 space-y-3 h-72 overflow-y-auto">
                <BotBubble text="Xin chào! Tôi có thể hỗ trợ khảo sát triệu chứng ban đầu. Bạn đang gặp vấn đề gì?" />
                <UserBubble text="Tôi bị đau đầu từ hôm qua" />
                <BotBubble text="Triệu chứng xuất hiện từ bao lâu và mức độ đau như thế nào (nhẹ / vừa / nặng)?" />
                <UserBubble text="Từ hôm qua, vừa phải thôi" />
                <BotBubble text="Cảm ơn! Đây có thể là đau đầu căng thẳng thông thường. Gợi ý: nghỉ ngơi, uống đủ nước, tránh màn hình nhiều. Nếu không cải thiện sau 48h, nên đến khám." />
                <div className="flex flex-wrap gap-2 pt-1">
                  {["Đặt lịch khám", "Tư vấn bác sĩ (150K)", "Lời khuyên thêm"].map(o => (
                    <button key={o} onClick={() => { setChatOpen(true); setTimeout(() => handleOption(o), 120); }}
                      className="bg-secondary text-primary text-xs px-4 py-2 rounded-full font-medium border border-primary/20 hover:bg-primary/10 transition-colors">
                      {o}
                    </button>
                  ))}
                </div>
              </div>
              <div className="border-t border-border px-5 py-4">
                <button onClick={() => setChatOpen(true)}
                  className="w-full bg-primary text-white rounded-xl py-3 text-sm font-semibold hover:bg-primary/90 transition-colors flex items-center justify-center gap-2">
                  <MessageCircle className="w-4 h-4" /> Bắt đầu tư vấn miễn phí
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Free vs Paid */}
      <section id="pricing" className="py-20">
        <div className="max-w-5xl mx-auto px-6 lg:px-12">
          <SectionHeader
            tag="Gói dịch vụ"
            title="Miễn phí và có phí — khác nhau thế nào?"
            sub="Chúng tôi cam kết minh bạch về giá trị và giới hạn của từng gói dịch vụ."
          />
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Free */}
            <div className="bg-card rounded-3xl border border-border p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="font-bold text-lg" style={{ fontFamily: "Lora, serif" }}>Chatbot Miễn Phí</div>
                  <div className="text-2xl font-bold text-primary">0đ</div>
                </div>
              </div>
              <ul className="space-y-3 mb-8">
                {[
                  "Khảo sát triệu chứng ban đầu",
                  "Phân loại mức độ cần thiết đi khám",
                  "Cảnh báo dấu hiệu nguy hiểm",
                  "Lời khuyên chăm sóc cơ bản",
                  "Gợi ý chuyên khoa phù hợp",
                  "Hỗ trợ đặt lịch tại phòng khám",
                ].map(f => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span className="text-foreground">{f}</span>
                  </li>
                ))}
                {[
                  "Kê đơn thuốc",
                  "Chẩn đoán chính xác",
                  "Tư vấn chuyên sâu",
                ].map(f => (
                  <li key={f} className="flex items-start gap-3 text-sm opacity-50">
                    <X className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <button onClick={() => setChatOpen(true)}
                className="w-full border-2 border-primary text-primary py-3.5 rounded-xl font-semibold hover:bg-primary/5 transition-colors">
                Bắt đầu ngay
              </button>
            </div>

            {/* Paid */}
            <div className="bg-primary rounded-3xl p-8 relative overflow-hidden">
              <div className="absolute top-5 right-5 bg-accent text-white text-xs px-3 py-1 rounded-full font-semibold">Khuyến nghị</div>
              <div className="absolute -bottom-12 -right-12 w-40 h-40 bg-white/5 rounded-full" />
              <div className="relative">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                    <Award className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="font-bold text-lg text-white" style={{ fontFamily: "Lora, serif" }}>Tư Vấn Bác Sĩ</div>
                    <div className="text-2xl font-bold text-white">150.000đ <span className="text-sm font-normal opacity-70">/ lần</span></div>
                  </div>
                </div>
                <ul className="space-y-3 mb-8">
                  {[
                    "Bác sĩ xem xét triệu chứng của bạn",
                    "Tư vấn cá nhân hóa, chuyên sâu",
                    "Nhận định chuyên môn có cơ sở",
                    "Hướng dẫn xét nghiệm/điều trị phù hợp",
                    "Theo dõi sau buổi tư vấn",
                    "Lịch sử tư vấn được lưu trữ",
                  ].map(f => (
                    <li key={f} className="flex items-start gap-3 text-sm">
                      <CheckCircle className="w-4 h-4 text-white/80 shrink-0 mt-0.5" />
                      <span className="text-white/90">{f}</span>
                    </li>
                  ))}
                </ul>
                <button onClick={() => setChatOpen(true)}
                  className="w-full bg-white text-primary py-3.5 rounded-xl font-semibold hover:bg-white/90 transition-colors">
                  Tư vấn với bác sĩ
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Doctors */}
      <section id="doctors" className="py-20 bg-primary/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <SectionHeader
            tag="Đội ngũ bác sĩ"
            title="Chuyên môn cao, tận tâm với người bệnh"
            sub="Đội ngũ bác sĩ của MedCare đều có chứng chỉ hành nghề, kinh nghiệm lâu năm tại các bệnh viện lớn."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            {DOCTORS.map(d => (
              <motion.div key={d.name} whileHover={{ y: -4 }} className="bg-card rounded-3xl overflow-hidden border border-border hover:shadow-xl transition-all">
                <div className="relative h-64 bg-secondary">
                  <img
                    src={`https://images.unsplash.com/${d.img}?w=400&h=320&fit=crop&auto=format`}
                    alt={d.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-center gap-1 mb-1">
                      {[1,2,3,4,5].map(i => (
                        <Star key={i} className={`w-3.5 h-3.5 ${i <= Math.round(d.rating) ? "fill-amber-400 text-amber-400" : "text-white/30"}`} />
                      ))}
                      <span className="text-white text-xs ml-1">{d.rating} ({d.reviews})</span>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-base mb-1" style={{ fontFamily: "Lora, serif" }}>{d.name}</h3>
                  <p className="text-primary text-sm font-medium mb-1">{d.specialty}</p>
                  <p className="text-muted-foreground text-sm mb-3">{d.exp} · {d.education}</p>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mb-4">
                    <MapPin className="w-3.5 h-3.5" /> {d.clinic}
                  </div>
                  <button onClick={handleBookingClick}
                    className="w-full bg-secondary text-primary py-2.5 rounded-xl text-sm font-semibold hover:bg-primary/15 transition-colors">
                    Đặt lịch với bác sĩ này
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Clinics */}
      <section id="clinics" className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <SectionHeader
            tag="Cơ sở phòng khám"
            title="4 địa điểm tiện lợi khắp Hà Nội"
            sub="Tất cả cơ sở đều có chỗ đậu xe, thiết bị hiện đại và đội ngũ y tế chuyên nghiệp."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-12">
            {CLINICS.map((c, i) => (
              <motion.div key={c.name} whileHover={{ y: -2 }}
                className="bg-card rounded-2xl p-7 border border-border hover:shadow-lg transition-all flex gap-5">
                <div className="w-12 h-12 rounded-xl shrink-0 flex items-center justify-center text-white font-bold text-lg"
                  style={{ backgroundColor: c.color }}>
                  {i + 1}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-base mb-3" style={{ fontFamily: "Lora, serif" }}>{c.name}</h3>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div className="flex items-start gap-2"><MapPin className="w-4 h-4 shrink-0 mt-0.5 text-primary" />{c.addr}, Hà Nội</div>
                    <div className="flex items-center gap-2"><Phone className="w-4 h-4 text-primary" />{c.phone}</div>
                    <div className="flex items-center gap-2"><Clock className="w-4 h-4 text-primary" />{c.hours} — Thứ 2 đến Chủ nhật</div>
                  </div>
                  <button onClick={handleBookingClick}
                    className="mt-4 text-primary text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all">
                    Đặt lịch tại đây <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 bg-primary/5">
        <div className="max-w-3xl mx-auto px-6">
          <SectionHeader
            tag="Câu hỏi thường gặp"
            title="Giải đáp những thắc mắc phổ biến"
            sub="Chúng tôi cam kết minh bạch về cách hoạt động, bảo mật dữ liệu, và giới hạn của dịch vụ."
          />
          <div className="mt-12 space-y-3">
            {FAQS.map((item, i) => (
              <div key={i} className="bg-card rounded-2xl border border-border overflow-hidden">
                <button
                  onClick={() => setFaqOpen(faqOpen === i ? null : i)}
                  className="w-full flex items-center justify-between px-7 py-5 text-left hover:bg-secondary/40 transition-colors">
                  <span className="font-semibold text-sm pr-4">{item.q}</span>
                  <ChevronDown className={`w-5 h-5 text-muted-foreground shrink-0 transition-transform duration-200 ${faqOpen === i ? "rotate-180" : ""}`} />
                </button>
                {faqOpen === i && (
                  <div className="px-7 pb-6">
                    <div className="h-px bg-border mb-4" />
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="bg-primary rounded-3xl px-10 py-14 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-32 -translate-y-32" />
            <div className="absolute bottom-0 right-0 w-80 h-80 bg-white/5 rounded-full translate-x-40 translate-y-40" />
            <div className="relative">
              <div className="text-white/70 text-sm font-semibold mb-3 uppercase tracking-widest">Bắt đầu ngay hôm nay</div>
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4" style={{ fontFamily: "Lora, serif" }}>
                Đừng để lo lắng kéo dài —<br />hãy để chúng tôi đồng hành
              </h2>
              <p className="text-white/75 mb-8 max-w-xl mx-auto">
                Tư vấn chatbot miễn phí ngay bây giờ, hoặc đặt lịch khám trực tiếp tại cơ sở gần nhất.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <button onClick={() => setChatOpen(true)}
                  className="flex items-center gap-2 bg-white text-primary px-7 py-3.5 rounded-xl font-semibold hover:bg-white/90 transition-colors">
                  <MessageCircle className="w-5 h-5" /> Tư vấn miễn phí
                </button>
                <button onClick={handleBookingClick}
                  className="flex items-center gap-2 border-2 border-white/40 text-white px-7 py-3.5 rounded-xl font-semibold hover:bg-white/10 transition-colors">
                  <Calendar className="w-5 h-5" /> Đặt lịch khám
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-white/80 py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
            <div className="md:col-span-1">
              <div className="text-white font-bold text-xl mb-3" style={{ fontFamily: "Lora, serif" }}>MedCare</div>
              <p className="text-sm leading-relaxed mb-4">Chuỗi phòng khám gia đình hàng đầu Hà Nội — kết hợp công nghệ AI và đội ngũ bác sĩ chuyên nghiệp.</p>
              <div className="flex items-center gap-2 text-xs">
                <Lock className="w-3.5 h-3.5" />
                <span>Dữ liệu sức khỏe được bảo mật và mã hóa</span>
              </div>
            </div>
            <div>
              <div className="font-semibold text-white mb-4">Dịch vụ</div>
              <ul className="space-y-2.5 text-sm">
                {["Nội khoa tổng quát", "Tim mạch", "Nhi khoa", "Xét nghiệm", "Tiêm chủng"].map(s => (
                  <li key={s}><a href="#services" className="hover:text-white transition-colors">{s}</a></li>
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
                <div className="flex items-center gap-2"><MapPin className="w-4 h-4" /> 4 cơ sở tại Hà Nội</div>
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
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
            <div>© 2026 MedCare Family Clinics. Bảo lưu mọi quyền.</div>
            <div className="flex items-center gap-2 text-amber-400">
              <AlertTriangle className="w-3.5 h-3.5" />
              Chatbot không thay thế bác sĩ. Cấp cứu: gọi 115
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Chatbot Button */}
      {!chatOpen && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.4 }}
          className="fixed bottom-6 right-6 z-50"
        >
          <button
            onClick={() => setChatOpen(true)}
            className="relative flex items-center gap-3 bg-primary text-white pl-3 pr-5 py-3 rounded-full shadow-2xl hover:bg-primary/90 transition-all hover:-translate-y-0.5 hover:shadow-xl"
            style={{ boxShadow: "0 8px 32px color-mix(in srgb, var(--primary) 40%, transparent)" }}
          >
            <div className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center shrink-0">
              <MessageCircle className="w-5 h-5 text-white" />
            </div>
            <div className="text-left">
              <div className="text-sm font-semibold leading-tight">Tư vấn sức khỏe</div>
              <div className="text-xs text-white/70 leading-tight">Miễn phí · AI hỗ trợ</div>
            </div>
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-accent rounded-full border-2 border-white" style={{ animation: "pulse 2s infinite" }} />
          </button>
        </motion.div>
      )}

      {/* Chatbot Panel */}
      {chatOpen && (
        <motion.div
          initial={{ opacity: 0, y: 32, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 32, scale: 0.96 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className="fixed bottom-6 right-6 z-50 bg-card rounded-3xl shadow-2xl overflow-hidden border border-border flex flex-col"
          style={{ width: 440, height: chatMinimized ? "auto" : chatStep === 0 ? "auto" : 600 }}
        >
          {/* Chat header */}
          <div className="bg-primary px-5 py-4 flex items-center gap-3 shrink-0">
            <div className="relative w-10 h-10 bg-white/20 rounded-full flex items-center justify-center shrink-0">
              <MessageCircle className="w-5 h-5 text-white" />
              <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-green-400 rounded-full border-2 border-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-white font-semibold text-sm">Trợ lý MedCare</div>
              <div className="text-white/70 text-xs">Hỗ trợ khảo sát triệu chứng · Miễn phí</div>
            </div>
            <div className="flex items-center gap-1.5">
              {chatStep > 0 && !chatMinimized && (
                <button
                  onClick={resetChat}
                  title="Bắt đầu lại"
                  className="w-8 h-8 flex items-center justify-center rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-all"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              )}
              <button
                onClick={() => setChatMinimized(m => !m)}
                title={chatMinimized ? "Mở rộng" : "Thu nhỏ"}
                className="w-8 h-8 flex items-center justify-center rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-all"
              >
                {chatMinimized ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
              <button onClick={() => { setChatOpen(false); setChatMinimized(false); }} className="w-8 h-8 flex items-center justify-center rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-all">
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {!chatMinimized && chatStep === 0 ? (
            /* ── Bước 0: Chọn triệu chứng ── */
            <div className="flex flex-col">
              {/* Bot greeting */}
              <div className="px-5 pt-5 pb-3">
                <div className="flex gap-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                    <MessageCircle className="w-4 h-4 text-primary" />
                  </div>
                  <div className="bg-secondary rounded-2xl rounded-tl-sm px-4 py-3 text-sm text-foreground leading-relaxed flex-1">
                    Xin chào! Hôm nay bạn đang gặp vấn đề gì? Chọn triệu chứng hoặc gõ mô tả bên dưới để tôi hỗ trợ.
                  </div>
                </div>
              </div>

              {/* Symptom grid */}
              <div className="px-4 pb-2 grid grid-cols-2 gap-2">
                {SYMPTOM_OPTS.map(opt => (
                  <button
                    key={opt.label}
                    onClick={() => handleOption(opt.label)}
                    className={`flex items-center gap-3 text-left px-4 py-3.5 rounded-2xl border border-border transition-all hover:-translate-y-0.5 hover:shadow-md active:scale-[0.98] group${opt.full ? " col-span-2" : ""}`}
                    style={{ background: "var(--secondary)" }}
                    onMouseEnter={e => {
                      (e.currentTarget as HTMLButtonElement).style.background = "color-mix(in srgb, var(--primary) 8%, var(--secondary))";
                      (e.currentTarget as HTMLButtonElement).style.borderColor = "color-mix(in srgb, var(--primary) 40%, transparent)";
                    }}
                    onMouseLeave={e => {
                      (e.currentTarget as HTMLButtonElement).style.background = "var(--secondary)";
                      (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--border)";
                    }}
                  >
                    <span className="text-2xl leading-none shrink-0">{opt.icon}</span>
                    <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">{opt.label}</span>
                  </button>
                ))}
              </div>

              {/* Type custom input */}
              <div className="px-4 pb-4 pt-2">
                <form onSubmit={e => { e.preventDefault(); if (userInput.trim()) handleOption(userInput.trim()); setUserInput(""); }} className="flex items-center gap-2 bg-muted rounded-2xl px-4 py-2 border border-border focus-within:border-primary/40 transition-colors">
                  <input
                    value={userInput}
                    onChange={e => setUserInput(e.target.value)}
                    placeholder="Hoặc mô tả triệu chứng của bạn..."
                    className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground/60"
                  />
                  <button type="submit" disabled={!userInput.trim()}
                    className="w-8 h-8 flex items-center justify-center rounded-xl bg-primary text-white disabled:opacity-30 hover:bg-primary/90 transition-all shrink-0">
                    <SendHorizontal className="w-3.5 h-3.5" />
                  </button>
                </form>
                <div className="flex items-center justify-center gap-1.5 mt-3 text-xs text-muted-foreground">
                  <Lock className="w-3 h-3" /> Bảo mật · Không chẩn đoán bệnh · Cấp cứu: 115
                </div>
              </div>
            </div>
          ) : chatMinimized ? null : (
            /* ── Bước 1+: Cuộc trò chuyện ── */
            <>
              {/* Disclaimer */}
              <div className="bg-amber-50 border-b border-amber-100 px-4 py-2.5 flex gap-2 shrink-0">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <p className="text-xs text-amber-800">Chatbot hỗ trợ khảo sát ban đầu, <strong>không thay thế bác sĩ</strong>. Cấp cứu: gọi 115</p>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {msgs.map((m, i) => (
                  <div key={i}>
                    {m.from === "bot" ? (
                      <div className="flex gap-2.5">
                        <div className="w-7 h-7 bg-primary/10 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                          <MessageCircle className="w-3.5 h-3.5 text-primary" />
                        </div>
                        <div className="flex flex-col gap-1.5 flex-1">
                          {m.isWarning ? (
                            <div className="bg-red-50 border border-red-200 rounded-2xl rounded-tl-sm px-4 py-3 text-sm text-red-800 font-medium">
                              {m.text}
                            </div>
                          ) : (
                            <div className="bg-secondary rounded-2xl rounded-tl-sm px-4 py-3 text-sm text-foreground leading-relaxed max-w-xs">
                              {m.text}
                            </div>
                          )}
                          {m.options && (
                            <div className="flex flex-wrap gap-2 mt-1">
                              {m.options.map(o => (
                                <button key={o} onClick={() => handleOption(o)}
                                  className="bg-secondary text-primary text-xs px-3.5 py-2 rounded-full font-medium border border-primary/20 hover:bg-primary/10 transition-colors text-left">
                                  {o}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    ) : (
                      <div className="flex justify-end">
                        <div className="bg-primary text-white rounded-2xl rounded-tr-sm px-4 py-3 text-sm max-w-xs leading-relaxed">
                          {m.text}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
                <div ref={chatEndRef} />
              </div>

              {/* Footer — text input */}
              <div className="border-t border-border px-4 py-3 shrink-0 space-y-2.5">
                <form onSubmit={e => { e.preventDefault(); handleSend(); }} className="flex items-center gap-2">
                  <input
                    ref={chatInputRef}
                    value={userInput}
                    onChange={e => setUserInput(e.target.value)}
                    placeholder="Nhập tin nhắn của bạn..."
                    disabled={chatStep >= 5}
                    className="flex-1 bg-muted rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/30 placeholder:text-muted-foreground/60 disabled:opacity-50 transition-all border border-transparent focus:border-primary/20"
                  />
                  <button type="submit" disabled={!userInput.trim() || chatStep >= 5}
                    className="w-9 h-9 flex items-center justify-center rounded-xl bg-primary text-white hover:bg-primary/90 disabled:opacity-40 transition-all shrink-0">
                    <SendHorizontal className="w-4 h-4" />
                  </button>
                </form>
                <div className="flex items-center justify-center gap-1 text-xs text-muted-foreground">
                  <Lock className="w-3 h-3" /> Thông tin được mã hóa và bảo mật
                </div>
              </div>
            </>
          )}
        </motion.div>
      )}

      {loginOpen && (
        <LoginModal
          onClose={() => { setLoginOpen(false); if (!currentRole) setPendingBooking(false); }}
          onLogin={handleLogin}
          hint={pendingBooking ? "Đăng nhập để tiếp tục đặt lịch khám" : undefined}
          defaultRole={pendingBooking ? "patient" : undefined}
        />
      )}
    </div>
  );
}

// ── Sub-components ────────────────────────────────────────────────────────────

function Header({ navLinks, navOpen, setNavOpen, onBookingClick, onLoginClick }: {
  navLinks: { label: string; href: string }[];
  navOpen: boolean;
  setNavOpen: (v: boolean) => void;
  onBookingClick: () => void;
  onLoginClick: () => void;
}) {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-background/90 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 h-16 flex items-center justify-between">
        <a href="#home" className="font-bold text-xl text-primary" style={{ fontFamily: "Lora, serif" }}>
          MedCare
        </a>
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map(l => (
            <a key={l.label} href={l.href}
              className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary rounded-lg transition-all">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="hidden lg:flex items-center gap-3">
          <button onClick={onLoginClick} className="text-sm font-medium text-muted-foreground hover:text-foreground px-4 py-2 rounded-lg hover:bg-secondary transition-colors">
            Đăng nhập
          </button>
          <button onClick={onBookingClick}
            className="bg-primary text-primary-foreground px-5 py-2 rounded-xl text-sm font-semibold hover:bg-primary/90 transition-colors">
            Đặt lịch khám
          </button>
        </div>
        <button onClick={() => setNavOpen(!navOpen)} className="lg:hidden p-2 rounded-lg hover:bg-secondary transition-colors">
          {navOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>
      {navOpen && (
        <div className="lg:hidden bg-background border-t border-border px-6 py-4 space-y-1">
          {navLinks.map(l => (
            <a key={l.label} href={l.href} onClick={() => setNavOpen(false)}
              className="block px-4 py-2.5 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary rounded-lg transition-colors">
              {l.label}
            </a>
          ))}
          <div className="pt-3 border-t border-border space-y-2">
            <button onClick={() => { onLoginClick(); setNavOpen(false); }} className="w-full text-center text-sm font-medium text-primary border border-primary/30 py-2.5 rounded-xl hover:bg-primary/5 transition-colors">
              Đăng nhập
            </button>
            <button onClick={() => { onBookingClick(); setNavOpen(false); }}
              className="w-full bg-primary text-white py-2.5 rounded-xl text-sm font-semibold hover:bg-primary/90 transition-colors">
              Đặt lịch khám
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

function SectionHeader({ tag, title, sub, left = false }: { tag: string; title: string; sub: string; left?: boolean }) {
  return (
    <div className={left ? "" : "text-center"}>
      <div className={`inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-4`}>
        {tag}
      </div>
      <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-4" style={{ fontFamily: "Lora, serif" }}>{title}</h2>
      <p className={`text-muted-foreground leading-relaxed ${left ? "max-w-lg" : "max-w-2xl mx-auto"}`}>{sub}</p>
    </div>
  );
}

function BotBubble({ text }: { text: string }) {
  return (
    <div className="bg-secondary rounded-2xl rounded-tl-sm px-4 py-3 text-sm text-foreground max-w-xs leading-relaxed">
      {text}
    </div>
  );
}

function UserBubble({ text }: { text: string }) {
  return (
    <div className="flex justify-end">
      <div className="bg-primary text-white rounded-2xl rounded-tr-sm px-4 py-3 text-sm max-w-xs leading-relaxed">
        {text}
      </div>
    </div>
  );
}
