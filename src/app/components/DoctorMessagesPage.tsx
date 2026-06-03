import { useState, useRef, useEffect } from "react";
import {
  ArrowLeft, Search, Phone, Video, Paperclip, Mic, MicOff,
  Send, Lock, Stethoscope, Loader2,
} from "lucide-react";

// ── Types ─────────────────────────────────────────────────────────────────────

export type ConvMsg = { from: "user" | "doctor"; text: string; time: string };

export interface DoctorConversation {
  doctor: {
    name: string;
    specialty: string;
    photo?: string;
    online?: boolean;
  };
  msgs: ConvMsg[];
  unread: number;
  lastMsg: string;
  lastTime: string;
}

// ── Voice phrases demo ──────────────────────────────────────────────────────

const VOICE_PHRASES = [
  "Bác sĩ ơi tôi vẫn còn đau bụng ạ",
  "Thuốc hết rồi bác sĩ có thể kê thêm không ạ",
  "Tôi muốn hỏi về kết quả xét nghiệm máu ạ",
  "Từ hôm qua tôi bị sốt nhẹ khoảng 37.8 độ ạ",
];

const AUTO_REPLIES = [
  "Anh/chị có thể mô tả thêm triệu chứng để tôi hỗ trợ tốt hơn nhé.",
  "Cảm ơn anh/chị đã chia sẻ. Tôi sẽ xem xét và phản hồi sớm.",
  "Nếu anh/chị có thắc mắc gì thêm, cứ nhắn cho tôi nhé!",
  "Tôi ghi nhận rồi. Anh/chị cần đặt lịch tái khám không?",
  "Anh/chị uống đủ nước và nghỉ ngơi nhé. Tôi sẽ theo dõi thêm.",
];

const nowStr = () => {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
};

// ── Doctor Avatar ──────────────────────────────────────────────────────────────

function DoctorAvatar({ photo, name, size = 40 }: { photo?: string; name: string; size?: number }) {
  if (photo) {
    return (
      <img
        src={`https://images.unsplash.com/${photo}?auto=format&fit=crop&w=100&q=80`}
        alt={name}
        className="rounded-full object-cover border border-gray-100 shrink-0"
        style={{ width: size, height: size }}
      />
    );
  }
  const initials = name.replace(/^BS\.\s*/, "").split(" ").slice(-2).map(w => w[0]).join("").toUpperCase();
  return (
    <div
      className="rounded-full bg-[#16594A]/12 flex items-center justify-center shrink-0 text-[#16594A] font-semibold"
      style={{ width: size, height: size, fontSize: size * 0.32 }}
    >
      {initials || <Stethoscope size={size * 0.42} />}
    </div>
  );
}

// ── Typing Indicator ────────────────────────────────────────────────────────

function TypingIndicator() {
  return (
    <div className="flex items-end gap-2.5">
      <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center shrink-0">
        <Stethoscope size={14} className="text-gray-500" />
      </div>
      <div className="bg-white rounded-2xl rounded-bl-sm px-4 py-3 shadow-sm border border-gray-100">
        <div className="flex items-center gap-1 h-4">
          {[0, 1, 2].map(i => (
            <span
              key={i}
              className="w-2 h-2 rounded-full bg-gray-400 inline-block"
              style={{ animation: `bounce 1.2s ease-in-out ${i * 0.2}s infinite` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Main Component ─────────────────────────────────────────────────────────────

export function DoctorMessagesPage({
  onBack,
  conversations,
  activeDoctorName,
  onSelectDoctor,
  onSendMessage,
  onDoctorReply,
}: {
  onBack: () => void;
  conversations: Record<string, DoctorConversation>;
  activeDoctorName: string | undefined;
  onSelectDoctor: (name: string) => void;
  onSendMessage: (doctorName: string, text: string) => void;
  onDoctorReply: (doctorName: string, text: string) => void;
}) {
  const [input, setInput] = useState("");
  const [searchQ, setSearchQ] = useState("");
  const [voiceState, setVoiceState] = useState<"idle" | "listening" | "processing">("idle");
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const replyIdxRef = useRef<Record<string, number>>({});
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const phraseIdx = useRef(0);

  const convList = Object.values(conversations);
  const activeConv = activeDoctorName ? conversations[activeDoctorName] : undefined;

  const filteredConvs = searchQ.trim()
    ? convList.filter(c =>
        c.doctor.name.toLowerCase().includes(searchQ.toLowerCase()) ||
        c.doctor.specialty.toLowerCase().includes(searchQ.toLowerCase())
      )
    : convList;

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeConv?.msgs.length, typing]);

  // Clean up timers
  useEffect(() => () => {
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);

  const typeText = (text: string) => {
    let i = 0;
    setInput("");
    const tick = () => {
      i++;
      setInput(text.slice(0, i));
      if (i < text.length) timerRef.current = setTimeout(tick, 38);
      else setVoiceState("idle");
    };
    timerRef.current = setTimeout(tick, 38);
  };

  const runVoiceDemo = () => {
    setVoiceState("listening");
    timerRef.current = setTimeout(() => {
      setVoiceState("processing");
      timerRef.current = setTimeout(() => {
        const phrase = VOICE_PHRASES[phraseIdx.current % VOICE_PHRASES.length];
        phraseIdx.current++;
        typeText(phrase);
      }, 500);
    }, 1800);
  };

  const toggleVoice = () => {
    if (voiceState !== "idle") {
      if (timerRef.current) clearTimeout(timerRef.current);
      setVoiceState("idle");
      return;
    }
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SR) { runVoiceDemo(); return; }
    const recog = new SR();
    recog.lang = "vi-VN";
    recog.interimResults = true;
    let got = false;
    recog.onstart = () => setVoiceState("listening");
    recog.onresult = (e: any) => {
      got = true;
      let fin = "", int = "";
      for (let j = 0; j < e.results.length; j++) {
        if (e.results[j].isFinal) fin += e.results[j][0].transcript;
        else int += e.results[j][0].transcript;
      }
      setInput(fin || int);
    };
    recog.onspeechend = () => setVoiceState("processing");
    recog.onend = () => { if (!got) runVoiceDemo(); else setVoiceState("idle"); };
    recog.onerror = () => { if (!got) runVoiceDemo(); };
    try { recog.start(); } catch { runVoiceDemo(); }
  };

  const handleSend = () => {
    if (!input.trim() || !activeDoctorName) return;
    const text = input.trim();
    onSendMessage(activeDoctorName, text);
    setInput("");
    inputRef.current?.focus();

    const doctor = activeDoctorName;
    const idx = replyIdxRef.current[doctor] ?? 0;
    replyIdxRef.current[doctor] = idx + 1;
    setTyping(true);
    timerRef.current = setTimeout(() => {
      setTyping(false);
      onDoctorReply(doctor, AUTO_REPLIES[idx % AUTO_REPLIES.length]);
    }, 1200);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex h-screen bg-white overflow-hidden">
      <style>{`
        @keyframes bounce {
          0%, 60%, 100% { transform: translateY(0); }
          30% { transform: translateY(-6px); }
        }
      `}</style>

      {/* ── Left Sidebar ── */}
      <div className="w-56 flex flex-col bg-white border-r border-gray-100 shrink-0">
        {/* Sidebar header */}
        <div className="px-4 py-4 border-b border-gray-100">
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 text-[#16594A] hover:text-[#1E7D6A] transition-colors mb-3 group"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-0.5 transition-transform" />
            <span className="text-sm font-semibold">Hội thoại</span>
          </button>
          <div className="relative">
            <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            <input
              value={searchQ}
              onChange={e => setSearchQ(e.target.value)}
              placeholder="Tìm kiếm bác sĩ..."
              className="w-full pl-8 pr-3 py-2 bg-gray-50 rounded-xl text-xs outline-none focus:ring-2 focus:ring-[#16594A]/20 border border-gray-100"
            />
          </div>
        </div>

        {/* Conversation list */}
        <div className="flex-1 overflow-y-auto">
          {filteredConvs.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-32 px-4 text-center">
              <Stethoscope size={24} className="text-gray-200 mb-2" />
              <p className="text-xs text-gray-400">Không tìm thấy bác sĩ</p>
            </div>
          ) : (
            filteredConvs.map(conv => {
              const isActive = conv.doctor.name === activeDoctorName;
              return (
                <button
                  key={conv.doctor.name}
                  onClick={() => onSelectDoctor(conv.doctor.name)}
                  className="w-full flex items-start gap-2.5 px-3 py-3 text-left transition-colors border-b border-gray-50 last:border-b-0"
                  style={{ background: isActive ? "rgba(22,89,74,0.06)" : "white" }}
                >
                  <div className="relative shrink-0 mt-0.5">
                    <DoctorAvatar photo={conv.doctor.photo} name={conv.doctor.name} size={38} />
                    {conv.doctor.online !== false && (
                      <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-green-400 rounded-full border-2 border-white" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xs font-semibold text-gray-900 truncate leading-tight">
                        {conv.doctor.name.replace(/^BS\.\s*/, "BS. ")}
                      </span>
                      <span className="text-[10px] text-gray-400 shrink-0">{conv.lastTime}</span>
                    </div>
                    <div className="text-[10px] text-[#16594A] font-medium mt-0.5 truncate">{conv.doctor.specialty}</div>
                    <div className="flex items-center justify-between gap-1 mt-0.5">
                      <span className="text-[10px] text-gray-400 truncate leading-relaxed">{conv.lastMsg}</span>
                      {conv.unread > 0 && (
                        <span className="min-w-[16px] h-4 bg-[#C85A32] rounded-full flex items-center justify-center shrink-0 px-0.5">
                          <span className="text-[9px] text-white font-bold">{conv.unread}</span>
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* ── Main Chat Panel ── */}
      <div className="flex-1 flex flex-col min-w-0 bg-[#F0F2F5]">
        {!activeConv ? (
          /* Empty state */
          <div className="flex flex-col items-center justify-center h-full gap-4">
            <div className="w-16 h-16 rounded-full bg-[#16594A]/10 flex items-center justify-center">
              <Stethoscope size={28} className="text-[#16594A]" />
            </div>
            <div className="text-center">
              <p className="font-semibold text-gray-700 mb-1">Chọn cuộc hội thoại</p>
              <p className="text-sm text-gray-400">Chọn một bác sĩ bên trái để xem lịch sử trao đổi</p>
            </div>
          </div>
        ) : (
          <>
            {/* ── Chat top bar ── */}
            <div className="flex items-center gap-3 px-5 py-3 bg-white border-b border-gray-100 shrink-0">
              <div className="relative shrink-0">
                <DoctorAvatar photo={activeConv.doctor.photo} name={activeConv.doctor.name} size={40} />
                <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-400 rounded-full border-2 border-white" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-gray-900 text-sm">{activeConv.doctor.name}</div>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                  <span className="text-[11px] text-green-600 font-medium">Đang trực tuyến</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  title="Gọi điện thoại"
                  className="w-9 h-9 flex items-center justify-center rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors"
                >
                  <Phone size={16} />
                </button>
                <button
                  title="Gọi video"
                  className="w-9 h-9 flex items-center justify-center rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors"
                >
                  <Video size={16} />
                </button>
                <button className="flex items-center gap-1.5 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl text-xs font-semibold transition-colors">
                  <span className="w-1.5 h-1.5 rounded-full bg-white/70" />
                  Kết thúc tư vấn
                </button>
              </div>
            </div>

            {/* ── Messages area ── */}
            <div className="flex-1 overflow-y-auto px-5 py-5 space-y-4">
              {/* Date separator */}
              <div className="flex items-center gap-3">
                <div className="flex-1 h-px bg-gray-200" />
                <span className="text-[11px] text-gray-400 font-medium whitespace-nowrap">
                  Hôm nay, {activeConv.msgs[0]?.time ?? "10:00"} AM
                </span>
                <div className="flex-1 h-px bg-gray-200" />
              </div>

              {activeConv.msgs.map((msg, i) => (
                <div
                  key={i}
                  className={`flex items-end gap-2.5 ${msg.from === "user" ? "flex-row-reverse" : ""}`}
                >
                  {msg.from === "doctor" && (
                    <DoctorAvatar photo={activeConv.doctor.photo} name={activeConv.doctor.name} size={32} />
                  )}
                  <div className={`max-w-[65%] flex flex-col ${msg.from === "user" ? "items-end" : "items-start"}`}>
                    <div
                      className={`px-4 py-2.5 text-sm leading-relaxed shadow-sm ${
                        msg.from === "user"
                          ? "bg-[#1A73E8] text-white rounded-2xl rounded-br-sm"
                          : "bg-white text-gray-800 rounded-2xl rounded-bl-sm border border-gray-100"
                      }`}
                    >
                      {msg.text}
                    </div>
                    <span className="text-[10px] text-gray-400 mt-1 px-1">{msg.time}</span>
                  </div>
                </div>
              ))}

              {typing && <TypingIndicator />}
              <div ref={endRef} />
            </div>

            {/* ── Input area ── */}
            <div className="bg-white border-t border-gray-100 shrink-0">
              <div className="flex items-end gap-2.5 px-4 py-3">
                <button
                  title="Đính kèm file"
                  className="w-9 h-9 flex items-center justify-center rounded-xl hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors shrink-0"
                >
                  <Paperclip size={18} />
                </button>
                <button
                  title={voiceState === "listening" ? "Dừng ghi âm" : "Nhập bằng giọng nói"}
                  onClick={toggleVoice}
                  className="w-9 h-9 flex items-center justify-center rounded-xl transition-all shrink-0 relative overflow-hidden"
                  style={{
                    background: voiceState === "listening" ? "#EF4444" : voiceState === "processing" ? "#9CA3AF" : "transparent",
                    color: voiceState !== "idle" ? "white" : "#9CA3AF",
                  }}
                >
                  {voiceState === "processing"
                    ? <Loader2 size={16} className="animate-spin" />
                    : voiceState === "listening"
                      ? <MicOff size={16} />
                      : <Mic size={16} />}
                  {voiceState === "listening" && (
                    <span className="absolute inset-0 rounded-xl animate-ping opacity-25 bg-red-500" />
                  )}
                </button>
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Nhập tin nhắn..."
                  rows={1}
                  className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#1A73E8]/20 focus:border-[#1A73E8]/40 resize-none transition-all leading-relaxed"
                  style={{ maxHeight: 120, overflowY: "auto" }}
                  onInput={e => {
                    const el = e.currentTarget;
                    el.style.height = "auto";
                    el.style.height = `${Math.min(el.scrollHeight, 120)}px`;
                  }}
                />
                <button
                  onClick={handleSend}
                  disabled={!input.trim()}
                  title="Gửi"
                  className="w-10 h-10 flex items-center justify-center rounded-xl bg-[#1A73E8] text-white disabled:opacity-40 hover:bg-[#1557B0] transition-all shrink-0 shadow-sm"
                >
                  <Send size={16} />
                </button>
              </div>
              <div className="flex items-center justify-between px-5 pb-2.5 text-[10px] text-gray-400">
                <span>Bấm Enter để gửi, Shift + Enter để xuống dòng.</span>
                <button className="flex items-center gap-1 hover:text-gray-600 transition-colors">
                  <Lock size={9} />
                  Mã hóa đầu cuối
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
