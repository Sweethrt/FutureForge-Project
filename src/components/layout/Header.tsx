import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { KlinqIcon } from "../../assets/icons/klinq";
import Button from "../ui/Button";

export function Header() {
const navigate = useNavigate();
const { pathname } = useLocation();
const [menuOpen, setMenuOpen] = useState(false);
const [settingsOpen, setSettingsOpen] = useState(false);
const [theme, setTheme] = useState(() => localStorage.getItem("futureforge-theme") ?? "light");
const isHome = pathname === "/";
const isSignup = pathname === "/signup";
const isLogin = pathname === "/login";
const isDashboard = pathname === "/dashboard";
const isSignedIn = localStorage.getItem("futureforge-authenticated") === "true";

useEffect(() => {
  document.body.dataset.theme = theme;
  localStorage.setItem("futureforge-theme", theme);
}, [theme]);

const logout = () => {
  localStorage.removeItem("futureforge-authenticated");
  localStorage.removeItem("futureforge-name");
  setMenuOpen(false);
  setSettingsOpen(false);
  navigate("/");
};

  return (
    <header className="border border-slate-300 bg-white w-[90%] mx-auto rounded-2xl p-4 sticky top-1 z-50">
      <nav className="flex flex-row items-center justify-between h-full px-10">
        <div className="flex items-center gap-2">
          <KlinqIcon color="blue" />
          <p>Kliniq</p>
        </div>

        {(isHome || isDashboard) && (
            <div className="flex flex-row gap-3">
              <Button Link="/"> Find a clinic</Button>
              <Button variant="secondary"> Speciality </Button>
              <Button variant="secondary"> How it works</Button>
            </div>
         )}

        <div className="relative flex flex-row gap-3">
            {isSignedIn && <>
              <button type="button" onClick={() => { setMenuOpen((open) => !open); setSettingsOpen(false); }} aria-label="Open patient menu" aria-expanded={menuOpen} className="flex size-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-xl text-[#10224f] shadow-sm hover:bg-slate-50">☰</button>
              {menuOpen && <div className="absolute right-0 top-12 z-[60] w-60 rounded-xl border border-slate-200 bg-white p-2 text-sm text-slate-800 shadow-xl">
                <Link to="/dashboard" onClick={() => setMenuOpen(false)} className="block rounded-lg px-3 py-2.5 hover:bg-slate-100">My dashboard</Link>
                <Link to="/" onClick={() => setMenuOpen(false)} className="block rounded-lg px-3 py-2.5 hover:bg-slate-100">Book an appointment</Link>
                <button type="button" onClick={() => setSettingsOpen((open) => !open)} aria-expanded={settingsOpen} className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left hover:bg-slate-100">Settings <span aria-hidden="true">{settingsOpen ? "⌃" : "›"}</span></button>
                {settingsOpen && <div className="mx-2 mb-2 rounded-lg bg-slate-50 p-3">
                  <p className="mb-2 text-xs font-semibold text-slate-600">Appearance</p>
                  <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-200 p-1">
                    <button type="button" onClick={() => setTheme("light")} aria-pressed={theme === "light"} className={`rounded-md px-2 py-1.5 text-xs ${theme === "light" ? "bg-white font-semibold shadow-sm" : "text-slate-600"}`}>☀ Light</button>
                    <button type="button" onClick={() => setTheme("dark")} aria-pressed={theme === "dark"} className={`rounded-md px-2 py-1.5 text-xs ${theme === "dark" ? "bg-slate-800 font-semibold text-white shadow-sm" : "text-slate-600"}`}>☾ Dark</button>
                  </div>
                </div>}
                <div className="my-1 border-t border-slate-100" />
                <button type="button" onClick={logout} className="w-full rounded-lg px-3 py-2.5 text-left text-red-700 hover:bg-red-50">Log out</button>
              </div>}
            </>}
            {!isSignedIn && (isHome || isLogin) && (
          <Button variant="ghost" Link="/signup">
            Sign Up
          </Button>
            )}
            {!isSignedIn && (isHome || isSignup) && (
            <Button variant="outline" Link="/login">
              Login
            </Button>
            )}
          
         
        </div>
      </nav>
    </header>
  );
}
