import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Button from "../../../components/ui/Button";
import { usePatientRegistrationMutation } from "../../../store/services/authapi";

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
  const [register] = usePatientRegistrationMutation();
  const location = useLocation();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [name, setName] = useState("");
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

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

  const getRegistrationErrorMessage = (error: unknown) => {
    if (typeof error === "object" && error !== null && "data" in error) {
      const data = error.data;
      if (typeof data === "object" && data !== null) {
        for (const key of ["message", "detail", "error"]) {
          const value = (data as Record<string, unknown>)[key];
          if (typeof value === "string") return value;
        }
      }
    }
    return "We couldn't create your account. Please check your details and try again.";
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setTouched({ name: true, email: true, phone: true, password: true, confirmPassword: true });
    setSubmitError("");
    if (!name.trim() || !isValid) return;

    const payload = {
      full_name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      password: password,
    };

    setIsSubmitting(true);
    try {
      await register(payload).unwrap();
      const from = (location.state as { from?: string } | null)?.from;
      navigate("/login", {
        replace: true,
        state: {
          ...(typeof location.state === "object" && location.state ? location.state : {}),
          from,
          notice: "Your account has been created. Please log in.",
        },
      });
    } catch (error) {
      setSubmitError(getRegistrationErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  };


  return (
    <div className="mx-auto mt-4 flex w-full max-w-xl flex-col gap-6 sm:mt-10">
      <h1 className="text-3xl font-semibold text-[#000000]">
        {signupPageText.title}
      </h1>
      <p className="text-sm text-slate-600">{signupPageText.introduction}</p>
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4 w-full">
      <div className="flex flex-col gap-2 w-full">
        <p>{signupPageText.nameLabel}</p>
        <input
          type="text"
          placeholder={signupPageText.namePlaceholder}
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
          className="border border-gray-300 w-full rounded-md py-2 px-4 focus:ring-2 focus:ring-blue-500"
        />
        {!name.trim() && touched.name && <p className="text-red-500 text-sm">Enter your full name</p>}
      </div>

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

      {submitError && <p role="alert" className="text-sm text-red-600">{submitError}</p>}
      <Button type="submit" loading={isSubmitting} disabled={isSubmitting}>
        {isSubmitting ? "Creating account..." : signupPageText.createAccount}
      </Button>
    </form>
    <p className="text-sm text-slate-600">{signupPageText.existingAccount} <Link to="/login" state={location.state} className="font-semibold text-blue-700">{signupPageText.loginLink}</Link></p>

    </div>
  );
}
