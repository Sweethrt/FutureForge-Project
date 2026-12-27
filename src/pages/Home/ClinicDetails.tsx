import { Link } from "react-router-dom";
import type { clinics } from "./data";

type Clinic = (typeof clinics)[number];

type ClinicDetailsProps = {
  clinic: Clinic;
  onBack: () => void;
};

// EDITABLE CLINIC DETAILS TEXT
const clinicDetailsText = {
  backToResults: "Back to results",
  emergencyTitle: "Clinic is not for emergencies.",
  emergencyMessage: "In an emergency, go to the nearest hospital.",
  openMaps: "Open in maps",
  doctorHeading: "Doctor at this clinic",
  feeSuffix: "consultation fee. Pay at the clinic.",
  bookButton: "Book",
};

export function ClinicDetails({ clinic, onBack }: ClinicDetailsProps) {
  return (
    <main className="mx-auto min-h-[80vh] max-w-6xl bg-[#f8fbfd] px-6 py-6 text-[#152d4b] sm:px-10">
      <button type="button" onClick={onBack} className="text-sm text-blue-700 underline">
        {clinicDetailsText.backToResults}
      </button>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 sm:mt-12">
        <h1 className="min-w-0 break-words text-2xl font-bold">{clinic.name}</h1>
        <button type="button" onClick={onBack} className="hidden text-sm underline sm:block">
          {clinicDetailsText.backToResults}
        </button>
      </div>

      <div role="note" className="mt-6 max-w-xl rounded-lg border-l-4 border-amber-600 bg-[#f3e2ca] px-4 py-3 text-xs text-[#704400]">
        <strong className="block">{clinicDetailsText.emergencyTitle}</strong>
        <span>{clinicDetailsText.emergencyMessage}</span>
      </div>

      <address className="mt-3 max-w-3xl rounded-lg bg-white px-4 py-3 not-italic text-blue-600">
        <p>{clinic.location}. <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(clinic.location)}`} target="_blank" rel="noreferrer" className="underline">{clinicDetailsText.openMaps}</a></p>
        <p className="mt-1"><a href={`tel:${clinic.phone}`} className="hover:underline">Call {clinic.phone}</a></p>
      </address>

      <section className="mt-8" aria-labelledby="doctors-heading">
        <h2 id="doctors-heading" className="mb-4 text-xl font-semibold text-[#202b36]">{clinicDetailsText.doctorHeading}</h2>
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
              <p className="text-xs font-semibold">{doctor.fee} {clinicDetailsText.feeSuffix}</p>
              <Link to={`/booking?clinic=${encodeURIComponent(clinic.name)}&doctor=${encodeURIComponent(doctor.name)}`} className="mt-4 flex h-10 items-center justify-center rounded-md bg-[#101f50] text-xs font-semibold text-white hover:bg-[#263b75]">
                {clinicDetailsText.bookButton}
              </Link>
            </article>
          ))}
        </div>
      </section>

    </main>
  );
}
