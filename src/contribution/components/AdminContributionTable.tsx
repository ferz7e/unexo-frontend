import { useEffect, useState, useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { ActionBar, Checkbox, Portal, Table, Link, Flex, Icon, Badge, Text } from "@chakra-ui/react";

/** UI Components & Feedback */
import { Tooltip } from "../../components/ui/tooltip";
import { ToggleTip } from "../../components/ui/toggle-tip";
import BigSpinner from "../../components/BigSpinner";
import ErrorConexion from "../../components/ErrorConexion";

/** Logic Hooks & Feature Components */
import { useFilter } from "../../filter/store/useFilter";
import UpdateStatusContribution from "./UpdateStatusContributionBtn";
import DeleteContributionByAdminBtn from "./DeleteContributionByAdminBtn";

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
 * ContributionAdminTable Component
 * Vista tabular para la moderación de contribuciones por parte del administrador.
 * Permite filtrar, visualizar metadatos y realizar acciones masivas o individuales
 * (cambio de estado y eliminación) sobre los aportes de los usuarios.
 */
const ContributionAdminTable = () => {
  const navigate = useNavigate();

  // --- Store Subscriptions ---
  const { filteredAdminData, filteredAdminError, filteredAdminLoading } = useFilter();

  // --- Local State ---
  const [selection, setSelection] = useState<number | null>(null);

  // --- Helpers ---

  /**
   * Trunca el contenido textual para no romper el layout de la tabla.
   */
  const truncate = useCallback((text: string, maxLength: number) => {
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength) + "...";
  }, []);

  // --- Memoized Values ---
  const hasSelection = selection !== null;

  const selectedContribution = useMemo(
    () => (selection !== null ? filteredAdminData?.find((c) => c.id === selection) : null),
    [selection, filteredAdminData],
  );

  const validStatus = useMemo(() => {
    const status = selectedContribution?.status;
    return status && ["active", "suspended", "deleted"].includes(status)
      ? (status as "active" | "suspended" | "deleted")
      : undefined;
  }, [selectedContribution]);

  // --- Side Effects ---

  /**
   * Sincronización de selección: Si los datos filtrados cambian y el elemento
   * seleccionado ya no está presente, se limpia la selección.
   */
  useEffect(() => {
    if (selection !== null) {
      const exists = filteredAdminData?.some((item) => item.id === selection);
      if (!exists) setSelection(null);
    }
  }, [filteredAdminData, selection]);

  // --- Row Rendering ---
  const rows = useMemo(() => {
    return filteredAdminData?.map((item) => (
      <Table.Row key={item.id} data-selected={selection === item.id ? "" : undefined} fontSize="xs">
        {/* Selección (Restringida para rol 'founder') */}
        <Table.Cell p="0">
          {item.user.role !== "founder" && (
            <Flex h="80px" mx="4" align="center" overflow="hidden">
              <Checkbox.Root
                size="sm"
                top="0.5"
                aria-label="Select row"
                checked={selection === item.id}
                onCheckedChange={(changes) => {
                  setSelection(changes.checked ? item.id : null);
                }}>
                <Checkbox.HiddenInput />
                <Checkbox.Control cursor="pointer" />
              </Checkbox.Root>
            </Flex>
          )}
        </Table.Cell>

        <Table.Cell p="0">
          <Flex h="80px" mx="4" align="center" overflow="hidden">
            {item.id}
          </Flex>
        </Table.Cell>

        <Table.Cell p="0">
          <Flex h="80px" mx="4" align="center" overflow="hidden">
            <Badge fontWeight="medium" colorPalette={STATUS_COLOR_MAP[item.status]}>
              {item.status}
            </Badge>
          </Flex>
        </Table.Cell>

        {/* Información del Usuario y Aporte */}
        <Table.Cell p="0">
          <Flex h="80px" mx="4" align="center" justify="space-between" gap="4">
            {truncate(item.user.name, 20)}
            <ToggleTip content={item.user.name}>
              <Icon size="sm" cursor="pointer">
                <LuMessageCircleMore />
              </Icon>
            </ToggleTip>
          </Flex>
        </Table.Cell>

        <Table.Cell p="0">
          <Flex h="80px" mx="4" align="center" justify="space-between" gap="4">
            {truncate(item.title, 20)}
            <ToggleTip content={item.title}>
              <Icon size="sm" cursor="pointer">
                <LuMessageCircleMore />
              </Icon>
            </ToggleTip>
          </Flex>
        </Table.Cell>

        <Table.Cell p="0">
          <Flex h="80px" mx="4" align="center" justify="space-between" gap="4">
            {truncate(item.description, 20)}
            <ToggleTip content={item.description}>
              <Icon size="sm" cursor="pointer">
                <LuMessageCircleMore />
              </Icon>
            </ToggleTip>
          </Flex>
        </Table.Cell>

        {/* Métricas */}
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

        {/* Enlaces de Gestión */}
        <Table.Cell p="0">
          <Flex h="80px" mx="4" justify="center" align="center">
            <Link href={item.url} target="_blank" rel="noopener noreferrer">
              Ir a drive <FaArrowTrendUp />
            </Link>
          </Flex>
        </Table.Cell>

        <Table.Cell p="0">
          <Flex h="80px" mx="4" justify="center" align="center">
            <Link onClick={() => navigate(`/contribution/${item.id}`)} cursor="pointer">
              Ir a página <FaArrowTrendUp />
            </Link>
          </Flex>
        </Table.Cell>
      </Table.Row>
    ));
  }, [filteredAdminData, selection, truncate, navigate]);

  // --- Main Render ---
  return (
    <Flex mt="4" h="400px" w="100%" align="flex-start" justify="center" overflow="auto">
      {filteredAdminLoading ? (
        <BigSpinner />
      ) : filteredAdminError ? (
        <ErrorConexion />
      ) : (
        <Flex w="100%" maxW={{ base: "300px", md: "800px", lg: "100%" }} direction="column">
          <Table.Root variant="outline" fontSize="xs">
            <Table.Header>
              <Table.Row>
                <Table.ColumnHeader w="1%" />
                <Table.ColumnHeader w="1%">
                  <Tooltip content="ID de la contribución">
                    <Text cursor="pointer">ID</Text>
                  </Tooltip>
                </Table.ColumnHeader>
                <Table.ColumnHeader w="1%">Estado</Table.ColumnHeader>
                <Table.ColumnHeader w="auto">Usuario</Table.ColumnHeader>
                <Table.ColumnHeader w="auto">Título</Table.ColumnHeader>
                <Table.ColumnHeader w="auto">Descripción</Table.ColumnHeader>
                <Table.ColumnHeader w="1%">
                  <Tooltip content="Likes">
                    <Text cursor="pointer">L.</Text>
                  </Tooltip>
                </Table.ColumnHeader>
                <Table.ColumnHeader w="1%">
                  <Tooltip content="Descargas">
                    <Text cursor="pointer">D.</Text>
                  </Tooltip>
                </Table.ColumnHeader>
                <Table.ColumnHeader w="10%">Drive</Table.ColumnHeader>
                <Table.ColumnHeader w="10%">Página</Table.ColumnHeader>
              </Table.Row>
            </Table.Header>
            <Table.Body>{rows}</Table.Body>
          </Table.Root>

          {/* Acciones de Moderación Contextuales */}
          <ActionBar.Root open={hasSelection}>
            <Portal>
              <ActionBar.Positioner>
                <ActionBar.Content>
                  {selection !== null && (
                    <>
                      <DeleteContributionByAdminBtn id={selection} />
                      <UpdateStatusContribution id={selection} status={validStatus} />
                    </>
                  )}
                </ActionBar.Content>
              </ActionBar.Positioner>
            </Portal>
          </ActionBar.Root>
        </Flex>
      )}
    </Flex>
  );
};

export default ContributionAdminTable;
