import React, { useState, useRef, useEffect } from "react";
import { Outlet, NavLink, useLocation, useNavigate } from "react-router";
import {
  LayoutDashboard, Calendar, Users, BarChart3, Settings,
  Stethoscope, LogOut, MessageSquare, Bell,
  User, ChevronDown, Shield, HelpCircle,
  AlertTriangle, CheckCircle2, X, Clock,
} from "lucide-react";
import { cn } from "./utils";
import { MOCK_AI_ALERTS, MOCK_APPOINTMENTS_TODAY, MOCK_PATIENTS } from "./mockData";

const NAV_ITEMS = [
  { path: "/",              label: "Tổng quan",        icon: LayoutDashboard },
  { path: "/conversations", label: "Hội thoại",        icon: MessageSquare },
  { path: "/schedule",      label: "Lịch trình",       icon: Calendar },
  { path: "/patients",      label: "Bệnh nhân",        icon: Users },
  { path: "/statistics",    label: "Thống kê",         icon: BarChart3 },
  { path: "/settings",      label: "Cài đặt",          icon: Settings },
];

// ── Notification panel ────────────────────────────────────────────────────────

interface NotifItem {
  id: string;
  type: "alert_high" | "alert_medium" | "appointment" | "system";
  title: string;
  desc: string;
  time: string;
  read: boolean;
}

function buildNotifications(): NotifItem[] {
  const items: NotifItem[] = [];

  MOCK_AI_ALERTS.forEach(a => {
    const patient = MOCK_PATIENTS[a.patientId];
    items.push({
      id: a.id,
      type: a.severity === "high" ? "alert_high" : "alert_medium",
      title: a.severity === "high" ? "Cảnh báo khẩn cấp AI" : "Cảnh báo sức khỏe AI",
      desc: `${patient?.name ?? a.patientId}: ${a.message}`,
      time: a.time,
      read: false,
    });
  });

  const upcoming = MOCK_APPOINTMENTS_TODAY.filter(a => a.status === "Sắp tới").slice(0, 3);
  upcoming.forEach(a => {
    const patient = MOCK_PATIENTS[a.patientId];
    items.push({
      id: a.id,
      type: "appointment",
      title: "Lịch khám sắp tới",
      desc: `${a.time} · ${patient?.name ?? a.patientId} · ${a.type}`,
      time: "Hôm nay",
      read: true,
    });
  });

  items.push({
    id: "sys1",
    type: "system",
    title: "Cập nhật hệ thống",
    desc: "MedCare v2.1 đã sẵn sàng. Nhiều cải tiến về hiệu năng.",
    time: "2 ngày trước",
    read: true,
  });

  return items;
}

function NotificationPanel({ onClose }: { onClose: () => void }) {
  const [items, setItems] = useState<NotifItem[]>(buildNotifications);

  const unreadCount = items.filter(i => !i.read).length;

  const markAllRead = () => setItems(prev => prev.map(i => ({ ...i, read: true })));
  const dismiss = (id: string) => setItems(prev => prev.filter(i => i.id !== id));
  const markRead = (id: string) => setItems(prev => prev.map(i => i.id === id ? { ...i, read: true } : i));

  const iconFor = (type: NotifItem["type"]) => {
    if (type === "alert_high")   return <AlertTriangle size={14} className="text-red-500" />;
    if (type === "alert_medium") return <AlertTriangle size={14} className="text-amber-500" />;
    if (type === "appointment")  return <Clock size={14} className="text-blue-500" />;
    return <CheckCircle2 size={14} className="text-gray-400" />;
  };

  const bgFor = (type: NotifItem["type"]) => {
    if (type === "alert_high")   return "bg-red-50";
    if (type === "alert_medium") return "bg-amber-50";
    if (type === "appointment")  return "bg-blue-50";
    return "bg-gray-50";
  };

  return (
    <div className="absolute right-0 top-full mt-2 w-96 bg-white rounded-2xl border border-gray-200 shadow-2xl z-50 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <Bell size={16} className="text-[#16594A]" />
          <span className="font-semibold text-gray-800 text-sm">Thông báo</span>
          {unreadCount > 0 && (
            <span className="text-[10px] bg-red-500 text-white px-1.5 py-0.5 rounded-full font-bold">{unreadCount}</span>
          )}
        </div>
        <div className="flex items-center gap-2">
          {unreadCount > 0 && (
            <button onClick={markAllRead} className="text-xs text-[#16594A] hover:underline font-medium">
              Đánh dấu đọc tất cả
            </button>
          )}
          <button onClick={onClose} className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-gray-100 text-gray-400 transition-colors">
            <X size={14} />
          </button>
        </div>
      </div>

      {/* Items */}
      <div className="max-h-96 overflow-y-auto divide-y divide-gray-50">
        {items.length === 0 ? (
          <div className="py-12 text-center text-sm text-gray-400">
            <Bell size={28} className="mx-auto mb-2 opacity-30" />
            Không có thông báo nào
          </div>
        ) : (
          items.map(item => (
            <div
              key={item.id}
              onClick={() => markRead(item.id)}
              className={cn(
                "flex items-start gap-3 px-5 py-3.5 cursor-pointer hover:bg-gray-50 transition-colors",
                !item.read && "bg-[#16594A]/3"
              )}
            >
              <div className={cn("w-7 h-7 rounded-xl flex items-center justify-center shrink-0 mt-0.5", bgFor(item.type))}>
                {iconFor(item.type)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-semibold text-gray-700">{item.title}</span>
                  {!item.read && <span className="w-1.5 h-1.5 rounded-full bg-[#16594A] shrink-0" />}
                </div>
                <p className="text-xs text-gray-500 mt-0.5 line-clamp-2 leading-relaxed">{item.desc}</p>
                <span className="text-[10px] text-gray-400 mt-1 block">{item.time}</span>
              </div>
              <button
                onClick={e => { e.stopPropagation(); dismiss(item.id); }}
                className="w-5 h-5 flex items-center justify-center rounded text-gray-300 hover:text-gray-500 hover:bg-gray-100 transition-colors shrink-0 mt-0.5"
              >
                <X size={11} />
              </button>
            </div>
          ))
        )}
      </div>

      {/* Footer */}
      <div className="px-5 py-3 border-t border-gray-100 bg-gray-50/60">
        <button className="text-xs text-[#16594A] font-medium hover:underline w-full text-center">
          Xem tất cả thông báo
        </button>
      </div>
    </div>
  );
}

function useClickOutside(ref: React.RefObject<HTMLElement | null>, handler: () => void) {
  useEffect(() => {
    const listener = (e: MouseEvent) => {
      if (!ref.current || ref.current.contains(e.target as Node)) return;
      handler();
    };
    document.addEventListener("mousedown", listener);
    return () => document.removeEventListener("mousedown", listener);
  }, [ref, handler]);
}

// ── User dropdown ─────────────────────────────────────────────────────────────

function UserDropdown({ userName, onLogout }: { userName: string; onLogout: () => void }) {
  const [open, setOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const show = () => { if (timer.current) clearTimeout(timer.current); setOpen(true); };
  const hide = () => { timer.current = setTimeout(() => setOpen(false), 150); };

  const menuItems = [
    { icon: User,    label: "Thông tin cá nhân",    onClick: () => setOpen(false) },
    { icon: Shield,  label: "Bảo mật tài khoản",    onClick: () => setOpen(false) },
    { icon: Settings,label: "Cài đặt",               onClick: () => setOpen(false) },
    { icon: HelpCircle, label: "Trợ giúp & Hỗ trợ", onClick: () => setOpen(false) },
  ];

  const initials = userName
    .split(" ")
    .slice(-2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  return (
    <div className="relative" onMouseEnter={show} onMouseLeave={hide}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2.5 px-2 py-1.5 rounded-xl hover:bg-gray-100 transition-colors"
      >
        <img
          src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=150&q=80"
          alt="Avatar"
          className="w-8 h-8 rounded-full object-cover border-2 border-[#16594A]/20"
        />
        <div className="hidden md:block text-left">
          <p className="text-sm font-semibold text-gray-800 leading-tight truncate max-w-[120px]">
            {userName || "Bác sĩ"}
          </p>
          <p className="text-[10px] text-gray-400">Bác sĩ chuyên khoa</p>
        </div>
        <ChevronDown
          size={14}
          className={`text-gray-400 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div
          className="absolute right-0 top-full mt-1.5 w-56 bg-white rounded-2xl border border-gray-200 shadow-xl z-50 overflow-hidden"
          onMouseEnter={show}
          onMouseLeave={hide}
        >
          {/* Header */}
          <div className="px-4 py-3.5 bg-gradient-to-r from-[#16594A]/8 to-transparent border-b border-gray-100">
            <div className="flex items-center gap-3">
              <img
                src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=150&q=80"
                alt="Avatar"
                className="w-10 h-10 rounded-full object-cover border-2 border-[#16594A]/20"
              />
              <div className="min-w-0">
                <p className="text-sm font-bold text-gray-900 truncate">{userName || "Bác sĩ"}</p>
                <span className="inline-block text-[10px] bg-[#16594A]/10 text-[#16594A] px-2 py-0.5 rounded-full font-medium mt-0.5">
                  Bác sĩ chuyên khoa
                </span>
              </div>
            </div>
          </div>

          {/* Menu items */}
          <div className="py-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  onClick={item.onClick}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 hover:bg-gray-50 hover:text-[#16594A] transition-colors"
                >
                  <Icon size={15} className="text-gray-400" />
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Logout */}
          <div className="border-t border-gray-100 py-1">
            <button
              onClick={() => { onLogout(); setOpen(false); }}
              className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors"
            >
              <LogOut size={15} />
              Đăng xuất
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export function Layout({ onLogout, userName }: { onLogout: () => void; userName: string }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [notifOpen, setNotifOpen] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);

  useClickOutside(notifRef, () => setNotifOpen(false));

  const currentNav = NAV_ITEMS.find((n) =>
    n.path === "/" ? location.pathname === "/" : location.pathname.startsWith(n.path)
  );
  const pageTitle = currentNav?.label ?? "MedCare";

  const notifCount = buildNotifications().filter(n => !n.read).length;

  return (
    <div className="flex h-screen overflow-hidden bg-[#F9F6F0] text-gray-900 font-sans">
      {/* ── Sidebar ── */}
      <aside className="w-60 bg-white border-r border-gray-100 flex flex-col shadow-sm hidden md:flex shrink-0">
        {/* Logo */}
        <button
          onClick={() => navigate("/")}
          className="p-5 flex items-center gap-3 text-[#16594A] border-b border-gray-50 hover:bg-[#16594A]/5 transition-colors w-full text-left"
        >
          <div className="p-2 bg-[#16594A]/10 rounded-lg">
            <Stethoscope className="w-5 h-5" />
          </div>
          <span className="font-bold text-lg tracking-tight" style={{ fontFamily: "Lora, serif" }}>
            MedCare
          </span>
        </button>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all",
                  isActive
                    ? "bg-[#16594A] text-white shadow-sm shadow-[#16594A]/20"
                    : "text-gray-500 hover:bg-[#16594A]/6 hover:text-[#16594A]"
                )
              }
            >
              <item.icon className="w-4 h-4 shrink-0" />
              {item.label}
              {item.path === "/conversations" && (
                <span className="ml-auto text-[10px] bg-[#C85A32] text-white px-1.5 py-0.5 rounded-full font-bold">3</span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Bottom hint */}
        <div className="px-4 py-3 border-t border-gray-100">
          <p className="text-[10px] text-gray-400 text-center">MedCare v2.0 · Phiên bản bác sĩ</p>
        </div>
      </aside>

      {/* ── Main ── */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Top header */}
        <header className="bg-white border-b border-gray-100 px-6 py-3 flex items-center justify-between shrink-0 z-20">
          {/* Left: page title */}
          <div className="flex items-center gap-3">
            <div className="hidden md:block">
              <h1 className="text-base font-bold text-gray-900" style={{ fontFamily: "Lora, serif" }}>
                {pageTitle}
              </h1>
              <p className="text-[11px] text-gray-400">Thứ Sáu, 22/05/2026 · MedCare Hoàn Kiếm</p>
            </div>
            {/* Mobile logo */}
            <div className="flex md:hidden items-center gap-2 text-[#16594A]">
              <Stethoscope className="w-5 h-5" />
              <span className="font-bold" style={{ fontFamily: "Lora, serif" }}>MedCare</span>
            </div>
          </div>

          {/* Right: actions + user */}
          <div className="flex items-center gap-1">
            {/* Notifications */}
            <div className="relative" ref={notifRef}>
              <button
                onClick={() => setNotifOpen(prev => !prev)}
                className="relative w-9 h-9 flex items-center justify-center rounded-xl hover:bg-gray-100 transition-colors text-gray-500"
                title="Thông báo"
              >
                <Bell size={17} />
                {notifCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white" />
                )}
              </button>
              {notifOpen && <NotificationPanel onClose={() => setNotifOpen(false)} />}
            </div>

            <div className="w-px h-5 bg-gray-200 mx-2" />

            {/* User dropdown */}
            <UserDropdown userName={userName} onLogout={onLogout} />
          </div>
        </header>

        {/* Page content */}
        <div className="flex-1 overflow-y-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
