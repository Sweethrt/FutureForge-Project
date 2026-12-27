import { useState, type FormEvent, type ReactNode } from "react";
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

// EDITABLE HOME PAGE TEXT
const homePageText = {
  headlineFirstLine: "Find a clinic near you. Book in",
  headlineSecondLine: "under 2 minutes.",
  introductionFirstLine: "Pick a clinic, choose a 30 minute time and keep track of your visit.",
  introductionSecondLine: "No queue.",
  clinicSearchPlaceholder: "Search clinic or specialty",
  locationSearchPlaceholder: "Location: all of Lagos",
  searchButton: "Search",
  specialityHeading: "Find by speciality",
  allSpecialities: "All specialities",
  howItWorksHeading: "How it works",
  localGovernmentHeading: "LOCAL GOVERNMENT, A TO Z",
};

const Home = ({
  beforeSearch,
  showEmergencyNotice = true,
}: { beforeSearch?: ReactNode; showEmergencyNotice?: boolean } = {}) => {
  const [clinicQuery, setClinicQuery] = useState("");
  const [locationQuery, setLocationQuery] = useState("");
  const [searched, setSearched] = useState(false);
  const [selectedClinic, setSelectedClinic] = useState<
    (typeof clinics)[number] | null
  >(null);
  const matchingClinics = clinics.filter((clinic) => {
    const clinicText =
      `${clinic.name} ${clinic.specialties.join(" ")}`.toLowerCase();
    const query = clinicQuery.trim().toLowerCase();
    const shortQuery = query.split("(")[0].trim();
    const matchesClinic =
      !query || clinicText.includes(query) || clinicText.includes(shortQuery);
    return (
      matchesClinic &&
      clinic.location.toLowerCase().includes(locationQuery.trim().toLowerCase())
    );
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
    return (
      <ClinicDetails
        clinic={selectedClinic}
        onBack={() => setSelectedClinic(null)}
      />
    );
  }

  return (
    <div className="mx-auto w-full max-w-7xl bg-[#FDFEFF]">
      <div className="mx-auto w-full max-w-6xl">
        <div className="gap-5 flex flex-col ">
          <h1 className="text-3xl font-bold text-[#0B1B4D] sm:text-4xl">
            {homePageText.headlineFirstLine} <br className="hidden sm:block" />
            {homePageText.headlineSecondLine}
          </h1>
          <p className="text-[#3E4E62] ">
            {homePageText.introductionFirstLine}
            <br className="hidden sm:block" /> {homePageText.introductionSecondLine}{" "}
          </p>
          {showEmergencyNotice && <KliniqNotice />}
        </div>
        {beforeSearch}
        <form
          onSubmit={(event: FormEvent<HTMLFormElement>) => {
            event.preventDefault();
            setSearched(true);
          }}
          className="mt-8 mb-10 flex h-auto w-full flex-col items-stretch gap-2 rounded-2xl border p-3 sm:flex-row sm:items-center sm:gap-3 sm:rounded-3xl"
        >
          <div className="flex min-w-0 w-full flex-row items-center sm:w-[45%]">
            <SearchIcon />
            <Input
              placeholder={homePageText.clinicSearchPlaceholder}
              value={clinicQuery}
              onChange={(event) => updateClinicQuery(event.target.value)}
            />
          </div>
          <div className="flex min-w-0 w-full flex-row items-center border-t border-[#C3C9D1] px-2 sm:h-[25px] sm:w-[45%] sm:border-l-2 sm:border-t-0">
            <LocationIcon />
            <Input
              placeholder={homePageText.locationSearchPlaceholder}
              value={locationQuery}
              onChange={(event) => updateLocationQuery(event.target.value)}
            />
          </div>
          <div>
            <Button type="submit" variant="ghost">
              {homePageText.searchButton}
            </Button>
          </div>
        </form>
        {searched &&
          (matchingClinics.length === 0 ? (
            <SearchEmptyState onClear={clearSearch} />
          ) : (
            <SearchResults
              clinics={matchingClinics}
              onSelect={setSelectedClinic}
            />
          ))}
        {!searched && (
          <>
            <div className="mx-auto flex flex-row items-center justify-between pb-5">
              <h1 className="text-2xl font-bold">{homePageText.specialityHeading}</h1>
              <div className="flex flex-row">
                <p>{homePageText.allSpecialities}</p>
                <RightarrowIcon />
              </div>
            </div>
            <div className="flex w-full flex-row flex-wrap gap-x-3 gap-y-4 pb-10 sm:gap-x-5 sm:gap-y-8">
              {specialities.map((item) => (
                <Button
                  key={item.title}
                  onClick={() => searchBySpecialty(item.title)}
                  className="h-[150px] w-[calc(50%-0.375rem)] justify-normal gap-2 whitespace-normal border border-[#C3C9D1] bg-transparent sm:w-[30%] lg:w-[15%]"
                >
                  <div className="flex flex-col gap-y-0">
                    <div className="bg-[#0B1B4D] w-[30px] h-[30px] flex flex-col items-center justify-center rounded-full mb-2">
                      {item.icon}
                    </div>
                    <div className="flex flex-col items-start mt-0">
                      <h1 className="text-[#0B1B4D] mb-2 text-left">
                        {item.title}
                      </h1>
                      <p className="text-left text-[#55627A]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Button>
              ))}
            </div>
          </>
        )}
        <h1 id="how-it-works" className="text-2xl mb-5">
          <strong>{homePageText.howItWorksHeading}</strong>
        </h1>
        <div className="mb-10 flex w-full flex-row flex-wrap justify-between gap-4 sm:gap-10">
          {steps.map((step, index) => (
            <Button
              key={step.title}
              className="h-auto min-h-[100px] w-full justify-normal gap-2 border border-[#C3C9D1] bg-transparent sm:w-[45%] lg:w-[30%]"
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
        {!searched && (
          <>
            <h1 className="text-xl">{homePageText.localGovernmentHeading}</h1>
            <div className="mt-8 flex w-full flex-row flex-wrap justify-between gap-x-3 gap-y-4 pb-10 sm:gap-x-4 sm:gap-y-8">
              {localGovernments.map((label) => (
                <div
                  key={label}
                  className="w-[calc(50%-0.375rem)] sm:w-[30%] lg:w-[19%]"
                >
                  <Button
                    onClick={() => searchByLocation(label)}
                    className="h-[70px] w-full border bg-[#F4F9FD] text-base font-thin text-black sm:text-xl"
                    variant="outline"
                  >
                    {label}
                  </Button>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Home;
