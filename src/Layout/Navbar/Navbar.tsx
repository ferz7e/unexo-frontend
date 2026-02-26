import { Link as RouterLink } from "react-router-dom";
import { Button, Flex, Image } from "@chakra-ui/react";
import BurgerMenu from "../components/BurgerMenu";
import { ColorModeButton } from "../../components/ui/color-mode";

/**
 * Navbar Component
 * * Este componente renderiza la barra de navegación principal de la aplicación.
 * - Soporta Responsive Design: Oculta botones en móviles y muestra el BurgerMenu.
 * - Accesibilidad: Utiliza la etiqueta semántica <nav>.
 * - Optimización: Centraliza breakpoints para evitar repetición de código.
 */
export const Navbar = () => {
  // Breakpoint centralizado: Controla qué elementos se ven solo en computadoras (lg: 1024px+)
  const desktopDisplay = { base: "none", lg: "inline-flex" };

  return (
    <Flex as="nav" align="center" justify="center" w="100%" h="80px">
      <Flex w="100%" maxW="1240px" align="center" justify="space-between">
        {/* SECCIÓN IZQUIERDA: Branding / Logo */}
        <RouterLink to="/" aria-label="Ir al inicio">
          <Image
            src="https://res.cloudinary.com/dgtcs3twg/image/upload/v1772053549/1_htwvt1.png"
            alt="Unexo Logo"
            // Escala el logo según el tamaño de pantalla
            w={{ base: "120px", md: "140px", lg: "160px" }}
            loading="eager" // Carga el logo prioritariamente
          />
        </RouterLink>

        {/* SECCIÓN DERECHA: Navegación y Acciones */}
        <Flex gap={{ base: "0", lg: "4" }} align="center">
          {/* Switch de Modo Claro/Oscuro (Solo Desktop) */}
          <ColorModeButton display={desktopDisplay} size="sm" borderRadius="full" />

          {/* Menú de Hamburguesa (Controla su propia visibilidad responsive internamente) */}
          <BurgerMenu />

          {/* Grupo de Botones de Autenticación */}
          <RouterLink to="/auth/login">
            <Button display={desktopDisplay} variant="subtle" colorPalette="blue">
              Iniciar sesión
            </Button>
          </RouterLink>

          <RouterLink to="/auth/register">
            <Button display={desktopDisplay} colorPalette="blue">
              Registrate
            </Button>
          </RouterLink>
        </Flex>
      </Flex>
    </Flex>
  );
};
