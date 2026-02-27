import { Menu, Portal } from "@chakra-ui/react";
import { toaster } from "../../components/ui/toaster";
import { useAuth } from "../../auth/stores/useAuth";
import { useNavigate } from "react-router-dom";
import { UserAvatar } from "../../user/components/UserAvatar";
import { ColorModeButton } from "../../components/ui/color-mode";

/**
 * AvatarMenu Component
 * * Este componente renderiza el menú desplegable del perfil de usuario.
 * - Lógica de Roles: Muestra opciones dinámicas según el rol (Admin, Founder).
 * - Responsive: Integra botones de navegación que se ocultan en desktop pero aparecen en móvil.
 * - Tipado: Define tipos explícitos para asegurar la compatibilidad con TypeScript.
 */
export default function AvatarMenu() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // Función helper para navegar y cerrar el menú visualmente
  // Se tipa 'path' como string para evitar errores de implicit any en TS
  const handleNavigation = (path: string) => {
    navigate(path);
  };

  // Handler para el cierre de sesión con manejo de errores y feedback
  const handleLogout = async () => {
    const result = await logout();
    if (result.success) {
      toaster.create({
        title: "Sesión cerrada correctamente",
        type: "success",
      });
      handleNavigation("/");
    } else {
      toaster.create({
        title: result.error || "No se pudo cerrar sesión",
        type: "error",
      });
    }
  };

  return (
    <Menu.Root positioning={{ placement: "bottom-end" }}>
      {/* SECCIÓN: Disparador del Menú */}
      <Menu.Trigger rounded="full" focusRing="none" cursor="pointer">
        <UserAvatar />
      </Menu.Trigger>

      <Portal>
        <Menu.Positioner>
          <Menu.Content boxShadow="none" border="1px solid" borderColor="border">
            {/* SECCIÓN: Navegación Responsive (Solo visible en móviles) */}

            <Menu.Item
              justifyContent="end"
              display={{ base: "inline-flex", lg: "none" }}
              value="explore"
              cursor="pointer"
              onSelect={() => handleNavigation("/filter/search")}>
              Explora
            </Menu.Item>

            <Menu.Item
              justifyContent="end"
              display={{ base: "inline-flex", lg: "none" }}
              value="upload"
              cursor="pointer"
              color="blue.600"
              onSelect={() => handleNavigation("/contribution/create")}>
              Publicá un aporte
            </Menu.Item>

            <Menu.Separator display={{ base: "block", lg: "none" }} />
            {/* SECCIÓN: Gestión de Perfil Estándar */}
            <Menu.Item
              justifyContent="end"
              value="account"
              cursor="pointer"
              onSelect={() => handleNavigation("/user/account")}>
              Cuenta
            </Menu.Item>

            <Menu.Item
              justifyContent="end"
              value="dashboard"
              onSelect={() => handleNavigation("/user/dashboard")}
              cursor="pointer">
              Dashboard
            </Menu.Item>

            {/* SECCIÓN: Accesos Administrativos (Condicionales por Rol) */}
            {(user?.role === "admin" || user?.role === "founder") && (
              <Menu.Item
                justifyContent="end"
                value="adminDashboard"
                onSelect={() => handleNavigation("/admin/dashboard")}
                cursor="pointer">
                Administrador
              </Menu.Item>
            )}

            {user?.role === "founder" && (
              <Menu.Item
                justifyContent="end"
                value="founderDashboard"
                color="blue.600"
                _hover={{ bg: "bg.info" }}
                onSelect={() => handleNavigation("/founder/dashboard")}
                cursor="pointer">
                Fundador
              </Menu.Item>
            )}
            {/* SECCIÓN: Acciones de Cuenta y Tema*/}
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
            {/* SECCIÓN: Acciones de Tema y Cerrar Sesión*/}
            <Menu.Separator />
            <Menu.Item
              justifyContent="end"
              value="logout"
              color="fg.error"
              _hover={{ bg: "bg.error" }}
              onSelect={handleLogout}
              cursor="pointer">
              Cerrar sesión
            </Menu.Item>
          </Menu.Content>
        </Menu.Positioner>
      </Portal>
    </Menu.Root>
  );
}
