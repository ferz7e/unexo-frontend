import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Flex, Text, Tabs, Heading } from "@chakra-ui/react";

/** Auth & Store Hooks */
import { useAuth } from "../../auth/stores/useAuth";

/** Feature: Contributions Management */
import AdminContributionTable from "../../contribution/components/AdminContributionTable";
import AdminContributionPagination from "../../contribution/components/AdminContributionPagination";
import { FilterAdminContribution } from "../../filter/components/FilterAdminContribution";

/** Feature: User Management */
import UserAdminTable from "../../user/components/UserAdminTable";
import UserAdminPagination from "../../user/components/UserAdminPagination";
import { FilterAdminUser } from "../../filter/components/FilterAdminUser";
import ToggleBannedEmailBtn from "../../user/components/ToggleBannedEmailBtn";

/** Feature: Reports Management */
import ReportTable from "../../report/components/ReportTable";
import ReportPagination from "../../report/components/ReportPagination";
import { FilterReport } from "../../filter/components/FilterReport";

/**
 * AdminDashboard Component
 * Centro de control principal para administradores.
 * Gestiona la seguridad de la ruta mediante verificación de sesión y organiza
 * las herramientas de moderación (contribuciones, usuarios y reportes) en pestañas.
 */
export const AdminDashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  // --- Security Side Effect ---

  /**
   * Protege la ruta de acceso no autorizado.
   * Si no hay un usuario autenticado, redirige a una página de error 404
   * con un mensaje descriptivo para el login.
   */
  useEffect(() => {
    if (!user) {
      const msg = encodeURIComponent("Inicia sesión para continuar");
      navigate(`/404?msg=${msg}`);
    }
  }, [user, navigate]);

  // Early return mientras se procesa la redirección
  if (!user) return null;

  // --- Render ---
  return (
    <Flex w="100%" maxW="1240px">
      <Flex p="4" w="100%" direction="column" gap="4" bg="bg.panel" borderRadius="md">
        <Heading as="h3" size={{ base: "xl", md: "2xl" }}>
          Panel de Administrador
        </Heading>

        {/* Sistema de pestañas principal del Dashboard */}
        <Tabs.Root defaultValue="contribution" variant="plain" overflow="hidden">
          <Tabs.List bg="bg.muted" p="1">
            <Tabs.Trigger px={{ base: "2", md: "4" }} py="0" value="contribution" fontSize={{ base: "2xs", md: "xs" }}>
              <Text>Contribuciones</Text>
            </Tabs.Trigger>

            <Tabs.Trigger px={{ base: "2", md: "4" }} py="0" value="user" fontSize={{ base: "2xs", md: "xs" }}>
              <Text>Usuarios</Text>
            </Tabs.Trigger>

            <Tabs.Trigger px={{ base: "2", md: "4" }} py="0" value="report" fontSize={{ base: "2xs", md: "xs" }}>
              <Text>Reportes</Text>
            </Tabs.Trigger>

            <Tabs.Indicator />
          </Tabs.List>

          {/* Sección: Moderación de Contribuciones */}
          <Tabs.Content value="contribution">
            <FilterAdminContribution />
            <AdminContributionTable />
            <AdminContributionPagination />
          </Tabs.Content>

          {/* Sección: Gestión de Usuarios y Accesos */}
          <Tabs.Content value="user">
            <ToggleBannedEmailBtn />
            <FilterAdminUser />
            <UserAdminTable />
            <UserAdminPagination />
          </Tabs.Content>

          {/* Sección: Seguimiento de Reportes y Denuncias */}
          <Tabs.Content value="report">
            <FilterReport />
            <ReportTable />
            <ReportPagination />
          </Tabs.Content>
        </Tabs.Root>
      </Flex>
    </Flex>
  );
};
