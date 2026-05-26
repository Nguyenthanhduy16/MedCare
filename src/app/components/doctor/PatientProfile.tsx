import React from "react";
import { useParams, Link, useNavigate } from "react-router";
import { ArrowLeft, Video, AlertCircle, FileText, Calendar } from "lucide-react";
import { MOCK_PATIENTS } from "./mockData";

export function PatientProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const patient = id ? MOCK_PATIENTS[id] : null;

  if (!patient) {
    return (
      <div className="p-8 text-center text-gray-500">
        Không tìm thấy bệnh nhân.
      </div>
    );
  }

  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto space-y-6">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-500 hover:text-[#16594A] transition-colors font-medium"
      >
        <ArrowLeft className="w-4 h-4" />
        Quay lại
      </button>

      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden flex flex-col md:flex-row">
        <div className="w-full md:w-1/3 bg-gray-50 p-6 flex flex-col items-center border-b md:border-b-0 md:border-r border-gray-200">
          <img src={patient.avatar} alt={patient.name} className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-sm mb-4" />
          <h2 className="text-xl font-bold text-[#16594A]" style={{ fontFamily: "Lora, serif" }}>{patient.name}</h2>
          <p className="text-gray-500 mb-6">{patient.id}</p>
          
          <Link 
            to={`/consultation/${patient.id}`}
            className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-[#C85A32] text-white font-medium rounded-xl hover:bg-[#B34D2A] transition-colors shadow-sm"
          >
            <Video className="w-5 h-5" />
            Bắt đầu tư vấn trực tuyến
          </Link>
        </div>

        <div className="flex-1 p-6 md:p-8">
          <div className="grid grid-cols-2 gap-6 mb-8">
            <InfoItem label="Tuổi" value={`${patient.age} tuổi`} />
            <InfoItem label="Giới tính" value={patient.gender} />
            <InfoItem label="Nhóm máu" value={patient.bloodType} />
            <InfoItem label="Trạng thái" value={patient.status} valueColor={
              patient.status === "Khẩn cấp" ? "text-red-600 font-semibold" : 
              patient.status === "Cần theo dõi" ? "text-amber-600 font-semibold" : 
              "text-green-600 font-semibold"
            } />
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-bold text-[#16594A] flex items-center gap-2 mb-3" style={{ fontFamily: "Lora, serif" }}>
                <AlertCircle className="w-5 h-5" />
                Dị ứng
              </h3>
              <div className="flex flex-wrap gap-2">
                {patient.allergies.map((allergy, i) => (
                  <span key={i} className="px-3 py-1 bg-red-50 text-red-700 rounded-lg text-sm font-medium border border-red-100">
                    {allergy}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-bold text-[#16594A] flex items-center gap-2 mb-4" style={{ fontFamily: "Lora, serif" }}>
                <FileText className="w-5 h-5" />
                Lịch sử khám bệnh
              </h3>
              <div className="space-y-4">
                {patient.history.map((record, i) => {
                  const [date, ...desc] = record.split(':');
                  return (
                    <div key={i} className="flex gap-4 items-start p-4 rounded-xl border border-gray-200 bg-gray-50">
                      <div className="p-2 bg-white rounded-lg border border-gray-200 text-[#16594A]">
                        <Calendar className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">{date}</p>
                        <p className="text-gray-600 text-sm mt-1">{desc.join(':')}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoItem({ label, value, valueColor = "text-gray-900" }: { label: string, value: string, valueColor?: string }) {
  return (
    <div>
      <p className="text-sm text-gray-500 mb-1">{label}</p>
      <p className={`font-medium ${valueColor}`}>{value}</p>
    </div>
  );
}
