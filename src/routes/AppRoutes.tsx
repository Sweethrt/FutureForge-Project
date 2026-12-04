import { Route, Routes } from "react-router-dom";

import { MainLayout } from "../layouts/MainLayout";
import { AboutPage, NotFoundPage } from "../pages";
import Home from "../pages/Home";
import { LoginPage } from "../pages/Auth/Login";
import {SignUpPage}  from "../pages/Auth/Signup";



export function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        {/* <Route index element={<HomePage />} /> */}
        <Route path="about" element={<AboutPage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="signup" element={<SignUpPage />} />
        <Route path="*" element={<NotFoundPage />} />
        <Route path="/home" element={<Home />} />
      </Route>
    </Routes>
  );
}
