import { Route, Routes } from "react-router-dom";
import { MainLayout } from "../layouts/MainLayout";
import { AboutPage, NotFoundPage } from "../pages";
import { LoginPage, SignUpPage } from "../pages/Auth";
import Home from "../pages/Home";

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        {/* <Route index element={<HomePage />} /> */}
        <Route path="about" element={<AboutPage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="signup" element={<SignUpPage />} />
        <Route path="*" element={<NotFoundPage />} />
        <Route index element={<Home />} />
      </Route>
    </Routes>
  );
}
