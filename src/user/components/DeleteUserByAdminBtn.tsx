import { useEffect, useCallback } from "react";
import { Button, Text, Dialog, CloseButton, Portal, Icon } from "@chakra-ui/react";

/** UI Components & Feedback */
import { toaster } from "../../components/ui/toaster";
import SmallSpinner from "../../components/SmallSpinner";

/** Logic Hooks */
import { useUser } from "../store/useUser";
import { useFilter } from "../../filter/store/useFilter";

/** Icons */
import { MdDelete } from "react-icons/md";

/**
 * DeleteUserByAdminBtn Component
 * Ejecuta la eliminación definitiva (borrado físico) de un usuario.
 * Tras el éxito, sincroniza las tablas de administración de usuarios y
 * la de reportes para reflejar la desaparición de la entidad en el sistema.
 */
export default function DeleteUserByAdminBtn({ id }: { id: number }) {
  // --- Store Subscriptions: User Management ---
  const {
    resetDeleteUserByAdminState,
    fetchDeleteUserByAdmin,
    deleteUserByAdminLoading,
    deleteUserByAdminSuccess,
    deleteUserByAdminError,
  } = useUser();

  // --- Store Subscriptions: Filters Sync ---
  const { fetchFilteredAdminUsers, fetchFilteredReports } = useFilter();

  // --- Side Effects ---

  /**
   * Limpieza de estado al montar para asegurar un flujo de acción limpio.
   */
  useEffect(() => {
    resetDeleteUserByAdminState();
  }, [resetDeleteUserByAdminState]);

  /**
   * Orquestador de resultados de red.
   * Maneja el éxito con actualización de tablas globales y el error con feedback visual.
   */
  useEffect(() => {
    if (deleteUserByAdminSuccess) {
      toaster.create({
        title: "Usuario eliminado correctamente",
        type: "success",
      });

      fetchFilteredAdminUsers();
      fetchFilteredReports();
      resetDeleteUserByAdminState();
    }

    if (deleteUserByAdminError) {
      toaster.create({
        title: deleteUserByAdminError,
        type: "error",
      });
      resetDeleteUserByAdminState();
    }
  }, [
    deleteUserByAdminSuccess,
    deleteUserByAdminError,
    resetDeleteUserByAdminState,
    fetchFilteredAdminUsers,
    fetchFilteredReports,
  ]);

  // --- Handlers ---

  const onSubmit = useCallback(async () => {
    await fetchDeleteUserByAdmin(id);
  }, [id, fetchDeleteUserByAdmin]);

  // --- Render ---
  return (
    <Dialog.Root placement="center">
      <Dialog.Trigger asChild>
        <Button size="xs" variant="subtle">
          <Icon>
            <MdDelete />
          </Icon>
        </Button>
      </Dialog.Trigger>

      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content>
            <Dialog.Header>
              <Dialog.Title fontWeight="medium">Eliminar usuario</Dialog.Title>
            </Dialog.Header>

            <Dialog.Body>
              <Text>
                Atención: Esta acción es permanente. Se realizará un borrado físico en la base de datos y el usuario
                será eliminado de forma definitiva. ¿Deseás continuar?
              </Text>
            </Dialog.Body>

            <Dialog.Footer>
              <Button
                colorPalette="blue"
                size={{ base: "sm", md: "md" }}
                onClick={onSubmit}
                disabled={deleteUserByAdminLoading}>
                {deleteUserByAdminLoading ? <SmallSpinner /> : "Eliminar"}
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
