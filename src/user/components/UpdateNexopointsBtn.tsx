import { useEffect, useState, useCallback } from "react";
import { Button, Dialog, Portal, Input, Icon, CloseButton } from "@chakra-ui/react";

/** UI Components & Feedback */
import { toaster } from "../../components/ui/toaster";
import SmallSpinner from "../../components/SmallSpinner";

/** Logic Hooks */
import { useUser } from "../store/useUser";
import { useFilter } from "../../filter/store/useFilter";

/** Icons */
import { FaMoneyBill } from "react-icons/fa";

/**
 * UpdateNexopointsBtn Component
 * Permite la modificación manual del balance de "Nexopoints" de un usuario.
 * Utilizado por la administración para ajustes de cuenta, premios o correcciones.
 * Sincroniza la tabla de usuarios global tras una actualización exitosa.
 */
export default function UpdateNexopointsBtn({ id, points }: { id: number; points: number }) {
  // --- Local State ---
  const [newPoints, setNewPoints] = useState(points);

  // --- Store Subscriptions ---
  const {
    resetUpdateNexopointsState,
    fetchUpdateNexopoints,
    updateNexopointsLoading,
    updateNexopointsSuccess,
    updateNexopointsError,
  } = useUser();

  const { fetchFilteredAdminUsers } = useFilter();

  // --- Side Effects ---

  /** * Sincroniza el estado local si el valor de points cambia externamente
   * y limpia estados residuales al montar.
   */
  useEffect(() => {
    setNewPoints(points);
    resetUpdateNexopointsState();
  }, [points, resetUpdateNexopointsState]);

  /**
   * Orquestador de Feedback.
   * Notifica el éxito de la operación y refresca los datos filtrados
   * para reflejar el nuevo balance en la UI principal.
   */
  useEffect(() => {
    if (updateNexopointsSuccess) {
      toaster.create({
        title: "Nexopoints actualizados correctamente",
        type: "success",
      });
      resetUpdateNexopointsState();
      fetchFilteredAdminUsers();
    }

    if (updateNexopointsError) {
      toaster.create({
        title: updateNexopointsError,
        type: "error",
      });
      resetUpdateNexopointsState();
    }
  }, [updateNexopointsSuccess, updateNexopointsError, resetUpdateNexopointsState, fetchFilteredAdminUsers]);

  // --- Handlers ---

  const handleSubmit = useCallback(async () => {
    await fetchUpdateNexopoints(id, newPoints);
  }, [id, newPoints, fetchUpdateNexopoints]);

  // --- Render ---
  return (
    <Dialog.Root placement="center">
      <Dialog.Trigger asChild>
        <Button size="xs" variant="subtle">
          <Icon>
            <FaMoneyBill />
          </Icon>
        </Button>
      </Dialog.Trigger>

      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content>
            <Dialog.Header>
              <Dialog.Title fontWeight="medium">Editar balance de Nexopoints</Dialog.Title>
            </Dialog.Header>

            <Dialog.Body>
              <Input
                w={{ base: "100%", md: "120px" }}
                placeholder="Cantidad"
                size="sm"
                type="number"
                value={newPoints}
                onChange={(e) => setNewPoints(Number(e.target.value) || 0)}
              />
            </Dialog.Body>

            <Dialog.Footer>
              <Button
                colorPalette="blue"
                size={{ base: "sm", md: "md" }}
                disabled={updateNexopointsLoading || newPoints === points}
                onClick={handleSubmit}>
                {updateNexopointsLoading ? <SmallSpinner /> : "Actualizar"}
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
