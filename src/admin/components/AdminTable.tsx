import { useEffect, useMemo } from "react";
import { Table, Flex, Text } from "@chakra-ui/react";

/** UI Components & Feedback */
import { Tooltip } from "../../components/ui/tooltip";
import BigSpinner from "../../components/BigSpinner";
import ErrorConexion from "../../components/ErrorConexion";

/** Logic Hooks */
import { useAdmin } from "../store/useAdmin";

/**
 * AdminTable Component
 * Visualiza la lista de administradores del sistema y sus métricas de actividad (logs).
 * Implementa carga inicial de datos y limpieza de estado al montar el componente.
 */
const AdminTable = () => {
  // --- Store Subscriptions ---
  const { getAdmins, resetAdminsState, adminsData, adminsLoading, adminsError } = useAdmin();

  // --- Side Effects ---

  /**
   * Carga inicial: Solicita la lista de administradores y resetea estados
   * previos para evitar inconsistencias visuales durante la carga.
   */
  useEffect(() => {
    resetAdminsState();
    getAdmins();
  }, [getAdmins, resetAdminsState]);

  // --- Row Rendering ---
  const rows = useMemo(() => {
    return adminsData?.map((item) => (
      <Table.Row key={item.id} fontSize="xs">
        {/* Identificadores básicos */}
        <Table.Cell p="0">
          <Flex h="80px" mx="4" align="center" overflow="hidden">
            {item.id}
          </Flex>
        </Table.Cell>

        <Table.Cell p="0">
          <Flex h="80px" mx="4" align="center" overflow="hidden">
            {item.name}
          </Flex>
        </Table.Cell>

        <Table.Cell p="0">
          <Flex h="80px" mx="4" align="center" overflow="hidden">
            {item.email}
          </Flex>
        </Table.Cell>

        {/* Métricas de Actividad */}
        <Table.Cell p="0">
          <Flex h="80px" mx="4" gap="1" align="center" overflow="hidden">
            {item.logsCount}
          </Flex>
        </Table.Cell>
      </Table.Row>
    ));
  }, [adminsData]);

  // --- Main Render ---
  return (
    <Flex mt="4" h="400px" w="100%" align="flex-start" justify="center" overflow="auto">
      {adminsLoading ? (
        <BigSpinner />
      ) : adminsError ? (
        <ErrorConexion />
      ) : (
        <Flex w="100%" maxW={{ base: "300px", md: "800px", lg: "100%" }}>
          <Table.Root variant="outline" fontSize="xs">
            <Table.Header>
              <Table.Row>
                <Table.ColumnHeader w="1%">
                  <Tooltip content="ID del admin">
                    <Text cursor="pointer">ID</Text>
                  </Tooltip>
                </Table.ColumnHeader>

                <Table.ColumnHeader w="20%">Nombre</Table.ColumnHeader>

                <Table.ColumnHeader w="auto">Email</Table.ColumnHeader>

                <Table.ColumnHeader w="1%">
                  <Tooltip content="Cantidad de logs">
                    <Text cursor="pointer">C.Logs</Text>
                  </Tooltip>
                </Table.ColumnHeader>
              </Table.Row>
            </Table.Header>

            <Table.Body>{rows}</Table.Body>
          </Table.Root>
        </Flex>
      )}
    </Flex>
  );
};

export default AdminTable;
