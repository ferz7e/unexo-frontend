import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Flex } from "@chakra-ui/react";

/** Stores & Logic Hooks */
import { useAuth } from "../../auth/stores/useAuth";

/** Feature Components */
import { UserStats } from "../../stats/components/UserStats";
import { PanelNotification } from "../../notification/components/PanelNotification";
import { ControlPanelUser } from "../components/ControlPanelUser";

/**
 * UserDashboard Component
 * Proporciona la interfaz principal del panel de usuario.
 * Gestiona la protección de acceso mediante sesión y organiza la visualización
 * de estadísticas, notificaciones y controles de gestión.
 */
export const UserDashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  // --- Access Control ---

  /**
   * Verifica la existencia de un usuario autenticado.
   * Si no hay sesión activa, redirige a una página de error con un mensaje personalizado.
   */
  useEffect(() => {
    if (!user) {
      navigate(`/404?msg=${encodeURIComponent("Inicia sesión para continuar")}`);
    }
  }, [user, navigate]);

  // --- Render ---
  return (
    <Flex mx="auto" w="100%" maxW="1240px" direction="column" gap="8">
      {/* Sección Superior: Estadísticas de Usuario y Centro de Notificaciones */}
      <Flex w="100%" direction={{ base: "column", md: "row" }} gap="8">
        <UserStats />
        <PanelNotification />
      </Flex>

      {/* Sección Inferior: Herramientas de Control y Configuración */}
      <ControlPanelUser />
    </Flex>
  );
};
