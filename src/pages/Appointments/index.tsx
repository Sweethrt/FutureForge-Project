import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { clinics } from "../Home/data";

// EDITABLE APPOINTMENTS PAGE TEXT AND DISPLAY SETTINGS
const appointmentPageText = {
  title: "My appointments",
  bookVisit: "＋ Book a visit",
  upcomingTab: "Upcoming",
  pastTab: "Past",
  emptyUpcoming: "You have no upcoming appointments. Book a visit to get started.",
  emptyPast: "You have no past appointments.",
  bookedStatus: "● Booked",
  referenceLabel: "Reference",
  clinicMessageHeading: "Message from the clinic",
  arriveMessage: "Please come 10 minutes early and bring any recent test results.",
  changeRestrictedMessage: "Changes are not allowed within 2 hours of the appointment. Please call the clinic.",
  tooLateRoute: "/appointments/too-late",
  reschedule: "Reschedule",
  cancel: "Cancel",
  callClinic: "♧  Call clinic",
  doctorSpecialtySeparator: ", ",
  dateTimeSeparator: " at ",
  timeRangeSeparator: " to ",
  appointmentDurationMinutes: 30,
};

type Appointment = {
  clinic: string;
  doctor: string;
  specialty?: string;
  date: string;
  time: string;
  fee?: string;
  location?: string;
  reference: string;
  message?: string;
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

function getAppointmentTimestamp(appointment: Appointment) {
  const date = new Date(appointment.date);
  if (Number.isNaN(date.getTime())) return null;
  const time = appointment.time.match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
  if (!time) return date.getTime();

  let hours = Number(time[1]) % 12;
  if (time[3].toUpperCase() === "PM") hours += 12;
  date.setHours(hours, Number(time[2]), 0, 0);
  return date.getTime();
}

function getDateParts(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return { month: "", day: "" };
  return {
    month: date.toLocaleString("en", { month: "short" }),
    day: String(date.getDate()),
  };
}

function formatAppointmentDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

function formatTimeRange(value: string) {
  const match = value.match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
  if (!match || value.includes(appointmentPageText.timeRangeSeparator.trim())) return value;

  let endMinutes = (Number(match[1]) % 12) * 60 + Number(match[2]);
  if (match[3].toUpperCase() === "PM") endMinutes += 12 * 60;
  endMinutes = (endMinutes + appointmentPageText.appointmentDurationMinutes) % (24 * 60);
  const endHour24 = Math.floor(endMinutes / 60);
  const endHour12 = endHour24 % 12 || 12;
  const endPeriod = endHour24 >= 12 ? "PM" : "AM";
  const endTime = `${endHour12}:${String(endMinutes % 60).padStart(2, "0")} ${endPeriod}`;
  return `${value}${appointmentPageText.timeRangeSeparator}${endTime}`;
}

export function AppointmentsPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState(getAppointments);
  const [activeTab, setActiveTab] = useState<"upcoming" | "past">("upcoming");
  const [currentTime, setCurrentTime] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setCurrentTime(Date.now()), 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (localStorage.getItem("futureforge-authenticated") !== "true") {
      navigate("/login", { replace: true, state: { from: `${location.pathname}${location.search}` } });
    }
  }, [location.pathname, location.search, navigate]);

  const { upcoming, past } = useMemo(() => {
    const sorted = [...appointments].sort((a, b) => (getAppointmentTimestamp(a) ?? 0) - (getAppointmentTimestamp(b) ?? 0));
    return {
      upcoming: sorted.filter((item) => getAppointmentTimestamp(item) === null || (getAppointmentTimestamp(item) ?? 0) >= currentTime),
      past: sorted.filter((item) => (getAppointmentTimestamp(item) ?? 0) < currentTime),
    };
  }, [appointments, currentTime]);

  if (localStorage.getItem("futureforge-authenticated") !== "true") return null;

  const visibleAppointments = activeTab === "upcoming" ? upcoming : past;
  const cancelAppointment = (reference: string) => {
    const updated = appointments.filter((appointment) => appointment.reference !== reference);
    setAppointments(updated);
    localStorage.setItem("futureforge-bookings", JSON.stringify(updated));
    if (localStorage.getItem("futureforge-upcoming-appointment")) {
      const latestAppointment = updated[updated.length - 1];
      if (latestAppointment) localStorage.setItem("futureforge-upcoming-appointment", JSON.stringify(latestAppointment));
      else localStorage.removeItem("futureforge-upcoming-appointment");
    }
  };

  return (
    <section className="mx-auto w-full max-w-5xl bg-[#f4f9fd] px-4 py-2 text-[#142653] sm:px-5 sm:py-2">
      <header className="mb-5 flex items-center justify-between gap-4">
        <h1 className="text-2xl font-extrabold tracking-tight sm:text-[26px]">{appointmentPageText.title}</h1>
        <Link to="/" className="shrink-0 rounded-full bg-[#244fe0] px-5 py-3 text-xs font-semibold text-white hover:bg-blue-800">{appointmentPageText.bookVisit}</Link>
      </header>

      <div className="mb-4 flex h-[35px] items-center rounded-full border border-[#dce6f8] bg-white p-0.5 text-[11px] font-semibold" role="tablist" aria-label={appointmentPageText.title}>
        <button type="button" role="tab" aria-selected={activeTab === "upcoming"} onClick={() => setActiveTab("upcoming")} className={`flex items-center gap-2 rounded-full px-3.5 py-2 ${activeTab === "upcoming" ? "bg-[#142653] text-white" : "text-slate-500"}`}>
          {appointmentPageText.upcomingTab}<span className={`rounded-full px-1.5 py-0.5 text-[9px] ${activeTab === "upcoming" ? "bg-white/20" : "bg-blue-50 text-[#142653]"}`}>{upcoming.length}</span>
        </button>
        <button type="button" role="tab" aria-selected={activeTab === "past"} onClick={() => setActiveTab("past")} className={`flex items-center gap-2 rounded-full px-3.5 py-2 ${activeTab === "past" ? "bg-[#142653] text-white" : "text-slate-500"}`}>
          {appointmentPageText.pastTab}<span className={`rounded-full px-1.5 py-0.5 text-[9px] ${activeTab === "past" ? "bg-white/20" : "bg-blue-50 text-[#142653]"}`}>{past.length}</span>
        </button>
      </div>

      {visibleAppointments.length === 0 ? (
        <p className="rounded-xl border border-[#d9e4f5] bg-white p-4 text-sm text-slate-600">{activeTab === "upcoming" ? appointmentPageText.emptyUpcoming : appointmentPageText.emptyPast}</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {visibleAppointments.map((appointment) => {
            const dateParts = getDateParts(appointment.date);
            const clinic = clinics.find((item) => item.name === appointment.clinic);
            const timestamp = getAppointmentTimestamp(appointment);
            const isChangeRestricted = timestamp !== null && timestamp - currentTime <= 2 * 60 * 60 * 1000;
            const rescheduleAppointment = () => {
              if (isChangeRestricted) {
                navigate(`${appointmentPageText.tooLateRoute}?reference=${encodeURIComponent(appointment.reference)}`);
                return;
              }
              navigate(`/booking?clinic=${encodeURIComponent(appointment.clinic)}&doctor=${encodeURIComponent(appointment.doctor)}&reschedule=${encodeURIComponent(appointment.reference)}`);
            };

            return (
              <article key={appointment.reference} className="flex min-h-[248px] flex-col rounded-2xl border border-[#d7e2f3] bg-white p-5 shadow-[0_1px_2px_rgba(20,38,83,0.04)] sm:p-6">
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-10 shrink-0 flex-col items-center justify-center rounded-xl bg-[#eaf1ff] leading-none text-blue-700">
                    <span className="text-[9px] font-semibold">{dateParts.month}</span>
                    <span className="mt-0.5 text-base font-bold text-[#142653]">{dateParts.day}</span>
                  </div>
                  <div className="min-w-0 flex-1 pt-0.5">
                    <h2 className="truncate text-[15px] font-bold">{appointment.clinic}</h2>
                    <p className="mt-1.5 truncate text-xs text-slate-500">{appointment.doctor}{appointment.specialty ? `${appointmentPageText.doctorSpecialtySeparator}${appointment.specialty}` : ""}</p>
                  </div>
                  <span className="mt-0.5 shrink-0 rounded-full bg-[#eaf1ff] px-2 py-1 text-[10px] font-semibold text-blue-800">{appointmentPageText.bookedStatus}</span>
                </div>

                <div className="mt-4 space-y-2.5 text-xs leading-[1.4]">
                  <p className="flex gap-2"><span aria-hidden="true" className="text-blue-600">◷</span><span>{formatAppointmentDate(appointment.date)}{appointmentPageText.dateTimeSeparator}{formatTimeRange(appointment.time)}</span></p>
                  {appointment.location && <p className="flex gap-2"><span aria-hidden="true" className="text-blue-600">♧</span><span>{appointment.location}</span></p>}
                  <p className="flex gap-2"><span aria-hidden="true" className="text-blue-600">▤</span><span>{appointmentPageText.referenceLabel} <b>{appointment.reference}</b></span></p>
                </div>

                {appointment.message && (
                  <div className="mt-4 rounded-lg border border-[#dce6f8] bg-[#f7f9fd] px-3.5 py-3 text-xs leading-5">
                    <p className="flex gap-2 font-bold"><span aria-hidden="true" className="text-blue-600">▱</span>{appointmentPageText.clinicMessageHeading}</p>
                    <p className="pl-5">{appointment.message}</p>
                  </div>
                )}

                {activeTab === "upcoming" && isChangeRestricted && (
                  <div className="mt-4 rounded-lg border border-blue-100 bg-[#eaf1ff] px-3.5 py-3 text-xs leading-5"><span aria-hidden="true" className="mr-2 text-blue-600">ⓘ</span>{appointmentPageText.changeRestrictedMessage}</div>
                )}

                <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-5 text-[11px] font-semibold">
                  <button
                    type="button"
                    onClick={rescheduleAppointment}
                    className="rounded-full border border-[#dce6f8] px-3.5 py-2.5 text-blue-700 hover:bg-blue-50"
                  >{appointmentPageText.reschedule}</button>
                  <button
                    type="button"
                    onClick={() => cancelAppointment(appointment.reference)}
                    className="rounded-full border border-[#dce6f8] px-3.5 py-2.5 text-blue-700 hover:bg-blue-50"
                  >{appointmentPageText.cancel}</button>
                  {clinic && <a href={`tel:${clinic.phone}`} className="inline-flex rounded-full border border-[#dce6f8] px-3.5 py-2.5 text-blue-700">{appointmentPageText.callClinic}</a>}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
