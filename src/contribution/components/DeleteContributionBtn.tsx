import { useEffect, useCallback } from "react";
import { Button, Text, Dialog, CloseButton, Portal } from "@chakra-ui/react";

/** UI Components & Feedback */
import { toaster } from "../../components/ui/toaster";
import SmallSpinner from "../../components/SmallSpinner";

/** Logic Hooks */
import { useContribution } from "../store/useContribution";

/**
 * DeleteContributionBtn Component
 * Gestiona el proceso de eliminación definitiva de una contribución específica.
 * Implementa un flujo de confirmación modal y sincroniza el estado global
 * tras la finalización de la operación asíncrona.
 */
export default function DeleteContributionBtn({ id }: { id: number }) {
  // --- Store Subscriptions ---
  const {
    fetchUserContributions,
    fetchDeleteContribution,
    resetUserContributionsState,
    resetDeleteContributionState,
    deleteContributionLoading,
    deleteContributionSuccess,
    deleteContributionError,
  } = useContribution();

  // --- Handlers ---

  /**
   * Ejecuta la petición de borrado al backend.
   * Se utiliza useCallback para estabilizar la referencia de la función.
   */
  const onSubmit = useCallback(async () => {
    await fetchDeleteContribution(id);
  }, [id, fetchDeleteContribution]);

  // --- Side Effects ---

  /**
   * Inicialización: Asegura que el estado de borrado esté limpio al montar el componente,
   * evitando que acciones previas afecten el comportamiento actual.
   */
  useEffect(() => {
    resetDeleteContributionState();
  }, [resetDeleteContributionState]);

  /**
   * Sincronización de respuesta:
   * Reacciona a los cambios en los estados de éxito o error del store de contribuciones.
   */
  useEffect(() => {
    if (deleteContributionSuccess) {
      toaster.create({
        title: "Contribución eliminada correctamente",
        type: "success",
      });

      // Refresca la lista de contribuciones del usuario y limpia el estado de la acción
      resetUserContributionsState();
      fetchUserContributions();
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
    resetUserContributionsState,
    fetchUserContributions,
    resetDeleteContributionState,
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
              <Dialog.Title fontWeight="medium">Eliminar contribución</Dialog.Title>
            </Dialog.Header>

            <Dialog.Body>
              <Text>
                Atención: Esta acción es permanente y perderás los NexoPoints que recibiste por subirla. ¿Deseas
                continuar?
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
