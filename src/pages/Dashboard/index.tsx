import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Home from "../Home";

export function DashboardPage() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (localStorage.getItem("futureforge-authenticated") !== "true") {
      navigate("/login", { replace: true, state: { from: `${location.pathname}${location.search}` } });
    }
  }, [location.pathname, location.search, navigate]);

  if (localStorage.getItem("futureforge-authenticated") !== "true") return null;
  return <Home dashboard />;
}
