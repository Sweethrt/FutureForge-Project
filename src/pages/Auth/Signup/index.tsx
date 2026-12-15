import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Button from "../../../components/ui/Button";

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
      : "Enter a valid email address",
    phone: phone.replace(/\D/g, "").length >= 11
      ? ""
      : "Enter at least 11 digits",
    password: password.length >= 8
      ? ""
      : "Add at least 8 characters",
    confirmPassword: confirmPassword === password
      ? ""
      : "Passwords do not match",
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
    navigate((location.state as { from?: string } | null)?.from ?? "/", { replace: true });
  };


  return (
    <div className="mx-auto mt-4 flex w-full max-w-xl flex-col gap-6 sm:mt-10">
      <h1 className="text-3xl font-semibold text-[#000000]">
        Create your Account
      </h1>
      <p className="text-sm text-slate-600">Create an account to continue booking your appointment.</p>
      <div className="flex flex-col gap-4 w-full ">
        <p>Full name</p>
        <div>
          <input
            type="text"
            placeholder="Inemesit Francis"
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="border border-gray-300 w-full rounded-md py-2 px-4 focus:ring-2 focus:ring-blue-500 "
          />
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4 w-full">
      <Field
        label="Email"
        placeholder="Inem@gmail.com"
        value={email}
        onChange={setEmail}
        onBlur={() => touch("email")}
        error={err("email")}
      />
      <Field
        label="Phone number"
        type="tel"
        placeholder="0123-456-7890"
        value={phone}
        onChange={setPhone}
        onBlur={() => touch("phone")}
        error={err("phone")}
      />
      <Field
        label="Password"
        type="password"
        placeholder="********"
        value={password}
        onChange={setPassword}
        onBlur={() => touch("password")}
        error={err("password")}
      />
      <Field
        label="Confirm Password"
        type="password"
        placeholder="********"
        value={confirmPassword}
        onChange={setConfirmPassword}
        onBlur={() => touch("confirmPassword")}
        error={err("confirmPassword")}
      />

      <Button type="submit">Create account</Button>
    </form>
    <p className="text-sm text-slate-600">Already have an account? <Link to="/login" state={location.state} className="font-semibold text-blue-700">Log in</Link></p>

    </div>
  );
}
