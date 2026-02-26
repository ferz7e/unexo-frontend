import { useEffect } from "react";

import { Button, Text, Dialog, CloseButton, Portal } from "@chakra-ui/react";
import { toaster } from "../../components/ui/toaster";

import { useAuth } from "../../auth/stores/useAuth";
import { useNavigate } from "react-router-dom";
import { useUser } from "../store/useUser";

import SmallSpinner from "../../components/SmallSpinner";

export default function DeleteAccount() {
  /* =========================
  VARIABLES
  ========================= */
  const navigate = useNavigate();

  /* =========================
  DESESTRUCTURAR STORE
  ========================= */
  const { fetchDeleteAccount, deleteAccountLoading, deleteAccountSuccess, deleteAccountError } = useUser();
  const { logout, resetGeneralState } = useAuth();

  /* =========================
  SUCCESS AND ERROR
  ========================= */
  useEffect(() => {
    const handleDelete = async () => {
      if (deleteAccountSuccess) {
        toaster.create({
          title: "Cuenta eliminada correctamente",
          type: "success",
        });
        await logout();
        navigate("/");
        resetGeneralState();
      }

      if (deleteAccountError) {
        toaster.create({
          title: deleteAccountError,
          type: "error",
        });
        resetGeneralState();
      }
    };

    handleDelete();
  }, [deleteAccountError, deleteAccountSuccess, logout, navigate, resetGeneralState]);

  /* =========================
  SUBMIT
  ========================= */
  const onSubmit = async () => {
    await fetchDeleteAccount();
  };

  return (
    <Dialog.Root placement="center">
      <Dialog.Trigger asChild>
        <Button variant="subtle" color="red.600">
          Eliminar cuenta
        </Button>
      </Dialog.Trigger>

      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content>
            <Dialog.Header>
              <Dialog.Title>Borrar cuenta</Dialog.Title>
            </Dialog.Header>

            <Dialog.Body>
              <Text>
                Atención: Esta acción es permanente y se perderán todos los nexopoints y contribuciones asociadas.
                ¿Deseás continuar?
              </Text>
            </Dialog.Body>

            <Dialog.Footer>
              <Button colorPalette="red" onClick={onSubmit}>
                {deleteAccountLoading ? <SmallSpinner /> : "Eliminar"}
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
