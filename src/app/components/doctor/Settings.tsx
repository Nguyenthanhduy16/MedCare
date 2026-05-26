import React, { useState } from "react";
import {
  Camera, Eye, EyeOff, CheckCircle2, AlertCircle,
  Bell, Mail, MessageSquare, Smartphone, Monitor,
  Calendar, UserPlus, AlertTriangle, Star, Megaphone,
  Clock, Shield, Lock, LogOut, Laptop, RefreshCw,
} from "lucide-react";
import { cn } from "./utils";

const PRIMARY = "#16594A";

// ── Helpers ───────────────────────────────────────────────────────────────────

function validate(rules: Record<string, () => string | null>): Record<string, string> {
  const errs: Record<string, string> = {};
  for (const [field, check] of Object.entries(rules)) {
    const err = check();
    if (err) errs[field] = err;
  }
  return errs;
}

// ── Reusable field components ─────────────────────────────────────────────────

function FieldWrapper({ label, hint, error, required, children }: {
  label: string; hint?: string; error?: string; required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label className="text-sm font-medium text-gray-700 flex items-center gap-1">
        {label}
        {required && <span className="text-red-500 text-xs">*</span>}
      </label>
      {children}
      {error ? (
        <div className="flex items-center gap-1.5 text-red-500 text-xs">
          <AlertCircle size={12} className="shrink-0" />
          {error}
        </div>
      ) : hint ? (
        <p className="text-xs text-gray-400">{hint}</p>
      ) : null}
    </div>
  );
}

function TextInput({ value, onChange, onBlur, error, placeholder, type = "text", readOnly, maxLength }: {
  value: string; onChange?: (v: string) => void; onBlur?: () => void;
  error?: string; placeholder?: string; type?: string;
  readOnly?: boolean; maxLength?: number;
}) {
  return (
    <div className="relative">
      <input
        type={type}
        value={value}
        onChange={e => onChange?.(e.target.value)}
        onBlur={onBlur}
        placeholder={placeholder}
        readOnly={readOnly}
        maxLength={maxLength}
        className={cn(
          "w-full px-4 py-2.5 rounded-xl border outline-none transition-all text-sm",
          readOnly
            ? "bg-gray-50 border-transparent text-gray-400 cursor-not-allowed"
            : error
              ? "bg-red-50/30 border-red-300 focus:border-red-400 focus:ring-1 focus:ring-red-300"
              : "bg-white border-gray-200 focus:border-[#16594A] focus:ring-1 focus:ring-[#16594A]/30"
        )}
      />
      {!readOnly && !error && value.length > 0 && (
        <CheckCircle2 size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-emerald-500" />
      )}
    </div>
  );
}

// ── Toggle switch ─────────────────────────────────────────────────────────────
function Toggle({ checked, onChange, disabled }: { checked: boolean; onChange: (v: boolean) => void; disabled?: boolean }) {
  return (
    <button
      type="button"
      onClick={() => !disabled && onChange(!checked)}
      disabled={disabled}
      className={cn(
        "relative rounded-full transition-colors focus:outline-none shrink-0 overflow-hidden",
        disabled && "opacity-50 cursor-not-allowed"
      )}
      style={{
        background: checked ? PRIMARY : "#D1D5DB",
        height: 22,
        width: 40,
      }}
    >
      <span
        className="absolute top-0.5 w-4.5 h-4.5 bg-white rounded-full shadow transition-transform"
        style={{
          width: 18, height: 18,
          transform: checked ? "translateX(20px)" : "translateX(2px)",
          transition: "transform 0.2s",
        }}
      />
    </button>
  );
}

// ── Section card ──────────────────────────────────────────────────────────────
function SectionCard({ title, subtitle, icon: Icon, children }: {
  title: string; subtitle?: string; icon?: React.ElementType;
  children: React.ReactNode;
}) {
  return (
    <div className="border border-gray-100 rounded-2xl overflow-hidden">
      <div className="flex items-center gap-3 px-5 py-4 bg-gray-50/60 border-b border-gray-100">
        {Icon && (
          <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: PRIMARY + "14" }}>
            <Icon size={16} style={{ color: PRIMARY }} />
          </div>
        )}
        <div>
          <div className="font-semibold text-gray-800 text-sm">{title}</div>
          {subtitle && <div className="text-xs text-gray-400 mt-0.5">{subtitle}</div>}
        </div>
      </div>
      <div className="divide-y divide-gray-50">{children}</div>
    </div>
  );
}

// ── Notification row ──────────────────────────────────────────────────────────
function NotifRow({ label, desc, checked, onChange, disabled }: {
  label: string; desc?: string; checked: boolean;
  onChange: (v: boolean) => void; disabled?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-4 px-5 py-3.5">
      <div>
        <div className="text-sm font-medium text-gray-800">{label}</div>
        {desc && <div className="text-xs text-gray-400 mt-0.5">{desc}</div>}
      </div>
      <Toggle checked={checked} onChange={onChange} disabled={disabled} />
    </div>
  );
}

// ── Toast state ───────────────────────────────────────────────────────────────
function SaveToast({ show }: { show: boolean }) {
  return (
    <div className={cn(
      "fixed bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2.5 bg-[#16594A] text-white px-5 py-3 rounded-full shadow-xl text-sm font-medium transition-all duration-300",
      show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
    )}>
      <CheckCircle2 size={16} />
      Đã lưu thay đổi thành công!
    </div>
  );
}

// ────────────────────────────────────────────────────────────────────────────
// ACCOUNT TAB
// ────────────────────────────────────────────────────────────────────────────

function AccountTab({ onSaved }: { onSaved: () => void }) {
  const [form, setForm] = useState({
    name: "BS. Phạm Minh Khoa",
    email: "dr.phamminh@medcare.com",
    phone: "0912345678",
    bio: "Bác sĩ Nội đa khoa với hơn 10 năm kinh nghiệm tại TP.HCM. Chuyên điều trị các bệnh lý tim mạch, tiểu đường và huyết áp.",
    clinic: "MedCare Quận 1 – Trung tâm",
    specialty: "Nội đa khoa",
    license: "BS-HCM-2015-4821",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const phoneDigitsOnly = (v: string) => v.replace(/\D/g, "").slice(0, 10);

  const rules = {
    name: () => {
      if (!form.name.trim()) return "Họ và tên không được để trống";
      if (form.name.trim().length < 2) return "Họ và tên phải có ít nhất 2 ký tự";
      if (form.name.trim().length > 100) return "Họ và tên không vượt quá 100 ký tự";
      if (/[0-9!@#$%^&*()_+=\[\]{};':"\\|,<>\/?]/.test(form.name)) return "Họ và tên không được chứa số hoặc ký tự đặc biệt";
      return null;
    },
    email: () => {
      if (!form.email.trim()) return "Email không được để trống";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return "Địa chỉ email không hợp lệ";
      return null;
    },
    phone: () => {
      if (!form.phone) return "Số điện thoại không được để trống";
      if (!/^\d+$/.test(form.phone)) return "Số điện thoại chỉ được chứa chữ số";
      if (form.phone.length !== 10) return `Số điện thoại phải đúng 10 chữ số (hiện có ${form.phone.length})`;
      if (!form.phone.startsWith("0")) return "Số điện thoại phải bắt đầu bằng số 0";
      return null;
    },
    bio: () => {
      if (form.bio.length > 500) return `Mô tả không vượt quá 500 ký tự (hiện có ${form.bio.length})`;
      return null;
    },
  };

  const touch = (field: string) => {
    setTouched(prev => ({ ...prev, [field]: true }));
    const err = (rules as Record<string, () => string | null>)[field]?.();
    setErrors(prev => ({ ...prev, [field]: err ?? "" }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const allTouched = Object.keys(rules).reduce((a, k) => ({ ...a, [k]: true }), {});
    setTouched(allTouched);
    const errs = validate(rules);
    setErrors(errs);
    if (Object.keys(errs).length === 0) onSaved();
  };

  const set = (field: string, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (touched[field]) {
      const err = (rules as Record<string, () => string | null>)[field]?.();
      setErrors(prev => ({ ...prev, [field]: err ?? "" }));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8" noValidate>
      {/* Avatar */}
      <div className="flex items-center gap-6">
        <div className="relative shrink-0">
          <img
            src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=150&q=80"
            alt="Avatar"
            className="w-24 h-24 rounded-2xl object-cover border-4 border-gray-50 shadow-sm"
          />
          <button type="button"
            className="absolute -bottom-1 -right-1 p-2 bg-[#16594A] text-white rounded-xl hover:bg-[#0f4034] transition-colors shadow">
            <Camera className="w-4 h-4" />
          </button>
        </div>
        <div>
          <div className="font-semibold text-gray-900">{form.name}</div>
          <div className="text-sm text-gray-500 mt-0.5">{form.specialty} · {form.clinic}</div>
          <div className="text-xs text-gray-400 mt-1">Định dạng JPG, PNG. Tối đa 2MB.</div>
        </div>
      </div>

      {/* Personal info */}
      <div>
        <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">Thông tin cá nhân</div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <FieldWrapper label="Họ và tên" required error={touched.name ? errors.name : undefined}>
            <TextInput
              value={form.name}
              onChange={v => set("name", v)}
              onBlur={() => touch("name")}
              error={touched.name ? errors.name : undefined}
              placeholder="Nhập họ và tên đầy đủ"
            />
          </FieldWrapper>

          <FieldWrapper label="Địa chỉ Email" required error={touched.email ? errors.email : undefined}>
            <TextInput
              value={form.email}
              onChange={v => set("email", v)}
              onBlur={() => touch("email")}
              error={touched.email ? errors.email : undefined}
              type="email"
              placeholder="example@medcare.com"
            />
          </FieldWrapper>

          <FieldWrapper
            label="Số điện thoại" required
            hint={form.phone.length > 0 && !errors.phone ? `${form.phone.length}/10 chữ số` : undefined}
            error={touched.phone ? errors.phone : undefined}>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm text-gray-400 font-medium select-none">+84</span>
              <input
                type="tel"
                value={form.phone}
                onChange={e => set("phone", phoneDigitsOnly(e.target.value))}
                onBlur={() => touch("phone")}
                placeholder="0xxxxxxxxx"
                maxLength={10}
                className={cn(
                  "w-full pl-12 pr-9 py-2.5 rounded-xl border outline-none transition-all text-sm",
                  touched.phone && errors.phone
                    ? "bg-red-50/30 border-red-300 focus:border-red-400 focus:ring-1 focus:ring-red-300"
                    : "bg-white border-gray-200 focus:border-[#16594A] focus:ring-1 focus:ring-[#16594A]/30"
                )}
              />
              {!errors.phone && form.phone.length === 10 && (
                <CheckCircle2 size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-emerald-500" />
              )}
            </div>
          </FieldWrapper>

          <FieldWrapper label="Chuyên khoa" hint="Do quản trị viên cấu hình">
            <TextInput value={form.specialty} readOnly />
          </FieldWrapper>

          <FieldWrapper label="Cơ sở làm việc" hint="Do quản trị viên cấu hình">
            <TextInput value={form.clinic} readOnly />
          </FieldWrapper>

          <FieldWrapper label="Số giấy phép hành nghề" hint="Do quản trị viên cấu hình">
            <TextInput value={form.license} readOnly />
          </FieldWrapper>
        </div>
      </div>

      {/* Bio */}
      <FieldWrapper
        label="Giới thiệu bản thân"
        hint={`${form.bio.length}/500 ký tự`}
        error={touched.bio ? errors.bio : undefined}>
        <textarea
          value={form.bio}
          onChange={e => set("bio", e.target.value)}
          onBlur={() => touch("bio")}
          rows={3}
          maxLength={520}
          placeholder="Mô tả ngắn về chuyên môn và kinh nghiệm..."
          className={cn(
            "w-full px-4 py-2.5 rounded-xl border outline-none transition-all text-sm resize-none",
            touched.bio && errors.bio
              ? "bg-red-50/30 border-red-300 focus:border-red-400"
              : "bg-white border-gray-200 focus:border-[#16594A] focus:ring-1 focus:ring-[#16594A]/30"
          )}
        />
      </FieldWrapper>

      <div className="pt-2 flex justify-end">
        <button type="submit"
          className="px-7 py-2.5 bg-[#16594A] text-white font-medium rounded-xl hover:bg-[#0f4034] transition-colors shadow-sm text-sm">
          Lưu thay đổi
        </button>
      </div>
    </form>
  );
}

// ────────────────────────────────────────────────────────────────────────────
// NOTIFICATIONS TAB
// ────────────────────────────────────────────────────────────────────────────

interface NotifState {
  // Channels
  channelEmail: boolean;
  channelSms: boolean;
  channelInApp: boolean;
  channelDesktop: boolean;
  // Appointment notifications
  apptNew: boolean;
  apptCancel: boolean;
  apptReminder: boolean;
  apptReminderMinutes: "15" | "30" | "60";
  apptReschedule: boolean;
  // Patient notifications
  patientNew: boolean;
  patientAiAlert: boolean;
  patientTestResult: boolean;
  // System
  sysUpdate: boolean;
  sysAnnounce: boolean;
  sysReport: boolean;
  // Feedback
  feedbackNew: boolean;
  feedbackRating: boolean;
  // Quiet hours
  quietEnabled: boolean;
  quietFrom: string;
  quietTo: string;
  // Summary frequency
  frequency: "realtime" | "hourly" | "daily";
}

function NotificationsTab({ onSaved }: { onSaved: () => void }) {
  const [state, setState] = useState<NotifState>({
    channelEmail: true,
    channelSms: false,
    channelInApp: true,
    channelDesktop: true,
    apptNew: true,
    apptCancel: true,
    apptReminder: true,
    apptReminderMinutes: "30",
    apptReschedule: true,
    patientNew: false,
    patientAiAlert: true,
    patientTestResult: true,
    sysUpdate: true,
    sysAnnounce: false,
    sysReport: true,
    feedbackNew: true,
    feedbackRating: false,
    quietEnabled: true,
    quietFrom: "22:00",
    quietTo: "07:00",
    frequency: "realtime",
  });

  const set = <K extends keyof NotifState>(key: K, val: NotifState[K]) =>
    setState(prev => ({ ...prev, [key]: val }));

  const anyChannel = state.channelEmail || state.channelSms || state.channelInApp || state.channelDesktop;

  return (
    <div className="space-y-6">
      {/* ── Channels ── */}
      <SectionCard title="Kênh nhận thông báo" subtitle="Chọn nơi bạn muốn nhận thông báo" icon={Bell}>
        <NotifRow
          label="Email"
          desc={`Gửi đến dr.phamminh@medcare.com`}
          checked={state.channelEmail}
          onChange={v => set("channelEmail", v)}
        />
        <NotifRow
          label="Tin nhắn SMS"
          desc="Gửi đến số điện thoại đã đăng ký"
          checked={state.channelSms}
          onChange={v => set("channelSms", v)}
        />
        <NotifRow
          label="Thông báo trong ứng dụng"
          desc="Hiển thị trong hệ thống MedCare"
          checked={state.channelInApp}
          onChange={v => set("channelInApp", v)}
        />
        <NotifRow
          label="Thông báo trên màn hình"
          desc="Popup thông báo trên máy tính"
          checked={state.channelDesktop}
          onChange={v => set("channelDesktop", v)}
        />
        {!anyChannel && (
          <div className="mx-5 my-3 flex items-center gap-2 text-amber-600 bg-amber-50 rounded-xl px-4 py-2.5 text-xs">
            <AlertTriangle size={14} className="shrink-0" />
            Bạn đang tắt tất cả kênh thông báo. Bạn sẽ không nhận được bất kỳ cảnh báo nào.
          </div>
        )}
      </SectionCard>

      {/* ── Appointment ── */}
      <SectionCard title="Lịch khám" subtitle="Thông báo liên quan đến lịch hẹn của bệnh nhân" icon={Calendar}>
        <NotifRow label="Lịch khám mới" desc="Khi bệnh nhân đặt lịch thành công" checked={state.apptNew} onChange={v => set("apptNew", v)} />
        <NotifRow label="Lịch hẹn bị hủy" desc="Khi bệnh nhân hoặc hệ thống hủy lịch" checked={state.apptCancel} onChange={v => set("apptCancel", v)} />
        <NotifRow label="Thay đổi lịch hẹn" desc="Khi lịch hẹn được đổi giờ hoặc ngày" checked={state.apptReschedule} onChange={v => set("apptReschedule", v)} />
        <div className="px-5 py-3.5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <div className="text-sm font-medium text-gray-800">Nhắc trước lịch khám</div>
              <div className="text-xs text-gray-400 mt-0.5">Nhắc nhở trước khi ca khám bắt đầu</div>
            </div>
            <Toggle checked={state.apptReminder} onChange={v => set("apptReminder", v)} />
          </div>
          {state.apptReminder && (
            <div className="flex items-center gap-2 mt-3 ml-0">
              <span className="text-xs text-gray-500 mr-1">Nhắc trước</span>
              {(["15","30","60"] as const).map(m => (
                <button key={m} type="button"
                  onClick={() => set("apptReminderMinutes", m)}
                  className={cn(
                    "px-3 py-1 rounded-lg text-xs font-medium border transition-all",
                    state.apptReminderMinutes === m
                      ? "border-[#16594A] bg-[#16594A] text-white"
                      : "border-gray-200 text-gray-500 hover:border-gray-300"
                  )}>
                  {m} phút
                </button>
              ))}
            </div>
          )}
        </div>
      </SectionCard>

      {/* ── Patient alerts ── */}
      <SectionCard title="Bệnh nhân & Cảnh báo AI" subtitle="Thông báo về tình trạng bệnh nhân" icon={AlertTriangle}>
        <NotifRow label="Bệnh nhân mới đăng ký" desc="Khi có bệnh nhân mới được phân công" checked={state.patientNew} onChange={v => set("patientNew", v)} />
        <NotifRow label="Cảnh báo sức khỏe từ AI" desc="Khi AI phát hiện dấu hiệu bất thường" checked={state.patientAiAlert} onChange={v => set("patientAiAlert", v)} />
        <NotifRow label="Kết quả xét nghiệm mới" desc="Khi có kết quả xét nghiệm của bệnh nhân" checked={state.patientTestResult} onChange={v => set("patientTestResult", v)} />
      </SectionCard>

      {/* ── Feedback ── */}
      <SectionCard title="Phản hồi & Đánh giá" subtitle="Thông báo phản hồi từ bệnh nhân" icon={Star}>
        <NotifRow label="Phản hồi mới từ bệnh nhân" desc="Khi bệnh nhân gửi phản hồi sau khám" checked={state.feedbackNew} onChange={v => set("feedbackNew", v)} />
        <NotifRow label="Đánh giá sao dưới 3 sao" desc="Cảnh báo khi nhận đánh giá thấp" checked={state.feedbackRating} onChange={v => set("feedbackRating", v)} />
      </SectionCard>

      {/* ── System ── */}
      <SectionCard title="Hệ thống" subtitle="Thông báo về nền tảng MedCare" icon={Megaphone}>
        <NotifRow label="Cập nhật hệ thống" desc="Khi có bản cập nhật phần mềm mới" checked={state.sysUpdate} onChange={v => set("sysUpdate", v)} />
        <NotifRow label="Thông báo nội bộ" desc="Tin tức và thông báo từ ban quản lý" checked={state.sysAnnounce} onChange={v => set("sysAnnounce", v)} />
        <NotifRow label="Báo cáo định kỳ" desc="Tóm tắt hoạt động hàng tuần" checked={state.sysReport} onChange={v => set("sysReport", v)} />
      </SectionCard>

      {/* ── Quiet hours ── */}
      <SectionCard title="Giờ không làm phiền" subtitle="Tạm dừng thông báo trong khung giờ đã chọn" icon={Clock}>
        <NotifRow
          label="Bật chế độ không làm phiền"
          desc={state.quietEnabled ? `Tắt thông báo từ ${state.quietFrom} đến ${state.quietTo}` : "Luôn nhận thông báo"}
          checked={state.quietEnabled}
          onChange={v => set("quietEnabled", v)}
        />
        {state.quietEnabled && (
          <div className="px-5 pb-4 pt-1 flex items-center gap-4">
            <div className="space-y-1">
              <label className="text-xs text-gray-500 font-medium">Từ</label>
              <input type="time" value={state.quietFrom} onChange={e => set("quietFrom", e.target.value)}
                className="px-3 py-1.5 rounded-lg border border-gray-200 text-sm focus:border-[#16594A] outline-none" />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-gray-500 font-medium">Đến</label>
              <input type="time" value={state.quietTo} onChange={e => set("quietTo", e.target.value)}
                className="px-3 py-1.5 rounded-lg border border-gray-200 text-sm focus:border-[#16594A] outline-none" />
            </div>
            <div className="mt-5 text-xs text-gray-400">*Cảnh báo khẩn cấp AI vẫn được gửi</div>
          </div>
        )}
      </SectionCard>

      {/* ── Frequency ── */}
      <SectionCard title="Tần suất tóm tắt" subtitle="Nhóm các thông báo không khẩn cấp lại với nhau" icon={RefreshCw}>
        <div className="p-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
          {([
            { val: "realtime", label: "Thời gian thực", desc: "Nhận ngay khi có sự kiện" },
            { val: "hourly",   label: "Mỗi giờ",        desc: "Tóm tắt 1 lần mỗi giờ" },
            { val: "daily",    label: "Hàng ngày",       desc: "Tóm tắt lúc 07:00 sáng" },
          ] as const).map(opt => (
            <button key={opt.val} type="button"
              onClick={() => set("frequency", opt.val)}
              className={cn(
                "text-left p-3.5 rounded-xl border-2 transition-all",
                state.frequency === opt.val
                  ? "border-[#16594A] bg-[#16594A]/5"
                  : "border-gray-100 hover:border-gray-200"
              )}>
              <div className={cn("text-sm font-semibold", state.frequency === opt.val ? "text-[#16594A]" : "text-gray-700")}>
                {opt.label}
              </div>
              <div className="text-xs text-gray-400 mt-0.5">{opt.desc}</div>
            </button>
          ))}
        </div>
      </SectionCard>

      <div className="flex justify-end pt-2">
        <button type="button" onClick={onSaved}
          className="px-7 py-2.5 bg-[#16594A] text-white font-medium rounded-xl hover:bg-[#0f4034] transition-colors shadow-sm text-sm">
          Lưu cài đặt
        </button>
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────────────────────────
// SECURITY TAB
// ────────────────────────────────────────────────────────────────────────────

function PasswordStrength({ password }: { password: string }) {
  const checks = [
    { label: "Ít nhất 8 ký tự",      ok: password.length >= 8 },
    { label: "Chữ hoa (A-Z)",         ok: /[A-Z]/.test(password) },
    { label: "Chữ thường (a-z)",      ok: /[a-z]/.test(password) },
    { label: "Chữ số (0-9)",          ok: /[0-9]/.test(password) },
    { label: "Ký tự đặc biệt (!@#…)", ok: /[^A-Za-z0-9]/.test(password) },
  ];
  const score = checks.filter(c => c.ok).length;
  const levels = ["","Rất yếu","Yếu","Trung bình","Mạnh","Rất mạnh"];
  const colors = ["","bg-red-500","bg-orange-400","bg-yellow-400","bg-blue-500","bg-emerald-500"];

  if (!password) return null;

  return (
    <div className="mt-2 space-y-2">
      <div className="flex gap-1">
        {[1,2,3,4,5].map(i => (
          <div key={i} className={cn("h-1 flex-1 rounded-full transition-all", i <= score ? colors[score] : "bg-gray-200")} />
        ))}
      </div>
      <div className={cn("text-xs font-medium", score <= 2 ? "text-red-500" : score <= 3 ? "text-yellow-600" : "text-emerald-600")}>
        {levels[score]}
      </div>
      <div className="grid grid-cols-2 gap-1">
        {checks.map(c => (
          <div key={c.label} className={cn("flex items-center gap-1.5 text-xs", c.ok ? "text-emerald-600" : "text-gray-400")}>
            <CheckCircle2 size={11} className={c.ok ? "text-emerald-500" : "text-gray-300"} />
            {c.label}
          </div>
        ))}
      </div>
    </div>
  );
}

function SecurityTab({ onSaved }: { onSaved: () => void }) {
  const [pwForm, setPwForm] = useState({ current: "", next: "", confirm: "" });
  const [pwErrors, setPwErrors] = useState<Record<string, string>>({});
  const [pwTouched, setPwTouched] = useState<Record<string, boolean>>({});
  const [showPw, setShowPw] = useState({ current: false, next: false, confirm: false });
  const [twoFa, setTwoFa] = useState(false);

  const sessions = [
    { id: 1, device: "Chrome · Windows 11", location: "TP. Hồ Chí Minh", time: "Đang hoạt động", current: true },
    { id: 2, device: "Safari · iPhone 15",  location: "TP. Hồ Chí Minh", time: "2 giờ trước",    current: false },
    { id: 3, device: "Chrome · macOS",       location: "TP. Hồ Chí Minh", time: "Hôm qua 21:15", current: false },
  ];
  const [activeSessions, setActiveSessions] = useState(sessions);

  const pwRules = {
    current: () => !pwForm.current ? "Vui lòng nhập mật khẩu hiện tại" : null,
    next: () => {
      if (!pwForm.next) return "Vui lòng nhập mật khẩu mới";
      if (pwForm.next.length < 8) return "Mật khẩu phải có ít nhất 8 ký tự";
      if (!/[A-Z]/.test(pwForm.next)) return "Cần ít nhất 1 chữ hoa";
      if (!/[0-9]/.test(pwForm.next)) return "Cần ít nhất 1 chữ số";
      if (!/[^A-Za-z0-9]/.test(pwForm.next)) return "Cần ít nhất 1 ký tự đặc biệt";
      if (pwForm.next === pwForm.current) return "Mật khẩu mới không được trùng với mật khẩu cũ";
      return null;
    },
    confirm: () => {
      if (!pwForm.confirm) return "Vui lòng xác nhận mật khẩu mới";
      if (pwForm.confirm !== pwForm.next) return "Xác nhận mật khẩu không khớp";
      return null;
    },
  };

  const touchPw = (field: string) => {
    setPwTouched(prev => ({ ...prev, [field]: true }));
    const err = (pwRules as Record<string, () => string | null>)[field]?.();
    setPwErrors(prev => ({ ...prev, [field]: err ?? "" }));
  };

  const setPw = (field: string, value: string) => {
    setPwForm(prev => ({ ...prev, [field]: value }));
    if (pwTouched[field]) {
      const err = (pwRules as Record<string, () => string | null>)[field]?.();
      setPwErrors(prev => ({ ...prev, [field]: err ?? "" }));
    }
    // Re-validate confirm when 'next' changes
    if (field === "next" && pwTouched.confirm) {
      const confirmErr = pwForm.confirm !== value ? "Xác nhận mật khẩu không khớp" : "";
      setPwErrors(prev => ({ ...prev, confirm: confirmErr }));
    }
  };

  const handleChangePw = (e: React.FormEvent) => {
    e.preventDefault();
    setPwTouched({ current: true, next: true, confirm: true });
    const errs = validate(pwRules);
    setPwErrors(errs);
    if (Object.keys(errs).length === 0) {
      setPwForm({ current: "", next: "", confirm: "" });
      setPwTouched({});
      onSaved();
    }
  };

  const PwField = ({ field, label }: { field: "current" | "next" | "confirm"; label: string }) => (
    <FieldWrapper label={label} required error={pwTouched[field] ? pwErrors[field] : undefined}>
      <div className="relative">
        <input
          type={showPw[field] ? "text" : "password"}
          value={pwForm[field]}
          onChange={e => setPw(field, e.target.value)}
          onBlur={() => touchPw(field)}
          placeholder="••••••••"
          className={cn(
            "w-full px-4 pr-10 py-2.5 rounded-xl border outline-none transition-all text-sm",
            pwTouched[field] && pwErrors[field]
              ? "bg-red-50/30 border-red-300 focus:border-red-400"
              : "bg-white border-gray-200 focus:border-[#16594A] focus:ring-1 focus:ring-[#16594A]/30"
          )}
        />
        <button type="button" onClick={() => setShowPw(p => ({ ...p, [field]: !p[field] }))}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
          {showPw[field] ? <EyeOff size={15} /> : <Eye size={15} />}
        </button>
      </div>
      {field === "next" && <PasswordStrength password={pwForm.next} />}
    </FieldWrapper>
  );

  return (
    <div className="space-y-6">
      {/* Change password */}
      <SectionCard title="Đổi mật khẩu" subtitle="Cập nhật mật khẩu để bảo vệ tài khoản" icon={Lock}>
        <form onSubmit={handleChangePw} className="p-5 space-y-4" noValidate>
          <PwField field="current" label="Mật khẩu hiện tại" />
          <PwField field="next" label="Mật khẩu mới" />
          <PwField field="confirm" label="Xác nhận mật khẩu mới" />
          <div className="flex justify-end pt-1">
            <button type="submit"
              className="px-6 py-2.5 bg-[#16594A] text-white text-sm font-medium rounded-xl hover:bg-[#0f4034] transition-colors shadow-sm">
              Cập nhật mật khẩu
            </button>
          </div>
        </form>
      </SectionCard>

      {/* 2FA */}
      <SectionCard title="Xác thực 2 lớp (2FA)" subtitle="Tăng cường bảo mật bằng xác minh thêm" icon={Shield}>
        <div className="p-5">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", twoFa ? "bg-emerald-50" : "bg-gray-100")}>
                <Smartphone size={18} className={twoFa ? "text-emerald-600" : "text-gray-400"} />
              </div>
              <div>
                <div className="text-sm font-medium text-gray-800">Ứng dụng xác thực (TOTP)</div>
                <div className={cn("text-xs mt-0.5", twoFa ? "text-emerald-600 font-medium" : "text-gray-400")}>
                  {twoFa ? "✓ Đã bật" : "Chưa được cấu hình"}
                </div>
              </div>
            </div>
            <Toggle checked={twoFa} onChange={setTwoFa} />
          </div>
          {twoFa && (
            <div className="mt-4 p-3.5 bg-emerald-50 rounded-xl border border-emerald-100 text-xs text-emerald-700 space-y-1">
              <div className="font-semibold">2FA đã được kích hoạt</div>
              <div>Mỗi lần đăng nhập, bạn sẽ cần nhập mã từ ứng dụng Google Authenticator hoặc Authy.</div>
            </div>
          )}
          {!twoFa && (
            <div className="mt-4 p-3.5 bg-amber-50 rounded-xl border border-amber-100 text-xs text-amber-700 space-y-1">
              <div className="font-semibold flex items-center gap-1.5"><AlertTriangle size={12} />Khuyến nghị bật 2FA</div>
              <div>Bảo vệ tài khoản khỏi truy cập trái phép, đặc biệt quan trọng với dữ liệu bệnh nhân.</div>
            </div>
          )}
        </div>
      </SectionCard>

      {/* Sessions */}
      <SectionCard title="Phiên đăng nhập" subtitle="Quản lý các thiết bị đang đăng nhập" icon={Laptop}>
        <div className="divide-y divide-gray-50">
          {activeSessions.map(s => (
            <div key={s.id} className="flex items-center gap-3 px-5 py-3.5">
              <div className={cn("w-9 h-9 rounded-xl flex items-center justify-center shrink-0",
                s.current ? "bg-[#16594A]/10" : "bg-gray-100")}>
                <Monitor size={16} className={s.current ? "text-[#16594A]" : "text-gray-400"} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-gray-800 flex items-center gap-2">
                  {s.device}
                  {s.current && (
                    <span className="text-[10px] px-2 py-0.5 bg-emerald-50 text-emerald-600 rounded-full font-semibold">Hiện tại</span>
                  )}
                </div>
                <div className="text-xs text-gray-400">{s.location} · {s.time}</div>
              </div>
              {!s.current && (
                <button onClick={() => setActiveSessions(prev => prev.filter(x => x.id !== s.id))}
                  className="flex items-center gap-1.5 text-xs text-red-500 hover:text-red-600 px-2.5 py-1.5 rounded-lg hover:bg-red-50 transition-colors shrink-0">
                  <LogOut size={13} />
                  Đăng xuất
                </button>
              )}
            </div>
          ))}
        </div>
        {activeSessions.filter(s => !s.current).length > 0 && (
          <div className="px-5 pb-4 pt-1">
            <button
              onClick={() => setActiveSessions(prev => prev.filter(s => s.current))}
              className="text-sm text-red-500 hover:text-red-600 font-medium hover:underline">
              Đăng xuất tất cả thiết bị khác
            </button>
          </div>
        )}
      </SectionCard>
    </div>
  );
}

// ────────────────────────────────────────────────────────────────────────────
// MAIN COMPONENT
// ────────────────────────────────────────────────────────────────────────────

export function Settings() {
  const [activeTab, setActiveTab] = useState<"account" | "notifications" | "security">("account");
  const [toast, setToast] = useState(false);

  const showToast = () => {
    setToast(true);
    setTimeout(() => setToast(false), 2500);
  };

  const TABS = [
    { id: "account",       label: "Tài khoản",  icon: Camera },
    { id: "notifications", label: "Thông báo",  icon: Bell },
    { id: "security",      label: "Bảo mật",    icon: Shield },
  ] as const;

  return (
    <div className="p-6 md:p-8 max-w-4xl mx-auto space-y-7">
      <div>
        <h1 className="text-2xl font-bold text-[#16594A]" style={{ fontFamily: "Lora, serif" }}>Cài đặt hệ thống</h1>
        <p className="text-gray-500 mt-1">Quản lý tài khoản và tuỳ chọn cá nhân của bạn</p>
      </div>

      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
        {/* Tab bar */}
        <div className="flex border-b border-gray-100">
          {TABS.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex items-center gap-2 px-6 py-4 text-sm font-medium transition-all border-b-2 whitespace-nowrap",
                activeTab === tab.id
                  ? "border-[#16594A] text-[#16594A]"
                  : "border-transparent text-gray-500 hover:text-gray-800 hover:bg-gray-50"
              )}>
              <tab.icon size={15} />
              {tab.label}
            </button>
          ))}
        </div>

        <div className="p-6 md:p-8">
          {activeTab === "account"       && <AccountTab onSaved={showToast} />}
          {activeTab === "notifications" && <NotificationsTab onSaved={showToast} />}
          {activeTab === "security"      && <SecurityTab onSaved={showToast} />}
        </div>
      </div>

      <SaveToast show={toast} />
    </div>
  );
}
