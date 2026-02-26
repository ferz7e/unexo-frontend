import { useEffect, useCallback } from "react";
import { Button, Dialog, Portal, Text, Icon, CloseButton } from "@chakra-ui/react";

/** UI Components & Feedback */
import { toaster } from "../../components/ui/toaster";
import SmallSpinner from "../../components/SmallSpinner";

/** Logic Hooks */
import { useUser } from "../store/useUser";
import { useFilter } from "../../filter/store/useFilter";

/** Icons */
import { IoRemoveCircleSharp } from "react-icons/io5";

/**
 * RemoveUserStrikesBtn Component
 * Permite la reducción del contador de sanciones (strikes) de un usuario.
 * Esta acción es vital para la moderación manual cuando un usuario apela
 * exitosamente o se determina que una sanción fue injusta.
 */
export default function RemoveUserStrikesBtn({ id }: { id: number }) {
  // --- Store Subscriptions: User Actions ---
  const { resetRemoveStrikeState, fetchRemoveStrike, removeStrikeLoading, removeStrikeSuccess, removeStrikeError } =
    useUser();

  // --- Store Subscriptions: Global Filters ---
  const { fetchFilteredAdminUsers, fetchFilteredReports } = useFilter();

  // --- Side Effects ---

  /**
   * Limpieza de estado al montar el componente para evitar
   * disparos accidentales basados en acciones previas.
   */
  useEffect(() => {
    resetRemoveStrikeState();
  }, [resetRemoveStrikeState]);

  /**
   * Manejo de Feedback Post-Acción.
   * Actualiza las tablas de administración y reportes para reflejar
   * el nuevo conteo de sanciones del usuario.
   */
  useEffect(() => {
    if (removeStrikeSuccess) {
      toaster.create({
        title: "Strike removido correctamente",
        type: "success",
      });

      fetchFilteredAdminUsers();
      fetchFilteredReports();
      resetRemoveStrikeState();
    }

    if (removeStrikeError) {
      toaster.create({
        title: removeStrikeError,
        type: "error",
      });
      resetRemoveStrikeState();
    }
  }, [removeStrikeSuccess, removeStrikeError, resetRemoveStrikeState, fetchFilteredAdminUsers, fetchFilteredReports]);

  // --- Handlers ---

  const handleSubmit = useCallback(async () => {
    await fetchRemoveStrike(id);
  }, [id, fetchRemoveStrike]);

  // --- Render ---
  return (
    <Dialog.Root placement="center">
      <Dialog.Trigger asChild>
        <Button size="xs" variant="subtle">
          <Icon>
            <IoRemoveCircleSharp />
          </Icon>
        </Button>
      </Dialog.Trigger>

      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content>
            <Dialog.Header>
              <Dialog.Title fontWeight="medium">Remover strikes</Dialog.Title>
            </Dialog.Header>

            <Dialog.Body>
              <Text>¿Confirmás que querés remover un strike a este usuario?</Text>
            </Dialog.Body>

            <Dialog.Footer>
              <Button
                colorPalette="blue"
                size={{ base: "sm", md: "md" }}
                disabled={removeStrikeLoading}
                onClick={handleSubmit}>
                {removeStrikeLoading ? <SmallSpinner /> : "Remover"}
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
