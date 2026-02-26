import { useEffect, useState, useCallback } from "react";
import { Button, Dialog, Portal, Flex, RadioCard, CloseButton } from "@chakra-ui/react";

/** UI Components & Feedback */
import { toaster } from "../../components/ui/toaster";
import SmallSpinner from "../../components/SmallSpinner";

/** Logic Hooks */
import { useContribution } from "../store/useContribution";
import { useFilter } from "../../filter/store/useFilter";

/** Types & Definitions */
type ContributionStatus = "active" | "suspended" | "deleted";

interface Props {
  id: number;
  status?: ContributionStatus;
}

/**
 * UpdateStatusContributionBtn Component
 * Permite la gestión del ciclo de vida de una contribución (Activa, Suspendida o Eliminada).
 * Utiliza RadioCards para una selección táctil y visualmente clara de los estados.
 */
export default function UpdateStatusContributionBtn({ id, status }: Props) {
  // --- Store Subscriptions ---
  const {
    fetchUpdateStatusContribution,
    updateStatusContributionLoading,
    updateStatusContributionSuccess,
    updateStatusContributionError,
    resetUpdateStatusContributionState,
  } = useContribution();

  const { fetchFilteredAdminContributions, fetchFilteredReports } = useFilter();

  // --- Local State & Config ---
  const statusOptions: ContributionStatus[] = ["active", "suspended", "deleted"];
  const [selectedStatus, setSelectedStatus] = useState<ContributionStatus | undefined>(status);

  /**
   * Mapeo de colores estables según el estado.
   */
  const getColor = useCallback((s?: ContributionStatus) => {
    switch (s) {
      case "active":
        return "green";
      case "suspended":
        return "orange";
      case "deleted":
        return "red";
      default:
        return "gray";
    }
  }, []);

  // --- Side Effects ---

  /** Sincroniza el estado local si la prop de estado cambia externamente */
  useEffect(() => {
    if (status) setSelectedStatus(status);
  }, [status]);

  /** * Orquestador de Feedback.
   * Al éxito, refresca ambos datasets (Contribuciones y Reportes)
   * para mantener la consistencia en todo el dashboard.
   */
  useEffect(() => {
    if (updateStatusContributionSuccess) {
      toaster.create({
        title: "Estado actualizado correctamente",
        type: "success",
      });

      fetchFilteredAdminContributions();
      fetchFilteredReports();
      resetUpdateStatusContributionState();
    }

    if (updateStatusContributionError) {
      toaster.create({
        title: updateStatusContributionError,
        type: "error",
      });
      resetUpdateStatusContributionState();
    }
  }, [
    updateStatusContributionSuccess,
    updateStatusContributionError,
    resetUpdateStatusContributionState,
    fetchFilteredAdminContributions,
    fetchFilteredReports,
  ]);

  // --- Handlers ---

  const handleSubmit = useCallback(async () => {
    if (!selectedStatus) return;
    await fetchUpdateStatusContribution({ status: selectedStatus }, String(id));
  }, [id, selectedStatus, fetchUpdateStatusContribution]);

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
              <Dialog.Title fontWeight="medium">Editar estado</Dialog.Title>
            </Dialog.Header>

            <Dialog.Body>
              <Flex p="4" gap="4" justify="center" borderRadius="md" border="0.5px solid" borderColor="fg.subtle">
                <RadioCard.Root
                  value={selectedStatus}
                  onValueChange={(details) => setSelectedStatus(details.value as ContributionStatus)}>
                  <Flex gap="4" wrap="wrap" justify="center">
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
                disabled={updateStatusContributionLoading || selectedStatus === status}
                onClick={handleSubmit}>
                {updateStatusContributionLoading ? <SmallSpinner /> : "Guardar"}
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
