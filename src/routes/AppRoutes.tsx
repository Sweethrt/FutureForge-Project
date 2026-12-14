import { Route, Routes } from "react-router-dom";

import { MainLayout } from "../layouts/MainLayout";
import { AboutPage, NotFoundPage } from "../pages";
import Home from "../pages/Home";
import { LoginPage } from "../pages/Auth/Login";
import {SignUpPage}  from "../pages/Auth/Signup";
import { BookingPage } from "../pages/Booking";
import { DashboardPage } from "../pages/Dashboard";
import AdminLoginPage from "../Admin/adminlogin";
import { AdminPage } from "../Admin/AdminPage";



export function AppRoutes() {
  return (
    <Routes>
      <Route path="admin/*" element={<AdminPage />} />
      <Route element={<MainLayout />}>
        <Route path="admin/login" element={<AdminLoginPage />} />
        {/* <Route index element={<HomePage />} /> */}
        <Route path="about" element={<AboutPage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="signup" element={<SignUpPage />} />
        <Route path="booking" element={<BookingPage />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="*" element={<NotFoundPage />} />
        <Route index element={<Home />} />
      </Route>
    </Routes>
  );
}
