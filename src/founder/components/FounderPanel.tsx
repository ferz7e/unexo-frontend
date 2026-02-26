import { Flex, Text, Tabs, Separator, Heading } from "@chakra-ui/react";

/** Feature: Admin Management */
import AdminTable from "../../admin/components/AdminTable";
import AddAdminBtn from "../../admin/components/AddAdminBtn";
import RemoveAdminBtn from "../../admin/components/RemoveAdminBtn";

/** Feature: System Logs */
import LogsTable from "../../log/components/LogsTable";
import LogsPagination from "../../log/components/LogsPagination";
import { FilterLogs } from "../../filter/components/FilterLogs";

/** Feature: Ads & Monetization */
import FounderAdsTable from "../../ad/components/FounderAdsTable";
import { FilterFounderAds } from "../../filter/components/FilterFounderAds";

/**
 * FounderPanel Component
 * Espacio exclusivo para roles de fundadores.
 * Centraliza la gestión de la jerarquía administrativa, la auditoría completa
 * del sistema (logs) y el control de espacios publicitarios.
 */
export const FounderPanel = () => {
  return (
    <Flex p="4" direction="column" gap="4" bg="bg.panel" borderRadius="md">
      <Heading as="h3" size={{ base: "xl", md: "2xl" }}>
        Panel de Fundador
      </Heading>

      <Separator />

      {/* Navegación por Pestañas del Panel */}
      <Tabs.Root defaultValue="admins" variant="plain" overflow="hidden">
        <Tabs.List bg="bg.muted" p="1">
          <Tabs.Trigger px={{ base: "2", md: "4" }} py="0" value="admins" fontSize={{ base: "2xs", md: "xs" }}>
            <Text>Administradores</Text>
          </Tabs.Trigger>

          <Tabs.Trigger px={{ base: "2", md: "4" }} py="0" value="logs" fontSize={{ base: "2xs", md: "xs" }}>
            <Text>Logs</Text>
          </Tabs.Trigger>

          <Tabs.Trigger px={{ base: "2", md: "4" }} py="0" value="ads" fontSize={{ base: "2xs", md: "xs" }}>
            <Text>Anuncios</Text>
          </Tabs.Trigger>

          <Tabs.Indicator />
        </Tabs.List>

        {/* Sección: Gestión de Staff Administrativo */}
        <Tabs.Content value="admins">
          <Flex gap="1" justify="flex-end" mb="2">
            <AddAdminBtn />
            <RemoveAdminBtn />
          </Flex>
          <AdminTable />
        </Tabs.Content>

        {/* Sección: Auditoría de Eventos del Sistema */}
        <Tabs.Content value="logs">
          <FilterLogs />
          <LogsTable />
          <LogsPagination />
        </Tabs.Content>

        {/* Sección: Control de Inventario Publicitario */}
        <Tabs.Content value="ads">
          <FilterFounderAds />
          <FounderAdsTable />
        </Tabs.Content>
      </Tabs.Root>
    </Flex>
  );
};
