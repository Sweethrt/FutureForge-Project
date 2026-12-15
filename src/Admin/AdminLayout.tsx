import { NavLink, Outlet, useLocation } from "react-router-dom";

const links = [
  ["Today", "/admin/today"],
  ["Appointments", "/admin/appointments"],
  ["Doctors", "/admin/doctors"],
  ["Schedule", "/admin/schedule"],
  ["Clinic profile", "/admin/clinic-profile"],
];

export function AdminLayout() {
  const page = useLocation().pathname.split("/").pop() || "today";
  const title = page === "clinic-profile" ? "Clinic profile" : page[0].toUpperCase() + page.slice(1);

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="brand">✚ Kliniq</div>
        <div className="clinic-tag">Clinic<br /><b>Harbour Family Clinic</b></div>
        <nav>
          {links.map(([name, href]) => (
            <NavLink key={name} to={href} className={({ isActive }) => (isActive ? "active" : "")}>
              {name}
            </NavLink>
          ))}
        </nav>
        <div className="admin-user"><span>●</span> Funke Adebayo<br /><small>Clinic admin</small></div>
      </aside>
      <main className="admin-main">
        <header className="admin-top">
          <h1>{title}</h1>
          <button className="primary">＋ {page === "doctors" ? "Add doctor" : page === "schedule" ? "Add slot" : "Open Schedule"}</button>
        </header>
        <Outlet />
      </main>
    </div>
  );
}
