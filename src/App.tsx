// router.tsx
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Layout } from "./Layout/Layout";
import { Home } from "./pages/Home";
import { Error404 } from "./pages/Error404";
import Unauthorized from "./pages/Unauthorized";
import TermsAndConditions from "./pages/TermsAndPrivacy";
import PrivacyPolicy from "./pages/PrivacyPolicy";

// Auth
import { Register } from "./auth/pages/Register";
import { SuccessRegister } from "./auth/pages/SuccessRegister";
import { ForgotPassword } from "./auth/pages/ForgotPassword";
import { ResetPassword } from "./auth/pages/ResetPassword";
import { Login } from "./auth/pages/Login";
import VerifyRegister from "./auth/pages/VerifyRegister";

// User
import { UserDashboard } from "./user/pages/UserDashboard";
import { Account } from "./user/pages/Account";

// Filter
import Search from "./filter/pages/Search";

// Contribution
import Contribution from "./contribution/pages/Contribution";
import CreateContribution from "./contribution/pages/CreateContribution";

// Admin
import { AdminDashboard } from "./admin/pages/AdminDashboard";

// Founder
import { FounderDashboard } from "./founder/pages/FounderDashbord";

// Wrappers
import { RouteWrapper } from "./routes/RouteWrapper";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      // Landing
      { index: true, element: <Home /> },

      //Terms and conditions
      { path: "terms", element: <TermsAndConditions /> },

      //Privacy policy
      { path: "privacy", element: <PrivacyPolicy /> },

      // Unauthorized
      { path: "auth/unauthorized", element: <Unauthorized routeType="guest" /> },

      // Auth - Guest routes
      {
        path: "auth/register",
        element: (
          <RouteWrapper routeType="guest">
            <Register />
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
        path: "auth/login",
        element: <Login />,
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

      // Filter
      { path: "filter/search", element: <Search /> },

      // Contribution
      { path: "contribution/:id", element: <Contribution /> },
      {
        path: "contribution/create",
        element: (
          <RouteWrapper routeType="user">
            <CreateContribution />
          </RouteWrapper>
        ),
      },

      // User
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
      // Admin
      {
        path: "admin/dashboard",
        element: (
          <RouteWrapper routeType="admin">
            <AdminDashboard />
          </RouteWrapper>
        ),
      },

      // Founder
      {
        path: "founder/dashboard",
        element: (
          <RouteWrapper routeType="founder">
            <FounderDashboard />
          </RouteWrapper>
        ),
      },

      // Catch-all 404
      { path: "*", element: <Error404 /> },
    ],
  },
]);

export const App = () => {
  return <RouterProvider router={router} />;
};
