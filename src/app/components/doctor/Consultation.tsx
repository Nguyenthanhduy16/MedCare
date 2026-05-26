import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { 
  Mic, MicOff, Video as VideoIcon, VideoOff, 
  MonitorUp, Settings, Phone, MessageSquare, 
  Edit3, Bot, Send, Heart, Activity
} from "lucide-react";
import { MOCK_PATIENTS } from "./mockData";
import { cn } from "./utils";

export function Consultation() {
  const { id } = useParams();
  const navigate = useNavigate();
  const patient = id ? MOCK_PATIENTS[id] : null;

  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(true);
  const [screenOn, setScreenOn] = useState(false);
  const [activeTab, setActiveTab] = useState<"notes" | "chat" | "ai">("notes");
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState<{from: 'doctor' | 'patient', text: string}[]>([
    { from: 'patient', text: 'Chào bác sĩ, tôi nghe rõ ạ.' },
    { from: 'doctor', text: 'Chào bạn, chúng ta bắt đầu nhé.' },
  ]);

  if (!patient) return null;

  return (
    <div className="h-full flex flex-col md:flex-row bg-white overflow-hidden p-4 gap-4">
      {/* ── Video Area (70%) ────────────────────────────────────────────────── */}
      <div className="flex-[7] relative flex flex-col min-h-0 bg-gray-50 border border-gray-200 rounded-2xl overflow-hidden">
        {/* Main Video (Patient) */}
        <div className="absolute inset-0 bg-gray-100 flex items-center justify-center">
          <img 
            src={patient.avatar} 
            alt="Patient Video Feed" 
            className="w-full h-full object-cover opacity-80"
          />
        </div>
        
        {/* Top-left Info Overlay */}
        <div className="absolute top-4 left-4 flex items-center gap-2">
          <div className="px-3 py-1.5 bg-black/50 backdrop-blur-md rounded-md text-white text-sm font-medium flex items-center gap-2">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
            10:24
          </div>
        </div>

        {/* PiP Video (Doctor) - Bottom Right */}
        <div className="absolute bottom-24 right-4 w-40 h-56 bg-gray-800 rounded-xl overflow-hidden border-2 border-white shadow-lg z-10">
          {camOn ? (
            <img 
              src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=300&q=80" 
              alt="Doctor Video" 
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gray-900 text-gray-500">
              <VideoOff className="w-8 h-8" />
            </div>
          )}
        </div>

        {/* Control Toolbar - Bottom Center Floating */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-3 p-2 bg-white/90 backdrop-blur-md border border-gray-200 rounded-2xl shadow-lg z-20">
          <ControlButton 
            active={micOn} 
            onClick={() => setMicOn(!micOn)} 
            icon={micOn ? Mic : MicOff} 
          />
          <ControlButton 
            active={camOn} 
            onClick={() => setCamOn(!camOn)} 
            icon={camOn ? VideoIcon : VideoOff} 
          />
          <ControlButton 
            active={screenOn} 
            onClick={() => setScreenOn(!screenOn)} 
            icon={MonitorUp} 
          />
          <ControlButton 
            active={false} 
            onClick={() => {}} 
            icon={Settings} 
          />
          <div className="w-px h-8 bg-gray-300 mx-2" />
          <button 
            onClick={() => navigate(`/conclusion/${patient.id}`)}
            className="flex items-center gap-2 px-5 py-2.5 bg-red-600 text-white font-medium rounded-xl hover:bg-red-700 transition-colors shadow-sm"
          >
            <Phone className="w-5 h-5 rotate-[135deg]" />
            Kết thúc & Nhập kết luận
          </button>
        </div>
      </div>

      {/* ── Sidebar Area (30%) ──────────────────────────────────────────────── */}
      <div className="flex-[3] flex flex-col min-w-[320px] bg-white border border-gray-200 rounded-2xl overflow-hidden">
        
        {/* Sidebar Header */}
        <div className="p-4 border-b border-gray-200 bg-gray-50">
          <h2 className="text-lg font-bold text-gray-900">{patient.name}</h2>
          <p className="text-sm text-gray-500 mb-4">{patient.age} tuổi • {patient.gender}</p>
          
          <div className="flex items-center gap-2">
            <div className="flex-1 bg-white border border-gray-200 rounded-lg p-2.5 flex items-center gap-2 shadow-sm">
              <Heart className="w-4 h-4 text-red-500" />
              <div>
                <div className="text-xs text-gray-500">Nhịp tim</div>
                <div className="font-semibold text-gray-900 text-sm">82 bpm</div>
              </div>
            </div>
            <div className="flex-1 bg-white border border-gray-200 rounded-lg p-2.5 flex items-center gap-2 shadow-sm">
              <Activity className="w-4 h-4 text-blue-500" />
              <div>
                <div className="text-xs text-gray-500">Huyết áp</div>
                <div className="font-semibold text-gray-900 text-sm">120/80</div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Tabs */}
        <div className="flex border-b border-gray-200 bg-gray-50 shrink-0">
          <TabButton 
            active={activeTab === "notes"} 
            onClick={() => setActiveTab("notes")} 
            icon={Edit3} 
            label="Ghi chú" 
          />
          <TabButton 
            active={activeTab === "chat"} 
            onClick={() => setActiveTab("chat")} 
            icon={MessageSquare} 
            label="Chat" 
          />
          <TabButton 
            active={activeTab === "ai"} 
            onClick={() => setActiveTab("ai")} 
            icon={Bot} 
            label="Trợ lý AI" 
          />
        </div>

        {/* Sidebar Content */}
        <div className="flex-1 overflow-y-auto p-4 bg-white">
          
          {/* TAB: NOTES */}
          {activeTab === "notes" && (
            <div className="h-full flex flex-col">
              <label className="text-sm font-semibold text-gray-700 mb-2">Ghi chú nháp (Quick Notes)</label>
              <textarea 
                className="flex-1 w-full p-3 text-sm bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-gray-400 focus:ring-1 focus:ring-gray-400 resize-none transition-shadow"
                placeholder="Gõ nhanh các triệu chứng, dặn dò ở đây..."
                defaultValue={"Bệnh nhân than phiền khó thở về đêm.\nĐã yêu cầu theo dõi huyết áp thêm 3 ngày."}
              />
            </div>
          )}

          {/* TAB: CHAT */}
          {activeTab === "chat" && (
            <div className="h-full flex flex-col">
              <div className="flex-1 overflow-y-auto space-y-3 mb-4 pr-2">
                {chatMessages.map((msg, idx) => (
                  <div key={idx} className={cn(
                    "max-w-[85%] p-3 rounded-xl text-sm",
                    msg.from === 'doctor' 
                      ? "bg-gray-800 text-white ml-auto rounded-tr-sm" 
                      : "bg-gray-100 text-gray-800 mr-auto rounded-tl-sm"
                  )}>
                    {msg.text}
                  </div>
                ))}
              </div>
              <div className="relative mt-auto">
                <input 
                  type="text" 
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && chatInput.trim()) {
                      setChatMessages([...chatMessages, { from: 'doctor', text: chatInput.trim() }]);
                      setChatInput("");
                    }
                  }}
                  placeholder="Nhập tin nhắn..." 
                  className="w-full pl-3 pr-10 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-gray-400 focus:ring-1 focus:ring-gray-400"
                />
                <button 
                  onClick={() => {
                    if (chatInput.trim()) {
                      setChatMessages([...chatMessages, { from: 'doctor', text: chatInput.trim() }]);
                      setChatInput("");
                    }
                  }}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-gray-500 hover:text-gray-800"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* TAB: AI ASSISTANT */}
          {activeTab === "ai" && (
            <div className="h-full flex flex-col space-y-4">
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Live Transcription</label>
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-3 text-sm space-y-2 max-h-48 overflow-y-auto">
                  <p><span className="font-semibold text-gray-700">Bệnh nhân:</span> Bác sĩ ơi, dạo này tôi hay bị chóng mặt khi đứng lên ngồi xuống.</p>
                  <p><span className="font-semibold text-blue-700">Bác sĩ:</span> Tình trạng này kéo dài bao lâu rồi ạ?</p>
                  <p className="text-gray-400 animate-pulse">Đang lắng nghe...</p>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">AI Gợi ý (Suggestions)</label>
                <div className="space-y-2">
                  <button className="w-full text-left p-2.5 text-sm bg-blue-50 text-blue-800 hover:bg-blue-100 border border-blue-100 rounded-lg transition-colors">
                    Hỏi về tiền sử huyết áp thấp?
                  </button>
                  <button className="w-full text-left p-2.5 text-sm bg-blue-50 text-blue-800 hover:bg-blue-100 border border-blue-100 rounded-lg transition-colors">
                    Yêu cầu kiểm tra chỉ số máu gần nhất?
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

function TabButton({ active, onClick, icon: Icon, label }: any) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex-1 py-3 px-1 text-sm font-medium transition-all border-b-2 flex flex-col items-center gap-1.5",
        active 
          ? "border-gray-800 text-gray-900 bg-white" 
          : "border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-100"
      )}
    >
      <Icon className="w-4 h-4" />
      <span>{label}</span>
    </button>
  );
}

function ControlButton({ active, onClick, icon: Icon }: any) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "p-3 rounded-xl transition-all flex items-center justify-center",
        active 
          ? "bg-gray-100 text-gray-700 hover:bg-gray-200" 
          : "bg-gray-800 text-white hover:bg-gray-700"
      )}
    >
      <Icon className="w-5 h-5" />
    </button>
  );
}
