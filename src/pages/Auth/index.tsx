import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'

type AuthProps = {
  mode: 'login' | 'signup'
}

// EDITABLE SHARED AUTH FORM TEXT
const authPageText = {
  loginTitle: "Welcome back",
  signupTitle: "Create your account",
  loginDescription: "Sign in to continue to FutureForge.",
  signupDescription: "Join FutureForge to start building.",
  nameLabel: "Full name",
  namePlaceholder: "Alex Morgan",
  emailLabel: "Email address",
  emailPlaceholder: "you@example.com",
  passwordLabel: "Password",
  passwordPlaceholder: "••••••••",
  loginButton: "Log in",
  signupButton: "Create account",
  loginPrompt: "New to FutureForge?",
  signupPrompt: "Already have an account?",
  signupLink: "Create an account",
  loginLink: "Log in",
};

export function Auth({ mode }: AuthProps) {
  const isLogin = mode === 'login'
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    console.log(isLogin ? 'Login submitted' : 'Sign-up submitted', {
      name,
      email,
      password,
    })
  }

  return (
    <section className="mx-auto max-w-md rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
      <h1 className="text-3xl font-bold text-slate-900">
        {isLogin ? authPageText.loginTitle : authPageText.signupTitle}
      </h1>
      <p className="mt-2 text-slate-600">
        {isLogin ? authPageText.loginDescription : authPageText.signupDescription}
      </p>

      <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
        {!isLogin && (
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-700">{authPageText.nameLabel}</span>
            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder={authPageText.namePlaceholder}
              required
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10"
            />
          </label>
        )}

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-700">{authPageText.emailLabel}</span>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder={authPageText.emailPlaceholder}
            required
            className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10"
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-700">{authPageText.passwordLabel}</span>
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder={authPageText.passwordPlaceholder}
            required
            minLength={6}
            className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10"
          />
        </label>

        <button
          type="submit"
          className="w-full rounded-lg bg-slate-900 px-4 py-3 font-semibold text-white transition hover:bg-slate-700"
        >
          {isLogin ? authPageText.loginButton : authPageText.signupButton}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-600">
        {isLogin ? authPageText.loginPrompt : authPageText.signupPrompt}{' '}
        <Link
          to={isLogin ? '/signup' : '/login'}
          className="font-semibold text-slate-900 hover:underline"
        >
          {isLogin ? authPageText.signupLink : authPageText.loginLink}
        </Link>
      </p>
    </section>
  )
}

