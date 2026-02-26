import { useEffect, useState, useCallback, useMemo } from "react";
import { ActionBar, Checkbox, Portal, Table, Flex, Text, Badge, Icon } from "@chakra-ui/react";

/** UI Components & Feedback */
import { Tooltip } from "../../components/ui/tooltip";
import { ToggleTip } from "../../components/ui/toggle-tip";
import BigSpinner from "../../components/BigSpinner";
import ErrorConexion from "../../components/ErrorConexion";

/** Feature Components & Logic Hooks */
import { useFilter } from "../../filter/store/useFilter";
import DeleteUserByAdminBtn from "../../user/components/DeleteUserByAdminBtn";
import AddUserStrikesBtn from "../../user/components/AddUserStrikesBtn";
import RemoveUserStrikesBtn from "../../user/components/RemoveUserStrikesBtn";
import UpdateNexopointsBtn from "../../user/components/UpdateNexopointsBtn";

/** Icons */
import { LuMessageCircleMore } from "react-icons/lu";

/**
 * UserAdminTable Component
 * Interfaz de administración para la gestión de usuarios.
 * Permite la visualización de métricas de actividad (puntos, contribuciones, strikes)
 * y la ejecución de acciones administrativas mediante una barra de acciones contextual.
 */
const UserAdminTable = () => {
  // --- Store Subscriptions ---
  const { filteredAdminUsers, filteredAdminUsersError, filteredAdminUsersLoading } = useFilter();

  // --- Local State ---
  const [selection, setSelection] = useState<number | null>(null);

  // --- Helpers ---

  /**
   * Limita la longitud del texto para preservar el layout de la tabla.
   */
  const truncate = useCallback((text: string, maxLength: number) => {
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength) + "...";
  }, []);

  /**
   * Determina el color del badge basado en el nivel de strikes del usuario.
   */
  const getStrikeColor = useCallback((n: number) => {
    switch (n) {
      case 0:
        return "green";
      case 1:
        return "orange";
      case 2:
        return "red";
      default:
        return "gray";
    }
  }, []);

  // --- Memoized Values ---
  const hasSelection = selection !== null;

  const selectedUser = useMemo(
    () => (selection !== null ? filteredAdminUsers?.find((u) => u.id === selection) : null),
    [selection, filteredAdminUsers],
  );

  // --- Side Effects ---

  /**
   * Sincronización de selección: Limpia el estado de selección si el usuario
   * ya no forma parte del set de datos filtrados.
   */
  useEffect(() => {
    if (selection !== null) {
      const exists = filteredAdminUsers?.some((item) => item.id === selection);
      if (!exists) setSelection(null);
    }
  }, [filteredAdminUsers, selection]);

  // --- Row Rendering ---
  const rows = useMemo(() => {
    return filteredAdminUsers?.map((item) => (
      <Table.Row key={item.id} data-selected={selection === item.id ? "" : undefined} fontSize="xs">
        <Table.Cell p="0">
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
        </Table.Cell>

        <Table.Cell p="0">
          <Flex h="80px" mx="4" align="center" overflow="hidden">
            {item.id}
          </Flex>
        </Table.Cell>

        {/* Identidad del Usuario */}
        <Table.Cell p="0">
          <Flex h="80px" mx="4" align="center" justify="space-between" gap="4">
            {truncate(item.name, 20)}
            <ToggleTip content={item.name}>
              <Icon size="sm" cursor="pointer">
                <LuMessageCircleMore />
              </Icon>
            </ToggleTip>
          </Flex>
        </Table.Cell>

        <Table.Cell p="0">
          <Flex h="80px" mx="4" align="center" justify="space-between" gap="4">
            {truncate(item.email, 20)}
            <ToggleTip content={item.email}>
              <Icon size="sm" cursor="pointer">
                <LuMessageCircleMore />
              </Icon>
            </ToggleTip>
          </Flex>
        </Table.Cell>

        {/* Estado y Métricas */}
        <Table.Cell p="0">
          <Flex h="80px" mx="4" align="center" overflow="hidden" fontWeight="bold">
            <Badge colorPalette={getStrikeColor(item.strikes)} borderRadius="full">
              {item.strikes}
            </Badge>
          </Flex>
        </Table.Cell>

        <Table.Cell p="0">
          <Flex h="80px" mx="4" align="center" overflow="hidden">
            {item.points}
          </Flex>
        </Table.Cell>

        <Table.Cell p="0">
          <Flex h="80px" mx="4" align="center" overflow="hidden">
            {item._count.contributions}
          </Flex>
        </Table.Cell>

        <Table.Cell p="0">
          <Flex h="80px" mx="4" align="center" overflow="hidden">
            {item._count.likesOnContributions}
          </Flex>
        </Table.Cell>

        <Table.Cell p="0">
          <Flex h="80px" mx="4" align="center" overflow="hidden">
            {item._count.downloads}
          </Flex>
        </Table.Cell>
      </Table.Row>
    ));
  }, [filteredAdminUsers, selection, truncate, getStrikeColor]);

  // --- Main Render ---
  return (
    <Flex mt="4" h="400px" w="100%" align="flex-start" justify="center" overflow="auto">
      {filteredAdminUsersLoading ? (
        <BigSpinner />
      ) : filteredAdminUsersError ? (
        <ErrorConexion />
      ) : (
        <Flex w="100%" maxW={{ base: "300px", md: "800px", lg: "100%" }} direction="column">
          <Table.Root variant="outline" fontSize="xs">
            <Table.Header>
              <Table.Row>
                <Table.ColumnHeader w="1%" />
                <Table.ColumnHeader w="1%">
                  <Tooltip content="ID del usuario">
                    <Text cursor="pointer">ID</Text>
                  </Tooltip>
                </Table.ColumnHeader>
                <Table.ColumnHeader w="auto">Nombre</Table.ColumnHeader>
                <Table.ColumnHeader w="auto">Email</Table.ColumnHeader>
                <Table.ColumnHeader w="1%">
                  <Tooltip content="Strikes">
                    <Text cursor="pointer">C.S</Text>
                  </Tooltip>
                </Table.ColumnHeader>
                <Table.ColumnHeader w="1%">
                  <Tooltip content="Nexopoints">
                    <Text cursor="pointer">C.N</Text>
                  </Tooltip>
                </Table.ColumnHeader>
                <Table.ColumnHeader w="1%">
                  <Tooltip content="Contribuciones">
                    <Text cursor="pointer">C.C</Text>
                  </Tooltip>
                </Table.ColumnHeader>
                <Table.ColumnHeader w="1%">
                  <Tooltip content="Likes">
                    <Text cursor="pointer">C.L</Text>
                  </Tooltip>
                </Table.ColumnHeader>
                <Table.ColumnHeader w="1%">
                  <Tooltip content="Descargas">
                    <Text cursor="pointer">C.D</Text>
                  </Tooltip>
                </Table.ColumnHeader>
              </Table.Row>
            </Table.Header>
            <Table.Body>{rows}</Table.Body>
          </Table.Root>

          {/* Barra de Acciones Contextuales */}
          <ActionBar.Root open={hasSelection}>
            <Portal>
              <ActionBar.Positioner>
                <ActionBar.Content gap="4">
                  <Flex gap="1" align="center">
                    {selection !== null && <DeleteUserByAdminBtn id={selection} />}
                  </Flex>
                  <Flex gap="1" align="center">
                    {selection !== null && (
                      <>
                        <AddUserStrikesBtn id={selection} />
                        <RemoveUserStrikesBtn id={selection} />
                      </>
                    )}
                  </Flex>
                  <Flex gap="1" align="center">
                    {selection !== null && <UpdateNexopointsBtn id={selection} points={selectedUser?.points ?? 0} />}
                  </Flex>
                </ActionBar.Content>
              </ActionBar.Positioner>
            </Portal>
          </ActionBar.Root>
        </Flex>
      )}
    </Flex>
  );
};

export default UserAdminTable;
