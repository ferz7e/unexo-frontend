import { useEffect, useCallback } from "react";
import { Button, Text, Dialog, CloseButton, Portal } from "@chakra-ui/react";

/** UI Components & Feedback */
import { toaster } from "../../components/ui/toaster";
import SmallSpinner from "../../components/SmallSpinner";

/** Logic Hooks */
import { useContribution } from "../store/useContribution";
import { useFilter } from "../../filter/store/useFilter";

/**
 * DeleteContributionByAdminBtn Component
 * Acción de moderación de alto nivel para la eliminación definitiva de aportes.
 * Sincroniza la actualización de las tablas de administración y reportes
 * tras una eliminación exitosa para mantener la integridad de la UI.
 */
export default function DeleteContributionByAdminBtn({ id }: { id: number }) {
  // --- Store Subscriptions: Contribution Logic ---
  const {
    fetchDeleteContribution,
    resetDeleteContributionState,
    deleteContributionLoading,
    deleteContributionSuccess,
    deleteContributionError,
  } = useContribution();

  // --- Store Subscriptions: Global Filters Data ---
  const { fetchFilteredAdminContributions, fetchFilteredReports } = useFilter();

  // --- Side Effects ---

  /**
   * Limpieza de seguridad al montar el componente para evitar
   * estados residuales de acciones previas.
   */
  useEffect(() => {
    resetDeleteContributionState();
  }, [resetDeleteContributionState]);

  /**
   * Orquestador de Feedback y Sincronización.
   * Al confirmar la eliminación, notifica al admin y refresca los datasets
   * afectados (Contribuciones y Reportes).
   */
  useEffect(() => {
    if (deleteContributionSuccess) {
      toaster.create({
        title: "Contribución eliminada correctamente",
        type: "success",
      });

      // Sincronización de tablas afectadas
      fetchFilteredAdminContributions();
      fetchFilteredReports();

      resetDeleteContributionState();
    }

    if (deleteContributionError) {
      toaster.create({
        title: deleteContributionError,
        type: "error",
      });
      resetDeleteContributionState();
    }
  }, [
    deleteContributionSuccess,
    deleteContributionError,
    resetDeleteContributionState,
    fetchFilteredAdminContributions,
    fetchFilteredReports,
  ]);

  // --- Handlers ---

  const onSubmit = useCallback(async () => {
    await fetchDeleteContribution(id);
  }, [id, fetchDeleteContribution]);

  // --- Render ---
  return (
    <Dialog.Root placement="center">
      <Dialog.Trigger asChild>
        <Button variant="subtle">Eliminar</Button>
      </Dialog.Trigger>

      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content>
            <Dialog.Header>
              <Dialog.Title fontWeight="medium">Eliminar contribución</Dialog.Title>
            </Dialog.Header>

            <Dialog.Body>
              <Text>
                Atención: Esta acción es permanente y el usuario no será notificado de que su contribución fue
                eliminada. ¿Deseás continuar?
              </Text>
            </Dialog.Body>

            <Dialog.Footer>
              <Button
                colorPalette="blue"
                size={{ base: "sm", md: "md" }}
                onClick={onSubmit}
                disabled={deleteContributionLoading}>
                {deleteContributionLoading ? <SmallSpinner /> : "Eliminar"}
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
