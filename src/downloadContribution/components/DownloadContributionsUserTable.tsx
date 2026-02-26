import { useEffect, useState, useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { ActionBar, Checkbox, Portal, Table, Flex, Text, Link, Badge, Icon } from "@chakra-ui/react";

/** UI Components & Feedback */
import { ToggleTip } from "../../components/ui/toggle-tip";
import BigSpinner from "../../components/BigSpinner";
import ErrorConexion from "../../components/ErrorConexion";

/** Feature Components & Logic */
import { useDownloadContribution } from "../store/useDownloadContribution";
import DeleteDownloadContributionBtn from "./DeleteDownloadContributionBtn";
import DonateBtn from "../../monetization/components/DonateBtn";

/** Icons */
import { FaArrowTrendUp } from "react-icons/fa6";
import { LuMessageCircleMore } from "react-icons/lu";

/** --- Constants --- */
const STATUS_COLOR_MAP: Record<string, string> = {
  active: "green",
  suspended: "orange",
  deleted: "red",
};

/**
 * DownloadContributionsTable Component
 * Renderiza el historial de descargas realizadas por el usuario.
 * Permite visualizar el estado de la contribución original, acceder a los links
 * de descarga (si están activos) y gestionar el registro de descargas.
 */
const DownloadContributionsTable = () => {
  const navigate = useNavigate();

  // --- Store Subscriptions ---
  const {
    resetDownloadedContributionsState,
    fetchDownloadedContributions,
    downloadedContributionsData,
    downloadedContributionsLoading,
    downloadedContributionsSuccess,
  } = useDownloadContribution();

  // --- Local State ---
  const [selection, setSelection] = useState<number | null>(null);

  // --- Helpers ---
  /**
   * Trunca el texto para mantener la integridad visual de la tabla.
   */
  const truncate = useCallback((text: string, maxLength: number) => {
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength) + "...";
  }, []);

  // --- Memoized Values ---
  const hasSelection = selection !== null;

  // --- Side Effects ---

  /**
   * Carga inicial: Obtiene el listado de descargas al montar el componente.
   */
  useEffect(() => {
    resetDownloadedContributionsState();
    fetchDownloadedContributions();
  }, [resetDownloadedContributionsState, fetchDownloadedContributions]);

  /**
   * Sincronización de selección: Limpia la selección si el item
   * ya no existe en el set de datos actual.
   */
  useEffect(() => {
    if (selection !== null) {
      const exists = downloadedContributionsData?.some((item) => item.id === selection);
      if (!exists) setSelection(null);
    }
  }, [downloadedContributionsData, selection]);

  // --- Row Rendering ---
  const rows = useMemo(() => {
    return downloadedContributionsData?.map((item) => (
      <Table.Row key={item.id} data-selected={selection === item.id ? "" : undefined} fontSize="xs">
        <Table.Cell p="0">
          <Flex h="80px" mx="4" align="center">
            <Checkbox.Root
              size="sm"
              aria-label="Select row"
              checked={selection === item.id}
              onCheckedChange={(changes) => {
                setSelection(changes.checked ? item.id : null);
              }}>
              <Checkbox.HiddenInput />
              <Checkbox.Control cursor="pointer" />
            </Checkbox.Root>
          </Flex>
        </Table.Cell>

        {/* Estado de la Contribución */}
        <Table.Cell p="0">
          <Flex h="80px" mx="4" gap="2" align="center">
            <Badge fontWeight="medium" colorPalette={STATUS_COLOR_MAP[item.contribution.status]}>
              {item.contribution.status}
            </Badge>
          </Flex>
        </Table.Cell>

        {/* Metadatos de la Descarga */}
        <Table.Cell p="0">
          <Flex h="80px" mx="4" align="center">
            {new Date(item.downloadedAt).toLocaleDateString()}
          </Flex>
        </Table.Cell>

        <Table.Cell p="0">
          <Flex h="80px" mx="4" align="center">
            {item.contribution.type.name}
          </Flex>
        </Table.Cell>

        {/* Información del Autor */}
        <Table.Cell p="0">
          <Flex h="80px" mx="4" align="center" justify="space-between" gap="4">
            {truncate(item.contribution.user.name, 20)}
            <ToggleTip
              content={item.contribution.user.name}
              contentProps={{
                maxW: "80vw",
                whiteSpace: "normal",
                wordBreak: "break-word",
                transform: "translateX(-16px)",
              }}>
              <Icon size="sm" cursor="pointer">
                <LuMessageCircleMore />
              </Icon>
            </ToggleTip>
          </Flex>
        </Table.Cell>

        {/* Título y Descripción */}
        <Table.Cell p="0">
          <Flex h="80px" mx="4" align="center" justify="space-between" gap="4">
            {truncate(item.contribution.title, 20)}
            <ToggleTip
              content={item.contribution.title}
              contentProps={{
                maxW: "80vw",
                whiteSpace: "normal",
                wordBreak: "break-word",
                transform: "translateX(-16px)",
              }}>
              <Icon size="sm" cursor="pointer">
                <LuMessageCircleMore />
              </Icon>
            </ToggleTip>
          </Flex>
        </Table.Cell>

        <Table.Cell p="0">
          <Flex h="80px" mx="4" align="center" justify="space-between" gap="4">
            {truncate(item.contribution.description, 20)}
            <ToggleTip
              content={item.contribution.description}
              contentProps={{
                maxW: "80vw",
                whiteSpace: "normal",
                wordBreak: "break-word",
                transform: "translateX(-16px)",
              }}>
              <Icon size="sm" cursor="pointer">
                <LuMessageCircleMore />
              </Icon>
            </ToggleTip>
          </Flex>
        </Table.Cell>

        {/* Acceso a Recursos (Condicional al estado 'active') */}
        <Table.Cell p="0">
          <Flex h="80px" mx="4" align="center" justify="center">
            {item.contribution.status === "active" ? (
              <Link href={item.contribution.url} target="_blank" rel="noopener noreferrer">
                Ir a drive <FaArrowTrendUp />
              </Link>
            ) : (
              <Flex gap="2" align="center">
                <Text color="fg.subtle">Ir a drive</Text>
                <Icon color="fg.subtle">
                  <FaArrowTrendUp />
                </Icon>
              </Flex>
            )}
          </Flex>
        </Table.Cell>

        <Table.Cell p="0">
          <Flex h="80px" mx="4" align="center" justify="center" overflow="hidden">
            {item.contribution.status === "active" ? (
              <Link onClick={() => navigate(`/contribution/${item.contributionId}`)} cursor="pointer">
                Ir a página <FaArrowTrendUp />
              </Link>
            ) : (
              <Flex gap="2" align="center">
                <Text color="fg.subtle">Ir a página</Text>
                <Icon color="fg.subtle">
                  <FaArrowTrendUp />
                </Icon>
              </Flex>
            )}
          </Flex>
        </Table.Cell>
      </Table.Row>
    ));
  }, [downloadedContributionsData, selection, truncate, navigate]);

  // --- Selected item for DonateBtn ---
  const selectedItem =
    selection !== null ? downloadedContributionsData?.find((item) => item.id === selection) : undefined;

  // --- Main Render ---
  return (
    <Flex h="400px" w="100%" align="flex-start" justify="center" overflow="auto">
      {downloadedContributionsLoading ? (
        <BigSpinner />
      ) : downloadedContributionsSuccess ? (
        <Flex w="100%" maxW={{ base: "300px", md: "800px", lg: "100%" }}>
          <Table.Root variant="outline" fontSize="xs">
            <Table.Header>
              <Table.Row>
                <Table.ColumnHeader w="1%" />
                <Table.ColumnHeader w="1%">Estado</Table.ColumnHeader>
                <Table.ColumnHeader w="1%">Fecha</Table.ColumnHeader>
                <Table.ColumnHeader w="1%">Tipo</Table.ColumnHeader>
                <Table.ColumnHeader w="auto">Autor</Table.ColumnHeader>
                <Table.ColumnHeader w="auto">Título</Table.ColumnHeader>
                <Table.ColumnHeader w="auto">Descripción</Table.ColumnHeader>
                <Table.ColumnHeader w="10%">Drive</Table.ColumnHeader>
                <Table.ColumnHeader w="10%">Página</Table.ColumnHeader>
              </Table.Row>
            </Table.Header>
            <Table.Body>{rows}</Table.Body>
          </Table.Root>

          {/* Acciones contextuales sobre la selección */}
          <ActionBar.Root open={hasSelection}>
            <Portal>
              <ActionBar.Positioner>
                <ActionBar.Content>
                  {selection !== null && <DeleteDownloadContributionBtn id={selection} />}
                  {selection !== null && (
                    <DonateBtn
                      donationCafesitoUrl={selectedItem?.contribution.user.cafesitoUrl || undefined}
                      donationAliasCbu={selectedItem?.contribution.user.aliasCbu || "-"}
                    />
                  )}
                </ActionBar.Content>
              </ActionBar.Positioner>
            </Portal>
          </ActionBar.Root>
        </Flex>
      ) : (
        <ErrorConexion />
      )}
    </Flex>
  );
};

export default DownloadContributionsTable;
