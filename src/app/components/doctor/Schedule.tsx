import React, { useState, useMemo } from "react";
import { Link } from "react-router";
import { ChevronLeft, ChevronRight, Video, Clock, User } from "lucide-react";
import { MOCK_ALL_APPOINTMENTS, MOCK_PATIENTS, type Appointment } from "./mockData";
import { cn } from "./utils";

const TODAY = new Date(2026, 4, 21); // 2026-05-21

const TYPE_COLOR: Record<string, { bg: string; text: string; dot: string }> = {
  "Tái khám":                  { bg: "bg-blue-50",    text: "text-blue-700",    dot: "bg-blue-400" },
  "Tư vấn mới":                { bg: "bg-emerald-50", text: "text-emerald-700", dot: "bg-emerald-400" },
  "Đọc kết quả xét nghiệm":   { bg: "bg-amber-50",   text: "text-amber-700",   dot: "bg-amber-400" },
};

const VN_MONTHS = ["Tháng 1","Tháng 2","Tháng 3","Tháng 4","Tháng 5","Tháng 6",
                   "Tháng 7","Tháng 8","Tháng 9","Tháng 10","Tháng 11","Tháng 12"];
const VN_DAYS_SHORT = ["T2","T3","T4","T5","T6","T7","CN"];

function toDateKey(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
}

function sameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

// Monday-first day index (0=Mon … 6=Sun)
function mondayFirst(d: Date) { return (d.getDay() + 6) % 7; }

function getWeekStart(d: Date) {
  const s = new Date(d);
  s.setDate(d.getDate() - mondayFirst(d));
  s.setHours(0,0,0,0);
  return s;
}

// Build a map from date-key → appointments
function buildApptMap(apts: Appointment[]) {
  const map: Record<string, Appointment[]> = {};
  apts.forEach(a => { (map[a.date] ??= []).push(a); });
  return map;
}

const HOURS = Array.from({ length: 10 }, (_, i) => i + 8); // 08–17

// ── Appointment chip (compact, for week/month) ─────────────────────────────────
function ApptChip({ apt }: { apt: Appointment }) {
  const patient = MOCK_PATIENTS[apt.patientId];
  const style = TYPE_COLOR[apt.type] ?? { bg: "bg-gray-50", text: "text-gray-600", dot: "bg-gray-400" };
  return (
    <Link
      to={`/patients/${apt.patientId}`}
      className={`block rounded-md px-1.5 py-0.5 text-[10px] font-medium leading-tight truncate ${style.bg} ${style.text} hover:opacity-80 transition-opacity`}
      title={`${apt.time} · ${patient?.name} · ${apt.type}`}>
      {apt.time} {patient?.name?.split(" ").pop()}
    </Link>
  );
}

// ── Day View ──────────────────────────────────────────────────────────────────
function DayView({ date, apptMap }: { date: Date; apptMap: Record<string, Appointment[]> }) {
  const key = toDateKey(date);
  const dayApts = apptMap[key] ?? [];

  return (
    <div className="flex-1 overflow-y-auto p-4">
      {dayApts.length === 0 && (
        <div className="flex flex-col items-center justify-center py-16 text-gray-400">
          <Clock size={36} className="mb-3 opacity-40" />
          <p className="text-sm">Không có lịch khám trong ngày này</p>
        </div>
      )}
      <div className="space-y-6 relative">
        <div className="absolute top-0 bottom-0 left-[72px] border-l border-gray-100" />
        {HOURS.map(hour => {
          const hStr = String(hour).padStart(2,"0");
          const apts = dayApts.filter(a => a.time.startsWith(hStr));
          return (
            <div key={hour} className="flex gap-4 min-h-[72px] relative z-10">
              <div className="w-16 text-right text-gray-400 text-xs font-medium pt-1.5 shrink-0">
                {hStr}:00
              </div>
              <div className="flex-1">
                <div className="border-t border-dashed border-gray-200 mb-2" />
                {apts.length === 0
                  ? <p className="text-xs text-gray-300 italic pl-2">Trống</p>
                  : (
                    <div className="space-y-2 pl-2">
                      {apts.map(apt => {
                        const patient = MOCK_PATIENTS[apt.patientId];
                        const style = TYPE_COLOR[apt.type] ?? { bg:"bg-gray-50", text:"text-gray-600", dot:"bg-gray-400" };
                        return (
                          <Link key={apt.id} to={`/patients/${apt.patientId}`}
                            className="flex items-center gap-3 p-3 rounded-xl border border-gray-100 bg-white hover:border-[#16594A]/40 hover:shadow-sm transition-all group">
                            <img src={patient?.avatar} alt="" className="w-9 h-9 rounded-full object-cover shrink-0" />
                            <div className="flex-1 min-w-0">
                              <p className="font-semibold text-gray-900 text-sm group-hover:text-[#16594A] truncate">{patient?.name}</p>
                              <p className="text-xs text-gray-500 truncate">{apt.type}</p>
                            </div>
                            <div className="flex items-center gap-1 shrink-0">
                              <span className={`text-xs font-medium px-2 py-0.5 rounded-md ${style.bg} ${style.text}`}>
                                <Video className="inline w-3 h-3 mr-1" />{apt.time}
                              </span>
                              {apt.status === "Hoàn thành" && (
                                <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-green-50 text-green-600 font-medium">✓</span>
                              )}
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── Week View ─────────────────────────────────────────────────────────────────
function WeekView({ weekStart, apptMap }: { weekStart: Date; apptMap: Record<string, Appointment[]> }) {
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(weekStart);
    d.setDate(weekStart.getDate() + i);
    return d;
  });

  return (
    <div className="flex-1 overflow-auto">
      {/* Day header row */}
      <div className="grid border-b border-gray-100 bg-gray-50/60 sticky top-0 z-10"
        style={{ gridTemplateColumns: "56px repeat(7, 1fr)" }}>
        <div className="border-r border-gray-100" />
        {days.map((d, i) => {
          const isToday = sameDay(d, TODAY);
          return (
            <div key={i} className={`py-2 text-center border-r border-gray-100 last:border-r-0`}>
              <div className="text-[10px] text-gray-400 font-medium">{VN_DAYS_SHORT[i]}</div>
              <div className={cn(
                "mx-auto mt-0.5 w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold",
                isToday ? "bg-[#16594A] text-white" : "text-gray-700"
              )}>{d.getDate()}</div>
            </div>
          );
        })}
      </div>

      {/* Hour rows */}
      {HOURS.map(hour => {
        const hStr = String(hour).padStart(2,"0");
        return (
          <div key={hour} className="grid border-b border-gray-50"
            style={{ gridTemplateColumns: "56px repeat(7, 1fr)", minHeight: 64 }}>
            {/* Time label */}
            <div className="border-r border-gray-100 py-2 pr-2 text-right text-[10px] text-gray-400 font-medium leading-tight pt-2">
              {hStr}:00
            </div>
            {/* Day cells */}
            {days.map((d, di) => {
              const key = toDateKey(d);
              const apts = (apptMap[key] ?? []).filter(a => a.time.startsWith(hStr));
              const isToday = sameDay(d, TODAY);
              return (
                <div key={di}
                  className={cn(
                    "border-r border-gray-50 last:border-r-0 px-1 py-1 space-y-0.5",
                    isToday && "bg-[#16594A]/[0.03]"
                  )}>
                  {apts.map(apt => <ApptChip key={apt.id} apt={apt} />)}
                </div>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}

// ── Month View ────────────────────────────────────────────────────────────────
function MonthView({ year, month, apptMap, onDayClick }: {
  year: number; month: number;
  apptMap: Record<string, Appointment[]>;
  onDayClick: (d: Date) => void;
}) {
  const firstDay = new Date(year, month, 1);
  const totalDays = new Date(year, month + 1, 0).getDate();
  const startDow = mondayFirst(firstDay); // 0=Mon

  // Build calendar grid cells
  const cells: (Date | null)[] = [
    ...Array(startDow).fill(null),
    ...Array.from({ length: totalDays }, (_, i) => new Date(year, month, i + 1)),
  ];
  // Pad to full 6-row grid
  while (cells.length < 42) cells.push(null);

  return (
    <div className="flex-1 overflow-y-auto">
      {/* Week day header */}
      <div className="grid grid-cols-7 border-b border-gray-100 bg-gray-50/60 sticky top-0 z-10">
        {VN_DAYS_SHORT.map(d => (
          <div key={d} className="py-2 text-center text-[11px] font-semibold text-gray-400 border-r border-gray-100 last:border-r-0">
            {d}
          </div>
        ))}
      </div>

      {/* Calendar cells */}
      <div className="grid grid-cols-7">
        {cells.map((d, idx) => {
          if (!d) return (
            <div key={idx} className="border-b border-r border-gray-100 last:border-r-0 bg-gray-50/40 min-h-[80px]" />
          );
          const key = toDateKey(d);
          const apts = apptMap[key] ?? [];
          const isToday = sameDay(d, TODAY);
          const isCurrentMonth = d.getMonth() === month;

          return (
            <div key={idx}
              onClick={() => onDayClick(d)}
              className={cn(
                "border-b border-r border-gray-100 last:border-r-0 min-h-[80px] p-1.5 cursor-pointer transition-colors",
                isToday ? "bg-[#16594A]/[0.04]" : "hover:bg-gray-50",
                !isCurrentMonth && "opacity-40"
              )}>
              {/* Day number */}
              <div className={cn(
                "w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold mb-1 ml-auto",
                isToday ? "bg-[#16594A] text-white" : "text-gray-700"
              )}>
                {d.getDate()}
              </div>
              {/* Appointment chips */}
              <div className="space-y-0.5">
                {apts.slice(0, 2).map(apt => <ApptChip key={apt.id} apt={apt} />)}
                {apts.length > 2 && (
                  <div className="text-[10px] text-gray-400 pl-1 font-medium">+{apts.length - 2} khác</div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── Main Schedule component ───────────────────────────────────────────────────
export function Schedule() {
  const [filter, setFilter] = useState<"day" | "week" | "month">("day");
  const [currentDate, setCurrentDate] = useState(new Date(TODAY));

  const apptMap = useMemo(() => buildApptMap(MOCK_ALL_APPOINTMENTS), []);

  // Derived values
  const weekStart = useMemo(() => getWeekStart(currentDate), [currentDate]);
  const weekEnd   = useMemo(() => {
    const e = new Date(weekStart); e.setDate(weekStart.getDate() + 6); return e;
  }, [weekStart]);

  const navigate = (dir: 1 | -1) => {
    setCurrentDate(prev => {
      const d = new Date(prev);
      if (filter === "day")   d.setDate(d.getDate() + dir);
      if (filter === "week")  d.setDate(d.getDate() + dir * 7);
      if (filter === "month") d.setMonth(d.getMonth() + dir);
      return d;
    });
  };

  const goToday = () => setCurrentDate(new Date(TODAY));

  // Header date label
  const headerLabel = useMemo(() => {
    if (filter === "day") {
      return `${currentDate.getDate()} ${VN_MONTHS[currentDate.getMonth()]}, ${currentDate.getFullYear()}`;
    }
    if (filter === "week") {
      const sameMonth = weekStart.getMonth() === weekEnd.getMonth();
      if (sameMonth) {
        return `${weekStart.getDate()} – ${weekEnd.getDate()} ${VN_MONTHS[weekStart.getMonth()]}, ${weekStart.getFullYear()}`;
      }
      return `${weekStart.getDate()} ${VN_MONTHS[weekStart.getMonth()]} – ${weekEnd.getDate()} ${VN_MONTHS[weekEnd.getMonth()]}`;
    }
    return `${VN_MONTHS[currentDate.getMonth()]}, ${currentDate.getFullYear()}`;
  }, [filter, currentDate, weekStart, weekEnd]);

  // Count appointments shown in current view (for summary)
  const viewAptCount = useMemo(() => {
    if (filter === "day") return (apptMap[toDateKey(currentDate)] ?? []).length;
    if (filter === "week") {
      return Array.from({ length: 7 }, (_, i) => {
        const d = new Date(weekStart); d.setDate(weekStart.getDate() + i);
        return (apptMap[toDateKey(d)] ?? []).length;
      }).reduce((a,b) => a+b, 0);
    }
    const totalDays = new Date(currentDate.getFullYear(), currentDate.getMonth()+1, 0).getDate();
    return Array.from({ length: totalDays }, (_, i) => {
      const d = new Date(currentDate.getFullYear(), currentDate.getMonth(), i+1);
      return (apptMap[toDateKey(d)] ?? []).length;
    }).reduce((a,b) => a+b, 0);
  }, [filter, currentDate, weekStart, apptMap]);

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-5 h-full flex flex-col">
      {/* Top bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#16594A]" style={{ fontFamily: "Lora, serif" }}>Lịch trình làm việc</h1>
          <p className="text-gray-400 text-sm mt-0.5">
            {viewAptCount > 0 ? `${viewAptCount} lịch khám` : "Không có lịch khám"} trong khoảng thời gian này
          </p>
        </div>

        {/* View toggle */}
        <div className="flex bg-white rounded-xl p-1 border border-gray-200 shadow-sm gap-1">
          {(["day", "week", "month"] as const).map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={cn(
                "px-4 py-1.5 text-sm font-medium rounded-lg transition-all",
                filter === f
                  ? "bg-[#16594A] text-white shadow-sm"
                  : "text-gray-500 hover:text-[#16594A] hover:bg-gray-50"
              )}>
              {f === "day" ? "Ngày" : f === "week" ? "Tuần" : "Tháng"}
            </button>
          ))}
        </div>
      </div>

      {/* Calendar panel */}
      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm flex-1 overflow-hidden flex flex-col">
        {/* Navigation bar */}
        <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between bg-gray-50/40 shrink-0">
          <div className="flex items-center gap-1">
            <button onClick={() => navigate(-1)}
              className="p-1.5 hover:bg-gray-200 rounded-lg text-gray-500 transition-colors">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button onClick={() => navigate(1)}
              className="p-1.5 hover:bg-gray-200 rounded-lg text-gray-500 transition-colors">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <span className="font-semibold text-[#16594A] text-base">{headerLabel}</span>

          <button onClick={goToday}
            className="px-3 py-1.5 bg-[#16594A]/10 text-[#16594A] font-medium rounded-lg text-sm hover:bg-[#16594A]/20 transition-colors">
            Hôm nay
          </button>
        </div>

        {/* View content */}
        {filter === "day" && (
          <DayView date={currentDate} apptMap={apptMap} />
        )}
        {filter === "week" && (
          <WeekView weekStart={weekStart} apptMap={apptMap} />
        )}
        {filter === "month" && (
          <MonthView
            year={currentDate.getFullYear()}
            month={currentDate.getMonth()}
            apptMap={apptMap}
            onDayClick={d => { setCurrentDate(d); setFilter("day"); }}
          />
        )}
      </div>
    </div>
  );
}
