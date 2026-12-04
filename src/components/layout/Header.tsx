// import { NavLink } from 'react-router-   bdom'
import { useLocation } from "react-router-dom";
import { KlinqIcon } from "../../assets/icons/klinq";
import Button from "../ui/Button";

export function Header() {
  const isHome = useLocation().pathname === "/home";
  const isSignup = useLocation().pathname === "/signup";
  const isLogin = useLocation().pathname === "/login";



  
  return (
    <header className="border border-slate-300 bg-white w-[90%] mx-auto rounded-2xl h-[55px]">
      <nav className="flex flex-row items-center justify-between h-full px-10">
        <div className="flex items-center gap-2">
          <KlinqIcon color="blue" />
          <p>Kliniq</p>
        </div>

        {isHome && (
            <div className="flex flex-row gap-3">
              <Button Link="/"> Find a clinic</Button>
              <Button variant="secondary"> Speciality </Button>
              <Button variant="secondary"> How it works</Button>
            </div>
         )}

        <div className="flex flex-row gap-3">
            {(isHome || isLogin) && (
          <Button variant="ghost" Link="/signup">
            Sign Up
          </Button>
            )}
            {(isHome || isSignup) && (
            <Button variant="outline" Link="/login">
              Login
            </Button>
            )}
          
         
        </div>
      </nav>
    </header>
  );
}
