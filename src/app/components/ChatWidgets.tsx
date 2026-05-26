import { useState, useRef, useEffect } from "react";
import {
  X, Minus, Send, Bot, Stethoscope,
  Phone, Video, PhoneOff, MessageCircle, ChevronLeft,
} from "lucide-react";

// ── Types ─────────────────────────────────────────────────────────────────────

export type ConvMsg = { from: "user" | "doctor"; text: string; time: string };

export interface DoctorInfo {
  name: string;
  photo?: string;
  specialty?: string;
}

export interface Conversation {
  doctor: DoctorInfo;
  msgs: ConvMsg[];
  unread: number;
  lastMsg: string;
  lastTime: string;
}

const nowStr = () => {
  const d = new Date();
  return `${String(d.getHours()).padStart(2,"0")}:${String(d.getMinutes()).padStart(2,"0")}`;
};

// ── Auto-reply pool ────────────────────────────────────────────────────────────

const AUTO_REPLIES = [
  "Anh/chị có thể mô tả thêm triệu chứng để tôi hỗ trợ tốt hơn nhé.",
  "Cảm ơn anh/chị đã chia sẻ. Tôi sẽ xem xét và tư vấn chi tiết hơn trong buổi khám.",
  "Nếu anh/chị có thắc mắc gì thêm, cứ nhắn cho tôi nhé!",
  "Tôi ghi nhận rồi. Anh/chị có thể đặt lịch tái khám nếu cần theo dõi tiếp.",
];

// ── AI Chatbot Widget ──────────────────────────────────────────────────────────

type BotMsg = { from: "bot" | "user"; text: string; time: string };

const BOT_INIT: BotMsg[] = [
  { from: "bot", text: "Xin chào! Tôi là Trợ lý AI của MedCare. Tôi có thể giúp gì cho bạn hôm nay?", time: "10:45" },
];

const QUICK_OPTIONS = ["Tư vấn triệu chứng", "Hỏi đáp dịch vụ", "Tìm bác sĩ"];

const BOT_REPLIES: Record<string, string> = {
  "Tư vấn triệu chứng": "Bạn đang gặp triệu chứng gì? Hãy mô tả để tôi hỗ trợ khảo sát ban đầu nhé.",
  "Hỏi đáp dịch vụ": "MedCare cung cấp các dịch vụ: Khám nội khoa, Tim mạch, Nhi khoa, Răng Hàm Mặt, Xét nghiệm, Tiêm chủng. Bạn muốn biết thêm về dịch vụ nào?",
  "Tìm bác sĩ": "Bạn muốn tìm bác sĩ chuyên khoa nào? Chúng tôi có hơn 20 bác sĩ giỏi trên 4 cơ sở tại TP.HCM.",
};

export function ChatbotWidget({ onClose, style }: { onClose: () => void; style?: React.CSSProperties }) {
  const [msgs, setMsgs] = useState<BotMsg[]>(BOT_INIT);
  const [input, setInput] = useState("");
  const [minimized, setMinimized] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs]);

  const sendMsg = (text: string) => {
    if (!text.trim()) return;
    setMsgs(prev => [...prev, { from: "user", text, time: nowStr() }]);
    setInput("");
    setTimeout(() => {
      const reply = BOT_REPLIES[text] ?? "Cảm ơn bạn đã chia sẻ! Bạn cần hỗ trợ thêm điều gì không?";
      setMsgs(prev => [...prev, { from: "bot", text: reply, time: nowStr() }]);
    }, 600);
  };

  return (
    <div className="fixed z-50 flex flex-col bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden"
      style={{ width: 320, bottom: 88, ...style }}>
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3 bg-[#16594A] shrink-0">
        <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0">
          <Bot size={16} className="text-white" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-white font-semibold text-sm">Trợ lý AI MedCare</div>
          <div className="flex items-center gap-1.5 mt-0.5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 shrink-0" />
            <span className="text-white/70 text-[10px]">Trực tuyến 24/7</span>
          </div>
        </div>
        <button onClick={() => setMinimized(o => !o)}
          className="w-6 h-6 flex items-center justify-center rounded-lg hover:bg-white/20 text-white/70 hover:text-white">
          <Minus size={13} />
        </button>
        <button onClick={onClose}
          className="w-6 h-6 flex items-center justify-center rounded-lg hover:bg-white/20 text-white/70 hover:text-white">
          <X size={13} />
        </button>
      </div>

      {!minimized && (
        <>
          <div className="overflow-y-auto px-4 py-3 space-y-3 bg-gray-50" style={{ maxHeight: 280 }}>
            {msgs.map((m, i) => (
              <div key={i} className={`flex ${m.from === "user" ? "justify-end" : "justify-start"} gap-2`}>
                {m.from !== "user" && (
                  <div className="w-7 h-7 rounded-full bg-[#16594A] flex items-center justify-center shrink-0 mt-1">
                    <Bot size={13} className="text-white" />
                  </div>
                )}
                <div className="max-w-[80%]">
                  <div className={`rounded-2xl px-3 py-2 text-sm leading-relaxed ${
                    m.from === "user"
                      ? "bg-[#16594A] text-white rounded-tr-sm"
                      : "bg-white text-gray-800 border border-gray-100 shadow-sm rounded-tl-sm"
                  }`}>{m.text}</div>
                  <div className={`text-[10px] text-gray-400 mt-1 ${m.from === "user" ? "text-right" : ""}`}>{m.time}</div>
                </div>
              </div>
            ))}
            <div ref={endRef} />
          </div>

          {msgs.length <= 2 && (
            <div className="px-4 pb-2 bg-gray-50 flex flex-wrap gap-1.5">
              {QUICK_OPTIONS.map(opt => (
                <button key={opt} onClick={() => sendMsg(opt)}
                  className="text-xs bg-white border border-gray-200 text-[#16594A] px-3 py-1.5 rounded-full hover:bg-[#16594A] hover:text-white hover:border-[#16594A] transition-all font-medium shadow-sm">
                  {opt}
                </button>
              ))}
            </div>
          )}

          <div className="px-3 py-2.5 border-t border-gray-100 bg-white">
            <form onSubmit={e => { e.preventDefault(); sendMsg(input); }} className="flex items-center gap-2">
              <input value={input} onChange={e => setInput(e.target.value)}
                placeholder="Hỏi tôi bất cứ điều gì..."
                className="flex-1 text-sm bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-[#16594A]/20" />
              <button type="submit" disabled={!input.trim()}
                className="w-8 h-8 flex items-center justify-center rounded-xl bg-[#16594A] text-white disabled:opacity-40 hover:bg-[#1E7D6A] shrink-0">
                <Send size={14} />
              </button>
            </form>
          </div>
        </>
      )}
    </div>
  );
}

// ── Phone Call Overlay ─────────────────────────────────────────────────────────

export function PhoneCallOverlay({ doctor, onClose }: { doctor: DoctorInfo; onClose: () => void }) {
  const [status, setStatus] = useState<"calling" | "connected">("calling");
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setStatus("connected"), 2500);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (status !== "connected") return;
    const t = setInterval(() => setElapsed(s => s + 1), 1000);
    return () => clearInterval(t);
  }, [status]);

  const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2,"0")}:${String(s % 60).padStart(2,"0")}`;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center" style={{ background: "rgba(0,0,0,0.7)" }}>
      <div className="bg-white rounded-3xl shadow-2xl w-72 overflow-hidden">
        <div className="p-6 text-center" style={{ background: "linear-gradient(135deg, #0d3d2e, #16594A)" }}>
          <div className="w-20 h-20 rounded-full mx-auto mb-3 border-4 border-white/30 overflow-hidden shadow-lg">
            {doctor.photo
              ? <img src={`https://images.unsplash.com/${doctor.photo}?auto=format&fit=crop&w=160&q=80`} alt={doctor.name} className="w-full h-full object-cover" />
              : <div className="w-full h-full bg-white/20 flex items-center justify-center"><Stethoscope size={32} className="text-white" /></div>}
          </div>
          <div className="text-white font-bold text-lg">{doctor.name}</div>
          <div className="text-white/70 text-sm mt-0.5">{doctor.specialty ?? "Bác sĩ MedCare"}</div>
          <div className="mt-3 text-sm font-medium">
            {status === "calling"
              ? <span className="text-white/80 flex items-center justify-center gap-2"><span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />Đang kết nối...</span>
              : <span className="text-green-300">{fmt(elapsed)}</span>}
          </div>
        </div>
        <div className="px-6 py-5 bg-gray-50 flex items-center justify-around">
          <button className="flex flex-col items-center gap-1.5 group">
            <div className="w-12 h-12 rounded-full bg-gray-200 group-hover:bg-gray-300 flex items-center justify-center transition-colors">
              <Video size={20} className="text-gray-600" />
            </div>
            <span className="text-xs text-gray-500">Video</span>
          </button>
          <button onClick={onClose} className="flex flex-col items-center gap-1.5 group">
            <div className="w-14 h-14 rounded-full bg-red-500 group-hover:bg-red-600 flex items-center justify-center transition-colors shadow-lg">
              <PhoneOff size={22} className="text-white" />
            </div>
            <span className="text-xs text-gray-500">Kết thúc</span>
          </button>
          <button className="flex flex-col items-center gap-1.5 group">
            <div className="w-12 h-12 rounded-full bg-gray-200 group-hover:bg-gray-300 flex items-center justify-center transition-colors">
              <Bot size={20} className="text-gray-600" />
            </div>
            <span className="text-xs text-gray-500">Ghi âm</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Doctor Avatar ──────────────────────────────────────────────────────────────

function DoctorAvatar({ doctor, size = 32 }: { doctor: DoctorInfo; size?: number }) {
  if (doctor.photo) {
    return (
      <img
        src={`https://images.unsplash.com/${doctor.photo}?auto=format&fit=crop&w=80&q=80`}
        alt={doctor.name}
        className="rounded-full object-cover border border-gray-100"
        style={{ width: size, height: size, flexShrink: 0 }}
      />
    );
  }
  return (
    <div className="rounded-full bg-[#16594A]/12 flex items-center justify-center shrink-0"
      style={{ width: size, height: size }}>
      <Stethoscope size={size * 0.45} className="text-[#16594A]" />
    </div>
  );
}

// ── Doctor Chat Widget ─────────────────────────────────────────────────────────

export function DoctorChatWidget({
  onClose, style, isOpen,
  conversations, activeDoctorName,
  onSelectDoctor, onSendMessage, onDoctorReply,
}: {
  onClose: () => void;
  style?: React.CSSProperties;
  isOpen: boolean;
  conversations: Record<string, Conversation>;
  activeDoctorName: string | undefined;
  onSelectDoctor: (name: string) => void;
  onSendMessage: (doctorName: string, text: string) => void;
  onDoctorReply: (doctorName: string, text: string) => void;
}) {
  const [input, setInput] = useState("");
  const [minimized, setMinimized] = useState(false);
  const [mobileView, setMobileView] = useState<"list" | "chat">("list");
  const replyIdxRef = useRef<Record<string, number>>({});
  const endRef = useRef<HTMLDivElement>(null);

  const convList = Object.values(conversations);
  const activeConv = activeDoctorName ? conversations[activeDoctorName] : undefined;

  // Scroll to bottom when messages change
  useEffect(() => {
    if (isOpen && !minimized) {
      endRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [activeConv?.msgs.length, isOpen, minimized]);

  // When a new doctor is selected (from profile), switch to chat view on mobile
  useEffect(() => {
    if (activeDoctorName) setMobileView("chat");
  }, [activeDoctorName]);

  const handleSend = () => {
    if (!input.trim() || !activeDoctorName) return;
    const text = input.trim();
    onSendMessage(activeDoctorName, text);
    setInput("");

    const doctor = activeDoctorName;
    const idx = replyIdxRef.current[doctor] ?? 0;
    replyIdxRef.current[doctor] = idx + 1;
    setTimeout(() => {
      onDoctorReply(doctor, AUTO_REPLIES[idx % AUTO_REPLIES.length]);
    }, 850);
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed z-50 flex flex-col bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden"
      style={{ width: 480, bottom: 88, ...style }}>

      {/* Global header */}
      <div className="flex items-center gap-3 px-4 py-3 bg-white border-b border-gray-100 shrink-0">
        {/* Mobile: back button when in chat view */}
        {mobileView === "chat" && (
          <button onClick={() => setMobileView("list")}
            className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-gray-100 text-gray-500 shrink-0 md:hidden">
            <ChevronLeft size={16} />
          </button>
        )}
        <div className="flex items-center gap-2 flex-1 min-w-0">
          {activeConv && mobileView === "chat" ? (
            <>
              <div className="relative shrink-0">
                <DoctorAvatar doctor={activeConv.doctor} size={30} />
                <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-green-400 rounded-full border-2 border-white" />
              </div>
              <div className="min-w-0">
                <div className="text-sm font-semibold text-gray-900 truncate leading-tight">{activeConv.doctor.name}</div>
                <div className="text-[10px] text-green-600 font-medium">{activeConv.doctor.specialty ?? "Đang hoạt động"}</div>
              </div>
            </>
          ) : (
            <>
              <MessageCircle size={16} className="text-[#16594A] shrink-0" />
              <span className="font-semibold text-gray-900 text-sm">Tin nhắn bác sĩ</span>
              {convList.length > 0 && (
                <span className="text-xs bg-[#16594A]/10 text-[#16594A] px-2 py-0.5 rounded-full font-medium">
                  {convList.length} cuộc hội thoại
                </span>
              )}
            </>
          )}
        </div>
        <div className="flex items-center gap-0.5 shrink-0">
          {activeConv && mobileView === "chat" && (
            <button title="Gọi điện" className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-green-50 hover:text-green-600 text-gray-400 transition-colors">
              <Phone size={14} />
            </button>
          )}
          <button onClick={() => setMinimized(o => !o)}
            className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-gray-100 text-gray-400">
            <Minus size={13} />
          </button>
          <button onClick={onClose}
            className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-red-50 hover:text-red-500 text-gray-400 transition-colors">
            <X size={13} />
          </button>
        </div>
      </div>

      {!minimized && (
        <div className="flex flex-1 overflow-hidden" style={{ height: 360 }}>

          {/* ── Conversation list (left panel) ── */}
          <div className="flex flex-col border-r border-gray-100 shrink-0 overflow-hidden"
            style={{ width: 168 }}>
            <div className="flex-1 overflow-y-auto">
              {convList.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full p-4 text-center">
                  <Stethoscope size={28} className="text-gray-300 mb-2" />
                  <p className="text-xs text-gray-400 leading-relaxed">Bấm "Nhắn tin" trong hồ sơ bác sĩ để bắt đầu</p>
                </div>
              ) : (
                convList.map(conv => {
                  const isActive = conv.doctor.name === activeDoctorName;
                  return (
                    <button
                      key={conv.doctor.name}
                      onClick={() => { onSelectDoctor(conv.doctor.name); setMobileView("chat"); }}
                      className="w-full flex items-start gap-2.5 px-3 py-2.5 text-left transition-colors border-b border-gray-50 last:border-b-0"
                      style={{ background: isActive ? "#16594A0D" : "white" }}>
                      <div className="relative shrink-0 mt-0.5">
                        <DoctorAvatar doctor={conv.doctor} size={36} />
                        <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-green-400 rounded-full border-2 border-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-xs font-semibold text-gray-900 truncate leading-tight">
                            {conv.doctor.name.replace(/^BS\.\s*/, "")}
                          </span>
                          {conv.unread > 0 && (
                            <span className="w-4 h-4 bg-[#C85A32] rounded-full flex items-center justify-center shrink-0">
                              <span className="text-[9px] text-white font-bold">{conv.unread}</span>
                            </span>
                          )}
                        </div>
                        <div className="text-[10px] text-gray-400 truncate mt-0.5">{conv.lastMsg}</div>
                        <div className="text-[10px] text-gray-300 mt-0.5">{conv.lastTime}</div>
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* ── Active chat (right panel) ── */}
          <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
            {!activeConv ? (
              <div className="flex flex-col items-center justify-center flex-1 p-6 text-center bg-gray-50">
                <div className="w-12 h-12 rounded-full bg-[#16594A]/10 flex items-center justify-center mb-3">
                  <MessageCircle size={22} className="text-[#16594A]" />
                </div>
                <p className="text-sm font-medium text-gray-700 mb-1">Chọn cuộc hội thoại</p>
                <p className="text-xs text-gray-400 leading-relaxed">
                  Chọn một bác sĩ từ danh sách bên trái để xem tin nhắn
                </p>
              </div>
            ) : (
              <>
                {/* Messages */}
                <div className="flex-1 overflow-y-auto px-3 py-3 space-y-3 bg-gray-50">
                  {activeConv.msgs.map((m, i) => {
                    const isUser = m.from === "user";
                    return (
                      <div key={i} className={`flex ${isUser ? "justify-end" : "justify-start"} gap-2`}>
                        {!isUser && <DoctorAvatar doctor={activeConv.doctor} size={28} />}
                        <div className="max-w-[80%]">
                          <div className={`rounded-2xl px-3 py-2 text-sm leading-relaxed ${
                            isUser
                              ? "bg-[#16594A] text-white rounded-tr-sm"
                              : "bg-white text-gray-800 border border-gray-100 shadow-sm rounded-tl-sm"
                          }`}>{m.text}</div>
                          <div className={`text-[10px] text-gray-400 mt-0.5 ${isUser ? "text-right" : ""}`}>{m.time}</div>
                        </div>
                      </div>
                    );
                  })}
                  <div ref={endRef} />
                </div>

                {/* Input */}
                <div className="px-3 py-2.5 border-t border-gray-100 bg-white shrink-0">
                  <form onSubmit={e => { e.preventDefault(); handleSend(); }} className="flex items-center gap-2">
                    <input
                      value={input}
                      onChange={e => setInput(e.target.value)}
                      placeholder={`Nhắn ${activeConv.doctor.name.split(" ").slice(-1)[0]}...`}
                      className="flex-1 text-sm bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-[#16594A]/20"
                    />
                    <button type="submit" disabled={!input.trim()}
                      className="w-8 h-8 flex items-center justify-center rounded-xl bg-[#16594A] text-white disabled:opacity-40 hover:bg-[#1E7D6A] shrink-0">
                      <Send size={14} />
                    </button>
                  </form>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ── Floating Action Buttons ────────────────────────────────────────────────────

export function FloatingChatButtons({
  onOpenBot, onOpenDoctor, botOpen, doctorOpen, unreadCount,
}: {
  onOpenBot: () => void; onOpenDoctor: () => void;
  botOpen: boolean; doctorOpen: boolean; unreadCount: number;
}) {
  return (
    <div className="fixed right-5 bottom-5 z-40 flex flex-col items-end gap-3">
      {/* AI chatbot */}
      <div className="flex items-center gap-2">
        {!botOpen && (
          <div className="bg-white text-gray-700 text-xs font-medium px-3 py-1.5 rounded-full shadow-md border border-gray-100 whitespace-nowrap">
            Trợ lý AI
          </div>
        )}
        <button onClick={onOpenBot} title="Trợ lý AI"
          className="w-14 h-14 rounded-full shadow-xl flex items-center justify-center transition-all hover:scale-105"
          style={{ background: botOpen ? "#0f4035" : "#16594A", boxShadow: botOpen ? `0 0 0 4px #16594A30` : undefined }}>
          <Bot size={24} className="text-white" />
        </button>
      </div>

      {/* Doctor chat */}
      <div className="flex items-center gap-2">
        {!doctorOpen && (
          <div className="bg-white text-gray-700 text-xs font-medium px-3 py-1.5 rounded-full shadow-md border border-gray-100 whitespace-nowrap">
            Chat Bác sĩ
          </div>
        )}
        <button onClick={onOpenDoctor} title="Chat với bác sĩ"
          className="w-14 h-14 rounded-full shadow-xl flex items-center justify-center transition-all hover:scale-105 relative"
          style={{ background: doctorOpen ? "#A84820" : "#C85A32", boxShadow: doctorOpen ? `0 0 0 4px #C85A3230` : undefined }}>
          <MessageCircle size={22} className="text-white" />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 min-w-[20px] h-5 bg-red-500 rounded-full border-2 border-white flex items-center justify-center shadow px-1">
              <span className="text-[9px] text-white font-bold">{unreadCount}</span>
            </span>
          )}
          {!doctorOpen && (
            <span className="absolute inset-0 rounded-full animate-ping opacity-20" style={{ background: "#C85A32" }} />
          )}
        </button>
      </div>
    </div>
  );
}
