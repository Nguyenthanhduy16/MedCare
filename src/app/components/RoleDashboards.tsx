import { useState, useRef, useEffect } from "react";
import {
  LogOut, Bell, Search, Calendar, ClipboardList, User,
  FileText, Pill, MessageCircle, CheckCircle,
  AlertTriangle, ChevronRight, Star, Activity, Package,
  Bot, SendHorizontal, CreditCard, Stethoscope, Clock,
  Plus, Lock, X, ChevronDown,
} from "lucide-react";
import { DoctorApp } from "./doctor/index";
import { PatientPortal } from "./PatientPortal";

// ── Shared ────────────────────────────────────────────────────────────────────
function TopBar({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="flex items-center justify-between px-8 py-4 bg-white border-b border-gray-100 sticky top-0 z-10">
      <div>
        <h1 className="font-bold text-xl text-gray-900" style={{ fontFamily:"Lora, serif" }}>{title}</h1>
        <p className="text-xs text-gray-400 mt-0.5">{subtitle}</p>
      </div>
      <div className="flex items-center gap-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input placeholder="Tìm kiếm..." className="pl-9 pr-4 py-2 bg-gray-100 rounded-xl text-sm outline-none w-52" />
        </div>
        <button className="relative p-2.5 bg-gray-100 rounded-xl hover:bg-gray-200 transition-colors">
          <Bell size={18} className="text-gray-600" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
        </button>
      </div>
    </div>
  );
}

function SidebarShell({ role, initials, name, nav, active, onNav, onLogout, color }: {
  role: string; initials: string; name: string;
  nav: { id: string; Icon: React.ComponentType<{ size?: number; className?: string }>; label: string }[];
  active: string; onNav: (id: string) => void; onLogout: () => void; color: string;
}) {
  return (
    <div className="w-[200px] shrink-0 flex flex-col h-full" style={{ backgroundColor: color }}>
      <div className="px-6 py-5 border-b border-white/10">
        <span className="text-white font-bold text-xl" style={{ fontFamily:"Lora, serif" }}>MedCare</span>
      </div>
      <div className="px-4 py-4 border-b border-white/10 flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center text-white font-bold text-sm shrink-0">{initials}</div>
        <div className="min-w-0">
          <div className="text-white font-semibold text-sm truncate">{name}</div>
          <div className="text-white/50 text-xs">{role}</div>
        </div>
      </div>
      <nav className="flex-1 px-3 py-4 space-y-1">
        {nav.map(({ id, Icon, label }) => (
          <button key={id} onClick={() => onNav(id)}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all"
            style={{ backgroundColor: active===id ? "rgba(255,255,255,0.15)" : "transparent", color: active===id ? "#fff" : "rgba(255,255,255,0.65)" }}>
            <Icon size={18} className="shrink-0" />
            <span className="font-medium">{label}</span>
          </button>
        ))}
      </nav>
      <div className="px-3 py-4 border-t border-white/10">
        <button onClick={onLogout} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-white/60 hover:text-white hover:bg-white/10 transition-all">
          <LogOut size={18} /><span className="font-medium">Đăng xuất</span>
        </button>
      </div>
    </div>
  );
}

function PlaceholderPanel({ icon: Icon }: { icon: React.ComponentType<{ size?: number; className?: string }> }) {
  return (
    <div className="p-8">
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-10 text-center">
        <Icon size={48} className="text-gray-200 mx-auto mb-4" />
        <div className="text-gray-400 text-sm">Đang phát triển — màn hình này sẽ được hoàn thiện trong giai đoạn tiếp theo</div>
      </div>
    </div>
  );
}

// ── Doctor ────────────────────────────────────────────────────────────────────
const DOCTOR_PATIENTS = [
  { time:"07:00", name:"Nguyễn Văn A", age:42, reason:"Đau đầu, chóng mặt", status:"waiting" },
  { time:"07:30", name:"Trần Thị B",   age:35, reason:"Kiểm tra huyết áp định kỳ", status:"in-progress" },
  { time:"08:00", name:"Lê Văn C",     age:8,  reason:"Sốt cao 3 ngày", status:"waiting" },
  { time:"09:00", name:"Phạm Thị D",   age:60, reason:"Đau ngực, khó thở nhẹ", status:"waiting" },
  { time:"10:00", name:"Hoàng Văn E",  age:28, reason:"Kết quả xét nghiệm máu", status:"done" },
];

export function DoctorDashboard({ onLogout, userName }: { onLogout: () => void; userName: string }) {
  return <DoctorApp onLogout={onLogout} userName={userName} />;
}

// ── Nurse ─────────────────────────────────────────────────────────────────────
const NURSE_QUEUE = [
  { name:"Nguyễn Văn A", room:"P.101", bp:"125/82", temp:"37.2°C", spo2:"98%", status:"ok" },
  { name:"Lê Văn C",     room:"P.102", bp:"120/78", temp:"38.8°C", spo2:"97%", status:"fever" },
  { name:"Phạm Thị D",   room:"P.103", bp:"145/95", temp:"36.8°C", spo2:"95%", status:"bp" },
  { name:"Trần Thị B",   room:"Chờ",   bp:"—",      temp:"—",      spo2:"—",   status:"waiting" },
];

export function NurseDashboard({ onLogout, userName }: { onLogout: () => void; userName: string }) {
  const [section, setSection] = useState("monitoring");
  const nav = [
    { id:"monitoring", Icon:Activity,      label:"Theo dõi sinh hiệu" },
    { id:"tasks",      Icon:ClipboardList, label:"Nhiệm vụ hôm nay" },
    { id:"schedule",   Icon:Calendar,      label:"Lịch làm việc" },
  ];
  return (
    <div className="flex h-screen overflow-hidden bg-[#F4F1EB]">
      <SidebarShell role="Điều dưỡng" initials="ĐD" name={userName} nav={nav} active={section} onNav={setSection} onLogout={onLogout} color="#2D4060" />
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar title="Theo dõi bệnh nhân" subtitle="Thứ Năm, 21/05/2026 · MedCare Hoàn Kiếm" />
        <main className="flex-1 overflow-y-auto">
          {section === "monitoring" ? (
            <div className="p-8 space-y-5">
              <div className="grid grid-cols-3 gap-4">
                {[
                  { label:"Đang theo dõi", value:"3", color:"text-[#2D4060]" },
                  { label:"Cần chú ý",     value:"2", color:"text-amber-600" },
                  { label:"Bình thường",   value:"1", color:"text-green-600" },
                ].map(c => (
                  <div key={c.label} className="bg-white rounded-2xl border border-gray-100 p-6 text-center shadow-sm">
                    <div className={`text-4xl font-bold mb-1 ${c.color}`}>{c.value}</div>
                    <div className="text-sm text-gray-500">{c.label}</div>
                  </div>
                ))}
              </div>
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b font-semibold text-gray-800" style={{ fontFamily:"Lora, serif" }}>Theo dõi sinh hiệu bệnh nhân</div>
                <table className="w-full">
                  <thead>
                    <tr className="text-xs text-gray-500 bg-gray-50/50">
                      {["Bệnh nhân","Phòng","Huyết áp","Nhiệt độ","SpO2","Trạng thái"].map(h => (
                        <th key={h} className="px-6 py-3 text-left font-semibold">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {NURSE_QUEUE.map((n, i) => (
                      <tr key={i} className="hover:bg-gray-50/60 transition-colors">
                        <td className="px-6 py-4 font-semibold text-sm">{n.name}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">{n.room}</td>
                        <td className="px-6 py-4 text-sm font-mono">{n.bp}</td>
                        <td className="px-6 py-4 text-sm font-mono"><span className={n.temp.includes("38") ? "text-red-600 font-bold" : ""}>{n.temp}</span></td>
                        <td className="px-6 py-4 text-sm font-mono"><span className={n.spo2==="95%" ? "text-amber-600 font-bold" : ""}>{n.spo2}</span></td>
                        <td className="px-6 py-4">
                          {n.status==="ok"      && <span className="bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full font-medium">Bình thường</span>}
                          {n.status==="fever"   && <span className="bg-red-100 text-red-700 text-xs px-3 py-1 rounded-full font-medium flex items-center gap-1 w-fit"><AlertTriangle size={11} />Sốt cao</span>}
                          {n.status==="bp"      && <span className="bg-amber-100 text-amber-700 text-xs px-3 py-1 rounded-full font-medium">HA cao</span>}
                          {n.status==="waiting" && <span className="bg-gray-100 text-gray-500 text-xs px-3 py-1 rounded-full font-medium">Chờ nhập</span>}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : <PlaceholderPanel icon={Activity} />}
        </main>
      </div>
    </div>
  );
}

// ── Receptionist ──────────────────────────────────────────────────────────────
const WAITLIST = [
  { name:"Nguyễn Văn A", time:"07:00", doctor:"BS. Lan Anh" },
  { name:"Trần Thị B",   time:"07:30", doctor:"BS. Minh" },
  { name:"Lê Văn C",     time:"08:00", doctor:"BS. Hương" },
  { name:"Phạm Thị D",   time:"09:00", doctor:"BS. Lan Anh" },
  { name:"Hoàng Văn E",  time:"10:00", doctor:"BS. Minh" },
];

export function ReceptionistDashboard({ onLogout, userName }: { onLogout: () => void; userName: string }) {
  const [section, setSection] = useState("checkin");
  const [checkedIn, setCheckedIn] = useState<Record<number,boolean>>({ 0:true, 1:true });
  const nav = [
    { id:"checkin",  Icon:CheckCircle,  label:"Check-in bệnh nhân" },
    { id:"booking",  Icon:Calendar,     label:"Đặt lịch hẹn" },
    { id:"waitlist", Icon:ClipboardList,label:"Danh sách chờ" },
  ];
  return (
    <div className="flex h-screen overflow-hidden bg-[#F4F1EB]">
      <SidebarShell role="Lễ tân" initials="LT" name={userName} nav={nav} active={section} onNav={setSection} onLogout={onLogout} color="#3D2C1E" />
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar title={section==="checkin"?"Check-in bệnh nhân":section==="booking"?"Đặt lịch hẹn":"Danh sách chờ"} subtitle="Thứ Năm, 21/05/2026 · MedCare Hoàn Kiếm" />
        <main className="flex-1 overflow-y-auto">
          {section === "checkin" && (
            <div className="p-8 space-y-5">
              <div className="grid grid-cols-3 gap-4">
                {[
                  { label:"Lịch hẹn hôm nay", value:"7", color:"text-[#3D2C1E]" },
                  { label:"Đã check-in", value:`${Object.values(checkedIn).filter(Boolean).length}`, color:"text-green-600" },
                  { label:"Chưa đến", value:`${5-Object.values(checkedIn).filter(Boolean).length}`, color:"text-gray-500" },
                ].map(c => (
                  <div key={c.label} className="bg-white rounded-2xl border border-gray-100 p-6 text-center shadow-sm">
                    <div className={`text-4xl font-bold mb-1 ${c.color}`}>{c.value}</div>
                    <div className="text-sm text-gray-500">{c.label}</div>
                  </div>
                ))}
              </div>
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="flex items-center justify-between px-6 py-4 border-b">
                  <div className="font-semibold text-gray-800" style={{ fontFamily:"Lora, serif" }}>Check-in bệnh nhân</div>
                  <button className="flex items-center gap-2 bg-[#3D2C1E] text-white px-4 py-2.5 rounded-xl text-sm font-semibold">
                    <Calendar size={15} /> Thêm lịch hẹn
                  </button>
                </div>
                {WAITLIST.map((p, i) => (
                  <div key={i} className="flex items-center gap-5 px-6 py-4 border-b border-gray-50 last:border-0 hover:bg-gray-50/60 transition-colors">
                    <span className="font-mono text-sm font-bold text-gray-400 w-12">{p.time}</span>
                    <div className="flex-1">
                      <div className="font-semibold text-sm">{p.name}</div>
                      <div className="text-xs text-gray-400">{p.doctor}</div>
                    </div>
                    {checkedIn[i] ? (
                      <span className="flex items-center gap-1.5 text-green-600 text-xs font-semibold"><CheckCircle size={14} /> Đã check-in</span>
                    ) : (
                      <button onClick={() => setCheckedIn(prev => ({...prev,[i]:true}))}
                        className="bg-[#3D2C1E]/10 text-[#3D2C1E] text-xs px-4 py-2 rounded-xl font-semibold hover:bg-[#3D2C1E]/20 transition-colors">
                        Check-in
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
          {section === "booking" && (
            <div className="p-8">
              <div className="max-w-2xl bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
                <h3 className="font-semibold text-gray-800 mb-6" style={{ fontFamily:"Lora, serif" }}>Đặt lịch khám mới</h3>
                <div className="space-y-4">
                  {[{label:"Tên bệnh nhân",placeholder:"Nguyễn Văn X"},{label:"Số điện thoại",placeholder:"0901 234 567"}].map(f=>(
                    <div key={f.label}>
                      <label className="text-sm font-semibold block mb-1.5">{f.label}</label>
                      <input placeholder={f.placeholder} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#3D2C1E]/20 bg-gray-50" />
                    </div>
                  ))}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-semibold block mb-1.5">Bác sĩ</label>
                      <select className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none bg-gray-50">
                        <option>BS. Lan Anh — Nội khoa</option><option>BS. Minh — Tim mạch</option><option>BS. Hương — Nhi khoa</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-sm font-semibold block mb-1.5">Giờ khám</label>
                      <select className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none bg-gray-50">
                        {["07:00","07:30","08:00","08:30","09:00","09:30"].map(t=><option key={t}>{t}</option>)}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-semibold block mb-1.5">Lý do khám</label>
                    <textarea rows={3} placeholder="Mô tả triệu chứng..." className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none bg-gray-50 resize-none" />
                  </div>
                  <button className="w-full bg-[#3D2C1E] text-white py-3 rounded-xl font-semibold text-sm hover:bg-[#5C4230] transition-colors">
                    Xác nhận đặt lịch
                  </button>
                </div>
              </div>
            </div>
          )}
          {section === "waitlist" && <PlaceholderPanel icon={ClipboardList} />}
        </main>
      </div>
    </div>
  );
}

// ── Pharmacist ────────────────────────────────────────────────────────────────
const PRESCRIPTIONS = [
  { patient:"Nguyễn Văn A", doctor:"BS. Lan Anh", time:"07:15", meds:["Paracetamol 500mg x2","Vitamin C 1000mg x1"] },
  { patient:"Trần Thị B",   doctor:"BS. Minh",    time:"07:45", meds:["Amlodipine 5mg x1","Aspirin 81mg x1"] },
  { patient:"Lê Văn C",     doctor:"BS. Hương",   time:"08:20", meds:["Amoxicillin 500mg x3","Ibuprofen 200mg x2"] },
];

export function PharmacistDashboard({ onLogout, userName }: { onLogout: () => void; userName: string }) {
  const [section, setSection] = useState("prescriptions");
  const [dispensed, setDispensed] = useState<Record<number,boolean>>({ 1:true });
  const nav = [
    { id:"prescriptions", Icon:Pill,     label:"Đơn thuốc hôm nay" },
    { id:"inventory",     Icon:Package,  label:"Kho thuốc" },
    { id:"history",       Icon:FileText, label:"Lịch sử cấp phát" },
  ];
  return (
    <div className="flex h-screen overflow-hidden bg-[#F4F1EB]">
      <SidebarShell role="Dược sĩ" initials="DS" name={userName} nav={nav} active={section} onNav={setSection} onLogout={onLogout} color="#1E3A4A" />
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar title="Đơn thuốc hôm nay" subtitle="Thứ Năm, 21/05/2026 · MedCare Hoàn Kiếm" />
        <main className="flex-1 overflow-y-auto">
          {section === "prescriptions" ? (
            <div className="p-8 space-y-5">
              <div className="grid grid-cols-3 gap-4">
                {[
                  { label:"Đơn chưa cấp phát", value:`${3-Object.values(dispensed).filter(Boolean).length}`, color:"text-amber-600" },
                  { label:"Đã cấp phát",       value:`${Object.values(dispensed).filter(Boolean).length}`, color:"text-green-600" },
                  { label:"Tổng đơn",          value:"3", color:"text-[#1E3A4A]" },
                ].map(c => (
                  <div key={c.label} className="bg-white rounded-2xl border border-gray-100 p-6 text-center shadow-sm">
                    <div className={`text-4xl font-bold mb-1 ${c.color}`}>{c.value}</div>
                    <div className="text-sm text-gray-500">{c.label}</div>
                  </div>
                ))}
              </div>
              <div className="space-y-4">
                {PRESCRIPTIONS.map((p, i) => (
                  <div key={i} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="font-semibold text-gray-800">{p.patient}</div>
                        <div className="text-xs text-gray-400 mt-0.5">{p.doctor} · {p.time}</div>
                      </div>
                      {dispensed[i] ? (
                        <span className="flex items-center gap-1.5 bg-green-100 text-green-700 text-xs px-3 py-1.5 rounded-full font-medium">
                          <CheckCircle size={12} /> Đã cấp phát
                        </span>
                      ) : (
                        <button onClick={() => setDispensed(prev => ({...prev,[i]:true}))}
                          className="bg-[#1E3A4A] text-white text-xs px-4 py-2 rounded-xl font-semibold hover:bg-[#2A4F63] transition-colors flex items-center gap-1.5">
                          <Pill size={13} /> Cấp phát thuốc
                        </button>
                      )}
                    </div>
                    <div className="bg-gray-50 rounded-xl p-4 space-y-1.5">
                      {p.meds.map(m => (
                        <div key={m} className="flex items-center gap-2 text-sm">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#1E3A4A] shrink-0" />{m}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : <PlaceholderPanel icon={Package} />}
        </main>
      </div>
    </div>
  );
}

// ── Patient Consultation ───────────────────────────────────────────────────────

const PC = "#2C3E50"; // patient color

type ConvMsg = { from: "user" | "bot" | "doctor"; text: string; time: string; options?: string[] };
type ConvType = "bot" | "doctor";

type Conversation = {
  id: string;
  type: ConvType;
  title: string;
  date: string;
  preview: string;
  doctorName?: string;
  doctorAvatar?: string;
  specialty?: string;
  messages: ConvMsg[];
  completed: boolean;
  paid?: boolean;
};

const now = () => {
  const d = new Date();
  return `${String(d.getHours()).padStart(2,"0")}:${String(d.getMinutes()).padStart(2,"0")}`;
};

const DEMO_CONVS: Conversation[] = [
  {
    id: "c1", type: "doctor", title: "Tư vấn với BS. Nguyễn Thị Lan Anh", date: "18/05/2026",
    doctorName: "BS. Nguyễn Thị Lan Anh", specialty: "Nội khoa", preview: "Bạn nên theo dõi huyết áp hàng ngày...",
    completed: true, paid: true,
    messages: [
      { from:"doctor", text:"Xin chào! Tôi là BS. Lan Anh. Bạn đang gặp vấn đề gì cần tư vấn hôm nay?", time:"09:02" },
      { from:"user",   text:"Gần đây tôi bị đau đầu thường xuyên, kèm theo huyết áp cao khoảng 145/92. Tôi cần phải làm gì?", time:"09:03" },
      { from:"doctor", text:"Huyết áp 145/92 là cao hơn mức bình thường. Tôi có một số khuyến nghị:\n\n1. Hạn chế muối trong bữa ăn (dưới 5g/ngày)\n2. Tập thể dục 30 phút mỗi ngày — đi bộ nhẹ rất tốt\n3. Tránh rượu bia và thuốc lá\n4. Kiểm soát căng thẳng", time:"09:05" },
      { from:"user",   text:"Tôi có cần dùng thuốc không?", time:"09:06" },
      { from:"doctor", text:"Với mức huyết áp này, bạn nên đến khám trực tiếp để được đo đúng cách và đánh giá tổng thể. Nếu huyết áp vẫn cao sau 2 tuần thay đổi lối sống, có thể cần cân nhắc thuốc. Bạn nên đặt lịch khám trong tuần này nhé.", time:"09:08" },
      { from:"user",   text:"Cảm ơn bác sĩ rất nhiều!", time:"09:09" },
      { from:"doctor", text:"Không có gì! Chúc bạn sức khỏe. Nếu có gì bất thường — chóng mặt, đau ngực, khó thở — hãy đến cấp cứu ngay. 💚", time:"09:09" },
    ],
  },
  {
    id: "c2", type: "bot", title: "Khảo sát: Sốt, ho 3 ngày", date: "15/05/2026",
    preview: "Bạn nên uống đủ nước, nghỉ ngơi và theo dõi...", completed: true,
    messages: [
      { from:"bot",  text:"Xin chào! Tôi là trợ lý sức khỏe MedCare. Hôm nay bạn đang gặp vấn đề gì?", time:"14:20" },
      { from:"user", text:"Tôi bị sốt và ho 3 ngày nay", time:"14:21" },
      { from:"bot",  text:"Triệu chứng này xuất hiện từ bao lâu rồi?", time:"14:21", options:["1–3 ngày","4–7 ngày","Hơn 1 tuần"] },
      { from:"user", text:"1–3 ngày", time:"14:22" },
      { from:"bot",  text:"Mức độ khó chịu hiện tại?", time:"14:22", options:["Nhẹ","Vừa — có ảnh hưởng sinh hoạt","Nặng"] },
      { from:"user", text:"Vừa — có ảnh hưởng sinh hoạt", time:"14:23" },
      { from:"bot",  text:"Dựa trên triệu chứng, bạn có thể đang bị cảm thông thường hoặc nhiễm virus hô hấp nhẹ. Hãy uống đủ nước, nghỉ ngơi, và theo dõi thêm 24–48 giờ. Nếu sốt trên 38.5°C hoặc không cải thiện, nên đến khám.", time:"14:24" },
    ],
  },
  {
    id: "c3", type: "bot", title: "Khảo sát: Đau bụng, buồn nôn", date: "10/05/2026",
    preview: "Tình trạng cần theo dõi thêm...", completed: true,
    messages: [
      { from:"bot",  text:"Xin chào! Hôm nay bạn đang gặp vấn đề gì?", time:"10:05" },
      { from:"user", text:"Đau bụng và buồn nôn từ sáng", time:"10:06" },
      { from:"bot",  text:"Đau vùng nào của bụng?", time:"10:06" },
      { from:"user", text:"Vùng thượng vị, gần dạ dày", time:"14:07" },
      { from:"bot",  text:"Bạn có ăn gì lạ hoặc bị đầy bụng không?", time:"10:07" },
      { from:"user", text:"Hôm qua ăn hải sản", time:"10:08" },
      { from:"bot",  text:"Có thể là rối loạn tiêu hóa sau ăn hải sản. Hãy uống nước điện giải, tránh thức ăn khó tiêu. Nếu buồn nôn kèm tiêu chảy nhiều lần hoặc sốt cao — nên đến khám ngay.", time:"10:09" },
    ],
  },
];

const AVAILABLE_DOCTORS = [
  { name:"BS. Nguyễn Thị Lan Anh", specialty:"Nội khoa – Bệnh mạn tính", rating:4.9, reviews:342, wait:"~5 phút", online:true },
  { name:"BS. Trần Văn Minh",      specialty:"Tim mạch – Can thiệp mạch",  rating:4.8, reviews:218, wait:"~12 phút", online:true },
  { name:"BS. Lê Thị Hương",       specialty:"Nhi khoa – Dinh dưỡng",     rating:4.9, reviews:289, wait:"~20 phút", online:false },
];

const BOT_INIT: ConvMsg[] = [
  { from:"bot", text:"Xin chào! Tôi là trợ lý sức khỏe MedCare AI. 👋", time:now() },
  { from:"bot", text:"Tôi có thể hỗ trợ khảo sát triệu chứng ban đầu — hoàn toàn miễn phí và bảo mật. Bạn đang gặp vấn đề gì?", time:now(),
    options:["Sốt / Ớn lạnh","Đau đầu / Chóng mặt","Ho / Sổ mũi","Đau bụng","Đau ngực / Khó thở","Mệt mỏi","Vấn đề khác"] },
];

const DOCTOR_GREET = (name: string): ConvMsg => ({
  from:"doctor", text:`Xin chào! Tôi là ${name}. Bạn cần tư vấn về vấn đề sức khỏe gì hôm nay? Tôi sẽ lắng nghe và hỗ trợ bạn trong 30 phút.`, time:now(),
});

function ConvListItem({ conv, active, onClick }: { conv: Conversation; active: boolean; onClick: () => void }) {
  return (
    <button onClick={onClick}
      className={`w-full text-left px-4 py-3.5 rounded-xl transition-all ${active ? "bg-[#2C3E50] text-white" : "hover:bg-gray-100"}`}>
      <div className="flex items-center gap-2.5 mb-1">
        {conv.type==="bot"
          ? <Bot size={13} className={active ? "text-white/70" : "text-gray-400"} />
          : <Stethoscope size={13} className={active ? "text-white/70" : "text-blue-500"} />}
        <span className={`text-xs font-semibold truncate ${active ? "text-white/80" : conv.type==="doctor" ? "text-blue-600" : "text-gray-500"}`}>
          {conv.type==="bot" ? "AI Chatbot" : "Bác sĩ"}
          {conv.paid && <span className="ml-1 text-[10px] bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded-full">Đã trả phí</span>}
        </span>
        <span className={`ml-auto text-[10px] shrink-0 ${active ? "text-white/50" : "text-gray-400"}`}>{conv.date}</span>
      </div>
      <div className={`text-sm font-medium truncate ${active ? "text-white" : "text-gray-800"}`}>{conv.title}</div>
      <div className={`text-xs mt-0.5 truncate ${active ? "text-white/60" : "text-gray-400"}`}>{conv.preview}</div>
    </button>
  );
}

function ChatBubble({ msg }: { msg: ConvMsg }) {
  const isUser = msg.from==="user";
  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"} mb-3`}>
      {!isUser && (
        <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 mr-2 mt-1"
          style={{ backgroundColor: msg.from==="doctor" ? "#1C3328" : "#2C3E50" }}>
          {msg.from==="doctor" ? <Stethoscope size={14} className="text-white" /> : <Bot size={14} className="text-white" />}
        </div>
      )}
      <div className={`max-w-[75%] ${isUser ? "" : ""}`}>
        {!isUser && (
          <div className="text-xs text-gray-400 mb-1 ml-1">
            {msg.from==="doctor" ? "Bác sĩ" : "MedCare AI"} · {msg.time}
          </div>
        )}
        <div className={`rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
          isUser ? "bg-[#2C3E50] text-white rounded-tr-sm" : "bg-white border border-gray-100 shadow-sm text-gray-800 rounded-tl-sm"
        }`}>
          {msg.text}
        </div>
        {isUser && <div className="text-xs text-gray-400 mt-1 text-right mr-1">{msg.time}</div>}
        {msg.options && (
          <div className="flex flex-wrap gap-2 mt-2">
            {msg.options.map(o => (
              <span key={o} className="text-xs bg-gray-100 text-gray-600 px-3 py-1.5 rounded-full border border-gray-200">{o}</span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function PatientConsultSection() {
  const [convs, setConvs] = useState<Conversation[]>(DEMO_CONVS);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [filter, setFilter] = useState<"all"|"bot"|"doctor">("all");

  // New bot chat state
  const [botStep, setBotStep] = useState(0);
  const [botSymptom, setBotSymptom] = useState("");

  // New doctor chat state
  const [view, setView] = useState<"list"|"new-choose"|"doctor-select"|"pay"|"chat">("list");
  const [selectedDoctor, setSelectedDoctor] = useState<typeof AVAILABLE_DOCTORS[0] | null>(null);
  const [payDone, setPayDone] = useState(false);

  const [input, setInput] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  const activeConv = convs.find(c => c.id===activeId) ?? null;

  useEffect(() => { endRef.current?.scrollIntoView({ behavior:"smooth" }); }, [activeConv?.messages.length, activeId]);

  const filteredConvs = convs.filter(c => filter==="all" || c.type===filter);

  const updateConv = (id: string, msgs: ConvMsg[]) => {
    setConvs(prev => prev.map(c => c.id===id ? { ...c, messages:msgs, preview:msgs[msgs.length-1]?.text.slice(0,60) } : c));
  };

  // ── Start new bot conversation ───────────────────────────────────────────────
  const startNewBot = () => {
    const id = `bot-${Date.now()}`;
    const conv: Conversation = {
      id, type:"bot", title:"Khảo sát mới", date: new Date().toLocaleDateString("vi-VN"),
      preview:"Đang khảo sát...", messages:[...BOT_INIT], completed:false,
    };
    setConvs(prev => [conv, ...prev]);
    setActiveId(id);
    setBotStep(0);
    setBotSymptom("");
    setView("chat");
  };

  // ── Start paid doctor conversation ───────────────────────────────────────────
  const startDoctorChat = (doctor: typeof AVAILABLE_DOCTORS[0]) => {
    const id = `doc-${Date.now()}`;
    const conv: Conversation = {
      id, type:"doctor", title:`Tư vấn với ${doctor.name}`,
      date: new Date().toLocaleDateString("vi-VN"),
      doctorName:doctor.name, specialty:doctor.specialty,
      preview:"Cuộc trò chuyện bắt đầu...", paid:true,
      messages:[DOCTOR_GREET(doctor.name)], completed:false,
    };
    setConvs(prev => [conv, ...prev]);
    setActiveId(id);
    setSelectedDoctor(null);
    setPayDone(false);
    setView("chat");
  };

  // ── Bot option selection ──────────────────────────────────────────────────────
  const handleBotOption = (opt: string) => {
    if (!activeConv) return;
    const clearOptions = (msgs: ConvMsg[]): ConvMsg[] =>
      msgs.map((m, i) => i===msgs.length-1 && m.options ? { ...m, options:undefined } : m);

    let msgs = [...clearOptions(activeConv.messages), { from:"user" as const, text:opt, time:now() }];
    updateConv(activeConv.id, msgs);

    setTimeout(() => {
      let reply: ConvMsg | null = null;
      if (botStep===0) {
        setBotSymptom(opt);
        const danger = opt.includes("Đau ngực") || opt.includes("Khó thở");
        reply = danger
          ? { from:"bot", text:"⚠️ Đau ngực và khó thở có thể nguy hiểm. Nếu nghiêm trọng — hãy gọi 115 ngay!\n\nTriệu chứng xuất hiện từ bao lâu?", time:now(), options:["Hôm nay","1–3 ngày","4–7 ngày","Hơn 1 tuần"] }
          : { from:"bot", text:"Triệu chứng này xuất hiện từ bao lâu?", time:now(), options:["Hôm nay","1–3 ngày","4–7 ngày","Hơn 1 tuần"] };
        setBotStep(1);
      } else if (botStep===1) {
        reply = { from:"bot", text:"Mức độ khó chịu?", time:now(), options:["Nhẹ — vẫn sinh hoạt được","Vừa — có ảnh hưởng","Nặng — khó chịu nhiều"] };
        setBotStep(2);
      } else if (botStep===2) {
        const severe = opt.includes("Nặng");
        reply = severe
          ? { from:"bot", text:"Tình trạng này cần khám sớm hôm nay. Bạn có muốn đặt lịch hoặc tư vấn bác sĩ ngay?", time:now(), options:["Đặt lịch khám","Tư vấn bác sĩ (150K)","Tiếp tục hỏi"] }
          : { from:"bot", text:`Dựa trên triệu chứng "${botSymptom || opt}", tình trạng của bạn có thể cần theo dõi thêm. Hãy uống đủ nước, nghỉ ngơi và quan sát 24–48h. Nếu không cải thiện, hãy đến khám.`, time:now() };
        setBotStep(3);
        const updConv = convs.find(c => c.id===activeId);
        if (updConv) {
          setConvs(prev => prev.map(c => c.id===activeConv.id ? { ...c, title:`Khảo sát: ${botSymptom || opt}` } : c));
        }
      } else {
        reply = { from:"bot", text:"Cảm ơn bạn đã tin tưởng MedCare! Lịch sử tư vấn đã được lưu. Chúc bạn mau khỏe! 💚", time:now() };
        setBotStep(5);
        setConvs(prev => prev.map(c => c.id===activeConv.id ? { ...c, completed:true } : c));
      }
      if (reply) {
        setConvs(prev => prev.map(c => {
          if (c.id!==activeConv.id) return c;
          const newMsgs = [...c.messages, { from:"user" as const, text:opt, time:now() }];
          if (reply) newMsgs.push(reply);
          return { ...c, messages:[...clearOptions(c.messages), { from:"user" as const, text:opt, time:now() }, reply!], preview:reply!.text.slice(0,60) };
        }));
      }
    }, 400);
  };

  // ── Free text send ─────────────────────────────────────────────────────────
  const handleSend = () => {
    const text = input.trim();
    if (!text || !activeConv) return;
    setInput("");
    const msg: ConvMsg = { from:"user", text, time:now() };
    const newMsgs = [...activeConv.messages, msg];
    updateConv(activeConv.id, newMsgs);

    if (activeConv.type==="bot" && botStep < 5) {
      setTimeout(() => {
        const reply: ConvMsg = { from:"bot", text:"Tôi đã ghi nhận thông tin của bạn. Bạn có thể chọn một trong các gợi ý phía trên, hoặc tiếp tục mô tả thêm để tôi hỗ trợ tốt hơn.", time:now() };
        setConvs(prev => prev.map(c => c.id===activeConv.id ? { ...c, messages:[...c.messages, msg, reply], preview:reply.text.slice(0,60) } : c));
      }, 600);
    } else if (activeConv.type==="doctor") {
      // Simulate doctor reply
      const DOCTOR_REPLIES = [
        "Cảm ơn bạn đã chia sẻ. Tôi cần thêm thông tin — bạn có tiền sử bệnh lý nào không (huyết áp, tiểu đường, tim mạch)?",
        "Tôi hiểu rồi. Triệu chứng này kéo dài bao lâu rồi? Có ảnh hưởng đến công việc và sinh hoạt hàng ngày không?",
        "Bạn đã dùng thuốc gì để điều trị chưa? Nếu có, hiệu quả như thế nào?",
        "Dựa trên những gì bạn mô tả, tôi khuyên bạn nên đến khám trực tiếp để được chẩn đoán chính xác. Tôi sẽ viết giấy giới thiệu cho bạn.",
        "Rất tốt! Bạn cứ yên tâm, chúng ta sẽ theo dõi sát sao. Nếu có gì bất thường hãy liên hệ lại ngay nhé. 💚",
      ];
      const replyIdx = Math.floor(Math.random() * DOCTOR_REPLIES.length);
      setTimeout(() => {
        const reply: ConvMsg = { from:"doctor", text:DOCTOR_REPLIES[replyIdx], time:now() };
        setConvs(prev => prev.map(c => c.id===activeConv.id ? { ...c, messages:[...c.messages, msg, reply], preview:reply.text.slice(0,60) } : c));
      }, 800);
    }
  };

  // ── Render ─────────────────────────────────────────────────────────────────
  const lastMsg = activeConv?.messages[activeConv.messages.length - 1];
  const showOptions = lastMsg?.options && lastMsg.options.length > 0;

  return (
    <div className="flex h-full overflow-hidden">
      {/* Left: conversation list */}
      <div className="w-72 shrink-0 border-r border-gray-200 bg-white flex flex-col h-full">
        <div className="px-4 pt-5 pb-3">
          <button onClick={() => setView("new-choose")}
            className="w-full flex items-center justify-center gap-2 bg-[#2C3E50] text-white py-3 rounded-xl text-sm font-semibold hover:bg-[#3D5166] transition-colors">
            <Plus size={16} /> Tư vấn mới
          </button>
        </div>
        <div className="px-4 pb-3 flex gap-1">
          {([["all","Tất cả"],["bot","Chatbot"],["doctor","Bác sĩ"]] as [string,string][]).map(([val,lbl]) => (
            <button key={val} onClick={() => setFilter(val as typeof filter)}
              className={`flex-1 py-1.5 rounded-lg text-xs font-semibold transition-all ${filter===val ? "bg-[#2C3E50] text-white" : "bg-gray-100 text-gray-500 hover:bg-gray-200"}`}>
              {lbl}
            </button>
          ))}
        </div>
        <div className="flex-1 overflow-y-auto px-3 pb-4 space-y-1">
          {filteredConvs.length===0
            ? <div className="text-center text-xs text-gray-400 py-8">Chưa có cuộc trò chuyện</div>
            : filteredConvs.map(c => (
              <ConvListItem key={c.id} conv={c} active={activeId===c.id && view==="chat"}
                onClick={() => { setActiveId(c.id); setView("chat"); }} />
            ))}
        </div>
      </div>

      {/* Right: main area */}
      <div className="flex-1 flex flex-col bg-gray-50 overflow-hidden">

        {/* ── No selection ── */}
        {view==="list" && !activeId && (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <div className="w-20 h-20 rounded-2xl bg-[#2C3E50]/10 flex items-center justify-center mb-4">
              <MessageCircle size={36} className="text-[#2C3E50]" />
            </div>
            <h3 className="font-bold text-lg text-gray-800 mb-2" style={{ fontFamily:"Lora, serif" }}>Tư vấn sức khỏe</h3>
            <p className="text-sm text-gray-500 max-w-xs mb-6">Chọn cuộc trò chuyện cũ bên trái, hoặc bắt đầu tư vấn mới.</p>
            <button onClick={() => setView("new-choose")}
              className="flex items-center gap-2 bg-[#2C3E50] text-white px-6 py-3 rounded-xl font-semibold text-sm hover:bg-[#3D5166] transition-colors">
              <Plus size={16} /> Tư vấn mới
            </button>
          </div>
        )}

        {/* ── New consultation — choose type ── */}
        {view==="new-choose" && (
          <div className="flex-1 flex flex-col items-center justify-center p-8">
            <h3 className="font-bold text-xl text-gray-800 mb-2" style={{ fontFamily:"Lora, serif" }}>Chọn hình thức tư vấn</h3>
            <p className="text-sm text-gray-500 mb-8">Bạn muốn tư vấn với AI chatbot miễn phí hay kết nối trực tiếp với bác sĩ?</p>
            <div className="grid grid-cols-2 gap-5 w-full max-w-lg">
              <button onClick={startNewBot}
                className="bg-white border-2 border-gray-200 rounded-2xl p-6 text-left hover:border-[#2C3E50] hover:shadow-md transition-all group">
                <div className="w-12 h-12 rounded-xl bg-[#2C3E50]/10 flex items-center justify-center mb-4 group-hover:bg-[#2C3E50]/20 transition-colors">
                  <Bot size={24} className="text-[#2C3E50]" />
                </div>
                <div className="font-bold text-gray-800 mb-1">Chatbot AI</div>
                <div className="text-xs text-gray-500 mb-3">Khảo sát triệu chứng ban đầu, gợi ý sơ bộ</div>
                <span className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full font-semibold">Miễn phí</span>
              </button>
              <button onClick={() => setView("doctor-select")}
                className="bg-white border-2 border-gray-200 rounded-2xl p-6 text-left hover:border-blue-400 hover:shadow-md transition-all group">
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mb-4 group-hover:bg-blue-100 transition-colors">
                  <Stethoscope size={24} className="text-blue-600" />
                </div>
                <div className="font-bold text-gray-800 mb-1">Bác sĩ trực tuyến</div>
                <div className="text-xs text-gray-500 mb-3">Tư vấn chuyên sâu, cá nhân hóa với bác sĩ</div>
                <span className="text-xs bg-amber-100 text-amber-700 px-3 py-1 rounded-full font-semibold">150.000đ/lần</span>
              </button>
            </div>
            <button onClick={() => setView("list")} className="mt-6 text-sm text-gray-400 hover:text-gray-600">Hủy</button>
          </div>
        )}

        {/* ── Doctor selection ── */}
        {view==="doctor-select" && (
          <div className="flex-1 overflow-y-auto p-8">
            <button onClick={() => setView("new-choose")} className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-800 mb-6">
              ← Quay lại
            </button>
            <h3 className="font-bold text-xl text-gray-800 mb-1" style={{ fontFamily:"Lora, serif" }}>Chọn bác sĩ tư vấn</h3>
            <p className="text-sm text-gray-500 mb-6">Phí tư vấn: <strong>150.000đ</strong> · Thời gian: 30 phút · Thanh toán an toàn</p>
            <div className="space-y-4 max-w-lg">
              {AVAILABLE_DOCTORS.map((doc, i) => (
                <div key={i} className={`bg-white rounded-2xl border-2 p-5 transition-all ${doc.online ? "border-gray-200 hover:border-[#2C3E50] hover:shadow-md cursor-pointer" : "border-gray-100 opacity-60"}`}
                  onClick={() => { if (!doc.online) return; setSelectedDoctor(doc); setView("pay"); }}>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-[#1C3328]/10 flex items-center justify-center shrink-0">
                      <Stethoscope size={22} className="text-[#1C3328]" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-gray-800">{doc.name}</span>
                        <span className={`w-2 h-2 rounded-full ${doc.online ? "bg-green-500" : "bg-gray-300"}`} />
                        <span className={`text-xs ${doc.online ? "text-green-600" : "text-gray-400"}`}>{doc.online ? "Trực tuyến" : "Offline"}</span>
                      </div>
                      <div className="text-xs text-gray-500 mt-0.5">{doc.specialty}</div>
                      <div className="flex items-center gap-3 mt-1.5">
                        <span className="flex items-center gap-0.5 text-xs text-amber-600 font-semibold">
                          <Star size={11} className="fill-amber-400" /> {doc.rating} ({doc.reviews})
                        </span>
                        {doc.online && <span className="flex items-center gap-1 text-xs text-gray-400"><Clock size={11} /> Chờ {doc.wait}</span>}
                      </div>
                    </div>
                    {doc.online && (
                      <div className="text-[#2C3E50]"><ChevronRight size={18} /></div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── Payment ── */}
        {view==="pay" && selectedDoctor && (
          <div className="flex-1 flex items-center justify-center p-8">
            <div className="bg-white rounded-2xl border border-gray-200 shadow-md w-full max-w-md p-8">
              <div className="text-center mb-6">
                <div className="w-14 h-14 rounded-2xl bg-[#1C3328]/10 flex items-center justify-center mx-auto mb-3">
                  <CreditCard size={26} className="text-[#1C3328]" />
                </div>
                <h3 className="font-bold text-lg text-gray-900" style={{ fontFamily:"Lora, serif" }}>Xác nhận thanh toán</h3>
                <p className="text-sm text-gray-500 mt-1">Tư vấn trực tuyến với {selectedDoctor.name}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4 mb-6 space-y-2.5">
                {[
                  ["Bác sĩ", selectedDoctor.name],
                  ["Chuyên khoa", selectedDoctor.specialty],
                  ["Thời gian tư vấn", "30 phút"],
                  ["Phí dịch vụ", "150.000đ"],
                ].map(([k,v]) => (
                  <div key={k} className="flex justify-between text-sm">
                    <span className="text-gray-500">{k}</span>
                    <span className={`font-semibold ${k==="Phí dịch vụ" ? "text-[#2C3E50]" : "text-gray-800"}`}>{v}</span>
                  </div>
                ))}
                <div className="border-t border-gray-200 pt-2 flex justify-between text-sm font-bold">
                  <span>Tổng cộng</span><span className="text-[#2C3E50]">150.000đ</span>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex gap-2">
                  {["💳 Thẻ ngân hàng","📱 Ví điện tử"].map(m => (
                    <button key={m} className="flex-1 border border-gray-200 rounded-xl py-2.5 text-xs font-semibold text-gray-600 hover:border-[#2C3E50] hover:text-[#2C3E50] transition-colors">{m}</button>
                  ))}
                </div>
                <button onClick={() => startDoctorChat(selectedDoctor)}
                  className="w-full bg-[#2C3E50] text-white py-3.5 rounded-xl font-bold hover:bg-[#3D5166] transition-colors">
                  Thanh toán & Kết nối ngay
                </button>
                <button onClick={() => setView("doctor-select")} className="w-full text-sm text-gray-400 hover:text-gray-600 py-1">Hủy</button>
              </div>
              <div className="flex items-center justify-center gap-1.5 mt-4 text-xs text-gray-400">
                <Lock size={11} /> Thanh toán được mã hóa SSL an toàn
              </div>
            </div>
          </div>
        )}

        {/* ── Active chat ── */}
        {view==="chat" && activeConv && (
          <>
            {/* Chat header */}
            <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center gap-3 shrink-0">
              <div className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ backgroundColor: activeConv.type==="doctor" ? "#1C3328" : "#2C3E50" }}>
                {activeConv.type==="doctor" ? <Stethoscope size={18} className="text-white" /> : <Bot size={18} className="text-white" />}
              </div>
              <div className="flex-1">
                <div className="font-bold text-sm text-gray-900">{activeConv.type==="bot" ? "MedCare AI" : activeConv.doctorName}</div>
                <div className="text-xs text-gray-400">{activeConv.type==="bot" ? "Trợ lý sức khỏe • Miễn phí" : `${activeConv.specialty} • Có phí`}</div>
              </div>
              {activeConv.completed && (
                <span className="text-xs bg-gray-100 text-gray-500 px-3 py-1 rounded-full font-medium">Đã kết thúc</span>
              )}
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {activeConv.messages.map((m, i) => (
                <ChatBubble key={i} msg={m} />
              ))}
              {/* Quick option buttons (only for last bot message with options) */}
              {activeConv.type==="bot" && showOptions && !activeConv.completed && (
                <div className="flex flex-wrap gap-2 mb-4 ml-10">
                  {lastMsg!.options!.map(o => (
                    <button key={o} onClick={() => handleBotOption(o)}
                      className="text-xs bg-white border border-gray-200 text-gray-700 px-3 py-2 rounded-xl hover:border-[#2C3E50] hover:text-[#2C3E50] hover:bg-[#2C3E50]/5 transition-all font-medium shadow-sm">
                      {o}
                    </button>
                  ))}
                </div>
              )}
              <div ref={endRef} />
            </div>

            {/* Input */}
            {!activeConv.completed ? (
              <div className="border-t border-gray-200 bg-white px-4 py-3 shrink-0">
                <form onSubmit={e => { e.preventDefault(); handleSend(); }} className="flex items-center gap-2">
                  <input
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    placeholder={activeConv.type==="bot" ? "Nhập triệu chứng của bạn..." : "Nhắn tin với bác sĩ..."}
                    className="flex-1 bg-gray-100 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#2C3E50]/30 placeholder:text-gray-400 transition-all"
                  />
                  <button type="submit" disabled={!input.trim()}
                    className="w-10 h-10 flex items-center justify-center rounded-xl bg-[#2C3E50] text-white hover:bg-[#3D5166] disabled:opacity-40 transition-all shrink-0">
                    <SendHorizontal size={16} />
                  </button>
                </form>
                <div className="flex items-center justify-center gap-1 mt-2 text-xs text-gray-400">
                  <Lock size={10} /> Thông tin được mã hóa và bảo mật
                </div>
              </div>
            ) : (
              <div className="border-t border-gray-200 bg-gray-50 px-6 py-4 shrink-0 text-center">
                <p className="text-xs text-gray-400 mb-3">Cuộc trò chuyện đã kết thúc</p>
                <button onClick={() => setView("new-choose")}
                  className="flex items-center gap-2 bg-[#2C3E50] text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-[#3D5166] transition-colors mx-auto">
                  <Plus size={15} /> Tư vấn mới
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

// ── Patient ───────────────────────────────────────────────────────────────────
const PATIENT_APPTS = [
  { date:"21/05/2026", time:"09:00", doctor:"BS. Nguyễn Thị Lan Anh", specialty:"Nội khoa",  clinic:"MedCare Hoàn Kiếm",     status:"upcoming" },
  { date:"28/05/2026", time:"10:30", doctor:"BS. Trần Văn Minh",      specialty:"Tim mạch",  clinic:"MedCare Cầu Giấy",     status:"upcoming" },
  { date:"10/05/2026", time:"08:00", doctor:"BS. Lê Thị Hương",       specialty:"Nhi khoa",  clinic:"MedCare Hai Bà Trưng", status:"done" },
];

export function PatientDashboard({ onLogout, userName, initialView }: {
  onLogout: () => void; userName: string; onOpenChat?: () => void;
  initialView?: "home" | "booking" | "profile";
}) {
  return <PatientPortal onLogout={onLogout} userName={userName} initialView={initialView} />;
}
