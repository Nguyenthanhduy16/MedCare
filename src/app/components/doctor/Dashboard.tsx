import React from "react";
import { Link } from "react-router";
import { Users, CalendarClock, MessageSquare, AlertTriangle, ChevronRight, Clock } from "lucide-react";
import { MOCK_APPOINTMENTS_TODAY, MOCK_AI_ALERTS, MOCK_PATIENTS } from "./mockData";
import { cn } from "./utils";

export function Dashboard() {
  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-[#16594A]" style={{ fontFamily: "Lora, serif" }}>Chào buổi sáng, Bác sĩ! 👋</h1>
        <p className="text-gray-500 mt-2">Hôm nay bạn có {MOCK_APPOINTMENTS_TODAY.length} ca khám và 2 cảnh báo mới cần chú ý.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-[#16594A]/10 flex items-center justify-center text-[#16594A]">
            <CalendarClock className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Ca khám hôm nay</p>
            <p className="text-2xl font-bold text-[#16594A]">{MOCK_APPOINTMENTS_TODAY.length}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-orange-50 flex items-center justify-center text-[#C85A32]">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Bệnh nhân mới tuần này</p>
            <p className="text-2xl font-bold text-[#16594A]">12</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
            <MessageSquare className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Tin nhắn chưa đọc</p>
            <p className="text-2xl font-bold text-[#16594A]">5</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
          <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-[#FFF5F2]">
            <h2 className="font-semibold text-[#C85A32] flex items-center gap-2">
              <AlertTriangle className="w-5 h-5" />
              Cảnh báo từ AI
            </h2>
          </div>
          <div className="p-2 flex-1">
            {MOCK_AI_ALERTS.map((alert) => {
              const patient = MOCK_PATIENTS[alert.patientId];
              return (
                <Link
                  key={alert.id}
                  to={`/patients/${alert.patientId}`}
                  className="flex gap-4 p-4 hover:bg-gray-50 rounded-xl transition-colors group"
                >
                  <img src={patient.avatar} alt={patient.name} className="w-12 h-12 rounded-full object-cover shrink-0" />
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <h3 className="font-medium text-[#16594A] group-hover:text-[#C85A32] transition-colors">{patient.name}</h3>
                      <span className="text-xs text-gray-400">{alert.time}</span>
                    </div>
                    <p className={cn(
                      "text-sm mt-1 leading-snug",
                      alert.severity === "high" ? "text-red-600 font-medium" : "text-gray-600"
                    )}>
                      {alert.message}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
          <div className="p-5 border-b border-gray-100 flex justify-between items-center">
            <h2 className="font-semibold text-[#16594A] flex items-center gap-2">
              <Clock className="w-5 h-5" />
              Lịch khám hôm nay
            </h2>
            <Link to="/schedule" className="text-sm font-medium text-[#16594A] hover:underline">Xem tất cả</Link>
          </div>
          <div className="p-2 flex-1">
            {MOCK_APPOINTMENTS_TODAY.map((apt) => {
              const patient = MOCK_PATIENTS[apt.patientId];
              return (
                <Link
                  key={apt.id}
                  to={`/patients/${apt.patientId}`}
                  className="flex items-center gap-4 p-4 hover:bg-gray-50 rounded-xl transition-colors group"
                >
                  <div className="w-16 text-center shrink-0">
                    <p className="font-bold text-[#16594A]">{apt.time}</p>
                  </div>
                  <div className="w-[2px] h-10 bg-gray-200 shrink-0" />
                  <div className="flex-1 flex justify-between items-center">
                    <div>
                      <h3 className="font-medium text-gray-800 group-hover:text-[#16594A] transition-colors">{patient.name}</h3>
                      <p className="text-sm text-gray-500">{apt.type}</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-[#16594A]" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
