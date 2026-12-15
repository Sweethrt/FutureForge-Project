import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { KlinqIcon } from "../../assets/icons/klinq";
import Button from "../ui/Button";

export function Header() {
const navigate = useNavigate();
const { pathname } = useLocation();
const [menuOpen, setMenuOpen] = useState(false);
const isHome = pathname === "/";
const isSignup = pathname === "/signup";
const isLogin = pathname === "/login";
const isDashboard = pathname === "/dashboard";
const isSignedIn = localStorage.getItem("futureforge-authenticated") === "true";

const logout = () => {
  localStorage.removeItem("futureforge-authenticated");
  localStorage.removeItem("futureforge-name");
  setMenuOpen(false);
  navigate("/");
};

  return (
    <header className="mx-auto sticky top-1 z-50 w-[calc(100%-1.5rem)] rounded-2xl border border-slate-300 bg-white p-3 sm:w-[90%] sm:p-4">
      <nav className="flex min-h-10 flex-wrap items-center justify-between gap-3 px-1 sm:px-4 lg:px-10">
        <div className="flex items-center gap-2">
          <KlinqIcon color="blue" />
          <p>Kliniq</p>
        </div>

        {(isHome || isDashboard) && (
            <div className="hidden flex-row gap-3 md:flex">
              <Button Link="/"> Find a clinic</Button>
              <Button variant="secondary"> Speciality </Button>
              <Button variant="secondary"> How it works</Button>
            </div>
         )}

        <div className="relative flex flex-row gap-3">
            {isSignedIn && <>
              <button type="button" onClick={() => setMenuOpen((open) => !open)} aria-label="Open patient menu" aria-expanded={menuOpen} className="flex size-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-xl text-[#10224f] shadow-sm hover:bg-slate-50">☰</button>
              {menuOpen && <div className="absolute right-0 top-12 z-[60] w-60 rounded-xl border border-slate-200 bg-white p-2 text-sm text-slate-800 shadow-xl">
                <Link to="/" onClick={() => setMenuOpen(false)} className="block rounded-lg px-3 py-2.5 hover:bg-slate-100">Book an appointment</Link>
                <Link to="/appointments" onClick={() => setMenuOpen(false)} className="block rounded-lg px-3 py-2.5 hover:bg-slate-100">My appointments</Link>
                <Link to="/dashboard" onClick={() => setMenuOpen(false)} className="block rounded-lg px-3 py-2.5 hover:bg-slate-100">My dashboard</Link>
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
