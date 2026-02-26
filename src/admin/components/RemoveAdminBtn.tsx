import { useEffect, useCallback } from "react";
import { useForm } from "react-hook-form";
import { Button, Dialog, CloseButton, Portal, Field, Box, IconButton, Input, Icon } from "@chakra-ui/react";

/** UI Components & Feedback */
import { ToggleTip } from "../../components/ui/toggle-tip";
import { toaster } from "../../components/ui/toaster";
import SmallSpinner from "../../components/SmallSpinner";

/** Logic Hooks */
import { useUser } from "../../user/store/useUser";
import { useAdmin } from "../store/useAdmin";

/** Icons */
import { IoRemoveCircleSharp } from "react-icons/io5";
import { LuInfo } from "react-icons/lu";

/** Types */
interface UpdateRoleInput {
  email: string;
}

/**
 * RemoveAdminBtn Component
 * Revoca el rango de Administrador de un usuario mediante su email.
 * Al completar la acción, refresca la lista global de administradores
 * para garantizar la integridad visual del staff en el panel.
 */
export default function RemoveAdminBtn() {
  // --- Form Configuration ---
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<UpdateRoleInput>({
    mode: "onBlur",
    defaultValues: { email: "" },
  });

  // --- Store Subscriptions ---
  const {
    patchRemoveAdminRole,
    resetRemoveAdminRoleState,
    removeAdminRoleLoading,
    removeAdminRoleError,
    removeAdminRoleSuccess,
  } = useUser();

  const { getAdmins } = useAdmin();

  // --- Side Effects ---

  /**
   * Inicialización: Limpia estados residuales del store y el formulario
   * cada vez que el componente se monta.
   */
  useEffect(() => {
    resetRemoveAdminRoleState();
    reset();
  }, [resetRemoveAdminRoleState, reset]);

  /**
   * Orquestador de Feedback y Sincronización.
   * Tras una revocación exitosa, se actualiza el dataset de administradores
   * y se reinicia el input.
   */
  useEffect(() => {
    if (removeAdminRoleSuccess) {
      toaster.create({
        title: "Permisos de administrador revocados",
        type: "success",
      });
      getAdmins();
      resetRemoveAdminRoleState();
      reset();
    }

    if (removeAdminRoleError) {
      toaster.create({
        title: removeAdminRoleError,
        type: "error",
      });
      resetRemoveAdminRoleState();
    }
  }, [removeAdminRoleSuccess, removeAdminRoleError, resetRemoveAdminRoleState, getAdmins, reset]);

  // --- Handlers ---

  const onSubmit = useCallback(
    async (data: UpdateRoleInput) => {
      await patchRemoveAdminRole(data.email);
    },
    [patchRemoveAdminRole],
  );

  // --- Render ---
  return (
    <Dialog.Root placement="center">
      <Dialog.Trigger asChild>
        <Button size="sm" variant="subtle" disabled={removeAdminRoleLoading}>
          {removeAdminRoleLoading ? (
            <SmallSpinner />
          ) : (
            <Icon>
              <IoRemoveCircleSharp />
            </Icon>
          )}
        </Button>
      </Dialog.Trigger>

      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content>
            <Dialog.Header>
              <Dialog.Title fontWeight="medium">Quitar permiso como administrador</Dialog.Title>
            </Dialog.Header>

            <Dialog.Body>
              <Field.Root position="relative" w="100%">
                <Field.Label>
                  Email{" "}
                  {errors.email?.message && (
                    <Box position="relative" display="inline-block" ml="1">
                      <ToggleTip content={String(errors.email.message)}>
                        <IconButton
                          aria-label="Error email"
                          variant="ghost"
                          color="red.500"
                          size="xs"
                          borderRadius="full">
                          <LuInfo />
                        </IconButton>
                      </ToggleTip>
                    </Box>
                  )}
                </Field.Label>

                <Input
                  placeholder="ejemplo@sistema.com"
                  type="email"
                  {...register("email", {
                    required: "El email es requerido",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "Formato de email inválido",
                    },
                  })}
                />
              </Field.Root>
            </Dialog.Body>

            <Dialog.Footer>
              <Button
                colorPalette="blue"
                size={{ base: "sm", md: "md" }}
                onClick={handleSubmit(onSubmit)}
                disabled={removeAdminRoleLoading}>
                {removeAdminRoleLoading ? <SmallSpinner /> : "Remover"}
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
