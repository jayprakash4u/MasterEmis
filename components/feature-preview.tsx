import {
  BadgeCheck, BarChart3, BookOpen, BusFront, CalendarDays, Check, ClipboardList,
  FileText, GraduationCap, MapPin, MessageSquare, UserRound, Users, WalletCards,
} from "lucide-react";

export const featurePreviews = {
  admissions: {
    title: "Application pipeline", icon: ClipboardList,
    content: <div className="diagram-grid tri">{["Applied", "In review", "Enrolled"].map((stage, index) => <div key={stage}><b>{stage}</b><i /><span>{[12, 8, 5][index]} students</span></div>)}</div>,
  },
  records: {
    title: "Student profile", icon: UserRound,
    content: <div className="diagram-profile"><span><UserRound /></span><div><b>Daniel Lee</b><small>Grade 12 · Section A</small><em>Active student</em></div></div>,
  },
  attendance: {
    title: "Weekly attendance", icon: CalendarDays,
    content: <div className="attendance-layout"><div className="attendance-total"><strong>96%</strong><small>Present this week</small></div><div className="diagram-grid week">{["Mon", "Tue", "Wed", "Thu", "Fri"].map((day, index) => <div key={day}><span>{day}</span>{index === 3 ? <i /> : <Check />}</div>)}</div></div>,
  },
  staff: {
    title: "Staff directory", icon: Users,
    content: <div className="diagram-rows">{["A. Patel · Teacher", "S. Khan · Coordinator", "M. Reyes · Administrator"].map(person => <div key={person}><UserRound /><span>{person}</span></div>)}</div>,
  },
  timetable: {
    title: "Monday timetable", icon: CalendarDays,
    content: <div className="diagram-grid schedule">{["Math", "English", "Science", "Art", "History", "Library"].map(subject => <div key={subject}>{subject}</div>)}</div>,
  },
  exams: {
    title: "Upcoming exam", icon: FileText,
    content: <div className="diagram-exam"><strong>12<small> MAY</small></strong><div><b>Mathematics</b><small>09:00–10:30 · Hall A</small></div></div>,
  },
  results: {
    title: "Subject results", icon: GraduationCap,
    content: <div className="diagram-bars">{["Math", "English", "Science"].map((subject, index) => <div key={subject}><span>{subject}</span><meter min={0} max={100} value={[88, 79, 94][index]} /></div>)}</div>,
  },
  library: {
    title: "Library catalogue", icon: BookOpen,
    content: <div className="diagram-grid shelf">{["Fiction", "Science", "Reference"].map(book => <div key={book}><BookOpen /><span>{book}</span></div>)}</div>,
  },
  fees: {
    title: "Tuition invoice", icon: WalletCards,
    content: <div className="diagram-receipt"><div><span>Term tuition</span><b>Paid in full</b></div><BadgeCheck /></div>,
  },
  payroll: {
    title: "Payroll summary", icon: FileText,
    content: <div className="diagram-rows payroll">{["Gross pay", "Deductions", "Net pay"].map(label => <div key={label}><b>{label}</b><i /></div>)}</div>,
  },
  transport: {
    title: "Morning route", icon: BusFront,
    content: <div className="diagram-route"><BusFront /><div>{["North Gate", "Park Road", "Campus"].map(stop => <span key={stop}><MapPin />{stop}</span>)}</div></div>,
  },
  communication: {
    title: "Family updates", icon: MessageSquare,
    content: <div className="diagram-chat"><span>Reminder: tomorrow is sports day.</span><span>Thanks for the update!</span><span>See you at 9:00!</span></div>,
  },
  reports: {
    title: "Monthly overview", icon: BarChart3,
    content: <div className="diagram-report"><div><i /><i /><i /><i /><i /></div><span>82%<small>Fee collection</small></span></div>,
  },
};

export function FeaturePreview({ kind }: { kind: keyof typeof featurePreviews }) {
  const { title, icon: Icon, content } = featurePreviews[kind];
  const portrait = kind === "admissions" || kind === "records" || kind === "staff" || kind === "exams";
  return (
    <div className={`feature-preview diagram-${kind}`} aria-hidden="true">
      {portrait && <span className="diagram-portrait" />}
      <span className="diagram-accent"><Icon size={25} /></span>
      <div className="diagram-sheet">
        <div className="diagram-heading"><Icon size={17} /><strong>{title}</strong></div>
        {content}
      </div>
    </div>
  );
}
