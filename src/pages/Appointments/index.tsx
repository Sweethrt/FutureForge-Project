import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

type Appointment = {
  clinic: string;
  doctor: string;
  specialty: string;
  date: string;
  time: string;
  fee: string;
  location: string;
  reference: string;
};

function getAppointments(): Appointment[] {
  try {
    const appointments = JSON.parse(localStorage.getItem("futureforge-bookings") ?? "[]") as Appointment[];
    if (appointments.length) return appointments;
    const previousAppointment = localStorage.getItem("futureforge-upcoming-appointment");
    return previousAppointment ? [JSON.parse(previousAppointment) as Appointment] : [];
  } catch {
    return [];
  }
}

export function AppointmentsPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [expandedAppointment, setExpandedAppointment] = useState<string | null>(null);
  const appointments = getAppointments();

  useEffect(() => {
    if (localStorage.getItem("futureforge-authenticated") !== "true") {
      navigate("/login", { replace: true, state: { from: `${location.pathname}${location.search}` } });
    }
  }, [location.pathname, location.search, navigate]);

  if (localStorage.getItem("futureforge-authenticated") !== "true") return null;

  return (
    <section className="mx-auto w-full max-w-5xl rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
      <h1 className="text-2xl font-bold text-[#10224f]">My appointments</h1>
      <p className="mt-1 text-sm text-slate-600">View your upcoming clinic visits and booking details.</p>
      {appointments.length === 0 ? (
        <p className="mt-6 rounded-xl bg-slate-50 p-4 text-sm text-slate-600">You have no appointments yet. Find a clinic to book your first visit.</p>
      ) : (
        <div className="mt-5 space-y-3">
          {appointments.map((appointment) => (
            <article key={appointment.reference} className="rounded-xl border border-slate-200 p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0">
                  <h2 className="font-bold text-[#10224f]">{appointment.clinic}</h2>
                  <p className="mt-1 text-sm text-slate-600">{appointment.doctor} · {appointment.date} at {appointment.time}</p>
                  <span className="mt-2 inline-block rounded-full bg-blue-50 px-2 py-1 text-xs text-blue-800">● Booked</span>
                </div>
                <button
                  type="button"
                  onClick={() => setExpandedAppointment((current) => current === appointment.reference ? null : appointment.reference)}
                  aria-expanded={expandedAppointment === appointment.reference}
                  className="rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-blue-700"
                >
                  {expandedAppointment === appointment.reference ? "Hide details ↑" : "View details ›"}
                </button>
              </div>
              {expandedAppointment === appointment.reference && (
                <dl className="mt-4 grid gap-3 border-t border-slate-100 pt-4 text-sm sm:grid-cols-2">
                  <div><dt className="text-slate-500">Doctor</dt><dd className="mt-1 font-medium">{appointment.doctor} · {appointment.specialty}</dd></div>
                  <div><dt className="text-slate-500">Clinic address</dt><dd className="mt-1 font-medium">{appointment.location}</dd></div>
                  <div><dt className="text-slate-500">Fee</dt><dd className="mt-1 font-medium">{appointment.fee}, payable at the clinic</dd></div>
                  <div><dt className="text-slate-500">Reference</dt><dd className="mt-1 font-medium">{appointment.reference}</dd></div>
                </dl>
              )}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
