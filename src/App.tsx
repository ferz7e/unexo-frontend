// router.tsx
import { createBrowserRouter, Navigate, RouterProvider, type RouteObject } from "react-router-dom";
import { Layout } from "./Layout/Layout";
import { RouteWrapper } from "./routes/RouteWrapper";

// Pages
import { Home } from "./pages/Home";
import { Error404 } from "./pages/Error404";
import TermsAndConditions from "./pages/TermsAndPrivacy";
import PrivacyPolicy from "./pages/PrivacyPolicy";

// Auth
import { Register } from "./auth/pages/Register";
import { SuccessRegister } from "./auth/pages/SuccessRegister";
import { ForgotPassword } from "./auth/pages/ForgotPassword";
import { ResetPassword } from "./auth/pages/ResetPassword";
import { Login } from "./auth/pages/Login";
import VerifyRegister from "./auth/pages/VerifyRegister";

// User & Feature Pages
import { UserDashboard } from "./user/pages/UserDashboard";
import { Account } from "./user/pages/Account";
import Search from "./filter/pages/Search";
import Contribution from "./contribution/pages/Contribution";
import CreateContribution from "./contribution/pages/CreateContribution";

// Admin & Founder
import { AdminDashboard } from "./admin/pages/AdminDashboard";
import { FounderDashboard } from "./founder/pages/FounderDashbord";

/**
 * Configuraciones de rutas segmentadas por dominio para facilitar el mantenimiento.
 */

const authRoutes: RouteObject[] = [
  {
    path: "auth/login",
    element: (
      <RouteWrapper routeType="guest">
        <Login />
      </RouteWrapper>
    ),
  },
  {
    path: "auth/register",
    element: (
      <RouteWrapper routeType="guest">
        <Register />
      </RouteWrapper>
    ),
  },
  {
    path: "auth/register/verify",
    element: (
      <RouteWrapper routeType="guest">
        <VerifyRegister />
      </RouteWrapper>
    ),
  },
  {
    path: "auth/register/success-register/:id",
    element: (
      <RouteWrapper routeType="guest">
        <SuccessRegister />
      </RouteWrapper>
    ),
  },
  {
    path: "auth/password/forgot",
    element: (
      <RouteWrapper routeType="guest">
        <ForgotPassword />
      </RouteWrapper>
    ),
  },
  {
    path: "auth/password/reset",
    element: (
      <RouteWrapper routeType="guest">
        <ResetPassword />
      </RouteWrapper>
    ),
  },
];

const protectedRoutes: RouteObject[] = [
  {
    path: "user/dashboard",
    element: (
      <RouteWrapper routeType="user">
        <UserDashboard />
      </RouteWrapper>
    ),
  },
  {
    path: "user/account",
    element: (
      <RouteWrapper routeType="user">
        <Account />
      </RouteWrapper>
    ),
  },
  {
    path: "contribution/create",
    element: (
      <RouteWrapper routeType="user">
        <CreateContribution />
      </RouteWrapper>
    ),
  },
  {
    path: "admin/dashboard",
    element: (
      <RouteWrapper routeType="admin">
        <AdminDashboard />
      </RouteWrapper>
    ),
  },
  {
    path: "founder/dashboard",
    element: (
      <RouteWrapper routeType="founder">
        <FounderDashboard />
      </RouteWrapper>
    ),
  },
];

const publicRoutes: RouteObject[] = [
  { index: true, element: <Home /> },
  { path: "404", element: <Error404 /> },
  { path: "terms", element: <TermsAndConditions /> },
  { path: "privacy", element: <PrivacyPolicy /> },
  { path: "filter/search", element: <Search /> },
  { path: "contribution/:id", element: <Contribution /> },
  { path: "*", element: <Navigate to="/404" replace /> },
];

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [...publicRoutes, ...authRoutes, ...protectedRoutes],
  },
]);

export const App = () => {
  return <RouterProvider router={router} />;
};
