import { useState, type FormEvent } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { doctors } from "./adminData";

// EDITABLE ADMIN EDIT DOCTOR PAGE TEXT
const editDoctorPageText = {
  doctorsBreadcrumb: "Doctors",
  title: "Edit doctor",
  nameLabel: "Name",
  nameHint: "Include the title. For example, Dr Ada Obi.",
  specialtyLabel: "Specialty",
  feeLabel: "Consultation fee in naira",
  optional: "(optional)",
  feeHint: "Leave empty to show ‘Ask the clinic.’",
  scheduleLabel: "Weekly days and times",
  editSchedule: "Edit weekly times",
  save: "Save doctor",
  cancel: "Cancel",
  notFound: "Doctor not found.",
};

function getDoctorList() {
  try {
    return JSON.parse(localStorage.getItem("admin-doctors") ?? "null") as string[][] | null ?? doctors;
  } catch {
    return doctors;
  }
}

function displayFee(fee: string) {
  const amount = Number(fee.replace(/[^\d.]/g, ""));
  return amount > 0 ? `₦${amount.toLocaleString("en-NG")}` : "Ask the clinic";
}

export function EditDoctorPage() {
  const { doctorName = "" } = useParams();
  const navigate = useNavigate();
  const doctorList = getDoctorList();
  const originalDoctor = doctorList.find((doctor) => doctor[0] === doctorName);
  const [form, setForm] = useState(() => ({
    name: originalDoctor?.[0] ?? "",
    specialty: originalDoctor?.[1] ?? "",
    fee: originalDoctor?.[3]?.replace(/[^\d.]/g, "") ?? "",
    hours: originalDoctor?.[2] ?? "",
  }));

  if (!originalDoctor) {
    return <section className="rounded-xl border border-[#d7e2f3] bg-white p-6"><p>{editDoctorPageText.notFound}</p><Link to="/admin/doctors" className="mt-3 inline-block text-blue-700">{editDoctorPageText.doctorsBreadcrumb}</Link></section>;
  }

  const updateField = (field: keyof typeof form, value: string) => setForm((current) => ({ ...current, [field]: value }));

  const saveDoctor = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const latestDoctors = getDoctorList();
    const doctorIndex = latestDoctors.findIndex((doctor) => doctor[0] === doctorName);
    if (doctorIndex < 0) return;

    const updatedDoctors = latestDoctors.map((doctor, index) => index === doctorIndex
      ? [form.name.trim(), form.specialty.trim(), form.hours.trim(), displayFee(form.fee)]
      : doctor);
    localStorage.setItem("admin-doctors", JSON.stringify(updatedDoctors));
    navigate("/admin/doctors");
  };

  const fieldClassName = "mt-2 h-12 w-full rounded-md border border-[#e0e7ef] bg-white px-4 text-sm text-[#142653] outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  return (
    <section className="max-w-3xl text-[#142653]">
      <nav aria-label="Breadcrumb" className="mb-7 flex items-center gap-2 text-xs">
        <Link to="/admin/doctors" className="text-blue-700 hover:underline">{editDoctorPageText.doctorsBreadcrumb}</Link>
        <span aria-hidden="true" className="text-slate-400">›</span>
        <span>{originalDoctor[0]}</span>
      </nav>

      <h2 className="mb-8 text-2xl font-bold">{editDoctorPageText.title}</h2>

      <form onSubmit={saveDoctor} className="max-w-4xl bg-transparent">
        <label className="mb-7 block text-xs font-semibold">
          {editDoctorPageText.nameLabel}
          <span className="mt-1.5 block text-[11px] font-normal text-slate-500">{editDoctorPageText.nameHint}</span>
          <input className={fieldClassName} required value={form.name} onChange={(event) => updateField("name", event.target.value)} />
        </label>

        <label className="mb-7 block text-xs font-semibold">
          {editDoctorPageText.specialtyLabel}
          <input className={fieldClassName} required value={form.specialty} onChange={(event) => updateField("specialty", event.target.value)} />
        </label>

        <label className="mb-7 block text-xs font-semibold">
          {editDoctorPageText.feeLabel} <span className="font-normal text-slate-500">{editDoctorPageText.optional}</span>
          <span className="mt-1 block text-[10px] font-normal text-slate-500">{editDoctorPageText.feeHint}</span>
          <input className={fieldClassName} type="number" min="0" value={form.fee} onChange={(event) => updateField("fee", event.target.value)} />
        </label>

        <div className="mb-7">
          <label htmlFor="doctor-hours" className="block text-xs font-semibold">{editDoctorPageText.scheduleLabel}</label>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-4">
            <input id="doctor-hours" className={`${fieldClassName} mt-0 min-w-0 flex-1`} value={form.hours} onChange={(event) => updateField("hours", event.target.value)} />
            <Link to="/admin/schedule" className="shrink-0 text-[10px] font-semibold text-blue-700 hover:underline">{editDoctorPageText.editSchedule}</Link>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <button type="submit" className="rounded-full bg-[#244fe0] px-5 py-3 text-xs font-semibold text-white hover:bg-blue-800">{editDoctorPageText.save}</button>
          <Link to="/admin/doctors" className="px-2 py-2 text-xs font-semibold text-blue-700 hover:underline">{editDoctorPageText.cancel}</Link>
        </div>
      </form>
    </section>
  );
}
