import { useEffect } from "react";
import {
  Link,
  useLocation,
  useNavigate,
  useSearchParams,
} from "react-router-dom";
import { clinics } from "../Home/data";

const tooLatePageText = {
  title: "Too late to change this visit",
  message:
    "Changes are not allowed within 2 hours to the appointment. Please call the clinic.",
  call: "Call",
  back: "Back to my appointments",
  phoneUnavailable: "Clinic phone number unavailable",
};

type Appointment = { reference: string; clinic: string };

function findAppointment(reference: string) {
  try {
    const appointments = JSON.parse(
      localStorage.getItem("futureforge-bookings") ?? "[]",
    ) as Appointment[];
    const match = appointments.find(
      (appointment) => appointment.reference === reference,
    );
    if (match) return match;
    const previous = localStorage.getItem("futureforge-upcoming-appointment");
    return previous ? (JSON.parse(previous) as Appointment) : null;
  } catch {
    return null;
  }
}

export function TooLateToChangePage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const reference = searchParams.get("reference") ?? "";
  const appointment = findAppointment(reference);
  const clinic = appointment
    ? clinics.find((item) => item.name === appointment.clinic)
    : undefined;

  useEffect(() => {
    if (localStorage.getItem("futureforge-authenticated") !== "true") {
      navigate("/login", {
        replace: true,
        state: { from: `${location.pathname}${location.search}` },
      });
    }
  }, [location.pathname, location.search, navigate]);

  if (localStorage.getItem("futureforge-authenticated") !== "true") return null;

  return (
    <main className="flex min-h-[55vh] items-center justify-center  px-5 py-12 text-center text-[#142653]">
      <section className="mx-auto flex w-full max-w-md flex-col items-center px-6 py-8 sm:px-8">
        <span
          className="mb-4 flex size-12 items-center justify-center rounded-full bg-[#e6efff] text-blue-700"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 24 24"
            className="size-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <rect x="5" y="10" width="14" height="11" rx="2" />
            <path d="M8 10V7a4 4 0 0 1 8 0v3" />
          </svg>
        </span>
        <h1 className="text-2xl font-extrabold tracking-tight">
          {tooLatePageText.title}
        </h1>
        <div
          role="alert"
          className="mt-5 w-full text-sm font-medium leading-6 text-slate-600"
        >
          <p>{tooLatePageText.message}</p>
        </div>
        {clinic ? (
          <a
            href={`tel:${clinic.phone}`}
            className="mt-5 inline-flex min-w-32 items-center justify-center gap-2 rounded-full bg-[#244fe0] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-800"
          >
            <span aria-hidden="true"></span>
            {tooLatePageText.call}
          </a>
        ) : (
          <p className="mt-5 text-sm font-medium text-slate-600">
            {tooLatePageText.phoneUnavailable}
          </p>
        )}
        <Link
          to="/appointments"
          className="mt-6 text-xs font-semibold text-blue-700 hover:underline"
        >
          {tooLatePageText.back}
        </Link>
      </section>
    </main>
  );
}
