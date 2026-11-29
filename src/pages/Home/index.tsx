import { LocationIcon } from "../../assets/icons/location";
import { SearchIcon } from "../../assets/icons/search";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";

const Home = () => {
  const buttons = [
    { id: 1, label: "Pediatric" },
    { id: 2, label: "Dentistry" },
    { id: 3, label: "ENT" },
    { id: 4, label: "Fertility clinic" },
    { id: 5, label: "Eye clinic" },
    { id: 6, label: "General Medicine" },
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
  return (
    <div className="h-screen w-[90%] mx-auto bg-[#FDFEFF]">
      <div className="w-[90%] mx-auto  ">
        <div className="gap-5 flex flex-col ">
          <h1 className="text-[#0B1B4D] font-bold text-4xl">
            Find a clinic near you. Book in <br />
            under 2 minutes.
          </h1>
          <p className="text-[#3E4E62] ">
            Pick a clinic, choose a 30 minute time and keep track of your visit.
            <br /> No queue.{" "}
          </p>
          <div>
            <p className="bg-[#EBD2D2] text-[#9B1C1C] p-2 flex justify-center w-[560px] rounded">
              <strong>Kliniq is not for emergencies.</strong> In an emergency,
              go to the nearest hospital.
            </p>
          </div>
        </div>
        <div className="w-[95%] h-[50px] border rounded-3xl mt-8 items-center flex gap-5 px-3 mb-5">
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
        <h1>SPECIALITY</h1>
        <div className="flex flex-row flex-wrap w-[100%]  justify-between gap-10 mt-8 mb-10">
          {buttons.map((btn) => (
            <div key={btn.id} className="w-[30%] ">
              <Button
                className="w-full h-[60px] text-black bg-[#F4F9FD] text-lg border font-thin"
                variant="outline"
              >
                {btn.label}
              </Button>
            </div>
          ))}
        </div>
        <h1 className="text-2xl mb-5">
          <strong>How it works</strong>
        </h1>
        <div className="w-full flex flex-wrap flex-row justify-between gap-10">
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
      </div>
    </div>
  );
};

export default Home;
