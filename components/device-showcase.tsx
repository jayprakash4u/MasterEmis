import {
  Bell, BookOpen, CalendarCheck, CalendarDays, ClipboardList, GraduationCap, LayoutDashboard,
  Menu, Users, WalletCards,
} from "lucide-react";

const devices = [
  { key: "desktop", label: "Desktop" },
  { key: "tablet", label: "Tablet" },
  { key: "mobile", label: "Mobile" },
] as const;

const navigation = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "Students", icon: GraduationCap },
  { label: "Exams", icon: ClipboardList },
  { label: "Library", icon: BookOpen },
  { label: "Fees", icon: WalletCards },
  { label: "Staff", icon: Users },
];

const metrics = [
  { label: "Active students", value: "545", detail: "12 enrolled this month" },
  { label: "Fees collected", value: "Rs. 84,500", detail: "This month" },
  { label: "Exams", value: "2 ongoing", detail: "1 paper today" },
  { label: "Active staff", value: "38", detail: "Across all departments" },
];

const week = [
  ["Mon", "12"], ["Tue", "13"], ["Wed", "14"], ["Thu", "15"],
  ["Fri", "16"], ["Sat", "17"], ["Sun", "18"],
];

export function DeviceDashboardPreview() {
  return (
    <div className="device-screen">
      <div className="device-appbar">
        <Menu className="device-app-menu" size={16} aria-hidden="true" />
        <strong>Sample School</strong>
        <Bell size={15} aria-hidden="true" />
        <span className="device-avatar" aria-hidden="true">S</span>
      </div>
      <div className="device-dashboard">
        <ul className="device-sidebar" aria-label="Example dashboard navigation">
          {navigation.map(({ label: name, icon: Icon }) => (
            <li key={name}><Icon size={15} aria-hidden="true" /><span>{name}</span></li>
          ))}
        </ul>
        <div className="device-dashboard-content">
          <div className="device-dashboard-title"><h3>Overview</h3><span><CalendarDays size={13} aria-hidden="true" /> This week</span></div>
          <dl className="device-metrics">
            {metrics.map(({ label: name, value, detail }) => (
              <div key={name}><dt>{name}</dt><dd>{value}</dd><dd className="device-metric-detail">{detail}</dd></div>
            ))}
          </dl>
          <div className="device-week">
            <h4>Weekly calendar</h4>
            <ol>{week.map(([day, date]) => <li key={day}><span>{day}</span><strong>{date}</strong></li>)}</ol>
          </div>
          <div className="device-timetable">
            <h4>Today’s timetable</h4>
            <div><time>09:00</time><span>Mathematics</span><small>Grade 8</small></div>
            <div><time>10:15</time><span>Science</span><small>Grade 9</small></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function DeviceShowcase() {
  return (
    <section className="device-showcase" id="device-views" aria-labelledby="device-title">
      <div className="shell device-showcase-layout">
        <div className="device-showcase-copy">
          <h2 id="device-title">One workspace. Every screen.</h2>
          <p>From the school office to the classroom, see what’s happening today. The overview brings student activity, fee collections, exams, and staff records together.</p>
          <ul className="device-copy-points">
            <li>
              <CalendarCheck size={20} aria-hidden="true" />
              <div><h3>Plan the school day</h3><p>Check the weekly calendar and see what’s next on today’s timetable.</p></div>
            </li>
            <li>
              <LayoutDashboard size={20} aria-hidden="true" />
              <div><h3>Find what needs attention</h3><p>Review key figures for students, fees, and exams without digging through separate reports.</p></div>
            </li>
          </ul>
        </div>
        <div className="device-studio">
          <div className="device-lineup">
            {devices.map(({ key, label }) => (
              <figure key={key} className="device-demo" data-device={key} aria-label={`${label} dashboard preview`}>
                <div className="device-frame">
                  {key === "desktop" ? (
                    <div className="device-desktop-art" role="img" aria-label="Masteremis desktop dashboard showing school metrics, a weekly calendar, and a timetable" />
                  ) : (
                    <DeviceDashboardPreview />
                  )}
                </div>
              </figure>
            ))}
          </div>
          <p className="device-caption">Illustrative dashboard with sample data</p>
        </div>
      </div>
    </section>
  );
}
