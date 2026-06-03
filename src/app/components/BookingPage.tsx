import { useState } from "react";
import {
  Stethoscope, Heart, Baby, Smile, Users,
  Star, ChevronRight, Check, Calendar, Clock,
  MapPin, ChevronDown, ArrowRight, ChevronLeft,
} from "lucide-react";

// ── Data ──────────────────────────────────────────────────────────────────────

const SPECIALTIES = [
  { id: "noi",  label: "Nội tổng quát", icon: Stethoscope },
  { id: "nhi",  label: "Nhi khoa",      icon: Baby },
  { id: "tim",  label: "Tim mạch",      icon: Heart },
  { id: "rang", label: "Răng Hàm Mặt", icon: Smile },
  { id: "san",  label: "Sản phụ khoa",  icon: Users },
];

const SPECIALTY_PRICE: Record<string, string> = {
  noi: "200.000đ", nhi: "220.000đ", tim: "350.000đ",
  rang: "250.000đ", san: "280.000đ",
};

type Doctor = {
  id: number; name: string; title: string; exp: string;
  clinic: string; tags: string[]; rating: number; specialty: string;
};

const ALL_DOCTORS: Doctor[] = [
  { id:1, name:"BS. Nguyễn Văn A",   title:"Chuyên khoa Nội tổng quát", exp:"15 năm kinh nghiệm", clinic:"Cơ sở Hoàn Kiếm",    tags:["Khám người lớn"],   rating:4.9, specialty:"noi" },
  { id:2, name:"BS. Trần Thị B",     title:"Thạc sĩ, Bác sĩ Nội khoa",  exp:"10 năm kinh nghiệm", clinic:"Cơ sở Cầu Giấy",    tags:["Khám trực tuyến"],  rating:4.8, specialty:"noi" },
  { id:3, name:"BS. Lê Văn C",       title:"Chuyên khoa Nội tổng quát", exp:"8 năm kinh nghiệm",  clinic:"Cơ sở Long Biên",  tags:[],                   rating:4.7, specialty:"noi" },
  { id:4, name:"BS. Phạm Thị D",     title:"Bác sĩ Nhi khoa",           exp:"12 năm kinh nghiệm", clinic:"Cơ sở Hai Bà Trưng",tags:["Khám trẻ em"],      rating:4.9, specialty:"nhi" },
  { id:5, name:"BS. Hoàng Văn E",    title:"Thạc sĩ Nhi khoa",          exp:"9 năm kinh nghiệm",  clinic:"Cơ sở Hoàn Kiếm",    tags:["Dinh dưỡng"],       rating:4.8, specialty:"nhi" },
  { id:6, name:"BS. Nguyễn Minh F",  title:"Chuyên khoa Tim mạch",      exp:"18 năm kinh nghiệm", clinic:"Cơ sở Cầu Giấy",    tags:["Can thiệp mạch"],   rating:4.9, specialty:"tim" },
  { id:7, name:"BS. Lê Thị G",       title:"Bác sĩ Tim mạch",           exp:"11 năm kinh nghiệm", clinic:"Cơ sở Hoàn Kiếm",    tags:["Siêu âm tim"],      rating:4.7, specialty:"tim" },
  { id:8, name:"BS. Trần Thị H",     title:"Bác sĩ Răng Hàm Mặt",      exp:"7 năm kinh nghiệm",  clinic:"Cơ sở Hai Bà Trưng",tags:["Implant","Niềng"],   rating:4.8, specialty:"rang" },
  { id:9, name:"BS. Vũ Thị I",       title:"Chuyên khoa Sản phụ khoa",  exp:"14 năm kinh nghiệm", clinic:"Cơ sở Cầu Giấy",    tags:["Khám thai"],        rating:4.9, specialty:"san" },
];

const CLINICS = ["Tất cả cơ sở", "Cơ sở Hoàn Kiếm", "Cơ sở Cầu Giấy", "Cơ sở Hai Bà Trưng", "Cơ sở Long Biên"];

// Generate time slots
const MORNING_SLOTS = ["07:00", "07:30", "08:00", "08:30", "09:00", "09:30", "10:00", "10:30"];
const AFTERNOON_SLOTS = ["13:00", "13:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30"];
const UNAVAILABLE = new Set(["08:00", "09:00", "13:30", "15:00"]);

// Generate next 7 days
function getNextDays() {
  const days = [];
  const dayNames = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];
  const today = new Date();
  for (let i = 0; i < 7; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    days.push({
      label: i === 0 ? "Hôm nay" : dayNames[d.getDay()],
      date: `${String(d.getDate()).padStart(2,"0")}/${String(d.getMonth()+1).padStart(2,"0")}`,
      full: d.toLocaleDateString("vi-VN"),
    });
  }
  return days;
}

// ── Sub-components ────────────────────────────────────────────────────────────

function StepIndicator({ step }: { step: number }) {
  const steps = [
    { n: 1, label: "Chuyên khoa & Bác sĩ" },
    { n: 2, label: "Chọn thời gian" },
    { n: 3, label: "Xác nhận thông tin" },
  ];
  return (
    <div className="flex items-center w-full mb-6">
      {steps.map((s, i) => (
        <div key={s.n} className="flex items-center flex-1 last:flex-none">
          <div className="flex flex-col items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all ${
              step === s.n ? "bg-[#16594A] border-[#16594A] text-white"
              : step > s.n ? "bg-[#16594A] border-[#16594A] text-white"
              : "bg-white border-gray-300 text-gray-400"
            }`}>
              {step > s.n ? <Check size={14} /> : s.n}
            </div>
            <span className={`text-xs mt-1.5 whitespace-nowrap font-medium ${
              step >= s.n ? "text-[#16594A]" : "text-gray-400"
            }`}>{s.label}</span>
          </div>
          {i < steps.length - 1 && (
            <div className={`flex-1 h-px mx-3 mb-4 ${step > s.n ? "bg-[#16594A]" : "border-t-2 border-dashed border-gray-300"}`} />
          )}
        </div>
      ))}
    </div>
  );
}

function DoctorCard({ doctor, selected, onSelect }: { doctor: Doctor; selected: boolean; onSelect: () => void }) {
  return (
    <div
      onClick={onSelect}
      className={`flex items-start gap-4 p-4 rounded-2xl border-2 cursor-pointer transition-all ${
        selected ? "border-[#16594A] bg-[#16594A]/5" : "border-gray-200 hover:border-gray-300 bg-white"
      }`}
    >
      <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center shrink-0 overflow-hidden">
        <img
          src={`https://api.dicebear.com/7.x/notionists/svg?seed=${doctor.id}&backgroundColor=e8f5e9`}
          alt={doctor.name}
          className="w-full h-full object-cover"
          onError={e => { (e.target as HTMLImageElement).style.display = "none"; }}
        />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
          <span className="font-semibold text-gray-900 text-sm">{doctor.name}</span>
          {selected && <Check size={15} className="text-[#16594A] shrink-0" />}
        </div>
        <div className="text-xs text-[#16594A] font-medium mb-1">{doctor.title} • {doctor.exp}</div>
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="flex items-center gap-1 text-[10px] bg-[#16594A]/10 text-[#16594A] px-2 py-0.5 rounded-full font-medium">
            <MapPin size={9} /> {doctor.clinic}
          </span>
          {doctor.tags.map(t => (
            <span key={t} className="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full font-medium">{t}</span>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-1 shrink-0">
        <Star size={12} className="fill-amber-400 text-amber-400" />
        <span className="text-xs font-bold text-gray-700">{doctor.rating}</span>
      </div>
    </div>
  );
}

function SummarySidebar({
  specialty, doctor, date, time, step, onNext,
}: {
  specialty: string; doctor: Doctor | null; date: string; time: string; step: number; onNext: () => void;
}) {
  const specLabel = SPECIALTIES.find(s => s.id === specialty)?.label ?? "—";
  const price = specialty ? SPECIALTY_PRICE[specialty] : "—";
  const canProceed =
    step === 1 ? (specialty !== "" && doctor !== null)
    : step === 2 ? (date !== "" && time !== "")
    : true;

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 sticky top-20">
      <h3 className="font-semibold text-gray-800 mb-4" style={{ fontFamily: "Lora, serif" }}>Tóm tắt lịch khám</h3>
      <div className="space-y-3 mb-4">
        {[
          { icon: Stethoscope, label: "Chuyên khoa", value: specLabel === "—" ? <span className="text-gray-400 italic text-xs">Chưa chọn</span> : specLabel },
          { icon: Users,       label: "Bác sĩ",      value: doctor ? doctor.name : <span className="text-gray-400 italic text-xs">Chưa chọn</span> },
          { icon: Calendar,    label: "Ngày khám",   value: date || <span className="text-[#16594A] italic text-xs">Đang chờ chọn...</span> },
          { icon: Clock,       label: "Giờ khám",    value: time || <span className="text-gray-400 italic text-xs">—</span> },
        ].map(item => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="flex items-start gap-2">
              <Icon size={14} className="text-[#16594A] mt-0.5 shrink-0" />
              <div className="flex-1 min-w-0 flex items-start justify-between gap-2">
                <span className="text-xs text-gray-500 shrink-0">{item.label}</span>
                <span className="text-xs font-medium text-gray-800 text-right">{item.value}</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="border-t border-gray-100 pt-4 mb-4">
        <div className="flex items-center justify-between mb-1">
          <span className="text-sm text-gray-600">Giá khám dự kiến</span>
          <span className="text-xl font-bold text-[#16594A]">{price}</span>
        </div>
        <p className="text-[10px] text-gray-400 leading-relaxed">
          Giá trên chỉ là phí khám bệnh cơ bản. Các dịch vụ xét nghiệm (nếu có) sẽ được tính thêm.
        </p>
      </div>

      <button
        onClick={onNext}
        disabled={!canProceed}
        className={`w-full py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all ${
          canProceed
            ? "bg-[#16594A] text-white hover:bg-[#1E7D6A]"
            : "bg-gray-100 text-gray-400 cursor-not-allowed"
        }`}
      >
        {step === 3 ? "Xác nhận đặt lịch" : "Tiếp tục"} {step < 3 && <ArrowRight size={16} />}
      </button>
    </div>
  );
}

// ── Main Component ────────────────────────────────────────────────────────────

export interface BookingPrefill {
  clinic?: string;
  specialty?: string;
  date?: string;
  time?: string;
}

function specialtyIdFromName(name: string): string {
  if (name.includes("Tim")) return "tim";
  if (name.includes("Nhi")) return "nhi";
  if (name.includes("Răng")) return "rang";
  if (name.includes("Sản")) return "san";
  return "noi";
}

export function BookingPage({ onBack, prefill }: { onBack: () => void; prefill?: BookingPrefill }) {
  const [step, setStep] = useState(1);
  const [specialty, setSpecialty] = useState(prefill?.specialty ? specialtyIdFromName(prefill.specialty) : "noi");
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [selectedClinic, setSelectedClinic] = useState(prefill?.clinic || "Tất cả cơ sở");
  const [selectedDate, setSelectedDate] = useState(prefill?.date || "");
  const [selectedTime, setSelectedTime] = useState(prefill?.time || "");
  const [form, setForm] = useState({ name: "Nguyễn Văn An", phone: "0901 234 567", reason: "" });
  const [booked, setBooked] = useState(false);

  const days = getNextDays();
  const doctors = ALL_DOCTORS.filter(d => {
    const matchSpecialty = d.specialty === specialty;
    const matchClinic = selectedClinic === "Tất cả cơ sở" || d.clinic === selectedClinic;
    return matchSpecialty && matchClinic;
  });

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
    else setBooked(true);
  };

  if (booked) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center py-20 text-center">
        <div className="w-20 h-20 rounded-full bg-[#16594A]/10 flex items-center justify-center mb-6">
          <Check size={36} className="text-[#16594A]" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "Lora, serif" }}>
          Đặt lịch thành công!
        </h2>
        <p className="text-gray-500 text-sm mb-2">Lịch hẹn của bạn đã được xác nhận.</p>
        {selectedDoctor && (
          <div className="bg-white rounded-2xl border border-gray-200 p-5 mt-4 text-left w-full max-w-sm">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-gray-500">Bác sĩ</span><span className="font-medium">{selectedDoctor.name}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Ngày</span><span className="font-medium">{selectedDate}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Giờ</span><span className="font-medium">{selectedTime}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Cơ sở</span><span className="font-medium">{selectedDoctor.clinic}</span></div>
            </div>
          </div>
        )}
        <button onClick={onBack}
          className="mt-8 bg-[#16594A] text-white px-8 py-3 rounded-xl font-semibold text-sm hover:bg-[#1E7D6A] transition-colors">
          Về trang chủ
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto w-full px-6 py-8">
      {/* Back button */}
      <button onClick={onBack}
        className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-800 mb-5 transition-colors">
        <ChevronLeft size={16} /> Quay lại
      </button>

      {/* Page title */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "Lora, serif" }}>Đặt lịch khám</h1>
        <p className="text-sm text-gray-500 mt-1">Vui lòng chọn chuyên khoa và bác sĩ để tiếp tục.</p>
      </div>

      {/* Step indicator */}
      <StepIndicator step={step} />

      <div className="flex gap-6 items-start">
        {/* ── Left main area ── */}
        <div className="flex-1 min-w-0 space-y-6">

          {/* ─ STEP 1 ─ */}
          {step === 1 && (
            <>
              {/* Filter bar */}
              <div className="bg-white rounded-2xl border border-gray-200 p-4">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-5 h-5 rounded bg-gray-100 flex items-center justify-center">
                    <div className="w-3 h-0.5 bg-gray-400 mb-0.5" />
                  </div>
                  <span className="text-xs font-semibold text-gray-600">Bộ lọc nhanh</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="relative">
                    <select
                      value={selectedClinic}
                      onChange={e => setSelectedClinic(e.target.value)}
                      className="w-full appearance-none border border-gray-200 rounded-xl px-3 py-2.5 text-sm bg-gray-50 outline-none pr-8 text-gray-700">
                      {CLINICS.map(c => <option key={c}>{c}</option>)}
                    </select>
                    <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                  </div>
                  <div className="relative">
                    <select className="w-full appearance-none border border-gray-200 rounded-xl px-3 py-2.5 text-sm bg-gray-50 outline-none pr-8 text-gray-700">
                      <option>Ngày khám mong muốn</option>
                      {days.map(d => <option key={d.date}>{d.label} — {d.date}</option>)}
                    </select>
                    <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* 1. Specialty */}
              <div>
                <h2 className="font-semibold text-gray-800 mb-3">1. Chọn Chuyên khoa</h2>
                <div className="flex gap-3 flex-wrap">
                  {SPECIALTIES.map(s => {
                    const Icon = s.icon;
                    const active = specialty === s.id;
                    return (
                      <button key={s.id} onClick={() => { setSpecialty(s.id); setSelectedDoctor(null); }}
                        className={`flex flex-col items-center gap-2 px-5 py-4 rounded-2xl border-2 transition-all min-w-[90px] ${
                          active ? "bg-[#16594A] border-[#16594A] text-white" : "bg-white border-gray-200 text-gray-600 hover:border-gray-300"
                        }`}>
                        <Icon size={22} />
                        <span className="text-xs font-medium text-center leading-tight">{s.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Doctor */}
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <h2 className="font-semibold text-gray-800">2. Chọn Bác sĩ</h2>
                  <span className="text-xs bg-[#16594A]/10 text-[#16594A] px-2.5 py-1 rounded-full font-medium">
                    {SPECIALTIES.find(s => s.id === specialty)?.label}
                  </span>
                </div>
                <div className="space-y-3">
                  {doctors.map(doc => (
                    <DoctorCard
                      key={doc.id}
                      doctor={doc}
                      selected={selectedDoctor?.id === doc.id}
                      onSelect={() => setSelectedDoctor(doc)}
                    />
                  ))}
                  {doctors.length === 0 && (
                    <div className="text-center py-8 text-gray-400 text-sm bg-white rounded-2xl border border-gray-200">
                      Không có bác sĩ phù hợp. Thử thay đổi bộ lọc.
                    </div>
                  )}
                </div>
                <button className="w-full mt-3 py-3 border border-gray-200 rounded-2xl text-sm text-gray-500 hover:bg-gray-50 transition-colors font-medium">
                  Xem thêm bác sĩ
                </button>
              </div>
            </>
          )}

          {/* ─ STEP 2 ─ */}
          {step === 2 && (
            <>
              <div>
                <h2 className="font-semibold text-gray-800 mb-3">1. Chọn ngày khám</h2>
                <div className="flex gap-2 flex-wrap">
                  {days.map(d => (
                    <button key={d.date} onClick={() => setSelectedDate(`${d.label} ${d.date}`)}
                      className={`flex flex-col items-center px-4 py-3 rounded-xl border-2 transition-all min-w-[70px] ${
                        selectedDate === `${d.label} ${d.date}`
                          ? "bg-[#16594A] border-[#16594A] text-white"
                          : "bg-white border-gray-200 text-gray-600 hover:border-gray-300"
                      }`}>
                      <span className="text-xs font-medium">{d.label}</span>
                      <span className="text-sm font-bold mt-0.5">{d.date}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="font-semibold text-gray-800 mb-3">2. Chọn giờ khám</h2>
                <div className="bg-white rounded-2xl border border-gray-200 p-5">
                  <div className="mb-4">
                    <div className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wide">Buổi sáng</div>
                    <div className="flex flex-wrap gap-2">
                      {MORNING_SLOTS.map(t => {
                        const unavail = UNAVAILABLE.has(t);
                        return (
                          <button key={t} disabled={unavail} onClick={() => setSelectedTime(t)}
                            className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all ${
                              selectedTime === t ? "bg-[#16594A] border-[#16594A] text-white"
                              : unavail ? "bg-gray-50 border-gray-100 text-gray-300 cursor-not-allowed"
                              : "bg-white border-gray-200 text-gray-700 hover:border-[#16594A]/40"
                            }`}>
                            {t}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wide">Buổi chiều</div>
                    <div className="flex flex-wrap gap-2">
                      {AFTERNOON_SLOTS.map(t => {
                        const unavail = UNAVAILABLE.has(t);
                        return (
                          <button key={t} disabled={unavail} onClick={() => setSelectedTime(t)}
                            className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all ${
                              selectedTime === t ? "bg-[#16594A] border-[#16594A] text-white"
                              : unavail ? "bg-gray-50 border-gray-100 text-gray-300 cursor-not-allowed"
                              : "bg-white border-gray-200 text-gray-700 hover:border-[#16594A]/40"
                            }`}>
                            {t}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <div className="flex items-center gap-4 mt-4 pt-4 border-t border-gray-100 text-xs text-gray-400">
                    <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-[#16594A] inline-block" /> Đã chọn</span>
                    <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-gray-100 border border-gray-200 inline-block" /> Không khả dụng</span>
                    <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-white border border-gray-200 inline-block" /> Còn trống</span>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* ─ STEP 3 ─ */}
          {step === 3 && (
            <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-4">
              <h2 className="font-semibold text-gray-800 mb-1" style={{ fontFamily: "Lora, serif" }}>Xác nhận thông tin</h2>
              <p className="text-xs text-gray-400 mb-4">Kiểm tra lại thông tin và điền thêm chi tiết bên dưới.</p>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">Họ và tên</label>
                  <input value={form.name} onChange={e => setForm({...form, name: e.target.value})}
                    className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#16594A]/20 bg-gray-50" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">Số điện thoại</label>
                  <input value={form.phone} onChange={e => setForm({...form, phone: e.target.value})}
                    className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#16594A]/20 bg-gray-50" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Lý do khám / Triệu chứng</label>
                <textarea rows={3} value={form.reason} onChange={e => setForm({...form, reason: e.target.value})}
                  placeholder="Mô tả ngắn về triệu chứng hoặc lý do muốn khám..."
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#16594A]/20 bg-gray-50 resize-none" />
              </div>

              {/* Appointment summary */}
              <div className="bg-[#16594A]/5 rounded-xl p-4 space-y-2 border border-[#16594A]/10">
                <div className="text-xs font-semibold text-[#16594A] mb-2">Chi tiết lịch hẹn</div>
                {[
                  ["Chuyên khoa", SPECIALTIES.find(s => s.id === specialty)?.label ?? ""],
                  ["Bác sĩ", selectedDoctor?.name ?? ""],
                  ["Cơ sở", selectedDoctor?.clinic ?? ""],
                  ["Ngày", selectedDate],
                  ["Giờ", selectedTime],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between text-xs">
                    <span className="text-gray-500">{k}</span>
                    <span className="font-medium text-gray-800">{v}</span>
                  </div>
                ))}
                <div className="flex justify-between text-sm font-bold pt-1 border-t border-[#16594A]/10 mt-1">
                  <span className="text-gray-700">Giá khám dự kiến</span>
                  <span className="text-[#16594A]">{SPECIALTY_PRICE[specialty]}</span>
                </div>
              </div>
            </div>
          )}

          {/* Step navigation buttons */}
          {step > 1 && (
            <button onClick={() => setStep(step - 1)}
              className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 transition-colors">
              <ChevronLeft size={15} /> Quay lại bước trước
            </button>
          )}
        </div>

        {/* ── Right sidebar ── */}
        <div className="w-72 shrink-0">
          <SummarySidebar
            specialty={specialty}
            doctor={selectedDoctor}
            date={selectedDate}
            time={selectedTime}
            step={step}
            onNext={handleNext}
          />
        </div>
      </div>
    </div>
  );
}
