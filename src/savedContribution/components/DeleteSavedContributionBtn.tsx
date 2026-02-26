import { useEffect, useCallback } from "react";
import { Button, Spinner, Text, Dialog, CloseButton, Portal } from "@chakra-ui/react";

/** UI Components & Feedback */
import { toaster } from "../../components/ui/toaster";

/** Logic Hooks */
import { useSavedContribution } from "../store/useSavedContribution";

/**
 * DeleteSavedContributionBtn Component
 * Gestiona la eliminación de un registro de contribución guardada por el usuario.
 * Utiliza un diálogo de confirmación y sincroniza la lista global tras el borrado.
 */
export default function DeleteSavedContributionBtn({ id }: { id: number }) {
  // --- Store Subscriptions ---
  const {
    fetchUserSavedContributions,
    deleteSavedContribution,
    resetUserSavedContributionsState,
    resetDeleteSavedContributionState,
    deleteSavedContributionLoading,
    deleteSavedContributionSuccess,
    deleteSavedContributionError,
  } = useSavedContribution();

  // --- Handlers ---

  /**
   * Ejecuta la acción de borrado en el store.
   */
  const onSubmit = useCallback(async () => {
    await deleteSavedContribution(id);
  }, [id, deleteSavedContribution]);

  // --- Side Effects ---

  /**
   * Inicialización: Limpia estados residuales al montar el componente.
   */
  useEffect(() => {
    resetDeleteSavedContributionState();
  }, [resetDeleteSavedContributionState]);

  /**
   * Gestión de respuestas: Maneja las notificaciones de éxito y error,
   * y dispara la actualización de la lista principal de guardados.
   */
  useEffect(() => {
    if (deleteSavedContributionSuccess) {
      toaster.create({
        title: "Contribución eliminada correctamente",
        type: "success",
      });

      resetUserSavedContributionsState();
      fetchUserSavedContributions();
      resetDeleteSavedContributionState();
    }

    if (deleteSavedContributionError) {
      toaster.create({
        title: deleteSavedContributionError,
        type: "error",
      });

      resetDeleteSavedContributionState();
    }
  }, [
    deleteSavedContributionSuccess,
    deleteSavedContributionError,
    resetUserSavedContributionsState,
    fetchUserSavedContributions,
    resetDeleteSavedContributionState,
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
              <Dialog.Title fontWeight="medium">Eliminar contribución guardada</Dialog.Title>
            </Dialog.Header>

            <Dialog.Body>
              <Text>Estás por eliminar esta contribución de tus guardados. ¿Deseas continuar?</Text>
            </Dialog.Body>

            <Dialog.Footer>
              <Button
                colorPalette="blue"
                size={{ base: "sm", md: "md" }}
                onClick={onSubmit}
                disabled={deleteSavedContributionLoading}>
                {deleteSavedContributionLoading ? <Spinner size="sm" /> : "Eliminar"}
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
