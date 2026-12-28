import { useState } from "react";
import { Link } from "react-router-dom";
import { doctors, getAllAdminAppointments, type AdminAppointment } from "./adminData";

const scheduleText = {
  month: "November 2026",
  days: ["Mon 23", "Tue 24", "Wed 25", "Thu 26", "Fri 27", "Sat 28"],
  times: ["8 AM", "9 AM", "10 AM", "11 AM", "12 PM", "1 PM", "2 PM", "3 PM", "4 PM", "5 PM"],
  statuses: ["Booked", "Completed", "Cancelled", "Needs update", "Open", "Closed"],
  chooseDay: "Block a day",
  doctorHeading: "Doctors",
  allDoctors: "See all",
  appointment: "Appointment",
  message: "Message to patient",
  markComplete: "Mark as complete",
  cancelAppointment: "Cancel appointment",
  save: "Save",
};

type SavedAppointment = { status?: "Booked" | "Completed" | "Cancelled"; message?: string };
type SavedAppointmentMap = Record<string, SavedAppointment>;

function readAppointmentStates(): SavedAppointmentMap {
  try { return JSON.parse(localStorage.getItem("admin-appointment-states") ?? "{}") as SavedAppointmentMap; } catch { return {}; }
}

export function SchedulePage() {
  const appointments = getAllAdminAppointments();
  const [selected, setSelected] = useState<AdminAppointment | null>(() => appointments[0] ?? null);
  const [message, setMessage] = useState(() => selected ? readAppointmentStates()[selected.reference]?.message ?? "" : "");
  const [savedNotice, setSavedNotice] = useState("");
  const [states, setStates] = useState(readAppointmentStates);
  const dayAppointments = scheduleText.days.map((_, dayIndex) => appointments.filter((_, index) => index % scheduleText.days.length === dayIndex).slice(0, 4));
  const selectedState = selected ? states[selected.reference] ?? {} : {};

  const updateSelected = (update: SavedAppointment) => {
    if (!selected) return;
    const next = { ...states, [selected.reference]: { ...states[selected.reference], ...update } };
    setStates(next);
    localStorage.setItem("admin-appointment-states", JSON.stringify(next));
    setSavedNotice("");
  };

  const selectAppointment = (appointment: AdminAppointment) => {
    setSelected(appointment);
    setMessage(readAppointmentStates()[appointment.reference]?.message ?? "");
    setSavedNotice("");
  };

  const saveMessage = () => {
    updateSelected({ message });
    setSavedNotice("Message saved for the patient.");
  };

  return <div className="grid items-start gap-4 xl:grid-cols-[minmax(280px,320px)_minmax(0,1fr)]">
    <aside className="space-y-4">
      {selected && <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <header className="mb-4 flex items-center justify-between"><h2 className="m-0 text-base font-bold">{scheduleText.appointment}</h2><span className="rounded-full bg-blue-50 px-2 py-1 text-[9px] font-semibold text-blue-800">● {selectedState.status ?? "Booked"}</span></header>
        <p className="m-0 text-xs font-semibold">◷ &nbsp; {selected.date}</p><p className="mb-4 ml-5 mt-1 text-[11px] text-slate-500">{selected.time}</p>
        <div className="border-y border-slate-100 py-3"><p className="m-0 text-sm font-bold">{selected.patient}</p><p className="mb-0 mt-1 break-all text-[10px] text-slate-500">{selected.phone || "Phone not provided"} · {selected.reference}</p></div>
        <label className="mt-4 block text-[10px] font-semibold">{scheduleText.message}<textarea value={message} onChange={(event) => { setMessage(event.target.value); setSavedNotice(""); }} maxLength={300} className="mt-2 min-h-24 w-full rounded-lg border border-slate-200 p-3 text-xs font-normal outline-none focus:border-blue-500" /></label>
        <p className="mt-1 text-right text-[9px] text-slate-500">{message.length} / 300</p>
        <button onClick={() => updateSelected({ status: "Completed" })} disabled={selectedState.status === "Completed"} className="mt-3 w-full rounded-full bg-blue-700 px-3 py-2.5 text-[10px] font-semibold text-white disabled:opacity-50">☑ &nbsp; {scheduleText.markComplete}</button>
        <button onClick={() => updateSelected({ status: "Cancelled" })} disabled={selectedState.status === "Cancelled"} className="mt-2 w-full rounded-full border border-blue-300 px-3 py-2.5 text-[10px] font-semibold text-blue-700 disabled:opacity-50">{scheduleText.cancelAppointment}</button>
        <div className="mt-3 flex gap-2"><button onClick={() => setSelected(null)} className="flex-1 rounded-full border border-blue-300 px-3 py-2 text-[10px] text-blue-700">Cancel</button><button onClick={saveMessage} className="flex-1 rounded-full bg-blue-700 px-3 py-2 text-[10px] font-semibold text-white">{scheduleText.save}</button></div>
        {savedNotice && <p role="status" className="mb-0 mt-3 text-[10px] text-emerald-700">{savedNotice}</p>}
        <Link to={`/admin/appointments/${encodeURIComponent(selected.reference)}`} className="mt-3 block text-center text-[10px] font-semibold text-blue-700">Open full appointment details →</Link>
      </section>}

      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <div className="mb-4 flex items-center justify-between"><h2 className="m-0 text-sm font-bold">{scheduleText.month}</h2><div className="flex gap-1"><button className="rounded-full bg-slate-100 px-2 py-1" aria-label="Previous month">‹</button><button className="rounded-full bg-slate-100 px-2 py-1" aria-label="Next month">›</button></div></div>
        <div className="grid grid-cols-7 gap-1.5 text-center text-[10px] text-slate-500">{["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => <span key={day}>{day}</span>)}{Array.from({ length: 42 }, (_, index) => { const day = index - 5; return <button key={index} className={`rounded-full p-1.5 ${day === 27 ? "bg-blue-700 font-bold text-white" : day > 0 && day <= 30 ? "hover:bg-blue-50" : "text-transparent"}`}>{day > 0 && day <= 30 ? day : "·"}</button>; })}</div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5"><h2 className="mb-3 text-sm font-bold">{scheduleText.doctorHeading}</h2>{doctors.map((doctor) => <div key={doctor[0]} className="flex gap-3 border-t border-slate-100 py-3"><span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[10px] font-bold text-blue-700">{doctor[0].split(" ")[1]?.slice(0, 2)}</span><div><p className="m-0 text-[11px] font-semibold">{doctor[0]}</p><p className="m-0 mt-1 text-[10px] leading-4 text-slate-500">{doctor[1]} · {doctor[2]}</p></div></div>)}<Link to="/admin/doctors" className="mt-2 block rounded-full bg-blue-700 px-3 py-2.5 text-center text-[10px] font-semibold text-white">{scheduleText.allDoctors}</Link></section>
    </aside>

    <section className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5"><div><h1 className="m-0 text-xl font-bold">Schedule</h1><p className="mb-0 mt-2 text-[10px] text-slate-500">◉ &nbsp; Doctor &nbsp; Dr Adaze Okafor &nbsp;&nbsp; ◷ &nbsp; Week &nbsp; 23 Nov to 28 Nov</p></div><button className="rounded-full bg-blue-700 px-4 py-2.5 text-[10px] font-semibold text-white">{scheduleText.chooseDay}</button></div>
      <div className="flex flex-wrap gap-x-4 gap-y-2 border-b border-slate-100 px-5 py-3">{scheduleText.statuses.map((status, index) => <span key={status} className="flex items-center gap-1 text-[9px] text-slate-500"><i className={`size-2 rounded-sm ${["bg-blue-200", "bg-emerald-200", "bg-slate-300", "bg-amber-200", "bg-white ring-1 ring-slate-300", "bg-slate-100"][index]}`} />{status}</span>)}</div>
      <div className="overflow-x-auto"><div className="min-w-[760px]">
        <div className="grid grid-cols-[46px_repeat(6,minmax(112px,1fr))] border-b border-slate-100 text-center text-[10px] font-semibold"><div className="p-3 text-slate-400">WAT</div>{scheduleText.days.map((day) => <div key={day} className={`border-l border-slate-100 p-3 ${day === "Fri 27" ? "text-blue-700" : ""}`}>{day}</div>)}</div>
        <div className="grid grid-cols-[46px_repeat(6,minmax(112px,1fr))]">
          {scheduleText.times.map((time, timeIndex) => <div key={time} className="contents"><div className="h-16 border-b border-slate-100 pr-1 pt-2 text-right text-[9px] text-slate-500">{time}</div>{scheduleText.days.map((day, dayIndex) => {
            const eventIndex = timeIndex - 1;
            const appointment = eventIndex >= 0 ? dayAppointments[dayIndex][eventIndex] : undefined;
            const statusColor = appointment ? selectedState.status === "Completed" && selected?.reference === appointment.reference ? "border-emerald-400 bg-emerald-50" : "border-blue-300 bg-blue-50" : "border-slate-100 bg-white";
            return <div key={`${day}-${time}`} className="h-16 border-b border-l border-slate-100 p-1">{appointment ? <button onClick={() => selectAppointment(appointment)} aria-pressed={selected?.reference === appointment.reference} className={`h-full w-full overflow-hidden rounded-md border p-1.5 text-left text-[9px] leading-tight hover:shadow-sm ${selected?.reference === appointment.reference ? "ring-2 ring-blue-500" : ""} ${statusColor}`}><b className="block">{time}</b>{appointment.patient}<br />{appointment.reference.includes("L6") ? "Completed" : "Booked"}</button> : <div className="h-full" />}</div>;
          })}</div>)}
        </div>
      </div></div>
    </section>
  </div>;
}
