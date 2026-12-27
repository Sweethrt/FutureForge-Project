import { useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
// import Home from "../../Home"

// EDITABLE LOGIN PAGE TEXT
const loginPageText = {
  title: "Welcome back",
  emailLabel: "Email address",
  emailPlaceholder: "inem@gmail.com",
  passwordLabel: "Password",
  submit: "Log in",
  signupPrompt: "New here?",
  signupLink: "Create an account",
  passwordUpdated: "Your password has been updated. Please log in with your new password.",
};

export function LoginPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    localStorage.setItem("futureforge-authenticated", "true");
    localStorage.setItem("futureforge-email", email.trim());
    navigate((location.state as { from?: string } | null)?.from ?? "/dashboard", { replace: true });
    // console.log(isLogin ? 'Login submitted' : 'Sign-up submitted', {
    //   name,
    //   email,
    //   password,
    // })
  }

  return (
    <section className="mx-auto max-w-md rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
      <h1 className="text-3xl font-bold text-slate-900">{loginPageText.title}</h1>
      {(location.state as { notice?: string } | null)?.notice && (
        <p role="status" className="mt-4 rounded-lg bg-blue-50 px-4 py-3 text-sm text-blue-800">
          {loginPageText.passwordUpdated}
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

        <button
          type="submit"
          className="w-full rounded-lg bg-slate-900 px-4 py-3 font-semibold text-white transition hover:bg-slate-700"
        >
          {loginPageText.submit}
        </button>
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
