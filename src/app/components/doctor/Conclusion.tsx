import React from "react";
import { useParams, useNavigate } from "react-router";
import { CheckCircle2, Sparkles, AlertTriangle, FileText, Pill } from "lucide-react";
import { MOCK_PATIENTS } from "./mockData";

export function Conclusion() {
  const { id } = useParams();
  const navigate = useNavigate();
  const patient = id ? MOCK_PATIENTS[id] : null;

  if (!patient) return null;

  const handleSave = () => {
    navigate("/");
  };

  return (
    <div className="p-6 md:p-8 max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#16594A]" style={{ fontFamily: "Lora, serif" }}>Kết luận & Phác đồ điều trị</h1>
        <p className="text-gray-500 mt-1">Bệnh nhân: <span className="font-semibold text-gray-800">{patient.name}</span> ({patient.id})</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 items-start">
        <div className="flex-1 space-y-6 w-full">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-4">
            <h2 className="text-lg font-bold text-[#16594A] flex items-center gap-2" style={{ fontFamily: "Lora, serif" }}>
              <FileText className="w-5 h-5" />
              Chẩn đoán bệnh
            </h2>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Mã ICD-10 (Tùy chọn)</label>
              <input type="text" placeholder="Ví dụ: J01.9" className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-[#16594A] focus:bg-white" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Nội dung chẩn đoán <span className="text-red-500">*</span></label>
              <textarea 
                rows={3}
                placeholder="Mô tả chi tiết chẩn đoán..." 
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-[#16594A] focus:bg-white resize-y"
              ></textarea>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-4">
            <div className="flex justify-between items-center mb-2">
              <h2 className="text-lg font-bold text-[#16594A] flex items-center gap-2" style={{ fontFamily: "Lora, serif" }}>
                <Pill className="w-5 h-5" />
                Kê đơn thuốc
              </h2>
              <button className="text-sm font-medium text-[#C85A32] hover:underline">+ Thêm thuốc</button>
            </div>
            
            <div className="grid grid-cols-12 gap-3 items-start border border-gray-200 p-4 rounded-xl bg-gray-50">
              <div className="col-span-12 md:col-span-5">
                <label className="block text-xs font-medium text-gray-500 mb-1">Tên thuốc</label>
                <input type="text" defaultValue="Paracetamol 500mg" className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg outline-none text-sm" />
              </div>
              <div className="col-span-6 md:col-span-2">
                <label className="block text-xs font-medium text-gray-500 mb-1">Số lượng</label>
                <input type="number" defaultValue="20" className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg outline-none text-sm" />
              </div>
              <div className="col-span-6 md:col-span-2">
                <label className="block text-xs font-medium text-gray-500 mb-1">Đơn vị</label>
                <select className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg outline-none text-sm">
                  <option>Viên</option>
                  <option>Vỉ</option>
                  <option>Lọ</option>
                </select>
              </div>
              <div className="col-span-12 md:col-span-3">
                <label className="block text-xs font-medium text-gray-500 mb-1">Liều dùng</label>
                <input type="text" defaultValue="Ngày 2 lần, mỗi lần 1 viên" className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg outline-none text-sm" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 mt-4">Lời dặn của bác sĩ</label>
              <textarea 
                rows={2}
                placeholder="Ghi chú thêm cho bệnh nhân..." 
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-[#16594A] focus:bg-white resize-y"
              ></textarea>
            </div>
          </div>
        </div>

        <div className="w-full lg:w-96 bg-gradient-to-br from-[#16594A]/10 to-white p-1 rounded-2xl shadow-sm border border-gray-200">
          <div className="bg-white/80 backdrop-blur-sm rounded-xl p-5 h-full">
            <h2 className="text-lg font-bold text-[#16594A] flex items-center gap-2 mb-4" style={{ fontFamily: "Lora, serif" }}>
              <Sparkles className="w-5 h-5 text-[#C85A32]" />
              Phân tích từ AI
            </h2>

            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-green-50 border border-green-100">
                <h3 className="text-sm font-bold text-green-800 flex items-center gap-2 mb-1">
                  <CheckCircle2 className="w-4 h-4" /> Gợi ý phác đồ
                </h3>
                <p className="text-sm text-green-700">Dựa trên triệu chứng và tiền sử, chẩn đoán sơ bộ phù hợp. Gợi ý thêm xét nghiệm máu tổng quát (CBC) để loại trừ nhiễm trùng.</p>
              </div>

              {patient.allergies[0] !== "Không" && (
                <div className="p-4 rounded-xl bg-amber-50 border border-amber-200">
                  <h3 className="text-sm font-bold text-amber-800 flex items-center gap-2 mb-1">
                    <AlertTriangle className="w-4 h-4" /> Cảnh báo dị ứng
                  </h3>
                  <p className="text-sm text-amber-700">Bệnh nhân có tiền sử dị ứng với <span className="font-semibold">{patient.allergies.join(", ")}</span>. Vui lòng kiểm tra kỹ đơn thuốc trước khi kê.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex justify-end gap-4 mt-6">
        <button 
          onClick={() => navigate(-1)}
          className="px-6 py-2.5 font-medium text-gray-600 hover:bg-gray-50 rounded-xl transition-colors"
        >
          Hủy bỏ
        </button>
        <button 
          onClick={handleSave}
          className="px-6 py-2.5 bg-[#16594A] text-white font-medium rounded-xl hover:bg-[#0f4034] transition-colors shadow-sm"
        >
          Lưu kết luận & Hoàn tất
        </button>
      </div>
    </div>
  );
}
