import { SearchIcon } from "../../assets/icons/search";

const Home = () => {
  return (
    <div className="h-screen w-[90%] mx-auto">

      <div>
        <div className="gap-5 flex flex-col ">
          <h1 className="text-[#0B1B4D] font-bold text-4xl">Find a clinic near you. Book in <br/>under 2 minutes.</h1>
          <p className="text-[#3E4E62] ">Pick a clinic, choose a 30 minute time and keep track of your visit.<br/> No queue. </p>
          <div><p className="bg-[#EBD2D2] text-[#9B1C1C] p-2 flex justify-center w-[560px] rounded"><strong>Kliniq is not for emergencies.</strong> In an emergency, go to the nearest hospital.</p></div>
        </div>
        <div className="w-full h-[50px] border rounded-3xl mt-8 items-center flex">
          <div className="flex flex-row ">
            <SearchIcon/>
            <input 
            placeholder="Search clinic or specialty"
            type="text"
            name
            />
          </div>
          <div></div>
          <div></div>
        </div>
        <div></div>
        <div></div>
       

      </div>
      

    </div>
  )
}

export default Home;