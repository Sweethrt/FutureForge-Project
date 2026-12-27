import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Button from "../../../components/ui/Button";

// EDITABLE SIGN-UP PAGE TEXT
const signupPageText = {
  title: "Create your Account",
  introduction: "Create an account to continue booking your appointment.",
  nameLabel: "Full name",
  namePlaceholder: "Inemesit Francis",
  emailLabel: "Email",
  emailPlaceholder: "Inem@gmail.com",
  phoneLabel: "Phone number",
  phonePlaceholder: "0123-456-7890",
  passwordLabel: "Password",
  passwordPlaceholder: "********",
  confirmPasswordLabel: "Confirm Password",
  createAccount: "Create account",
  existingAccount: "Already have an account?",
  loginLink: "Log in",
  errors: {
    email: "Enter a valid email address",
    phone: "Enter at least 11 digits",
    password: "Add at least 8 characters",
    confirmPassword: "Passwords do not match",
  },
};

type FieldProps = {
  label: string;
  type?: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  onBlur: () => void;
  error?: string;
};

function Field({ label, type = "text", placeholder, value, onChange, onBlur, error }: FieldProps) {
  return (
    <div className="flex flex-col gap-2 w-full">
      <p>{label}</p>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        className={`border w-full rounded-md py-2 px-4 focus:ring-2 ${
          error
            ? "border-red-500 focus:ring-red-500"
            : "border-gray-300 focus:ring-blue-500"
        }`}
      />
      {error && <p className="text-red-500 text-sm">{error}</p>}
    </div>
  );
}

export function SignUpPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [name, setName] = useState("");
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const touch = (name: string) => setTouched((t) => ({ ...t, [name]: true }));

  // Validation rules
  const errors = {
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
      ? ""
      : signupPageText.errors.email,
    phone: phone.replace(/\D/g, "").length >= 11
      ? ""
      : signupPageText.errors.phone,
    password: password.length >= 8
      ? ""
      : signupPageText.errors.password,
    confirmPassword: confirmPassword === password
      ? ""
      : signupPageText.errors.confirmPassword,
  };

  const isValid = Object.values(errors).every((e) => e === "");

  // Only show an error once the field has been touched
  const err = (name: keyof typeof errors) => (touched[name] ? errors[name] : "");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Reveal all errors if the user submits too early
    setTouched({ email: true, phone: true, password: true, confirmPassword: true });
    if (!isValid) return;
    localStorage.setItem("futureforge-authenticated", "true");
    const patientName = name.trim().split(/\s+/).filter(Boolean).slice(0, 2).join(" ");
    localStorage.setItem("futureforge-name", patientName || "Patient");
    localStorage.setItem("futureforge-email", email.trim());
    localStorage.setItem("futureforge-phone", phone.trim());
    localStorage.setItem("futureforge-password", password);
    navigate((location.state as { from?: string } | null)?.from ?? "/", { replace: true });
  };


  return (
    <div className="mx-auto mt-4 flex w-full max-w-xl flex-col gap-6 sm:mt-10">
      <h1 className="text-3xl font-semibold text-[#000000]">
        {signupPageText.title}
      </h1>
      <p className="text-sm text-slate-600">{signupPageText.introduction}</p>
      <div className="flex flex-col gap-4 w-full ">
        <p>{signupPageText.nameLabel}</p>
        <div>
          <input
            type="text"
            placeholder={signupPageText.namePlaceholder}
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="border border-gray-300 w-full rounded-md py-2 px-4 focus:ring-2 focus:ring-blue-500 "
          />
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4 w-full">
      <Field
        label={signupPageText.emailLabel}
        placeholder={signupPageText.emailPlaceholder}
        value={email}
        onChange={setEmail}
        onBlur={() => touch("email")}
        error={err("email")}
      />
      <Field
        label={signupPageText.phoneLabel}
        type="tel"
        placeholder={signupPageText.phonePlaceholder}
        value={phone}
        onChange={setPhone}
        onBlur={() => touch("phone")}
        error={err("phone")}
      />
      <Field
        label={signupPageText.passwordLabel}
        type="password"
        placeholder={signupPageText.passwordPlaceholder}
        value={password}
        onChange={setPassword}
        onBlur={() => touch("password")}
        error={err("password")}
      />
      <Field
        label={signupPageText.confirmPasswordLabel}
        type="password"
        placeholder={signupPageText.passwordPlaceholder}
        value={confirmPassword}
        onChange={setConfirmPassword}
        onBlur={() => touch("confirmPassword")}
        error={err("confirmPassword")}
      />

      <Button type="submit">{signupPageText.createAccount}</Button>
    </form>
    <p className="text-sm text-slate-600">{signupPageText.existingAccount} <Link to="/login" state={location.state} className="font-semibold text-blue-700">{signupPageText.loginLink}</Link></p>

    </div>
  );
}
