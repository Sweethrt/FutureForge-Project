import { useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Button from "../../../components/ui/Button";
import {
  usePatientLoginMutation,
  useVerifyAuthenticationMutation,
} from "../../../store/services/authapi";
// import Home from "../../Home"


const loginPageText = {
  title: "Welcome back",
  emailLabel: "Email address",
  emailPlaceholder: "inem@gmail.com",
  passwordLabel: "Password",
  submit: "Log in",
  signupPrompt: "New here?",
  signupLink: "Create an account",
};

function getLoginErrorMessage(error: unknown) {
  if (error instanceof Error) return error.message;
  if (typeof error === "object" && error !== null && "data" in error) {
    const data = error.data;
    if (typeof data === "string") return data;
    if (typeof data === "object" && data !== null) {
      for (const key of ["message", "detail", "error"]) {
        const value = (data as Record<string, unknown>)[key];
        if (typeof value === "string") return value;
      }
    }
  }
  return "We couldn't log you in. Check your email and password, then try again.";
}

export function LoginPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [patientLogin, { isLoading: isLoggingIn }] = usePatientLoginMutation();
  const [verifyAuthentication, { isLoading: isVerifying }] = useVerifyAuthenticationMutation();
  const [loginError, setLoginError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoginError("");

    try {
      const response = await patientLogin({
        email: email.trim(),
        password,
      }).unwrap();
      const accessToken = response.access_token ?? response.token;
      if (!accessToken) {
        throw new Error("The login response did not include an access token.");
      }

      await verifyAuthentication(accessToken).unwrap();

      localStorage.setItem("futureforge-access-token", accessToken);
      localStorage.setItem("futureforge-authenticated", "true");
      localStorage.setItem("futureforge-email", email.trim());
      const patientName = response.user?.full_name ?? response.full_name;
      if (patientName) localStorage.setItem("futureforge-name", patientName);

      const from = (location.state as { from?: string } | null)?.from;
      navigate(from ?? "/dashboard", { replace: true });
    } catch (error) {
      setLoginError(getLoginErrorMessage(error));
    }
  }

  return (
    <section className="mx-auto max-w-md rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
      <h1 className="text-3xl font-bold text-slate-900">{loginPageText.title}</h1>
      {(location.state as { notice?: string } | null)?.notice && (
        <p role="status" className="mt-4 rounded-lg bg-blue-50 px-4 py-3 text-sm text-blue-800">
          {(location.state as { notice: string }).notice}
        </p>
      )}

      <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-700">
            {loginPageText.emailLabel}
          </span>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder={loginPageText.emailPlaceholder}
            required
            className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10"
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-700">
            {loginPageText.passwordLabel}
          </span>
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="••••••••"
            required
            minLength={6}
            className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10"
          />
        </label>

        {loginError && <p role="alert" className="text-sm text-red-600">{loginError}</p>}

        <Button type="submit" fullWidth loading={isLoggingIn || isVerifying}>
          {isVerifying ? "Verifying account..." : isLoggingIn ? "Logging in..." : loginPageText.submit}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-600">
        {loginPageText.signupPrompt}{" "}
        <Link
          to={"/signup"}
          state={location.state}
          className="font-semibold text-slate-900 hover:underline"
        >
          {loginPageText.signupLink}
        </Link>
      </p>
    </section>
  );
}
