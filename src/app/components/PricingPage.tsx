import { useState, useMemo } from "react";
import {
  Search, ChevronDown, ChevronRight, Tag, CheckCircle,
  Stethoscope, Heart, Baby, Eye, Ear, Bone, Brain,
  FlaskConical, Syringe, Scan, Scissors, Users,
  Info, Calendar, Star, Shield,
} from "lucide-react";

const PRIMARY = "#16594A";
const ACCENT  = "#C85A32";
const BG      = "#F9F6F0";

// ── Types ─────────────────────────────────────────────────────────────────────

interface Service {
  id: string;
  name: string;
  category: string;
  price: number;
  priceNote?: string;
  duration: string;
  popular: boolean;
  insured: boolean;
  description: string;
  includes: string[];
}

interface Category {
  id: string;
  label: string;
  icon: React.ElementType;
  color: string;
}

// ── Data ──────────────────────────────────────────────────────────────────────

const CATEGORIES: Category[] = [
  { id: "all",       label: "Tất cả",         icon: Tag,         color: PRIMARY },
  { id: "general",   label: "Khám tổng quát", icon: Stethoscope, color: "#2563EB" },
  { id: "cardio",    label: "Tim mạch",        icon: Heart,       color: "#DC2626" },
  { id: "pediatric", label: "Nhi khoa",        icon: Baby,        color: "#7C3AED" },
  { id: "eye",       label: "Mắt",             icon: Eye,         color: "#0891B2" },
  { id: "ent",       label: "Tai Mũi Họng",    icon: Ear,         color: "#D97706" },
  { id: "ortho",     label: "Chỉnh hình",      icon: Bone,        color: "#059669" },
  { id: "neuro",     label: "Thần kinh",       icon: Brain,       color: "#9333EA" },
  { id: "lab",       label: "Xét nghiệm",      icon: FlaskConical,color: "#0284C7" },
  { id: "vaccine",   label: "Tiêm chủng",      icon: Syringe,     color: "#16A34A" },
  { id: "imaging",   label: "Chẩn đoán hình ảnh", icon: Scan,    color: "#6366F1" },
  { id: "surgery",   label: "Phẫu thuật nhỏ",  icon: Scissors,    color: "#EA580C" },
];

const SERVICES: Service[] = [
  // Khám tổng quát
  { id: "g1", name: "Khám tổng quát cơ bản", category: "general", price: 150000, duration: "30 phút", popular: true, insured: true, description: "Khám lâm sàng toàn diện với bác sĩ chuyên khoa Nội.", includes: ["Hỏi bệnh sử", "Khám lâm sàng", "Tư vấn điều trị", "Đơn thuốc"] },
  { id: "g2", name: "Khám sức khỏe định kỳ cơ bản", category: "general", price: 350000, duration: "60 phút", popular: true, insured: false, description: "Gói kiểm tra sức khỏe tổng thể hàng năm.", includes: ["Khám lâm sàng", "Xét nghiệm máu cơ bản", "Đo huyết áp", "Tư vấn dinh dưỡng"] },
  { id: "g3", name: "Khám sức khỏe định kỳ nâng cao", category: "general", price: 850000, duration: "90 phút", popular: false, insured: false, description: "Gói kiểm tra toàn diện bao gồm siêu âm và X-quang.", includes: ["Khám lâm sàng đầy đủ", "Xét nghiệm máu toàn diện", "Siêu âm ổ bụng", "X-quang ngực", "Điện tim ECG", "Tư vấn kết quả"] },
  { id: "g4", name: "Khám tái khám", category: "general", price: 80000, duration: "20 phút", popular: false, insured: true, description: "Khám theo dõi sau điều trị.", includes: ["Đánh giá tiến triển", "Điều chỉnh đơn thuốc", "Tư vấn"] },

  // Tim mạch
  { id: "c1", name: "Khám tim mạch", category: "cardio", price: 250000, duration: "45 phút", popular: true, insured: true, description: "Khám chuyên khoa tim mạch với bác sĩ giàu kinh nghiệm.", includes: ["Hỏi tiền sử bệnh tim", "Nghe tim phổi", "Đo huyết áp 2 tay", "Tư vấn điều trị"] },
  { id: "c2", name: "Điện tim ECG 12 chuyển đạo", category: "cardio", price: 120000, duration: "15 phút", popular: false, insured: true, description: "Ghi điện hoạt động của tim.", includes: ["Đặt điện cực", "Ghi ECG", "Đọc kết quả", "Báo cáo bác sĩ"] },
  { id: "c3", name: "Siêu âm tim (Echocardiography)", category: "cardio", price: 450000, duration: "30 phút", popular: true, insured: true, description: "Đánh giá cấu trúc và chức năng tim bằng siêu âm.", includes: ["Siêu âm 2D", "Doppler màu", "Đo chức năng tim", "Báo cáo chi tiết"] },
  { id: "c4", name: "Holter ECG 24 giờ", category: "cardio", price: 750000, duration: "24 giờ", popular: false, insured: true, description: "Theo dõi nhịp tim liên tục trong 24 giờ.", includes: ["Lắp thiết bị", "Theo dõi 24h", "Phân tích kết quả", "Báo cáo chuyên sâu"] },

  // Nhi khoa
  { id: "p1", name: "Khám nhi tổng quát", category: "pediatric", price: 180000, duration: "30 phút", popular: true, insured: true, description: "Khám và tư vấn sức khỏe trẻ em từ 0–15 tuổi.", includes: ["Đánh giá phát triển", "Khám lâm sàng", "Tư vấn dinh dưỡng", "Lịch tiêm chủng"] },
  { id: "p2", name: "Khám dinh dưỡng nhi", category: "pediatric", price: 220000, duration: "40 phút", popular: false, insured: false, description: "Đánh giá và tư vấn dinh dưỡng cho trẻ.", includes: ["Đo nhân trắc học", "Đánh giá biểu đồ tăng trưởng", "Tư vấn chế độ ăn", "Lập kế hoạch dinh dưỡng"] },
  { id: "p3", name: "Tiêm phòng theo lịch", category: "pediatric", price: 120000, priceNote: "chưa tính vắc-xin", duration: "20 phút", popular: true, insured: false, description: "Tiêm phòng đúng lịch theo khuyến nghị Bộ Y tế.", includes: ["Khám sàng lọc trước tiêm", "Tiêm vắc-xin", "Theo dõi 30 phút sau tiêm", "Tư vấn phản ứng phụ"] },

  // Mắt
  { id: "e1", name: "Khám mắt tổng quát", category: "eye", price: 200000, duration: "30 phút", popular: true, insured: true, description: "Kiểm tra thị lực và sức khỏe mắt toàn diện.", includes: ["Đo thị lực", "Đo nhãn áp", "Soi đáy mắt", "Tư vấn kính"] },
  { id: "e2", name: "Đo khúc xạ & chỉnh kính", category: "eye", price: 150000, duration: "25 phút", popular: true, insured: false, description: "Đo độ cận/viễn/loạn và tư vấn kính phù hợp.", includes: ["Đo khúc xạ khách quan", "Đo khúc xạ chủ quan", "Tư vấn loại kính", "Đơn kính"] },

  // Tai Mũi Họng
  { id: "t1", name: "Khám Tai Mũi Họng", category: "ent", price: 200000, duration: "30 phút", popular: true, insured: true, description: "Khám chuyên sâu về tai, mũi, họng và thanh quản.", includes: ["Nội soi tai mũi họng cơ bản", "Khám lâm sàng", "Tư vấn điều trị", "Đơn thuốc"] },
  { id: "t2", name: "Nội soi TMH ống mềm", category: "ent", price: 350000, duration: "20 phút", popular: false, insured: true, description: "Quan sát trực tiếp thanh quản và vùng hầu họng bằng ống nội soi mềm.", includes: ["Gây tê tại chỗ", "Nội soi", "Chụp ảnh/quay phim", "Báo cáo kết quả"] },

  // Chỉnh hình
  { id: "o1", name: "Khám chỉnh hình", category: "ortho", price: 230000, duration: "40 phút", popular: true, insured: true, description: "Khám cơ xương khớp và tư vấn điều trị.", includes: ["Đánh giá cơ xương khớp", "Tầm vận động khớp", "Tư vấn điều trị", "Chỉ định cận lâm sàng"] },
  { id: "o2", name: "Vật lý trị liệu (1 buổi)", category: "ortho", price: 180000, duration: "45 phút", popular: false, insured: true, description: "Phục hồi chức năng bằng các phương pháp vật lý.", includes: ["Nhiệt trị liệu / Điện trị liệu", "Kéo giãn cột sống", "Bài tập trị liệu", "Hướng dẫn tại nhà"] },

  // Thần kinh
  { id: "n1", name: "Khám thần kinh", category: "neuro", price: 280000, duration: "45 phút", popular: false, insured: true, description: "Khám và đánh giá hệ thần kinh trung ương và ngoại vi.", includes: ["Khám phản xạ thần kinh", "Đánh giá nhận thức", "Tư vấn điều trị", "Chỉ định chuyên sâu"] },

  // Xét nghiệm
  { id: "l1", name: "Xét nghiệm máu tổng quát (CBC)", category: "lab", price: 85000, duration: "2–4 giờ", popular: true, insured: true, description: "Phân tích các thành phần tế bào máu.", includes: ["Hồng cầu, bạch cầu, tiểu cầu", "Hemoglobin", "Hematocrit", "Báo cáo kết quả"] },
  { id: "l2", name: "Sinh hóa máu cơ bản (7 chỉ số)", category: "lab", price: 180000, duration: "4–6 giờ", popular: true, insured: true, description: "Đánh giá chức năng gan, thận, đường huyết.", includes: ["Glucose", "Urea/Creatinine", "AST/ALT", "Cholesterol toàn phần"] },
  { id: "l3", name: "Xét nghiệm nước tiểu (10 chỉ số)", category: "lab", price: 60000, duration: "1–2 giờ", popular: false, insured: true, description: "Tổng phân tích nước tiểu.", includes: ["pH, tỷ trọng", "Protein, Glucose", "Hồng cầu, bạch cầu", "Báo cáo nhanh"] },
  { id: "l4", name: "Bộ xét nghiệm lipid máu", category: "lab", price: 220000, duration: "4–6 giờ", popular: false, insured: true, description: "Đánh giá nguy cơ tim mạch qua chỉ số lipid.", includes: ["Cholesterol toàn phần", "LDL, HDL", "Triglyceride", "Chỉ số nguy cơ tim mạch"] },

  // Tiêm chủng
  { id: "v1", name: "Vắc-xin cúm mùa", category: "vaccine", price: 265000, duration: "20 phút", popular: true, insured: false, description: "Phòng ngừa cúm mùa hàng năm.", includes: ["Khám sàng lọc", "Tiêm vắc-xin", "Theo dõi 30 phút", "Sổ tiêm chủng"] },
  { id: "v2", name: "Vắc-xin viêm gan B (người lớn)", category: "vaccine", price: 195000, priceNote: "/ mũi", duration: "20 phút", popular: false, insured: false, description: "Phòng ngừa viêm gan B – 3 mũi cơ bản.", includes: ["Xét nghiệm HBsAg trước tiêm", "Tiêm vắc-xin", "Theo dõi 30 phút", "Lịch tiêm nhắc"] },

  // Chẩn đoán hình ảnh
  { id: "i1", name: "Siêu âm ổ bụng tổng quát", category: "imaging", price: 200000, duration: "20 phút", popular: true, insured: true, description: "Đánh giá các tạng trong ổ bụng bằng siêu âm.", includes: ["Siêu âm gan, mật, tụy", "Thận, lách, bàng quang", "Ảnh và báo cáo", "Tư vấn kết quả"] },
  { id: "i2", name: "X-quang ngực thẳng", category: "imaging", price: 120000, duration: "15 phút", popular: false, insured: true, description: "Chụp X-quang phổi và trung thất.", includes: ["Chụp kỹ thuật số", "Đọc kết quả tức thì", "Phim và báo cáo", "Lưu trữ số hóa"] },
  { id: "i3", name: "Siêu âm tuyến giáp", category: "imaging", price: 220000, duration: "20 phút", popular: false, insured: true, description: "Đánh giá hình thái và tính chất tuyến giáp.", includes: ["Siêu âm 2D Doppler", "Đo kích thước", "Đánh giá nốt/u", "Báo cáo chi tiết"] },

  // Phẫu thuật nhỏ
  { id: "s1", name: "Tiểu phẫu ngoài da", category: "surgery", price: 500000, priceNote: "trở lên tùy ca", duration: "30–60 phút", popular: false, insured: true, description: "Các thủ thuật ngoại khoa nhỏ thực hiện tại phòng khám.", includes: ["Gây tê tại chỗ", "Phẫu thuật", "Băng bó vết thương", "Hướng dẫn chăm sóc sau"] },
];

const POPULAR_PACKAGES = [
  {
    id: "pkg1",
    name: "Gói Kiểm Tra Sức Khỏe Cơ Bản",
    desc: "Phù hợp cho người đi khám định kỳ lần đầu hoặc người bận rộn.",
    price: 490000,
    originalPrice: 605000,
    services: ["Khám tổng quát cơ bản", "Xét nghiệm máu tổng quát (CBC)", "Siêu âm ổ bụng tổng quát", "X-quang ngực thẳng"],
    badge: "Tiết kiệm 19%",
    color: "#2563EB",
  },
  {
    id: "pkg2",
    name: "Gói Tim Mạch Toàn Diện",
    desc: "Dành cho người có nguy cơ tim mạch hoặc trên 40 tuổi.",
    price: 780000,
    originalPrice: 1070000,
    services: ["Khám tim mạch", "Điện tim ECG 12 chuyển đạo", "Siêu âm tim", "Bộ xét nghiệm lipid máu"],
    badge: "Tiết kiệm 27%",
    color: "#DC2626",
  },
  {
    id: "pkg3",
    name: "Gói Sức Khỏe Nâng Cao",
    desc: "Kiểm tra toàn diện nhất — lý tưởng cho khám sức khỏe hàng năm.",
    price: 1290000,
    originalPrice: 1805000,
    services: ["Khám sức khỏe định kỳ nâng cao", "Sinh hóa máu cơ bản", "Bộ xét nghiệm lipid máu", "Điện tim ECG", "Tư vấn dinh dưỡng"],
    badge: "Tiết kiệm 29%",
    color: PRIMARY,
  },
];

// ── Helpers ───────────────────────────────────────────────────────────────────

function fmt(n: number) {
  return n.toLocaleString("vi-VN") + "đ";
}

// ── Service Row ───────────────────────────────────────────────────────────────

function ServiceRow({ svc, catColor, onBook }: {
  svc: Service; catColor: string; onBook: () => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-gray-100 last:border-b-0">
      <div
        className="flex items-center gap-4 px-5 py-3.5 hover:bg-gray-50/80 cursor-pointer transition-colors"
        onClick={() => setOpen(o => !o)}>
        {/* Name & badges */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm font-medium text-gray-800">{svc.name}</span>
            {svc.popular && (
              <span className="text-[10px] px-2 py-0.5 rounded-full font-semibold"
                style={{ background: ACCENT + "18", color: ACCENT }}>Phổ biến</span>
            )}
            {svc.insured && (
              <span className="text-[10px] px-2 py-0.5 rounded-full font-semibold"
                style={{ background: PRIMARY + "14", color: PRIMARY }}>Bảo hiểm</span>
            )}
          </div>
          <div className="text-xs text-gray-400 mt-0.5 flex items-center gap-2">
            <span>{svc.duration}</span>
          </div>
        </div>

        {/* Price */}
        <div className="text-right shrink-0">
          <div className="font-bold text-gray-900 text-sm">{fmt(svc.price)}</div>
          {svc.priceNote && <div className="text-xs text-gray-400">{svc.priceNote}</div>}
        </div>

        {/* Book button */}
        <button
          className="shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold text-white transition-colors"
          style={{ background: catColor }}
          onClick={e => { e.stopPropagation(); onBook(); }}>
          Đặt lịch
        </button>

        {/* Expand toggle */}
        <ChevronDown size={15} className="text-gray-300 shrink-0 transition-transform"
          style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)" }} />
      </div>

      {/* Expanded detail */}
      {open && (
        <div className="px-5 pb-4 bg-gray-50/60">
          <p className="text-xs text-gray-500 mb-2">{svc.description}</p>
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            {svc.includes.map(inc => (
              <div key={inc} className="flex items-center gap-1.5">
                <CheckCircle size={11} style={{ color: catColor }} />
                <span className="text-xs text-gray-600">{inc}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ── Package Card ──────────────────────────────────────────────────────────────

function PackageCard({ pkg, onBook }: { pkg: typeof POPULAR_PACKAGES[0]; onBook: () => void }) {
  const [hover, setHover] = useState(false);
  return (
    <div
      className="bg-white rounded-2xl border overflow-hidden flex flex-col transition-all duration-200"
      style={{
        borderColor: hover ? pkg.color + "50" : "#F0EDE8",
        boxShadow: hover ? `0 8px 32px ${pkg.color}18` : "0 2px 8px rgba(0,0,0,0.05)",
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}>
      {/* Header band */}
      <div className="px-5 pt-5 pb-4" style={{ background: pkg.color + "0E" }}>
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="text-xs font-bold px-2.5 py-0.5 rounded-full mb-2.5 inline-block text-white"
              style={{ background: pkg.color }}>{pkg.badge}</div>
            <h3 className="font-bold text-gray-900 leading-tight text-base">{pkg.name}</h3>
            <p className="text-xs text-gray-500 mt-1 leading-relaxed">{pkg.desc}</p>
          </div>
        </div>
        <div className="mt-3 flex items-end gap-2">
          <span className="text-2xl font-bold" style={{ color: pkg.color }}>{fmt(pkg.price)}</span>
          <span className="text-sm text-gray-400 line-through mb-0.5">{fmt(pkg.originalPrice)}</span>
        </div>
      </div>

      {/* Services list */}
      <div className="px-5 py-4 flex-1 space-y-2">
        {pkg.services.map(s => (
          <div key={s} className="flex items-center gap-2">
            <CheckCircle size={13} style={{ color: pkg.color }} className="shrink-0" />
            <span className="text-sm text-gray-700">{s}</span>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="px-5 pb-5">
        <button
          onClick={onBook}
          className="w-full py-2.5 rounded-xl text-white text-sm font-semibold transition-opacity hover:opacity-90"
          style={{ background: pkg.color }}>
          Đặt gói này
        </button>
      </div>
    </div>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────

export function PricingPage({ onBook }: { onBook: () => void }) {
  const [search, setSearch] = useState("");
  const [activeCat, setActiveCat] = useState("all");
  const [insuredOnly, setInsuredOnly] = useState(false);

  const catColor = CATEGORIES.find(c => c.id === activeCat)?.color ?? PRIMARY;

  const grouped = useMemo(() => {
    let list = SERVICES;
    if (activeCat !== "all") list = list.filter(s => s.category === activeCat);
    if (insuredOnly) list = list.filter(s => s.insured);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(s => s.name.toLowerCase().includes(q) || s.description.toLowerCase().includes(q));
    }

    // group by category
    const map = new Map<string, Service[]>();
    list.forEach(s => {
      const arr = map.get(s.category) ?? [];
      arr.push(s);
      map.set(s.category, arr);
    });
    return map;
  }, [search, activeCat, insuredOnly]);

  const totalShown = Array.from(grouped.values()).reduce((a, b) => a + b.length, 0);

  return (
    <div className="min-h-screen" style={{ background: BG }}>

      {/* Hero */}
      <div className="relative overflow-hidden"
        style={{ background: `linear-gradient(135deg, #0d3d2e 0%, ${PRIMARY} 60%, #1e7a5c 100%)` }}>
        <div className="absolute inset-0 opacity-10">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs><pattern id="pdots" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.5" fill="white" />
            </pattern></defs>
            <rect width="100%" height="100%" fill="url(#pdots)" />
          </svg>
        </div>
        <div className="relative max-w-5xl mx-auto px-6 py-14">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur px-4 py-1.5 rounded-full text-white/90 text-sm mb-4">
              <Tag size={14} />
              <span>Giá niêm yết công khai — không phát sinh thêm</span>
            </div>
            <h1 className="text-white text-3xl font-bold mb-2" style={{ fontFamily: "Lora, serif" }}>
              Bảng Giá Dịch Vụ
            </h1>
            <p className="text-white/75 text-base">Tất cả dịch vụ khám chữa bệnh tại hệ thống MedCare</p>
          </div>

          {/* Stats */}
          <div className="flex justify-center gap-10 mb-8">
            {[
              { value: `${SERVICES.length}+`, label: "Dịch vụ" },
              { value: "12", label: "Chuyên khoa" },
              { value: "Từ 60.000đ", label: "Mức giá khởi điểm" },
              { value: "Bảo hiểm", label: "Chấp nhận BHYT" },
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
              placeholder="Tìm kiếm dịch vụ..."
              className="w-full pl-11 pr-4 py-3 rounded-xl bg-white text-gray-800 text-sm shadow-lg border-0 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white/60"
            />
          </div>
        </div>
      </div>

      {/* Category tabs — sticky */}
      <div className="sticky top-14 z-20 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex items-center gap-1 overflow-x-auto py-2.5 scrollbar-hide">
            {CATEGORIES.map(cat => {
              const Icon = cat.icon;
              const active = activeCat === cat.id;
              return (
                <button key={cat.id}
                  onClick={() => setActiveCat(cat.id)}
                  className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all shrink-0"
                  style={active
                    ? { background: cat.color, color: "white" }
                    : { background: "#F3F4F6", color: "#6B7280" }}>
                  <Icon size={13} />
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-8 space-y-8">

        {/* Filter row */}
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <div
                className="relative w-9 h-5 rounded-full transition-colors"
                style={{ background: insuredOnly ? PRIMARY : "#D1D5DB" }}
                onClick={() => setInsuredOnly(o => !o)}>
                <div className="absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform"
                  style={{ transform: insuredOnly ? "translateX(18px)" : "translateX(2px)" }} />
              </div>
              <span className="text-sm text-gray-600 flex items-center gap-1">
                <Shield size={13} className="text-[#16594A]" />
                Chỉ dịch vụ bảo hiểm
              </span>
            </label>
          </div>
          <div className="text-xs text-gray-400">
            {totalShown} dịch vụ {activeCat !== "all" ? `trong "${CATEGORIES.find(c => c.id === activeCat)?.label}"` : ""}
          </div>
        </div>

        {/* Packages — show only when viewing "all" with no search */}
        {activeCat === "all" && !search && !insuredOnly && (
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Star size={16} className="text-amber-400" fill="currentColor" />
              <h2 className="font-bold text-gray-900">Gói dịch vụ nổi bật</h2>
              <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">Tiết kiệm hơn</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {POPULAR_PACKAGES.map(pkg => (
                <PackageCard key={pkg.id} pkg={pkg} onBook={onBook} />
              ))}
            </div>
          </div>
        )}

        {/* Services grouped by category */}
        {grouped.size === 0 ? (
          <div className="text-center py-16">
            <Tag size={48} className="mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500 text-sm">Không tìm thấy dịch vụ phù hợp</p>
            <button onClick={() => { setSearch(""); setActiveCat("all"); setInsuredOnly(false); }}
              className="mt-3 text-[#16594A] text-sm hover:underline">Xóa bộ lọc</button>
          </div>
        ) : (
          Array.from(grouped.entries()).map(([catId, svcs]) => {
            const cat = CATEGORIES.find(c => c.id === catId);
            if (!cat) return null;
            const Icon = cat.icon;
            return (
              <div key={catId} className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
                {/* Category header */}
                <div className="flex items-center gap-3 px-5 py-3.5 border-b border-gray-100"
                  style={{ background: cat.color + "08" }}>
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: cat.color + "18" }}>
                    <Icon size={16} style={{ color: cat.color }} />
                  </div>
                  <div className="flex-1">
                    <span className="font-bold text-gray-800">{cat.label}</span>
                    <span className="text-xs text-gray-400 ml-2">{svcs.length} dịch vụ</span>
                  </div>
                  <button onClick={onBook}
                    className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors"
                    style={{ color: cat.color, background: cat.color + "12" }}>
                    <Calendar size={12} />
                    Đặt lịch khám
                  </button>
                </div>

                {/* Service rows */}
                {svcs.map(svc => (
                  <ServiceRow key={svc.id} svc={svc} catColor={cat.color} onBook={onBook} />
                ))}
              </div>
            );
          })
        )}

        {/* Notes */}
        <div className="bg-white rounded-2xl border border-gray-100 p-5 space-y-3">
          <div className="flex items-center gap-2 mb-1">
            <Info size={15} className="text-[#16594A]" />
            <span className="font-semibold text-gray-800 text-sm">Lưu ý về bảng giá</span>
          </div>
          {[
            "Giá trên chưa bao gồm thuốc và vật tư tiêu hao phát sinh trong quá trình điều trị.",
            "Bệnh nhân có bảo hiểm y tế (BHYT) được hưởng quyền lợi theo quy định của Bộ Y tế.",
            "Giá gói tiêm phòng chưa bao gồm chi phí vắc-xin. Giá vắc-xin theo từng loại sẽ được thông báo khi đặt lịch.",
            "MedCare chấp nhận thanh toán tiền mặt, thẻ ngân hàng và ví điện tử (Momo, ZaloPay, VNPay).",
            "Giá có thể thay đổi theo từng cơ sở và thời điểm. Vui lòng liên hệ 1800 6789 để xác nhận.",
          ].map((note, i) => (
            <div key={i} className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-[#16594A]/40 mt-1.5 shrink-0" />
              <p className="text-xs text-gray-500 leading-relaxed">{note}</p>
            </div>
          ))}
        </div>

        {/* Trust strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pb-2">
          {[
            { icon: Shield,   title: "BHYT chấp nhận",     sub: "Áp dụng toàn bộ cơ sở" },
            { icon: Tag,      title: "Giá niêm yết",        sub: "Không phát sinh thêm" },
            { icon: Users,    title: "Ưu đãi thành viên",   sub: "Giảm đến 20% cho hội viên" },
            { icon: Star,     title: "Đảm bảo chất lượng",  sub: "ISO 9001:2015" },
          ].map(item => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="bg-white rounded-2xl border border-gray-100 p-4 flex items-center gap-3 shadow-sm">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: PRIMARY + "12" }}>
                  <Icon size={16} style={{ color: PRIMARY }} />
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-800">{item.title}</div>
                  <div className="text-xs text-gray-400">{item.sub}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
