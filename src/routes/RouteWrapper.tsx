import React from "react";
import { Navigate } from "react-router-dom";

import { useAuth } from "../auth/stores/useAuth";

import Unauthorized from "../pages/Unauthorized";

/* =========================
  TYPES
  ========================= */
type RouteWrapperProps = {
  children: React.ReactNode;
  routeType: "guest" | "user" | "admin" | "founder";
};
// define qué roles pueden acceder a cada ruta
const accessMap: Record<"guest" | "user" | "admin" | "founder", Array<"guest" | "user" | "admin" | "founder">> = {
  guest: ["guest"], // solo invitados
  user: ["user", "admin", "founder"], // rutas user → user, admin, founder
  admin: ["admin", "founder"], // rutas admin → admin, founder
  founder: ["founder"], // rutas founder → solo founder
};

export const RouteWrapper = ({ children, routeType }: RouteWrapperProps) => {
  /* =========================
  DESESTRUCTURAR STORE
  ========================= */
  const { user } = useAuth();
  const normalizeRole = (role?: string): "guest" | "user" | "admin" | "founder" => {
    const parsedRole = (role || "").toLowerCase();
    if (parsedRole === "founder") return "founder";
    if (parsedRole === "admin") return "admin";
    if (parsedRole === "user") return "user";
    return "guest";
  };

  const normalizedRole = normalizeRole(user?.role);

  const getDashboardPathByRole = (role: "guest" | "user" | "admin" | "founder") => {
    if (role === "founder") return "/founder/dashboard";
    if (role === "admin") return "/admin/dashboard";
    return "/user/dashboard";
  };

  // rutas guest → NO debe haber sesión
  if (routeType === "guest") {
    if (user) return <Navigate to={getDashboardPathByRole(normalizedRole)} replace />;
    return <>{children}</>;
  }

  // rutas protegidas → requiere sesión
  if (!user) return <Unauthorized routeType="user" />;

  const userRole = normalizedRole;

  // valida si el rol del usuario tiene acceso a esta ruta
  if (!accessMap[routeType].includes(userRole)) {
    return <Unauthorized routeType={routeType} />;
  }

  return <>{children}</>;
};
