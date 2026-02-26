import { Flex, Text, Tabs, Heading } from "@chakra-ui/react";

/** Feature: Contributions */
import UserContributionTable from "../../contribution/components/UserContributionTable";
import UserContributionPagination from "../../contribution/components/UserContributionPagination";

/** Feature: Saved Content */
import SavedContributionUserTable from "../../savedContribution/components/SavedContributionUserTable";
import SavedContributionsPagination from "../../savedContribution/components/SavedContributionsPagination";

/** Feature: Downloads */
import DownloadContributionsUserTable from "../../downloadContribution/components/DownloadContributionsUserTable";
import DownloadedContributionsPagination from "../../downloadContribution/components/DownloadedContributionsPagination";

/**
 * ControlPanelUser Component
 * Actúa como el centro de gestión principal para el usuario autenticado.
 * Organiza mediante una interfaz de pestañas (Tabs) el historial de contribuciones propias,
 * el contenido guardado y el registro de descargas realizadas.
 */
export const ControlPanelUser = () => {
  return (
    <Flex p="4" direction="column" gap="4" bg="bg.panel" borderRadius="md">
      <Heading as="h3" size={{ base: "xl", md: "2xl" }}>
        Panel de usuario
      </Heading>

      {/* Sistema de navegación por pestañas.
          Se utiliza variant="plain" para un diseño minimalista integrado al panel.
      */}
      <Tabs.Root defaultValue="contribution" variant="plain" overflow="hidden">
        {/* Lista de triggers con diseño responsivo */}
        <Tabs.List bg="bg.muted" p="1" borderRadius="md">
          <Tabs.Trigger px={{ base: "2", md: "4" }} py="0" value="contribution" fontSize={{ base: "2xs", md: "xs" }}>
            <Text>Contribuciones</Text>
          </Tabs.Trigger>

          <Tabs.Trigger px={{ base: "2", md: "4" }} py="0" value="saved" fontSize={{ base: "2xs", md: "xs" }}>
            <Text>Guardadas</Text>
          </Tabs.Trigger>

          <Tabs.Trigger px={{ base: "2", md: "4" }} py="0" value="downloaded" fontSize={{ base: "2xs", md: "xs" }}>
            <Text>Descargadas</Text>
          </Tabs.Trigger>

          <Tabs.Indicator />
        </Tabs.List>

        {/* Contenido: Mis Contribuciones */}
        <Tabs.Content value="contribution">
          <UserContributionTable />
          <UserContributionPagination />
        </Tabs.Content>

        {/* Contenido: Aportes Guardados */}
        <Tabs.Content value="saved">
          <SavedContributionUserTable />
          <SavedContributionsPagination />
        </Tabs.Content>

        {/* Contenido: Historial de Descargas */}
        <Tabs.Content value="downloaded">
          <DownloadContributionsUserTable />
          <DownloadedContributionsPagination />
        </Tabs.Content>
      </Tabs.Root>
    </Flex>
  );
};
