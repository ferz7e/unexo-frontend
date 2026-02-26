import { useEffect, useState, useCallback } from "react";
import { Button, Dialog, Portal, Flex, RadioCard, CloseButton } from "@chakra-ui/react";

/** UI Components & Feedback */
import { toaster } from "../../components/ui/toaster";
import SmallSpinner from "../../components/SmallSpinner";

/** Logic Hooks */
import { useReport } from "../store/useReport";
import { useFilter } from "../../filter/store/useFilter";

/** Types & Definitions */
type UpdateStatusReport = "pending" | "reviewing" | "resolved";

interface Props {
  id: number;
  status?: UpdateStatusReport;
}

/**
 * UpdateStatusReportBtn Component
 * Gestiona el flujo de trabajo de los reportes del sistema.
 * Permite a los moderadores transicionar entre estados de auditoría:
 * Pendiente, En Revisión o Resuelto.
 */
export default function UpdateStatusReportBtn({ id, status }: Props) {
  // --- Store Subscriptions ---
  const {
    fetchUpdateStatusReport,
    resetUpdateStatusReportState,
    updateStatusReportLoading,
    updateStatusReportSuccess,
    updateStatusReportError,
  } = useReport();

  const { fetchFilteredReports } = useFilter();

  // --- Local State & Config ---
  const statusOptions: UpdateStatusReport[] = ["pending", "reviewing", "resolved"];
  const [selectedStatus, setSelectedStatus] = useState<UpdateStatusReport | undefined>(status);

  /**
   * Mapeo de identidad visual por estado.
   */
  const getColor = useCallback((s?: UpdateStatusReport) => {
    switch (s) {
      case "pending":
        return "gray";
      case "reviewing":
        return "orange";
      case "resolved":
        return "green";
      default:
        return "gray";
    }
  }, []);

  // --- Side Effects ---

  /** Sincroniza el estado local con las props del servidor */
  useEffect(() => {
    if (status) setSelectedStatus(status);
  }, [status]);

  /**
   * Orquestador de Feedback.
   * Tras la actualización, refresca la tabla de reportes para
   * reflejar el cambio en el Dashboard de moderación.
   */
  useEffect(() => {
    if (updateStatusReportSuccess) {
      toaster.create({
        title: "Estado del reporte actualizado",
        type: "success",
      });
      fetchFilteredReports();
      resetUpdateStatusReportState();
    }

    if (updateStatusReportError) {
      toaster.create({
        title: updateStatusReportError,
        type: "error",
      });
      resetUpdateStatusReportState();
    }
  }, [updateStatusReportSuccess, updateStatusReportError, fetchFilteredReports, resetUpdateStatusReportState]);

  // --- Handlers ---

  const handleSubmit = useCallback(async () => {
    if (!selectedStatus) return;
    await fetchUpdateStatusReport({ status: selectedStatus }, String(id));
  }, [id, selectedStatus, fetchUpdateStatusReport]);

  // --- Render ---
  return (
    <Dialog.Root placement="center">
      <Dialog.Trigger asChild>
        <Button variant="subtle">Estado</Button>
      </Dialog.Trigger>

      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content>
            <Dialog.Header>
              <Dialog.Title fontWeight="medium">Cambiar estado del reporte</Dialog.Title>
            </Dialog.Header>

            <Dialog.Body>
              <Flex p="4" gap="4" justify="center" borderRadius="md" border="1px solid" borderColor="border.subtle">
                <RadioCard.Root
                  value={selectedStatus}
                  onValueChange={(details) => setSelectedStatus(details.value as UpdateStatusReport)}>
                  <Flex gap="4">
                    {statusOptions.map((s) => (
                      <RadioCard.Item
                        key={s}
                        value={s}
                        colorPalette={selectedStatus === s ? getColor(s) : undefined}
                        bg="bg.panel"
                        cursor="pointer">
                        <RadioCard.ItemHiddenInput />
                        <RadioCard.ItemControl>
                          <RadioCard.ItemText textTransform="capitalize">{s}</RadioCard.ItemText>
                          <RadioCard.ItemIndicator />
                        </RadioCard.ItemControl>
                      </RadioCard.Item>
                    ))}
                  </Flex>
                </RadioCard.Root>
              </Flex>
            </Dialog.Body>

            <Dialog.Footer>
              <Button
                colorPalette="blue"
                size={{ base: "sm", md: "md" }}
                disabled={updateStatusReportLoading || selectedStatus === status}
                onClick={handleSubmit}>
                {updateStatusReportLoading ? <SmallSpinner /> : "Guardar"}
              </Button>
            </Dialog.Footer>

            <Dialog.CloseTrigger asChild>
              <CloseButton size="sm" />
            </Dialog.CloseTrigger>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  );
}
