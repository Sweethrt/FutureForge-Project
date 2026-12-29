import { Navigate, Route, Routes } from "react-router-dom";

import { MainLayout } from "../layouts/MainLayout";
import { AboutPage, NotFoundPage } from "../pages";
import Home from "../pages/Home";
import { LoginPage } from "../pages/Auth/Login";
import {SignUpPage}  from "../pages/Auth/Signup";
import { BookingPage } from "../pages/Booking";
import { DashboardPage } from "../pages/Dashboard";
import { AppointmentsPage as PatientAppointmentsPage } from "../pages/Appointments";
import { TooLateToChangePage } from "../pages/Appointments/TooLateToChangePage";
import { ProfilePage } from "../pages/Profile";
import { HealthRecordPage } from "../pages/HealthRecord";
import { ChangePasswordPage } from "../pages/Profile/ChangePasswordPage";
import AdminLoginPage from "../Admin/adminlogin";
import { AdminLayout } from "../Admin/AdminLayout";
import { TodayPage } from "../Admin/TodayPage";
import { AppointmentsPage } from "../Admin/AppointmentsPage";
import { AppointmentDetailPage } from "../Admin/AppointmentDetailPage";
import { DoctorsPage } from "../Admin/DoctorsPage";
import { EditDoctorPage } from "../Admin/EditDoctorPage";
import { SchedulePage } from "../Admin/SchedulePage";
import { ClinicProfilePage } from "../Admin/ClinicProfilePage";
import { PrivacyPolicyPage } from "../pages/PrivacyPolicy";



export function AppRoutes() {
  return (
    <Routes>
      <Route path="admin" element={<AdminLayout />}>
        <Route index element={<Navigate to="today" replace />} />
        <Route path="today" element={<TodayPage />} />
        <Route path="appointments" element={<AppointmentsPage />} />
        <Route path="appointments/:reference" element={<AppointmentDetailPage />} />
        <Route path="doctors" element={<DoctorsPage />} />
        <Route path="doctors/:doctorName/edit" element={<EditDoctorPage />} />
        <Route path="schedule" element={<SchedulePage />} />
        <Route path="clinic-profile" element={<ClinicProfilePage />} />
      </Route>
      <Route element={<MainLayout />}>
        <Route path="admin/login" element={<AdminLoginPage />} />
        {/* <Route index element={<HomePage />} /> */}
        <Route path="about" element={<AboutPage />} />
        <Route path="privacy" element={<PrivacyPolicyPage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="signup" element={<SignUpPage />} />
        <Route path="booking" element={<BookingPage />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="appointments" element={<PatientAppointmentsPage />} />
        <Route path="appointments/too-late" element={<TooLateToChangePage />} />
        <Route path="profile" element={<ProfilePage />} />
        <Route path="health-record" element={<HealthRecordPage />} />
        <Route path="health-record/:view" element={<HealthRecordPage />} />
        <Route path="health-record/note/:noteId" element={<HealthRecordPage />} />
        <Route path="profile/change-password" element={<ChangePasswordPage />} />
        <Route path="*" element={<NotFoundPage />} />
        <Route index element={<Home />} />
      </Route>
    </Routes>
  );
}
