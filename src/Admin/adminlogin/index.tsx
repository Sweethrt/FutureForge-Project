import { useState, type FormEvent } from "react";
import { clinics } from "../../pages/Home/data";
import { useNavigate } from "react-router-dom";

const adminLoginPageText = {
  title: "Sign in to your clinic",
  description: "For clinic staff. Manage doctors, times and bookings.",
  infoTitle: "Clinic logins",
  infoMessage: "Each clinic has its own login. Pick one to fill in the form.",
  clinicLabel: "Choose a clinic",
  emailLabel: "Work email",
  passwordLabel: "Password",
  hidePassword: "Hide",
  showPassword: "Show",
  submit: "Sign in",
  doctorPrompt: "Looking for a doctor?",
  findClinic: "Find a clinic",
};

export function AdminLoginPage() {
  const navigate = useNavigate();
  const [clinic, setClinic] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    navigate("/admin/today");
  }

  return (
    <main className="box-border flex w-full items-center justify-center overflow-hidden  px-4 py-6 font-sans text-[#10224f]">
      <section
        aria-labelledby="admin-login-heading"
        className="w-full max-w-[460px] rounded-2xl border border-[#d9e4f5] bg-white p-7 shadow-sm sm:p-9"
      >
        <div
          className="mb-5 flex size-12 items-center justify-center rounded-full bg-[#eaf1ff] text-[#2451df]"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 24 24"
            className="size-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
          >
            <path d="M5 21V5a2 2 0 0 1 2-2h8l4 4v14H5Z" />
            <path d="M15 3v5h4M8 12h8M8 15h8M8 18h5" />
          </svg>
        </div>
        <h1
          id="admin-login-heading"
          className="text-2xl font-bold leading-8 tracking-tight"
        >
          {adminLoginPageText.title}
        </h1>
        <p className="mt-2 text-sm leading-6 text-[#52617b]">
          {adminLoginPageText.description}
        </p>

        <div className="mt-6 rounded-lg border border-[#d5e2ff] bg-[#eaf1ff] p-4">
          <div className="flex items-start gap-2">
            <span
              aria-hidden="true"
              className="mt-px flex size-4 shrink-0 items-center justify-center rounded-full border border-[#3562ff] text-[10px] font-bold text-[#3562ff]"
            >
              i
            </span>
            <div className="w-full">
              <p className="text-xs font-bold">
                {adminLoginPageText.infoTitle}
              </p>
              <p className="mt-1 text-[11px] leading-4">
                {adminLoginPageText.infoMessage}
              </p>
              <label className="sr-only" htmlFor="admin-clinic-select">
                {adminLoginPageText.clinicLabel}
              </label>
              <select
                id="admin-clinic-select"
                required
                value={clinic}
                onChange={(event) => setClinic(event.target.value)}
                className="mt-3 h-11 w-full rounded-md border border-[#dbe3f1] bg-white px-3 text-sm text-[#10224f] outline-none focus:border-[#3562ff] focus:ring-2 focus:ring-[#3562ff]/20"
              >
                <option value="">{adminLoginPageText.clinicLabel}</option>
                {clinics.map((item) => (
                  <option key={item.name} value={item.name}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <label
            htmlFor="admin-work-email"
            className="block text-sm font-semibold"
          >
            {adminLoginPageText.emailLabel}
          </label>
          <input
            id="admin-work-email"
            type="email"
            required
            autoComplete="username"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="-mt-3 h-12 w-full rounded-md border border-[#dbe3f1] bg-white px-3 text-sm outline-none focus:border-[#3562ff] focus:ring-2 focus:ring-[#3562ff]/20"
          />

          <label
            htmlFor="admin-password"
            className="block text-sm font-semibold"
          >
            {adminLoginPageText.passwordLabel}
          </label>
          <div className="-mt-3 flex h-12 items-center rounded-md border border-[#dbe3f1] bg-white pr-3 focus-within:border-[#3562ff] focus-within:ring-2 focus-within:ring-[#3562ff]/20">
            <input
              id="admin-password"
              type={showPassword ? "text" : "password"}
              required
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="h-full min-w-0 flex-1 rounded-md bg-transparent px-3 text-sm outline-none"
            />
            <button
              type="button"
              onClick={() => setShowPassword((show) => !show)}
              aria-pressed={showPassword}
              className="text-xs font-semibold text-[#2451df]"
            >
              {showPassword
                ? adminLoginPageText.hidePassword
                : adminLoginPageText.showPassword}
            </button>
          </div>

          <button
            type="submit"
            className="mt-2 h-12 w-full rounded-full bg-[#284fdb] text-sm font-semibold text-white transition hover:bg-[#1e40bd] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#284fdb] focus-visible:ring-offset-2"
          >
            {adminLoginPageText.submit}
          </button>
        </form>

        <div className="mt-6 border-t border-[#e6ebf3] pt-5 text-sm">
          <span>{adminLoginPageText.doctorPrompt} </span>
          <span className="font-medium text-[#2451df]">
            {adminLoginPageText.findClinic}
          </span>
        </div>
      </section>
    </main>
  );
}

export default AdminLoginPage;
