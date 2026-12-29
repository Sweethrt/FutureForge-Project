import { ExclaimIcon } from "../../assets/icons/Exclamation";
import { KlinqIcon } from "../../assets/icons/klinq";
import { Link } from "react-router-dom";

// EDITABLE SHARED FOOTER TEXT
const footerText = {
  tagline: "Book clinic viits in lagos , without the wait",
  columns: [
    { title: "PATIENTS", links: ["Find a clinic", "Specialities", "How it works", "Log in"] },
    { title: "CLINICS", links: ["For clinic", "List your clinic"] },
    { title: "HELP", links: ["Help Center", "Contact Us"] },
    { title: "LEGAL", links: ["Terms of Service", "Privacy Policy"] },
  ],
  emergencyNotice: "Kliniq is not for emergencies. In an emergency, go to the nearest hospital.",
  copyright: "© 2024 Kliniq",
};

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
      <section className="mx-auto flex max-w-7xl flex-col px-4 py-8 text-sm text-slate-500 sm:px-6">
        <div className="mx-auto mb-8 flex w-full flex-col gap-8 sm:w-[90%] md:flex-row md:gap-10">
          <div className="flex flex-col gap-3 md:w-[20%]">
            <div className="flex flex-row gap-3 ">
              <KlinqIcon />
              <p className="text-white font-bold text-xl ">Kliniq</p>
            </div>
            <p className="text-white">
              {footerText.tagline}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 md:ml-auto md:w-[70%] md:gap-6">
            {footerText.columns.map((column) => <div key={column.title} className="flex flex-col gap-3 text-white">
              <h1 className="text-white font-bold">{column.title}</h1>
              {column.links.map((label) => label === "Privacy Policy" ? (
                <Link key={label} to="/privacy" className="text-white hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                  {label}
                </Link>
              ) : <p key={label}>{label}</p>)}
            </div>)}
          </div>
          

        </div>

        <div className="mx-auto flex w-full flex-col items-start justify-between gap-4 border-t border-gray-600 pt-6 sm:w-[90%] sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <ExclaimIcon />

              <p className="text-white">
                {footerText.emergencyNotice}
              </p>
            </div>
            <p className="text-white">{footerText.copyright}</p>
          </div>
      </section>
    </footer>
  );
}
