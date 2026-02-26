import { useMemo } from "react";
import { Table, Flex, Text } from "@chakra-ui/react";

/** UI Components & Feedback */
import { Tooltip } from "../../components/ui/tooltip";
import ErrorConexion from "../../components/ErrorConexion";
import SmallSpinner from "../../components/SmallSpinner";

/** Logic Hooks */
import { useFilter } from "../../filter/store/useFilter";

/**
 * LogsTable Component
 * Renderiza el historial de eventos del sistema (auditoría).
 * Permite visualizar acciones de usuarios, administradores y procesos
 * automatizados del sistema mediante el estado filtrado global.
 */
const LogsTable = () => {
  // --- Store Subscriptions ---
  const { filteredLogs, filteredLogsLoading, filteredLogsError } = useFilter();

  // --- Row Rendering ---

  /**
   * Generación de filas optimizada. Al ser una tabla de logs (histórico),
   * el uso de useMemo asegura que la lista no se recalcule a menos que
   * los datos filtrados cambien realmente.
   */
  const rows = useMemo(() => {
    return filteredLogs.map((log) => (
      <Table.Row key={log.id} fontSize="xs">
        {/* Identificador */}
        <Table.Cell p="0">
          <Flex h="80px" mx="4" align="center" overflow="hidden">
            {log.id}
          </Flex>
        </Table.Cell>

        {/* Clasificación de Acción */}
        <Table.Cell p="0">
          <Flex h="80px" mx="4" align="center" overflow="hidden">
            {log.type}
          </Flex>
        </Table.Cell>

        {/* Relaciones (Usuario / Admin) */}
        <Table.Cell p="0">
          <Flex h="80px" mx="4" align="center" overflow="hidden">
            {log.userId ?? "-"}
          </Flex>
        </Table.Cell>

        <Table.Cell p="0">
          <Flex h="80px" mx="4" align="center" overflow="hidden">
            {log.adminId ?? "-"}
          </Flex>
        </Table.Cell>

        {/* Atributos del Sistema */}
        <Table.Cell p="0">
          <Flex h="80px" mx="4" align="center" overflow="hidden">
            {log.isSystem ? "Sí" : "No"}
          </Flex>
        </Table.Cell>

        {/* Metadatos Temporales */}
        <Table.Cell p="0">
          <Flex h="80px" mx="4" align="center" overflow="hidden">
            {new Date(log.createdAt).toLocaleDateString()}
          </Flex>
        </Table.Cell>
      </Table.Row>
    ));
  }, [filteredLogs]);

  // --- Main Render ---
  return (
    <Flex mt="4" h="400px" w="100%" align="flex-start" justify="center" overflow="auto">
      {filteredLogsLoading ? (
        <SmallSpinner />
      ) : filteredLogsError ? (
        <ErrorConexion />
      ) : (
        <Flex w="100%" maxW={{ base: "300px", md: "800px", lg: "100%" }}>
          <Table.Root variant="outline" fontSize="xs">
            <Table.Header>
              <Table.Row>
                <Table.ColumnHeader w="1%">
                  <Tooltip content="ID único del registro">
                    <Text cursor="pointer">ID</Text>
                  </Tooltip>
                </Table.ColumnHeader>

                <Table.ColumnHeader w="auto">Tipo</Table.ColumnHeader>

                <Table.ColumnHeader w="10%">Usuario ID</Table.ColumnHeader>

                <Table.ColumnHeader w="10%">Admin ID</Table.ColumnHeader>

                <Table.ColumnHeader w="15%">Creado por Sistema</Table.ColumnHeader>

                <Table.ColumnHeader w="1%">Fecha</Table.ColumnHeader>
              </Table.Row>
            </Table.Header>

            <Table.Body>{rows}</Table.Body>
          </Table.Root>
        </Flex>
      )}
    </Flex>
  );
};

export default LogsTable;
