import React, { useRef } from "react";
import { Users, Video, ActivitySquare, TrendingUp } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { MOCK_STATS_CHART } from "./mockData";

export function Statistics() {
  const uid = useRef(Math.random().toString(36).slice(2)).current;
  const gradId = `cakham-${uid}`;

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-[#16594A]" style={{ fontFamily: "Lora, serif" }}>Thống kê & Báo cáo</h1>
        <p className="text-gray-500 mt-1">Tổng quan hoạt động phòng khám trong tháng</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Tổng bệnh nhân mới"
          value="142"
          trend="+12%"
          trendUp={true}
          icon={Users}
          color="text-[#16594A]"
          bgColor="bg-[#16594A]/10"
        />
        <StatCard
          title="Tổng ca tư vấn trực tuyến"
          value="385"
          trend="+5%"
          trendUp={true}
          icon={Video}
          color="text-[#C85A32]"
          bgColor="bg-orange-50"
        />
        <StatCard
          title="Tỉ lệ chẩn đoán chính xác (AI)"
          value="94.2%"
          trend="+1.2%"
          trendUp={true}
          icon={ActivitySquare}
          color="text-emerald-600"
          bgColor="bg-emerald-50"
        />
        <StatCard
          title="Tỉ lệ hủy lịch"
          value="3.1%"
          trend="-0.5%"
          trendUp={false}
          icon={TrendingUp}
          color="text-red-600"
          bgColor="bg-red-50"
        />
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div className="mb-6">
          <h2 className="text-lg font-bold text-[#16594A]" style={{ fontFamily: "Lora, serif" }}>Số lượng ca bệnh theo thời gian (Tuần này)</h2>
        </div>
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={MOCK_STATS_CHART}
              margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#16594A" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#16594A" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
              <Tooltip
                contentStyle={{ borderRadius: '12px', border: '1px solid #f3f4f6', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Area key="caKham" type="monotone" dataKey="caKham" stroke="#16594A" strokeWidth={3} fillOpacity={1} fill={`url(#${gradId})`} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, trend, trendUp, icon: Icon, color, bgColor }: any) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col gap-4">
      <div className="flex justify-between items-start">
        <div className={`p-3 rounded-xl ${bgColor} ${color}`}>
          <Icon className="w-6 h-6" />
        </div>
        <span className={`text-sm font-medium px-2 py-1 rounded-full ${trendUp ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
          {trend}
        </span>
      </div>
      <div>
        <p className="text-2xl font-bold text-gray-900">{value}</p>
        <p className="text-sm text-gray-500 mt-1">{title}</p>
      </div>
    </div>
  );
}
