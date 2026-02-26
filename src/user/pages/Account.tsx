import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Flex, Text, Stat, Separator } from "@chakra-ui/react";

// Stores
import { useAuth } from "../../auth/stores/useAuth";

// Componentes de UI Locales
import { UserAvatar } from "../components/UserAvatar";
import UpdateName from "../components/UpdateName";
import UpdatePassword from "../components/UpdatePassword";
import DeleteAccount from "../components/DeleteAccount";
import UpdateDonateDataBtn from "../../monetization/components/UpdateDonateDataBtn";

/**
 * Vista: Account
 * Gestiona la información del perfil del usuario, visualización de puntos
 * y acciones de seguridad (cambio de nombre, contraseña y eliminación).
 */
export const Account = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  // --- Protección de Ruta ---
  useEffect(() => {
    if (!user) {
      const message = encodeURIComponent("Inicia sesión para continuar");
      navigate(`/404?msg=${message}`);
    }
  }, [user, navigate]);

  // Evitamos renderizado si no hay usuario durante la redirección
  if (!user) return null;

  return (
    <Flex
      w="100%"
      h="calc(100dvh - 144px)"
      maxW="1240px"
      direction={{ base: "column", lg: "row" }}
      align="center"
      justify="center">
      {/* Contenedor Principal de la Tarjeta */}
      <Flex
        p={{ base: "4", md: "8" }}
        w="100%"
        maxW="400px"
        direction="column"
        gap="4"
        justify="center"
        borderRadius="md"
        border="0.5px solid"
        borderColor="border"
        bg="bg.panel">
        {/* Sección 1: Información de Identidad */}
        <Flex w="100%" direction="column" align="center">
          <UserAvatar />
          <Text fontWeight="medium" fontSize={{ base: "lg", md: "xl" }}>
            {user.name}
          </Text>
          <Text color="fg.muted" textStyle={{ base: "sm", md: "md" }}>
            {user.email}
          </Text>
        </Flex>

        <Separator />

        {/* Sección 2: Estadísticas / Nexopoints */}
        <Flex justify="center" align="center">
          {user.role !== "founder" ? (
            <Stat.Root>
              <Stat.Label>Nexopoints</Stat.Label>
              <Stat.ValueText>{user.points}</Stat.ValueText>
            </Stat.Root>
          ) : (
            <Text fontWeight="medium">Hola Unexo</Text>
          )}
        </Flex>

        <Separator />

        {/* Sección 3: Acciones de Cuenta */}
        <Flex w="100%" direction="column" gap="4">
          {/* Editar Nombre */}
          <UpdateName userName={user.name ?? null} />

          {/* Cambiar Contraseña */}
          <UpdatePassword />

          {/* Actualizar Datos de Donación */}
          <UpdateDonateDataBtn aliasCbu={user.aliasCbu ?? null} cafesitoUrl={user.cafesitoUrl ?? null} />

          {/* Eliminar Cuenta (Restringido para Founders) */}
          {user.role !== "founder" && <DeleteAccount />}
        </Flex>
      </Flex>
    </Flex>
  );
};
