import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "../pages/Auth/Login";
import AuthLayout from "../layout/AuthLayout";
import Register from "../pages/Auth/Register";
import ForgotPassword from "../pages/Auth/ForgotPassword";
import ResetPassword from "../pages/Auth/ResetPassword";
import ProtectedRoute from "./ProtectedRoute";
import Dashboard from "../pages/Dashboard/Dashboard";
import MainLayout from "../layout/MainLayout";
import MenuPage from "../pages/MenuPage/MenuPage";
import UsersPage from "../pages/UsersPage/UsersPage";
import ProfilePage from "../pages/ProfilePage/ProfilePage";
import MenuDetailsPage from "../pages/MenuPage/L2pages/MenuDetailsPage/MenuDetailsPage";

const AppRoutes = () => {

const isAdmin = localStorage.getItem("admin") === "true";
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
        </Route>
        <Route element={<ProtectedRoute />}>
          <Route element={<MainLayout />}>
            <Route path="/dashboard" element={<Dashboard isAdmin={isAdmin} />} />
                 <Route path="/menupage" element={<MenuPage />} />
            <Route path="/users" element={<UsersPage />} />
            <Route path="/profile" element={<ProfilePage />} />

            <Route path="/menu-details" element={<MenuDetailsPage />} />

          </Route>
        </Route>

        <Route path="/" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
