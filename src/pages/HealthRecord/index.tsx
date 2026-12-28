import { useEffect } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { adminAppointments, getSubmittedBookings } from "../../Admin/adminData";

const healthRecordText = {
  title: "Health record",
  notice: "This is a summary shared by your clinic. Your clinic keeps the official medical record.",
  doctorNotes: "Doctor’s notes",
  myRecord: "My record",
  followUp: "Follow-up needed",
  readNote: "Read note",
  bloodGroup: "Blood group",
  allergies: "Allergies",
  allergyName: "Penicillin.",
  allergyReaction: "Reaction: Skin rash",
  pastHistory: "Past medical history",
  medicationHistory: "Medication history",
  medicationName: "Salbutamol inhaler",
  medicationInstructions: "2 puffs when needed",
  current: "Current",
  clinicAdded: "Added by Harbour Family Clinic",
  noteTitle: "Doctor’s note",
  presentingComplaints: "Presenting complaints",
  examination: "Examination and clinical findings",
  treatment: "Treatment and recommendations",
  nextSteps: "Next steps",
  followUpNeeded: "Follow-up needed",
  followUpDate: "Yes. Suggested date: Sunday 13 Dec 2026.",
  bookFollowUp: "Book follow-up",
  vitalSigns: "Vital signs",
  bloodPressure: "Blood pressure",
  pulseRate: "Pulse rate",
  breathingRate: "Breathing rate",
  temperature: "Temperature",
  oxygenLevel: "Oxygen level (SpO2)",
  weight: "Weight",
  investigations: "Investigations (tests done)",
  malariaTest: "Malaria rapid test:",
  bloodCount: "Full blood count:",
  sampleDate: "Saturday 14 Nov 2026",
  sampleNote: "Fever, headache and body pain for 3 days. Poor appetite.",
};

type HealthNote = { date: string; clinic: string; doctor: string; note: string; followUp: boolean };

function getDoctorNotes(): HealthNote[] {
  try {
    const states = JSON.parse(localStorage.getItem("admin-appointment-states") ?? "{}") as Record<string, { doctorNote?: string }>;
    const appointments = [...getSubmittedBookings(), ...adminAppointments];
    const savedNotes = appointments.flatMap((appointment) => {
      const note = states[appointment.reference]?.doctorNote?.trim();
      return note ? [{ date: appointment.date, clinic: "Harbour Family Clinic", doctor: appointment.doctor, note, followUp: true }] : [];
    });
    return savedNotes.length ? savedNotes : [{ date: healthRecordText.sampleDate, clinic: "Harbour Family Clinic", doctor: "Dr Adaeze Okafor", note: healthRecordText.sampleNote, followUp: true }];
  } catch {
    return [{ date: healthRecordText.sampleDate, clinic: "Harbour Family Clinic", doctor: "Dr Adaeze Okafor", note: healthRecordText.sampleNote, followUp: true }];
  }
}

export function HealthRecordPage() {
  const { view, noteId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const notes = getDoctorNotes();
  const isMyRecord = view === "my-record";
  const detailNote = noteId === undefined ? undefined : notes[Number(noteId)];

  useEffect(() => {
    if (localStorage.getItem("futureforge-authenticated") !== "true") {
      navigate("/login", { replace: true, state: { from: `${location.pathname}${location.search}` } });
    }
  }, [location.pathname, location.search, navigate]);

  if (localStorage.getItem("futureforge-authenticated") !== "true") return null;

  if (noteId !== undefined) {
    if (!detailNote) return <main className="min-h-[75vh] bg-[#f4f9fd] px-4 py-8 text-[#142653]"><div className="mx-auto max-w-3xl"><Link to="/health-record" className="text-xs text-blue-700">Health record</Link><h1 className="mt-4 text-2xl font-bold">Doctor’s note not found</h1></div></main>;
    const sections = [
      { title: healthRecordText.presentingComplaints, body: detailNote.note },
      { title: healthRecordText.examination, body: "Temperature was high (38.6 °C). Throat looked normal. Chest was clear. Malaria test was positive." },
      { title: healthRecordText.treatment, body: "Malaria treatment (artemether-lumefantrine) for 3 days. Paracetamol for fever. Drink plenty of water and rest." },
      { title: healthRecordText.nextSteps, body: "Finish all the malaria tablets even if you feel better. Come back if the fever lasts more than 3 days." },
    ];
    const vitals = [[healthRecordText.bloodPressure, "118/76", "mmHg"], [healthRecordText.pulseRate, "96", "beats per minute"], [healthRecordText.breathingRate, "18", "breaths per minute"], [healthRecordText.temperature, "38.6", "°C"], [healthRecordText.oxygenLevel, "98", "%"], [healthRecordText.weight, "64", "kg"]];
    return <main className="min-h-[75vh] bg-[#f4f9fd] px-4 py-8 text-[#142653] sm:py-10"><div className="mx-auto max-w-3xl">
      <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-2 text-xs"><Link to="/health-record" className="text-blue-700">Health record</Link><span className="text-slate-400">›</span><span>Doctor’s note</span></nav>
      <h1 className="m-0 text-2xl font-bold sm:text-3xl">{healthRecordText.noteTitle}</h1><p className="mb-5 mt-1 text-xs text-slate-500">{detailNote.date} · {detailNote.clinic} · {detailNote.doctor}</p>
      <div role="note" className="mb-4 flex gap-3 rounded-lg border border-blue-300 bg-blue-50 px-4 py-3 text-xs leading-5"><span className="text-blue-700">ⓘ</span><p className="m-0">{healthRecordText.notice}</p></div>
      <article className="rounded-2xl border border-[#d7e2e1] bg-white/80 p-4 sm:p-6">{sections.map((section) => <section key={section.title} className="border-b border-[#d7e2e1] py-3 first:pt-0"><h2 className="mb-1 text-xs font-bold">{section.title}</h2><p className="m-0 text-xs leading-5">{section.body}</p></section>)}
        <section className="border-b border-[#d7e2e1] py-3"><h2 className="mb-1 text-xs font-bold">{healthRecordText.followUpNeeded}</h2><p className="m-0 text-xs">{healthRecordText.followUpDate}</p><Link to="/booking" className="mt-2 inline-flex items-center gap-2 rounded-full bg-blue-700 px-4 py-2 text-[10px] font-semibold text-white">▦ &nbsp;{healthRecordText.bookFollowUp}</Link></section>
        <section className="border-b border-[#d7e2e1] py-3"><h2 className="mb-2 text-xs font-bold">{healthRecordText.vitalSigns}</h2><div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">{vitals.map(([label, value, unit]) => <div key={label} className="rounded-xl border border-[#d7e2e1] bg-[#f4f9fd] p-2"><p className="m-0 text-[9px] text-slate-500">{label}</p><p className="mb-0 mt-1 text-sm font-bold">{value}</p><p className="m-0 text-[9px] text-slate-500">{unit}</p></div>)}</div></section>
        <section className="pt-3"><h2 className="mb-2 text-xs font-bold">{healthRecordText.investigations}</h2><p className="mb-1 text-xs"><strong>{healthRecordText.malariaTest}</strong> Positive</p><p className="m-0 text-xs leading-5"><strong>{healthRecordText.bloodCount}</strong> Slightly low red blood cells. Recheck in 4 weeks.</p></section>
      </article>
    </div></main>;
  }

  return <main className="min-h-[75vh] bg-[#f4f9fd] px-4 py-8 text-[#142653] sm:py-12">
    <div className="mx-auto max-w-3xl">
      <h1 className="mb-5 text-2xl font-bold sm:text-3xl">{healthRecordText.title}</h1>
      <div role="note" className="mb-4 flex gap-3 rounded-lg border border-blue-300 bg-white/70 px-4 py-3 text-xs leading-5"><span className="text-blue-700">ⓘ</span><p className="m-0">{healthRecordText.notice}</p></div>
      <nav aria-label="Health record sections" className="mb-4 flex gap-2 rounded-full border border-[#d7e2f3] bg-white/80 p-1.5">
        <Link to="/health-record" aria-current={!isMyRecord ? "page" : undefined} className={`rounded-full px-4 py-2 text-xs font-semibold ${!isMyRecord ? "bg-[#10224f] text-white" : "text-[#10224f] hover:bg-blue-50"}`}>{healthRecordText.doctorNotes}<span className={`ml-2 rounded-full px-1.5 py-0.5 text-[10px] ${!isMyRecord ? "bg-white/20" : "bg-slate-200"}`}>{notes.length}</span></Link>
        <Link to="/health-record/my-record" aria-current={isMyRecord ? "page" : undefined} className={`rounded-full px-4 py-2 text-xs font-semibold ${isMyRecord ? "bg-[#10224f] text-white" : "text-[#10224f] hover:bg-blue-50"}`}>{healthRecordText.myRecord}</Link>
      </nav>

      {!isMyRecord ? <div className="space-y-3">{notes.map((note, index) => <article key={`${note.date}-${note.doctor}-${index}`} className="rounded-2xl border border-[#d7e2e1] bg-white/80 p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3"><h2 className="m-0 text-sm font-bold">{note.date}</h2>{note.followUp && <span className="rounded-full bg-[#f3dfd8] px-2.5 py-1 text-[10px] font-semibold text-amber-950">● {healthRecordText.followUp}</span>}</div>
        <p className="mb-0 mt-2 text-xs text-slate-500">{note.clinic} · {note.doctor}</p>
        <p className="mb-0 mt-3 line-clamp-2 text-xs leading-5">{note.note}</p>
        <Link to={`/health-record/note/${index}`} className="mt-3 inline-flex rounded-full border border-[#d7e2e1] px-3 py-2 text-[10px] font-semibold text-blue-700">▤ &nbsp;{healthRecordText.readNote}</Link>
      </article>)}</div> : <div className="grid gap-3 sm:grid-cols-2">
        <section className="min-h-28 rounded-2xl border border-[#d7e2e1] bg-white/80 p-5"><h2 className="m-0 text-sm font-bold">{healthRecordText.bloodGroup}</h2><p className="mb-0 mt-3 text-2xl font-bold">O+</p></section>
        <section className="min-h-28 rounded-2xl border border-[#d7e2e1] bg-white/80 p-5"><h2 className="m-0 text-sm font-bold">{healthRecordText.allergies}</h2><p className="mb-0 mt-3 text-xs"><strong>{healthRecordText.allergyName}</strong> {healthRecordText.allergyReaction}</p></section>
        <section className="min-h-32 rounded-2xl border border-[#d7e2e1] bg-white/80 p-5"><h2 className="m-0 text-sm font-bold">{healthRecordText.pastHistory}</h2><p className="mb-0 mt-3 text-xs">Malaria, treated in 2024</p><p className="mb-0 mt-2 text-xs">Mild asthma since childhood</p></section>
        <section className="min-h-32 rounded-2xl border border-[#d7e2e1] bg-white/80 p-5"><div className="flex items-start justify-between gap-2"><h2 className="m-0 text-sm font-bold">{healthRecordText.medicationHistory}</h2><span className="rounded-full bg-blue-100 px-2 py-1 text-[9px] font-semibold text-emerald-800">● {healthRecordText.current}</span></div><p className="mb-0 mt-3 text-xs font-semibold">{healthRecordText.medicationName}</p><p className="mb-0 mt-1 text-xs">{healthRecordText.medicationInstructions}</p><p className="mb-0 mt-2 text-[10px] text-slate-500">{healthRecordText.clinicAdded}</p></section>
      </div>}
    </div>
  </main>;
}
