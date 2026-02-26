import { useEffect, useCallback } from "react";
import { Button, Dialog, Portal, Text, Icon, CloseButton } from "@chakra-ui/react";

/** UI Components & Feedback */
import { toaster } from "../../components/ui/toaster";
import SmallSpinner from "../../components/SmallSpinner";

/** Logic Hooks */
import { useUser } from "../store/useUser";
import { useFilter } from "../../filter/store/useFilter";

/** Icons */
import { IoAddCircle } from "react-icons/io5";

/**
 * AddUserStrikesBtn Component
 * Incrementa el contador de advertencias (strikes) de un usuario.
 * Incluye una advertencia sobre la política de baneo automático al tercer strike.
 * Actualiza globalmente las tablas de usuarios y reportes tras el éxito.
 */
export default function AddUserStrikesBtn({ id }: { id: number }) {
  // --- Store Subscriptions: User Actions ---
  const { resetAddStrikeState, fetchAddStrike, addStrikeLoading, addStrikeSuccess, addStrikeError } = useUser();

  // --- Store Subscriptions: Global Filters ---
  const { fetchFilteredAdminUsers, fetchFilteredReports } = useFilter();

  // --- Side Effects ---

  /**
   * Limpieza preventiva del estado al montar el componente.
   */
  useEffect(() => {
    resetAddStrikeState();
  }, [resetAddStrikeState]);

  /**
   * Orquestador de Feedback y Sincronización.
   * Maneja la notificación de éxito y refresca los datos dependientes
   * en las tablas de administración y reportes.
   */
  useEffect(() => {
    if (addStrikeSuccess) {
      toaster.create({
        title: "Strike asignado correctamente",
        type: "success",
      });

      fetchFilteredAdminUsers();
      fetchFilteredReports();
      resetAddStrikeState();
    }

    if (addStrikeError) {
      toaster.create({
        title: addStrikeError,
        type: "error",
      });
      resetAddStrikeState();
    }
  }, [addStrikeSuccess, addStrikeError, resetAddStrikeState, fetchFilteredAdminUsers, fetchFilteredReports]);

  // --- Handlers ---

  const handleSubmit = useCallback(async () => {
    await fetchAddStrike(id);
  }, [id, fetchAddStrike]);

  // --- Render ---
  return (
    <Dialog.Root placement="center">
      <Dialog.Trigger asChild>
        <Button size="xs" variant="subtle">
          <Icon>
            <IoAddCircle />
          </Icon>
        </Button>
      </Dialog.Trigger>

      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content>
            <Dialog.Header>
              <Dialog.Title fontWeight="medium">Agregar strikes</Dialog.Title>
            </Dialog.Header>

            <Dialog.Body>
              <Text>
                ¿Confirmás que querés asignar un strike a este usuario? Recordá que, al alcanzar los 3 strikes, el
                sistema eliminará la cuenta de forma automática.
              </Text>
            </Dialog.Body>

            <Dialog.Footer>
              <Button
                colorPalette="blue"
                size={{ base: "sm", md: "md" }}
                disabled={addStrikeLoading}
                onClick={handleSubmit}>
                {addStrikeLoading ? <SmallSpinner /> : "Agregar"}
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
