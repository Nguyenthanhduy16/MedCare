export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: "Nam" | "Nữ";
  bloodType: string;
  allergies: string[];
  lastVisit: string;
  status: "Ổn định" | "Cần theo dõi" | "Khẩn cấp";
  avatar: string;
  history: string[];
}

export interface Appointment {
  id: string;
  patientId: string;
  time: string;
  date: string;
  type: "Tái khám" | "Tư vấn mới" | "Đọc kết quả xét nghiệm";
  status: "Sắp tới" | "Hoàn thành" | "Đã hủy";
}

export interface AIAlert {
  id: string;
  patientId: string;
  message: string;
  severity: "high" | "medium";
  time: string;
}

export const MOCK_PATIENTS: Record<string, Patient> = {
  "P001": {
    id: "P001",
    name: "Nguyễn Văn An",
    age: 45,
    gender: "Nam",
    bloodType: "O+",
    allergies: ["Penicillin", "Phấn hoa"],
    lastVisit: "2026-05-10",
    status: "Cần theo dõi",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80",
    history: [
      "2026-05-10: Khám tổng quát, huyết áp hơi cao (140/90).",
      "2025-11-22: Điều trị viêm phế quản cấp.",
      "2025-06-15: Tái khám định kỳ, các chỉ số bình thường."
    ]
  },
  "P002": {
    id: "P002",
    name: "Trần Thị Bích",
    age: 62,
    gender: "Nữ",
    bloodType: "A+",
    allergies: ["Không"],
    lastVisit: "2026-05-15",
    status: "Khẩn cấp",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80",
    history: [
      "2026-05-15: Đau tức ngực, khó thở nhẹ. Đã chỉ định đo điện tâm đồ.",
      "2026-04-10: Kiểm tra tiểu đường tuýp 2, đường huyết ổn định.",
      "2025-12-05: Khám xương khớp, chẩn đoán thoái hóa khớp gối."
    ]
  },
  "P003": {
    id: "P003",
    name: "Lê Hoàng Cường",
    age: 28,
    gender: "Nam",
    bloodType: "B+",
    allergies: ["Hải sản"],
    lastVisit: "2026-05-18",
    status: "Ổn định",
    avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=150&q=80",
    history: [
      "2026-05-18: Khám da liễu, viêm da cơ địa mức độ nhẹ.",
      "2025-09-30: Rối loạn tiêu hóa cấp tính."
    ]
  },
  "P004": {
    id: "P004",
    name: "Phạm Thu Dung",
    age: 35,
    gender: "Nữ",
    bloodType: "AB+",
    allergies: ["Lạc"],
    lastVisit: "2026-04-20",
    status: "Ổn định",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80",
    history: [
      "2026-04-20: Khám thai định kỳ tuần 12, thai nhi phát triển bình thường."
    ]
  },
  "P005": {
    id: "P005",
    name: "Hoàng Văn Minh",
    age: 55,
    gender: "Nam",
    bloodType: "O-",
    allergies: ["Không"],
    lastVisit: "2026-05-01",
    status: "Cần theo dõi",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    history: [
      "2026-05-01: Tái khám mỡ máu, chỉ số cholesterol LDL vẫn ở mức cao."
    ]
  }
};

export const MOCK_APPOINTMENTS_TODAY: Appointment[] = [
  { id: "A1", patientId: "P001", time: "08:30", date: "2026-05-21", type: "Tái khám",                  status: "Hoàn thành" },
  { id: "A2", patientId: "P004", time: "09:15", date: "2026-05-21", type: "Đọc kết quả xét nghiệm",   status: "Hoàn thành" },
  { id: "A3", patientId: "P002", time: "10:00", date: "2026-05-21", type: "Tư vấn mới",               status: "Sắp tới" },
  { id: "A4", patientId: "P003", time: "14:00", date: "2026-05-21", type: "Tái khám",                  status: "Sắp tới" },
  { id: "A5", patientId: "P005", time: "15:30", date: "2026-05-21", type: "Đọc kết quả xét nghiệm",   status: "Sắp tới" },
];

export const MOCK_ALL_APPOINTMENTS: Appointment[] = [
  // 2026-05-18 (Mon)
  { id: "B1", patientId: "P001", time: "08:00", date: "2026-05-18", type: "Tái khám", status: "Hoàn thành" },
  { id: "B2", patientId: "P003", time: "10:30", date: "2026-05-18", type: "Tư vấn mới", status: "Hoàn thành" },
  { id: "B3", patientId: "P005", time: "14:00", date: "2026-05-18", type: "Tái khám", status: "Hoàn thành" },
  // 2026-05-19 (Tue)
  { id: "B4", patientId: "P002", time: "09:00", date: "2026-05-19", type: "Tư vấn mới", status: "Hoàn thành" },
  { id: "B5", patientId: "P004", time: "11:00", date: "2026-05-19", type: "Đọc kết quả xét nghiệm", status: "Hoàn thành" },
  { id: "B6", patientId: "P001", time: "15:00", date: "2026-05-19", type: "Tái khám", status: "Hoàn thành" },
  // 2026-05-20 (Wed)
  { id: "B7", patientId: "P003", time: "08:30", date: "2026-05-20", type: "Tái khám", status: "Hoàn thành" },
  { id: "B8", patientId: "P005", time: "13:00", date: "2026-05-20", type: "Đọc kết quả xét nghiệm", status: "Hoàn thành" },
  // 2026-05-21 (Thu) — today
  { id: "A1", patientId: "P001", time: "08:30", date: "2026-05-21", type: "Tái khám", status: "Sắp tới" },
  { id: "A2", patientId: "P004", time: "09:15", date: "2026-05-21", type: "Đọc kết quả xét nghiệm", status: "Sắp tới" },
  { id: "A3", patientId: "P002", time: "10:00", date: "2026-05-21", type: "Tư vấn mới", status: "Sắp tới" },
  { id: "A4", patientId: "P003", time: "14:00", date: "2026-05-21", type: "Tái khám", status: "Sắp tới" },
  { id: "A5", patientId: "P005", time: "15:30", date: "2026-05-21", type: "Đọc kết quả xét nghiệm", status: "Sắp tới" },
  // 2026-05-22 (Fri)
  { id: "B9",  patientId: "P002", time: "09:30", date: "2026-05-22", type: "Tái khám", status: "Sắp tới" },
  { id: "B10", patientId: "P001", time: "11:00", date: "2026-05-22", type: "Tư vấn mới", status: "Sắp tới" },
  { id: "B11", patientId: "P004", time: "14:30", date: "2026-05-22", type: "Đọc kết quả xét nghiệm", status: "Sắp tới" },
  // 2026-05-25 (Mon next week)
  { id: "C1", patientId: "P003", time: "08:00", date: "2026-05-25", type: "Tư vấn mới", status: "Sắp tới" },
  { id: "C2", patientId: "P005", time: "10:00", date: "2026-05-25", type: "Tái khám", status: "Sắp tới" },
  // 2026-05-26
  { id: "C3", patientId: "P001", time: "09:00", date: "2026-05-26", type: "Tái khám", status: "Sắp tới" },
  { id: "C4", patientId: "P002", time: "14:00", date: "2026-05-26", type: "Tư vấn mới", status: "Sắp tới" },
  // 2026-05-07
  { id: "D1", patientId: "P001", time: "08:00", date: "2026-05-07", type: "Tái khám", status: "Hoàn thành" },
  { id: "D2", patientId: "P003", time: "10:00", date: "2026-05-07", type: "Tư vấn mới", status: "Hoàn thành" },
  // 2026-05-12
  { id: "D3", patientId: "P004", time: "09:00", date: "2026-05-12", type: "Đọc kết quả xét nghiệm", status: "Hoàn thành" },
  { id: "D4", patientId: "P005", time: "11:30", date: "2026-05-12", type: "Tái khám", status: "Hoàn thành" },
  { id: "D5", patientId: "P002", time: "15:00", date: "2026-05-12", type: "Tư vấn mới", status: "Hoàn thành" },
  // 2026-05-14
  { id: "D6", patientId: "P001", time: "08:30", date: "2026-05-14", type: "Tư vấn mới", status: "Hoàn thành" },
  { id: "D7", patientId: "P003", time: "14:00", date: "2026-05-14", type: "Tái khám", status: "Hoàn thành" },
  // 2026-05-28
  { id: "E1", patientId: "P002", time: "09:00", date: "2026-05-28", type: "Tái khám", status: "Sắp tới" },
  { id: "E2", patientId: "P004", time: "11:00", date: "2026-05-28", type: "Tư vấn mới", status: "Sắp tới" },
  // 2026-05-29
  { id: "E3", patientId: "P001", time: "10:00", date: "2026-05-29", type: "Đọc kết quả xét nghiệm", status: "Sắp tới" },
  { id: "E4", patientId: "P005", time: "14:30", date: "2026-05-29", type: "Tái khám", status: "Sắp tới" },
];

export const MOCK_AI_ALERTS: AIAlert[] = [
  { id: "AL1", patientId: "P002", message: "Nhịp tim bất thường (110 bpm) được ghi nhận qua thiết bị đeo. Cần liên hệ khẩn cấp.", severity: "high", time: "07:15 Hôm nay" },
  { id: "AL2", patientId: "P001", message: "Huyết áp trung bình trong tuần có xu hướng tăng (145/95). Gợi ý điều chỉnh liều lượng thuốc.", severity: "medium", time: "18:30 Hôm qua" }
];

export const MOCK_STATS_CHART = [
  { name: 'T2', caKham: 12 },
  { name: 'T3', caKham: 19 },
  { name: 'T4', caKham: 15 },
  { name: 'T5', caKham: 22 },
  { name: 'T6', caKham: 18 },
  { name: 'T7', caKham: 25 },
  { name: 'CN', caKham: 10 },
];
