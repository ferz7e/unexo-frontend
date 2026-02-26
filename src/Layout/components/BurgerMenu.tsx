import { Icon, Menu, Portal } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import { RxHamburgerMenu } from "react-icons/rx";
import { ColorModeButton } from "../../components/ui/color-mode";

/**
 * BurgerMenu Component
 * * Menú desplegable para navegación en dispositivos móviles (Base a MD).
 * - Utiliza el sistema de menús de Chakra UI v3.
 * - Centraliza la navegación móvil para Login y Registro.
 */
export default function BurgerMenu() {
  const navigate = useNavigate();

  // Función helper para navegar y cerrar el menú visualmente
  const handleNavigation = (path: string) => {
    navigate(path);
  };

  return (
    <Menu.Root positioning={{ placement: "bottom-end" }}>
      {/* Gatillo del Menú: Solo visible en móviles (< lg) */}
      <Menu.Trigger
        display={{ base: "inline-flex", lg: "none" }}
        rounded="full"
        focusRing="none"
        cursor="pointer"
        outline="none"
        _hover={{ bg: "gray.100" }}
        p="2">
        <Icon size="lg">
          <RxHamburgerMenu />
        </Icon>
      </Menu.Trigger>

      <Portal>
        <Menu.Positioner>
          <Menu.Content boxShadow="none" border="1px solid" borderColor="border">
            {/* OPCIÓN: Iniciar Sesión */}
            <Menu.Item
              value="login"
              justifyContent="end"
              cursor="pointer"
              onSelect={() => handleNavigation("/auth/login")}>
              Iniciar sesión
            </Menu.Item>

            {/* OPCIÓN: Registro (Destacada) */}
            <Menu.Item
              value="signup"
              justifyContent="end"
              cursor="pointer"
              color="blue.500"
              _hover={{ bg: "blue.50", color: "blue.600" }}
              onSelect={() => handleNavigation("/auth/register")}>
              Registrate
            </Menu.Item>

            {/* SEPARADOR (Opcional, mejora visualmente la lista) */}
            <Menu.Separator />

            {/* OPCIÓN: Cambio de Tema (DarkMode) */}
            <Menu.Item
              value="colormode"
              justifyContent="space-between"
              cursor="default"
              closeOnSelect={false}
              // SECCIÓN: Anulación de Hover
              _hover={{
                bg: "transparent",
                color: "inherit",
              }}
              _focus={{
                bg: "transparent",
              }}>
              Tema
              <ColorModeButton size="2xs" borderRadius="full" />
            </Menu.Item>
          </Menu.Content>
        </Menu.Positioner>
      </Portal>
    </Menu.Root>
  );
}
