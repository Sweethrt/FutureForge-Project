import { Outlet } from "react-router-dom";
import { Footer, Header } from "../components/layout";

export function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FDFEFF] text-slate-900">
      <Header />
      <main className="flex-1 w-full px-6 py-10">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}