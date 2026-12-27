import { NavLink, Outlet, useLocation } from "react-router-dom";
import { KlinqIcon } from "../assets/icons/klinq";

const links = [
  ["Today", "/admin/today"],
  ["Appointments", "/admin/appointments"],
  ["Doctors", "/admin/doctors"],
  ["Schedule", "/admin/schedule"],
  ["Clinic profile", "/admin/clinic-profile"],
];

// EDITABLE ADMIN LAYOUT TEXT
const adminLayoutText = {
  clinicLabel: "Clinic",
  clinicName: "Harbour Family Clinic",
  adminName: "Funke Adebayo",
  adminRole: "Clinic admin",
  addDoctor: "Add doctor",
  addSlot: "Add slot",
  openSchedule: "Open Schedule",
};

export function AdminLayout() {
  const pathname = useLocation().pathname;
  const page = pathname.split("/").pop() || "today";
  const isAppointmentDetail = pathname.startsWith("/admin/appointments/");
  const isDoctorEditor = pathname.startsWith("/admin/doctors/");
  const isClinicProfile = pathname === "/admin/clinic-profile";
  const title = page === "clinic-profile" ? "Clinic profile" : page[0].toUpperCase() + page.slice(1);

  return (
    <div className="admin-shell ">
      <aside className="admin-sidebar text-lg">
        <div className="flex flex-row text-xl gap-1 mb-2"> <KlinqIcon /> Kliniq</div>
        <div className="clinic-tag">{adminLayoutText.clinicLabel}<br /><b>{adminLayoutText.clinicName}</b></div>
        <nav>
          {links.map(([name, href]) => (
            <NavLink key={name} to={href} className={({ isActive }) => (isActive ? "active" : "")}>
              {name}
            </NavLink>
          ))}
        </nav>
        <div className="admin-user"><span>●</span> {adminLayoutText.adminName}<br /><small>{adminLayoutText.adminRole}</small></div>
      </aside>
      <main className={`admin-main h-screen overflow-auto ${page === "today" ? "admin-main-today" : ""} ${isClinicProfile ? "admin-main-clinic-profile" : ""}`}>
        {!isAppointmentDetail && !isDoctorEditor && !isClinicProfile && <header className="admin-top">
          <h1>{title}</h1>
          <button className="primary">＋ {page === "doctors" ? adminLayoutText.addDoctor : page === "schedule" ? adminLayoutText.addSlot : adminLayoutText.openSchedule}</button>
        </header>}
        <Outlet />
      </main>
    </div>
  );
}
