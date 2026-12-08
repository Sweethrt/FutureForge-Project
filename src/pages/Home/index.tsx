import { useState, type FormEvent } from "react";
import { LocationIcon } from "../../assets/icons/location";
import { RightarrowIcon } from "../../assets/icons/rightarrow";
import { SearchIcon } from "../../assets/icons/search";
import { KliniqNotice } from "../../components/layout/Kliniqnotice";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import { clinics, localGovernments, specialities, steps } from "./data";
import { SearchEmptyState } from "./SearchEmptyState";
import { SearchResults } from "./SearchResults";
import { ClinicDetails } from "./ClinicDetails";

type Appointment = { clinic: string; doctor: string; specialty: string; date: string; time: string; fee: string; location: string; reference: string };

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

const Home = ({ dashboard = false }: { dashboard?: boolean }) => {
  const [clinicQuery, setClinicQuery] = useState("");
  const [locationQuery, setLocationQuery] = useState("");
  const [searched, setSearched] = useState(false);
  const [selectedClinic, setSelectedClinic] = useState<(typeof clinics)[number] | null>(null);
  const [expandedAppointment, setExpandedAppointment] = useState<string | null>(null);
  const appointments = getAppointments();
  const matchingClinics = clinics.filter((clinic) => {
    const clinicText = `${clinic.name} ${clinic.specialties.join(" ")}`.toLowerCase();
    const query = clinicQuery.trim().toLowerCase();
    const shortQuery = query.split("(")[0].trim();
    const matchesClinic = !query || clinicText.includes(query) || clinicText.includes(shortQuery);
    return matchesClinic && clinic.location.toLowerCase().includes(locationQuery.trim().toLowerCase());
  });
  const clearSearch = () => {
    setClinicQuery("");
    setLocationQuery("");
    setSearched(false);
  };
  const searchBySpecialty = (specialty: string) => {
    setClinicQuery(specialty);
    setLocationQuery("");
    setSearched(true);
  };
  const searchByLocation = (location: string) => {
    setClinicQuery("");
    setLocationQuery(location);
    setSearched(true);
  };
  const updateClinicQuery = (value: string) => {
    setClinicQuery(value);
    if (!value.trim() && !locationQuery.trim()) setSearched(false);
  };
  const updateLocationQuery = (value: string) => {
    setLocationQuery(value);
    if (!value.trim() && !clinicQuery.trim()) setSearched(false);
  };

  if (selectedClinic) {
    return <ClinicDetails clinic={selectedClinic} onBack={() => setSelectedClinic(null)} />;
  }

  return (
    <div className="w-[90%] mx-auto bg-[#FDFEFF]">
      {dashboard && <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-lg font-semibold text-blue-700">Welcome back, {localStorage.getItem("futureforge-name") || "Patient"}</p>
        <h2 className="mt-2 font-bold text-[#10224f]">My appointments</h2>
        {appointments.length === 0 ? <p className="mt-2 text-xs text-slate-600">No appointments booked yet. Find a clinic to book your first visit.</p> : <div className="mt-3 space-y-3">
          {appointments.map((appointment) => <article key={appointment.reference} className="rounded-xl border border-slate-100 p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div><h3 className="font-bold text-[#10224f]">{appointment.clinic}</h3><p className="mt-1 text-xs text-slate-600">{appointment.doctor} · {appointment.date} at {appointment.time}</p><span className="mt-2 inline-block rounded-full bg-blue-50 px-2 py-1 text-[10px] text-blue-800">● Booked</span></div>
              <button type="button" onClick={() => setExpandedAppointment((current) => current === appointment.reference ? null : appointment.reference)} aria-expanded={expandedAppointment === appointment.reference} className="rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-blue-700">{expandedAppointment === appointment.reference ? "Hide details ↑" : "View appointment ›"}</button>
            </div>
            {expandedAppointment === appointment.reference && <dl className="mt-4 grid gap-2 border-t border-slate-100 pt-4 text-xs sm:grid-cols-2"><div><dt className="text-slate-500">Doctor</dt><dd className="mt-1 font-medium">{appointment.doctor} · {appointment.specialty}</dd></div><div><dt className="text-slate-500">Clinic address</dt><dd className="mt-1 font-medium">{appointment.location}</dd></div><div><dt className="text-slate-500">Fee</dt><dd className="mt-1 font-medium">{appointment.fee}, payable at the clinic</dd></div><div><dt className="text-slate-500">Reference</dt><dd className="mt-1 font-medium">{appointment.reference}</dd></div></dl>}
          </article>)}
        </div>}
      </section>}
      <div className="w-[90%] mx-auto ">
        <div className="gap-5 flex flex-col ">
          <h1 className="text-[#0B1B4D] font-bold text-4xl">
            Find a clinic near you. Book in <br />
            under 2 minutes.
          </h1>
          <p className="text-[#3E4E62] ">
            Pick a clinic, choose a 30 minute time and keep track of your visit.
            <br /> No queue.{" "}
          </p>
          <KliniqNotice />
        </div>
        <form onSubmit={(event: FormEvent<HTMLFormElement>) => { event.preventDefault(); setSearched(true); }} className="w-[100%] h-[50px] border rounded-3xl mt-8 items-center flex gap-5 px-3 mb-10 ">
          <div className="flex flex-row items-center w-[45%] ">
            <SearchIcon />
            <Input placeholder="Search clinic or specialty" value={clinicQuery} onChange={(event) => updateClinicQuery(event.target.value)} />
          </div>
          <div className="flex flex-row items-center w-[45%] h-[25px]  border-l-2 border-[#C3C9D1] px-2">
            <LocationIcon />
            <Input placeholder="Location: all of Lagos" value={locationQuery} onChange={(event) => updateLocationQuery(event.target.value)} />
          </div>
          <div>
            <Button type="submit" variant="ghost">Search</Button>
          </div>
        </form>
        {searched && (matchingClinics.length === 0
          ? <SearchEmptyState onClear={clearSearch} />
          : <SearchResults clinics={matchingClinics} onSelect={setSelectedClinic} />)}
        {!searched && <>
        <div className="mx-auto flex flex-row items-center justify-between pb-5">
          <h1 className="text-2xl font-bold">Find by speciality</h1>
          <div className="flex flex-row">
            <p>All specialities</p>
            <RightarrowIcon />
          </div>
        </div>
        <div className="w-full flex flex-wrap flex-row gap-x-5 gap-y-8 pb-10">
          {specialities.map((item) => (
            <Button
              key={item.title}
              onClick={() => searchBySpecialty(item.title)}
              className="w-[15%] h-[150px] justify-normal gap-2 bg-transparent border border-[#C3C9D1] whitespace-normal"
            >
              <div className="flex flex-col gap-y-0">
                <div className="bg-[#0B1B4D] w-[30px] h-[30px] flex flex-col items-center justify-center rounded-full mb-2">
                  {item.icon}
                </div>
                <div className="flex flex-col items-start mt-0">
                  <h1 className="text-[#0B1B4D] mb-2 text-left">
                    {item.title}
                  </h1>
                  <p className="text-left text-[#55627A]">{item.description}</p>
                </div>
              </div>
            </Button>
          ))}
        </div>
        </>}
        <h1 className="text-2xl mb-5">
          <strong>How it works</strong>
        </h1>
        <div className="w-full flex flex-wrap flex-row justify-between gap-10 mb-10">
          {steps.map((step, index) => (
            <Button
              key={step.title}
              className="w-[30%] h-[100px] justify-normal gap-2 bg-transparent border border-[#C3C9D1]"
            >
              <div className="bg-[#0B1B4D] text-white w-[30px] h-[30px] flex items-center justify-center rounded-full mb-7">
                {index + 1}
              </div>
              <div className="flex flex-col items-start">
                <h1 className="text-[#0B1B4D] mb-2">{step.title}</h1>
                <p className="text-left text-[#313E4E]">{step.description}</p>
              </div>
            </Button>
          ))}
        </div>
        {!searched && <>
        <h1 className="text-xl">LOCAL GOVERNMENT, A TO Z</h1>
        <div className="flex flex-row flex-wrap w-[100%]  justify-between gap-x-4 gap-y-10 mt-8 pb-10">
          {localGovernments.map((label) => (
            <div key={label} className="w-[19%] ">
              <Button
                onClick={() => searchByLocation(label)}
                className="w-full h-[70px] text-black bg-[#F4F9FD] text-xl border font-thin"
                variant="outline"
              >
                {label}
              </Button>
            </div>
          ))}
        </div>
        </>}
      </div>
    </div>
  );
};

export default Home;
