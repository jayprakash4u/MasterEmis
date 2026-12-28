import { BookOpen, GraduationCap, MessageSquare, WalletCards } from "lucide-react";

export const featureGroups = [
  { id: "student-administration", title: "Student administration", icon: GraduationCap, intro: "Keep enrollment, student records, and attendance together from day one.", modules: ["admissions", "records", "attendance"] },
  { id: "academics", title: "Academics", icon: BookOpen, intro: "Give academic teams a place to coordinate schedules, assessments, and learning resources.", modules: ["timetable", "exams", "results", "library"] },
  { id: "finance-operations", title: "Finance & operations", icon: WalletCards, intro: "Organize the fees, people, and campus services that keep the institution running.", modules: ["fees", "staff", "payroll", "transport"] },
  { id: "communication-reports", title: "Communication & reports", icon: MessageSquare, intro: "Share updates with your school community and give teams a clearer view of daily activity.", modules: ["communication", "reports"] },
];
