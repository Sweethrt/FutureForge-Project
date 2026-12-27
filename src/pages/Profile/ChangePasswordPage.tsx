import { useEffect, useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";


const changePasswordPageText = {
  profileBreadcrumb: "Profile",
  breadcrumbSeparator: "›",
  title: "Change password",
  currentPassword: "Current password",
  newPassword: "New password",
  confirmPassword: "Confirm new password",
  placeholder: "Placeholder",
  changePassword: "Change Password",
  cancel: "Cancel",
  mismatchError: "The new passwords do not match.",
  passwordUpdated: "Your password has been updated.",
};

const passwordFields = [
  { key: "current", label: changePasswordPageText.currentPassword },
  { key: "new", label: changePasswordPageText.newPassword },
  { key: "confirm", label: changePasswordPageText.confirmPassword },
] as const;

export function ChangePasswordPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [passwords, setPasswords] = useState({ current: "", next: "", confirm: "" });
  const [visibleFields, setVisibleFields] = useState<Record<string, boolean>>({});
  const [error, setError] = useState("");

  useEffect(() => {
    if (localStorage.getItem("futureforge-authenticated") !== "true") {
      navigate("/login", { replace: true, state: { from: `${location.pathname}${location.search}` } });
    }
  }, [location.pathname, location.search, navigate]);

  if (localStorage.getItem("futureforge-authenticated") !== "true") return null;

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (passwords.next !== passwords.confirm) {
      setError(changePasswordPageText.mismatchError);
      return;
    }

    localStorage.setItem("futureforge-password", passwords.next);
    localStorage.removeItem("futureforge-authenticated");
    localStorage.removeItem("futureforge-name");
    navigate("/login", { replace: true, state: { notice: changePasswordPageText.passwordUpdated } });
  };

  const updatePassword = (field: keyof typeof passwords, value: string) => {
    setPasswords((current) => ({ ...current, [field]: value }));
    setError("");
  };

  return (
    <main className="min-h-[75vh] bg-[#f4f9fd] px-4 py-8 text-[#142653] sm:py-12">
      <div className="mx-auto max-w-md">
        <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-2 text-[11px]">
          <Link to="/profile" className="font-medium text-blue-700 hover:underline">{changePasswordPageText.profileBreadcrumb}</Link>
          <span aria-hidden="true" className="text-slate-400">{changePasswordPageText.breadcrumbSeparator}</span>
          <span className="text-slate-600">{changePasswordPageText.title}</span>
        </nav>
        <h1 className="mb-5 text-xl font-bold">{changePasswordPageText.title}</h1>

        <form onSubmit={submit} className="rounded-2xl border border-[#d7e2f3] bg-white p-5 sm:p-6">
          <div className="space-y-4">
            {passwordFields.map((field) => {
              const stateKey = field.key === "new" ? "next" : field.key;
              const isVisible = visibleFields[field.key] ?? false;
              return (
                <label key={field.key} className="block text-[11px] font-medium text-[#25334d]">
                  {field.label}
                  <span className="mt-1.5 flex h-11 items-center rounded-md border border-[#cfd5df] bg-white pr-2 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100">
                    <input
                      type={isVisible ? "text" : "password"}
                      required={field.key !== "current"}
                      minLength={field.key === "current" ? undefined : 8}
                      value={passwords[stateKey]}
                      onChange={(event) => updatePassword(stateKey, event.target.value)}
                      placeholder={changePasswordPageText.placeholder}
                      autoComplete={field.key === "current" ? "current-password" : "new-password"}
                      className="h-full min-w-0 flex-1 rounded-md bg-transparent px-3 text-sm text-[#142653] outline-none"
                    />
                    <button
                      type="button"
                      aria-label={`${isVisible ? "Hide" : "Show"} ${field.label.toLowerCase()}`}
                      aria-pressed={isVisible}
                      onClick={() => setVisibleFields((current) => ({ ...current, [field.key]: !isVisible }))}
                      className="flex size-8 shrink-0 items-center justify-center rounded text-slate-500 hover:bg-slate-100"
                    >
                      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                        <path d="M2.5 12s3.3-6 9.5-6 9.5 6 9.5 6-3.3 6-9.5 6-9.5-6-9.5-6Z" />
                        <circle cx="12" cy="12" r="2.5" />
                        {!isVisible && <path d="m4 20 16-16" />}
                      </svg>
                    </button>
                  </span>
                </label>
              );
            })}
          </div>

          {error && <p role="alert" className="mt-4 rounded-md bg-red-50 px-3 py-2 text-xs text-red-700">{error}</p>}

          <div className="mt-5 flex items-center justify-between gap-4">
            <button type="submit" className="rounded-full bg-[#244fe0] px-4 py-2.5 text-[11px] font-semibold text-white hover:bg-blue-800">{changePasswordPageText.changePassword}</button>
            <Link to="/profile" className="text-[11px] font-semibold text-blue-700 hover:underline">{changePasswordPageText.cancel}</Link>
          </div>
        </form>
      </div>
    </main>
  );
}
