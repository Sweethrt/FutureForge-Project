import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { clinics } from "../Home/data";

// EDITABLE BOOKING PAGE TEXT
const bookingPageText = {
  availableSlots: ["11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM", "1:00 PM"],
  stepLabels: ["Find a clinic", "Choose date and time", "Choose a time", "Review", "Pay for your visit", "Add your receipt"],
  calendarWeekdayNames: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  homeLink: "Home",
  back: "← Back",
  stepOf: "of",
  bookTitle: "Book an appointment",
  rescheduleTitle: "Reschedule appointment",
  doctorSection: "Your doctor",
  calendarMonth: "November 2026",
  weekdays: ["M", "T", "W", "T", "F", "S", "S"],
  availableTimes: "Available times",
  bookedSuffix: "· Booked",
  alreadyBookedSuffix: "already booked",
  bookingConflict: "This appointment time has already been booked. Please choose another available time.",
  continueWith: "Continue with",
  chooseTimeTitle: "Choose a time",
  continueReview: "Continue to review",
  reviewTitle: "Check your booking",
  clinicLabel: "Clinic",
  doctorLabel: "Doctor",
  dateLabel: "Date",
  timeLabel: "Time",
  lengthLabel: "Length",
  appointmentLength: "30 minutes",
  feeLabel: "Fee",
  feeNote: "Consultation fee. Pay at the clinic.",
  reasonLabel: "Reason for visit",
  optional: "(optional)",
  reasonPlaceholder: "Tell the doctor what you'd like help with",
  emergencyTitle: "This clinic is not for emergencies. In an emergency, go to the nearest hospital.",
  changeNotice: "You can change or cancel up to 2 hours before the visit.",
  confirmBooking: "Confirm booking",
  payTitle: "Pay for your visit",
  payButton: "I have paid, add receipt",
  receiptTitle: "Add your receipt",
  receiptHelp: "Paste a screenshot of your transfer, or upload the file.",
  receiptUpload: "Drag your receipt here or click to upload",
  receiptFormats: "JPG, PNG or PDF, up to 5 MB",
  pasteReceipt: "Paste from clipboard",
  payerLabel: "Name on the account you paid from",
  sendReceipt: "Send receipt for checking",
  bookingSummary: "Your booking",
  amountLabel: "Amount to pay",
  accountLabel: "Account number",
  bankLabel: "Bank",
  accountNameLabel: "Account name",
  paymentNotice: "Your booking is not confirmed yet. The clinic confirms it after checking your payment.",
  confirmationStep: "Step 6 of 6 · Confirmation",
  confirmationTitle: "You are booked",
  rescheduleConfirmationTitle: "Your appointment is rescheduled",
  bookingReference: "Your booking reference",
  statusBooked: "● Booked",
  statusLabel: "Status",
  arrivalNotice: "Please arrive 10 minutes early. You can change or cancel from My appointments up to 2 hours before.",
  dashboardLink: "Go to dashboard",
  chooseDate: "Choose a date",
  timeUnitPlaceholder: "a time",
  clinicPhoneSeparator: "·",
  doctorNameSeparator: ",",
  referenceCounter: (length: number) => `${length}/200`,
};
type StoredBooking = { clinic: string; doctor: string; date: string; time: string; [key: string]: string };
type PaymentAccount = { bankName: string; accountNumber: string; accountName: string };

function formatBookingDate(date: Date) {
  return `${bookingPageText.calendarWeekdayNames[(date.getDay() + 6) % 7]} ${date.getDate()} ${date.toLocaleString("en", { month: "short" })} ${date.getFullYear()}`;
}

function getInitialBookingDate() {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  return formatBookingDate(date);
}

function getPaymentAccount(): PaymentAccount {
  try {
    const profile = JSON.parse(localStorage.getItem("admin-clinic-profile") ?? "{}") as { paymentAccount?: Partial<PaymentAccount> };
    return { bankName: profile.paymentAccount?.bankName || "Money bank", accountNumber: profile.paymentAccount?.accountNumber || "0123456789", accountName: profile.paymentAccount?.accountName || "Harbour clinic" };
  } catch {
    return { bankName: "Money bank", accountNumber: "0123456789", accountName: "Harbour clinic" };
  }
}

function readFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Could not read receipt"));
    reader.readAsDataURL(file);
  });
}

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
  const rescheduleReference = params.get("reschedule");
  const bookingToReschedule = rescheduleReference ? getStoredBookings().find((booking) => booking.reference === rescheduleReference) : undefined;
  const clinicName = params.get("clinic") ?? clinics[0].name;
  const clinic = clinics.find((item) => item.name === clinicName) ?? clinics[0];
  const doctor = clinic.doctors.find((item) => item.name === params.get("doctor")) ?? clinic.doctors[0];
  const [step, setStep] = useState(0);
  const [date, setDate] = useState(bookingToReschedule?.date ?? getInitialBookingDate());
  const [calendarMonth, setCalendarMonth] = useState(() => {
    const date = new Date();
    date.setDate(date.getDate() + 1);
    return new Date(date.getFullYear(), date.getMonth(), 1);
  });
  const [time, setTime] = useState("");
  const [reason, setReason] = useState("");
  const [bookingError, setBookingError] = useState("");
  const [reference, setReference] = useState("");
  const [payerName, setPayerName] = useState("");
  const [receipt, setReceipt] = useState<File | null>(null);
  const [receiptError, setReceiptError] = useState("");
  const paymentAccount = getPaymentAccount();
  const calendarMonthName = calendarMonth.toLocaleString("en", { month: "long", year: "numeric" });
  const calendarDays = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + 1, 0).getDate();
  const calendarOffset = (calendarMonth.getDay() + 6) % 7;

  useEffect(() => {
    if (localStorage.getItem("futureforge-authenticated") !== "true") {
      navigate("/signup", { replace: true, state: { from: `${location.pathname}${location.search}` } });
    }
  }, [location.pathname, location.search, navigate]);

  if (localStorage.getItem("futureforge-authenticated") !== "true") return null;

  const details = `${clinic.location} ${bookingPageText.clinicPhoneSeparator} ${clinic.phone}`;
  const bookedTimes = getStoredBookings()
    .filter((booking) => booking.reference !== rescheduleReference && booking.clinic === clinic.name && booking.doctor === doctor.name && booking.date === date)
    .map((booking) => booking.time);
  const back = () => setStep((current) => Math.max(0, current - 1));
  const continueToPayment = () => {
    const bookings = getStoredBookings();
    const timeAlreadyBooked = bookings.some((booking) => booking.reference !== rescheduleReference && booking.clinic === clinic.name && booking.doctor === doctor.name && booking.date === date && booking.time === time);
    if (timeAlreadyBooked) {
      setBookingError(bookingPageText.bookingConflict);
      setStep(0);
      setTime("");
      return;
    }

    setBookingError("");
    setStep(3);
  };

  const submitReceipt = async () => {
    if (!receipt || !payerName.trim()) {
      setReceiptError("Add your receipt and the name on the paying account.");
      return;
    }
    try {
      const bookings = getStoredBookings();
      const newReference = `KLQ-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
      const receiptData = await readFile(receipt);
      const newBooking = { clinic: clinic.name, doctor: doctor.name, specialty: doctor.specialty, date, time, fee: doctor.fee, location: clinic.location, reference: newReference, reason: reason.trim() || "Not given", paymentStatus: "Receipt submitted for checking", payerName: payerName.trim(), receiptName: receipt.name, receiptType: receipt.type, receiptData };
      const updatedBookings = bookings.filter((booking) => booking.reference !== rescheduleReference);
      localStorage.setItem("futureforge-bookings", JSON.stringify([...updatedBookings, newBooking]));
      localStorage.setItem("futureforge-upcoming-appointment", JSON.stringify(newBooking));
      setReference(newReference);
      setReceiptError("");
      setStep(5);
    } catch {
      setReceiptError("Could not save this receipt. Try a smaller file.");
    }
  };

  return (
    <main className="mx-auto min-h-[75vh] max-w-5xl rounded-2xl bg-[#f4f9fd] px-4 py-6 text-[#10224f] sm:px-10 sm:py-8">
      <div className="mb-7 flex flex-wrap items-center justify-between gap-3 text-xs">
        {step > 0 ? <button onClick={back} className="rounded-full border border-slate-300 bg-white px-3 py-2">{bookingPageText.back}</button> : <Link to="/" className="text-blue-700">{bookingPageText.homeLink}</Link>}
        <span>Step {Math.min(step + 2, 6)} {bookingPageText.stepOf} 6 · {bookingPageText.stepLabels[Math.min(step + 1, 5)]}</span>
      </div>
      <div className="mb-8 flex gap-1" aria-label="Booking progress">
        {bookingPageText.stepLabels.map((label, index) => <div key={label} className={`h-1 flex-1 rounded ${index <= step + 1 ? "bg-blue-700" : "bg-slate-300"}`} />)}
      </div>

      {step === 0 && <>
        <h1 className="mb-6 text-2xl font-bold">{rescheduleReference ? bookingPageText.rescheduleTitle : bookingPageText.bookTitle}</h1>
        <div className="grid gap-5 md:grid-cols-[1fr_1.2fr]">
          <section className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="mb-4 text-sm font-semibold">{bookingPageText.doctorSection}</p>
            <h2 className="font-bold">{doctor.name}</h2><p className="text-sm text-emerald-700">{doctor.specialty}</p>
            <p className="mt-4 text-sm">{clinic.name}</p><p className="mt-1 text-xs text-slate-500">{details}</p>
            <p className="mt-5 text-sm">{doctor.fee} {bookingPageText.feeNote}</p>
          </section>
          <section className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="font-semibold">{bookingPageText.chooseDate}</h2>
            <div className="mt-1 flex items-center justify-between"><p className="text-sm text-slate-500">{calendarMonthName}</p><div className="flex gap-1"><button type="button" aria-label="Previous month" onClick={() => setCalendarMonth((current) => new Date(current.getFullYear(), current.getMonth() - 1, 1))} className="rounded-full px-2 py-1 hover:bg-blue-50">‹</button><button type="button" aria-label="Next month" onClick={() => setCalendarMonth((current) => new Date(current.getFullYear(), current.getMonth() + 1, 1))} className="rounded-full px-2 py-1 hover:bg-blue-50">›</button></div></div>
            <div className="mt-4 grid grid-cols-7 gap-1 text-center text-xs sm:gap-2">
              {bookingPageText.weekdays.map((day, index) => <span key={`weekday-${index}`} className="p-1.5 text-slate-500">{day}</span>)}
              {Array.from({ length: calendarOffset }, (_, index) => <span key={`blank-${index}`} />)}
              {Array.from({ length: calendarDays }, (_, index) => {
                const day = index + 1;
                const pickedDate = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth(), day);
                const selected = formatBookingDate(pickedDate) === date;
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                const isPast = pickedDate < today;
                return <button key={`day-${day}`} type="button" disabled={isPast} onClick={() => setDate(formatBookingDate(pickedDate))} className={`rounded-full p-1.5 sm:p-2 ${selected ? "bg-blue-100 font-semibold text-blue-800 ring-1 ring-blue-200" : isPast ? "cursor-not-allowed text-slate-300" : "hover:bg-blue-50"}`}>{day}</button>;
              })}
            </div>
          </section>
          <section className="rounded-xl border border-slate-200 bg-white p-5 md:col-span-2">
            <div className="flex flex-wrap items-center justify-between gap-2"><h2 className="font-semibold">{bookingPageText.availableTimes}</h2><span className="text-xs text-slate-500">{date}</span></div>
            <div className="mt-4 flex flex-wrap gap-3">{bookingPageText.availableSlots.map((slot) => {
              const isBooked = bookedTimes.includes(slot);
              return <button key={slot} type="button" disabled={isBooked} onClick={() => { setTime(slot); setBookingError(""); }} aria-label={isBooked ? `${slot}, ${bookingPageText.alreadyBookedSuffix}` : slot} className={`rounded-full border px-4 py-2 text-sm ${isBooked ? "cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400 line-through" : time === slot ? "border-[#10224f] bg-[#10224f] text-white" : "border-slate-300 bg-white"}`}>{isBooked ? `${slot} ${bookingPageText.bookedSuffix}` : slot}</button>;
            })}</div>
            {bookingError && <p role="alert" className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{bookingError}</p>}
            <button disabled={!time} onClick={() => setStep(1)} className="mt-6 w-full rounded-full bg-blue-700 px-5 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:bg-slate-300 sm:w-auto">{bookingPageText.continueWith} {time || bookingPageText.timeUnitPlaceholder}</button>
          </section>
        </div>
      </>}

      {step === 1 && <div className="mx-auto max-w-xl">
        <h1 className="mb-6 text-2xl font-bold">{bookingPageText.chooseTimeTitle}</h1>
        <section className="rounded-xl border border-slate-200 bg-white p-5"><h2 className="font-bold">{doctor.name}</h2><p className="text-sm">{clinic.name} · {doctor.specialty}</p><p className="mt-5 text-sm font-semibold">{date} · {time}</p><button onClick={() => setStep(2)} className="mt-6 w-full rounded-full bg-blue-700 px-5 py-3 text-sm font-semibold text-white">{bookingPageText.continueReview}</button></section>
      </div>}

      {step === 2 && <div className="mx-auto max-w-xl">
        <h1 className="mb-6 text-2xl font-bold">{bookingPageText.reviewTitle}</h1>
        <section className="rounded-xl border border-slate-200 bg-white p-5 text-sm">
          <dl className="grid grid-cols-[90px_1fr] gap-y-3"><dt className="text-slate-500">{bookingPageText.clinicLabel}</dt><dd>{clinic.name}<span className="block text-xs text-slate-500">{details}</span></dd><dt className="text-slate-500">{bookingPageText.doctorLabel}</dt><dd>{doctor.name}{bookingPageText.doctorNameSeparator} {doctor.specialty}</dd><dt className="text-slate-500">{bookingPageText.dateLabel}</dt><dd>{date}</dd><dt className="text-slate-500">{bookingPageText.timeLabel}</dt><dd>{time}</dd><dt className="text-slate-500">{bookingPageText.lengthLabel}</dt><dd>{bookingPageText.appointmentLength}</dd><dt className="text-slate-500">{bookingPageText.feeLabel}</dt><dd>{doctor.fee}. {bookingPageText.feeNote}</dd></dl>
          <label className="mt-6 block border-t border-slate-100 pt-5 text-sm">{bookingPageText.reasonLabel} <span className="text-slate-400">{bookingPageText.optional}</span><textarea maxLength={200} value={reason} onChange={(event) => setReason(event.target.value)} placeholder={bookingPageText.reasonPlaceholder} className="mt-2 min-h-24 w-full rounded-lg border border-slate-200 p-3"/><span className="text-xs text-slate-400">{bookingPageText.referenceCounter(reason.length)}</span></label>
        </section>
        <p role="note" className="mt-4 rounded-lg border-l-4 border-amber-500 bg-amber-50 p-3 text-xs">{bookingPageText.emergencyTitle}</p>
        <p className="my-4 text-xs text-slate-600">{bookingPageText.changeNotice}</p>
        {bookingError && <p role="alert" className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{bookingError}</p>}
        <button onClick={continueToPayment} className="w-full rounded-full bg-blue-700 px-5 py-3 text-sm font-semibold text-white">{bookingPageText.confirmBooking}</button>
      </div>}

      {step === 3 && <div className="mx-auto max-w-4xl">
        <h1 className="mb-5 text-2xl font-bold">{bookingPageText.payTitle}</h1>
        <div className="grid gap-5 md:grid-cols-[1.2fr_.8fr]">
          <section className="rounded-xl border border-slate-200 bg-white p-4 text-sm">
            <dl className="space-y-3"><div className="flex justify-between"><dt className="text-slate-500">{bookingPageText.bankLabel}</dt><dd className="font-semibold">{paymentAccount.bankName}</dd></div><div className="flex justify-between"><dt className="text-slate-500">{bookingPageText.accountNameLabel}</dt><dd className="font-semibold">{paymentAccount.accountName}</dd></div></dl>
            <div className="mt-3 flex items-center justify-between rounded-lg bg-blue-50 p-4"><div><p className="text-xs text-slate-600">{bookingPageText.accountLabel}</p><p className="text-xl font-bold tracking-wide">{paymentAccount.accountNumber}</p></div><button type="button" onClick={() => navigator.clipboard?.writeText(paymentAccount.accountNumber)} className="rounded-full bg-blue-700 px-3 py-2 text-xs font-semibold text-white">Copy</button></div>
          </section>
          <aside className="rounded-xl bg-[#10224f] p-5 text-white"><p className="text-xs">{bookingPageText.amountLabel}</p><p className="mt-2 text-3xl font-bold">{doctor.fee}</p><p className="mt-3 text-xs">Consultation fee, {doctor.name}</p></aside>
        </div>
        <p className="mt-4 text-sm text-slate-600">Send the exact amount from your bank app. Then come back and add your receipt.</p>
        <p className="mt-3 rounded-lg bg-amber-100 p-3 text-xs text-amber-950">{bookingPageText.paymentNotice}</p>
        <button onClick={() => setStep(4)} className="mt-4 w-full rounded-full bg-blue-700 px-5 py-3 text-sm font-semibold text-white">{bookingPageText.payButton}</button>
      </div>}

      {step === 4 && <div className="mx-auto max-w-4xl">
        <h1 className="mb-2 text-2xl font-bold">{bookingPageText.receiptTitle}</h1><p className="mb-4 text-sm text-slate-500">{bookingPageText.receiptHelp}</p>
        <div className="grid gap-6 md:grid-cols-[1.2fr_.8fr]">
          <section>
            <label className="flex min-h-28 cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-blue-600 bg-white p-4 text-center"><span className="text-2xl text-blue-700">↑</span><span className="text-sm font-semibold">{receipt?.name ?? bookingPageText.receiptUpload}</span><span className="mt-2 text-xs text-slate-500">{bookingPageText.receiptFormats}</span><input type="file" accept="image/jpeg,image/png,application/pdf" className="sr-only" onChange={(event) => { const file = event.target.files?.[0] ?? null; if (file && file.size > 5 * 1024 * 1024) { setReceiptError("Receipt must be 5 MB or smaller."); return; } setReceipt(file); setReceiptError(""); }} /></label>
            <button type="button" onClick={async () => { try { const items = await navigator.clipboard.read(); const item = items.find((entry) => entry.types.some((type) => type.startsWith("image/"))); if (!item) { setReceiptError("No image found in clipboard."); return; } const type = item.types.find((value) => value.startsWith("image/"))!; setReceipt(new File([await item.getType(type)], "receipt.png", { type })); setReceiptError(""); } catch { setReceiptError("Clipboard access is unavailable. Upload your receipt instead."); } }} className="mt-3 w-full rounded-full border border-blue-500 px-4 py-2 text-xs font-semibold text-blue-700">{bookingPageText.pasteReceipt}</button>
            <label className="mt-3 block text-xs font-semibold">{bookingPageText.payerLabel}<input value={payerName} onChange={(event) => setPayerName(event.target.value)} className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-normal" /></label>
            {receiptError && <p role="alert" className="mt-3 text-sm text-red-700">{receiptError}</p>}
            <button onClick={submitReceipt} className="mt-3 w-full rounded-full bg-blue-700 px-5 py-3 text-sm font-semibold text-white">{bookingPageText.sendReceipt}</button>
          </section>
          <aside className="h-fit rounded-xl border border-slate-200 bg-white p-4 text-sm"><h2 className="font-bold">{bookingPageText.bookingSummary}</h2><dl className="mt-3 grid grid-cols-2 gap-y-2 text-xs"><dt className="text-slate-500">{bookingPageText.amountLabel.replace(" to pay", "")}</dt><dd className="text-right font-semibold">{doctor.fee}</dd><dt className="text-slate-500">Visit</dt><dd className="text-right font-semibold">{date}, {time}</dd><dt className="text-slate-500">{bookingPageText.clinicLabel}</dt><dd className="text-right font-semibold">{clinic.name}</dd></dl></aside>
        </div>
      </div>}

      {step === 5 && <div className="mx-auto max-w-xl text-center">
        <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">✓</div><p className="text-sm">{bookingPageText.confirmationStep}</p><h1 className="mt-2 text-3xl font-bold">{rescheduleReference ? bookingPageText.rescheduleConfirmationTitle : bookingPageText.confirmationTitle}</h1><p className="mt-4 text-sm text-slate-500">{bookingPageText.bookingReference}</p><p className="mt-2 text-2xl font-bold">{reference}</p><span className="mt-2 inline-block rounded-full bg-emerald-100 px-3 py-1 text-xs text-emerald-800">{bookingPageText.statusBooked}</span>
        <section className="mt-6 rounded-xl border border-slate-200 bg-white p-5 text-left text-sm"><dl className="grid grid-cols-[85px_1fr] gap-y-3"><dt className="text-slate-500">{bookingPageText.clinicLabel}</dt><dd>{clinic.name}<span className="block text-xs text-slate-500">{details}</span></dd><dt className="text-slate-500">{bookingPageText.doctorLabel}</dt><dd>{doctor.name}{bookingPageText.doctorNameSeparator} {doctor.specialty}</dd><dt className="text-slate-500">{bookingPageText.dateLabel}</dt><dd>{date}</dd><dt className="text-slate-500">{bookingPageText.timeLabel}</dt><dd>{time}</dd><dt className="text-slate-500">{bookingPageText.feeLabel}</dt><dd>{doctor.fee}. {bookingPageText.feeNote}</dd><dt className="text-slate-500">{bookingPageText.statusLabel}</dt><dd className="text-emerald-700">{bookingPageText.statusBooked.replace("● ", "")}</dd></dl></section>
        <p className="mt-4 rounded-lg bg-blue-50 p-3 text-xs">{bookingPageText.arrivalNotice}</p><Link to="/dashboard" className="mt-5 inline-flex rounded-full bg-blue-700 px-5 py-3 text-sm font-semibold text-white">{bookingPageText.dashboardLink}</Link>
      </div>}
    </main>
  );
}
