import type { clinics as allClinics } from "./data";

type Clinic = (typeof allClinics)[number];

// EDITABLE SEARCH RESULTS TEXT
const searchResultsText = {
  heading: "Clinics matching your search",
  viewClinic: "View clinic and doctors →",
  specialtySeparator: " · ",
};

type SearchResultsProps = {
  clinics: Clinic[];
  onSelect: (clinic: Clinic) => void;
};

export function SearchResults({ clinics, onSelect }: SearchResultsProps) {
  return (
    <section className="mb-10" aria-live="polite">
      <h2 className="mb-4 text-xl font-bold">{searchResultsText.heading}</h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {clinics.map((clinic) => (
          <button
            key={clinic.name}
            type="button"
            onClick={() => onSelect(clinic)}
            className="rounded-md border border-[#c5c9ce] bg-white p-4 text-left transition hover:border-[#172554] hover:shadow-sm focus-visible:outline-2 focus-visible:outline-[#172554]"
          >
            <h3 className="font-bold">{clinic.name}</h3>
            <p className="mt-2 text-sm">{clinic.location}</p>
            <p className="mt-2 text-sm">{clinic.specialties.join(searchResultsText.specialtySeparator)}</p>
            <p className="mt-2 text-sm">{clinic.hours}</p>
            <span className="mt-3 block text-sm font-semibold text-blue-700">{searchResultsText.viewClinic}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
