import { ExclaimIcon } from "../../assets/icons/Exclamation";
import { KlinqIcon } from "../../assets/icons/klinq";

// const columns = [
//   {
//     title: "Patients",
//     links: [
//       { label: "Find clinic", href: "/" },
//       { label: "Specialties", href: "/#specialty" },
//       { label: "How it works", href: "/#how-it-works" },
//       { label: "Log in", href: "/login" },
//     ],
//   },
//   {
//     title: "Clinics",
//     links: [
//       { label: "For clinic", href: "/for-clinics" },
//       { label: "List your clinic", href: "/list-your-clinic" },
//     ],
//   },
//   {
//     title: "Help",
//     links: [
//       { label: "Help centre", href: "/help" },
//       { label: "Contact us", href: "/contact" },
//     ],
//   },
//   {
//     title: "Legal",
//     links: [
//       { label: "Terms", href: "/terms" },
//       { label: "Privacy Policy", href: "/privacy" },
//     ],
//   },
// ];


export function Footer() {
  return (
    <footer className="bg-[#0B1B4D]">
      <section className="mx-auto flex max-w-7xl flex-col border-b border-gray-600 px-4 py-8 text-sm text-slate-500 sm:px-6">
        <div className="mx-auto mb-8 flex w-full flex-col gap-8 sm:w-[90%] md:flex-row md:gap-10">
          <div className="flex flex-col gap-3 md:w-[20%]">
            <div className="flex flex-row gap-3 ">
              <KlinqIcon />
              <p className="text-white font-bold text-xl ">Kliniq</p>
            </div>
            <p className="text-white">
              Book clinic viits in lagos , without the wait
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 md:ml-auto md:w-[70%] md:gap-6">
            <div className="flex flex-col gap-3 text-white">
              <h1 className="text-white font-bold">PATIENTS</h1>
              <p className="text-white font-">Find a clinic</p>
              <p>Specialities</p>
              <p>How it works</p>
              <p>Log in</p>
            </div>

            <div className="flex flex-col gap-3 text-white">
              <h1 className="text-white font-bold">CLINICS</h1>
              <p>For clinic</p>
              <p>List your clinic</p>
            </div>

            <div className="flex flex-col gap-3 text-white">
              <h1 className="text-white font-bold">HELP</h1>
              <p>Help Center</p>
              <p>Contact Us</p>
            </div>

            <div className="flex flex-col gap-3 text-white">
              <h1 className="text-white font-bold">LEGAL</h1>
              <p>Terms of Service</p>
              <p>Privacy Policy</p>
            </div>
          </div>
          

        </div>

        <div className="mx-auto flex w-full flex-col items-start justify-between gap-4 sm:w-[90%] sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <ExclaimIcon />

              <p className="text-white">
                Kliniq is not for emergencies. In an emergency, go to the
                nearest hospital.
              </p>
            </div>
            <p className="text-white">© 2024 Kliniq</p>
          </div>
      </section>
    </footer>
  );
}
