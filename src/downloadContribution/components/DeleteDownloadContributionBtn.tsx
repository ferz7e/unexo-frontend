import { useEffect, useCallback } from "react";
import { Button, Spinner, Text, Dialog, CloseButton, Portal } from "@chakra-ui/react";

/** UI Components & Feedback */
import { toaster } from "../../components/ui/toaster";

/** Logic Hooks */
import { useDownloadContribution } from "../store/useDownloadContribution";

/**
 * DeleteDownloadContributionBtn Component
 * Gestiona la eliminación de un registro del historial de descargas del usuario.
 * Proporciona una confirmación modal y orquesta la actualización del estado global
 * tras completar la operación de borrado.
 */
export default function DeleteDownloadContributionBtn({ id }: { id: number }) {
  // --- Store Subscriptions ---
  const {
    fetchDownloadedContributions,
    deleteDownloadedContribution,
    resetDownloadedContributionsState,
    resetDeleteDownloadedContributionState,
    deleteDownloadedContributionLoading,
    deleteDownloadedContributionSuccess,
    deleteDownloadedContributionError,
  } = useDownloadContribution();

  // --- Handlers ---

  /**
   * Ejecuta la solicitud de borrado de la descarga.
   */
  const onSubmit = useCallback(async () => {
    await deleteDownloadedContribution(id);
  }, [id, deleteDownloadedContribution]);

  // --- Side Effects ---

  /**
   * Inicialización: Limpia estados de acciones previas al montar el componente.
   */
  useEffect(() => {
    resetDeleteDownloadedContributionState();
  }, [resetDeleteDownloadedContributionState]);

  /**
   * Sincronización de resultados:
   * Procesa la respuesta del servidor notificando mediante toasts y
   * refrescando la lista de descargas en caso de éxito.
   */
  useEffect(() => {
    if (deleteDownloadedContributionSuccess) {
      toaster.create({
        title: "Contribución eliminada correctamente",
        type: "success",
      });

      resetDownloadedContributionsState();
      fetchDownloadedContributions();
      resetDeleteDownloadedContributionState();
    }

    if (deleteDownloadedContributionError) {
      toaster.create({
        title: deleteDownloadedContributionError,
        type: "error",
      });

      resetDeleteDownloadedContributionState();
    }
  }, [
    deleteDownloadedContributionSuccess,
    deleteDownloadedContributionError,
    resetDownloadedContributionsState,
    fetchDownloadedContributions,
    resetDeleteDownloadedContributionState,
  ]);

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
              <Dialog.Title fontWeight="medium">Eliminar descarga</Dialog.Title>
            </Dialog.Header>

            <Dialog.Body>
              <Text>
                Estás por eliminar esta descarga. Perderás el enlace y deberás volver a descargarla. ¿Deseas continuar?
              </Text>
            </Dialog.Body>

            <Dialog.Footer>
              <Button
                colorPalette="blue"
                size={{ base: "sm", md: "md" }}
                onClick={onSubmit}
                disabled={deleteDownloadedContributionLoading}>
                {deleteDownloadedContributionLoading ? <Spinner size="sm" /> : "Eliminar"}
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
