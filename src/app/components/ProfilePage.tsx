import { useState } from "react";
import {
  User, Shield, FileText, CreditCard,
  Pencil, Check, X, ChevronRight,
  Phone, Mail, MapPin, AlertCircle, Activity,
  Pill, Scissors, Droplets,
} from "lucide-react";

// ── Types ─────────────────────────────────────────────────────────────────────

type Section = "info" | "account" | "medical" | "payments";

// ── Sidebar ───────────────────────────────────────────────────────────────────

const NAV_ITEMS: { id: Section; icon: React.ComponentType<{ size?: number; className?: string }>; label: string }[] = [
  { id: "info",     icon: User,      label: "Thông tin cá nhân" },
  { id: "account",  icon: Shield,    label: "Tài khoản & Bảo mật" },
  { id: "medical",  icon: FileText,  label: "Tiền sử bệnh lý" },
  { id: "payments", icon: CreditCard,label: "Lịch sử thanh toán" },
];

function ProfileSidebar({
  userName, active, onNav,
}: { userName: string; active: Section; onNav: (s: Section) => void }) {
  return (
    <aside className="w-52 shrink-0">
      {/* Avatar + name */}
      <div className="bg-white rounded-2xl border border-gray-200 p-5 mb-3 text-center">
        <div className="w-16 h-16 rounded-full bg-[#16594A]/10 flex items-center justify-center mx-auto mb-3 overflow-hidden">
          <img
            src="https://api.dicebear.com/7.x/notionists/svg?seed=patient&backgroundColor=e8f5e9"
            alt={userName}
            className="w-full h-full object-cover"
            onError={e => { (e.target as HTMLImageElement).style.display = "none"; }}
          />
        </div>
        <div className="font-semibold text-gray-900 text-sm">{userName}</div>
        <span className="inline-block mt-1.5 text-[11px] bg-[#16594A]/10 text-[#16594A] px-2.5 py-0.5 rounded-full font-medium">
          Bệnh nhân
        </span>
      </div>

      {/* Nav */}
      <nav className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
        {NAV_ITEMS.map((item, i) => {
          const Icon = item.icon;
          const isActive = active === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNav(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3.5 text-sm transition-colors border-b border-gray-100 last:border-0 ${
                isActive
                  ? "bg-[#16594A]/8 text-[#16594A] font-semibold"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              <Icon size={16} className={isActive ? "text-[#16594A]" : "text-gray-400"} />
              <span className="flex-1 text-left">{item.label}</span>
              {isActive && <ChevronRight size={14} className="text-[#16594A]" />}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}

// ── Field helpers ─────────────────────────────────────────────────────────────

function InfoRow({ label, value, editing, inputProps }: {
  label: string;
  value: string;
  editing: boolean;
  inputProps?: React.InputHTMLAttributes<HTMLInputElement>;
}) {
  return (
    <div>
      <div className="text-[11px] text-gray-400 font-medium mb-1">{label}</div>
      {editing ? (
        <input
          defaultValue={value}
          className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#16594A]/20 bg-gray-50"
          {...inputProps}
        />
      ) : (
        <div className="text-sm text-gray-800 font-medium">{value || "—"}</div>
      )}
    </div>
  );
}

function SectionHeader({ title, btnLabel, onBtn }: { title: string; btnLabel: string; onBtn: () => void }) {
  return (
    <div className="flex items-center justify-between mb-5">
      <h2 className="font-semibold text-gray-900" style={{ fontFamily: "Lora, serif" }}>{title}</h2>
      <button
        onClick={onBtn}
        className="flex items-center gap-1.5 text-xs border border-gray-200 text-gray-600 hover:border-[#16594A] hover:text-[#16594A] px-3 py-1.5 rounded-xl transition-colors font-medium"
      >
        <Pencil size={12} /> {btnLabel}
      </button>
    </div>
  );
}

// ── Section: Thông tin cá nhân ────────────────────────────────────────────────

function PersonalInfoSection({ userName }: { userName: string }) {
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = () => { setEditing(false); setSaved(true); setTimeout(() => setSaved(false), 2000); };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <User size={16} className="text-[#16594A]" />
          <h2 className="font-semibold text-gray-900" style={{ fontFamily: "Lora, serif" }}>Thông tin cá nhân</h2>
        </div>
        {editing ? (
          <div className="flex gap-2">
            <button onClick={handleSave}
              className="flex items-center gap-1.5 text-xs bg-[#16594A] text-white px-3 py-1.5 rounded-xl font-medium hover:bg-[#1E7D6A] transition-colors">
              <Check size={12} /> Lưu
            </button>
            <button onClick={() => setEditing(false)}
              className="flex items-center gap-1.5 text-xs border border-gray-200 text-gray-500 px-3 py-1.5 rounded-xl font-medium hover:bg-gray-50 transition-colors">
              <X size={12} /> Hủy
            </button>
          </div>
        ) : (
          <button onClick={() => setEditing(true)}
            className="flex items-center gap-1.5 text-xs border border-gray-200 text-gray-600 hover:border-[#16594A] hover:text-[#16594A] px-3 py-1.5 rounded-xl transition-colors font-medium">
            <Pencil size={12} /> {saved ? "Đã lưu ✓" : "Chỉnh sửa"}
          </button>
        )}
      </div>

      <div className="grid grid-cols-2 gap-x-8 gap-y-4 mb-4">
        <InfoRow label="Họ và tên" value={userName} editing={editing} />
        <InfoRow label="Ngày sinh / Tuổi" value="15/05/1990 (34 tuổi)" editing={editing} inputProps={{ type: "date" }} />
        <InfoRow label="Giới tính" value="Nam" editing={editing} />
        <InfoRow label="Số điện thoại" value="0901 234 567" editing={editing} inputProps={{ type: "tel" }} />
        <div className="col-span-2">
          <InfoRow label="Email" value="an.nguyen@email.com" editing={editing} inputProps={{ type: "email" }} />
        </div>
        <div className="col-span-2">
          <InfoRow label="Địa chỉ" value="123 Hàng Bài, Hoàn Kiếm, Hà Nội" editing={editing} />
        </div>
      </div>

      {/* Emergency contact */}
      <div className="mt-4 pt-4 border-t border-gray-100">
        <div className="flex items-center gap-2 mb-3">
          <AlertCircle size={13} className="text-red-500" />
          <span className="text-xs font-semibold text-gray-600">Liên hệ khẩn cấp</span>
        </div>
        <div className="bg-red-50 border border-red-100 rounded-xl px-4 py-3">
          {editing ? (
            <div className="grid grid-cols-2 gap-3">
              <input defaultValue="Nguyễn Thị B (Vợ)" className="border border-gray-200 rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#16594A]/20 bg-white" />
              <input defaultValue="0909 876 543" className="border border-gray-200 rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#16594A]/20 bg-white" type="tel" />
            </div>
          ) : (
            <div className="flex items-center gap-3 text-sm">
              <span className="font-medium text-gray-800">Nguyễn Thị B</span>
              <span className="text-gray-400 text-xs">(Vợ)</span>
              <span className="mx-1 text-gray-300">·</span>
              <Phone size={12} className="text-gray-400" />
              <span className="text-gray-700 font-medium">0909 876 543</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Section: Tài khoản & Bảo mật ─────────────────────────────────────────────

function AccountSection() {
  const [changingPw, setChangingPw] = useState(false);
  const [pw, setPw] = useState({ current: "", next: "", confirm: "" });

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6">
      <div className="flex items-center gap-2 mb-5">
        <Shield size={16} className="text-[#16594A]" />
        <h2 className="font-semibold text-gray-900" style={{ fontFamily: "Lora, serif" }}>Tài khoản & Bảo mật</h2>
      </div>

      <div className="grid grid-cols-2 gap-x-8 gap-y-4">
        <div>
          <div className="text-[11px] text-gray-400 font-medium mb-1">Tên đăng nhập / Email</div>
          <div className="flex items-center gap-2 text-sm text-[#16594A] font-medium">
            <Mail size={13} /> an.nguyen@email.com
          </div>
        </div>
        <div>
          <div className="text-[11px] text-gray-400 font-medium mb-1">Mật khẩu</div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-800 tracking-widest">••••••••</span>
            <button onClick={() => setChangingPw(!changingPw)}
              className="text-xs text-[#16594A] hover:underline font-medium">
              Đổi mật khẩu
            </button>
          </div>
        </div>
      </div>

      {changingPw && (
        <div className="mt-5 pt-5 border-t border-gray-100 space-y-3">
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "Mật khẩu hiện tại", key: "current" },
              { label: "Mật khẩu mới",      key: "next" },
              { label: "Xác nhận mật khẩu", key: "confirm" },
            ].map(f => (
              <div key={f.key}>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">{f.label}</label>
                <input type="password" value={pw[f.key as keyof typeof pw]}
                  onChange={e => setPw({...pw, [f.key]: e.target.value})}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#16594A]/20 bg-gray-50" />
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <button onClick={() => setChangingPw(false)}
              className="bg-[#16594A] text-white text-xs px-4 py-2 rounded-xl font-medium hover:bg-[#1E7D6A] transition-colors">
              Xác nhận
            </button>
            <button onClick={() => setChangingPw(false)}
              className="border border-gray-200 text-gray-500 text-xs px-4 py-2 rounded-xl font-medium hover:bg-gray-50 transition-colors">
              Hủy
            </button>
          </div>
        </div>
      )}

      <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between">
        <div>
          <div className="text-xs font-medium text-gray-700">Xác thực hai yếu tố (2FA)</div>
          <div className="text-[11px] text-gray-400 mt-0.5">Tăng bảo mật cho tài khoản</div>
        </div>
        <div className="w-10 h-5 bg-gray-200 rounded-full relative cursor-pointer">
          <div className="w-4 h-4 bg-white rounded-full absolute top-0.5 left-0.5 shadow transition-transform" />
        </div>
      </div>
    </div>
  );
}

// ── Section: Tiền sử bệnh lý ──────────────────────────────────────────────────

function MedicalSection() {
  const [editing, setEditing] = useState(false);
  const [data, setData] = useState({
    height: "175", weight: "63.5", blood: "O+",
    chronic: "Không có", allergy: "Dị ứng phấn hoa",
    surgery: "Chưa có tiền sử phẫu thuật", medicine: "Không dùng thuốc định kỳ",
  });

  const medItems = [
    { icon: Activity,  label: "Bệnh lý nền",            key: "chronic" as const },
    { icon: AlertCircle, label: "Dị ứng",                key: "allergy" as const },
    { icon: Scissors,  label: "Tiền sử phẫu thuật",     key: "surgery" as const },
    { icon: Pill,      label: "Thuốc đang sử dụng",     key: "medicine" as const },
  ];

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <FileText size={16} className="text-[#16594A]" />
          <h2 className="font-semibold text-gray-900" style={{ fontFamily: "Lora, serif" }}>Tiền sử bệnh lý</h2>
        </div>
        <button onClick={() => setEditing(!editing)}
          className="flex items-center gap-1.5 text-xs border border-gray-200 text-gray-600 hover:border-[#16594A] hover:text-[#16594A] px-3 py-1.5 rounded-xl transition-colors font-medium">
          {editing ? <><Check size={12} /> Lưu</> : <><Pencil size={12} /> Cập nhật</>}
        </button>
      </div>

      {/* Vitals */}
      <div className="grid grid-cols-2 gap-4 mb-5">
        <div className="bg-gray-50 rounded-xl p-4 flex items-start gap-3">
          <div className="w-7 h-7 rounded-lg bg-[#16594A] flex items-center justify-center shrink-0">
            <Activity size={14} className="text-white" />
          </div>
          <div>
            <div className="text-[10px] text-gray-400 font-medium">Chiều cao / Cân nặng</div>
            {editing ? (
              <div className="flex gap-2 mt-1">
                <input value={data.height} onChange={e => setData({...data, height: e.target.value})}
                  className="w-16 border border-gray-200 rounded-lg px-2 py-1 text-sm outline-none" />
                <span className="text-sm text-gray-400 self-center">cm /</span>
                <input value={data.weight} onChange={e => setData({...data, weight: e.target.value})}
                  className="w-16 border border-gray-200 rounded-lg px-2 py-1 text-sm outline-none" />
                <span className="text-sm text-gray-400 self-center">kg</span>
              </div>
            ) : (
              <div className="text-sm font-semibold text-gray-800 mt-0.5">{data.height}cm / {data.weight}kg</div>
            )}
          </div>
        </div>
        <div className="bg-gray-50 rounded-xl p-4 flex items-start gap-3">
          <div className="w-7 h-7 rounded-lg bg-red-500 flex items-center justify-center shrink-0">
            <Droplets size={14} className="text-white" />
          </div>
          <div>
            <div className="text-[10px] text-gray-400 font-medium">Nhóm máu</div>
            {editing ? (
              <select value={data.blood} onChange={e => setData({...data, blood: e.target.value})}
                className="mt-1 border border-gray-200 rounded-lg px-2 py-1 text-sm outline-none bg-white">
                {["A+","A-","B+","B-","AB+","AB-","O+","O-"].map(b => <option key={b}>{b}</option>)}
              </select>
            ) : (
              <div className="text-sm font-semibold text-gray-800 mt-0.5">{data.blood}</div>
            )}
          </div>
        </div>
      </div>

      {/* Medical details */}
      <div className="space-y-3">
        {medItems.map(item => {
          const Icon = item.icon;
          return (
            <div key={item.key} className="flex items-start gap-3 py-2 border-b border-gray-50 last:border-0">
              <Icon size={14} className="text-gray-400 mt-0.5 shrink-0" />
              <div className="flex-1 min-w-0 flex items-start justify-between gap-4">
                <span className="text-xs text-gray-500 shrink-0 mt-0.5">{item.label}</span>
                {editing ? (
                  <input value={data[item.key]}
                    onChange={e => setData({...data, [item.key]: e.target.value})}
                    className="flex-1 border border-gray-200 rounded-lg px-2 py-1 text-sm outline-none text-right" />
                ) : (
                  <span className={`text-xs font-medium text-right ${data[item.key].startsWith("Không") || data[item.key].startsWith("Chưa") ? "text-gray-400" : "text-[#16594A]"}`}>
                    {data[item.key]}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── Section: Lịch sử thanh toán ───────────────────────────────────────────────

const PAYMENTS = [
  { date: "10/05/2026", desc: "Khám Nội tổng quát – BS. Lê Thị Hương", amount: "200.000đ", status: "paid" },
  { date: "28/04/2026", desc: "Tư vấn trực tuyến – BS. Nguyễn Thị Lan Anh", amount: "150.000đ", status: "paid" },
  { date: "15/03/2026", desc: "Xét nghiệm máu tổng quát", amount: "350.000đ", status: "paid" },
];

function PaymentsSection() {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6">
      <div className="flex items-center gap-2 mb-5">
        <CreditCard size={16} className="text-[#16594A]" />
        <h2 className="font-semibold text-gray-900" style={{ fontFamily: "Lora, serif" }}>Lịch sử thanh toán</h2>
      </div>
      <div className="space-y-3">
        {PAYMENTS.map((p, i) => (
          <div key={i} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
            <div>
              <div className="text-sm font-medium text-gray-800">{p.desc}</div>
              <div className="text-xs text-gray-400 mt-0.5">{p.date}</div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold text-gray-800">{p.amount}</span>
              <span className="text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">Đã thanh toán</span>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between text-sm">
        <span className="text-gray-500">Tổng chi tiêu (6 tháng)</span>
        <span className="font-bold text-[#16594A]">700.000đ</span>
      </div>
    </div>
  );
}

// ── Main Component ─────────────────────────────────────────────────────────────

export function ProfilePage({ userName, onBack }: { userName: string; onBack: () => void }) {
  const [activeSection, setActiveSection] = useState<Section>("info");

  return (
    <div className="max-w-7xl mx-auto w-full px-6 py-8">
      <div className="flex gap-6 items-start">
        <ProfileSidebar userName={userName} active={activeSection} onNav={setActiveSection} />

        <div className="flex-1 min-w-0 space-y-5">
          {activeSection === "info"     && <PersonalInfoSection userName={userName} />}
          {activeSection === "account"  && <AccountSection />}
          {activeSection === "medical"  && <MedicalSection />}
          {activeSection === "payments" && <PaymentsSection />}
        </div>
      </div>
    </div>
  );
}
