import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { clinics } from "../Home/data";

const slots = ["11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM", "1:00 PM"];
const steps = ["Find a clinic", "Choose date and time", "Choose a time", "Review", "Confirmation"];
type StoredBooking = { clinic: string; doctor: string; date: string; time: string; [key: string]: string };

function getStoredBookings(): StoredBooking[] {
  try {
    const bookings = JSON.parse(localStorage.getItem("futureforge-bookings") ?? "[]") as StoredBooking[];
    if (bookings.length) return bookings;
    const previousBooking = localStorage.getItem("futureforge-upcoming-appointment");
    return previousBooking ? [JSON.parse(previousBooking) as StoredBooking] : [];
  } catch {
    return [];
  }
}

export function BookingPage() {
  const [params] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();
  const clinicName = params.get("clinic") ?? clinics[0].name;
  const clinic = clinics.find((item) => item.name === clinicName) ?? clinics[0];
  const doctor = clinic.doctors.find((item) => item.name === params.get("doctor")) ?? clinic.doctors[0];
  const [step, setStep] = useState(0);
  const [date, setDate] = useState("Fri 27 Nov 2026");
  const [time, setTime] = useState("");
  const [reason, setReason] = useState("");
  const [bookingError, setBookingError] = useState("");
  const [reference, setReference] = useState("");

  useEffect(() => {
    if (localStorage.getItem("futureforge-authenticated") !== "true") {
      navigate("/signup", { replace: true, state: { from: `${location.pathname}${location.search}` } });
    }
  }, [location.pathname, location.search, navigate]);

  if (localStorage.getItem("futureforge-authenticated") !== "true") return null;

  const details = `${clinic.location} · ${clinic.phone}`;
  const bookedTimes = getStoredBookings()
    .filter((booking) => booking.clinic === clinic.name && booking.doctor === doctor.name && booking.date === date)
    .map((booking) => booking.time);
  const back = () => setStep((current) => Math.max(0, current - 1));
  const confirmBooking = () => {
    const bookings = getStoredBookings();
    const timeAlreadyBooked = bookings.some((booking) => booking.clinic === clinic.name && booking.doctor === doctor.name && booking.date === date && booking.time === time);
    if (timeAlreadyBooked) {
      setBookingError("This appointment time has already been booked. Please choose another available time.");
      setStep(0);
      setTime("");
      return;
    }

    const newReference = `KLQ-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
    setReference(newReference);
    const newBooking = { clinic: clinic.name, doctor: doctor.name, specialty: doctor.specialty, date, time, fee: doctor.fee, location: clinic.location, reference: newReference };
    localStorage.setItem("futureforge-bookings", JSON.stringify([...bookings, newBooking]));
    localStorage.setItem("futureforge-upcoming-appointment", JSON.stringify(newBooking));
    setBookingError("");
    setStep(3);
  };

  return (
    <main className="mx-auto min-h-[75vh] max-w-5xl rounded-2xl bg-[#f4f9fd] px-5 py-8 text-[#10224f] sm:px-10">
      <div className="mb-7 flex items-center justify-between text-xs">
        {step > 0 ? <button onClick={back} className="rounded-full border border-slate-300 bg-white px-3 py-2">← Back</button> : <Link to="/" className="text-blue-700">Home</Link>}
        <span>Step {Math.min(step + 2, 5)} of 5 · {steps[Math.min(step + 1, 4)]}</span>
      </div>
      <div className="mb-8 flex gap-1" aria-label="Booking progress">
        {steps.map((label, index) => <div key={label} className={`h-1 flex-1 rounded ${index <= step + 1 ? "bg-blue-700" : "bg-slate-300"}`} />)}
      </div>

      {step === 0 && <>
        <h1 className="mb-6 text-2xl font-bold">Book an appointment</h1>
        <div className="grid gap-5 md:grid-cols-[1fr_1.2fr]">
          <section className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="mb-4 text-sm font-semibold">Your doctor</p>
            <h2 className="font-bold">{doctor.name}</h2><p className="text-sm text-emerald-700">{doctor.specialty}</p>
            <p className="mt-4 text-sm">{clinic.name}</p><p className="mt-1 text-xs text-slate-500">{details}</p>
            <p className="mt-5 text-sm">{doctor.fee} consultation fee. Pay at the clinic.</p>
          </section>
          <section className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="font-semibold">Choose a date</h2>
            <p className="mt-1 text-sm text-slate-500">November 2026</p>
            <div className="mt-4 grid grid-cols-7 gap-2 text-center text-xs">
              {["M", "T", "W", "T", "F", "S", "S", ...Array.from({ length: 30 }, (_, i) => String(i + 1))].map((day, i) => <button key={`${day}-${i}`} onClick={() => i > 6 && setDate(`${["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][(i - 7) % 7]} ${day} Nov 2026`)} className={`rounded-full p-2 ${day === "27" && date.includes("27") ? "bg-[#10224f] text-white" : "hover:bg-blue-50"}`}>{day}</button>)}
            </div>
          </section>
          <section className="rounded-xl border border-slate-200 bg-white p-5 md:col-span-2">
            <div className="flex flex-wrap items-center justify-between gap-2"><h2 className="font-semibold">Available times</h2><span className="text-xs text-slate-500">{date}</span></div>
            <div className="mt-4 flex flex-wrap gap-3">{slots.map((slot) => {
              const isBooked = bookedTimes.includes(slot);
              return <button key={slot} type="button" disabled={isBooked} onClick={() => { setTime(slot); setBookingError(""); }} aria-label={isBooked ? `${slot}, already booked` : slot} className={`rounded-full border px-4 py-2 text-sm ${isBooked ? "cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400 line-through" : time === slot ? "border-[#10224f] bg-[#10224f] text-white" : "border-slate-300 bg-white"}`}>{isBooked ? `${slot} · Booked` : slot}</button>;
            })}</div>
            {bookingError && <p role="alert" className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{bookingError}</p>}
            <button disabled={!time} onClick={() => setStep(1)} className="mt-6 w-full rounded-full bg-blue-700 px-5 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:bg-slate-300 sm:w-auto">Continue with {time || "a time"}</button>
          </section>
        </div>
      </>}

      {step === 1 && <div className="mx-auto max-w-xl">
        <h1 className="mb-6 text-2xl font-bold">Choose a time</h1>
        <section className="rounded-xl border border-slate-200 bg-white p-5"><h2 className="font-bold">{doctor.name}</h2><p className="text-sm">{clinic.name} · {doctor.specialty}</p><p className="mt-5 text-sm font-semibold">{date} · {time}</p><button onClick={() => setStep(2)} className="mt-6 w-full rounded-full bg-blue-700 px-5 py-3 text-sm font-semibold text-white">Continue to review</button></section>
      </div>}

      {step === 2 && <div className="mx-auto max-w-xl">
        <h1 className="mb-6 text-2xl font-bold">Check your booking</h1>
        <section className="rounded-xl border border-slate-200 bg-white p-5 text-sm">
          <dl className="grid grid-cols-[90px_1fr] gap-y-3"><dt className="text-slate-500">Clinic</dt><dd>{clinic.name}<span className="block text-xs text-slate-500">{details}</span></dd><dt className="text-slate-500">Doctor</dt><dd>{doctor.name}, {doctor.specialty}</dd><dt className="text-slate-500">Date</dt><dd>{date}</dd><dt className="text-slate-500">Time</dt><dd>{time}</dd><dt className="text-slate-500">Length</dt><dd>30 minutes</dd><dt className="text-slate-500">Fee</dt><dd>{doctor.fee}. Pay at the clinic.</dd></dl>
          <label className="mt-6 block border-t border-slate-100 pt-5 text-sm">Reason for visit <span className="text-slate-400">(optional)</span><textarea maxLength={200} value={reason} onChange={(event) => setReason(event.target.value)} placeholder="Tell the doctor what you'd like help with" className="mt-2 min-h-24 w-full rounded-lg border border-slate-200 p-3"/><span className="text-xs text-slate-400">{reason.length}/200</span></label>
        </section>
        <p role="note" className="mt-4 rounded-lg border-l-4 border-amber-500 bg-amber-50 p-3 text-xs">This clinic is not for emergencies. In an emergency, go to the nearest hospital.</p>
        <p className="my-4 text-xs text-slate-600">You can change or cancel up to 2 hours before the visit.</p>
        {bookingError && <p role="alert" className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{bookingError}</p>}
        <button onClick={confirmBooking} className="w-full rounded-full bg-blue-700 px-5 py-3 text-sm font-semibold text-white">Confirm booking</button>
      </div>}

      {step === 3 && <div className="mx-auto max-w-xl text-center">
        <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">✓</div><p className="text-sm">Step 5 of 5 · Confirmation</p><h1 className="mt-2 text-3xl font-bold">You are booked</h1><p className="mt-4 text-sm text-slate-500">Your booking reference</p><p className="mt-2 text-2xl font-bold">{reference}</p><span className="mt-2 inline-block rounded-full bg-emerald-100 px-3 py-1 text-xs text-emerald-800">● Booked</span>
        <section className="mt-6 rounded-xl border border-slate-200 bg-white p-5 text-left text-sm"><dl className="grid grid-cols-[85px_1fr] gap-y-3"><dt className="text-slate-500">Clinic</dt><dd>{clinic.name}<span className="block text-xs text-slate-500">{details}</span></dd><dt className="text-slate-500">Doctor</dt><dd>{doctor.name}, {doctor.specialty}</dd><dt className="text-slate-500">Date</dt><dd>{date}</dd><dt className="text-slate-500">Time</dt><dd>{time}</dd><dt className="text-slate-500">Fee</dt><dd>{doctor.fee}. Pay at the clinic.</dd><dt className="text-slate-500">Status</dt><dd className="text-emerald-700">Booked</dd></dl></section>
        <p className="mt-4 rounded-lg bg-blue-50 p-3 text-xs">Please arrive 10 minutes early. You can change or cancel from My appointments up to 2 hours before.</p><Link to="/dashboard" className="mt-5 inline-flex rounded-full bg-blue-700 px-5 py-3 text-sm font-semibold text-white">Go to dashboard</Link>
      </div>}
    </main>
  );
}
