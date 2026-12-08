export type Patient = { id: string; name: string; email: string; phone: string; age: number; gender: string; department: string; status: "Active" | "Discharged" | "Waiting" };
export const initialPatients: Patient[] = [
  { id: "PT-1048", name: "Olivia Rhye", email: "olivia@example.com", phone: "+91 98765 43210", age: 32, gender: "Female", department: "Cardiology", status: "Active" },
  { id: "PT-1047", name: "Phoenix Baker", email: "phoenix@example.com", phone: "+91 98765 43211", age: 28, gender: "Male", department: "Neurology", status: "Waiting" },
  { id: "PT-1046", name: "Lana Steiner", email: "lana@example.com", phone: "+91 98765 43212", age: 45, gender: "Female", department: "Orthopedics", status: "Active" },
  { id: "PT-1045", name: "Demi Wilkinson", email: "demi@example.com", phone: "+91 98765 43213", age: 51, gender: "Female", department: "Pediatrics", status: "Discharged" },
  { id: "PT-1044", name: "Candice Wu", email: "candice@example.com", phone: "+91 98765 43214", age: 39, gender: "Female", department: "Dermatology", status: "Active" },
  { id: "PT-1043", name: "Natali Craig", email: "natali@example.com", phone: "+91 98765 43215", age: 24, gender: "Male", department: "Cardiology", status: "Waiting" }
];
export const appointments = [
  { time: "09:00 AM", name: "Olivia Rhye", doctor: "Dr. Sarah Johnson", dept: "Cardiology", status: "Confirmed" },
  { time: "09:30 AM", name: "Phoenix Baker", doctor: "Dr. Michael Chen", dept: "Neurology", status: "Waiting" },
  { time: "10:15 AM", name: "Lana Steiner", doctor: "Dr. Emily Davis", dept: "Orthopedics", status: "Confirmed" },
  { time: "11:00 AM", name: "Demi Wilkinson", doctor: "Dr. James Wilson", dept: "Pediatrics", status: "Cancelled" }
];
export const doctors = [
  { name: "Dr. Sarah Johnson", specialty: "Cardiologist", patients: 24, status: "Available", initials: "SJ" },
  { name: "Dr. Michael Chen", specialty: "Neurologist", patients: 18, status: "In surgery", initials: "MC" },
  { name: "Dr. Emily Davis", specialty: "Orthopedic", patients: 21, status: "Available", initials: "ED" },
  { name: "Dr. James Wilson", specialty: "Pediatrician", patients: 16, status: "On leave", initials: "JW" }
];