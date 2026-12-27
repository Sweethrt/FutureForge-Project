import { Outlet } from "react-router-dom";
import { Footer, Header } from "../components/layout";

export function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FDFEFF] text-slate-900">
      <Header />
      <main className="min-w-0 w-full flex-1 px-3 py-6 sm:px-6 sm:py-10">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
