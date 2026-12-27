import { useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Home from "../Home";

// EDITABLE DASHBOARD PAGE TEXT
const dashboardPageText = {
  welcome: "Welcome back,",
  bookedStatus: "● Booked",
  viewAppointments: "View appointments ›",
  emptyAppointments: "No appointments yet. Find a clinic to book your first visit.",
  doctorDateSeparator: "·",
  dateTimeSeparator: "at",
};

type Appointment = { clinic: string; doctor: string; date: string; time: string };

function getLatestAppointment(): Appointment | null {
  try {
    const appointments = JSON.parse(localStorage.getItem("futureforge-bookings") ?? "[]") as Appointment[];
    if (appointments.length) return appointments[appointments.length - 1];
    const previousAppointment = localStorage.getItem("futureforge-upcoming-appointment");
    return previousAppointment ? JSON.parse(previousAppointment) as Appointment : null;
  } catch {
    return null;
  }
}

function DashboardAppointmentCard() {
  const appointment = getLatestAppointment();
  const patientName = localStorage.getItem("futureforge-name") || "Patient";

  return (
    <section className="my-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <p className="mb-3 text-sm font-semibold text-blue-700">{dashboardPageText.welcome} {patientName}</p>
      {appointment ? <article className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <h2 className="font-bold text-[#10224f]">{appointment.clinic}</h2>
          <p className="mt-1 text-xs text-slate-600">{appointment.doctor} {dashboardPageText.doctorDateSeparator} {appointment.date} {dashboardPageText.dateTimeSeparator} {appointment.time}</p>
          <span className="mt-2 inline-block rounded-full bg-blue-50 px-2 py-1 text-[10px] text-blue-800">{dashboardPageText.bookedStatus}</span>
        </div>
        <Link to="/appointments" className="shrink-0 rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-blue-700">{dashboardPageText.viewAppointments}</Link>
      </article> : <p className="text-sm text-slate-600">{dashboardPageText.emptyAppointments}</p>}
    </section>
  );
}

export function DashboardPage() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (localStorage.getItem("futureforge-authenticated") !== "true") {
      navigate("/login", { replace: true, state: { from: `${location.pathname}${location.search}` } });
    }
  }, [location.pathname, location.search, navigate]);

  if (localStorage.getItem("futureforge-authenticated") !== "true") return null;
  return <Home beforeSearch={<DashboardAppointmentCard />} showEmergencyNotice={false} />;
}
