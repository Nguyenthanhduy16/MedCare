import { useState, useRef, useEffect } from "react";
import {
  Search, Send, Phone, Video, MoreHorizontal,
  FileText, User, Clock, AlertCircle, Paperclip,
  ChevronRight, Droplets, Activity, Pill, Scissors,
  CheckCheck, Circle, StickyNote, Plus, Trash2,
  Tag, Calendar,
} from "lucide-react";
import { MOCK_PATIENTS } from "./mockData";

// ── Types ──────────────────────────────────────────────────────────────────────

type Msg = {
  id: string;
  from: "doctor" | "patient";
  text: string;
  time: string;
  read: boolean;
};

type Note = {
  id: string;
  patientId: string;
  text: string;
  date: string;
  tag: "Triệu chứng" | "Chẩn đoán" | "Theo dõi" | "Chung";
};

type Conv = {
  patientId: string;
  unread: number;
  lastMsg: string;
  lastTime: string;
  online: boolean;
  messages: Msg[];
};

// ── Mock data ──────────────────────────────────────────────────────────────────

const MOCK_CONVS: Conv[] = [
  {
    patientId: "P001",
    unread: 2,
    lastMsg: "Bác sĩ ơi, huyết áp em đo sáng nay là 148/95 ạ",
    lastTime: "09:12",
    online: true,
    messages: [
      { id: "m1", from: "doctor",  text: "Chào anh An, kết quả xét nghiệm đã có rồi nhé. Các chỉ số nhìn chung ổn định.", time: "08:30", read: true },
      { id: "m2", from: "patient", text: "Cảm ơn bác sĩ! Vậy em có cần thay đổi thuốc không ạ?", time: "08:45", read: true },
      { id: "m3", from: "doctor",  text: "Hiện tại chưa cần thay đổi. Anh tiếp tục theo phác đồ cũ và đo huyết áp hàng ngày nhé.", time: "08:50", read: true },
      { id: "m4", from: "patient", text: "Bác sĩ ơi, huyết áp em đo sáng nay là 148/95 ạ", time: "09:12", read: false },
      { id: "m5", from: "patient", text: "Có cao hơn bình thường không bác sĩ?", time: "09:13", read: false },
    ],
  },
  {
    patientId: "P002",
    unread: 0,
    lastMsg: "Dạ em hiểu rồi, em sẽ đến tái khám đúng hẹn ạ",
    lastTime: "Hôm qua",
    online: false,
    messages: [
      { id: "m1", from: "doctor",  text: "Chào bà Bích, điện tâm đồ của bà có một vài điểm cần theo dõi thêm.", time: "14:00", read: true },
      { id: "m2", from: "patient", text: "Có nghiêm trọng không bác sĩ? Tôi lo lắng quá.", time: "14:05", read: true },
      { id: "m3", from: "doctor",  text: "Không đến mức nguy hiểm ngay, nhưng cần tái khám sau 2 tuần. Tôi sẽ đặt lịch cho bà.", time: "14:08", read: true },
      { id: "m4", from: "patient", text: "Dạ em hiểu rồi, em sẽ đến tái khám đúng hẹn ạ", time: "14:10", read: true },
    ],
  },
  {
    patientId: "P003",
    unread: 1,
    lastMsg: "Em bị ngứa nhiều hơn sau khi dùng thuốc ạ",
    lastTime: "08:55",
    online: true,
    messages: [
      { id: "m1", from: "doctor",  text: "Anh Cường dùng thuốc được 3 ngày rồi, cảm thấy thế nào?", time: "08:30", read: true },
      { id: "m2", from: "patient", text: "Em bị ngứa nhiều hơn sau khi dùng thuốc ạ", time: "08:55", read: false },
    ],
  },
  {
    patientId: "P004",
    unread: 0,
    lastMsg: "Bác sĩ đã gửi lịch tái khám cho chị",
    lastTime: "22/05",
    online: false,
    messages: [
      { id: "m1", from: "doctor",  text: "Chào chị Dung, kết quả siêu âm thai tuần 12 rất tốt. Thai nhi phát triển bình thường.", time: "10:00", read: true },
      { id: "m2", from: "patient", text: "Ôi cảm ơn bác sĩ nhiều lắm ạ! Em yên tâm hơn rồi.", time: "10:05", read: true },
      { id: "m3", from: "doctor",  text: "Bác sĩ đã gửi lịch tái khám cho chị", time: "10:06", read: true },
    ],
  },
  {
    patientId: "P005",
    unread: 0,
    lastMsg: "Vâng em sẽ chú ý chế độ ăn hơn ạ",
    lastTime: "21/05",
    online: false,
    messages: [
      { id: "m1", from: "doctor",  text: "Anh Minh ơi, cholesterol LDL vẫn còn cao. Cần hạn chế thực phẩm nhiều dầu mỡ.", time: "15:00", read: true },
      { id: "m2", from: "patient", text: "Vâng em sẽ chú ý chế độ ăn hơn ạ", time: "15:10", read: true },
    ],
  },
];

const MOCK_NOTES: Note[] = [
  { id: "n1", patientId: "P001", text: "BP sáng: 148/95. Cần điều chỉnh liều nếu tiếp tục cao trong 3 ngày tới.", date: "22/05/2026", tag: "Theo dõi" },
  { id: "n2", patientId: "P001", text: "BN dị ứng Penicillin – tránh kê đơn nhóm beta-lactam.", date: "10/05/2026", tag: "Chẩn đoán" },
  { id: "n3", patientId: "P002", text: "ECG: ST depression nhẹ ở V4-V5. Lên lịch Holter 24h.", date: "15/05/2026", tag: "Triệu chứng" },
];

const TAG_COLORS: Record<Note["tag"], string> = {
  "Triệu chứng": "bg-red-100 text-red-600",
  "Chẩn đoán":   "bg-purple-100 text-purple-600",
  "Theo dõi":    "bg-amber-100 text-amber-700",
  "Chung":       "bg-gray-100 text-gray-600",
};

const now = () => {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
};

// ── Left: Conversation List ────────────────────────────────────────────────────

function ConvList({
  convs, activeId, onSelect, search, onSearch,
}: {
  convs: Conv[]; activeId: string; onSelect: (id: string) => void;
  search: string; onSearch: (v: string) => void;
}) {
  return (
    <aside className="w-64 shrink-0 border-r border-gray-100 bg-white flex flex-col h-full">
      <div className="px-4 pt-4 pb-3 border-b border-gray-100">
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={search}
            onChange={(e) => onSearch(e.target.value)}
            placeholder="Tìm bệnh nhân..."
            className="w-full pl-9 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-[#16594A]/20"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {convs.map((conv) => {
          const p = MOCK_PATIENTS[conv.patientId];
          if (!p) return null;
          const isActive = conv.patientId === activeId;
          return (
            <button
              key={conv.patientId}
              onClick={() => onSelect(conv.patientId)}
              className={`w-full flex items-start gap-3 px-4 py-3.5 border-b border-gray-50 text-left transition-colors ${
                isActive ? "bg-[#16594A]/6 border-l-2 border-l-[#16594A]" : "hover:bg-gray-50"
              }`}
            >
              <div className="relative shrink-0">
                <img src={p.avatar} alt={p.name}
                  className="w-10 h-10 rounded-full object-cover" />
                {conv.online && (
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-400 rounded-full border-2 border-white" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-0.5">
                  <span className={`text-sm font-semibold truncate ${isActive ? "text-[#16594A]" : "text-gray-800"}`}>
                    {p.name}
                  </span>
                  <span className="text-[10px] text-gray-400 shrink-0 ml-1">{conv.lastTime}</span>
                </div>
                <p className="text-xs text-gray-500 truncate leading-relaxed">{conv.lastMsg}</p>
                {conv.unread > 0 && (
                  <span className="inline-block mt-1 text-[10px] bg-[#C85A32] text-white px-1.5 py-0.5 rounded-full font-bold">
                    {conv.unread} mới
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </aside>
  );
}

// ── Center: Chat ───────────────────────────────────────────────────────────────

function ChatPanel({
  conv, onSend,
}: {
  conv: Conv; onSend: (text: string) => void;
}) {
  const [input, setInput] = useState("");
  const endRef = useRef<HTMLDivElement>(null);
  const p = MOCK_PATIENTS[conv.patientId];

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [conv.messages.length]);

  const handleSend = () => {
    if (!input.trim()) return;
    onSend(input.trim());
    setInput("");
  };

  const statusColor: Record<string, string> = {
    "Ổn định": "bg-green-100 text-green-700",
    "Cần theo dõi": "bg-amber-100 text-amber-700",
    "Khẩn cấp": "bg-red-100 text-red-700",
  };

  if (!p) return null;

  return (
    <div className="flex-1 flex flex-col min-w-0 h-full">
      {/* Chat header */}
      <div className="bg-white border-b border-gray-100 px-5 py-3 flex items-center gap-3 shrink-0">
        <div className="relative">
          <img src={p.avatar} alt={p.name} className="w-10 h-10 rounded-full object-cover" />
          {conv.online && (
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-400 rounded-full border-2 border-white" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-gray-900 text-sm">{p.name}</span>
            <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${statusColor[p.status] ?? "bg-gray-100 text-gray-600"}`}>
              {p.status}
            </span>
          </div>
          <p className="text-xs text-gray-400">
            {conv.online ? "Đang trực tuyến" : "Ngoại tuyến"} · {p.age} tuổi · {p.gender}
          </p>
        </div>
        <div className="flex items-center gap-1">
          <button className="w-8 h-8 flex items-center justify-center rounded-xl hover:bg-gray-100 transition-colors text-gray-500" title="Gọi điện">
            <Phone size={16} />
          </button>
          <button className="w-8 h-8 flex items-center justify-center rounded-xl hover:bg-gray-100 transition-colors text-gray-500" title="Video">
            <Video size={16} />
          </button>
          <button className="w-8 h-8 flex items-center justify-center rounded-xl hover:bg-gray-100 transition-colors text-gray-500">
            <MoreHorizontal size={16} />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3 bg-gray-50">
        {conv.messages.map((msg) => {
          const isDoctor = msg.from === "doctor";
          return (
            <div key={msg.id} className={`flex ${isDoctor ? "justify-end" : "justify-start"} gap-2`}>
              {!isDoctor && (
                <img src={p.avatar} alt="" className="w-7 h-7 rounded-full object-cover shrink-0 mt-1" />
              )}
              <div className={`max-w-[68%]`}>
                <div className={`rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                  isDoctor
                    ? "bg-[#16594A] text-white rounded-tr-sm"
                    : "bg-white text-gray-800 border border-gray-100 shadow-sm rounded-tl-sm"
                }`}>
                  {msg.text}
                </div>
                <div className={`flex items-center gap-1 mt-1 ${isDoctor ? "justify-end" : ""}`}>
                  <span className="text-[10px] text-gray-400">{msg.time}</span>
                  {isDoctor && (
                    <CheckCheck size={11} className={msg.read ? "text-[#16594A]" : "text-gray-300"} />
                  )}
                </div>
              </div>
              {isDoctor && (
                <img
                  src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=150&q=80"
                  alt="Doctor"
                  className="w-7 h-7 rounded-full object-cover shrink-0 mt-1"
                />
              )}
            </div>
          );
        })}
        <div ref={endRef} />
      </div>

      {/* Input */}
      <div className="bg-white border-t border-gray-100 px-4 py-3 shrink-0">
        <div className="flex items-end gap-2">
          <button className="w-8 h-8 flex items-center justify-center rounded-xl hover:bg-gray-100 transition-colors text-gray-400 shrink-0 mb-0.5">
            <Paperclip size={16} />
          </button>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
            placeholder="Nhập tin nhắn... (Enter để gửi)"
            rows={1}
            className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#16594A]/20 resize-none"
            style={{ maxHeight: 100 }}
          />
          <button
            onClick={handleSend}
            disabled={!input.trim()}
            className="w-9 h-9 flex items-center justify-center rounded-xl bg-[#16594A] text-white disabled:opacity-40 hover:bg-[#1E7D6A] transition-colors shrink-0"
          >
            <Send size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Right: Notes + Record ──────────────────────────────────────────────────────

function RightPanel({ patientId, notes, onAddNote, onDeleteNote }: {
  patientId: string;
  notes: Note[];
  onAddNote: (n: Omit<Note, "id">) => void;
  onDeleteNote: (id: string) => void;
}) {
  const [tab, setTab] = useState<"notes" | "record">("notes");
  const [newNote, setNewNote] = useState("");
  const [newTag, setNewTag] = useState<Note["tag"]>("Chung");
  const p = MOCK_PATIENTS[patientId];

  const patientNotes = notes.filter((n) => n.patientId === patientId);

  if (!p) return null;

  const today = new Date().toLocaleDateString("vi-VN");

  return (
    <aside className="w-72 shrink-0 border-l border-gray-100 bg-white flex flex-col h-full">
      {/* Tabs */}
      <div className="flex border-b border-gray-100 shrink-0">
        {(["notes", "record"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-1 py-3 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors border-b-2 ${
              tab === t
                ? "text-[#16594A] border-[#16594A]"
                : "text-gray-400 border-transparent hover:text-gray-600"
            }`}
          >
            {t === "notes" ? <><StickyNote size={13} /> Ghi chú</> : <><User size={13} /> Hồ sơ bệnh nhân</>}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* ── Notes tab ── */}
        {tab === "notes" && (
          <div className="p-4 space-y-4">
            {/* Add note */}
            <div className="bg-amber-50 border border-amber-100 rounded-xl p-3 space-y-2">
              <div className="flex items-center gap-2 mb-1">
                <StickyNote size={13} className="text-amber-600" />
                <span className="text-xs font-semibold text-amber-700">Thêm ghi chú</span>
              </div>
              <textarea
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                placeholder="Nhập ghi chú lâm sàng..."
                rows={3}
                className="w-full text-xs bg-white border border-amber-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-amber-300/40 resize-none"
              />
              <div className="flex items-center gap-2">
                <select
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value as Note["tag"])}
                  className="flex-1 text-xs border border-amber-200 rounded-lg px-2 py-1.5 bg-white outline-none"
                >
                  {(["Chung", "Triệu chứng", "Chẩn đoán", "Theo dõi"] as Note["tag"][]).map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
                <button
                  onClick={() => {
                    if (!newNote.trim()) return;
                    onAddNote({ patientId, text: newNote.trim(), date: today, tag: newTag });
                    setNewNote("");
                  }}
                  disabled={!newNote.trim()}
                  className="flex items-center gap-1 bg-amber-500 text-white text-xs px-3 py-1.5 rounded-lg font-medium disabled:opacity-40 hover:bg-amber-600 transition-colors"
                >
                  <Plus size={12} /> Lưu
                </button>
              </div>
            </div>

            {/* Note list */}
            {patientNotes.length === 0 ? (
              <div className="text-center py-6 text-xs text-gray-400">
                <StickyNote size={28} className="mx-auto mb-2 text-gray-200" />
                Chưa có ghi chú nào
              </div>
            ) : (
              <div className="space-y-2.5">
                {patientNotes.map((note) => (
                  <div key={note.id} className="bg-white border border-gray-200 rounded-xl p-3 group">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${TAG_COLORS[note.tag]}`}>
                        {note.tag}
                      </span>
                      <div className="flex items-center gap-1">
                        <span className="text-[10px] text-gray-400 flex items-center gap-1">
                          <Calendar size={9} /> {note.date}
                        </span>
                        <button
                          onClick={() => onDeleteNote(note.id)}
                          className="opacity-0 group-hover:opacity-100 transition-opacity text-gray-300 hover:text-red-500"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </div>
                    <p className="text-xs text-gray-700 leading-relaxed">{note.text}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── Record tab ── */}
        {tab === "record" && (
          <div className="p-4 space-y-4">
            {/* Patient basic */}
            <div className="flex items-center gap-3 pb-4 border-b border-gray-100">
              <img src={p.avatar} alt={p.name} className="w-12 h-12 rounded-full object-cover" />
              <div>
                <p className="font-semibold text-gray-900 text-sm">{p.name}</p>
                <p className="text-xs text-gray-500">{p.age} tuổi · {p.gender}</p>
                <div className="flex items-center gap-1.5 mt-1">
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                    p.status === "Ổn định" ? "bg-green-100 text-green-700"
                    : p.status === "Cần theo dõi" ? "bg-amber-100 text-amber-700"
                    : "bg-red-100 text-red-700"
                  }`}>{p.status}</span>
                </div>
              </div>
            </div>

            {/* Vitals */}
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-red-50 border border-red-100 rounded-xl p-3 flex items-center gap-2">
                <Droplets size={16} className="text-red-500 shrink-0" />
                <div>
                  <p className="text-[10px] text-gray-500">Nhóm máu</p>
                  <p className="text-sm font-bold text-gray-800">{p.bloodType}</p>
                </div>
              </div>
              <div className="bg-blue-50 border border-blue-100 rounded-xl p-3 flex items-center gap-2">
                <Activity size={16} className="text-blue-500 shrink-0" />
                <div>
                  <p className="text-[10px] text-gray-500">Giới tính</p>
                  <p className="text-sm font-bold text-gray-800">{p.gender}</p>
                </div>
              </div>
            </div>

            {/* Allergies */}
            <div className="bg-amber-50 border border-amber-100 rounded-xl p-3">
              <div className="flex items-center gap-1.5 mb-2">
                <AlertCircle size={13} className="text-amber-600" />
                <span className="text-xs font-semibold text-amber-700">Dị ứng</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {p.allergies.map((a) => (
                  <span key={a} className="text-[11px] bg-white border border-amber-200 text-amber-700 px-2 py-0.5 rounded-full font-medium">
                    {a}
                  </span>
                ))}
              </div>
            </div>

            {/* Medical history */}
            <div>
              <div className="flex items-center gap-1.5 mb-2.5">
                <FileText size={13} className="text-[#16594A]" />
                <span className="text-xs font-semibold text-gray-700">Lịch sử bệnh lý</span>
              </div>
              <div className="space-y-2">
                {p.history.map((h, i) => {
                  const [date, ...rest] = h.split(": ");
                  return (
                    <div key={i} className="bg-gray-50 rounded-xl p-3 border border-gray-100">
                      <p className="text-[10px] text-[#16594A] font-semibold mb-0.5 flex items-center gap-1">
                        <Clock size={9} /> {date}
                      </p>
                      <p className="text-xs text-gray-600 leading-relaxed">{rest.join(": ")}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Last visit */}
            <div className="flex items-center justify-between text-xs pt-2 border-t border-gray-100">
              <span className="text-gray-500">Lần khám gần nhất</span>
              <span className="font-medium text-gray-700">{p.lastVisit}</span>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}

// ── Main Component ─────────────────────────────────────────────────────────────

export function Conversations() {
  const [convs, setConvs] = useState<Conv[]>(MOCK_CONVS);
  const [activeId, setActiveId] = useState("P001");
  const [search, setSearch] = useState("");
  const [notes, setNotes] = useState<Note[]>(MOCK_NOTES);

  const filtered = convs.filter((c) => {
    const p = MOCK_PATIENTS[c.patientId];
    return p?.name.toLowerCase().includes(search.toLowerCase());
  });

  const activeConv = convs.find((c) => c.patientId === activeId)!;

  const handleSelect = (id: string) => {
    setActiveId(id);
    // Mark as read
    setConvs((prev) =>
      prev.map((c) =>
        c.patientId === id ? { ...c, unread: 0, messages: c.messages.map((m) => ({ ...m, read: true })) } : c
      )
    );
  };

  const handleSend = (text: string) => {
    const newMsg: Msg = { id: `m-${Date.now()}`, from: "doctor", text, time: now(), read: false };
    setConvs((prev) =>
      prev.map((c) =>
        c.patientId === activeId
          ? { ...c, messages: [...c.messages, newMsg], lastMsg: text, lastTime: now() }
          : c
      )
    );
  };

  const handleAddNote = (n: Omit<Note, "id">) => {
    setNotes((prev) => [{ ...n, id: `n-${Date.now()}` }, ...prev]);
  };

  const handleDeleteNote = (id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <div className="flex h-full overflow-hidden">
      <ConvList
        convs={filtered}
        activeId={activeId}
        onSelect={handleSelect}
        search={search}
        onSearch={setSearch}
      />
      {activeConv && (
        <ChatPanel conv={activeConv} onSend={handleSend} />
      )}
      <RightPanel
        patientId={activeId}
        notes={notes}
        onAddNote={handleAddNote}
        onDeleteNote={handleDeleteNote}
      />
    </div>
  );
}
