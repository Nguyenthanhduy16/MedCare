import { useState, useMemo } from "react";
import {
  MapPin, Phone, Clock, Star, ChevronRight, X,
  Search, Filter, Users, Stethoscope, Calendar,
  CheckCircle, Navigation, ChevronDown, Building2,
  Wifi, Car, CreditCard, Shield, Baby, Heart,
} from "lucide-react";

const PRIMARY = "#16594A";
const ACCENT  = "#C85A32";
const BG      = "#F9F6F0";

// ── Data ──────────────────────────────────────────────────────────────────────

interface Clinic {
  id: string;
  name: string;
  shortName: string;
  district: string;
  address: string;
  phone: string;
  hours: string;
  hoursNote: string;
  photo: string;
  interiorPhoto: string;
  rating: number;
  reviews: number;
  doctors: number;
  specialties: string[];
  services: string[];
  amenities: string[];
  description: string;
  openYear: number;
  area: string;
  parkingNote: string;
  mapEmbed: string;
  tags: string[];
}

const CLINICS: Clinic[] = [
  {
    id: "q1",
    name: "MedCare Hoàn Kiếm – Trung tâm",
    shortName: "Chi nhánh Hoàn Kiếm",
    district: "Hoàn Kiếm",
    address: "120 Tràng Tiền, Phường Tràng Tiền, Hoàn Kiếm, Hà Nội",
    phone: "024 3822 1100",
    hours: "07:00 – 21:00",
    hoursNote: "Tất cả các ngày trong tuần, kể cả lễ",
    photo: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800&q=80",
    interiorPhoto: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800&q=80",
    rating: 4.9,
    reviews: 1240,
    doctors: 32,
    specialties: ["Nội khoa", "Tim mạch", "Nhi khoa", "Da liễu", "Tai Mũi Họng", "Mắt"],
    services: ["Khám tổng quát", "Xét nghiệm máu", "Siêu âm", "X-quang", "Tiêm chủng", "Tư vấn dinh dưỡng"],
    amenities: ["Wifi miễn phí", "Bãi đỗ xe", "Thanh toán thẻ", "Hỗ trợ bảo hiểm", "Phòng trẻ em", "Thang máy"],
    description: "Chi nhánh trung tâm tại Hoàn Kiếm là cơ sở lớn nhất và hiện đại nhất của MedCare, với trang thiết bị y tế tiên tiến và đội ngũ chuyên gia giàu kinh nghiệm. Nằm ngay trung tâm thành phố, dễ dàng tiếp cận bằng mọi phương tiện.",
    openYear: 2015,
    area: "3.200 m²",
    parkingNote: "Bãi giữ xe 5 tầng, sức chứa 200 xe",
    mapEmbed: "",
    tags: ["Flagship", "24/7 cấp cứu"],
  },
  {
    id: "q7",
    name: "MedCare Cầu Giấy – Dịch Vọng",
    shortName: "Chi nhánh Cầu Giấy",
    district: "Cầu Giấy",
    address: "18 Xuân Thủy, Dịch Vọng, Cầu Giấy, Hà Nội",
    phone: "024 5416 2200",
    hours: "07:00 – 20:30",
    hoursNote: "Thứ 2 – Chủ nhật",
    photo: "https://images.unsplash.com/photo-1626315869436-d6781ba69d6e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800&q=80",
    interiorPhoto: "https://images.unsplash.com/photo-1758448721162-0c77cf477d6f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800&q=80",
    rating: 4.8,
    reviews: 876,
    doctors: 24,
    specialties: ["Nội khoa", "Nhi khoa", "Sản phụ khoa", "Chỉnh hình", "Thần kinh"],
    services: ["Khám tổng quát", "Khám thai", "Xét nghiệm", "Vật lý trị liệu", "Tiêm phòng", "Siêu âm 4D"],
    amenities: ["Wifi miễn phí", "Bãi đỗ xe rộng", "Thanh toán thẻ", "Hỗ trợ bảo hiểm", "Khu vực cho con bú", "Café góc chờ"],
    description: "Tọa lạc trong khu đô thị Dịch Vọng sầm uất, chi nhánh Cầu Giấy phục vụ cộng đồng quốc tế và các gia đình trẻ. Đội ngũ bác sĩ thành thạo Tiếng Anh, thiết kế không gian xanh tạo cảm giác thư giãn.",
    openYear: 2018,
    area: "2.400 m²",
    parkingNote: "Bãi giữ xe tầng hầm + mặt đất",
    mapEmbed: "",
    tags: ["Thân thiện quốc tế", "Khu dân cư"],
  },
  {
    id: "binh-thanh",
    name: "MedCare Hai Bà Trưng – Minh Khai",
    shortName: "Chi nhánh Hai Bà Trưng",
    district: "Hai Bà Trưng",
    address: "402 Minh Khai, Phường Minh Khai, Hai Bà Trưng, Hà Nội",
    phone: "024 3514 3300",
    hours: "07:30 – 20:00",
    hoursNote: "Thứ 2 – Thứ 7 (CN: 08:00–17:00)",
    photo: "https://images.unsplash.com/photo-1587351021821-f871837248c6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800&q=80",
    interiorPhoto: "https://images.unsplash.com/photo-1758448721205-8465cebc26af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800&q=80",
    rating: 4.7,
    reviews: 654,
    doctors: 18,
    specialties: ["Nội khoa", "Da liễu", "Tai Mũi Họng", "Mắt", "Nha khoa"],
    services: ["Khám tổng quát", "Điều trị da liễu", "Khám mắt", "Nha khoa cơ bản", "Xét nghiệm nhanh"],
    amenities: ["Wifi miễn phí", "Bãi xe máy", "Thanh toán thẻ", "Hỗ trợ bảo hiểm", "Phòng chờ mát mẻ"],
    description: "Chi nhánh Hai Bà Trưng phục vụ khu vực dân cư đông đúc khu vực nội đô phía Nam Hà Nội. Nổi bật với chuyên khoa Da liễu và Nha khoa, thời gian chờ ngắn nhờ hệ thống đặt lịch thông minh.",
    openYear: 2020,
    area: "1.800 m²",
    parkingNote: "Bãi xe máy nội khu + phố",
    mapEmbed: "",
    tags: ["Chuyên da liễu", "Nha khoa"],
  },
  {
    id: "thu-duc",
    name: "MedCare Long Biên – Gia Lâm",
    shortName: "Chi nhánh Long Biên",
    district: "Long Biên",
    address: "78 Nguyễn Văn Cừ, Phường Ngọc Lâm, Long Biên, Hà Nội",
    phone: "024 3720 4400",
    hours: "07:00 – 21:00",
    hoursNote: "Tất cả các ngày",
    photo: "https://images.unsplash.com/photo-1615770922480-0b9ae80afeba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800&q=80",
    interiorPhoto: "https://images.unsplash.com/photo-1637711805966-c5181f89ddb6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800&q=80",
    rating: 4.6,
    reviews: 489,
    doctors: 15,
    specialties: ["Nội khoa", "Tâm lý", "Dinh dưỡng", "Y học thể thao", "Nhi khoa"],
    services: ["Khám tổng quát", "Tư vấn tâm lý", "Dinh dưỡng học đường", "Khám sức khỏe định kỳ", "Xét nghiệm"],
    amenities: ["Wifi miễn phí", "Bãi xe sinh viên", "Thanh toán thẻ", "Giá ưu đãi sinh viên", "Phòng nghỉ ngơi"],
    description: "Chi nhánh Long Biên phục vụ cộng đồng sinh viên và cư dân khu vực phía Đông Hà Nội. Chính sách ưu đãi đặc biệt cho sinh viên, với các chuyên khoa Tâm lý và Y học thể thao dành riêng cho người trẻ.",
    openYear: 2022,
    area: "1.500 m²",
    parkingNote: "Bãi xe miễn phí 2 giờ đầu",
    mapEmbed: "",
    tags: ["Ưu đãi sinh viên", "Mới nhất"],
  },
];

const AMENITY_ICONS: Record<string, React.ElementType> = {
  "Wifi miễn phí": Wifi,
  "Bãi đỗ xe": Car,
  "Bãi đỗ xe rộng": Car,
  "Bãi xe máy": Car,
  "Bãi xe sinh viên": Car,
  "Thanh toán thẻ": CreditCard,
  "Hỗ trợ bảo hiểm": Shield,
  "Phòng trẻ em": Baby,
  "Khu vực cho con bú": Baby,
  "Café góc chờ": Heart,
};

// ── Clinic Modal ──────────────────────────────────────────────────────────────

function ClinicModal({ clinic, onClose, onBook }: {
  clinic: Clinic; onClose: () => void; onBook: () => void;
}) {
  const [tab, setTab] = useState<"info" | "services" | "doctors">("info");

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.55)" }}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl">
        {/* Hero image */}
        <div className="relative h-52 shrink-0">
          <img src={clinic.interiorPhoto} alt={clinic.name}
            className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 50%)" }} />
          <button onClick={onClose}
            className="absolute top-3 right-3 w-8 h-8 bg-black/40 hover:bg-black/60 rounded-full flex items-center justify-center text-white transition-colors">
            <X size={16} />
          </button>
          <div className="absolute bottom-4 left-5 right-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-white text-xl font-bold leading-tight">{clinic.name}</h2>
                <div className="flex items-center gap-2 mt-1">
                  <span className="bg-white/20 backdrop-blur text-white text-xs px-2.5 py-0.5 rounded-full">{clinic.district}</span>
                  {clinic.tags.map(t => (
                    <span key={t} className="text-xs px-2.5 py-0.5 rounded-full font-medium"
                      style={{ background: ACCENT + "CC", color: "white" }}>{t}</span>
                  ))}
                </div>
              </div>
              <div className="text-right shrink-0">
                <div className="flex items-center gap-1 text-amber-400 justify-end">
                  <Star size={14} fill="currentColor" />
                  <span className="text-white font-bold text-sm">{clinic.rating}</span>
                </div>
                <div className="text-white/70 text-xs">{clinic.reviews.toLocaleString()} đánh giá</div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-100 shrink-0">
          {(["info", "services", "doctors"] as const).map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`flex-1 py-3 text-sm font-medium transition-colors border-b-2 ${
                tab === t ? "border-[#16594A] text-[#16594A]" : "border-transparent text-gray-500 hover:text-gray-700"
              }`}>
              {t === "info" ? "Thông tin" : t === "services" ? "Dịch vụ" : "Bác sĩ & Chuyên khoa"}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          {tab === "info" && (
            <div className="p-5 space-y-5">
              <p className="text-gray-600 text-sm leading-relaxed">{clinic.description}</p>

              {/* Key facts */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: "Diện tích", value: clinic.area },
                  { label: "Thành lập", value: `Năm ${clinic.openYear}` },
                  { label: "Bác sĩ", value: `${clinic.doctors}+ chuyên gia` },
                ].map(f => (
                  <div key={f.label} className="rounded-xl p-3 text-center" style={{ background: BG }}>
                    <div className="font-bold text-[#16594A] text-sm">{f.value}</div>
                    <div className="text-gray-500 text-xs mt-0.5">{f.label}</div>
                  </div>
                ))}
              </div>

              {/* Contact info */}
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <MapPin size={16} className="text-[#16594A] mt-0.5 shrink-0" />
                  <div>
                    <div className="text-sm text-gray-800">{clinic.address}</div>
                    <div className="text-xs text-gray-400 mt-0.5">{clinic.parkingNote}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone size={16} className="text-[#16594A] shrink-0" />
                  <a href={`tel:${clinic.phone}`} className="text-sm text-gray-800 hover:text-[#16594A]">{clinic.phone}</a>
                </div>
                <div className="flex items-center gap-3">
                  <Clock size={16} className="text-[#16594A] shrink-0" />
                  <div>
                    <div className="text-sm text-gray-800">{clinic.hours}</div>
                    <div className="text-xs text-gray-400">{clinic.hoursNote}</div>
                  </div>
                </div>
              </div>

              {/* Amenities */}
              <div>
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2.5">Tiện ích</div>
                <div className="flex flex-wrap gap-2">
                  {clinic.amenities.map(a => {
                    const Icon = AMENITY_ICONS[a] ?? CheckCircle;
                    return (
                      <div key={a} className="flex items-center gap-1.5 bg-gray-50 rounded-lg px-3 py-1.5">
                        <Icon size={13} className="text-[#16594A]" />
                        <span className="text-xs text-gray-700">{a}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Mock map placeholder */}
              <div className="rounded-xl overflow-hidden border border-gray-200 relative h-40"
                style={{ background: "linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%)" }}>
                <div className="absolute inset-0 flex items-center justify-center flex-col gap-2 text-[#16594A]">
                  <Navigation size={28} />
                  <span className="text-sm font-medium">Xem bản đồ</span>
                  <span className="text-xs text-gray-500">{clinic.address}</span>
                </div>
                {/* Grid lines */}
                <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
                  <defs><pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
                    <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#16594A" strokeWidth="0.5"/>
                  </pattern></defs>
                  <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
              </div>
            </div>
          )}

          {tab === "services" && (
            <div className="p-5 space-y-4">
              <div>
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Chuyên khoa</div>
                <div className="flex flex-wrap gap-2">
                  {clinic.specialties.map(s => (
                    <span key={s} className="text-sm px-3 py-1.5 rounded-lg font-medium"
                      style={{ background: PRIMARY + "12", color: PRIMARY }}>{s}</span>
                  ))}
                </div>
              </div>
              <div>
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Dịch vụ cung cấp</div>
                <div className="grid grid-cols-1 gap-2">
                  {clinic.services.map(s => (
                    <div key={s} className="flex items-center gap-3 p-3 rounded-xl bg-gray-50">
                      <CheckCircle size={15} className="text-[#16594A] shrink-0" />
                      <span className="text-sm text-gray-700">{s}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === "doctors" && (
            <div className="p-5 space-y-3">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-gray-500">{clinic.doctors} bác sĩ và chuyên gia</span>
              </div>
              {clinic.specialties.map((spec, i) => (
                <div key={spec} className="flex items-center gap-3 p-3 rounded-xl border border-gray-100 hover:border-[#16594A]/20 transition-colors">
                  <div className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
                    style={{ background: PRIMARY + "15" }}>
                    <Stethoscope size={16} style={{ color: PRIMARY }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-gray-800">{spec}</div>
                    <div className="text-xs text-gray-400">{2 + (i % 4)} bác sĩ · {3 + (i % 3)} phòng khám</div>
                  </div>
                  <ChevronRight size={15} className="text-gray-300" />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-gray-100 p-4 flex gap-3 shrink-0">
          <button
            className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:border-gray-300 hover:text-gray-800 transition-colors">
            <Phone size={15} />
            Gọi ngay
          </button>
          <button onClick={onBook}
            className="flex-1 py-2.5 rounded-xl text-white text-sm font-semibold transition-colors"
            style={{ background: ACCENT }}>
            Đặt lịch tại đây
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Clinic Card ───────────────────────────────────────────────────────────────

function ClinicCard({ clinic, onSelect }: { clinic: Clinic; onSelect: () => void }) {
  const [hover, setHover] = useState(false);
  return (
    <div
      className="bg-white rounded-2xl overflow-hidden border transition-all duration-200 cursor-pointer flex flex-col"
      style={{ borderColor: hover ? PRIMARY + "40" : "#F0EDE8", boxShadow: hover ? `0 8px 32px ${PRIMARY}15` : "0 2px 8px rgba(0,0,0,0.06)" }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={onSelect}>
      {/* Photo */}
      <div className="relative h-44 overflow-hidden">
        <img src={clinic.photo} alt={clinic.name}
          className="w-full h-full object-cover transition-transform duration-300"
          style={{ transform: hover ? "scale(1.04)" : "scale(1)" }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 55%)" }} />
        {/* Tags */}
        <div className="absolute top-3 left-3 flex gap-1.5">
          {clinic.tags.slice(0, 1).map(t => (
            <span key={t} className="text-xs px-2.5 py-0.5 rounded-full font-semibold text-white"
              style={{ background: ACCENT }}>{t}</span>
          ))}
        </div>
        {/* Rating */}
        <div className="absolute top-3 right-3 flex items-center gap-1 bg-black/40 backdrop-blur rounded-full px-2.5 py-1">
          <Star size={11} className="text-amber-400" fill="currentColor" />
          <span className="text-white text-xs font-bold">{clinic.rating}</span>
        </div>
        {/* District badge */}
        <div className="absolute bottom-3 left-3">
          <span className="text-xs bg-white/20 backdrop-blur text-white px-2.5 py-0.5 rounded-full">{clinic.district}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex-1 flex flex-col gap-3">
        <div>
          <h3 className="font-bold text-gray-900 text-base leading-tight">{clinic.shortName}</h3>
          <p className="text-xs text-gray-400 mt-0.5">{clinic.reviews.toLocaleString()} đánh giá · {clinic.doctors} bác sĩ</p>
        </div>

        <div className="space-y-2">
          <div className="flex items-start gap-2">
            <MapPin size={13} className="text-[#16594A] mt-0.5 shrink-0" />
            <span className="text-xs text-gray-600 leading-relaxed line-clamp-2">{clinic.address}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock size={13} className="text-[#16594A] shrink-0" />
            <span className="text-xs text-gray-600">{clinic.hours} · <span className="text-gray-400">{clinic.hoursNote}</span></span>
          </div>
          <div className="flex items-center gap-2">
            <Phone size={13} className="text-[#16594A] shrink-0" />
            <span className="text-xs text-gray-600">{clinic.phone}</span>
          </div>
        </div>

        {/* Specialties */}
        <div className="flex flex-wrap gap-1.5">
          {clinic.specialties.slice(0, 4).map(s => (
            <span key={s} className="text-xs px-2 py-0.5 rounded-md"
              style={{ background: PRIMARY + "10", color: PRIMARY }}>{s}</span>
          ))}
          {clinic.specialties.length > 4 && (
            <span className="text-xs px-2 py-0.5 rounded-md bg-gray-100 text-gray-500">
              +{clinic.specialties.length - 4}
            </span>
          )}
        </div>

        {/* CTA */}
        <div className="flex gap-2 mt-auto pt-1">
          <button className="flex-1 py-2 rounded-xl border text-xs font-medium text-gray-600 hover:border-gray-300 transition-colors"
            style={{ borderColor: "#E5E7EB" }}
            onClick={e => { e.stopPropagation(); onSelect(); }}>
            Xem chi tiết
          </button>
          <button className="flex items-center justify-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold text-white transition-colors"
            style={{ background: ACCENT }}
            onClick={e => { e.stopPropagation(); onSelect(); }}>
            <Calendar size={13} />
            Đặt lịch
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────

export function ClinicsPage({ onBook }: { onBook: () => void }) {
  const [search, setSearch] = useState("");
  const [district, setDistrict] = useState("all");
  const [selected, setSelected] = useState<Clinic | null>(null);

  const districts = ["all", ...Array.from(new Set(CLINICS.map(c => c.district)))];

  const filtered = useMemo(() => {
    let list = CLINICS;
    if (district !== "all") list = list.filter(c => c.district === district);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(c =>
        c.name.toLowerCase().includes(q) ||
        c.address.toLowerCase().includes(q) ||
        c.specialties.some(s => s.toLowerCase().includes(q))
      );
    }
    return list;
  }, [search, district]);

  const totalDoctors = CLINICS.reduce((sum, c) => sum + c.doctors, 0);

  return (
    <div className="min-h-screen" style={{ background: BG }}>
      {/* Hero */}
      <div className="relative overflow-hidden" style={{ background: `linear-gradient(135deg, #0d3d2e 0%, ${PRIMARY} 60%, #1e7a5c 100%)` }}>
        <div className="absolute inset-0 opacity-10">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs><pattern id="dots" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.5" fill="white" />
            </pattern></defs>
            <rect width="100%" height="100%" fill="url(#dots)" />
          </svg>
        </div>
        <div className="relative max-w-5xl mx-auto px-6 py-14">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur px-4 py-1.5 rounded-full text-white/90 text-sm mb-4">
              <Building2 size={14} />
              <span>Hệ thống {CLINICS.length} cơ sở tại Hà Nội</span>
            </div>
            <h1 className="text-white text-3xl font-bold mb-2" style={{ fontFamily: "Lora, serif" }}>
              Cơ sở MedCare
            </h1>
            <p className="text-white/75 text-base">Tìm phòng khám gần nhất và đặt lịch ngay hôm nay</p>
          </div>

          {/* Stats row */}
          <div className="flex justify-center gap-8 mb-8">
            {[
              { value: `${CLINICS.length}`, label: "Cơ sở" },
              { value: `${totalDoctors}+`, label: "Bác sĩ" },
              { value: "4.7★", label: "Đánh giá TB" },
              { value: "07–21h", label: "Giờ mở cửa" },
            ].map(s => (
              <div key={s.label} className="text-center">
                <div className="text-white text-xl font-bold">{s.value}</div>
                <div className="text-white/60 text-xs">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Search */}
          <div className="max-w-xl mx-auto relative">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Tìm theo tên, địa chỉ, chuyên khoa..."
              className="w-full pl-11 pr-4 py-3 rounded-xl bg-white border-0 text-gray-800 text-sm shadow-lg placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white/60"
            />
          </div>
        </div>
      </div>

      {/* Filter bar */}
      <div className="sticky top-14 z-20 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-5xl mx-auto px-6 py-3 flex items-center gap-3">
          <Filter size={15} className="text-gray-400 shrink-0" />
          <div className="flex gap-2 flex-wrap">
            {districts.map(d => (
              <button key={d}
                onClick={() => setDistrict(d)}
                className="px-3 py-1.5 rounded-lg text-sm font-medium transition-all"
                style={district === d
                  ? { background: PRIMARY, color: "white" }
                  : { background: "#F3F4F6", color: "#6B7280" }}>
                {d === "all" ? "Tất cả quận" : d}
              </button>
            ))}
          </div>
          <div className="ml-auto text-xs text-gray-400">
            {filtered.length}/{CLINICS.length} cơ sở
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-5xl mx-auto px-6 py-8">
        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <Building2 size={48} className="mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500 text-sm">Không tìm thấy cơ sở phù hợp</p>
            <button onClick={() => { setSearch(""); setDistrict("all"); }}
              className="mt-3 text-[#16594A] text-sm hover:underline">Xóa bộ lọc</button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
            {filtered.map(c => (
              <ClinicCard key={c.id} clinic={c} onSelect={() => setSelected(c)} />
            ))}
          </div>
        )}
      </div>

      {/* Trust strip */}
      <div className="border-t border-gray-200 bg-white py-8">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { icon: Shield, title: "Được cấp phép", sub: "Bộ Y tế Việt Nam" },
              { icon: Users, title: "89,000+", sub: "Bệnh nhân tin dùng" },
              { icon: Star, title: "4.8 / 5.0", sub: "Đánh giá trung bình" },
              { icon: CheckCircle, title: "ISO 9001:2015", sub: "Chứng nhận chất lượng" },
            ].map(item => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex flex-col items-center gap-2">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: PRIMARY + "12" }}>
                    <Icon size={18} style={{ color: PRIMARY }} />
                  </div>
                  <div className="font-bold text-gray-800 text-sm">{item.title}</div>
                  <div className="text-xs text-gray-400">{item.sub}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Modal */}
      {selected && (
        <ClinicModal
          clinic={selected}
          onClose={() => setSelected(null)}
          onBook={() => { setSelected(null); onBook(); }}
        />
      )}
    </div>
  );
}
