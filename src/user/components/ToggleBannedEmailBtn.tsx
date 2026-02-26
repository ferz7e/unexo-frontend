import { useEffect, useCallback } from "react";
import { useForm } from "react-hook-form";
import { Button, Dialog, CloseButton, Portal, Field, Box, IconButton, Input, Flex } from "@chakra-ui/react";

/** UI Components & Feedback */
import { ToggleTip } from "../../components/ui/toggle-tip";
import { toaster } from "../../components/ui/toaster";
import SmallSpinner from "../../components/SmallSpinner";

/** Logic Hooks */
import { useUser } from "../../user/store/useUser";

/** Icons */
import { LuInfo } from "react-icons/lu";

/** Types */
interface ToggleBannedEmailInput {
  email: string;
}

/**
 * ToggleBannedEmailBtn Component
 * Permite gestionar de forma preventiva la lista negra de correos electrónicos.
 * Si el email no está baneado, lo añade; si ya lo está, lo remueve.
 * Esta acción previene el registro o uso de cuentas específicas en la plataforma.
 */
export default function ToggleBannedEmailBtn() {
  // --- Form Configuration ---
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ToggleBannedEmailInput>({
    mode: "onBlur",
    defaultValues: { email: "" },
  });

  // --- Store Subscriptions ---
  const {
    fetchToggleBannedEmail,
    resetToggleBannedEmailState,
    toggleBannedEmailLoading,
    toggleBannedEmailError,
    toggleBannedEmailSuccess,
  } = useUser();

  // --- Side Effects ---

  /**
   * Limpieza inicial al montar el componente para asegurar un estado virgen.
   */
  useEffect(() => {
    resetToggleBannedEmailState();
    reset();
  }, [resetToggleBannedEmailState, reset]);

  /**
   * Orquestador de Feedback y Reset Post-Acción.
   * Tras una operación exitosa, limpia el campo del formulario y notifica al usuario.
   */
  useEffect(() => {
    if (toggleBannedEmailSuccess) {
      toaster.create({
        title: "Lista de emails baneados actualizada",
        type: "success",
      });
      resetToggleBannedEmailState();
      reset();
    }

    if (toggleBannedEmailError) {
      toaster.create({
        title: toggleBannedEmailError,
        type: "error",
      });
      resetToggleBannedEmailState();
    }
  }, [toggleBannedEmailSuccess, toggleBannedEmailError, resetToggleBannedEmailState, reset]);

  // --- Handlers ---

  const onSubmit = useCallback(
    async (data: ToggleBannedEmailInput) => {
      await fetchToggleBannedEmail({ email: data.email });
    },
    [fetchToggleBannedEmail],
  );

  // --- Render ---
  return (
    <Dialog.Root placement="center">
      <Dialog.Trigger asChild>
        <Flex mb="4" flex="100%" justify="flex-end">
          <Button variant="subtle">{toggleBannedEmailLoading ? <SmallSpinner /> : "Alternar email baneado"}</Button>
        </Flex>
      </Dialog.Trigger>

      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content>
            <Dialog.Header>
              <Dialog.Title fontWeight="medium">Alternar email baneado</Dialog.Title>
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
                  placeholder="ejemplo@correo.com"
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
                disabled={toggleBannedEmailLoading}
                onClick={handleSubmit(onSubmit)}>
                {toggleBannedEmailLoading ? <SmallSpinner /> : "Alternar"}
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
