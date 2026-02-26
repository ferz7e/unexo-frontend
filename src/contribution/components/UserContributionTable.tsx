import { useEffect, useState, useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { ActionBar, Checkbox, Portal, Table, Link, Flex, Badge, Icon, Text } from "@chakra-ui/react";

/** UI Components & Feedback */
import { Tooltip } from "../../components/ui/tooltip";
import { ToggleTip } from "../../components/ui/toggle-tip";
import BigSpinner from "../../components/BigSpinner";
import ErrorConexion from "../../components/ErrorConexion";

/** Feature Components & Logic */
import { useContribution } from "../store/useContribution";
import DeleteContributionBtn from "./DeleteContributionBtn";
import UpdateContributionBtn from "./UpdateContributionBtn";

/** Icons */
import { LuInfo, LuMessageCircleMore } from "react-icons/lu";
import { FaArrowTrendUp } from "react-icons/fa6";

/**
 * Mapeo de colores para los estados de la contribución.
 */
const STATUS_COLOR_MAP: Record<string, string> = {
  active: "green",
  suspended: "orange",
  deleted: "red",
};

/**
 * ContributionUserTable Component
 * Renderiza un listado tabular de las contribuciones creadas por el usuario autenticado.
 * Incluye gestión de selección única para acciones de edición y eliminación.
 */
const ContributionUserTable = () => {
  const navigate = useNavigate();

  // --- Store Subscriptions ---
  const {
    resetUserContributionsState,
    fetchUserContributions,
    userContributionsData,
    userContributionsSuccess,
    userContributionsLoading,
  } = useContribution();

  // --- Local State ---
  const [selection, setSelection] = useState<number | null>(null);

  // --- Helpers ---

  /**
   * Trunca un string a una longitud máxima, añadiendo puntos suspensivos.
   */
  const truncate = useCallback((text: string, maxLength: number) => {
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength) + "...";
  }, []);

  // --- Memoized Values ---
  const hasSelection = selection !== null;
  const selectedContribution = useMemo(
    () => (selection !== null ? userContributionsData?.find((c) => c.id === selection) : null),
    [selection, userContributionsData],
  );

  // --- Side Effects ---

  /**
   * Carga inicial de datos al montar el componente.
   */
  useEffect(() => {
    resetUserContributionsState();
    fetchUserContributions();
  }, [resetUserContributionsState, fetchUserContributions]);

  /**
   * Sincronización de selección: Si la contribución seleccionada desaparece
   * de los datos (ej. tras borrarla), limpia el estado de selección.
   */
  useEffect(() => {
    if (selection !== null) {
      const exists = userContributionsData?.some((item) => item.id === selection);
      if (!exists) setSelection(null);
    }
  }, [userContributionsData, selection]);

  // --- Row Rendering ---
  const rows = useMemo(() => {
    return userContributionsData?.map((item) => (
      <Table.Row key={item.id} data-selected={selection === item.id ? "" : undefined} fontSize="xs">
        {/* Selección (Checkbox) */}
        <Table.Cell p="0">
          <Flex h="80px" mx="4" align="center" overflow="hidden">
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

        {/* Estado y Feedback */}
        <Table.Cell p="0">
          <Flex h="80px" mx="4" gap="2" align="center">
            <Badge fontWeight="medium" colorPalette={STATUS_COLOR_MAP[item.status]}>
              {item.status}
            </Badge>

            {(item.status === "deleted" || item.status === "suspended") && (
              <Tooltip
                content={
                  item.status === "deleted"
                    ? "Se borró tu contribución. La dejarás de ver en esta sección 48 hs luego de ser eliminada."
                    : "Nuestro equipo suspendió tu publicación. Está siendo evaluada."
                }>
                <Icon size="xs" color={STATUS_COLOR_MAP[item.status]} cursor="pointer">
                  <LuInfo />
                </Icon>
              </Tooltip>
            )}
          </Flex>
        </Table.Cell>

        {/* Metadatos: Fecha y Visibilidad */}
        <Table.Cell p="0">
          <Flex h="80px" mx="4" align="center">
            {new Date(item.createdAt).toLocaleDateString()}
          </Flex>
        </Table.Cell>

        <Table.Cell p="0">
          <Flex h="80px" mx="4" align="center">
            {item.isActive ? "Visible" : "No visible"}
          </Flex>
        </Table.Cell>

        {/* Título con ToggleTip */}
        <Table.Cell p="0">
          <Flex h="80px" mx="4" align="center" justify="space-between" gap="4">
            {truncate(item.title, 20)}
            <ToggleTip
              content={item.title}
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

        {/* Descripción con ToggleTip */}
        <Table.Cell p="0">
          <Flex h="80px" mx="4" align="center" justify="space-between" gap="4">
            {truncate(item.description, 20)}
            <ToggleTip
              content={item.description}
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

        {/* Estadísticas (Likes/Downloads) */}
        <Table.Cell p="0">
          <Flex h="80px" mx="4" align="center">
            {item.likesCount}
          </Flex>
        </Table.Cell>

        <Table.Cell p="0">
          <Flex h="80px" mx="4" align="center">
            {item.downloadsCount}
          </Flex>
        </Table.Cell>

        {/* Enlaces Externos e Internos */}
        <Table.Cell p="0">
          <Flex h="80px" mx="4" align="center" justify="center">
            <Link href={item.url} target="_blank">
              Ir a drive <FaArrowTrendUp />
            </Link>
          </Flex>
        </Table.Cell>

        <Table.Cell p="0">
          <Flex h="80px" mx="4" align="center" justify="center">
            <Link onClick={() => navigate(`/contribution/${item.id}`)} cursor="pointer">
              Ir a página <FaArrowTrendUp />
            </Link>
          </Flex>
        </Table.Cell>
      </Table.Row>
    ));
  }, [userContributionsData, selection, truncate, navigate]);

  // --- Main Render ---
  return (
    <Flex h="400px" w="100%" align="flex-start" justify="center" overflow="auto">
      {userContributionsLoading ? (
        <BigSpinner />
      ) : userContributionsSuccess ? (
        <Flex w="100%" maxW={{ base: "300px", md: "800px", lg: "100%" }}>
          <Table.Root variant="outline" fontSize="xs">
            <Table.Header>
              <Table.Row>
                <Table.ColumnHeader w="1%"></Table.ColumnHeader>
                <Table.ColumnHeader w="1%">Estado</Table.ColumnHeader>
                <Table.ColumnHeader w="1%">Fecha</Table.ColumnHeader>
                <Table.ColumnHeader w="1%">
                  <Tooltip content="Visibilidad">
                    <Text cursor="pointer">V.</Text>
                  </Tooltip>
                </Table.ColumnHeader>
                <Table.ColumnHeader w="auto">Título</Table.ColumnHeader>
                <Table.ColumnHeader w="auto">Descripción</Table.ColumnHeader>
                <Table.ColumnHeader w="1%">
                  <Tooltip content="Cantidad de likes">
                    <Text cursor="pointer">L.</Text>
                  </Tooltip>
                </Table.ColumnHeader>
                <Table.ColumnHeader w="1%">
                  <Tooltip content="Cantidad de descargas">
                    <Text cursor="pointer">D.</Text>
                  </Tooltip>
                </Table.ColumnHeader>
                <Table.ColumnHeader w="10%">Drive</Table.ColumnHeader>
                <Table.ColumnHeader w="10%">Página</Table.ColumnHeader>
              </Table.Row>
            </Table.Header>
            <Table.Body>{rows}</Table.Body>
          </Table.Root>

          {/* Acciones contextuales sobre la fila seleccionada */}
          <ActionBar.Root open={hasSelection}>
            <Portal>
              <ActionBar.Positioner>
                <ActionBar.Content>
                  {selection !== null && <DeleteContributionBtn id={selection} />}

                  {selectedContribution && selectedContribution.status === "active" && (
                    <UpdateContributionBtn contribution={selectedContribution} />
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

export default ContributionUserTable;
