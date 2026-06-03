import React, { useState, useRef, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import {
  CheckCircle2, Sparkles, AlertTriangle, FileText, Pill,
  ChevronDown, Search, Clock, Heart, Activity, Bell, CalendarClock, X,
} from "lucide-react";
import { MOCK_PATIENTS } from "./mockData";

// ── Drug catalogue ─────────────────────────────────────────────────────────────
const DRUG_CATALOGUE = [
  { name: "Paracetamol",        dosage: "500mg",       form: "Viên nén",    note: "Hạ sốt, giảm đau" },
  { name: "Amoxicillin",        dosage: "500mg",       form: "Viên nang",   note: "Kháng sinh" },
  { name: "Ibuprofen",          dosage: "400mg",       form: "Viên bao phim", note: "Chống viêm, giảm đau" },
  { name: "Omeprazole",         dosage: "20mg",        form: "Viên nang",   note: "Dạ dày, trào ngược" },
  { name: "Metformin",          dosage: "500mg/850mg", form: "Viên nén",    note: "Tiểu đường tuýp 2" },
  { name: "Amlodipine",         dosage: "5mg/10mg",    form: "Viên nén",    note: "Huyết áp, tim mạch" },
  { name: "Atorvastatin",       dosage: "10mg/20mg",   form: "Viên nén",    note: "Mỡ máu (Statin)" },
  { name: "Losartan",           dosage: "50mg/100mg",  form: "Viên nén",    note: "Huyết áp (ARB)" },
  { name: "Cetirizine",         dosage: "10mg",        form: "Viên nén",    note: "Kháng histamine, dị ứng" },
  { name: "Azithromycin",       dosage: "250mg/500mg", form: "Viên nén",    note: "Kháng sinh macrolide" },
  { name: "Salbutamol",         dosage: "2mg/4mg",     form: "Viên nén",    note: "Giãn phế quản, hen suyễn" },
  { name: "Dexamethasone",      dosage: "0.5mg",       form: "Viên nén",    note: "Corticosteroid, chống viêm" },
  { name: "Ciprofloxacin",      dosage: "500mg",       form: "Viên nén",    note: "Kháng sinh Fluoroquinolone" },
  { name: "Furosemide",         dosage: "40mg",        form: "Viên nén",    note: "Lợi tiểu, phù nề" },
  { name: "Aspirin",            dosage: "81mg/325mg",  form: "Viên sủi",    note: "Chống kết tập tiểu cầu" },
];

// ── Drug search dropdown ───────────────────────────────────────────────────────
function DrugSearch({
  value, onChange,
}: { value: string; onChange: (name: string) => void }) {
  const [query, setQuery] = useState(value);
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  const filtered = DRUG_CATALOGUE.filter(
    d => d.name.toLowerCase().includes(query.toLowerCase()) ||
         d.note.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    const h = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);

  return (
    <div ref={wrapRef} className="relative">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
        <input
          type="text"
          value={query}
          onChange={e => { setQuery(e.target.value); setOpen(true); onChange(e.target.value); }}
          onFocus={() => setOpen(true)}
          placeholder="Tìm tên thuốc..."
          className="w-full pl-9 pr-8 py-2 bg-white border border-gray-200 rounded-lg outline-none text-sm focus:border-[#16594A] focus:ring-1 focus:ring-[#16594A]/30 transition-all"
        />
        {query && (
          <button onClick={() => { setQuery(""); onChange(""); setOpen(false); }}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
            <X size={14} />
          </button>
        )}
      </div>

      {/* Dropdown — minimum 150% width of input */}
      {open && filtered.length > 0 && (
        <div className="absolute left-0 top-full mt-1 z-50 bg-white border border-gray-200 rounded-xl shadow-xl overflow-hidden"
          style={{ minWidth: "150%" }}>
          <div className="max-h-56 overflow-y-auto divide-y divide-gray-50">
            {filtered.map(drug => (
              <button key={drug.name}
                type="button"
                onClick={() => {
                  setQuery(`${drug.name} ${drug.dosage}`);
                  onChange(`${drug.name} ${drug.dosage}`);
                  setOpen(false);
                }}
                className="w-full text-left px-4 py-2.5 hover:bg-[#16594A]/5 transition-colors group">
                {/* Name — bold, 14px */}
                <p className="font-bold text-gray-900 text-[14px] leading-tight group-hover:text-[#16594A]">
                  {drug.name}
                  <span className="ml-2 font-semibold text-[#C85A32] text-[13px]">{drug.dosage}</span>
                </p>
                {/* Dosage info — secondary line, contrasting color */}
                <p className="text-xs text-gray-500 mt-0.5">
                  <span className="text-blue-600 font-medium">{drug.form}</span>
                  <span className="mx-1.5 text-gray-300">·</span>
                  {drug.note}
                </p>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ── Post-consultation tracker panel ───────────────────────────────────────────
const MOCK_VITAL_HISTORY = [
  { day: "T2", bp: 128, hr: 80 },
  { day: "T3", bp: 135, hr: 84 },
  { day: "T4", bp: 142, hr: 88 },
  { day: "T5", bp: 130, hr: 82 },
  { day: "T6", bp: 138, hr: 86 },
  { day: "T7", bp: 145, hr: 90 },
  { day: "CN", bp: 132, hr: 83 },
];

function MiniVitalChart({ data, threshold }: { data: number[]; threshold: number; color: string }) {
  const max = Math.max(...data, threshold + 5);
  const min = Math.min(...data) - 5;
  const w = 200, h = 48;
  const x = (i: number) => (i / (data.length - 1)) * w;
  const y = (v: number) => h - ((v - min) / (max - min)) * h;

  const pts = data.map((v, i) => `${x(i)},${y(v)}`).join(" ");
  const thY = y(threshold);

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-12">
      <line x1={0} y1={thY} x2={w} y2={thY} stroke="#EF4444" strokeWidth={1} strokeDasharray="4 2" />
      <polyline points={pts} fill="none" stroke="#16594A" strokeWidth={2} strokeLinejoin="round" />
      {data.map((v, i) => (
        <circle key={i} cx={x(i)} cy={y(v)} r={3}
          fill={v > threshold ? "#EF4444" : "#16594A"} />
      ))}
    </svg>
  );
}

function PostConsultTracker({ patientName }: { patientName: string }) {
  const [open, setOpen] = useState(false);
  const [days, setDays] = useState(7);
  const [trackBP, setTrackBP] = useState(true);
  const [trackHR, setTrackHR] = useState(true);
  const [bpThreshold, setBpThreshold] = useState(140);
  const [hrThreshold, setHrThreshold] = useState(90);
  const [saved, setSaved] = useState(false);

  const bpData = MOCK_VITAL_HISTORY.map(d => d.bp);
  const hrData = MOCK_VITAL_HISTORY.map(d => d.hr);
  const bpAlert = bpData.some(v => v > bpThreshold);
  const hrAlert = hrData.some(v => v > hrThreshold);

  if (!open) {
    return (
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-[#16594A] flex items-center gap-2" style={{ fontFamily: "Lora, serif" }}>
              <CalendarClock className="w-5 h-5" />
              Theo dõi hậu lâm sàng
            </h2>
            <p className="text-sm text-gray-500 mt-0.5">Hẹn lịch nhận dữ liệu sinh hiệu tự động từ Chatbot AI của bệnh nhân</p>
          </div>
          <button onClick={() => setOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-[#16594A] text-white text-sm font-semibold rounded-xl hover:bg-[#0f4034] transition-colors shadow-sm">
            <CalendarClock className="w-4 h-4" />
            Thiết lập theo dõi
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#16594A]/30">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-base font-bold text-[#16594A] flex items-center gap-2" style={{ fontFamily: "Lora, serif" }}>
          <CalendarClock className="w-5 h-5" />
          Theo dõi hậu lâm sàng — {patientName}
        </h2>
        <button onClick={() => setOpen(false)} className="text-gray-400 hover:text-gray-600"><X size={16} /></button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Config */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Thời gian theo dõi</label>
            <div className="flex gap-2">
              {[3, 7, 14, 30].map(d => (
                <button key={d} onClick={() => setDays(d)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors border ${
                    days === d ? "bg-[#16594A] text-white border-[#16594A]" : "bg-white text-gray-600 border-gray-200 hover:border-[#16594A]/50"
                  }`}>{d} ngày</button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Chỉ số theo dõi</label>
            <div className="space-y-2">
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" checked={trackBP} onChange={e => setTrackBP(e.target.checked)}
                  className="w-4 h-4 accent-[#16594A]" />
                <div className="flex-1">
                  <span className="text-sm font-medium text-gray-800">Huyết áp</span>
                  <span className="text-xs text-gray-500 ml-2">Ngưỡng cảnh báo:</span>
                  <input type="number" value={bpThreshold} onChange={e => setBpThreshold(+e.target.value)}
                    className="ml-2 w-16 px-2 py-0.5 border border-gray-200 rounded-lg text-xs outline-none focus:border-[#16594A]" />
                  <span className="text-xs text-gray-500 ml-1">mmHg</span>
                </div>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" checked={trackHR} onChange={e => setTrackHR(e.target.checked)}
                  className="w-4 h-4 accent-[#16594A]" />
                <div className="flex-1">
                  <span className="text-sm font-medium text-gray-800">Nhịp tim</span>
                  <span className="text-xs text-gray-500 ml-2">Ngưỡng cảnh báo:</span>
                  <input type="number" value={hrThreshold} onChange={e => setHrThreshold(+e.target.value)}
                    className="ml-2 w-16 px-2 py-0.5 border border-gray-200 rounded-lg text-xs outline-none focus:border-[#16594A]" />
                  <span className="text-xs text-gray-500 ml-1">bpm</span>
                </div>
              </label>
            </div>
          </div>

          <div className="flex items-center gap-2 p-3 bg-blue-50 border border-blue-100 rounded-xl">
            <Bell className="w-4 h-4 text-blue-600 shrink-0" />
            <p className="text-xs text-blue-700">Chatbot AI sẽ thu thập sinh hiệu từ bệnh nhân mỗi ngày và tự động gửi dữ liệu về đây.</p>
          </div>
        </div>

        {/* Live data preview */}
        <div className="space-y-4">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Dữ liệu 7 ngày qua (từ AI Chatbot)</p>

          {trackBP && (
            <div className={`p-3 rounded-xl border ${bpAlert ? "border-red-300 bg-red-50" : "border-gray-200 bg-gray-50"}`}>
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-1.5">
                  <Activity className="w-4 h-4 text-[#16594A]" />
                  <span className="text-sm font-semibold text-gray-800">Huyết áp</span>
                </div>
                {bpAlert && (
                  <span className="flex items-center gap-1 text-xs font-bold text-red-600 animate-pulse">
                    <AlertTriangle className="w-3 h-3" /> Vượt ngưỡng!
                  </span>
                )}
              </div>
              <MiniVitalChart data={bpData} threshold={bpThreshold} color="#16594A" />
              <div className="flex justify-between text-[10px] text-gray-400 mt-1">
                <span>T2</span><span>CN</span>
              </div>
            </div>
          )}

          {trackHR && (
            <div className={`p-3 rounded-xl border ${hrAlert ? "border-red-300 bg-red-50" : "border-gray-200 bg-gray-50"}`}>
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-1.5">
                  <Heart className="w-4 h-4 text-red-500" />
                  <span className="text-sm font-semibold text-gray-800">Nhịp tim</span>
                </div>
                {hrAlert && (
                  <span className="flex items-center gap-1 text-xs font-bold text-red-600 animate-pulse">
                    <AlertTriangle className="w-3 h-3" /> Vượt ngưỡng!
                  </span>
                )}
              </div>
              <MiniVitalChart data={hrData} threshold={hrThreshold} color="#EF4444" />
              <div className="flex justify-between text-[10px] text-gray-400 mt-1">
                <span>T2</span><span>CN</span>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="flex justify-end mt-5">
        {saved ? (
          <span className="flex items-center gap-2 text-green-600 text-sm font-semibold">
            <CheckCircle2 className="w-4 h-4" /> Đã lưu lịch theo dõi!
          </span>
        ) : (
          <button onClick={() => { setSaved(true); setTimeout(() => setSaved(false), 3000); }}
            className="px-5 py-2 bg-[#16594A] text-white text-sm font-semibold rounded-xl hover:bg-[#0f4034] transition-colors shadow-sm">
            Lưu lịch theo dõi {days} ngày
          </button>
        )}
      </div>
    </div>
  );
}

// ── Main Conclusion page ───────────────────────────────────────────────────────
export function Conclusion() {
  const { id } = useParams();
  const navigate = useNavigate();
  const patient = id ? MOCK_PATIENTS[id] : null;

  const [diagText, setDiagText]     = useState("");
  const [autofilling, setAutofill]  = useState(false);
  const [drugName, setDrugName]     = useState("Paracetamol 500mg");
  const diagRef = useRef<HTMLTextAreaElement>(null);

  if (!patient) return null;

  const AI_SUGGESTION = `Dựa trên triệu chứng chóng mặt khi thay đổi tư thế và tiền sử huyết áp cao, chẩn đoán sơ bộ: Hạ huyết áp tư thế (Orthostatic Hypotension). Gợi ý bổ sung xét nghiệm CBC và ion đồ máu để loại trừ thiếu máu và rối loạn điện giải. Tránh kê thuốc lợi tiểu liều cao trong giai đoạn này.`;

  // Typewriter autofill animation
  const handleAutofill = () => {
    if (autofilling) return;
    setAutofill(true);
    setDiagText("");
    let i = 0;
    const tick = () => {
      i++;
      setDiagText(AI_SUGGESTION.slice(0, i));
      if (i < AI_SUGGESTION.length) {
        setTimeout(tick, 18);
      } else {
        setAutofill(false);
        diagRef.current?.focus();
      }
    };
    setTimeout(tick, 18);
  };

  const handleSave = () => navigate("/");

  return (
    <div className="p-6 md:p-8 max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#16594A]" style={{ fontFamily: "Lora, serif" }}>Kết luận & Phác đồ điều trị</h1>
        <p className="text-gray-500 mt-1">Bệnh nhân: <span className="font-semibold text-gray-800">{patient.name}</span> ({patient.id})</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 items-start">
        {/* ── Left: SOAP form ── */}
        <div className="flex-1 space-y-6 w-full">
          {/* Diagnosis */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-4">
            <h2 className="text-lg font-bold text-[#16594A] flex items-center gap-2" style={{ fontFamily: "Lora, serif" }}>
              <FileText className="w-5 h-5" />
              Chẩn đoán bệnh
            </h2>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Mã ICD-10 (Tùy chọn)</label>
              <input type="text" placeholder="Ví dụ: J01.9"
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-[#16594A] focus:bg-white transition-all" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nội dung chẩn đoán <span className="text-red-500">*</span>
                {autofilling && (
                  <span className="ml-2 text-xs text-[#16594A] animate-pulse font-normal">✦ AI đang điền...</span>
                )}
              </label>
              <textarea
                ref={diagRef}
                rows={4}
                value={diagText}
                onChange={e => setDiagText(e.target.value)}
                placeholder="Mô tả chi tiết chẩn đoán hoặc dùng gợi ý AI →"
                className={`w-full px-4 py-3 bg-gray-50 border rounded-xl outline-none resize-y transition-all ${
                  autofilling
                    ? "border-[#16594A] bg-[#16594A]/5 ring-2 ring-[#16594A]/20"
                    : "border-gray-200 focus:border-[#16594A] focus:bg-white"
                }`}
              />
            </div>
          </div>

          {/* Prescription with drug search */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-4">
            <div className="flex justify-between items-center mb-2">
              <h2 className="text-lg font-bold text-[#16594A] flex items-center gap-2" style={{ fontFamily: "Lora, serif" }}>
                <Pill className="w-5 h-5" />
                Kê đơn thuốc
              </h2>
              <button className="text-sm font-medium text-[#C85A32] hover:underline">+ Thêm thuốc</button>
            </div>

            <div className="grid grid-cols-12 gap-3 items-start border border-gray-200 p-4 rounded-xl bg-gray-50">
              <div className="col-span-12 md:col-span-5">
                <label className="block text-xs font-medium text-gray-500 mb-1">Tên thuốc</label>
                <DrugSearch value={drugName} onChange={setDrugName} />
              </div>
              <div className="col-span-6 md:col-span-2">
                <label className="block text-xs font-medium text-gray-500 mb-1">Số lượng</label>
                <input type="number" defaultValue="20"
                  className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg outline-none text-sm focus:border-[#16594A]" />
              </div>
              <div className="col-span-6 md:col-span-2">
                <label className="block text-xs font-medium text-gray-500 mb-1">Đơn vị</label>
                <select className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg outline-none text-sm focus:border-[#16594A]">
                  <option>Viên</option>
                  <option>Vỉ</option>
                  <option>Lọ</option>
                </select>
              </div>
              <div className="col-span-12 md:col-span-3">
                <label className="block text-xs font-medium text-gray-500 mb-1">Liều dùng</label>
                <input type="text" defaultValue="Ngày 2 lần, mỗi lần 1 viên"
                  className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg outline-none text-sm focus:border-[#16594A]" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 mt-4">Lời dặn của bác sĩ</label>
              <textarea rows={2} placeholder="Ghi chú thêm cho bệnh nhân..."
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-[#16594A] focus:bg-white resize-y transition-all" />
            </div>
          </div>
        </div>

        {/* ── Right: AI panel ── */}
        <div className="w-full lg:w-96 bg-gradient-to-br from-[#16594A]/10 to-white p-1 rounded-2xl shadow-sm border border-gray-200">
          <div className="bg-white/80 backdrop-blur-sm rounded-xl p-5 h-full space-y-4">
            <h2 className="text-lg font-bold text-[#16594A] flex items-center gap-2" style={{ fontFamily: "Lora, serif" }}>
              <Sparkles className="w-5 h-5 text-[#C85A32]" />
              Phân tích từ AI
            </h2>

            {/* AI suggestion card with autofill button */}
            <div className="p-4 rounded-xl bg-green-50 border border-green-100 space-y-3">
              <h3 className="text-sm font-bold text-green-800 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" /> Gợi ý phác đồ
              </h3>
              <p className="text-sm text-green-700 leading-relaxed">{AI_SUGGESTION}</p>

              {/* Autofill button */}
              <button
                onClick={handleAutofill}
                disabled={autofilling}
                className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-sm font-semibold transition-all border-2"
                style={{
                  borderColor: "#16594A",
                  color: autofilling ? "#9CA3AF" : "#16594A",
                  background: autofilling ? "#F9FAFB" : "white",
                }}
              >
                <Sparkles className="w-4 h-4" />
                {autofilling ? "Đang điền vào chẩn đoán..." : "Sử dụng nội dung này cho chẩn đoán"}
              </button>
            </div>

            {patient.allergies[0] !== "Không" && (
              <div className="p-4 rounded-xl bg-amber-50 border border-amber-200">
                <h3 className="text-sm font-bold text-amber-800 flex items-center gap-2 mb-1">
                  <AlertTriangle className="w-4 h-4" /> Cảnh báo dị ứng
                </h3>
                <p className="text-sm text-amber-700">
                  Bệnh nhân có tiền sử dị ứng với{" "}
                  <span className="font-semibold">{patient.allergies.join(", ")}</span>.{" "}
                  Vui lòng kiểm tra kỹ đơn thuốc trước khi kê.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── Post-consultation tracker ── */}
      <PostConsultTracker patientName={patient.name} />

      {/* ── Action buttons ── */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex justify-end gap-4">
        <button onClick={() => navigate(-1)}
          className="px-6 py-2.5 font-medium text-gray-600 hover:bg-gray-50 rounded-xl transition-colors">
          Hủy bỏ
        </button>
        <button onClick={handleSave}
          className="px-6 py-2.5 bg-[#16594A] text-white font-medium rounded-xl hover:bg-[#0f4034] transition-colors shadow-sm">
          Lưu kết luận & Hoàn tất
        </button>
      </div>
    </div>
  );
}
