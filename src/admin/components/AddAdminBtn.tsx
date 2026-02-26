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
import { IoAddCircle } from "react-icons/io5";
import { LuInfo } from "react-icons/lu";

/** Types */
interface UpdateRoleInput {
  email: string;
}

/**
 * AddAdminBtn Component
 * Permite elevar el rango de un usuario existente a Administrador mediante su email.
 * Tras la operación, sincroniza la lista global de administradores para reflejar
 * los cambios en la jerarquía del staff.
 */
export default function AddAdminBtn() {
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
  const { patchAddAdminRole, resetAddAdminRoleState, addAdminRoleLoading, addAdminRoleError, addAdminRoleSuccess } =
    useUser();

  const { getAdmins } = useAdmin();

  // --- Side Effects ---

  /**
   * Limpieza inicial al montar para evitar estados residuales
   * y asegurar que el formulario inicie vacío.
   */
  useEffect(() => {
    resetAddAdminRoleState();
    reset();
  }, [resetAddAdminRoleState, reset]);

  /**
   * Orquestador de Feedback y Sincronización.
   * Si la asignación es exitosa, refresca la tabla de administradores
   * y limpia los campos de entrada.
   */
  useEffect(() => {
    if (addAdminRoleSuccess) {
      toaster.create({
        title: "Permisos de administrador otorgados correctamente",
        type: "success",
      });
      getAdmins();
      resetAddAdminRoleState();
      reset();
    }

    if (addAdminRoleError) {
      toaster.create({
        title: addAdminRoleError,
        type: "error",
      });
      resetAddAdminRoleState();
    }
  }, [addAdminRoleSuccess, addAdminRoleError, resetAddAdminRoleState, getAdmins, reset]);

  // --- Handlers ---

  const onSubmit = useCallback(
    async (data: UpdateRoleInput) => {
      await patchAddAdminRole(data.email);
    },
    [patchAddAdminRole],
  );

  // --- Render ---
  return (
    <Dialog.Root placement="center">
      <Dialog.Trigger asChild>
        <Button variant="subtle" size="sm" disabled={addAdminRoleLoading}>
          {addAdminRoleLoading ? (
            <SmallSpinner />
          ) : (
            <Icon>
              <IoAddCircle />
            </Icon>
          )}
        </Button>
      </Dialog.Trigger>

      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content>
            <Dialog.Header>
              <Dialog.Title fontWeight="medium">Otorgar permiso de administrador</Dialog.Title>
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
                  placeholder="usuario@sistema.com"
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
                disabled={addAdminRoleLoading}>
                {addAdminRoleLoading ? <SmallSpinner /> : "Asignar"}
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
