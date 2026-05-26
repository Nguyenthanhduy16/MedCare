import React, { useState } from "react";
import { Link } from "react-router";
import { Search, Filter, Eye } from "lucide-react";
import { MOCK_PATIENTS } from "./mockData";
import { cn } from "./utils";

export function Patients() {
  const [searchTerm, setSearchTerm] = useState("");

  const patients = Object.values(MOCK_PATIENTS).filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#16594A]" style={{ fontFamily: "Lora, serif" }}>Danh sách Bệnh nhân</h1>
          <p className="text-gray-500 mt-1">Quản lý và tra cứu hồ sơ bệnh nhân</p>
        </div>
        <button className="px-5 py-2.5 bg-[#C85A32] text-white font-medium rounded-xl hover:bg-[#B34D2A] transition-colors shadow-sm">
          + Thêm bệnh nhân mới
        </button>
      </div>

      <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Tìm kiếm theo tên hoặc mã bệnh nhân..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border-transparent focus:bg-white focus:border-[#16594A] focus:ring-1 focus:ring-[#16594A] rounded-xl outline-none transition-all"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 border border-gray-200 rounded-xl text-gray-600 hover:bg-gray-50 transition-colors whitespace-nowrap">
          <Filter className="w-5 h-5" />
          Bộ lọc
        </button>
      </div>

      <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 text-[#16594A] text-sm uppercase tracking-wider">
                <th className="px-6 py-4 font-semibold">Bệnh nhân</th>
                <th className="px-6 py-4 font-semibold">Mã BN</th>
                <th className="px-6 py-4 font-semibold">Tuổi / Giới tính</th>
                <th className="px-6 py-4 font-semibold">Lần khám cuối</th>
                <th className="px-6 py-4 font-semibold">Trạng thái</th>
                <th className="px-6 py-4 text-right font-semibold">Hành động</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {patients.map((patient) => (
                <tr key={patient.id} className="hover:bg-gray-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img src={patient.avatar} alt="" className="w-10 h-10 rounded-full object-cover border border-gray-200" />
                      <span className="font-medium text-gray-900">{patient.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{patient.id}</td>
                  <td className="px-6 py-4 text-gray-600">{patient.age} / {patient.gender}</td>
                  <td className="px-6 py-4 text-gray-600">{patient.lastVisit}</td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-3 py-1 rounded-full text-xs font-medium border",
                      patient.status === "Ổn định" && "bg-green-50 text-green-700 border-green-200",
                      patient.status === "Cần theo dõi" && "bg-amber-50 text-amber-700 border-amber-200",
                      patient.status === "Khẩn cấp" && "bg-red-50 text-red-700 border-red-200"
                    )}>
                      {patient.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Link 
                      to={`/patients/${patient.id}`}
                      className="inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-[#16594A] bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <Eye className="w-4 h-4" />
                      Chi tiết
                    </Link>
                  </td>
                </tr>
              ))}
              {patients.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                    Không tìm thấy bệnh nhân nào khớp với tìm kiếm.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
