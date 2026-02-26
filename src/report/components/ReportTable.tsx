import { useEffect, useState, useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { ActionBar, Checkbox, Portal, Table, Flex, Text, Badge, Link, Icon, Separator } from "@chakra-ui/react";

/** UI Components & Feedback */
import { Tooltip } from "../../components/ui/tooltip";
import { ToggleTip } from "../../components/ui/toggle-tip";
import BigSpinner from "../../components/BigSpinner";
import ErrorConexion from "../../components/ErrorConexion";

/** Logic Hooks & Store */
import { useFilter } from "../../filter/store/useFilter";

/** Feature Components (Admin Actions) */
import DeleteContributionByAdminBtn from "../../contribution/components/DeleteContributionByAdminBtn";
import UpdateStatusContributionBtn from "../../contribution/components/UpdateStatusContributionBtn";
import DeleteUserByAdmin from "../../user/components/DeleteUserByAdminBtn";
import AddUserStrikesBtn from "../../user/components/AddUserStrikesBtn";
import RemoveUserStrikesBtn from "../../user/components/RemoveUserStrikesBtn";
import UpdateStatusReportBtn from "./UpdateStatusReportBtn";

/** Icons */
import { FaArrowTrendUp } from "react-icons/fa6";
import { LuMessageCircleMore } from "react-icons/lu";

/** --- Constants & Configuration --- */
const REPORT_REASONS = [
  { id: 1, label: "Contenido inapropiado" },
  { id: 2, label: "Enlace o archivo peligroso" },
  { id: 3, label: "Aporte malicioso o dañino" },
  { id: 4, label: "Conducta abusiva o ilegal" },
];

const STATUS_REPORT_MAP: Record<string, string> = { pending: "gray", reviewing: "orange", resolved: "green" };
const STATUS_CONTRIB_MAP: Record<string, string> = { active: "green", suspended: "orange", deleted: "red" };

/**
 * ReportTable Component
 * Vista de administración para la gestión de reportes de usuarios.
 * Proporciona una visión integral que conecta al reportante, al reportado y la contribución
 * afectada, permitiendo acciones de moderación cruzadas desde la ActionBar.
 */
const ReportTable = () => {
  const navigate = useNavigate();

  // --- Store Subscriptions ---
  const { filteredReports, filteredReportsError, filteredReportsLoading } = useFilter();

  // --- Local State ---
  const [selection, setSelection] = useState<number | null>(null);

  // --- Helpers ---

  /**
   * Trunca texto para mantener la integridad visual de la tabla.
   */
  const truncate = useCallback((text: string, maxLength: number) => {
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength) + "...";
  }, []);

  const getReportReasonLabel = useCallback((id: number) => {
    return REPORT_REASONS.find((r) => r.id === id)?.label ?? "Motivo desconocido";
  }, []);

  const getStrikeColor = useCallback((n: number) => {
    if (n === 0) return "green";
    if (n === 1) return "orange";
    if (n >= 2) return "red";
    return "gray";
  }, []);

  // --- Memoized Values ---
  const hasSelection = selection !== null;

  const selectedReport = useMemo(() => filteredReports?.find((r) => r.id === selection), [filteredReports, selection]);

  const validStatus = useMemo(() => {
    const status = selectedReport?.contributionStatus;
    return status && ["active", "suspended", "deleted"].includes(status)
      ? (status as "active" | "suspended" | "deleted")
      : undefined;
  }, [selectedReport]);

  // --- Side Effects ---

  /**
   * Sincronización de selección: Limpia la selección si el reporte
   * ya no existe en el set de datos tras una actualización o filtrado.
   */
  useEffect(() => {
    if (selection !== null) {
      const exists = filteredReports?.some((item) => item.id === selection);
      if (!exists) setSelection(null);
    }
  }, [filteredReports, selection]);

  // --- Row Rendering ---
  const rows = useMemo(() => {
    return filteredReports?.map((item) => (
      <Table.Row key={item.id} data-selected={selection === item.id ? "" : undefined} fontSize="xs">
        <Table.Cell p="0">
          <Flex h="80px" mx="4" align="center" overflow="hidden">
            <Checkbox.Root
              size="sm"
              top="0.5"
              aria-label="Select row"
              checked={selection === item.id}
              onCheckedChange={(changes) => setSelection(changes.checked ? item.id : null)}>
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

        <Table.Cell p="0">
          <Flex h="80px" mx="4" align="center" overflow="hidden">
            <Badge fontWeight="medium" colorPalette={STATUS_REPORT_MAP[item.status]}>
              {item.status}
            </Badge>
          </Flex>
        </Table.Cell>

        <Table.Cell p="0">
          <Flex h="80px" mx="4" align="center" overflow="hidden">
            {new Date(item.createdAt).toLocaleDateString()}
          </Flex>
        </Table.Cell>

        {/* Motivo y Descripción */}
        <Table.Cell p="0">
          <Flex h="80px" mx="4" align="center" justify="space-between" gap="4">
            {truncate(getReportReasonLabel(item.reasonId), 20)}
            <ToggleTip content={getReportReasonLabel(item.reasonId)}>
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

        {/* IDs y Strikes */}
        <Table.Cell p="0">
          <Flex h="80px" mx="4" align="center">
            {item.reporterId}
          </Flex>
        </Table.Cell>

        <Table.Cell p="0">
          <Flex h="80px" mx="4" align="center">
            {item.userId}
          </Flex>
        </Table.Cell>

        <Table.Cell p="0">
          <Flex h="80px" mx="4" align="center" fontWeight="bold">
            <Badge colorPalette={getStrikeColor(item.userStrikes)} borderRadius="full">
              {item.userStrikes}
            </Badge>
          </Flex>
        </Table.Cell>

        {/* Datos de Contribución Relacionada */}
        <Table.Cell p="0">
          <Flex h="80px" mx="4" align="center">
            {item.contributionId}
          </Flex>
        </Table.Cell>

        <Table.Cell p="0">
          <Flex h="80px" mx="4" align="center">
            <Badge fontWeight="medium" colorPalette={STATUS_CONTRIB_MAP[item.contributionStatus]}>
              {item.contributionStatus}
            </Badge>
          </Flex>
        </Table.Cell>

        <Table.Cell p="0">
          <Flex h="80px" mx="4" justify="center" align="center">
            <Link href={item.contributionUrl} target="_blank" rel="noopener noreferrer">
              Ir a drive <FaArrowTrendUp />
            </Link>
          </Flex>
        </Table.Cell>

        <Table.Cell p="0">
          <Flex h="80px" mx="4" justify="center" align="center">
            <Link onClick={() => navigate(`/contribution/${item.contributionId}`)} cursor="pointer">
              Ir a página <FaArrowTrendUp />
            </Link>
          </Flex>
        </Table.Cell>
      </Table.Row>
    ));
  }, [filteredReports, selection, truncate, getReportReasonLabel, getStrikeColor, navigate]);

  // --- Main Render ---
  return (
    <Flex mt="4" h="400px" w="100%" align="flex-start" justify="center" overflow="auto">
      {filteredReportsLoading ? (
        <BigSpinner />
      ) : filteredReportsError ? (
        <ErrorConexion />
      ) : (
        <Flex w="100%" maxW={{ base: "300px", md: "800px", lg: "100%" }}>
          <Table.Root variant="outline" fontSize="xs">
            <Table.Header>
              <Table.Row>
                <Table.ColumnHeader w="1%" />
                <Table.ColumnHeader w="1%">
                  <Tooltip content="ID Reporte">
                    <Text cursor="pointer">ID</Text>
                  </Tooltip>
                </Table.ColumnHeader>
                <Table.ColumnHeader w="1%">Estado R.</Table.ColumnHeader>
                <Table.ColumnHeader w="1%">Fecha</Table.ColumnHeader>
                <Table.ColumnHeader w="auto">Motivo</Table.ColumnHeader>
                <Table.ColumnHeader w="auto">Descripción</Table.ColumnHeader>
                <Table.ColumnHeader w="1%">
                  <Tooltip content="ID Reportero">
                    <Text cursor="pointer">R.ID</Text>
                  </Tooltip>
                </Table.ColumnHeader>
                <Table.ColumnHeader w="1%">
                  <Tooltip content="ID Reportado">
                    <Text cursor="pointer">U.ID</Text>
                  </Tooltip>
                </Table.ColumnHeader>
                <Table.ColumnHeader w="1%">
                  <Tooltip content="Strikes">
                    <Text cursor="pointer">U.S</Text>
                  </Tooltip>
                </Table.ColumnHeader>
                <Table.ColumnHeader w="1%">
                  <Tooltip content="ID Contribución">
                    <Text cursor="pointer">C.ID</Text>
                  </Tooltip>
                </Table.ColumnHeader>
                <Table.ColumnHeader w="1%">
                  <Tooltip content="Estado Contribución">
                    <Text cursor="pointer">Estado.C</Text>
                  </Tooltip>
                </Table.ColumnHeader>
                <Table.ColumnHeader w="10%">Drive</Table.ColumnHeader>
                <Table.ColumnHeader w="10%">Página</Table.ColumnHeader>
              </Table.Row>
            </Table.Header>
            <Table.Body>{rows}</Table.Body>
          </Table.Root>

          {/* ActionBar: Acciones Cruzadas (Contribución, Usuario, Reporte) */}
          <ActionBar.Root open={hasSelection}>
            <Portal>
              <ActionBar.Positioner>
                <ActionBar.Content>
                  <Flex direction={{ base: "column", md: "row" }} gap="4" align="center">
                    {/* Acciones sobre la Contribución */}
                    <Flex align="center" gap="2">
                      <Tooltip content="Gestión de Contribución">
                        <Text fontWeight="medium" cursor="pointer">
                          C:
                        </Text>
                      </Tooltip>
                      <Flex gap="1">
                        {selectedReport && (
                          <>
                            <DeleteContributionByAdminBtn id={selectedReport.contributionId} />
                            <UpdateStatusContributionBtn id={selectedReport.contributionId} status={validStatus} />
                          </>
                        )}
                      </Flex>
                    </Flex>

                    <Separator orientation={{ base: "horizontal", md: "vertical" }} h={{ base: "0", md: "10" }} />

                    {/* Acciones sobre el Usuario Reportado */}
                    <Flex align="center" gap="2">
                      <Tooltip content="Gestión de Usuario">
                        <Text fontWeight="medium" cursor="pointer">
                          U:
                        </Text>
                      </Tooltip>
                      <Flex gap="1">
                        {selectedReport && (
                          <>
                            <DeleteUserByAdmin id={selectedReport.userId} />
                            <AddUserStrikesBtn id={selectedReport.userId} />
                            <RemoveUserStrikesBtn id={selectedReport.userId} />
                          </>
                        )}
                      </Flex>
                    </Flex>

                    <Separator orientation={{ base: "horizontal", md: "vertical" }} h={{ base: "0", md: "10" }} />

                    {/* Acciones sobre el Reporte en sí */}
                    <Flex align="center" gap="2">
                      <Tooltip content="Estado del Reporte">
                        <Text fontWeight="medium" cursor="pointer">
                          R:
                        </Text>
                      </Tooltip>
                      {selectedReport && (
                        <UpdateStatusReportBtn id={selectedReport.id} status={selectedReport.status} />
                      )}
                    </Flex>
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

export default ReportTable;
