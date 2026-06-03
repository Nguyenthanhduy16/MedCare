import { useState, useRef, useMemo, useEffect } from "react";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceLine, Cell,
} from "recharts";
import {
  Calendar, MessageCircle, Stethoscope, Search, Star,
  LogOut, Bell, Clock, MapPin, Phone, Heart, Activity,
  ChevronRight, CheckCircle, Lock,
  Bot, FileText, User, Video, Shield, CreditCard, Settings,
  Users, Tag, Building2, X,
  AlertTriangle, Mic, MicOff, Volume2, Upload, BookOpen, ChevronDown,
} from "lucide-react";
import { BookingPage, type BookingPrefill } from "./BookingPage";
import { ProfilePage } from "./ProfilePage";
import { DoctorsPage } from "./DoctorsPage";
import { ClinicsPage } from "./ClinicsPage";
import { PricingPage } from "./PricingPage";
import {
  ChatbotWidget, PhoneCallOverlay,
  type DoctorInfo, type Conversation, type ConvMsg,
} from "./ChatWidgets";
import { DoctorMessagesPage } from "./DoctorMessagesPage";
import { MyAppointmentsPage } from "./MyAppointmentsPage";

// ── Mock Data ─────────────────────────────────────────────────────────────────

const UPCOMING_APPT = {
  type: "Khám tổng quát",
  doctor: "BS. Trần Trọng Tú",
  time: "08:00 – 09:30",
  room: "Phòng 204",
  date: "Thứ Sáu, 22/05/2026",
};

// ── Quick search data ─────────────────────────────────────────────────────────
const QS_DOCTORS = [
  { name: "BS. Trần Trọng Tú",   specialty: "Nội khoa tổng quát", rating: 4.9, photo: "photo-1559839734-2b71ea197ec2" },
  { name: "BS. Nguyễn Thị Lan",  specialty: "Tim mạch",            rating: 4.8, photo: "photo-1594824476967-48c8b964273f" },
  { name: "BS. Lê Minh Khoa",    specialty: "Răng Hàm Mặt",        rating: 4.7, photo: "photo-1612349317150-e413f6a5b16d" },
  { name: "BS. Phạm Thu Hà",     specialty: "Nhi khoa",            rating: 4.9, photo: "photo-1580489944761-15a19d654956" },
  { name: "BS. Hoàng Văn Nam",   specialty: "Tai Mũi Họng",        rating: 4.6, photo: "photo-1507003211169-0a1dd7228f2d" },
  { name: "BS. Trần Minh Đức",   specialty: "Da liễu",             rating: 4.8, photo: "photo-1507003211169-0a1dd7228f2d" },
  { name: "BS. Vũ Thị Bích",     specialty: "Sản phụ khoa",        rating: 4.7, photo: "photo-1594824476967-48c8b964273f" },
  { name: "BS. Đinh Quang Huy",  specialty: "Thần kinh",           rating: 4.5, photo: "photo-1559839734-2b71ea197ec2" },
];
const QS_SERVICES = [
  { name: "Khám tổng quát cơ bản",       price: "300.000đ", specialty: "Nội khoa" },
  { name: "Xét nghiệm máu tổng quát",    price: "450.000đ", specialty: "Xét nghiệm" },
  { name: "Siêu âm bụng tổng quát",      price: "380.000đ", specialty: "Nội khoa" },
  { name: "Điện tâm đồ (ECG)",            price: "250.000đ", specialty: "Tim mạch" },
  { name: "Khám da liễu chuyên sâu",     price: "350.000đ", specialty: "Da liễu" },
  { name: "Khám Nhi định kỳ",            price: "280.000đ", specialty: "Nhi khoa" },
  { name: "Khám tai mũi họng",           price: "320.000đ", specialty: "Tai Mũi Họng" },
  { name: "Tiêm chủng vắc-xin",          price: "Theo loại", specialty: "Tiêm chủng" },
  { name: "Chụp X-quang ngực",           price: "220.000đ", specialty: "Nội khoa" },
  { name: "Khám răng – lấy cao răng",    price: "200.000đ", specialty: "Răng Hàm Mặt" },
];
const QS_SPECIALTIES = [
  "Tim mạch", "Nhi khoa", "Tai Mũi Họng", "Nội khoa tổng quát",
  "Da liễu", "Răng Hàm Mặt", "Xét nghiệm", "Tiêm chủng", "Thần kinh", "Sản phụ khoa",
];
const QS_CLINICS = [
  { name: "Chi nhánh Hoàn Kiếm",    addr: "23 Lý Thường Kiệt, Hoàn Kiếm" },
  { name: "Chi nhánh Ba Đình",    addr: "45 Kim Mã, Ba Đình" },
  { name: "Chi nhánh Hai Bà Trưng",addr: "78 Bạch Mai, Hai Bà Trưng" },
  { name: "Chi nhánh Long Biên",   addr: "12 Nguyễn Văn Cừ, Long Biên" },
];

// ── SOS branches ─────────────────────────────────────────────────────────────
const SOS_BRANCHES = [
  { name: "Chi nhánh Hoàn Kiếm",     addr: "23 Lý Thường Kiệt, Hoàn Kiếm",     phone: "024 3822 1234", lat: 21.0285, lng: 105.8542 },
  { name: "Chi nhánh Ba Đình",     addr: "45 Kim Mã, Ba Đình",  phone: "024 3932 5678", lat: 21.0319, lng: 105.8191 },
  { name: "Chi nhánh Hai Bà Trưng", addr: "78 Bạch Mai, Hai Bà Trưng", phone: "024 3513 9012", lat: 21.0038, lng: 105.8571 },
  { name: "Chi nhánh Long Biên",    addr: "12 Nguyễn Văn Cừ, Long Biên",  phone: "024 3722 3456", lat: 21.0468, lng: 105.8832 },
];

// ── Home care guide articles ──────────────────────────────────────────────────
const CARE_ARTICLES = [
  {
    id: "fever", icon: "🌡️", title: "Xử lý sốt tại nhà", color: "#C85A32",
    points: [
      "Cho người bệnh uống nhiều nước (nước lọc, nước trái cây, nước điện giải ORS)",
      "Dùng khăn ấm (không phải lạnh) lau trán, nách và bẹn mỗi 15–20 phút",
      "Paracetamol: 10–15 mg/kg cân nặng, cách nhau tối thiểu 4–6 giờ",
      "Đến cơ sở y tế khi sốt trên 39°C hoặc kéo dài hơn 3 ngày liên tiếp",
      "Không ủ ấm quá kỹ, mặc quần áo thoáng mát để thải nhiệt",
    ],
  },
  {
    id: "flu", icon: "🤧", title: "Cảm cúm thông thường", color: "#4F46E5",
    points: [
      "Nghỉ ngơi đủ giấc, hạn chế tiếp xúc người khác trong 5–7 ngày đầu",
      "Uống nhiều nước ấm, nước gừng mật ong hoặc nước chanh ấm",
      "Xịt nước muối sinh lý vệ sinh mũi họng 2–3 lần/ngày",
      "Dùng thuốc hạ sốt, giảm đau (Paracetamol) theo chỉ định khi cần",
      "Đến khám ngay nếu khó thở, đau ngực, hoặc triệu chứng nặng hơn sau 5 ngày",
    ],
  },
  {
    id: "wound", icon: "🩹", title: "Xử lý vết thương nhỏ", color: "#16A34A",
    points: [
      "Rửa vết thương dưới vòi nước sạch, liên tục ít nhất 5 phút",
      "Sát khuẩn bằng dung dịch Povidone-iodine 10% hoặc cồn 70°",
      "Băng bó bằng gạc tiệt trùng, thay băng 1 lần/ngày hoặc khi bẩn/ướt",
      "Không tự ý lấy dị vật sâu trong vết thương bằng tay",
      "Đến ER nếu vết thương sâu hơn 1 cm, chảy máu không cầm sau 10 phút",
    ],
  },
  {
    id: "nutrition", icon: "🥗", title: "Dinh dưỡng khi ốm", color: "#D97706",
    points: [
      "Ưu tiên thức ăn lỏng, dễ tiêu: cháo, súp, bún nước, cơm mềm",
      "Bổ sung vitamin C từ cam, quýt, bưởi giúp tăng sức đề kháng",
      "Tránh hoàn toàn thức ăn dầu mỡ, cay, nhiều đường khi đang bệnh",
      "Ăn ít nhưng nhiều bữa (5–6 bữa/ngày) thay vì 3 bữa lớn",
      "Bổ sung kẽm từ thịt bò, hải sản, đậu để đẩy nhanh hồi phục",
    ],
  },
];

// ── Voice simulation phrases ──────────────────────────────────────────────────
const VOICE_PHRASES_PT = [
  "Tôi bị đau đầu từ hôm qua, kèm theo chóng mặt nhẹ...",
  "Trẻ nhà tôi bị sốt 38.5 độ, đã uống thuốc nhưng chưa hạ...",
  "Tôi muốn đặt lịch khám tổng quát với bác sĩ nội khoa...",
  "Tôi bị đau bụng dưới bên phải, hơi buồn nôn từ tối qua...",
  "Huyết áp tôi hôm nay đo được 150/90, có cao không bác sĩ?",
];

// ── Health chart data ─────────────────────────────────────────────────────────
const HEART_DATA = [
  { day: "26/05", bpm: 68 },
  { day: "27/05", bpm: 72 },
  { day: "28/05", bpm: 70 },
  { day: "29/05", bpm: 75 },
  { day: "30/05", bpm: 69 },
  { day: "31/05", bpm: 71 },
  { day: "01/06", bpm: 72 },
];

const WEIGHT_DATA = [
  { month: "Th.12", kg: 61.0 },
  { month: "Th.1",  kg: 61.5 },
  { month: "Th.2",  kg: 62.5 },
  { month: "Th.3",  kg: 63.0 },
  { month: "Th.4",  kg: 62.5 },
  { month: "Th.5",  kg: 63.5 },
  { month: "Th.6",  kg: 63.5 },
];

// ── SOS Overlay ───────────────────────────────────────────────────────────────

function haversine(lat1: number, lng1: number, lat2: number, lng2: number) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function SOSOverlay({ onClose, userLocation }: {
  onClose: () => void;
  userLocation: { lat: number; lng: number } | null;
}) {
  const sorted = userLocation
    ? [...SOS_BRANCHES].sort((a, b) =>
        haversine(userLocation.lat, userLocation.lng, a.lat, a.lng) -
        haversine(userLocation.lat, userLocation.lng, b.lat, b.lng))
    : SOS_BRANCHES;
  const nearest = sorted[0];

  return (
    <div className="fixed inset-0 z-[200] flex flex-col items-center justify-center p-6" style={{ background: "rgba(120,0,0,0.97)" }}>
      <style>{`@keyframes sos-blink { 0%,100%{opacity:1} 50%{opacity:0.55} }`}</style>
      <div className="w-full max-w-sm">
        <div className="text-center mb-8" style={{ animation: "sos-blink 1.4s ease-in-out infinite" }}>
          <div className="text-7xl font-black text-white tracking-[0.2em]">SOS</div>
          <p className="text-red-200 text-sm mt-2">Tình huống khẩn cấp — Chọn hành động ngay</p>
        </div>

        <div className="space-y-3 mb-6">
          <a href="tel:115"
            className="flex items-center justify-center gap-3 w-full py-5 rounded-2xl font-black text-xl text-white shadow-2xl active:scale-95 transition-transform"
            style={{ background: "#DC2626", fontSize: "1.2rem" }}>
            <Phone size={24} /> GỌI CẤP CỨU 115
          </a>
          <a href={`tel:${nearest.phone.replace(/\s/g, "")}`}
            className="flex items-center justify-center gap-3 w-full py-4 rounded-2xl font-bold text-lg shadow-lg active:scale-95 transition-transform"
            style={{ background: "white", color: "#1C3328" }}>
            <Phone size={20} /> GỌI HOTLINE PHÒNG KHÁM
          </a>
        </div>

        <div className="bg-white/10 rounded-2xl p-4 mb-5">
          <div className="flex items-center gap-2 mb-2">
            <MapPin size={13} className="text-red-300" />
            <span className="text-red-200 text-xs font-bold">
              {userLocation ? "Chi nhánh gần nhất (GPS)" : "Chi nhánh MedCare"}
            </span>
          </div>
          <p className="text-white font-bold text-base">{nearest.name}</p>
          <p className="text-red-200 text-sm mt-0.5">{nearest.addr}</p>
          <p className="text-red-200 text-sm">{nearest.phone}</p>
          {userLocation && (
            <p className="text-xs text-white/50 mt-1">
              ≈ {haversine(userLocation.lat, userLocation.lng, nearest.lat, nearest.lng).toFixed(1)} km từ vị trí của bạn
            </p>
          )}
        </div>

        <button onClick={onClose}
          className="w-full py-3 rounded-xl text-sm font-semibold text-white/60 hover:text-white border border-white/20 transition-colors">
          Đóng lại
        </button>
      </div>
    </div>
  );
}

// ── Voice Input Widget ────────────────────────────────────────────────────────

function VoiceInputWidget() {
  const [phase, setPhase] = useState<"idle" | "recording" | "done">("idle");
  const [transcript, setTranscript] = useState("");
  const [speed, setSpeed] = useState<"slow" | "normal">("normal");
  const [speaking, setSpeaking] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startRecording = () => {
    setPhase("recording");
    setTranscript("");
    const phrase = VOICE_PHRASES_PT[Math.floor(Math.random() * VOICE_PHRASES_PT.length)];
    let i = 0;
    intervalRef.current = setInterval(() => {
      i++;
      setTranscript(phrase.slice(0, i));
      if (i >= phrase.length) {
        if (intervalRef.current) clearInterval(intervalRef.current);
        setPhase("done");
      }
    }, 55);
  };

  const stopRecording = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setPhase("done");
  };

  const playResponse = () => {
    setSpeaking(true);
    setTimeout(() => setSpeaking(false), speed === "slow" ? 5000 : 3000);
  };

  const AI_REPLY = "Cảm ơn bạn đã mô tả triệu chứng. Dựa trên thông tin bạn cung cấp, tôi khuyến nghị đặt lịch khám với bác sĩ nội khoa để được tư vấn trực tiếp. Bạn có muốn tôi đặt lịch ngay không?";
  const BARS = [4, 7, 3, 9, 5, 11, 6, 8, 4, 10, 6, 8, 3];

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
      <style>{`@keyframes wave-bar { 0%{transform:scaleY(0.4)} 100%{transform:scaleY(1.2)} }`}</style>
      <div className="flex items-center gap-2 mb-3">
        <Mic size={15} style={{ color: "#16594A" }} />
        <h3 className="font-semibold text-sm text-gray-800">Mô tả triệu chứng bằng giọng nói</h3>
      </div>

      <div className="flex flex-col items-center py-3">
        <button
          onClick={phase === "recording" ? stopRecording : startRecording}
          className="relative w-20 h-20 rounded-full flex items-center justify-center shadow-lg transition-all hover:scale-105 active:scale-95"
          style={{ background: phase === "recording" ? "#EF4444" : "#16594A" }}>
          {phase === "recording" ? <MicOff size={26} className="text-white" /> : <Mic size={26} className="text-white" />}
          {phase === "recording" && (
            <span className="absolute inset-0 rounded-full animate-ping opacity-25" style={{ background: "#EF4444" }} />
          )}
        </button>

        {phase === "recording" && (
          <div className="flex items-end gap-1 mt-4 h-8">
            {BARS.map((h, i) => (
              <div key={i} className="w-1.5 rounded-full" style={{
                height: `${h * 2}px`,
                background: "#16594A",
                opacity: 0.6 + (i % 3) * 0.13,
                animation: `wave-bar 0.7s ease-in-out ${i * 0.055}s infinite alternate`,
              }} />
            ))}
          </div>
        )}

        <p className="text-xs text-gray-400 mt-3 text-center leading-snug">
          {phase === "idle" ? "Nhấn để nói — Hỗ trợ tiếng Việt" :
           phase === "recording" ? "Đang nghe... Nhấn lại để dừng" :
           "Đã nhận giọng nói thành công"}
        </p>
      </div>

      {transcript && (
        <div className="bg-gray-50 rounded-xl px-4 py-3 mb-3 text-sm text-gray-700 leading-relaxed italic">
          "{transcript}"
          {phase === "recording" && <span className="inline-block w-0.5 h-4 bg-gray-500 ml-0.5 align-middle animate-pulse" />}
        </div>
      )}

      {phase === "done" && transcript && (
        <div className="bg-[#16594A]/5 border border-[#16594A]/20 rounded-xl p-3 mb-3">
          <div className="flex items-start gap-2">
            <Bot size={14} style={{ color: "#16594A" }} className="mt-0.5 shrink-0" />
            <p className="text-xs text-gray-600 leading-relaxed">{AI_REPLY}</p>
          </div>
          <div className="flex items-center gap-2 mt-3 pt-2.5 border-t border-[#16594A]/10">
            <button onClick={playResponse}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white"
              style={{ background: speaking ? "#4F46E5" : "#16594A" }}>
              <Volume2 size={11} />
              {speaking ? "Đang phát..." : "Nghe câu trả lời"}
            </button>
            <div className="flex items-center gap-1 ml-auto">
              <span className="text-[10px] text-gray-400 mr-0.5">Tốc độ:</span>
              {(["slow", "normal"] as const).map(s => (
                <button key={s} onClick={() => setSpeed(s)}
                  className="text-[10px] px-2 py-0.5 rounded-full font-semibold transition-colors"
                  style={speed === s ? { background: "#16594A", color: "white" } : { background: "#F3F4F6", color: "#6B7280" }}>
                  {s === "slow" ? "Chậm" : "Bình thường"}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {phase !== "idle" && (
        <button onClick={() => { setPhase("idle"); setTranscript(""); }}
          className="w-full text-[11px] text-gray-400 hover:text-gray-600 py-1 transition-colors">
          Bắt đầu lại
        </button>
      )}
    </div>
  );
}

// ── Express Booking Card ──────────────────────────────────────────────────────

function ExpressBookingCard({ onConfirm }: { onConfirm: () => void }) {
  const [phase, setPhase] = useState<"idle" | "processing" | "done">("idle");
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = () => {
    setPhase("processing");
    setTimeout(() => setPhase("done"), 2200);
  };

  if (phase === "done") {
    return (
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <div className="flex items-center gap-2 mb-3">
          <CheckCircle size={16} className="text-green-600" />
          <h3 className="font-semibold text-sm text-gray-800">Đã trích xuất thông tin</h3>
        </div>
        <div className="bg-gray-50 rounded-xl p-3 mb-4 space-y-2">
          {[
            ["Họ tên", "Nguyễn Văn An"],
            ["Mã BHYT", "DN4050123456789"],
            ["Chuyên khoa", "Nội khoa tổng quát"],
            ["Bác sĩ gợi ý", "BS. Trần Trọng Tú"],
            ["Khung giờ", "08:00 – Thứ Hai, 08/06/2026"],
          ].map(([label, value]) => (
            <div key={label} className="flex items-center gap-2 text-xs">
              <span className="text-gray-400 w-24 shrink-0">{label}:</span>
              <span className="font-semibold text-gray-800">{value}</span>
            </div>
          ))}
        </div>
        <button onClick={onConfirm}
          className="w-full py-3 rounded-xl text-sm font-bold text-white hover:opacity-90 transition-opacity"
          style={{ background: "#16594A" }}>
          ✓ Xác nhận đặt lịch ngay
        </button>
        <button onClick={() => setPhase("idle")}
          className="w-full mt-2 py-1.5 text-xs text-gray-400 hover:text-gray-600 transition-colors">
          Nhập lại
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
      <div className="flex items-center gap-2 mb-1">
        <Upload size={14} style={{ color: "#C85A32" }} />
        <h3 className="font-semibold text-sm text-gray-800">Đặt lịch 1-Click</h3>
        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full" style={{ background: "#C85A32", color: "white" }}>OCR</span>
      </div>
      <p className="text-xs text-gray-400 mb-3 leading-snug">Chụp ảnh thẻ BHYT hoặc toa thuốc cũ — hệ thống tự điền form đặt lịch</p>

      <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFile} />

      {phase === "idle" ? (
        <button onClick={() => fileRef.current?.click()}
          className="w-full border-2 border-dashed rounded-xl py-5 flex flex-col items-center gap-2 transition-all hover:border-[#C85A32]/50 hover:bg-[#C85A32]/5"
          style={{ borderColor: "#E5E7EB" }}>
          <div className="w-11 h-11 rounded-full bg-gray-100 flex items-center justify-center">
            <Upload size={20} className="text-gray-400" />
          </div>
          <span className="text-sm text-gray-500 font-medium">Kéo thả hoặc chọn ảnh</span>
          <span className="text-xs text-gray-400">Thẻ BHYT · Toa thuốc · CMND</span>
        </button>
      ) : (
        <div className="w-full border-2 border-dashed rounded-xl py-5 flex flex-col items-center gap-2" style={{ borderColor: "#16594A" }}>
          <div className="w-11 h-11 rounded-full flex items-center justify-center" style={{ background: "#16594A1A", animation: "spin 1.5s linear infinite" }}>
            <Stethoscope size={20} style={{ color: "#16594A" }} />
          </div>
          <span className="text-sm font-medium" style={{ color: "#16594A" }}>Đang phân tích ảnh...</span>
          <span className="text-xs text-gray-400">Trích xuất thông tin bệnh nhân bằng AI</span>
        </div>
      )}
    </div>
  );
}

// ── Home Care Guide ───────────────────────────────────────────────────────────

function HomeCareGuide() {
  const [expanded, setExpanded] = useState<string | null>("fever");
  const [weight, setWeight] = useState(15);
  const dose = Math.round(weight * 12.5);

  return (
    <div className="max-w-5xl mx-auto px-6 py-8">
      <div className="mb-6">
        <h1 className="text-2xl text-gray-900" style={{ fontFamily: "Lora, serif" }}>
          Cẩm nang chăm sóc tại nhà
        </h1>
        <p className="text-sm text-gray-500 mt-1">Hướng dẫn sơ cứu & chăm sóc đơn giản — Dành cho mọi người, không cần đăng nhập</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Articles */}
        <div className="lg:col-span-2 space-y-3">
          {CARE_ARTICLES.map(art => (
            <div key={art.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <button
                onClick={() => setExpanded(expanded === art.id ? null : art.id)}
                className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{art.icon}</span>
                  <span className="font-semibold text-gray-800">{art.title}</span>
                </div>
                <ChevronDown size={16} className="text-gray-400 transition-transform shrink-0"
                  style={{ transform: expanded === art.id ? "rotate(180deg)" : "rotate(0deg)" }} />
              </button>
              {expanded === art.id && (
                <div className="px-5 pb-5 border-t border-gray-100">
                  <ul className="mt-4 space-y-3">
                    {art.points.map((point, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-[11px] font-bold text-white"
                          style={{ background: art.color }}>
                          {i + 1}
                        </div>
                        <span className="text-sm text-gray-600 leading-relaxed">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Sidebar: fever calculator */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xl">🌡️</span>
              <div>
                <h3 className="font-semibold text-sm text-gray-800">Tính liều hạ sốt</h3>
                <p className="text-xs text-gray-400">Paracetamol cho trẻ em</p>
              </div>
            </div>

            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-medium text-gray-600">Cân nặng của trẻ</label>
                <span className="text-xl font-black" style={{ color: "#C85A32" }}>{weight} kg</span>
              </div>
              <input
                type="range" min={3} max={60} step={1} value={weight}
                onChange={e => setWeight(Number(e.target.value))}
                className="w-full accent-[#C85A32] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-gray-400 mt-1">
                <span>3 kg</span><span>60 kg</span>
              </div>
            </div>

            <div className="rounded-xl p-4 text-center mb-3" style={{ background: "#C85A321A" }}>
              <p className="text-xs text-gray-500 mb-1">Liều Paracetamol (10–15 mg/kg)</p>
              <p className="text-4xl font-black" style={{ color: "#C85A32" }}>{dose} <span className="text-lg font-bold">mg</span></p>
              <p className="text-xs text-gray-500 mt-1">Uống mỗi 4–6 giờ khi sốt trên 38°C</p>
            </div>

            <p className="text-[11px] text-gray-400 leading-relaxed">
              ⚠️ Chỉ mang tính tham khảo. Hỏi bác sĩ trước khi dùng thuốc cho trẻ dưới 3 tháng tuổi.
            </p>
          </div>

          <div className="rounded-2xl p-4 border" style={{ background: "#16594A0D", borderColor: "#16594A30" }}>
            <div className="flex items-center gap-2 mb-2">
              <BookOpen size={14} style={{ color: "#16594A" }} />
              <span className="text-xs font-bold" style={{ color: "#16594A" }}>Lưu ý quan trọng</span>
            </div>
            <ul className="space-y-1.5 text-xs text-gray-600">
              <li>✓ Đọc kỹ hướng dẫn sử dụng thuốc trước khi dùng</li>
              <li>✓ Gọi 115 ngay nếu có dấu hiệu nguy hiểm tính mạng</li>
              <li>✓ Không tự ý kết hợp nhiều loại thuốc hạ sốt</li>
              <li>✓ Thông tin này không thay thế khám và tư vấn bác sĩ</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeartTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-lg px-3 py-2 text-xs">
      <p className="text-gray-400 mb-0.5">{label}</p>
      <p className="font-bold text-[#16594A]">{payload[0].value} <span className="font-normal text-gray-500">bpm</span></p>
    </div>
  );
}

function WeightTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-lg px-3 py-2 text-xs">
      <p className="text-gray-400 mb-0.5">{label}</p>
      <p className="font-bold text-[#C85A32]">{payload[0].value} <span className="font-normal text-gray-500">kg</span></p>
    </div>
  );
}

function HeartRateChart() {
  return (
    <div className="w-full h-20 mt-1">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={HEART_DATA} margin={{ top: 4, right: 2, left: -32, bottom: 0 }}>
          <defs>
            <linearGradient id="heartGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#16594A" stopOpacity={0.18} />
              <stop offset="95%" stopColor="#16594A" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={true} horizontal={false} stroke="#F0F0F0" strokeDasharray="3 3" />
          <XAxis dataKey="day" tick={{ fontSize: 9, fill: "#9CA3AF" }} tickLine={false} axisLine={false} interval={0} />
          <YAxis domain={[62, 80]} tick={{ fontSize: 9, fill: "#9CA3AF" }} tickLine={false} axisLine={false} tickCount={4} />
          <Tooltip content={<HeartTooltip />} cursor={{ stroke: "#16594A", strokeWidth: 1, strokeDasharray: "3 3" }} />
          <ReferenceLine y={60} stroke="#FCA5A5" strokeDasharray="4 2" strokeWidth={1} />
          <ReferenceLine y={80} stroke="#FCA5A5" strokeDasharray="4 2" strokeWidth={1} />
          <Area type="monotone" dataKey="bpm" stroke="#16594A" strokeWidth={2}
            fill="url(#heartGrad)" dot={{ r: 2.5, fill: "#16594A", strokeWidth: 0 }}
            activeDot={{ r: 4, fill: "#16594A", stroke: "#fff", strokeWidth: 2 }} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

function WeightChart() {
  return (
    <div className="w-full h-20 mt-1">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={WEIGHT_DATA} margin={{ top: 4, right: 2, left: -32, bottom: 0 }} barCategoryGap="30%">
          <CartesianGrid vertical={false} horizontal={true} stroke="#F0F0F0" strokeDasharray="3 3" />
          <XAxis dataKey="month" tick={{ fontSize: 9, fill: "#9CA3AF" }} tickLine={false} axisLine={false} />
          <YAxis domain={[59, 65.5]} tick={{ fontSize: 9, fill: "#9CA3AF" }} tickLine={false} axisLine={false} tickCount={4} />
          <Tooltip content={<WeightTooltip />} cursor={{ fill: "#FFF5F0" }} />
          <Bar dataKey="kg" radius={[3, 3, 0, 0]}>
            {WEIGHT_DATA.map((_, i) => (
              <Cell key={i} fill={i === WEIGHT_DATA.length - 1 ? "#C85A32" : "#F2C4AE"} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

// ── Patient notifications ─────────────────────────────────────────────────────

type PatientNotif = { id: string; type: "appt" | "result" | "msg" | "rx" | "tip"; title: string; body: string; time: string; read: boolean };

const PATIENT_NOTIFS_INIT: PatientNotif[] = [
  { id: "n1", type: "appt",   title: "Nhắc lịch hẹn sắp tới",           body: "Bạn có lịch khám Tổng quát với BS. Trần Trọng Tú vào 08:00 ngày 22/05. Nhớ đến đúng giờ nhé!", time: "1 giờ trước",  read: false },
  { id: "n2", type: "result", title: "Kết quả xét nghiệm đã có",         body: "Kết quả xét nghiệm máu ngày 15/05 đã sẵn sàng. Vào mục Hồ sơ sức khỏe để xem chi tiết.",         time: "3 giờ trước",  read: false },
  { id: "n3", type: "msg",    title: "Tin nhắn từ BS. Trần Trọng Tú",    body: "Anh/chị vào mục Hồ sơ sức khỏe → Kết quả xét nghiệm để xem chi tiết nhé.",                      time: "Hôm qua",      read: false },
  { id: "n4", type: "rx",     title: "Đơn thuốc sẵn sàng",               body: "Đơn thuốc của bạn đã được dược sĩ chuẩn bị xong. Đến chi nhánh Hoàn Kiếm để nhận.",               time: "Hôm qua",      read: true  },
  { id: "n5", type: "tip",    title: "Mẹo sức khỏe hôm nay",             body: "Uống đủ 2 lít nước mỗi ngày giúp cải thiện tuần hoàn máu và giảm nguy cơ sỏi thận.",           time: "2 ngày trước", read: true  },
  { id: "n6", type: "appt",   title: "Xác nhận đặt lịch thành công",     body: "Lịch khám Răng Hàm Mặt với BS. Lê Minh Khoa ngày 28/05 lúc 10:00 đã được xác nhận.",          time: "3 ngày trước", read: true  },
];

const NOTIF_CFG: Record<PatientNotif["type"], { bg: string; color: string; icon: string }> = {
  appt:   { bg: "#EBF5F1", color: "#16594A", icon: "cal"  },
  result: { bg: "#EEF2FF", color: "#4F46E5", icon: "file" },
  msg:    { bg: "#FFF7ED", color: "#D97706", icon: "msg"  },
  rx:     { bg: "#F0FDF4", color: "#16A34A", icon: "rx"   },
  tip:    { bg: "#FFF1F2", color: "#E11D48", icon: "tip"  },
};

function PtNotifIcon({ type }: { type: PatientNotif["type"] }) {
  if (type === "appt")   return <Calendar      size={14} />;
  if (type === "result") return <FileText      size={14} />;
  if (type === "msg")    return <MessageCircle size={14} />;
  if (type === "rx")     return <Shield        size={14} />;
  return <Bell size={14} />;
}

const NOTIF_ACTIONS: Record<PatientNotif["type"], { label: string; icon: string } | null> = {
  appt:   { label: "Xem lịch khám",         icon: "cal"  },
  result: { label: "Xem kết quả",            icon: "file" },
  msg:    { label: "Mở tin nhắn",            icon: "msg"  },
  rx:     { label: "Xem đơn thuốc",          icon: "rx"   },
  tip:    null,
};

function NotifDetailModal({ notif, onClose, onDismiss }: {
  notif: PatientNotif;
  onClose: () => void;
  onDismiss: () => void;
}) {
  const cfg = NOTIF_CFG[notif.type];
  const action = NOTIF_ACTIONS[notif.type];

  const typeLabel: Record<PatientNotif["type"], string> = {
    appt:   "Lịch hẹn",
    result: "Kết quả xét nghiệm",
    msg:    "Tin nhắn",
    rx:     "Đơn thuốc",
    tip:    "Mẹo sức khỏe",
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center"
      style={{ background: "rgba(0,0,0,0.45)" }}
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl shadow-2xl w-[380px] overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        {/* Colored top bar */}
        <div className="px-6 pt-6 pb-5" style={{ background: `linear-gradient(135deg, ${cfg.bg}, white)` }}>
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm"
              style={{ background: cfg.bg, color: cfg.color }}>
              <span style={{ transform: "scale(1.4)", display: "flex" }}>
                <PtNotifIcon type={notif.type} />
              </span>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center rounded-xl bg-white/70 hover:bg-white text-gray-400 hover:text-gray-700 transition-colors shadow-sm"
            >
              <X size={16} />
            </button>
          </div>

          <div className="text-[10px] font-semibold uppercase tracking-widest mb-1" style={{ color: cfg.color }}>
            {typeLabel[notif.type]}
          </div>
          <h3 className="font-bold text-gray-900 text-base leading-snug" style={{ fontFamily: "Lora, serif" }}>
            {notif.title}
          </h3>
          <p className="text-[11px] text-gray-400 mt-1 flex items-center gap-1">
            <Clock size={10} /> {notif.time}
          </p>
        </div>

        {/* Body */}
        <div className="px-6 py-5">
          <p className="text-sm text-gray-700 leading-relaxed">{notif.body}</p>
        </div>

        {/* Actions */}
        <div className="px-6 pb-6 flex flex-col gap-2">
          {action && (
            <button
              onClick={onClose}
              className="w-full py-3 rounded-xl text-sm font-semibold text-white transition-colors"
              style={{ background: cfg.color }}
            >
              {action.label}
            </button>
          )}
          <button
            onClick={() => { onDismiss(); onClose(); }}
            className="w-full py-2.5 rounded-xl text-sm font-medium text-gray-500 hover:bg-gray-50 border border-gray-200 transition-colors"
          >
            Xóa thông báo
          </button>
        </div>
      </div>
    </div>
  );
}

function PatientNotifPanel({ onClose }: { onClose: () => void }) {
  const [notifs, setNotifs] = useState<PatientNotif[]>(PATIENT_NOTIFS_INIT);
  const [selected, setSelected] = useState<PatientNotif | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) onClose();
    };
    setTimeout(() => document.addEventListener("mousedown", handler), 0);
    return () => document.removeEventListener("mousedown", handler);
  }, [onClose]);

  const unread = notifs.filter(n => !n.read).length;
  const markAll = () => setNotifs(p => p.map(n => ({ ...n, read: true })));
  const markOne = (id: string) => setNotifs(p => p.map(n => n.id === id ? { ...n, read: true } : n));
  const dismiss = (id: string) => setNotifs(p => p.filter(n => n.id !== id));

  const handleClick = (n: PatientNotif) => {
    markOne(n.id);
    setSelected(n);
  };

  return (
    <>
      <div ref={panelRef}
        className="absolute right-0 top-full mt-2 w-80 bg-white rounded-2xl border border-gray-200 shadow-2xl z-50 overflow-hidden"
        style={{ minWidth: 320 }}>
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100"
          style={{ background: "linear-gradient(135deg, #16594A10, transparent)" }}>
          <div className="flex items-center gap-2">
            <Bell size={15} style={{ color: "#16594A" }} />
            <span className="font-bold text-gray-800 text-sm" style={{ fontFamily: "Lora, serif" }}>Thông báo</span>
            {unread > 0 && (
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full text-white" style={{ background: "#C85A32" }}>{unread}</span>
            )}
          </div>
          {unread > 0 && (
            <button onClick={markAll} className="text-xs font-semibold hover:underline" style={{ color: "#16594A" }}>
              Đọc tất cả
            </button>
          )}
        </div>

        {/* List */}
        <div className="max-h-80 overflow-y-auto divide-y divide-gray-50">
          {notifs.length === 0 ? (
            <div className="py-12 flex flex-col items-center gap-2 text-center">
              <Bell size={28} className="text-gray-200" />
              <p className="text-sm text-gray-400">Không có thông báo nào</p>
            </div>
          ) : notifs.map(n => {
            const cfg = NOTIF_CFG[n.type];
            return (
              <div key={n.id} onClick={() => handleClick(n)}
                className={`flex items-start gap-3 px-4 py-3 cursor-pointer transition-colors hover:bg-gray-50 ${!n.read ? "bg-blue-50/30" : ""}`}>
                <div className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5"
                  style={{ background: cfg.bg, color: cfg.color }}>
                  <PtNotifIcon type={n.type} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-1">
                    <p className={`text-sm leading-tight ${!n.read ? "font-semibold text-gray-900" : "text-gray-700"}`}>{n.title}</p>
                    {!n.read && <span className="w-2 h-2 rounded-full shrink-0 mt-1" style={{ background: "#16594A" }} />}
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5 leading-snug line-clamp-2">{n.body}</p>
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
      </div>

      {selected && (
        <NotifDetailModal
          notif={selected}
          onClose={() => setSelected(null)}
          onDismiss={() => dismiss(selected.id)}
        />
      )}
    </>
  );
}

// ── Navigation ─────────────────────────────────────────────────────────────────

function UserMenu({ userName, onLogout, onGoProfile, onGoBooking, onGoAppointments }: {
  userName: string; onLogout: () => void; onGoProfile: () => void; onGoBooking: () => void; onGoAppointments: () => void;
}) {
  const [open, setOpen] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const show = () => { if (timerRef.current) clearTimeout(timerRef.current); setOpen(true); };
  const hide = () => { timerRef.current = setTimeout(() => setOpen(false), 150); };

  const menuItems = [
    { icon: User,        label: "Thông tin cá nhân", onClick: () => { onGoProfile(); setOpen(false); } },
    { icon: Calendar,    label: "Lịch khám của tôi",  onClick: () => { onGoAppointments(); setOpen(false); } },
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

function NavBar({ userName, onLogout, activePage, onGoHome, onGoBooking, onGoProfile, onGoDoctors, onGoClinics, onGoPricing, onOpenBot, onOpenDoctor, unreadDoctor, elderlyMode, onToggleElderly, onGoGuide, onGoAppointments }: {
  userName: string; onLogout: () => void; activePage: string;
  onGoHome: () => void; onGoBooking: () => void; onGoProfile: () => void; onGoDoctors: () => void; onGoClinics: () => void; onGoPricing: () => void;
  onOpenBot: () => void; onOpenDoctor: () => void; unreadDoctor: number;
  elderlyMode: boolean; onToggleElderly: () => void; onGoGuide: () => void; onGoAppointments: () => void;
}) {
  const [notifOpen, setNotifOpen] = useState(false);
  const links = elderlyMode
    ? [
        { id: "home",     label: "Trang chủ", action: onGoHome },
        { id: "services", label: "Đặt lịch",  action: onGoBooking },
        { id: "doctors",  label: "Bác sĩ",    action: onGoDoctors },
        { id: "guide",    label: "Cẩm nang",  action: onGoGuide },
      ]
    : [
        { id: "home",     label: "Trang chủ", action: onGoHome },
        { id: "services", label: "Dịch vụ",   action: onGoBooking },
        { id: "doctors",  label: "Bác sĩ",    action: onGoDoctors },
        { id: "clinics",  label: "Cơ sở",     action: onGoClinics },
        { id: "pricing",  label: "Bảng giá",  action: onGoPricing },
        { id: "guide",    label: "Cẩm nang",  action: onGoGuide },
      ];
  return (
    <header className="bg-white sticky top-0 z-30" style={{ borderBottom: elderlyMode ? "2px solid #16594A" : "1px solid #F3F4F6" }}>
      <div className={`max-w-7xl mx-auto px-6 flex items-center gap-6 ${elderlyMode ? "h-16" : "h-14"}`}>
        <button onClick={onGoHome} className="font-bold shrink-0 hover:opacity-80 transition-opacity text-[#16594A]"
          style={{ fontFamily: "Lora, serif", fontSize: elderlyMode ? "1.25rem" : "1.125rem" }}>MedCare</button>
        <nav className="flex items-center gap-1 flex-1">
          {links.map(l => {
            const isActive =
              activePage === "booking"  ? l.id === "services" :
              activePage === "doctors"  ? l.id === "doctors"  :
              activePage === "clinics"  ? l.id === "clinics"  :
              activePage === "pricing"  ? l.id === "pricing"  :
              activePage === "guide"    ? l.id === "guide"    :
              activePage === "profile"  ? l.id === "none"     :
              l.id === "home";
            return (
              <button key={l.id}
                onClick={l.action}
                style={{ fontSize: elderlyMode ? "1rem" : "0.875rem", minHeight: elderlyMode ? "44px" : undefined }}
                className={`px-3 py-1.5 rounded-lg transition-colors font-medium ${
                  isActive ? "text-[#16594A] bg-[#16594A]/8" : "text-gray-500 hover:text-gray-800"
                }`}>
                {l.label}
              </button>
            );
          })}
        </nav>

        {/* Right icons group */}
        <div className="flex items-center gap-1 shrink-0">
          {/* Elderly mode A+ toggle */}
          <button
            onClick={onToggleElderly}
            title={elderlyMode ? "Tắt chế độ người cao tuổi" : "Bật chế độ người cao tuổi (phông chữ lớn, tương phản cao)"}
            className="h-9 px-2.5 flex items-center justify-center rounded-xl font-black text-sm transition-colors"
            style={elderlyMode
              ? { background: "#16594A", color: "white" }
              : { border: "1.5px solid #E5E7EB", color: "#6B7280" }}>
            A+
          </button>

          {/* Bell */}
          <div className="relative">
            <button onClick={() => setNotifOpen(o => !o)}
              className="relative w-9 h-9 flex items-center justify-center hover:bg-gray-100 rounded-xl transition-colors" title="Thông báo">
              <Bell size={18} className={notifOpen ? "text-[#16594A]" : "text-gray-500"} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white" />
            </button>
            {notifOpen && <PatientNotifPanel onClose={() => setNotifOpen(false)} />}
          </div>

          {/* Chat / messages */}
          <button onClick={onOpenDoctor}
            className="relative w-9 h-9 flex items-center justify-center hover:bg-gray-100 rounded-xl transition-colors" title="Tin nhắn bác sĩ">
            <MessageCircle size={18} className="text-gray-500" />
            {unreadDoctor > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#C85A32] rounded-full border border-white" />
            )}
          </button>

          <div className="w-px h-5 bg-gray-200 mx-1" />

          <UserMenu
            userName={userName}
            onLogout={onLogout}
            onGoProfile={onGoProfile}
            onGoBooking={onGoBooking}
            onGoAppointments={onGoAppointments}
          />

          <button onClick={onGoBooking}
            className="ml-2 bg-[#C85A32] text-white px-4 rounded-lg font-semibold hover:bg-[#A84820] transition-colors whitespace-nowrap"
            style={{ paddingTop: elderlyMode ? "10px" : "6px", paddingBottom: elderlyMode ? "10px" : "6px", fontSize: elderlyMode ? "1rem" : "0.875rem" }}>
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
  initialView?: "home" | "booking" | "profile" | "doctors" | "clinics" | "pricing" | "guide";
}) {
  const [view, setView] = useState<"home" | "booking" | "profile" | "doctors" | "clinics" | "pricing" | "guide" | "messages" | "appointments">(initialView);
  const [elderlyMode, setElderlyMode] = useState(false);
  const [sosOpen, setSosOpen] = useState(false);
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [rating, setRating] = useState(0);
  const [reviewText, setReviewText] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocus, setSearchFocus] = useState(false);
  const [reviewSent, setReviewSent] = useState(false);
  const searchBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target as Node))
        setSearchFocus(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return null;
    return {
      doctors:    QS_DOCTORS.filter(d => d.name.toLowerCase().includes(q) || d.specialty.toLowerCase().includes(q)).slice(0, 3),
      services:   QS_SERVICES.filter(s => s.name.toLowerCase().includes(q) || s.specialty.toLowerCase().includes(q)).slice(0, 3),
      specialties: QS_SPECIALTIES.filter(s => s.toLowerCase().includes(q)).slice(0, 4),
      clinics:    QS_CLINICS.filter(c => c.name.toLowerCase().includes(q) || c.addr.toLowerCase().includes(q)).slice(0, 2),
    };
  }, [searchQuery]);
  const [botOpen, setBotOpen] = useState(false);
  const [bookingPrefill, setBookingPrefill] = useState<BookingPrefill | undefined>(undefined);
  const [callingDoctor, setCallingDoctor] = useState<DoctorInfo | undefined>(undefined);
  const [activeChatDoctor, setActiveChatDoctor] = useState<string>("BS. Trần Trọng Tú");
  const [conversations, setConversations] = useState<Record<string, Conversation>>({
    "BS. Trần Trọng Tú": {
      doctor: { name: "BS. Trần Trọng Tú", specialty: "Nội khoa", photo: "photo-1559839734-2b71ea197ec2" },
      msgs: [
        { from: "doctor", text: "Chào bạn, tôi là BS. Tú. Tôi đã nhận được kết quả xét nghiệm máu của bạn từ phòng lab.", time: "10:30" },
        { from: "doctor", text: "Nhìn chung các chỉ số đều ổn định, tuy nhiên lượng đường huyết hơi cao một chút so với mức bình thường (6.2 mmol/L).", time: "10:31" },
        { from: "user",   text: "Dạ thưa bác sĩ, mức này có nguy hiểm không ạ? Tuần trước cháu có ăn hơi nhiều đồ ngọt.", time: "10:35" },
        { from: "doctor", text: "Hiện tại chưa đến mức nguy hiểm (Tiền đái tháo đường), nhưng bạn cần điều chỉnh lại chế độ ăn uống ngay nhé. Hạn chế tinh bột tinh chế và đường.", time: "10:37" },
      ],
      unread: 0,
      lastMsg: "Hạn chế tinh bột tinh chế và đường.",
      lastTime: "10:42",
    },
    "BS. Lê Thị Hương": {
      doctor: { name: "BS. Lê Thị Hương", specialty: "Nhi khoa", photo: "photo-1594824476967-48c8b964273f" },
      msgs: [
        { from: "doctor", text: "Nhớ cho bé uống thuốc đúng giờ nhé anh/chị, mỗi bữa ăn uống 1 viên sau khi ăn no.", time: "08:15" },
        { from: "user",   text: "Vâng bác sĩ, cháu có thể uống thuốc với sữa không ạ?", time: "08:20" },
        { from: "doctor", text: "Không nên nhé, hãy uống thuốc với nước lọc để đảm bảo hấp thu tốt nhất.", time: "08:22" },
      ],
      unread: 1,
      lastMsg: "Nhớ cho bé uống thuốc đúng giờ nhé.",
      lastTime: "Hôm qua",
    },
  });

  const firstName = userName.split(" ").pop() || userName;

  const totalUnread = Object.values(conversations).reduce((s, c) => s + c.unread, 0);

  const openSOS = () => {
    if (navigator.geolocation && !userLocation) {
      navigator.geolocation.getCurrentPosition(
        pos => setUserLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
        () => {},
      );
    }
    setSosOpen(true);
  };

  const toggleElderly = () => setElderlyMode(m => !m);

  const navProps = {
    userName, onLogout,
    onGoHome:    () => setView("home"),
    onGoBooking: () => setView("booking"),
    onGoProfile: () => setView("profile"),
    onGoDoctors: () => setView("doctors"),
    onGoClinics:  () => setView("clinics"),
    onGoPricing:  () => setView("pricing"),
    onGoGuide:    () => setView("guide"),
    onGoAppointments: () => setView("appointments"),
    onOpenBot:    () => setBotOpen(o => !o),
    onOpenDoctor: () => setView("messages"),
    unreadDoctor: totalUnread,
    activePage: view,
    elderlyMode,
    onToggleElderly: toggleElderly,
  };

  // Elderly mode CSS injection
  const elderlyStyle = elderlyMode ? (
    <style>{`
      .pp-elderly .text-xs { font-size: 14px !important; }
      .pp-elderly .text-sm { font-size: 16px !important; }
      .pp-elderly .text-base { font-size: 18px !important; }
      .pp-elderly p, .pp-elderly li, .pp-elderly label { font-size: 16px !important; line-height: 1.75 !important; }
      .pp-elderly h1 { font-size: 2rem !important; }
      .pp-elderly h2, .pp-elderly h3 { font-size: 1.4rem !important; }
      .pp-elderly button:not([data-no-elderly]) { min-height: 44px !important; }
      .pp-elderly input, .pp-elderly textarea { font-size: 18px !important; min-height: 48px !important; padding: 12px !important; }
      .pp-elderly { font-size: 16px; }
    `}</style>
  ) : null;

  // SOS floating button (rendered on every view)
  const sosButton = (
    <>
      <style>{`@keyframes sos-pulse { 0%,100%{box-shadow:0 0 0 0 rgba(220,38,38,0.5)} 70%{box-shadow:0 0 0 10px rgba(220,38,38,0)} }`}</style>
      <button
        onClick={openSOS}
        className="fixed bottom-28 left-5 z-50 w-14 h-14 rounded-full flex flex-col items-center justify-center gap-0.5 text-white shadow-2xl hover:scale-110 transition-transform"
        style={{ background: "#DC2626", animation: "sos-pulse 2s ease-out infinite" }}
        title="Gọi cấp cứu / Khẩn cấp">
        <AlertTriangle size={18} />
        <span className="text-[9px] font-black leading-none tracking-widest">SOS</span>
      </button>
    </>
  );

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
    setView("messages");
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

  // Single AI FAB + phone call overlay
  const chatWidgets = (
    <>
      {/* AI chatbot FAB — matches landing page style */}
      {!botOpen && (
        <div className="fixed bottom-6 right-6 z-40">
          <button
            onClick={() => setBotOpen(true)}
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
        </div>
      )}
      {botOpen && (
        <ChatbotWidget
          onClose={() => setBotOpen(false)}
          onOpenBooking={draft => {
            const [dayLabel = "", time = ""] = draft.slot.split(" · ");
            const DAY_NAMES = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];
            const today = new Date();
            const tomorrow = new Date(today); tomorrow.setDate(today.getDate() + 1);
            const fmtBookingDate = (d: Date, isToday: boolean) => {
              const label = isToday ? "Hôm nay" : DAY_NAMES[d.getDay()];
              const dd = String(d.getDate()).padStart(2, "0");
              const mm = String(d.getMonth() + 1).padStart(2, "0");
              return `${label} ${dd}/${mm}`;
            };
            setBookingPrefill({
              clinic: draft.clinic || undefined,
              specialty: draft.specialty || undefined,
              date: dayLabel.includes("Hôm nay") ? fmtBookingDate(today, true)
                  : dayLabel.includes("Ngày mai") ? fmtBookingDate(tomorrow, false)
                  : undefined,
              time: time || undefined,
            });
            setBotOpen(false);
            setView("booking");
          }}
        />
      )}
      {callingDoctor && (
        <PhoneCallOverlay
          doctor={callingDoctor}
          onClose={() => setCallingDoctor(undefined)}
        />
      )}
    </>
  );

  // Shared SOS overlay
  const sosOverlay = sosOpen && <SOSOverlay onClose={() => setSosOpen(false)} userLocation={userLocation} />;

  if (view === "appointments") {
    return (
      <div className={elderlyMode ? "pp-elderly" : ""}>
        {elderlyStyle}
        <MyAppointmentsPage
          onBack={() => setView("home")}
          onBook={() => setView("booking")}
        />
        {sosButton}
        {sosOverlay}
      </div>
    );
  }

  if (view === "messages") {
    return (
      <div className={elderlyMode ? "pp-elderly" : ""}>
        {elderlyStyle}
        <DoctorMessagesPage
          onBack={() => setView("home")}
          conversations={conversations as any}
          activeDoctorName={activeChatDoctor}
          onSelectDoctor={name => {
            setActiveChatDoctor(name);
            setConversations(prev =>
              prev[name] ? { ...prev, [name]: { ...prev[name], unread: 0 } } : prev
            );
          }}
          onSendMessage={handleSendMessage}
          onDoctorReply={handleDoctorReply}
        />
        {sosButton}
        {sosOverlay}
      </div>
    );
  }

  if (view === "booking") {
    return (
      <div className={elderlyMode ? "pp-elderly" : ""}>
        {elderlyStyle}
        <div className="min-h-screen bg-[#F9F6F0] flex flex-col">
          <NavBar {...navProps} activePage="booking" />
          <main className="flex-1">
            <BookingPage onBack={() => { setView("home"); setBookingPrefill(undefined); }} prefill={bookingPrefill} />
          </main>
          <Footer />
          {chatWidgets}
        </div>
        {sosButton}
        {sosOverlay}
      </div>
    );
  }

  if (view === "profile") {
    return (
      <div className={elderlyMode ? "pp-elderly" : ""}>
        {elderlyStyle}
        <div className="min-h-screen bg-[#F9F6F0] flex flex-col">
          <NavBar {...navProps} activePage="profile" />
          <main className="flex-1">
            <ProfilePage userName={userName} onBack={() => setView("home")} />
          </main>
          <Footer />
          {chatWidgets}
        </div>
        {sosButton}
        {sosOverlay}
      </div>
    );
  }

  if (view === "doctors") {
    return (
      <div className={elderlyMode ? "pp-elderly" : ""}>
        {elderlyStyle}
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
        {sosButton}
        {sosOverlay}
      </div>
    );
  }

  if (view === "clinics") {
    return (
      <div className={elderlyMode ? "pp-elderly" : ""}>
        {elderlyStyle}
        <div className="min-h-screen bg-[#F9F6F0] flex flex-col">
          <NavBar {...navProps} activePage="clinics" />
          <main className="flex-1">
            <ClinicsPage onBook={() => setView("booking")} />
          </main>
          <Footer />
          {chatWidgets}
        </div>
        {sosButton}
        {sosOverlay}
      </div>
    );
  }

  if (view === "pricing") {
    return (
      <div className={elderlyMode ? "pp-elderly" : ""}>
        {elderlyStyle}
        <div className="min-h-screen bg-[#F9F6F0] flex flex-col">
          <NavBar {...navProps} activePage="pricing" />
          <main className="flex-1">
            <PricingPage onBook={() => setView("booking")} />
          </main>
          <Footer />
          {chatWidgets}
        </div>
        {sosButton}
        {sosOverlay}
      </div>
    );
  }

  if (view === "guide") {
    return (
      <div className={elderlyMode ? "pp-elderly" : ""}>
        {elderlyStyle}
        <div className="min-h-screen bg-[#F9F6F0] flex flex-col">
          <NavBar {...navProps} activePage="guide" />
          <main className="flex-1">
            <HomeCareGuide />
          </main>
          <Footer />
          {chatWidgets}
        </div>
        {sosButton}
        {sosOverlay}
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
      onClick: () => setView("messages"),
    },
  ];

  const specialties = ["Tim mạch", "Nhi khoa", "Tai Mũi Họng", "Nội khoa", "Da liễu", "Răng Hàm Mặt"];

  return (
    <div className={elderlyMode ? "pp-elderly" : ""}>
      {elderlyStyle}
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

            {/* 1-Click Express Booking + Voice Input */}
            <div className="grid grid-cols-2 gap-4">
              <ExpressBookingCard onConfirm={() => setView("booking")} />
              <VoiceInputWidget />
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
                </div>
              </div>
            </div>

            {/* Quick Search */}
            <div>
              <h2 className="font-semibold text-gray-800 mb-3 text-sm">Tra cứu nhanh</h2>
              <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
                <div className="relative mb-3" ref={searchBoxRef}>
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                  <input
                    value={searchQuery}
                    onChange={e => { setSearchQuery(e.target.value); setSearchFocus(true); }}
                    onFocus={() => setSearchFocus(true)}
                    placeholder="Tìm bác sĩ, chuyên khoa, dịch vụ hoặc cơ sở khám..."
                    className="w-full pl-10 pr-8 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-[#16594A]/20 transition-all"
                  />
                  {searchQuery && (
                    <button onClick={() => { setSearchQuery(""); setSearchFocus(false); }}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center transition-colors">
                      <X size={11} className="text-gray-500" />
                    </button>
                  )}

                  {/* Results dropdown */}
                  {searchFocus && searchResults && (
                    <div className="absolute top-full left-0 right-0 mt-1.5 bg-white border border-gray-200 rounded-2xl shadow-xl z-30 overflow-hidden max-h-96 overflow-y-auto">
                      {searchResults.doctors.length === 0 && searchResults.services.length === 0 &&
                       searchResults.specialties.length === 0 && searchResults.clinics.length === 0 ? (
                        <div className="px-4 py-8 text-center">
                          <p className="text-sm text-gray-400">Không tìm thấy kết quả cho <span className="font-medium text-gray-600">"{searchQuery}"</span></p>
                          <p className="text-xs text-gray-400 mt-1">Thử tìm với từ khóa khác hoặc xem danh sách bác sĩ</p>
                          <button onClick={() => { setSearchFocus(false); setSearchQuery(""); setView("doctors"); }}
                            className="mt-3 text-xs font-semibold text-[#16594A] hover:underline">
                            Xem tất cả bác sĩ →
                          </button>
                        </div>
                      ) : (
                        <>
                          {/* Doctors */}
                          {searchResults.doctors.length > 0 && (
                            <div className="px-3 pt-3 pb-1">
                              <div className="flex items-center justify-between mb-1.5 px-1">
                                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Bác sĩ</span>
                                <button onClick={() => { setSearchFocus(false); setView("doctors"); }}
                                  className="text-[10px] text-[#16594A] font-semibold hover:underline">Xem tất cả</button>
                              </div>
                              {searchResults.doctors.map(d => (
                                <button key={d.name} onClick={() => { setSearchFocus(false); setSearchQuery(""); setView("doctors"); }}
                                  className="w-full flex items-center gap-3 px-2 py-2 rounded-xl hover:bg-gray-50 transition-colors text-left">
                                  <img src={`https://images.unsplash.com/${d.photo}?auto=format&fit=crop&w=48&q=80`}
                                    alt={d.name} className="w-8 h-8 rounded-full object-cover shrink-0 border border-gray-100" />
                                  <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium text-gray-800 truncate">{d.name}</p>
                                    <p className="text-xs text-gray-400 truncate">{d.specialty}</p>
                                  </div>
                                  <div className="flex items-center gap-0.5 shrink-0">
                                    <Star size={11} className="fill-amber-400 text-amber-400" />
                                    <span className="text-xs text-gray-500">{d.rating}</span>
                                  </div>
                                </button>
                              ))}
                            </div>
                          )}

                          {/* Specialties */}
                          {searchResults.specialties.length > 0 && (
                            <div className="px-3 pt-2 pb-1 border-t border-gray-50">
                              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider px-1">Chuyên khoa</span>
                              <div className="flex flex-wrap gap-1.5 mt-1.5 px-1">
                                {searchResults.specialties.map(s => (
                                  <button key={s} onClick={() => { setSearchQuery(s); setSearchFocus(false); setView("doctors"); }}
                                    className="flex items-center gap-1 text-xs bg-[#16594A]/8 text-[#16594A] px-3 py-1.5 rounded-full hover:bg-[#16594A]/15 transition-colors font-medium">
                                    <Stethoscope size={10} />
                                    {s}
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Services */}
                          {searchResults.services.length > 0 && (
                            <div className="px-3 pt-2 pb-1 border-t border-gray-50">
                              <div className="flex items-center justify-between mb-1.5 px-1">
                                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Dịch vụ</span>
                                <button onClick={() => { setSearchFocus(false); setView("pricing"); }}
                                  className="text-[10px] text-[#16594A] font-semibold hover:underline">Bảng giá</button>
                              </div>
                              {searchResults.services.map(s => (
                                <button key={s.name} onClick={() => { setSearchFocus(false); setSearchQuery(""); setView("pricing"); }}
                                  className="w-full flex items-center justify-between px-2 py-2 rounded-xl hover:bg-gray-50 transition-colors text-left">
                                  <div className="flex items-center gap-2.5">
                                    <div className="w-7 h-7 rounded-lg bg-[#C85A32]/10 flex items-center justify-center shrink-0">
                                      <Tag size={12} className="text-[#C85A32]" />
                                    </div>
                                    <div>
                                      <p className="text-sm text-gray-800 leading-tight">{s.name}</p>
                                      <p className="text-[11px] text-gray-400">{s.specialty}</p>
                                    </div>
                                  </div>
                                  <span className="text-xs font-semibold text-[#C85A32] shrink-0 ml-2">{s.price}</span>
                                </button>
                              ))}
                            </div>
                          )}

                          {/* Clinics */}
                          {searchResults.clinics.length > 0 && (
                            <div className="px-3 pt-2 pb-2 border-t border-gray-50">
                              <div className="flex items-center justify-between mb-1.5 px-1">
                                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Cơ sở</span>
                                <button onClick={() => { setSearchFocus(false); setView("clinics"); }}
                                  className="text-[10px] text-[#16594A] font-semibold hover:underline">Xem tất cả</button>
                              </div>
                              {searchResults.clinics.map(c => (
                                <button key={c.name} onClick={() => { setSearchFocus(false); setSearchQuery(""); setView("clinics"); }}
                                  className="w-full flex items-center gap-2.5 px-2 py-2 rounded-xl hover:bg-gray-50 transition-colors text-left">
                                  <div className="w-7 h-7 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
                                    <Building2 size={12} className="text-blue-500" />
                                  </div>
                                  <div>
                                    <p className="text-sm text-gray-800 leading-tight">{c.name}</p>
                                    <p className="text-[11px] text-gray-400">{c.addr}</p>
                                  </div>
                                </button>
                              ))}
                            </div>
                          )}

                          {/* Footer action */}
                          <div className="border-t border-gray-100 px-4 py-2.5">
                            <button onClick={() => { setSearchFocus(false); setView("doctors"); }}
                              className="w-full text-xs text-center text-[#16594A] font-semibold hover:underline">
                              Xem tất cả kết quả cho "{searchQuery}" →
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  )}
                </div>

                {/* Specialty chips */}
                <div className="flex flex-wrap gap-2">
                  {specialties.map(s => (
                    <button key={s}
                      onClick={() => { setSearchQuery(s); setSearchFocus(true); }}
                      className="text-xs bg-gray-100 text-gray-600 px-3 py-1.5 rounded-full hover:bg-[#16594A]/10 hover:text-[#16594A] transition-colors font-medium">
                      {s}
                    </button>
                  ))}
                  <button onClick={() => { setSearchFocus(false); setView("doctors"); }}
                    className="text-xs bg-[#16594A]/8 text-[#16594A] px-3 py-1.5 rounded-full hover:bg-[#16594A]/15 transition-colors font-medium flex items-center gap-1">
                    <Users size={11} /> Tất cả bác sĩ
                  </button>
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
              <div className="space-y-0.5">
                {([
                  {
                    icon: FileText, label: "Hồ sơ sức khỏe",
                    sub: "Lịch sử khám & đơn thuốc",
                    badge: null, badgeColor: "",
                    onClick: () => setView("profile"),
                  },
                  {
                    icon: Stethoscope, label: "Kết quả xét nghiệm",
                    sub: "Cập nhật gần nhất: 15/05",
                    badge: "Mới", badgeColor: "bg-green-100 text-green-700",
                    onClick: () => setView("profile"),
                  },
                  {
                    icon: Calendar, label: "Đặt lịch khám",
                    sub: "Chọn bác sĩ & khung giờ",
                    badge: null, badgeColor: "",
                    onClick: () => setView("booking"),
                  },
                  {
                    icon: Calendar, label: "Lịch khám của tôi",
                    sub: "Xem & quản lý lịch hẹn",
                    badge: null, badgeColor: "",
                    onClick: () => setView("appointments"),
                  },
                  {
                    icon: Users, label: "Danh sách bác sĩ",
                    sub: "Tìm & liên hệ chuyên gia",
                    badge: null, badgeColor: "",
                    onClick: () => setView("doctors"),
                  },
                  {
                    icon: Tag, label: "Bảng giá dịch vụ",
                    sub: "Tra cứu chi phí khám",
                    badge: null, badgeColor: "",
                    onClick: () => setView("pricing"),
                  },
                  {
                    icon: User, label: "Thông tin cá nhân",
                    sub: "Cập nhật hồ sơ của bạn",
                    badge: null, badgeColor: "",
                    onClick: () => setView("profile"),
                  },
                ]).map(item => {
                  const Icon = item.icon;
                  return (
                    <button key={item.label} onClick={item.onClick}
                      className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-gray-50 active:bg-gray-100 transition-colors group text-left">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-7 h-7 rounded-lg bg-gray-100 group-hover:bg-[#16594A]/10 flex items-center justify-center shrink-0 transition-colors">
                          <Icon size={13} className="text-gray-400 group-hover:text-[#16594A] transition-colors" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-medium text-gray-700 group-hover:text-gray-900 transition-colors leading-tight">{item.label}</p>
                          <p className="text-[10px] text-gray-400 truncate leading-tight mt-0.5">{item.sub}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0 ml-2">
                        {item.badge && (
                          <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${item.badgeColor}`}>
                            {item.badge}
                          </span>
                        )}
                        <ChevronRight size={12} className="text-gray-300 group-hover:text-gray-400 transition-colors" />
                      </div>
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
      {sosButton}
      {sosOverlay}
    </div>
  );
}
