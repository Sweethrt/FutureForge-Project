import { DentistryIcon } from "../../assets/icons/dentistry";
import { EntIcon } from "../../assets/icons/ent";
import { EyeIcon } from "../../assets/icons/eye";
import { FertilityIcon } from "../../assets/icons/fertility";
import { GenmedIcon } from "../../assets/icons/genmed";
import { LocationIcon } from "../../assets/icons/location";
import { PediatricIcon } from "../../assets/icons/pediatric";
import { RightarrowIcon } from "../../assets/icons/rightarrow";
import { SearchIcon } from "../../assets/icons/search";
import { KliniqNotice } from "../../components/layout/Kliniqnotice";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";

const Home = () => {
  const specialities = [
    {
      title: "Paediatric",
      description: "For babies and children",
      icon: <PediatricIcon />,
    },
    {
      title: "Dentistry",
      description: "Teeth and gums",
      icon: <DentistryIcon />,
    },
    {
      title: "ENT (Ear, Nose and Throat)",
      description: "Ear, nose and throat care",
      icon: <EntIcon />,
    },
    {
      title: "Fertility clinic",
      description: "Help with getting pregnant",
      icon: <FertilityIcon />,
    },
    {
      title: "General Medicine",
      description: "Everyday health problems",
      icon: <GenmedIcon />,
    },
    {
      title: "Eye Clinic (Ophthalmology)",
      description: "Eye tests and eye care",
      icon: <EyeIcon />,
    },
  ];
  const steps = [
    {
      title: "Find a clinic",
      description: "Search by area or speciality and compare opening hours",
    },
    {
      title: "Book an appointment",
      description: "Pick a time slot that works for you",
    },
    {
      title: "Get treated",
      description: "Visit the clinic and receive your care",
    },
  ];

  const lowerbuttons = [
    { id: 1, label: "Agege" },
    { id: 2, label: "Ajeromi-ifelodun" },
    { id: 3, label: "Alimosho" },
    { id: 4, label: "Amuwo-Odofin" },
    { id: 5, label: "Apapa" },
    { id: 6, label: "Badagry" },
    { id: 7, label: "Epe" },
    { id: 8, label: "Eti-Osa" },
    { id: 9, label: "Ibeju-Lekki" },
    { id: 10, label: "Ifako-Ijaye" },
    { id: 11, label: "Ikeja" },
    { id: 12, label: "Ikorodu" },
    { id: 13, label: "Kosofe" },
    { id: 14, label: "Lagos-Island" },
    { id: 15, label: "Lagos Mainland" },
    { id: 16, label: "Mushin" },
    { id: 17, label: "Ojo" },
    { id: 18, label: "Oshodi-Isolo" },
    { id: 19, label: "Shomolu" },
    { id: 20, label: "Surulere" },
  ];

  return (
    <div className="h-screen w-[90%] mx-auto bg-[#FDFEFF]">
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
        <div className="w-[100%] h-[50px] border rounded-3xl mt-8 items-center flex gap-5 px-3 mb-10 ">
          <div className="flex flex-row items-center w-[45%] ">
            <SearchIcon />
            <Input placeholder="Search clinic or specialty" />
          </div>
          <div className="flex flex-row items-center w-[45%] h-[25px]  border-l-2 border-[#C3C9D1] px-2">
            <LocationIcon />
            <Input placeholder="Location: all of Lagos" />
          </div>
          <div>
            <Button variant="ghost">Search</Button>
          </div>
        </div>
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
        <h1 className="text-xl">LOCAL GOVERNMENT, A TO Z</h1>
        <div className="flex flex-row flex-wrap w-[100%]  justify-between gap-x-4 gap-y-10 mt-8 pb-10">
          {lowerbuttons.map((btn) => (
            <div key={btn.id} className="w-[19%] ">
              <Button
                className="w-full h-[70px] text-black bg-[#F4F9FD] text-xl border font-thin"
                variant="outline"
              >
                {btn.label}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
