import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";

// EDITABLE ADMIN CLINIC PROFILE PAGE TEXT AND DEFAULTS
const clinicProfilePageText = {
  title: "Clinic profile",
  viewClinicPage: "View clinic page",
  detailsHeading: "Details patients see",
  clinicName: "Clinic name",
  streetAddress: "Street address",
  area: "Area",
  areaHint: "For example, Yaba or Lekki Phase 1.",
  localGovernment: "Local government",
  phoneNumber: "Phone number",
  phoneHint: "11 digits starting with 0, or +234.",
  specialtiesHeading: "Specialties",
  openingHoursHeading: "Opening hours",
  saveChanges: "Save changes",
  savedMessage: "Clinic profile saved.",
  defaultDetails: {
    name: "Harbour Family Clinic",
    address: "14 Aderiran Ogunsanya Street, Surulere, Lagos",
    area: "Aderiran Ogunsanya",
    localGovernment: "Surulere",
    phone: "08012345601",
    paymentAccount: { bankName: "", accountNumber: "", accountName: "" },
  },
  specialtyOptions: ["Paediatric", "Dentistry", "ENT (Ear, Nose and Throat)", "Fertility Clinic", "General Medicine", "Eye Clinic (Ophthalmology)"],
  weekdays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
  defaultOpeningHours: [
    { open: true, from: "08:00", to: "18:00" },
    { open: true, from: "08:00", to: "18:00" },
    { open: true, from: "08:00", to: "18:00" },
    { open: true, from: "08:00", to: "18:00" },
    { open: true, from: "08:00", to: "18:00" },
    { open: true, from: "09:00", to: "14:00" },
    { open: false, from: "08:00", to: "18:00" },
  ],
};

type OpeningHours = { open: boolean; from: string; to: string };
type ClinicProfile = {
  name: string;
  address: string;
  area: string;
  localGovernment: string;
  phone: string;
  paymentAccount: { bankName: string; accountNumber: string; accountName: string };
  specialties: string[];
  openingHours: OpeningHours[];
};

function getSavedClinicProfile(): ClinicProfile {
  try {
    const saved = JSON.parse(localStorage.getItem("admin-clinic-profile") ?? "null") as Partial<ClinicProfile> | null;
    return {
      ...clinicProfilePageText.defaultDetails,
      ...saved,
      specialties: saved?.specialties ?? ["Paediatric", "General Medicine"],
      openingHours: saved?.openingHours ?? clinicProfilePageText.defaultOpeningHours,
      paymentAccount: { bankName: "", accountNumber: "", accountName: "", ...saved?.paymentAccount },
    };
  } catch {
    return {
      ...clinicProfilePageText.defaultDetails,
      specialties: ["Paediatric", "General Medicine"],
      openingHours: clinicProfilePageText.defaultOpeningHours,
      paymentAccount: { bankName: "", accountNumber: "", accountName: "" },
    };
  }
}

export function ClinicProfilePage() {
  const [profile, setProfile] = useState(getSavedClinicProfile);
  const [savedMessage, setSavedMessage] = useState("");

  const updateProfile = (field: keyof Omit<ClinicProfile, "specialties" | "openingHours">, value: string) => {
    setProfile((current) => ({ ...current, [field]: value }));
    setSavedMessage("");
  };

  const toggleSpecialty = (specialty: string) => {
    setProfile((current) => ({
      ...current,
      specialties: current.specialties.includes(specialty)
        ? current.specialties.filter((item) => item !== specialty)
        : [...current.specialties, specialty],
    }));
    setSavedMessage("");
  };

  const updateOpeningHour = (index: number, field: keyof OpeningHours, value: string | boolean) => {
    setProfile((current) => ({
      ...current,
      openingHours: current.openingHours.map((hours, hourIndex) => hourIndex === index ? { ...hours, [field]: value } : hours),
    }));
    setSavedMessage("");
  };

  const saveProfile = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    localStorage.setItem("admin-clinic-profile", JSON.stringify(profile));
    setSavedMessage(clinicProfilePageText.savedMessage);
  };

  const fieldClassName = "mt-1.5 h-10 w-full rounded-lg border border-[#cbd5e1] bg-white px-3 text-sm text-[#142653] outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  return (
    <form onSubmit={saveProfile} className="max-w-2xl text-[#142653]">
      <header className="mb-5 flex items-center justify-between gap-4">
        <h2 className="text-2xl font-bold">{clinicProfilePageText.title}</h2>
        <Link to="/" className="shrink-0 rounded-full border border-transparent bg-white/50 px-3 py-2 text-[10px] font-semibold text-blue-700 hover:border-blue-100">
          <span aria-hidden="true">◎&nbsp; </span>{clinicProfilePageText.viewClinicPage}
        </Link>
      </header>

      <section className="mb-4 rounded-2xl bg-white p-5 sm:p-6">
        <h3 className="mb-5 text-base font-bold">{clinicProfilePageText.detailsHeading}</h3>
        <label className="mb-3 block text-[10px] font-semibold">
          {clinicProfilePageText.clinicName}
          <input className={fieldClassName} value={profile.name} onChange={(event) => updateProfile("name", event.target.value)} />
        </label>
        <label className="mb-3 block text-[10px] font-semibold">
          {clinicProfilePageText.streetAddress}
          <input className={fieldClassName} value={profile.address} onChange={(event) => updateProfile("address", event.target.value)} />
        </label>
        <label className="mb-3 block text-[10px] font-semibold">
          {clinicProfilePageText.area}
          <span className="mt-1 block text-[9px] font-normal text-slate-500">{clinicProfilePageText.areaHint}</span>
          <input className={fieldClassName} value={profile.area} onChange={(event) => updateProfile("area", event.target.value)} />
        </label>
        <label className="mb-3 block text-[10px] font-semibold">
          {clinicProfilePageText.localGovernment}
          <input className={fieldClassName} value={profile.localGovernment} onChange={(event) => updateProfile("localGovernment", event.target.value)} />
        </label>
        <label className="block text-[10px] font-semibold">
          {clinicProfilePageText.phoneNumber}
          <span className="mt-1 block text-[9px] font-normal text-slate-500">{clinicProfilePageText.phoneHint}</span>
          <input className={fieldClassName} type="tel" value={profile.phone} onChange={(event) => updateProfile("phone", event.target.value)} />
        </label>
      </section>

      <section className="mb-4 rounded-2xl border border-[#d5deea] bg-white p-5 sm:p-6">
        <h3 className="mb-4 text-sm font-bold">{clinicProfilePageText.specialtiesHeading}</h3>
        <div className="flex flex-wrap gap-2">
          {clinicProfilePageText.specialtyOptions.map((specialty) => {
            const selected = profile.specialties.includes(specialty);
            return <button key={specialty} type="button" aria-pressed={selected} onClick={() => toggleSpecialty(specialty)} className={`rounded-full px-3 py-2 text-[10px] font-semibold transition ${selected ? "bg-[#142653] text-white" : "border border-[#d5deea] bg-slate-50 text-[#142653] hover:bg-slate-100"}`}>
              {selected && <span aria-hidden="true">✓&nbsp; </span>}{specialty}
            </button>;
          })}
        </div>
      </section>

      <section className="mb-4 rounded-2xl bg-white p-5 sm:p-6">
        <h3 className="mb-4 text-sm font-bold">{clinicProfilePageText.openingHoursHeading}</h3>
        <div className="space-y-1">
          {clinicProfilePageText.weekdays.map((day, index) => {
            const hours = profile.openingHours[index] ?? { open: false, from: "08:00", to: "18:00" };
            return <div key={day} className="grid grid-cols-[minmax(72px,1fr)_minmax(65px,0.9fr)_12px_minmax(65px,0.9fr)] items-center gap-1 py-1.5 text-[10px] sm:grid-cols-[minmax(95px,1fr)_minmax(82px,1fr)_24px_minmax(82px,1fr)] sm:gap-2">
              <label className="flex min-w-0 items-center gap-2 font-semibold">
                <input type="checkbox" checked={hours.open} onChange={(event) => updateOpeningHour(index, "open", event.target.checked)} className="size-3.5 accent-blue-600" />
                {day}
              </label>
              {hours.open ? <>
                <label className="sr-only">{day} opening time</label>
                <input aria-label={`${day} opening time`} type="time" value={hours.from} onChange={(event) => updateOpeningHour(index, "from", event.target.value)} className="rounded-full border border-[#d5deea] bg-white px-2 py-2 text-[10px] outline-none focus:ring-2 focus:ring-blue-100" />
                <span className="text-center">to</span>
                <input aria-label={`${day} closing time`} type="time" value={hours.to} onChange={(event) => updateOpeningHour(index, "to", event.target.value)} className="rounded-full border border-[#d5deea] bg-white px-2 py-2 text-[10px] outline-none focus:ring-2 focus:ring-blue-100" />
              </> : <span className="col-span-3 pl-2 text-slate-500">Closed</span>}
            </div>;
          })}
        </div>
      </section>

      {savedMessage && <p role="status" className="mb-3 text-xs text-emerald-700">{savedMessage}</p>}
      <button type="submit" className="rounded-full bg-[#244fe0] px-4 py-2.5 text-[10px] font-semibold text-white hover:bg-blue-800">{clinicProfilePageText.saveChanges}</button>
    </form>
  );
}
