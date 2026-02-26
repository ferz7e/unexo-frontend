import React from "react";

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

  // rutas guest → NO debe haber sesión
  if (routeType === "guest") {
    if (user) return <Unauthorized routeType="guest" />;
    return <>{children}</>;
  }

  // rutas protegidas → requiere sesión
  if (!user) return <Unauthorized routeType="user" />;

  const userRole = user.role as "user" | "admin" | "founder";

  // valida si el rol del usuario tiene acceso a esta ruta
  if (!accessMap[routeType].includes(userRole)) {
    return <Unauthorized routeType={routeType} />;
  }

  return <>{children}</>;
};
