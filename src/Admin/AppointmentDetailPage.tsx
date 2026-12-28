import { useState, type FormEvent } from "react";
import { Link, useParams } from "react-router-dom";
import { adminAppointments, getSubmittedBookings } from "./adminData";

// EDITABLE ADMIN APPOINTMENT DETAIL PAGE TEXT
const appointmentDetailText = {
  appointmentsBreadcrumb: "Appointments",
  visitHeading: "Visit",
  patientHeading: "Patient",
  reference: "Reference",
  date: "Date",
  time: "Time",
  doctor: "Doctor",
  reason: "Reason",
  paymentHeading: "Payment",
  amount: "Amount",
  paidFrom: "Paid from",
  uploaded: "Uploaded",
  viewReceipt: "View larger",
  awaitingPayment: "Awaiting confirmation",
  confirmPayment: "Confirm payment",
  paymentNotFound: "Payment not found",
  paymentCheckHelp: "Check that the money is in the clinic’s account before confirming.",
  name: "Name",
  phone: "Phone",
  email: "Email",
  bookedStatus: "● Booked",
  completedStatus: "✓ Completed",
  cancelledStatus: "● Cancelled",
  updateStatusHeading: "Update status",
  markCompleted: "✓  Mark Completed",
  cancelAppointment: "Cancel appointment",
  messageHeading: "Message to patient",
  messageLabel: "Message",
  messageHelp: 'Shows on the patient’s appointment. For example, “Please bring your last test results.”',
  messagePlaceholder: "Write a message for the patient",
  sendMessage: "Send message",
  messageSaved: "Message saved for the patient.",
  doctorNoteHeading: "Doctor’s note",
  doctorNotePrompt: "You can add a note after the visit is marked Completed.",
  doctorNotePlaceholder: "Add a note about this visit",
  saveNote: "Save note",
  noteSaved: "Doctor’s note saved.",
  maxMessageLength: 300,
};

type AppointmentStatus = "Booked" | "Completed" | "Cancelled";
type AppointmentState = Record<string, { status?: AppointmentStatus; paymentStatus?: "Confirmed" | "Not found"; message?: string; doctorNote?: string }>;

function getSavedStates(): AppointmentState {
  try {
    return JSON.parse(localStorage.getItem("admin-appointment-states") ?? "{}") as AppointmentState;
  } catch {
    return {};
  }
}

export function AppointmentDetailPage() {
  const { reference = "" } = useParams();
  const submittedBooking = getSubmittedBookings().find((item) => item.reference === reference);
  const appointment = submittedBooking ?? adminAppointments.find((item) => item.reference === reference);
  const [savedStates, setSavedStates] = useState(getSavedStates);
  const [messageDraft, setMessageDraft] = useState(appointment ? savedStates[appointment.reference]?.message ?? "" : "");
  const [noteDraft, setNoteDraft] = useState(appointment ? savedStates[appointment.reference]?.doctorNote ?? "" : "");
  const [notice, setNotice] = useState("");
  const status = appointment ? savedStates[appointment.reference]?.status ?? "Booked" : "Booked";
  const paymentStatus = appointment ? savedStates[appointment.reference]?.paymentStatus : undefined;

  if (!appointment) {
    return <section className="rounded-xl border border-[#d7e2f3] bg-white p-6"><p>Appointment not found.</p><Link to="/admin/appointments" className="mt-3 inline-block text-blue-700">{appointmentDetailText.appointmentsBreadcrumb}</Link></section>;
  }

  const saveState = (nextState: AppointmentState) => {
    setSavedStates(nextState);
    localStorage.setItem("admin-appointment-states", JSON.stringify(nextState));
  };

  const updateStatus = (nextStatus: AppointmentStatus) => {
    saveState({ ...savedStates, [appointment.reference]: { ...savedStates[appointment.reference], status: nextStatus } });
    setNotice("");
  };

  const updatePaymentStatus = (nextPaymentStatus: "Confirmed" | "Not found") => {
    saveState({ ...savedStates, [appointment.reference]: { ...savedStates[appointment.reference], paymentStatus: nextPaymentStatus } });
    setNotice("");
  };

  const sendMessage = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    saveState({ ...savedStates, [appointment.reference]: { ...savedStates[appointment.reference], message: messageDraft } });
    setNotice(appointmentDetailText.messageSaved);
  };

  const saveNote = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    saveState({ ...savedStates, [appointment.reference]: { ...savedStates[appointment.reference], doctorNote: noteDraft } });
    setNotice(appointmentDetailText.noteSaved);
  };

  const statusLabel = status === "Completed" ? appointmentDetailText.completedStatus : status === "Cancelled" ? appointmentDetailText.cancelledStatus : appointmentDetailText.bookedStatus;

  return (
    <section className="mx-auto max-w-6xl text-[#142653]">
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-sm">
        <Link to="/admin/appointments" className="text-blue-700 hover:underline">{appointmentDetailText.appointmentsBreadcrumb}</Link>
        <span aria-hidden="true" className="text-slate-400">›</span>
        <span>{appointment.reference}</span>
      </nav>

      <header className="mb-6 flex flex-wrap items-center gap-4">
        <span className="flex size-12 items-center justify-center rounded-full bg-white text-sm font-bold text-blue-700">{appointment.patient.split(" ").map((part) => part[0]).join("")}</span>
        <h2 className="m-0 min-w-0 flex-1 break-words text-3xl font-bold">{appointment.patient}</h2>
        <span className="rounded-full bg-amber-100 px-3 py-2 text-xs font-semibold text-amber-900">{submittedBooking ? paymentStatus ?? appointmentDetailText.awaitingPayment : statusLabel}</span>
      </header>

      <div className="mb-5 grid gap-5 xl:grid-cols-2">
        <section className="rounded-2xl border border-[#e4ebf3] bg-white/30 p-6">
          <h3 className="mb-5 text-base font-bold">{appointmentDetailText.visitHeading}</h3>
          <dl className="space-y-3 text-sm">
            <div className="grid grid-cols-[70px_minmax(0,1fr)] gap-3"><dt className="text-slate-500">{appointmentDetailText.reference}</dt><dd className="break-all font-semibold">{appointment.reference}</dd></div>
            <div className="grid grid-cols-[70px_minmax(0,1fr)] gap-3"><dt className="text-slate-500">{appointmentDetailText.date}</dt><dd className="break-words">{appointment.date}</dd></div>
            <div className="grid grid-cols-[70px_minmax(0,1fr)] gap-3"><dt className="text-slate-500">{appointmentDetailText.time}</dt><dd className="break-words">{appointment.time}</dd></div>
            <div className="grid grid-cols-[70px_minmax(0,1fr)] gap-3"><dt className="text-slate-500">{appointmentDetailText.doctor}</dt><dd className="break-words">{appointment.doctor}</dd></div>
            <div className="grid grid-cols-[70px_minmax(0,1fr)] gap-3"><dt className="text-slate-500">{appointmentDetailText.reason}</dt><dd className="break-words">{appointment.reason}</dd></div>
          </dl>
        </section>

        <section className="rounded-2xl border border-[#e4ebf3] bg-white/30 p-6">
          <h3 className="mb-5 text-base font-bold">{appointmentDetailText.patientHeading}</h3>
          <dl className="space-y-3 text-sm">
            <div className="grid grid-cols-[48px_1fr] gap-3"><dt className="text-slate-500">{appointmentDetailText.name}</dt><dd>{appointment.patient}</dd></div>
            <div className="grid grid-cols-[48px_1fr] gap-3"><dt className="text-slate-500">{appointmentDetailText.phone}</dt><dd>{appointment.phone || "Not provided"}</dd></div>
            <div className="grid grid-cols-[48px_1fr] gap-3"><dt className="text-slate-500">{appointmentDetailText.email}</dt><dd className="break-all">{appointment.email || "Not provided"}</dd></div>
          </dl>
        </section>
      </div>

      <section className="mb-5 rounded-2xl border border-[#e4ebf3] bg-white p-6">
        <h3 className="mb-4 text-base font-bold">{appointmentDetailText.paymentHeading}</h3>
        <div className="grid gap-5 sm:grid-cols-[176px_1fr] sm:items-center">
          <div className="flex min-h-36 items-center justify-center overflow-hidden rounded-xl bg-blue-50 p-3 text-center text-xs text-slate-500">
            {submittedBooking?.receiptData ? submittedBooking.receiptType === "application/pdf" ? <a href={submittedBooking.receiptData} target="_blank" rel="noreferrer" className="text-blue-700 underline">{submittedBooking.receiptName || "Open receipt PDF"}</a> : <a href={submittedBooking.receiptData} target="_blank" rel="noreferrer"><img src={submittedBooking.receiptData} alt="Patient payment receipt" className="max-h-48 rounded object-contain" /></a> : "No receipt uploaded"}
          </div>
          <dl className="grid grid-cols-[110px_1fr] gap-y-3 text-sm"><dt className="text-slate-500">{appointmentDetailText.amount}</dt><dd className="font-semibold">{submittedBooking?.fee ?? "—"}</dd><dt className="text-slate-500">{appointmentDetailText.paidFrom}</dt><dd>{submittedBooking?.payerName ?? "—"}</dd><dt className="text-slate-500">{appointmentDetailText.uploaded}</dt><dd>{submittedBooking?.receiptName ?? "No receipt"}</dd></dl>
        </div>
        {submittedBooking?.receiptData && <><p className="mt-4 text-xs font-semibold text-amber-900">{appointmentDetailText.paymentCheckHelp}</p><div className="mt-3 flex flex-wrap gap-3"><button type="button" onClick={() => updatePaymentStatus("Confirmed")} className="rounded-full bg-[#244fe0] px-5 py-3 text-xs font-semibold text-white">{appointmentDetailText.confirmPayment}</button><button type="button" onClick={() => updatePaymentStatus("Not found")} className="rounded-full border border-[#dce6f8] bg-white px-5 py-3 text-xs font-semibold text-blue-700">{appointmentDetailText.paymentNotFound}</button></div></>}
      </section>

      <section className="mb-5 rounded-2xl border border-[#e4ebf3] bg-white/30 p-6">
        <h3 className="mb-4 text-base font-bold">{appointmentDetailText.updateStatusHeading}</h3>
        <div className="flex flex-wrap gap-3">
          <button type="button" disabled={status === "Completed"} onClick={() => updateStatus("Completed")} className="rounded-full bg-[#244fe0] px-5 py-3 text-xs font-semibold text-white disabled:cursor-default disabled:opacity-50">{appointmentDetailText.markCompleted}</button>
          <button type="button" disabled={status === "Cancelled"} onClick={() => updateStatus("Cancelled")} className="rounded-full border border-[#dce6f8] bg-white/50 px-5 py-3 text-xs font-semibold text-blue-700 disabled:cursor-default disabled:opacity-50">{appointmentDetailText.cancelAppointment}</button>
        </div>
      </section>

      <form onSubmit={sendMessage} className="mb-5 rounded-2xl border border-[#e4ebf3] bg-white/30 p-6">
        <h3 className="mb-4 text-base font-bold">{appointmentDetailText.messageHeading}</h3>
        <label className="block text-sm font-semibold">
          {appointmentDetailText.messageLabel}
          <span className="mt-1 block font-normal leading-5 text-slate-500">{appointmentDetailText.messageHelp}</span>
          <textarea maxLength={appointmentDetailText.maxMessageLength} value={messageDraft} onChange={(event) => setMessageDraft(event.target.value)} placeholder={appointmentDetailText.messagePlaceholder} className="mt-3 min-h-36 w-full resize-y rounded-lg border border-[#dce6f8] bg-white/50 p-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" />
        </label>
        <div className="mb-3 text-right text-[10px] text-slate-500">{messageDraft.length}/{appointmentDetailText.maxMessageLength}</div>
        <button type="submit" className="rounded-full border border-[#dce6f8] bg-white/50 px-4 py-2.5 text-[11px] font-semibold text-blue-700">{appointmentDetailText.sendMessage}</button>
      </form>

      <section className="rounded-2xl border border-[#e4ebf3] bg-white/30 p-6">
        <h3 className="mb-3 text-base font-bold">{appointmentDetailText.doctorNoteHeading}</h3>
        {status === "Completed" ? (
          <form onSubmit={saveNote}>
            <textarea value={noteDraft} onChange={(event) => setNoteDraft(event.target.value)} placeholder={appointmentDetailText.doctorNotePlaceholder} className="mt-2 min-h-20 w-full resize-y rounded-lg border border-[#dce6f8] bg-white/50 p-3 text-xs outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" />
            <button type="submit" className="mt-3 rounded-full border border-[#dce6f8] bg-white/50 px-4 py-2.5 text-[11px] font-semibold text-blue-700">{appointmentDetailText.saveNote}</button>
          </form>
        ) : (
          <p className="text-xs leading-5 text-slate-500">{appointmentDetailText.doctorNotePrompt}</p>
        )}
      </section>

      {notice && <p role="status" className="mt-4 rounded-lg bg-blue-50 p-3 text-xs text-blue-800">{notice}</p>}
    </section>
  );
}
