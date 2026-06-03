import { useState, useRef, useEffect } from "react";
import { motion } from "motion/react";
import {
  X, Minus, Bot, Stethoscope,
  Phone, Video, PhoneOff, MessageCircle, ChevronLeft,
  Mic, MicOff, Loader2, RotateCcw, Lock, AlertTriangle,
  SendHorizontal, Send,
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

// ── Voice demo phrases (fallback when mic unavailable) ────────────────────────
const VOICE_PHRASES = [
  "Tôi bị đau đầu và sổ mũi từ hôm qua ạ",
  "Bác sĩ ơi thuốc của tôi đã hết, cần kê đơn lại",
  "Cho tôi hỏi về kết quả xét nghiệm máu gần nhất",
  "Từ sáng đến giờ tôi bị đau bụng và buồn nôn",
  "Tôi muốn đặt lịch tái khám vào tuần tới ạ",
  "Thuốc bác sĩ kê có tác dụng phụ gì không ạ?",
  "Tôi bị dị ứng với penicillin bác sĩ nhé",
  "Huyết áp của tôi gần đây hay cao bác sĩ ơi",
];

// ── Auto-reply pool ────────────────────────────────────────────────────────────

const AUTO_REPLIES = [
  "Anh/chị có thể mô tả thêm triệu chứng để tôi hỗ trợ tốt hơn nhé.",
  "Cảm ơn anh/chị đã chia sẻ. Tôi sẽ xem xét và tư vấn chi tiết hơn trong buổi khám.",
  "Nếu anh/chị có thắc mắc gì thêm, cứ nhắn cho tôi nhé!",
  "Tôi ghi nhận rồi. Anh/chị có thể đặt lịch tái khám nếu cần theo dõi tiếp.",
];

// ── AI Chatbot Widget ──────────────────────────────────────────────────────────

type BotMsg = { from: "bot" | "user"; text: string; options?: string[]; isWarning?: boolean };

const SYMPTOM_OPTS = [
  { icon: "🌡️", label: "Sốt / Ớn lạnh" },
  { icon: "🧠", label: "Đau đầu / Chóng mặt" },
  { icon: "🤧", label: "Ho / Sổ mũi" },
  { icon: "🤢", label: "Đau bụng" },
  { icon: "💔", label: "Đau ngực / Khó thở" },
  { icon: "😴", label: "Mệt mỏi" },
  { icon: "❓", label: "Vấn đề khác", full: true },
];

const INIT_MSGS: BotMsg[] = [
  { from: "bot", text: "Xin chào! Tôi là trợ lý sức khỏe MedCare. 👋" },
  { from: "bot", text: "Tôi có thể hỗ trợ khảo sát triệu chứng ban đầu, nhưng không thay thế bác sĩ. Thông tin của bạn được bảo mật hoàn toàn." },
  { from: "bot", text: "Hôm nay bạn đang gặp vấn đề gì?",
    options: ["Sốt / Ớn lạnh","Đau đầu / Chóng mặt","Ho / Sổ mũi","Đau bụng","Đau ngực / Khó thở","Mệt mỏi","Vấn đề khác"] },
];

export function ChatbotWidget({
  onClose,
  onOpenBooking,
  style,
}: {
  onClose: () => void;
  onOpenBooking?: (draft: { clinic: string; specialty: string; slot: string }) => void;
  style?: React.CSSProperties;
}) {
  const [step, setStep] = useState(0);
  const [msgs, setMsgs] = useState<BotMsg[]>(INIT_MSGS);
  const [symptom, setSymptom] = useState("");
  const [input, setInput] = useState("");
  const [minimized, setMinimized] = useState(false);
  const [bookingDraft, setBookingDraft] = useState({ clinic: "", specialty: "", slot: "" });
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs]);

  const pushMsg = (msg: BotMsg) => setMsgs(prev => {
    const updated = [...prev];
    if (updated.length > 0 && updated[updated.length - 1].options)
      updated[updated.length - 1] = { ...updated[updated.length - 1], options: undefined };
    return [...updated, msg];
  });

  const reset = () => { setMsgs(INIT_MSGS); setStep(0); setSymptom(""); setInput(""); setBookingDraft({ clinic: "", specialty: "", slot: "" }); };

  const startBookingFlow = (urgent = false) => {
    pushMsg({
      from: "bot",
      text: urgent
        ? "Tôi sẽ ưu tiên lịch khám sớm nhất trong hôm nay. Bạn muốn đến cơ sở nào?"
        : "Được rồi — tôi sẽ giúp bạn giữ chỗ khám nhanh. Bạn muốn đến cơ sở nào?",
      options: ["MedCare Hoàn Kiếm", "MedCare Cầu Giấy", "MedCare Hai Bà Trưng", "MedCare Long Biên"],
    });
    setBookingDraft({ clinic: "", specialty: "", slot: "" });
    setStep(40);
  };

  const handleOption = (opt: string) => {
    setMsgs(prev => {
      const updated = [...prev];
      if (updated[updated.length - 1].options)
        updated[updated.length - 1] = { ...updated[updated.length - 1], options: undefined };
      return [...updated, { from: "user", text: opt }];
    });
    setTimeout(() => {
      if ((step === 0 || step >= 3) && (opt.includes("Đặt lịch") || opt.includes("Mở form"))) {
        if (step === 43 && opt.includes("Mở form")) {
          onOpenBooking?.(bookingDraft);
          onClose();
          return;
        }
        startBookingFlow(opt.includes("khẩn"));
        return;
      }

      if (step === 0) {
        setSymptom(opt);
        if (opt.includes("Vấn đề khác")) {
          pushMsg({ from: "bot", text: "Không sao, tôi sẵn sàng lắng nghe bạn! 😊" });
          setTimeout(() => pushMsg({
            from: "bot",
            text: "Bạn có thể chia sẻ thêm về vấn đề sức khỏe bạn đang gặp phải không? Ví dụ: triệu chứng cụ thể, vị trí đau, hay điều gì khiến bạn lo lắng?",
          }), 500);
          setTimeout(() => pushMsg({
            from: "bot",
            text: "Gần đây bạn có cảm thấy mệt mỏi, stress, hoặc có thay đổi nào trong sinh hoạt hàng ngày không?",
            options: ["Có, tôi khá mệt dạo này", "Stress công việc nhiều", "Vấn đề giấc ngủ", "Không, tôi ổn về mặt đó", "Để tôi mô tả chi tiết hơn"],
          }), 1100);
          setStep(1);
        } else {
          const dangerous = opt.includes("Đau ngực") || opt.includes("Khó thở");
          if (dangerous) {
            pushMsg({ from: "bot", text: "⚠️ CẢNH BÁO: Đau ngực và khó thở có thể là dấu hiệu nguy hiểm như nhồi máu cơ tim. Nếu triệu chứng nghiêm trọng — hãy gọi 115 NGAY!", isWarning: true });
            setTimeout(() => pushMsg({ from: "bot", text: "Triệu chứng xuất hiện từ bao lâu?", options: ["Vừa mới hôm nay","1–3 ngày","4–7 ngày","Hơn 1 tuần"] }), 600);
          } else {
            pushMsg({ from: "bot", text: "Triệu chứng này xuất hiện từ bao lâu rồi?", options: ["Vừa mới hôm nay","1–3 ngày","4–7 ngày","Hơn 1 tuần"] });
          }
          setStep(1);
        }
      } else if (step === 1) {
        if (symptom.includes("Vấn đề khác")) {
          const empathy =
            opt.includes("mệt") ? "Mệt mỏi kéo dài không nên xem thường nhé —" :
            opt.includes("Stress") ? "Stress kéo dài ảnh hưởng nhiều đến sức khỏe thể chất đó —" :
            opt.includes("giấc ngủ") ? "Rối loạn giấc ngủ thực sự ảnh hưởng rất nhiều đến cơ thể —" :
            opt.includes("chi tiết") ? "Cảm ơn bạn muốn chia sẻ thêm!" :
            "Nghe vậy tôi yên tâm hơn một chút rồi —";
          pushMsg({ from: "bot", text: `${empathy} để tôi hỗ trợ tốt hơn, bạn đang gặp khó chịu ở vùng nào trên cơ thể không?`, options: ["Đầu / Cổ", "Ngực / Tim", "Bụng / Tiêu hóa", "Cơ / Xương khớp", "Da / Dị ứng", "Tâm lý / Tinh thần", "Không đau, chỉ lo lắng chung"] });
          setStep(2);
        } else {
          pushMsg({ from: "bot", text: "Mức độ khó chịu hiện tại?", options: ["Nhẹ — vẫn sinh hoạt được","Vừa — có ảnh hưởng sinh hoạt","Nặng — khó chịu nhiều","Rất nặng — cần trợ giúp ngay"] });
          setStep(2);
        }
      } else if (step === 2) {
        if (symptom.includes("Vấn đề khác")) {
          const isPsy = opt.includes("Tâm lý") || opt.includes("Tinh thần");
          const isGeneral = opt.includes("lo lắng chung");
          if (isPsy) {
            pushMsg({ from: "bot", text: "Sức khỏe tâm lý cũng quan trọng không kém sức khỏe thể chất. Bạn không cần ngại khi chia sẻ điều này. 💙" });
            setTimeout(() => pushMsg({
              from: "bot",
              text: "Tôi có thể kết nối bạn với chuyên gia tâm lý hoặc bác sĩ có thể lắng nghe và hỗ trợ bạn thêm. Bạn muốn làm gì?",
              options: ["Đặt lịch gặp chuyên gia tâm lý", "Tư vấn bác sĩ (150K)", "Cho tôi vài lời khuyên trước"],
            }), 700);
          } else if (isGeneral) {
            pushMsg({ from: "bot", text: "Lo lắng về sức khỏe là hoàn toàn bình thường! Khám tổng quát định kỳ là cách tốt nhất để bạn yên tâm. 😊" });
            setTimeout(() => pushMsg({
              from: "bot",
              text: "Bạn đã khám tổng quát gần đây chưa? Tôi có thể giúp bạn đặt lịch hoặc giải đáp thêm câu hỏi.",
              options: ["Đặt lịch khám tổng quát", "Hỏi thêm về gói khám", "Tôi vừa khám rồi"],
            }), 700);
          } else {
            pushMsg({ from: "bot", text: `Cảm ơn bạn đã cho tôi biết. Vùng ${opt.toLowerCase()} có thể liên quan đến nhiều nguyên nhân khác nhau.` });
            setTimeout(() => pushMsg({
              from: "bot",
              text: "Để đánh giá chính xác hơn, tôi khuyên bạn nên gặp bác sĩ. Tôi có thể hỗ trợ gì cho bạn?",
              options: ["Đặt lịch khám", "Tư vấn bác sĩ (150K)", "Lời khuyên chăm sóc"],
            }), 700);
          }
        } else {
          const severe = opt.includes("Rất nặng");
          if (severe) {
            pushMsg({ from: "bot", text: "⚠️ Mức độ này cần thăm khám sớm trong hôm nay. Bạn không nên trì hoãn.", isWarning: true });
            setTimeout(() => pushMsg({ from: "bot", text: "Tôi có thể giúp gì cho bạn ngay bây giờ?", options: ["Đặt lịch khám khẩn","Tư vấn bác sĩ (150K)","Tôi cần suy nghĩ thêm"] }), 600);
          } else {
            pushMsg({ from: "bot", text: `Dựa trên triệu chứng "${symptom || opt}", tình trạng của bạn có thể cần theo dõi thêm. Uống đủ nước, nghỉ ngơi và quan sát 24–48 giờ.` });
            setTimeout(() => pushMsg({ from: "bot", text: "Nếu không cải thiện, nên gặp bác sĩ. Tôi có thể giúp gì thêm?", options: ["Đặt lịch khám","Tư vấn bác sĩ (150K)","Lời khuyên chăm sóc"] }), 600);
          }
        }
        setStep(3);
      } else if (step === 3) {
        if (opt.includes("Tư vấn bác sĩ")) {
          pushMsg({
            from: "bot",
            text: "Bác sĩ sẽ xem lại triệu chứng và tư vấn cá nhân hóa trong 30 phút. Phí: 150.000đ/lần. Thông tin đã được bảo mật.",
            options: ["Xác nhận — Tư vấn ngay", "Đặt lịch khám thay thế", "Thôi để sau"],
          });
          setStep(4);
        } else if (opt.includes("Lời khuyên")) {
          pushMsg({ from: "bot", text: "Một số lời khuyên: nghỉ ngơi đầy đủ, uống nhiều nước ấm, tránh thức khuya và thực phẩm kích thích. Nếu sốt trên 38.5°C kéo dài — hãy đến khám nhé." });
          setTimeout(() => pushMsg({ from: "bot", text: "Cần thêm hỗ trợ gì không?", options: ["Đặt lịch đề phòng","Kết thúc tư vấn"] }), 600);
          setStep(4);
        } else {
          pushMsg({ from: "bot", text: "Cảm ơn bạn đã tin tưởng MedCare! Chúc bạn mau khỏe! 💚" });
          setStep(5);
        }
      } else if (step === 40) {
        const clinicName = opt.replace("MedCare ", "Cơ sở ");
        setBookingDraft(prev => ({ ...prev, clinic: clinicName }));
        pushMsg({
          from: "bot",
          text: `Đã chọn ${opt}. Bạn muốn khám chuyên khoa nào? Nếu chưa chắc, hãy chọn "Để MedCare gợi ý".`,
          options: ["Nội khoa tổng quát","Tim mạch","Nhi khoa","Răng Hàm Mặt","Sản phụ khoa","Để MedCare gợi ý"],
        });
        setStep(41);
      } else if (step === 41) {
        const guessed = opt.includes("gợi ý")
          ? (symptom.includes("Đau ngực") || symptom.includes("Khó thở") ? "Tim mạch"
            : symptom.includes("Nhi") ? "Nhi khoa"
            : "Nội khoa tổng quát")
          : opt;
        setBookingDraft(prev => ({ ...prev, specialty: guessed }));
        pushMsg({
          from: "bot",
          text: `Tốt, chuyên khoa ${guessed}. Tôi tìm thấy 3 khung giờ còn trống gần nhất:`,
          options: ["Hôm nay · 16:30","Ngày mai · 09:00","Ngày mai · 14:30","Chọn ngày khác"],
        });
        setStep(42);
      } else if (step === 42) {
        if (opt.includes("Chọn ngày khác")) {
          pushMsg({
            from: "bot",
            text: "Bạn có thể chọn ngày/giờ chính xác ở form đặt lịch. Tôi sẽ chuyển sẵn cơ sở và chuyên khoa đã chọn.",
            options: ["Mở form đặt lịch","Đổi cơ sở","Kết thúc"],
          });
          setStep(43);
          return;
        }
        setBookingDraft(prev => ({ ...prev, slot: opt }));
        pushMsg({
          from: "bot",
          text: `Tôi đã tạm giữ lịch ${opt}. Bước cuối: mở form đặt lịch để nhập họ tên và số điện thoại. MedCare sẽ xác nhận qua SMS trong 15 phút.`,
          options: ["Mở form đặt lịch","Đổi giờ khác","Đổi cơ sở"],
        });
        setStep(43);
      } else if (step === 43) {
        if (opt.includes("Mở form")) {
          onOpenBooking?.(bookingDraft);
          onClose();
        } else if (opt.includes("Đổi giờ")) {
          pushMsg({
            from: "bot",
            text: "Bạn muốn đổi sang khung giờ nào?",
            options: ["Hôm nay · 17:30","Ngày mai · 09:00","Ngày mai · 14:30","Chọn ngày khác"],
          });
          setStep(42);
        } else if (opt.includes("Đổi cơ sở")) {
          startBookingFlow();
        } else {
          pushMsg({ from: "bot", text: "Cảm ơn bạn đã tin tưởng MedCare! Khi cần đặt lịch, bạn có thể quay lại bất cứ lúc nào. 💚" });
          setStep(5);
        }
      } else {
        pushMsg({ from: "bot", text: "Cảm ơn bạn đã tin tưởng MedCare! Lịch sử tư vấn đã được lưu lại. Chúc bạn mau khỏe! 💚" });
        setStep(5);
      }
    }, 300);
  };

  const handleSend = () => {
    const text = input.trim();
    if (!text) return;
    setInput("");
    handleOption(text);
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 32, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 32, scale: 0.96 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      className="fixed bottom-6 right-6 z-50 bg-card rounded-3xl shadow-2xl overflow-hidden border border-border flex flex-col"
      style={{ width: 440, height: minimized ? "auto" : step === 0 ? "auto" : 600, ...style }}
    >
      {/* ── Header ── */}
      <div className="bg-primary px-5 py-4 flex items-center gap-3 shrink-0">
        <div className="relative w-10 h-10 bg-white/20 rounded-full flex items-center justify-center shrink-0">
          <MessageCircle className="w-5 h-5 text-white" />
          <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-green-400 rounded-full border-2 border-primary" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-white font-semibold text-sm">Trợ lý MedCare</div>
          <div className="text-white/70 text-xs">Hỗ trợ khảo sát triệu chứng · Miễn phí</div>
        </div>
        <div className="flex items-center gap-1.5">
          {step > 0 && !minimized && (
            <button onClick={reset} title="Bắt đầu lại"
              className="w-8 h-8 flex items-center justify-center rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-all">
              <RotateCcw className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={() => setMinimized(m => !m)}
            title={minimized ? "Mở rộng" : "Thu nhỏ"}
            className="w-8 h-8 flex items-center justify-center rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-all"
          >
            {minimized
              ? <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="18 15 12 9 6 15"/></svg>
              : <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
            }
          </button>
          <button onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-all">
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {!minimized && step === 0 ? (
        /* ── Bước 0: Chọn triệu chứng ── */
        <div className="flex flex-col">
          <div className="px-5 pt-5 pb-3">
            <div className="flex gap-3">
              <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                <MessageCircle className="w-4 h-4 text-primary" />
              </div>
              <div className="bg-secondary rounded-2xl rounded-tl-sm px-4 py-3 text-sm text-foreground leading-relaxed flex-1">
                Xin chào! Hôm nay bạn đang gặp vấn đề gì? Chọn triệu chứng hoặc gõ mô tả bên dưới để tôi hỗ trợ.
              </div>
            </div>
          </div>

          <div className="px-4 pb-2 grid grid-cols-2 gap-2">
            {SYMPTOM_OPTS.map(opt => (
              <button
                key={opt.label}
                onClick={() => handleOption(opt.label)}
                className={`flex items-center gap-3 text-left px-4 py-3.5 rounded-2xl border border-border transition-all hover:-translate-y-0.5 hover:shadow-md active:scale-[0.98] group${opt.full ? " col-span-2" : ""}`}
                style={{ background: "var(--secondary)" }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLButtonElement).style.background = "color-mix(in srgb, var(--primary) 8%, var(--secondary))";
                  (e.currentTarget as HTMLButtonElement).style.borderColor = "color-mix(in srgb, var(--primary) 40%, transparent)";
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLButtonElement).style.background = "var(--secondary)";
                  (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--border)";
                }}
              >
                <span className="text-2xl leading-none shrink-0">{opt.icon}</span>
                <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">{opt.label}</span>
              </button>
            ))}
          </div>

          <div className="px-4 pb-4 pt-2">
            <form
              onSubmit={e => { e.preventDefault(); if (input.trim()) { handleOption(input.trim()); setInput(""); } }}
              className="flex items-center gap-2 bg-muted rounded-2xl px-4 py-2 border border-border focus-within:border-primary/40 transition-colors"
            >
              <input
                ref={inputRef}
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="Hoặc mô tả triệu chứng của bạn..."
                className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground/60"
              />
              <button type="submit" disabled={!input.trim()}
                className="w-8 h-8 flex items-center justify-center rounded-xl bg-primary text-white disabled:opacity-30 hover:bg-primary/90 transition-all shrink-0">
                <SendHorizontal className="w-3.5 h-3.5" />
              </button>
            </form>
            <div className="flex items-center justify-center gap-1.5 mt-3 text-xs text-muted-foreground">
              <Lock className="w-3 h-3" /> Bảo mật · Không chẩn đoán bệnh · Cấp cứu: 115
            </div>
          </div>
        </div>
      ) : minimized ? null : (
        /* ── Bước 1+: Cuộc trò chuyện ── */
        <>
          <div className="bg-amber-50 border-b border-amber-100 px-4 py-2.5 flex gap-2 shrink-0">
            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <p className="text-xs text-amber-800">Chatbot hỗ trợ khảo sát ban đầu, <strong>không thay thế bác sĩ</strong>. Cấp cứu: gọi 115</p>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {msgs.map((m, i) => (
              <div key={i}>
                {m.from === "bot" ? (
                  <div className="flex gap-2.5">
                    <div className="w-7 h-7 bg-primary/10 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                      <MessageCircle className="w-3.5 h-3.5 text-primary" />
                    </div>
                    <div className="flex flex-col gap-1.5 flex-1">
                      {m.isWarning ? (
                        <div className="bg-red-50 border border-red-200 rounded-2xl rounded-tl-sm px-4 py-3 text-sm text-red-800 font-medium">
                          {m.text}
                        </div>
                      ) : (
                        <div className="bg-secondary rounded-2xl rounded-tl-sm px-4 py-3 text-sm text-foreground leading-relaxed max-w-xs">
                          {m.text}
                        </div>
                      )}
                      {m.options && (
                        <div className="flex flex-wrap gap-2 mt-1">
                          {m.options.map(o => (
                            <button key={o} onClick={() => handleOption(o)}
                              className="bg-secondary text-primary text-xs px-3.5 py-2 rounded-full font-medium border border-primary/20 hover:bg-primary/10 transition-colors text-left">
                              {o}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="flex justify-end">
                    <div className="bg-primary text-white rounded-2xl rounded-tr-sm px-4 py-3 text-sm max-w-xs leading-relaxed">
                      {m.text}
                    </div>
                  </div>
                )}
              </div>
            ))}
            <div ref={endRef} />
          </div>

          <div className="border-t border-border px-4 py-3 shrink-0 space-y-2.5">
            <form onSubmit={e => { e.preventDefault(); handleSend(); }} className="flex items-center gap-2">
              <input
                ref={inputRef}
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="Nhập tin nhắn của bạn..."
                disabled={step >= 4}
                className="flex-1 bg-muted rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/30 placeholder:text-muted-foreground/60 disabled:opacity-50 transition-all border border-transparent focus:border-primary/20"
              />
              <button type="submit" disabled={!input.trim() || step >= 4}
                className="w-9 h-9 flex items-center justify-center rounded-xl bg-primary text-white hover:bg-primary/90 disabled:opacity-40 transition-all shrink-0">
                <SendHorizontal className="w-4 h-4" />
              </button>
            </form>
            <div className="flex items-center justify-center gap-1 text-xs text-muted-foreground">
              <Lock className="w-3 h-3" /> Thông tin được mã hóa và bảo mật
            </div>
          </div>
        </>
      )}
    </motion.div>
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

  // ── Voice input ──
  const [voiceState, setVoiceState] = useState<"idle" | "listening" | "processing">("idle");
  const recognRef   = useRef<any>(null);
  const timerRef    = useRef<ReturnType<typeof setTimeout> | null>(null);
  const phraseIdx   = useRef(0);

  useEffect(() => () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    recognRef.current?.abort?.();
  }, []);

  // Animate text character-by-character (simulates real-time transcription)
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

  // Fallback demo: always works regardless of mic permissions / iframe sandbox
  const runDemo = () => {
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

  const startVoice = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SR) { runDemo(); return; }

    const recog = new SR();
    recog.lang = "vi-VN";
    recog.interimResults = true;
    recog.continuous = false;

    let gotResult = false;

    recog.onstart  = () => setVoiceState("listening");
    recog.onresult = (e: any) => {
      gotResult = true;
      let interim = "", final = "";
      for (let i = 0; i < e.results.length; i++) {
        if (e.results[i].isFinal) final += e.results[i][0].transcript;
        else interim += e.results[i][0].transcript;
      }
      setInput(final || interim);
    };
    recog.onspeechend = () => setVoiceState("processing");
    // If mic worked → keep result; if blocked/failed → fall back to demo
    recog.onend   = () => { if (!gotResult) runDemo(); else setVoiceState("idle"); };
    recog.onerror = () => { if (!gotResult) runDemo(); };

    recognRef.current = recog;
    setVoiceState("listening");
    try { recog.start(); } catch { runDemo(); }
  };

  const stopVoice  = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    recognRef.current?.stop?.();
    setVoiceState("idle");
  };
  const toggleVoice = () => { if (voiceState !== "idle") stopVoice(); else startVoice(); };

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

                {/* Voice status banner */}
                {voiceState === "listening" && (
                  <div className="flex items-center gap-2 px-3 py-2 bg-red-50 border-t border-red-100 shrink-0">
                    <span className="flex gap-[3px] items-end h-4 shrink-0">
                      {[0, 150, 80, 220, 100].map((d, i) => (
                        <span key={i} className="w-[3px] rounded-full bg-red-400"
                          style={{ height: "100%", animation: `voiceWave 0.9s ease-in-out ${d}ms infinite alternate`,
                            minHeight: 4, maxHeight: 16 }} />
                      ))}
                    </span>
                    <span className="text-xs text-red-600 font-medium flex-1">Đang nghe... hãy nói</span>
                    <button onClick={stopVoice} className="text-[11px] text-red-500 font-semibold hover:underline shrink-0">Dừng</button>
                  </div>
                )}
                {voiceState === "processing" && (
                  <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 border-t border-gray-100 shrink-0">
                    <Loader2 size={12} className="animate-spin text-gray-400 shrink-0" />
                    <span className="text-xs text-gray-500">Đang nhận diện giọng nói...</span>
                  </div>
                )}

                {/* Input */}
                <div className="px-3 py-2.5 border-t border-gray-100 bg-white shrink-0">
                  <form onSubmit={e => { e.preventDefault(); handleSend(); }} className="flex items-center gap-2">
                    <input
                      value={input}
                      onChange={e => setInput(e.target.value)}
                      placeholder={voiceState === "listening" ? "Đang lắng nghe..." : `Nhắn ${activeConv.doctor.name.split(" ").slice(-1)[0]}...`}
                      className="flex-1 text-sm bg-gray-50 border rounded-xl px-3 py-2 outline-none focus:ring-2 transition-all"
                      style={{
                        borderColor: voiceState === "listening" ? "#FCA5A5" : "#E5E7EB",
                        boxShadow: voiceState === "listening" ? "0 0 0 3px rgba(239,68,68,0.08)" : undefined,
                      }}
                    />
                    <button
                      type="button"
                      onClick={toggleVoice}
                      title={voiceState === "listening" ? "Dừng ghi âm" : "Nhập bằng giọng nói"}
                      className="w-8 h-8 flex items-center justify-center rounded-xl shrink-0 transition-all relative overflow-hidden"
                      style={{
                        background: voiceState === "listening" ? "#EF4444" : voiceState === "processing" ? "#9CA3AF" : "#F3F4F6",
                        color: voiceState !== "idle" ? "white" : "#6B7280",
                      }}
                    >
                      {voiceState === "processing"
                        ? <Loader2 size={14} className="animate-spin" />
                        : voiceState === "listening"
                          ? <MicOff size={14} />
                          : <Mic size={14} />}
                      {voiceState === "listening" && (
                        <span className="absolute inset-0 rounded-xl animate-ping opacity-30 bg-red-500" />
                      )}
                    </button>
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
