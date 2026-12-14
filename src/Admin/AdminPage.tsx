import { NavLink, useLocation } from "react-router-dom";

const links = [
  ["Today", "/admin/today"],
  ["Appointments", "/admin/appointments"],
  ["Doctors", "/admin/doctors"],
  ["Schedule", "/admin/schedule"],
  ["Clinic profile", "/admin/clinic-profile"],
];
const visits = [
  "Bisi Alade",
  "Fatima Sani",
  "Chiamaka Eze",
  "Sola Bankole",
  "Nneka Ibe",
  "Ikenna Obi",
];
const doctors = [
  [
    "Dr Adaze Okafor",
    "General Medicine",
    "Mon, Wed, Fri, Sat, 9:00 AM to 1:00 PM",
    "₦10,000",
  ],
  [
    "Dr Tunde Bakare",
    "Paediatric",
    "Tue, Thu, 10:00 AM to 3:00 PM",
    "₦12,000",
  ],
];

export function AdminPage() {
  const loc = useLocation();
  const page = loc.pathname.split("/").pop() || "today";
  const title =
    page === "admin"
      ? "Today"
      : page === "clinic-profile"
        ? "Clinic profile"
        : page[0].toUpperCase() + page.slice(1);

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="brand">✚ Kliniq</div>
        <div className="clinic-tag">
          Clinic
          <br />
          <b>Harbour Family Clinic</b>
        </div>
        <nav>
          {links.map(([name, href]) => (
            <NavLink
              key={name}
              to={href}
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              {name}
            </NavLink>
          ))}
        </nav>
        <div className="admin-user">
          <span>●</span> Funke Adebayo
          <br />
          <small>Clinic admin</small>
        </div>
      </aside>
      <main className="admin-main">
        <header className="admin-top">
          <h1>{title}</h1>
          <button className="primary">
            ＋ {page === "doctors" ? "Add doctor" : page === "schedule" ? "Add slot" : "Open Schedule"}
          </button>
        </header>
        {page === "today" || page === "admin" ? (
          <>
            <p className="muted">▣ &nbsp; Friday 27 Nov 2026</p>
            <div className="stats">
              <div>
                <b>6</b>
                <small>▣ Booked</small>
              </div>
              <div>
                <b>0</b>
                <small>✓ Completed</small>
              </div>
              <div>
                <b>0</b>
                <small>ⓘ Cancelled</small>
              </div>
            </div>
            <section className="notice">
              <b>⚠ Needs update</b>
              <p>
                4 past appointments are still Booked. Mark them Completed or
                cancel them.
              </p>
              <button>Review</button>
            </section>
            <h2>
              Today&apos;s appointments <a>See all</a>
            </h2>
            <section className="visit-list">
              {visits.map((v, i) => (
                <div className="visit" key={v}>
                  <span className="avatar">
                    {v
                      .split(" ")
                      .map((x) => x[0])
                      .join("")}
                  </span>
                  <div>
                    <b>{v}</b>
                    <small>Dr Adaze Okafor · General Medicine</small>
                  </div>
                  <div className="time">
                    ◷ {8 + i}:00 AM
                    <small>● Booked</small>
                  </div>
                </div>
              ))}
            </section>
          </>
        ) : page === "appointments" ? (
          <>
            <div className="filters">
              Date&nbsp; mm/dd/yy  Doctor&nbsp; All  Status&nbsp; All
            </div>
            <div className="table">
              <div className="row head">
                Patient  Date  Time  Doctor  Reference  Status
              </div>
              {[...visits, ...visits, ...visits].map((v, i) => (
                <div className="row" key={i}>
                  <b>{v}</b>
                  <span>Fri 27 Nov 2026</span>
                  <span>{9 + i}:30 AM</span>
                  <span>Dr Tunde Bakare</span>
                  <span>KLQ-{i}84652</span>
                  <span className="status">● Booked</span>
                  <a>Open</a>
                </div>
              ))}
            </div>
          </>
        ) : page === "doctors" ? (
          <div className="table">
            {doctors.map((d) => (
              <div className="row" key={d[0]}>
                <b>{d[0]}</b>
                <span>{d[1]}</span>
                <span>{d[2]}</span>
                <span>{d[3]}</span>
                <a>Edit</a>
                <a>Weekly times</a>
              </div>
            ))}
          </div>
        ) : page === "schedule" ? (
          <div className="schedule">
            <aside>
              <h3>November 2026</h3>
              <p>Mon Tue Wed Thu Fri Sat</p>
              <h3>Doctors</h3>
              {doctors.map((d) => (
                <p key={d[0]}>
                  {d[0]}
                  <small>{d[1]}</small>
                </p>
              ))}
            </aside>
            <div className="week">
              {["Mon 23", "Tue 24", "Wed 25", "Thu 26", "Fri 27", "Sat 28"].map(
                (d, i) => (
                  <div key={d}>
                    <b>{d}</b>
                    {["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM"].map(
                      (t, j) => (
                        <article key={t}>
                          {t}
                          <small>
                            {visits[(i + j) % visits.length]}
                            <br />
                            Booked
                          </small>
                        </article>
                      ),
                    )}
                  </div>
                ),
              )}
            </div>
          </div>
        ) : (
          <>
            <section className="profile">
              <h3>Details patients see</h3>
              {[
                ["Clinic name", "Harbour Family Clinic"],
                [
                  "Street address",
                  "14 Aderiran Ogunsanya Street, Surulere, Lagos",
                ],
                ["Area", "Aderiran Ogunsanya"],
                ["Local government", "Surulere"],
                ["Phone number", "08012345601"],
              ].map((x) => (
                <p key={x[0]}>
                  <b>{x[0]}</b>
                  <small>{x[1]}</small>
                </p>
              ))}
              <h3>Specialties</h3>
              <p>
                ● Paediatric  Dentistry  ENT  Fertility Clinic ● General
                Medicine
              </p>
              <h3>Opening hours</h3>
              {[
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
                "Sunday",
              ].map((d, i) => (
                <p key={d}>
                  {d}  {i === 6 ? "Closed" : "8:00 AM  to 6:00 PM"}
                </p>
              ))}
            </section>
            <button className="primary">Save changes</button>
          </>
        )}
      </main>
    </div>
  );
}
