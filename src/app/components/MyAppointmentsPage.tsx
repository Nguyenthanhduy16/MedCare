import { useState } from "react";
import {
  ChevronLeft, Calendar, Clock, MapPin, Stethoscope,
  Star, RotateCcw, X, ChevronRight, Check, AlertCircle,
  Phone, FileText, Plus,
} from "lucide-react";

// ── Mock data ──────────────────────────────────────────────────────────────────

type ApptStatus = "upcoming" | "done" | "cancelled";

interface Appointment {
  id: string;
  doctor: string;
  doctorTitle: string;
  specialty: string;
  clinic: string;
  date: string;
  time: string;
  room?: string;
  status: ApptStatus;
  note?: string;
  rating?: number;
  seed: number;
}

const APPOINTMENTS: Appointment[] = [
  {
    id: "a1",
    doctor: "BS. Trần Trọng Tú",
    doctorTitle: "Chuyên khoa Nội tổng quát",
    specialty: "Nội khoa",
    clinic: "Cơ sở Hoàn Kiếm",
    date: "Thứ Sáu, 06/06/2026",
    time: "08:00 – 09:00",
    room: "Phòng 204",
    status: "upcoming",
    seed: 1,
  },
  {
    id: "a2",
    doctor: "BS. Nguyễn Thị Lan",
    doctorTitle: "Chuyên khoa Tim mạch",
    specialty: "Tim mạch",
    clinic: "Cơ sở Cầu Giấy",
    date: "Thứ Hai, 09/06/2026",
    time: "10:30 – 11:30",
    room: "Phòng 312",
    status: "upcoming",
    seed: 2,
  },
  {
    id: "a3",
    doctor: "BS. Lê Minh Khoa",
    doctorTitle: "Bác sĩ Răng Hàm Mặt",
    specialty: "Răng Hàm Mặt",
    clinic: "Cơ sở Hoàn Kiếm",
    date: "Thứ Tư, 28/05/2026",
    time: "10:00 – 11:00",
    status: "done",
    note: "Lấy cao răng, phát hiện răng 46 cần trám. Tái khám sau 3 tháng.",
    rating: 5,
    seed: 3,
  },
  {
    id: "a4",
    doctor: "BS. Phạm Thu Hà",
    doctorTitle: "Thạc sĩ Nhi khoa",
    specialty: "Nhi khoa",
    clinic: "Cơ sở Hai Bà Trưng",
    date: "Thứ Ba, 20/05/2026",
    time: "14:00 – 15:00",
    status: "done",
    note: "Khám định kỳ, sức khỏe tốt. Tiêm phòng viêm gan B mũi 2.",
    rating: 5,
    seed: 4,
  },
  {
    id: "a5",
    doctor: "BS. Hoàng Văn Nam",
    doctorTitle: "Bác sĩ Tai Mũi Họng",
    specialty: "Tai Mũi Họng",
    clinic: "Cơ sở Long Biên",
    date: "Thứ Sáu, 15/05/2026",
    time: "09:00 – 10:00",
    status: "done",
    note: "Viêm mũi dị ứng. Kê thuốc Loratadine 10mg x 7 ngày.",
    rating: 4,
    seed: 5,
  },
  {
    id: "a6",
    doctor: "BS. Vũ Thị Bích",
    doctorTitle: "Chuyên khoa Sản phụ khoa",
    specialty: "Sản phụ khoa",
    clinic: "Cơ sở Cầu Giấy",
    date: "Thứ Ba, 27/05/2026",
    time: "15:30 – 16:30",
    status: "cancelled",
    note: "Bệnh nhân hủy do bận công việc đột xuất.",
    seed: 6,
  },
];

// ── Sub-components ─────────────────────────────────────────────────────────────

function DoctorAvatar({ seed, size = 44 }: { seed: number; size?: number }) {
  return (
    <div
      className="rounded-full overflow-hidden shrink-0 bg-[#16594A]/10 flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      <img
        src={`https://api.dicebear.com/7.x/notionists/svg?seed=${seed}&backgroundColor=e8f5e9`}
        alt=""
        className="w-full h-full object-cover"
        onError={e => { (e.target as HTMLImageElement).style.display = "none"; }}
      />
    </div>
  );
}

function StatusBadge({ status }: { status: ApptStatus }) {
  const cfg = {
    upcoming:  { label: "Sắp tới",   bg: "bg-blue-50",   text: "text-blue-600",  border: "border-blue-200",  icon: <Clock size={11} /> },
    done:      { label: "Đã khám",   bg: "bg-green-50",  text: "text-green-700", border: "border-green-200", icon: <Check size={11} /> },
    cancelled: { label: "Đã hủy",    bg: "bg-red-50",    text: "text-red-600",   border: "border-red-200",   icon: <X size={11} /> },
  }[status];
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold border ${cfg.bg} ${cfg.text} ${cfg.border}`}>
      {cfg.icon} {cfg.label}
    </span>
  );
}

function StarRating({ value }: { value: number }) {
  return (
    <div className="flex gap-0.5">
      {[1,2,3,4,5].map(i => (
        <Star key={i} size={13} className={i <= value ? "fill-amber-400 text-amber-400" : "text-gray-200 fill-gray-200"} />
      ))}
    </div>
  );
}

function UpcomingCard({ appt, onCancel, onBook }: { appt: Appointment; onCancel: () => void; onBook: () => void }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
      {/* Top accent bar */}
      <div className="h-1 bg-gradient-to-r from-[#16594A] to-[#1E7D6A]" />

      <div className="p-5">
        <div className="flex items-start gap-4">
          <DoctorAvatar seed={appt.seed} size={52} />
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 mb-1">
              <div>
                <div className="font-semibold text-gray-900 text-[15px]">{appt.doctor}</div>
                <div className="text-xs text-[#16594A] font-medium">{appt.doctorTitle}</div>
              </div>
              <StatusBadge status="upcoming" />
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2.5 text-xs text-gray-500">
              <span className="flex items-center gap-1.5"><Calendar size={12} className="text-[#16594A]" />{appt.date}</span>
              <span className="flex items-center gap-1.5"><Clock size={12} className="text-[#16594A]" />{appt.time}</span>
              <span className="flex items-center gap-1.5"><MapPin size={12} className="text-[#16594A]" />{appt.clinic}</span>
              {appt.room && <span className="flex items-center gap-1.5"><Stethoscope size={12} className="text-[#16594A]" />{appt.room}</span>}
            </div>
          </div>
        </div>

        {/* Expand reminder */}
        {expanded && (
          <div className="mt-4 p-3.5 bg-amber-50 border border-amber-100 rounded-xl text-xs text-amber-800 space-y-1.5">
            <div className="font-semibold text-amber-900 flex items-center gap-1.5"><AlertCircle size={13} />Nhắc nhở trước khi khám</div>
            <ul className="space-y-1 list-disc list-inside text-amber-700">
              <li>Mang theo CCCD / BHYT và sổ khám bệnh (nếu có)</li>
              <li>Đến sớm ít nhất 15 phút để làm thủ tục</li>
              <li>Nhịn ăn ít nhất 4 tiếng nếu có xét nghiệm máu</li>
            </ul>
          </div>
        )}

        <div className="flex items-center gap-2 mt-4 pt-4 border-t border-gray-100">
          <button
            onClick={() => setExpanded(v => !v)}
            className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl border border-gray-200 text-xs font-medium text-gray-600 hover:bg-gray-50 transition-colors"
          >
            <FileText size={13} />
            {expanded ? "Ẩn nhắc nhở" : "Xem nhắc nhở"}
          </button>
          <button
            className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl border border-[#16594A] text-xs font-medium text-[#16594A] hover:bg-[#16594A]/5 transition-colors"
          >
            <Phone size={13} />
            Liên hệ phòng khám
          </button>
          <button
            onClick={onCancel}
            className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl border border-red-200 text-xs font-medium text-red-500 hover:bg-red-50 transition-colors"
          >
            <X size={13} />
            Hủy lịch
          </button>
        </div>
      </div>
    </div>
  );
}

function DoneCard({ appt, onRebook }: { appt: Appointment; onRebook: () => void }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
      <div className="p-5">
        <div className="flex items-start gap-4">
          <DoctorAvatar seed={appt.seed} size={48} />
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 mb-0.5">
              <div>
                <div className="font-semibold text-gray-900 text-sm">{appt.doctor}</div>
                <div className="text-xs text-[#16594A] font-medium">{appt.specialty}</div>
              </div>
              <StatusBadge status="done" />
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-xs text-gray-400">
              <span className="flex items-center gap-1.5"><Calendar size={11} />{appt.date}</span>
              <span className="flex items-center gap-1.5"><MapPin size={11} />{appt.clinic}</span>
            </div>
          </div>
        </div>

        {appt.note && (
          <div className="mt-3 p-3 bg-gray-50 rounded-xl text-xs text-gray-600 leading-relaxed border border-gray-100">
            <span className="font-medium text-gray-700 block mb-0.5">Ghi chú bác sĩ:</span>
            {appt.note}
          </div>
        )}

        <div className="flex items-center justify-between mt-3.5 pt-3.5 border-t border-gray-100">
          {appt.rating != null ? (
            <div className="flex items-center gap-2">
              <StarRating value={appt.rating} />
              <span className="text-xs text-gray-400">Đánh giá của bạn</span>
            </div>
          ) : (
            <div className="flex items-center gap-1.5">
              {[1,2,3,4,5].map(i => (
                <button key={i}>
                  <Star size={16} className="text-gray-300 hover:fill-amber-400 hover:text-amber-400 transition-colors" />
                </button>
              ))}
              <span className="text-xs text-gray-400 ml-1">Đánh giá</span>
            </div>
          )}
          <button
            onClick={onRebook}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#16594A]/8 text-[#16594A] text-xs font-semibold hover:bg-[#16594A]/15 transition-colors"
            style={{ background: "rgba(22,89,74,0.08)" }}
          >
            <RotateCcw size={12} />
            Đặt lại
          </button>
        </div>
      </div>
    </div>
  );
}

function CancelledCard({ appt, onRebook }: { appt: Appointment; onRebook: () => void }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden opacity-80 hover:opacity-100 transition-opacity">
      <div className="p-5">
        <div className="flex items-start gap-4">
          <DoctorAvatar seed={appt.seed} size={48} />
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 mb-0.5">
              <div>
                <div className="font-semibold text-gray-700 text-sm">{appt.doctor}</div>
                <div className="text-xs text-gray-400 font-medium">{appt.specialty}</div>
              </div>
              <StatusBadge status="cancelled" />
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-xs text-gray-400">
              <span className="flex items-center gap-1.5"><Calendar size={11} />{appt.date} · {appt.time}</span>
              <span className="flex items-center gap-1.5"><MapPin size={11} />{appt.clinic}</span>
            </div>
          </div>
        </div>

        {appt.note && (
          <div className="mt-3 p-3 bg-red-50/60 rounded-xl text-xs text-gray-500 leading-relaxed border border-red-100">
            {appt.note}
          </div>
        )}

        <div className="flex justify-end mt-3.5 pt-3.5 border-t border-gray-100">
          <button
            onClick={onRebook}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#16594A] text-white text-xs font-semibold hover:bg-[#1E7D6A] transition-colors"
          >
            <Plus size={13} />
            Đặt lịch lại
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Main page ──────────────────────────────────────────────────────────────────

export function MyAppointmentsPage({ onBack, onBook }: { onBack: () => void; onBook: () => void }) {
  type Tab = "upcoming" | "done" | "cancelled";
  const [tab, setTab] = useState<Tab>("upcoming");
  const [appts, setAppts] = useState<Appointment[]>(APPOINTMENTS);
  const [cancelId, setCancelId] = useState<string | null>(null);

  const filtered = appts.filter(a => a.status === tab);

  const handleCancel = (id: string) => {
    setAppts(prev => prev.map(a => a.id === id ? { ...a, status: "cancelled" as ApptStatus } : a));
    setCancelId(null);
  };

  const tabs: { id: Tab; label: string; count: number }[] = [
    { id: "upcoming",  label: "Sắp tới",  count: appts.filter(a => a.status === "upcoming").length },
    { id: "done",      label: "Đã khám",  count: appts.filter(a => a.status === "done").length },
    { id: "cancelled", label: "Đã hủy",   count: appts.filter(a => a.status === "cancelled").length },
  ];

  return (
    <div className="min-h-screen bg-[#F9F6F0]">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-20">
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center gap-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-800 transition-colors"
          >
            <ChevronLeft size={18} /> Quay lại
          </button>
          <div className="w-px h-5 bg-gray-200" />
          <h1 className="font-bold text-gray-900 text-lg" style={{ fontFamily: "Lora, serif" }}>
            Lịch khám của tôi
          </h1>
          <div className="flex-1" />
          <button
            onClick={onBook}
            className="flex items-center gap-2 bg-[#C85A32] text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-[#A84820] transition-colors"
          >
            <Plus size={15} />
            Đặt lịch mới
          </button>
        </div>

        {/* Tabs */}
        <div className="max-w-3xl mx-auto px-6 flex gap-1 border-t border-gray-100">
          {tabs.map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`relative flex items-center gap-2 px-4 py-3 text-sm font-medium transition-colors ${
                tab === t.id
                  ? "text-[#16594A]"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              {t.label}
              {t.count > 0 && (
                <span className={`text-[11px] px-2 py-0.5 rounded-full font-semibold ${
                  tab === t.id
                    ? "bg-[#16594A]/10 text-[#16594A]"
                    : "bg-gray-100 text-gray-500"
                }`}>
                  {t.count}
                </span>
              )}
              {tab === t.id && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#16594A] rounded-full" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-6 py-6 space-y-4">
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Calendar size={32} className="text-gray-300" />
            </div>
            <div className="text-gray-500 font-medium mb-1">
              {tab === "upcoming" ? "Chưa có lịch khám sắp tới" : tab === "done" ? "Chưa có lịch khám đã hoàn thành" : "Không có lịch bị hủy"}
            </div>
            {tab === "upcoming" && (
              <button onClick={onBook} className="mt-4 inline-flex items-center gap-2 bg-[#16594A] text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-[#1E7D6A] transition-colors">
                <Plus size={15} /> Đặt lịch ngay
              </button>
            )}
          </div>
        ) : (
          <>
            {tab === "upcoming" && filtered.map(a => (
              <UpcomingCard key={a.id} appt={a} onCancel={() => setCancelId(a.id)} onBook={onBook} />
            ))}
            {tab === "done" && filtered.map(a => (
              <DoneCard key={a.id} appt={a} onRebook={onBook} />
            ))}
            {tab === "cancelled" && filtered.map(a => (
              <CancelledCard key={a.id} appt={a} onRebook={onBook} />
            ))}
          </>
        )}

        {/* Stats bar for done tab */}
        {tab === "done" && filtered.length > 0 && (
          <div className="bg-white rounded-2xl border border-gray-200 p-5 flex items-center gap-8">
            {[
              { label: "Tổng lần khám", value: appts.filter(a => a.status === "done").length },
              { label: "Bác sĩ đã gặp", value: new Set(appts.filter(a => a.status === "done").map(a => a.doctor)).size },
              { label: "Đánh giá trung bình", value: "4.7 ★" },
            ].map(s => (
              <div key={s.label} className="flex-1 text-center">
                <div className="text-2xl font-bold text-[#16594A]">{s.value}</div>
                <div className="text-xs text-gray-500 mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Cancel confirm modal */}
      {cancelId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white rounded-2xl shadow-2xl w-[340px] p-6">
            <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertCircle size={22} className="text-red-500" />
            </div>
            <h3 className="text-center font-bold text-gray-900 mb-1">Xác nhận hủy lịch?</h3>
            <p className="text-center text-sm text-gray-500 mb-5">
              Lịch khám sẽ bị hủy và bạn cần đặt lại nếu muốn tái khám. Hủy trước 24h để không mất phí giữ chỗ.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setCancelId(null)}
                className="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-colors"
              >
                Giữ lịch
              </button>
              <button
                onClick={() => handleCancel(cancelId)}
                className="flex-1 py-2.5 rounded-xl bg-red-500 text-white text-sm font-semibold hover:bg-red-600 transition-colors"
              >
                Hủy lịch
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
