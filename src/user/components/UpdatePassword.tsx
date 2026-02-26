import { useEffect } from "react";

import { Button, Input, Box, Dialog, CloseButton, Portal, Stack, Field, IconButton } from "@chakra-ui/react";
import { toaster } from "../../components/ui/toaster";
import { ToggleTip } from "../../components/ui/toggle-tip";

import { useUser } from "../store/useUser";
import { useForm } from "react-hook-form";

import SmallSpinner from "../../components/SmallSpinner";

import { LuInfo } from "react-icons/lu";

/* =========================
  TYPES
  ========================= */
type UpdatePasswordInputs = {
  newPassword: string;
  confirmPassword: string;
};

export default function UpdatePassword() {
  /* =========================
  FORM
  ========================= */
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
  } = useForm<UpdatePasswordInputs>({
    mode: "onBlur",
    defaultValues: {
      newPassword: "",
      confirmPassword: "",
    },
  });
  const passwordValue = watch("newPassword");

  /* =========================
  DESESTRUCTURAR STORE
  ========================= */
  const {
    resetUpdatePasswordState,
    fetchUpdatePassword,
    updatePasswordLoading,
    updatePasswordSuccess,
    updatePasswordError,
  } = useUser();

  /* =========================
  AL CARGAR EL COMPONENTE
  ========================= */
  useEffect(() => {
    resetUpdatePasswordState();
  }, [resetUpdatePasswordState]);

  /* =========================
  SUCCESS AND ERROR
  ========================= */
  useEffect(() => {
    if (updatePasswordSuccess) {
      toaster.create({
        title: "Contraseña se cambio correctamente.",
        type: "success",
        duration: 4000,
      });
      reset();
      resetUpdatePasswordState();
    }
    if (updatePasswordError) {
      toaster.create({
        title: updatePasswordError,
        type: "error",
        duration: 4000,
      });
      resetUpdatePasswordState();
    }
  }, [updatePasswordSuccess, updatePasswordError, reset, resetUpdatePasswordState]);

  /* =========================
  SUBMIT
  ========================= */
  const onSubmit = async (data: UpdatePasswordInputs) => {
    await fetchUpdatePassword(data);
  };

  return (
    <Dialog.Root placement="center">
      <Dialog.Trigger asChild>
        <Button variant="subtle">Cambiar contraseña</Button>
      </Dialog.Trigger>

      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content>
            <Dialog.Header>
              <Dialog.Title>Cambiar contraseña</Dialog.Title>
            </Dialog.Header>

            {/* FORM */}
            <Dialog.Body>
              <Stack
                as="form"
                id="update-password-form"
                w="100%"
                gap="4"
                align="center"
                onSubmit={handleSubmit(onSubmit)}>
                {/* Contraseña */}
                <Field.Root position="relative" w="100%">
                  <Field.Label>
                    Nueva Contraseña
                    {errors.newPassword?.message && (
                      <Box position="relative">
                        <ToggleTip content={errors.newPassword.message}>
                          <IconButton variant="ghost" color="red.500" size="2xs" borderRadius="full">
                            <LuInfo />
                          </IconButton>
                        </ToggleTip>
                      </Box>
                    )}
                  </Field.Label>

                  <Input
                    placeholder="Contraseña"
                    type="password"
                    {...register("newPassword", {
                      required: "La contraseña es requerida",
                      minLength: { value: 8, message: "Mínimo 8 caracteres" },
                      validate: (value) => {
                        if (!/[A-Z]/.test(value)) return "Debe contener al menos una letra mayúscula";
                        if (!/[a-z]/.test(value)) return "Debe contener al menos una letra minúscula";
                        if (!/[0-9]/.test(value)) return "Debe contener al menos un número";
                        if (!/[@$!%*?&#._-]/.test(value)) return "Debe contener al menos un carácter especial";
                        return true;
                      },
                    })}
                  />
                </Field.Root>

                {/* Confirmar Contraseña */}
                <Field.Root position="relative" w="100%">
                  <Field.Label>
                    Confirmar Contraseña
                    {errors.confirmPassword?.message && (
                      <Box position="relative">
                        <ToggleTip content={errors.confirmPassword.message}>
                          <IconButton variant="ghost" color="red.500" size="2xs" borderRadius="full">
                            <LuInfo />
                          </IconButton>
                        </ToggleTip>
                      </Box>
                    )}
                  </Field.Label>

                  <Input
                    placeholder="Confirmar Contraseña"
                    type="password"
                    {...register("confirmPassword", {
                      required: "Debe confirmar la contraseña",
                      validate: (value) => (value !== passwordValue ? "Las contraseñas no coinciden" : true),
                    })}
                  />
                </Field.Root>
              </Stack>
            </Dialog.Body>

            <Dialog.Footer>
              <Button type="submit" form="update-password-form" variant="subtle" disabled={updatePasswordLoading}>
                {updatePasswordLoading ? <SmallSpinner /> : "Guardar"}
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
