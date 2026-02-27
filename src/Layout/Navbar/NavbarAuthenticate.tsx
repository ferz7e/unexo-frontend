import { Link as RouterLink } from "react-router-dom";
import { Button, Flex, Image } from "@chakra-ui/react";
import AvatarMenu from "../components/AvatarMenu";

/**
 * NavbarAuthenticate Component
 * * Este componente renderiza la barra de navegación para usuarios con sesión activa.
 * - Estado Autenticado: Reemplaza botones de login por el perfil de usuario (AvatarMenu).
 * - Accesibilidad: Incluye etiquetas semánticas y descripciones de ruta.
 * - Diseño: Mantiene consistencia visual con la Navbar general pero con acciones específicas de usuario.
 */
export const NavbarAuthenticate = () => {
  // Breakpoint centralizado: Controla la visibilidad de elementos extensos en desktop (lg: 1024px+)
  const desktopDisplay = { base: "none", lg: "inline-flex" };

  return (
    <Flex as="nav" align="center" justify="center" w="100%" h="80px">
      <Flex w="100%" maxW="1240px" align="center" justify="space-between">
        {/* SECCIÓN IZQUIERDA: Branding / Logo */}
        <RouterLink to="/" aria-label="Ir al inicio">
          <Image
            src="https://res.cloudinary.com/dgtcs3twg/image/upload/v1772053549/1_htwvt1.png"
            alt="Unexo Logo"
            // Escala responsiva del logo
            w={{ base: "120px", md: "140px", lg: "160px" }}
            loading="eager" // Prioriza la carga para evitar saltos visuales (LCP)
          />
        </RouterLink>

        {/* SECCIÓN DERECHA: Acciones de Usuario Logueado */}
        <Flex gap={{ base: "0", lg: "4" }} align="center">
          {/* Grupo de Botones de Acción Rápida */}
          <RouterLink to="/filter/search">
            <Button display={desktopDisplay} variant="subtle" colorPalette="blue" size="md">
              Explora
            </Button>
          </RouterLink>

          <RouterLink to="/contribution/create">
            <Button display={desktopDisplay} colorPalette="blue" size="md">
              Publicá un aporte
            </Button>
          </RouterLink>

          {/* Menú de Usuario: Gestiona internamente el despliegue de opciones de cuenta */}
          <AvatarMenu />
        </Flex>
      </Flex>
    </Flex>
  );
};
