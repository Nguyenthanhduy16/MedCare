import { useState } from "react";
import { X, Lock, Eye, EyeOff } from "lucide-react";

const ROLES = [
  { value: "manager", label: "Quản lý phòng khám" },
  { value: "doctor", label: "Bác sĩ" },
  { value: "patient", label: "Bệnh nhân" },
];

const DEMO_NAMES: Record<string, string> = {
  manager: "Nguyễn Minh Quản",
  doctor: "BS. Nguyễn Thị Lan Anh",
  patient: "Nguyễn Văn An",
};

export function LoginModal({ onClose, onLogin, hint, defaultRole }: {
  onClose: () => void;
  onLogin: (role: string, name: string) => void;
  hint?: string;
  defaultRole?: string;
}) {
  const [email, setEmail] = useState("manager@medcare.vn");
  const [password, setPassword] = useState("123456");
  const [role, setRole] = useState(defaultRole ?? "manager");
  const [showPw, setShowPw] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(role, DEMO_NAMES[role]);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden" onClick={e => e.stopPropagation()}>
        <div className="bg-[#1C3328] px-8 py-7 relative">
          <button onClick={onClose} className="absolute top-4 right-4 text-white/60 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
          <div className="text-white font-bold text-2xl mb-1" style={{ fontFamily: "Lora, serif" }}>MedCare</div>
          <div className="text-white/70 text-sm">{hint ?? "Đăng nhập vào hệ thống quản lý"}</div>
        </div>

        <form onSubmit={handleSubmit} className="px-8 py-7 space-y-5">
          <div>
            <label className="block text-sm font-semibold mb-2">Email</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="email@medcare.vn" required
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#1C3328] focus:ring-2 focus:ring-[#1C3328]/20 bg-gray-50 transition-all" />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2">Mật khẩu</label>
            <div className="relative">
              <input type={showPw ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" required
                className="w-full border border-gray-200 rounded-xl px-4 py-3 pr-11 text-sm outline-none focus:border-[#1C3328] focus:ring-2 focus:ring-[#1C3328]/20 bg-gray-50 transition-all" />
              <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2">Vai trò</label>
            <select value={role} onChange={e => setRole(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#1C3328] focus:ring-2 focus:ring-[#1C3328]/20 bg-gray-50 transition-all">
              {ROLES.map(r => <option key={r.value} value={r.value}>{r.label}</option>)}
            </select>
          </div>
          <button type="submit" className="w-full bg-[#1C3328] text-white py-3.5 rounded-xl font-semibold text-base hover:bg-[#2D4D3C] transition-colors mt-2">
            Đăng nhập
          </button>
          <p className="text-center text-xs text-gray-400 flex items-center justify-center gap-1.5">
            <Lock className="w-3 h-3" /> Thông tin đăng nhập được bảo mật và mã hóa
          </p>
          <div className="bg-amber-50 border border-amber-100 rounded-xl px-4 py-3 text-xs text-amber-700">
            <strong>Demo:</strong> Chọn vai trò và nhấn Đăng nhập để xem giao diện tương ứng
          </div>
        </form>
      </div>
    </div>
  );
}
