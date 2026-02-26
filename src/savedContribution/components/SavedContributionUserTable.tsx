import { useEffect, useState, useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { ActionBar, Checkbox, Portal, Table, Flex, Text, Link, Icon } from "@chakra-ui/react";

/** UI Components & Feedback */
import { ToggleTip } from "../../components/ui/toggle-tip";
import BigSpinner from "../../components/BigSpinner";
import ErrorConexion from "../../components/ErrorConexion";

/** Feature Components & Logic */
import { useSavedContribution } from "../store/useSavedContribution";
import DeleteSavedContributionBtn from "./DeleteSavedContributionBtn";

/** Icons */
import { FaArrowTrendUp } from "react-icons/fa6";
import { LuMessageCircleMore } from "react-icons/lu";

/**
 * SavedContributionUserTable Component
 * Gestiona y visualiza la lista de contribuciones que el usuario ha guardado.
 * Implementa selección única para permitir la eliminación de registros y
 * proporciona acceso directo a la página de detalle del aporte.
 */
const SavedContributionUserTable = () => {
  const navigate = useNavigate();

  // --- Store Subscriptions ---
  const {
    resetUserSavedContributionsState,
    fetchUserSavedContributions,
    userSavedContributionsData,
    userSavedContributionsLoading,
    userSavedContributionsSuccess,
  } = useSavedContribution();

  // --- Local State ---
  const [selection, setSelection] = useState<number | null>(null);

  // --- Helpers ---

  /**
   * Trunca strings largos para preservar el layout de la tabla.
   */
  const truncate = useCallback((text: string, maxLength: number) => {
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength) + "...";
  }, []);

  // --- Memoized Values ---
  const hasSelection = selection !== null;

  // --- Side Effects ---

  /**
   * Carga inicial: Limpia el estado anterior y solicita los datos de
   * contribuciones guardadas al montar el componente.
   */
  useEffect(() => {
    resetUserSavedContributionsState();
    fetchUserSavedContributions();
  }, [resetUserSavedContributionsState, fetchUserSavedContributions]);

  /**
   * Sincronización de selección: Valida que el ID seleccionado siga
   * existiendo en el set de datos tras actualizaciones.
   */
  useEffect(() => {
    if (selection !== null) {
      const exists = userSavedContributionsData?.some((item) => item.id === selection);
      if (!exists) setSelection(null);
    }
  }, [userSavedContributionsData, selection]);

  // --- Row Rendering ---
  const rows = useMemo(() => {
    return userSavedContributionsData?.map((item) => (
      <Table.Row key={item.id} data-selected={selection === item.id ? "" : undefined} fontSize="xs">
        {/* Selección */}
        <Table.Cell p="0">
          <Flex h="80px" mx="4" align="center">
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
        </Table.Cell>

        {/* Metadatos: Fecha y Tipo */}
        <Table.Cell p="0">
          <Flex h="80px" mx="4" align="center">
            {new Date(item.savedAt).toLocaleDateString()}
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

        {/* Título y Descripción con ToggleTip */}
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
              <Icon size="md" cursor="pointer">
                <LuMessageCircleMore />
              </Icon>
            </ToggleTip>
          </Flex>
        </Table.Cell>

        {/* Link a Detalle (Condicional al estado de la contribución) */}
        <Table.Cell p="0">
          <Flex h="80px" mx="4" align="center" justify="center">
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
  }, [userSavedContributionsData, selection, truncate, navigate]);

  // --- Main Render ---
  return (
    <Flex h="400px" w="100%" align="flex-start" justify="center" overflow="auto">
      {userSavedContributionsLoading ? (
        <BigSpinner />
      ) : userSavedContributionsSuccess ? (
        <Flex w="100%" maxW={{ base: "300px", md: "800px", lg: "100%" }}>
          <Table.Root variant="outline" fontSize="xs">
            <Table.Header>
              <Table.Row>
                <Table.ColumnHeader w="1%" />
                <Table.ColumnHeader w="1%">Fecha</Table.ColumnHeader>
                <Table.ColumnHeader w="1%">Tipo</Table.ColumnHeader>
                <Table.ColumnHeader w="auto">Autor</Table.ColumnHeader>
                <Table.ColumnHeader w="auto">Título</Table.ColumnHeader>
                <Table.ColumnHeader w="auto%">Descripción</Table.ColumnHeader>
                <Table.ColumnHeader w="10%">Página</Table.ColumnHeader>
              </Table.Row>
            </Table.Header>
            <Table.Body>{rows}</Table.Body>
          </Table.Root>

          {/* Barra de acciones para elementos seleccionados */}
          <ActionBar.Root open={hasSelection}>
            <Portal>
              <ActionBar.Positioner>
                <ActionBar.Content>
                  {selection !== null && <DeleteSavedContributionBtn id={selection} />}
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

export default SavedContributionUserTable;
