// import { Outlet } from 'react-router-dom'
import { Outlet } from 'react-router-dom'
import { Footer, Header } from '../components/layout'

export function MainLayout() {
  return (
    <div className="h-screen flex flex-col bg-[#FDFEFF] text-slate-900 ">
      <Header />
      <main className=" flex-1 w-full px-6 py-10 overflow-auto">
       <Outlet/>
      </main>
      <Footer />
    </div>
  )
}
