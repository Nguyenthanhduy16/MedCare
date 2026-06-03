import { useState, useMemo } from "react";
import {
  Search, Star, MapPin, Clock, ChevronRight, X,
  Stethoscope, Award, GraduationCap, Globe, CheckCircle,
  Calendar, MessageCircle, Phone, Filter, ChevronDown,
  ThumbsUp, UserCheck,
} from "lucide-react";

const PRIMARY = "#16594A";
const ACCENT  = "#C85A32";

// ── Data ──────────────────────────────────────────────────────────────────────
interface Doctor {
  id: string; name: string; title: string; specialty: string; subSpec: string;
  experience: number; rating: number; reviews: number; clinics: string[];
  nextSlot: string; tags: string[]; photo: string; gender: "male" | "female";
  price: string; education: string; bio: string; languages: string[];
  available: boolean;
}

const DOCTORS: Doctor[] = [
  {
    id:"D001", name:"BS. CK II Nguyễn Thị Hoa", title:"Chuyên khoa II",
    specialty:"Nội khoa", subSpec:"Tiêu hóa – Gan mật",
    experience:18, rating:4.9, reviews:342,
    clinics:["CS Hoàn Kiếm","CS Ba Đình"], nextSlot:"Hôm nay, 14:30",
    tags:["Nội soi tiêu hóa","Gan mật","Tiếng Anh"],
    photo:"photo-1659353888906-adb3e0041693", gender:"female",
    price:"200.000đ",
    education:"ĐH Y Hà Nội · Bệnh viện Bạch Mai",
    bio:"Hơn 18 năm kinh nghiệm trong chuyên khoa nội tiêu hóa và gan mật. Tốt nghiệp xuất sắc ĐH Y Hà Nội, từng tu nghiệp tại Hàn Quốc và Nhật Bản.",
    languages:["Tiếng Việt","Tiếng Anh"], available:true,
  },
  {
    id:"D002", name:"BS. CK I Trần Minh Khoa", title:"Chuyên khoa I",
    specialty:"Tim mạch", subSpec:"Can thiệp tim mạch",
    experience:12, rating:4.8, reviews:215,
    clinics:["CS Cầu Giấy","CS Hai Bà Trưng"], nextSlot:"Ngày mai, 09:00",
    tags:["Siêu âm tim","Holter ECG","Cao huyết áp"],
    photo:"photo-1612349317150-e413f6a5b16d", gender:"male",
    price:"250.000đ",
    education:"ĐH Y Hà Nội · Bệnh viện Bạch Mai",
    bio:"Chuyên gia can thiệp tim mạch với 12 năm kinh nghiệm. Thực hiện hàng nghìn ca siêu âm tim và holter ECG, đặc biệt giỏi chẩn đoán rối loạn nhịp tim.",
    languages:["Tiếng Việt"], available:true,
  },
  {
    id:"D003", name:"BS. Lê Thu Trang", title:"Bác sĩ",
    specialty:"Nhi khoa", subSpec:"Nhi sơ sinh – Dinh dưỡng",
    experience:8, rating:4.9, reviews:489,
    clinics:["CS Hoàn Kiếm","CS Đống Đa"], nextSlot:"Hôm nay, 16:00",
    tags:["Trẻ sơ sinh","Dinh dưỡng nhi","Tiêm chủng"],
    photo:"photo-1638202993928-7267aad84c31", gender:"female",
    price:"180.000đ",
    education:"ĐH Y Hà Nội · Bệnh viện Nhi Trung ương",
    bio:"Bác sĩ nhi khoa yêu trẻ, chuyên về sức khỏe trẻ sơ sinh và tư vấn dinh dưỡng. Được hơn 480 phụ huynh đánh giá 5 sao vì sự tận tâm và kiên nhẫn.",
    languages:["Tiếng Việt","Tiếng Anh"], available:true,
  },
  {
    id:"D004", name:"TS. BS Phạm Đức Thắng", title:"Tiến sĩ",
    specialty:"Da liễu", subSpec:"Thẩm mỹ da – Laser",
    experience:14, rating:4.7, reviews:178,
    clinics:["CS Ba Đình"], nextSlot:"23/05, 10:30",
    tags:["Laser CO2","Trị mụn","Thẩm mỹ da"],
    photo:"photo-1622253692010-333f2da6031d", gender:"male",
    price:"300.000đ",
    education:"ĐH Y Hà Nội · Đại học Paris VI",
    bio:"Tiến sĩ da liễu với chuyên môn sâu về laser và thẩm mỹ da. Tốt nghiệp tiến sĩ tại Pháp, mang về những kỹ thuật điều trị tiên tiến nhất.",
    languages:["Tiếng Việt","Tiếng Pháp","Tiếng Anh"], available:false,
  },
  {
    id:"D005", name:"BS. CK II Võ Ngọc Lan", title:"Chuyên khoa II",
    specialty:"Mắt", subSpec:"Khúc xạ – Cườm mắt",
    experience:20, rating:4.8, reviews:267,
    clinics:["CS Hoàn Kiếm","CS Cầu Giấy"], nextSlot:"Ngày mai, 14:00",
    tags:["Phẫu thuật Lasik","Cườm","Kính áp tròng"],
    photo:"photo-1706565029539-d09af5896340", gender:"female",
    price:"220.000đ",
    education:"ĐH Y Hà Nội · Bệnh viện Mắt Trung ương",
    bio:"20 năm kinh nghiệm trong lĩnh vực mắt học, đặc biệt chuyên sâu về phẫu thuật khúc xạ và điều trị cườm đá. Thực hiện hơn 2.000 ca phẫu thuật thành công.",
    languages:["Tiếng Việt","Tiếng Anh"], available:true,
  },
  {
    id:"D006", name:"BS. Nguyễn Hoàng Nam", title:"Bác sĩ",
    specialty:"Tai mũi họng", subSpec:"Nội soi TMH – Thính học",
    experience:9, rating:4.6, reviews:134,
    clinics:["CS Hai Bà Trưng","CS Đống Đa"], nextSlot:"24/05, 08:30",
    tags:["Nội soi mũi xoang","Viêm họng","Thính lực"],
    photo:"photo-1645066928295-2506defde470", gender:"male",
    price:"170.000đ",
    education:"ĐH Y Hà Nội · Bệnh viện Tai Mũi Họng TW",
    bio:"Chuyên gia nội soi tai mũi họng với 9 năm kinh nghiệm điều trị viêm xoang mạn tính và các bệnh lý đường hô hấp trên. Được đào tạo chuyên sâu tại Hà Nội.",
    languages:["Tiếng Việt"], available:true,
  },
  {
    id:"D007", name:"BS. CK I Đặng Thị Minh", title:"Chuyên khoa I",
    specialty:"Phụ sản", subSpec:"Thai sản – Siêu âm",
    experience:11, rating:4.9, reviews:401,
    clinics:["CS Ba Đình","CS Cầu Giấy"], nextSlot:"Hôm nay, 15:30",
    tags:["Siêu âm thai","Thai kỳ nguy cơ cao","Tư vấn tiền sản"],
    photo:"photo-1673865641073-4479f93a7776", gender:"female",
    price:"230.000đ",
    education:"ĐH Y Hà Nội · Bệnh viện Phụ sản Trung ương",
    bio:"Chuyên khoa I Sản phụ khoa với hơn 11 năm tại Bệnh viện Phụ sản Trung ương. Nhiều kinh nghiệm trong quản lý thai kỳ nguy cơ cao và siêu âm chẩn đoán thai.",
    languages:["Tiếng Việt","Tiếng Anh"], available:true,
  },
  {
    id:"D008", name:"BS. Bùi Quang Huy", title:"Bác sĩ",
    specialty:"Nội khoa", subSpec:"Hô hấp – Dị ứng",
    experience:7, rating:4.5, reviews:98,
    clinics:["CS Đống Đa"], nextSlot:"23/05, 13:30",
    tags:["Hen suyễn","Dị ứng","COPD"],
    photo:"photo-1582750433449-648ed127bb54", gender:"male",
    price:"160.000đ",
    education:"ĐH Y Hà Nội · Bệnh viện Phổi TW",
    bio:"Bác sĩ nội hô hấp và dị ứng với 7 năm kinh nghiệm điều trị hen suyễn, COPD và các bệnh dị ứng hô hấp. Áp dụng phác đồ GINA và GOLD mới nhất.",
    languages:["Tiếng Việt"], available:false,
  },
];

const SPECIALTIES = ["Tất cả", "Nội khoa", "Tim mạch", "Nhi khoa", "Da liễu", "Mắt", "Tai mũi họng", "Phụ sản"];
const CLINICS_FILTER = ["Tất cả cơ sở", "CS Hoàn Kiếm", "CS Ba Đình", "CS Cầu Giấy", "CS Đống Đa", "CS Hai Bà Trưng"];
const SORT_OPTIONS = ["Đánh giá cao nhất", "Kinh nghiệm nhiều nhất", "Giá thấp nhất", "Lịch sớm nhất"];

// ── Slot data for modal ───────────────────────────────────────────────────────
const SLOTS = {
  "2026-05-22": { morning: ["08:00","09:00","10:00"], afternoon: ["13:30","14:30"] },
  "2026-05-23": { morning: ["08:30","09:30"], afternoon: ["13:00","14:00","15:00"] },
  "2026-05-24": { morning: ["08:00","09:00","10:30"], afternoon: ["14:00","16:00"] },
};
const SLOT_DAYS = Object.keys(SLOTS) as (keyof typeof SLOTS)[];

// ── Doctor profile modal ───────────────────────────────────────────────────────
function DoctorModal({ doctor, onClose, onBook, onMessage, onCall }: {
  doctor: Doctor; onClose: () => void; onBook: () => void;
  onMessage: (doctor: Doctor) => void; onCall: (doctor: Doctor) => void;
}) {
  const [tab, setTab] = useState<"info" | "schedule" | "reviews">("info");
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  const mockReviews = [
    { name: "Nguyễn V. A.", stars: 5, text: "Bác sĩ rất tận tâm, giải thích rõ ràng từng bước điều trị. Sẽ quay lại!", date: "20/05/2026" },
    { name: "Lê T. H.",     stars: 4, text: "Chờ hơi lâu nhưng bác sĩ khám rất kỹ lưỡng. Thuốc phát hiệu quả.", date: "18/05/2026" },
    { name: "Trần B. T.",   stars: 5, text: "Chuyên môn giỏi, nhẹ nhàng và không gây đau khi thăm khám. Cảm ơn bác sĩ!", date: "15/05/2026" },
  ];

  const starDist = [60, 25, 10, 3, 2];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
      <div
        className="relative bg-white rounded-3xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="relative p-6 pb-4 border-b border-gray-100" style={{ background: `linear-gradient(135deg, ${PRIMARY}0C, #fff8f5)` }}>
          <button onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-xl flex items-center justify-center text-gray-400 hover:bg-gray-100 transition-all">
            <X size={16} />
          </button>
          <div className="flex items-start gap-5">
            <img
              src={`https://images.unsplash.com/${doctor.photo}?auto=format&fit=crop&w=160&q=80`}
              alt={doctor.name}
              className="w-24 h-24 rounded-2xl object-cover border-2 border-white shadow-md shrink-0"
            />
            <div className="flex-1 min-w-0 pt-1">
              <div className="flex items-center gap-2 flex-wrap mb-1">
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full" style={{ background: `${PRIMARY}15`, color: PRIMARY }}>
                  {doctor.title}
                </span>
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-600">
                  {doctor.specialty}
                </span>
                {doctor.available ? (
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-600 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> Đang nhận lịch
                  </span>
                ) : (
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-500">Hết lịch hôm nay</span>
                )}
              </div>
              <h2 className="text-xl font-bold text-gray-900" style={{ fontFamily: "Lora, serif" }}>{doctor.name}</h2>
              <p className="text-sm text-gray-500 mt-0.5">{doctor.subSpec}</p>
              <div className="flex items-center gap-4 mt-2 flex-wrap">
                <div className="flex items-center gap-1">
                  {[1,2,3,4,5].map(i => (
                    <Star key={i} size={14} fill={i <= Math.round(doctor.rating) ? "#FBBF24" : "none"} stroke={i <= Math.round(doctor.rating) ? "#FBBF24" : "#D1D5DB"} strokeWidth={1.5} />
                  ))}
                  <span className="text-sm font-bold text-gray-800 ml-1">{doctor.rating}</span>
                  <span className="text-xs text-gray-400">({doctor.reviews} đánh giá)</span>
                </div>
                <span className="text-xs text-gray-500 flex items-center gap-1">
                  <Award size={12} style={{ color: PRIMARY }} /> {doctor.experience} năm kinh nghiệm
                </span>
                <span className="text-xs text-gray-500 flex items-center gap-1">
                  <MapPin size={12} style={{ color: PRIMARY }} /> {doctor.clinics.join(" · ")}
                </span>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-0 mt-5 border-b border-gray-100 -mb-4">
            {(["info","schedule","reviews"] as const).map(t => (
              <button key={t} onClick={() => setTab(t)}
                className="px-5 py-2.5 text-sm font-semibold border-b-2 transition-all"
                style={tab === t
                  ? { borderColor: PRIMARY, color: PRIMARY }
                  : { borderColor: "transparent", color: "#9CA3AF" }}>
                {t === "info" ? "Thông tin" : t === "schedule" ? "Đặt lịch" : "Đánh giá"}
              </button>
            ))}
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {tab === "info" && (
            <div className="space-y-5">
              <div>
                <h4 className="font-bold text-gray-800 mb-2 flex items-center gap-2">
                  <UserCheck size={15} style={{ color: PRIMARY }} /> Giới thiệu
                </h4>
                <p className="text-sm text-gray-600 leading-relaxed">{doctor.bio}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 rounded-2xl p-4">
                  <h4 className="font-bold text-gray-700 text-xs uppercase tracking-wide mb-3 flex items-center gap-1.5">
                    <GraduationCap size={13} style={{ color: PRIMARY }} /> Học vấn & Đào tạo
                  </h4>
                  <p className="text-sm text-gray-600">{doctor.education}</p>
                </div>
                <div className="bg-gray-50 rounded-2xl p-4">
                  <h4 className="font-bold text-gray-700 text-xs uppercase tracking-wide mb-3 flex items-center gap-1.5">
                    <Globe size={13} style={{ color: PRIMARY }} /> Ngôn ngữ
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {doctor.languages.map(l => (
                      <span key={l} className="text-xs px-2.5 py-1 rounded-full font-medium" style={{ background: `${PRIMARY}12`, color: PRIMARY }}>{l}</span>
                    ))}
                  </div>
                </div>
              </div>
              <div>
                <h4 className="font-bold text-gray-800 mb-2.5 text-xs uppercase tracking-wide flex items-center gap-1.5">
                  <Stethoscope size={13} style={{ color: PRIMARY }} /> Chuyên sâu
                </h4>
                <div className="flex flex-wrap gap-2">
                  {doctor.tags.map(tag => (
                    <span key={tag} className="text-sm px-3 py-1.5 rounded-xl font-medium border" style={{ borderColor: `${PRIMARY}30`, color: PRIMARY, background: `${PRIMARY}08` }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: "Bệnh nhân", value: `${(doctor.reviews * 3).toLocaleString()}+`, sub: "đã khám" },
                  { label: "Đánh giá", value: `${doctor.rating}/5`, sub: `${doctor.reviews} lượt` },
                  { label: "Kinh nghiệm", value: `${doctor.experience} năm`, sub: "chuyên môn" },
                ].map(s => (
                  <div key={s.label} className="text-center bg-gray-50 rounded-2xl p-3">
                    <p className="text-xl font-extrabold" style={{ color: PRIMARY }}>{s.value}</p>
                    <p className="text-xs font-semibold text-gray-700">{s.label}</p>
                    <p className="text-[11px] text-gray-400">{s.sub}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "schedule" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-600">Chọn ngày và giờ phù hợp để đặt lịch khám</p>
                <span className="text-sm font-bold" style={{ color: PRIMARY }}>Phí khám: {doctor.price}</span>
              </div>
              {SLOT_DAYS.map(dateStr => {
                const day = new Date(dateStr);
                const label = dateStr === "2026-05-22" ? "Hôm nay" : dateStr === "2026-05-23" ? "Ngày mai" : `${day.getDate()}/${day.getMonth()+1}`;
                const slots = SLOTS[dateStr];
                return (
                  <div key={dateStr} className="border border-gray-100 rounded-2xl overflow-hidden">
                    <div className="px-4 py-2.5 bg-gray-50 border-b border-gray-100 flex items-center gap-2">
                      <Calendar size={13} style={{ color: PRIMARY }} />
                      <span className="text-sm font-bold text-gray-700">{label}</span>
                      <span className="text-xs text-gray-400 ml-auto">
                        {dateStr.split("-").reverse().slice(0,2).join("/")}
                      </span>
                    </div>
                    <div className="p-4 space-y-3">
                      {(["morning","afternoon"] as const).map(period => (
                        <div key={period}>
                          <p className="text-xs font-bold text-gray-400 mb-2 uppercase tracking-wide">
                            {period === "morning" ? "Buổi sáng" : "Buổi chiều"}
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {slots[period].map(time => {
                              const key = `${dateStr}-${time}`;
                              const active = selectedSlot === key;
                              return (
                                <button key={time} onClick={() => setSelectedSlot(active ? null : key)}
                                  className="px-4 py-2 rounded-xl text-sm font-semibold border-2 transition-all"
                                  style={active
                                    ? { background: PRIMARY, color: "white", borderColor: PRIMARY }
                                    : { background: "white", color: "#374151", borderColor: "#E5E7EB" }}>
                                  {time}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {tab === "reviews" && (
            <div className="space-y-5">
              {/* Summary */}
              <div className="flex gap-6 p-5 bg-gray-50 rounded-2xl">
                <div className="text-center shrink-0">
                  <p className="text-5xl font-extrabold" style={{ color: PRIMARY }}>{doctor.rating}</p>
                  <div className="flex items-center justify-center gap-0.5 my-1">
                    {[1,2,3,4,5].map(i => (
                      <Star key={i} size={14} fill={i <= Math.round(doctor.rating) ? "#FBBF24" : "none"} stroke={i <= Math.round(doctor.rating) ? "#FBBF24" : "#D1D5DB"} strokeWidth={1.5} />
                    ))}
                  </div>
                  <p className="text-xs text-gray-400">{doctor.reviews} đánh giá</p>
                </div>
                <div className="flex-1 space-y-1.5">
                  {starDist.map((pct, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <span className="text-xs text-gray-500 w-4 text-right">{5-i}</span>
                      <Star size={11} fill="#FBBF24" stroke="#FBBF24" strokeWidth={1.5} />
                      <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div className="h-full rounded-full" style={{ width: `${pct}%`, background: "#FBBF24" }} />
                      </div>
                      <span className="text-xs text-gray-400 w-7">{pct}%</span>
                    </div>
                  ))}
                </div>
              </div>
              {/* Reviews */}
              <div className="space-y-3">
                {mockReviews.map((r, i) => (
                  <div key={i} className="border border-gray-100 rounded-2xl p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ background: PRIMARY }}>
                          {r.name[0]}
                        </div>
                        <p className="text-sm font-semibold text-gray-800">{r.name}</p>
                      </div>
                      <div className="flex items-center gap-1">
                        {[1,2,3,4,5].map(s => (
                          <Star key={s} size={12} fill={s <= r.stars ? "#FBBF24" : "none"} stroke={s <= r.stars ? "#FBBF24" : "#D1D5DB"} strokeWidth={1.5} />
                        ))}
                        <span className="text-xs text-gray-400 ml-1">{r.date}</span>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">{r.text}</p>
                    <button className="text-xs text-gray-400 flex items-center gap-1 mt-2 hover:text-gray-600 transition-colors">
                      <ThumbsUp size={11} /> Hữu ích
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-100 bg-white flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => { onCall(doctor); onClose(); }}
              title="Gọi điện thoại"
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-gray-200 hover:bg-green-50 hover:border-green-300 hover:text-green-600 transition-all text-gray-500 text-sm font-medium">
              <Phone size={15} />
              <span>Gọi điện</span>
            </button>
            <button
              onClick={() => { onMessage(doctor); onClose(); }}
              title="Nhắn tin"
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-gray-200 hover:bg-[#16594A]/8 hover:border-[#16594A]/40 hover:text-[#16594A] transition-all text-gray-500 text-sm font-medium">
              <MessageCircle size={15} />
              <span>Nhắn tin</span>
            </button>
          </div>
          <button
            onClick={onBook}
            className="flex-1 max-w-xs py-2.5 rounded-xl text-sm font-bold text-white flex items-center justify-center gap-2 hover:opacity-90 transition-all shadow-sm"
            style={{ background: ACCENT }}
          >
            <Calendar size={15} />
            {tab === "schedule" && selectedSlot ? "Xác nhận đặt lịch" : "Đặt lịch khám"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Doctor card ───────────────────────────────────────────────────────────────
function DoctorCard({ doctor, onView, onBook }: {
  doctor: Doctor; onView: () => void; onBook: () => void;
}) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all overflow-hidden flex flex-col">
      {/* Photo */}
      <div className="relative h-52 overflow-hidden bg-gray-100">
        <img
          src={`https://images.unsplash.com/${doctor.photo}?auto=format&fit=crop&w=400&q=80`}
          alt={doctor.name}
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        {/* Availability badge */}
        <div className="absolute top-3 right-3">
          <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full backdrop-blur-sm ${
            doctor.available ? "bg-emerald-500/90 text-white" : "bg-gray-600/80 text-white"
          }`}>
            {doctor.available ? "Còn lịch" : "Hết hôm nay"}
          </span>
        </div>
        {/* Rating overlay */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1.5 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full">
          <Star size={12} fill="#FBBF24" stroke="#FBBF24" strokeWidth={1.5} />
          <span className="text-xs font-bold text-gray-800">{doctor.rating}</span>
          <span className="text-[10px] text-gray-500">({doctor.reviews})</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <div className="mb-2">
          <div className="flex items-center gap-1.5 mb-1">
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full" style={{ background: `${PRIMARY}12`, color: PRIMARY }}>
              {doctor.title}
            </span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">
              {doctor.specialty}
            </span>
          </div>
          <h3 className="font-bold text-gray-900" style={{ fontFamily: "Lora, serif" }}>{doctor.name}</h3>
          <p className="text-xs text-gray-500 mt-0.5">{doctor.subSpec}</p>
        </div>

        {/* Info row */}
        <div className="space-y-1.5 mb-3">
          <div className="flex items-center gap-1.5 text-xs text-gray-500">
            <Award size={12} style={{ color: PRIMARY }} />
            <span>{doctor.experience} năm kinh nghiệm · {doctor.price}/lần</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-gray-500">
            <MapPin size={12} style={{ color: PRIMARY }} />
            <span className="truncate">{doctor.clinics.join(" · ")}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs font-semibold" style={{ color: PRIMARY }}>
            <Clock size={12} />
            <span>Lịch gần nhất: {doctor.nextSlot}</span>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mb-4">
          {doctor.tags.slice(0, 3).map(tag => (
            <span key={tag} className="text-[11px] px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 font-medium">
              {tag}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex gap-2 mt-auto">
          <button onClick={onView}
            className="flex-1 py-2 rounded-xl text-sm font-semibold border border-gray-200 hover:border-[#16594A]/40 hover:text-[#16594A] transition-all text-gray-700">
            Xem hồ sơ
          </button>
          <button onClick={onBook}
            className="flex-1 py-2 rounded-xl text-sm font-bold text-white hover:opacity-90 transition-all"
            style={{ background: ACCENT }}>
            Đặt lịch
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Main DoctorsPage ──────────────────────────────────────────────────────────
export function DoctorsPage({ onBook, onMessage, onCall }: {
  onBook: () => void;
  onMessage?: (doctor: Doctor) => void;
  onCall?: (doctor: Doctor) => void;
}) {
  const [search,      setSearch]      = useState("");
  const [specialty,   setSpecialty]   = useState("Tất cả");
  const [clinic,      setClinic]      = useState("Tất cả cơ sở");
  const [sortBy,      setSortBy]      = useState("Đánh giá cao nhất");
  const [selectedDoc, setSelectedDoc] = useState<Doctor | null>(null);

  const filtered = useMemo(() => {
    let list = DOCTORS.filter(d => {
      const q = search.toLowerCase();
      const mSearch = !q || d.name.toLowerCase().includes(q) || d.specialty.toLowerCase().includes(q) || d.subSpec.toLowerCase().includes(q);
      const mSpec   = specialty === "Tất cả" || d.specialty === specialty;
      const mClinic = clinic === "Tất cả cơ sở" || d.clinics.includes(clinic);
      return mSearch && mSpec && mClinic;
    });
    if (sortBy === "Đánh giá cao nhất") list = [...list].sort((a, b) => b.rating - a.rating);
    else if (sortBy === "Kinh nghiệm nhiều nhất") list = [...list].sort((a, b) => b.experience - a.experience);
    else if (sortBy === "Lịch sớm nhất") list = [...list].sort((a, b) => (a.available ? -1 : 1) - (b.available ? -1 : 1));
    return list;
  }, [search, specialty, clinic, sortBy]);

  return (
    <div className="min-h-screen" style={{ background: "#F9F6F0" }}>

      {/* Hero banner */}
      <div className="py-12 px-6" style={{ background: `linear-gradient(135deg, ${PRIMARY} 0%, #1d7a62 100%)` }}>
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/15 text-white text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
            <Stethoscope size={12} /> Đội ngũ {DOCTORS.length} bác sĩ chuyên khoa
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3" style={{ fontFamily: "Lora, serif" }}>
            Tìm Bác sĩ phù hợp với bạn
          </h1>
          <p className="text-white/75 text-sm mb-8 max-w-lg mx-auto">
            Đặt lịch khám với các chuyên gia hàng đầu. Kinh nghiệm, tận tâm và chuyên nghiệp.
          </p>

          {/* Search bar */}
          <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl flex items-center gap-3 px-4 py-3.5">
            <Search size={18} className="text-gray-400 shrink-0" />
            <input
              value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Tìm theo tên bác sĩ, chuyên khoa, bệnh lý..."
              className="flex-1 text-sm outline-none text-gray-700 placeholder-gray-400 bg-transparent"
            />
            {search && (
              <button onClick={() => setSearch("")} className="text-gray-400 hover:text-gray-600 transition-colors">
                <X size={16} />
              </button>
            )}
            <button className="px-5 py-2 rounded-xl text-sm font-bold text-white transition-all hover:opacity-90 shrink-0"
              style={{ background: ACCENT }}>
              Tìm kiếm
            </button>
          </div>
        </div>
      </div>

      {/* Specialty tabs */}
      <div className="bg-white border-b border-gray-100 sticky top-14 z-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex items-center gap-1 overflow-x-auto py-3 scrollbar-hide">
            {SPECIALTIES.map(s => (
              <button key={s} onClick={() => setSpecialty(s)}
                className="px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-all shrink-0"
                style={specialty === s
                  ? { background: PRIMARY, color: "white" }
                  : { background: "transparent", color: "#6B7280" }}>
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Filters + results */}
      <div className="max-w-5xl mx-auto px-6 py-6">

        {/* Filter bar */}
        <div className="flex items-center justify-between flex-wrap gap-3 mb-6">
          <p className="text-sm text-gray-600">
            Tìm thấy <span className="font-bold text-gray-900">{filtered.length}</span> bác sĩ
            {specialty !== "Tất cả" && <span className="ml-1 font-semibold" style={{ color: PRIMARY }}>· {specialty}</span>}
          </p>
          <div className="flex items-center gap-2">
            {/* Clinic filter */}
            <div className="relative">
              <select value={clinic} onChange={e => setClinic(e.target.value)}
                className="appearance-none bg-white border border-gray-200 rounded-xl pl-3 pr-8 py-2 text-sm font-medium text-gray-700 outline-none cursor-pointer hover:border-[#16594A]/40 transition-colors shadow-sm">
                {CLINICS_FILTER.map(c => <option key={c}>{c}</option>)}
              </select>
              <ChevronDown size={12} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
            {/* Sort */}
            <div className="relative">
              <Filter size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              <select value={sortBy} onChange={e => setSortBy(e.target.value)}
                className="appearance-none bg-white border border-gray-200 rounded-xl pl-8 pr-8 py-2 text-sm font-medium text-gray-700 outline-none cursor-pointer hover:border-[#16594A]/40 transition-colors shadow-sm">
                {SORT_OPTIONS.map(o => <option key={o}>{o}</option>)}
              </select>
              <ChevronDown size={12} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Doctor grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map(doc => (
              <DoctorCard
                key={doc.id}
                doctor={doc}
                onView={() => setSelectedDoc(doc)}
                onBook={() => { setSelectedDoc(null); onBook(); }}
              />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4" style={{ background: `${PRIMARY}10` }}>
              <Search size={28} style={{ color: PRIMARY, opacity: 0.5 }} />
            </div>
            <h3 className="font-bold text-gray-700 mb-1" style={{ fontFamily: "Lora, serif" }}>Không tìm thấy bác sĩ</h3>
            <p className="text-sm text-gray-400">Thử thay đổi từ khóa hoặc bỏ bộ lọc để xem thêm kết quả.</p>
            <button onClick={() => { setSearch(""); setSpecialty("Tất cả"); setClinic("Tất cả cơ sở"); }}
              className="mt-4 text-sm font-semibold hover:underline" style={{ color: PRIMARY }}>
              Xóa tất cả bộ lọc
            </button>
          </div>
        )}

        {/* Trust indicators */}
        <div className="grid grid-cols-3 gap-4 mt-12 pt-8 border-t border-gray-200">
          {[
            { icon: CheckCircle, label: "Bác sĩ xác minh", desc: "100% bác sĩ có chứng chỉ hành nghề" },
            { icon: Star,        label: "Đánh giá thực", desc: "Chỉ từ bệnh nhân đã khám tại phòng khám" },
            { icon: ChevronRight,label: "Đặt lịch dễ dàng", desc: "Xác nhận ngay trong vòng 15 phút" },
          ].map(({ icon: Icon, label, desc }) => (
            <div key={label} className="text-center">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-2" style={{ background: `${PRIMARY}12` }}>
                <Icon size={18} style={{ color: PRIMARY }} />
              </div>
              <p className="text-sm font-semibold text-gray-800">{label}</p>
              <p className="text-xs text-gray-500 mt-0.5">{desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Doctor modal */}
      {selectedDoc && (
        <DoctorModal
          doctor={selectedDoc}
          onClose={() => setSelectedDoc(null)}
          onBook={() => { setSelectedDoc(null); onBook(); }}
          onMessage={d => { setSelectedDoc(null); onMessage?.(d); }}
          onCall={d => { setSelectedDoc(null); onCall?.(d); }}
        />
      )}
    </div>
  );
}
