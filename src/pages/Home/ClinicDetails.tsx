import { Link } from "react-router-dom";
import type { clinics } from "./data";

type Clinic = (typeof clinics)[number];

type ClinicDetailsProps = {
  clinic: Clinic;
  onBack: () => void;
};

export function ClinicDetails({ clinic, onBack }: ClinicDetailsProps) {
  return (
    <main className="mx-auto min-h-[80vh] max-w-6xl bg-[#f8fbfd] px-6 py-6 text-[#152d4b] sm:px-10">
      <button type="button" onClick={onBack} className="text-sm text-blue-700 underline">
        Back to results
      </button>

      <div className="mt-12 flex items-center justify-between gap-4">
        <h1 className="text-2xl font-bold">{clinic.name}</h1>
        <button type="button" onClick={onBack} className="hidden text-sm underline sm:block">
          Back to results
        </button>
      </div>

      <div role="note" className="mt-6 max-w-xl rounded-lg border-l-4 border-amber-600 bg-[#f3e2ca] px-4 py-3 text-xs text-[#704400]">
        <strong className="block">Clinic is not for emergencies.</strong>
        <span>In an emergency, go to the nearest hospital.</span>
      </div>

      <address className="mt-3 max-w-3xl rounded-lg bg-white px-4 py-3 not-italic text-blue-600">
        <p>{clinic.location}. <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(clinic.location)}`} target="_blank" rel="noreferrer" className="underline">Open in maps</a></p>
        <p className="mt-1"><a href={`tel:${clinic.phone}`} className="hover:underline">Call {clinic.phone}</a></p>
      </address>

      <section className="mt-8" aria-labelledby="doctors-heading">
        <h2 id="doctors-heading" className="mb-4 text-xl font-semibold text-[#202b36]">Doctor at this clinic</h2>
        <div className="grid gap-5 sm:grid-cols-2">
          {clinic.doctors.map((doctor) => (
            <article key={doctor.name} className="rounded-lg bg-white p-4">
              <div className="flex items-center gap-4">
                <span aria-hidden="true" className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#101f50] text-[10px] font-bold text-white">
                  {doctor.name.split(" ").filter((part) => part.startsWith("Dr.") === false).slice(0, 2).map((part) => part[0]).join("").toUpperCase()}
                </span>
                <div>
                  <h3 className="text-lg font-bold">{doctor.name}</h3>
                  <p className="text-sm text-[#202b36]">{doctor.specialty}</p>
                </div>
              </div>
              <p className="mt-2 text-xs">{doctor.hours}</p>
              <p className="text-xs font-semibold">{doctor.fee} consultation fee. Pay at the clinic.</p>
              <Link to="/signup" className="mt-4 flex h-10 items-center justify-center rounded-md bg-[#101f50] text-xs font-semibold text-white hover:bg-[#263b75]">
                Book
              </Link>
            </article>
          ))}
        </div>
      </section>

      <aside className="mx-auto mt-6 max-w-md rounded-md border border-[#8d949c] bg-white p-4 text-xs">
        <p className="uppercase tracking-wide text-[#687386]">Sign in to continue</p>
        <p className="mt-1 text-sm font-bold text-[#111827]">Log in or sign up to book</p>
        <p className="mt-1 text-[#687386]">You can choose your doctor and time slot after signing in.</p>
        <Link to="/signup" className="mt-3 flex h-9 items-center justify-center rounded-md bg-[#101f50] font-semibold text-white">Sign up</Link>
        <Link to="/login" className="mt-2 flex h-9 items-center justify-center rounded-md border border-[#101f50] font-semibold text-[#101f50]">Log in</Link>
      </aside>
    </main>
  );
}
