import { useEffect } from "react";
import { Flex, Text, Icon, Heading } from "@chakra-ui/react";

/** Icons */
import { FaCheckCircle } from "react-icons/fa";
import { IoMdNotifications } from "react-icons/io";
import { LuInfo } from "react-icons/lu";

/** Stores & Logic Hooks */
import { useNotifications } from "../store/useNotification";

/** UI Components */
import BigSpinner from "../../components/BigSpinner";
import ErrorConexion from "../../components/ErrorConexion";
import UpdateVisibilityBtn from "./UpdateVisibilityBtn";

/**
 * PanelNotification Component
 * Renderiza el centro de notificaciones del usuario.
 * Gestiona la carga, visualización y el estilo condicional de los mensajes
 * según su tipo (éxito, información, advertencia o error).
 */
export const PanelNotification = () => {
  // --- Global State Subscriptions ---
  const {
    fetchUserNotifications,
    resetGetUserNotificationsState,
    getUserNotificationsData,
    getUserNotificationsLoading,
    getUserNotificationsSuccess,
    getUserNotificationsError,
  } = useNotifications();

  // --- Helpers & Logic ---

  /**
   * Mapea el tipo de notificación a una configuración visual específica.
   * Se utiliza para determinar el icono, color y fondo de cada item.
   */
  const getNotificationStyle = (typeId: number) => {
    switch (typeId) {
      case 1: // Éxito / Confirmación
      case 5:
        return { icon: FaCheckCircle, color: "green.600", bg: "green.50" };
      case 2: // Información / Tip
        return { icon: LuInfo, color: "orange.600", bg: "orange.50" };
      case 3: // Advertencia / Sanción
      case 4:
        return { icon: LuInfo, color: "red.600", bg: "red.50" };
      default: // Genérica
        return { icon: IoMdNotifications, color: "gray.600", bg: "gray.50" };
    }
  };

  // --- Side Effects ---

  /**
   * Sincronización inicial: Limpia el estado previo y solicita las notificaciones
   * actuales del usuario al montar el componente.
   */
  useEffect(() => {
    resetGetUserNotificationsState();
    fetchUserNotifications();
  }, [resetGetUserNotificationsState, fetchUserNotifications]);

  // --- Render ---
  return (
    <Flex p="4" w="100%" minH="385px" direction="column" gap="4" bg="bg.panel" borderRadius="md">
      <Heading size={{ base: "xl", md: "2xl" }}>Notificaciones</Heading>

      <Flex h="100%" direction="column" gap="4" overflow="auto">
        {/* Estados de carga y error de red */}
        {getUserNotificationsLoading && <BigSpinner />}

        {!getUserNotificationsLoading && getUserNotificationsError && <ErrorConexion />}

        {/* Feedback para lista vacía */}
        {!getUserNotificationsLoading && getUserNotificationsSuccess && getUserNotificationsData?.length === 0 && (
          <Flex justify="center" align="center" h="100%">
            <Text color="fg.subtle" fontWeight="bold">
              No tienes notificaciones.
            </Text>
          </Flex>
        )}

        {/* Iteración de la lista de notificaciones activas */}
        {!getUserNotificationsLoading &&
          getUserNotificationsSuccess &&
          getUserNotificationsData?.map((n) => {
            const { icon: IconComponent, color, bg } = getNotificationStyle(n.notificationTypeId);

            return (
              <Flex key={n.id} py="1" px="2" gap="4" align="center" justify="space-between" bg={bg} borderRadius="md">
                <Flex gap="4" align="center">
                  <Icon as={IconComponent} boxSize="4" color={color} />
                  <Text color="black" fontSize={{ base: "sm", md: "md" }}>
                    {n.message}
                  </Text>
                </Flex>

                {/* Acción para gestionar visibilidad/marcar como leída */}
                <UpdateVisibilityBtn id={n.id} />
              </Flex>
            );
          })}
      </Flex>
    </Flex>
  );
};
