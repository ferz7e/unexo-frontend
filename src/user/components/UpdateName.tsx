import { useEffect, useState } from "react";
import { useUser } from "../store/useUser";
import { useForm } from "react-hook-form";

import { Button, Input, Box, Text, Dialog, CloseButton, Portal, Stack, Field, IconButton } from "@chakra-ui/react";
import { toaster } from "../../components/ui/toaster";
import { ToggleTip } from "../../components/ui/toggle-tip";

import SmallSpinner from "../../components/SmallSpinner";

import { LuInfo } from "react-icons/lu";

type UpdateNameInputs = {
  name: string;
};

export default function UpdateName({ userName }: { userName: string | null }) {
  const { resetNameState, fetchUpdateName, nameLoading, nameSuccess, nameError } = useUser();
  const [open, setOpen] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<UpdateNameInputs>({
    mode: "onBlur",
    defaultValues: { name: userName ?? "" },
  });

  // 👇 SINCRONIZA EL FORM CUANDO CAMBIA EL PROP
  useEffect(() => {
    reset({ name: userName ?? "" });
  }, [userName, reset]);

  useEffect(() => {
    resetNameState();
  }, [resetNameState]);

  useEffect(() => {
    if (nameSuccess) {
      toaster.create({
        title: "Nombre actualizado",
        type: "success",
      });
      reset({ name: userName ?? "" }); // mantiene coherencia
      setOpen(false);
      resetNameState();
    }

    if (nameError) {
      toaster.create({
        title: nameError,
        type: "error",
      });
      reset({ name: userName ?? "" });
      resetNameState();
    }
  }, [nameError, nameSuccess, reset, resetNameState, userName]);

  const onSubmit = async (data: UpdateNameInputs) => {
    await fetchUpdateName({ name: data.name });
  };

  return (
    <Dialog.Root open={open} onOpenChange={(e) => setOpen(e.open)} placement="center">
      <Dialog.Trigger asChild>
        <Button variant="subtle" onClick={() => setOpen(true)}>
          Editar nombre
        </Button>
      </Dialog.Trigger>

      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content>
            <Dialog.Header>
              <Dialog.Title fontWeight="medium">Editar nombre</Dialog.Title>
            </Dialog.Header>

            <Dialog.Body>
              <Stack as="form" id="update-name-form" w="100%" gap="4" align="center" onSubmit={handleSubmit(onSubmit)}>
                <Field.Root position="relative" w="100%">
                  <Field.Label>
                    Nombre{" "}
                    {errors.name?.message && (
                      <Box position="relative">
                        <ToggleTip content={errors.name.message}>
                          <IconButton variant="ghost" color="red.500" size="2xs" borderRadius="full">
                            <LuInfo />
                          </IconButton>
                        </ToggleTip>
                      </Box>
                    )}
                  </Field.Label>

                  <Input
                    placeholder="Nombre"
                    {...register("name", {
                      required: "El nombre es requerido",
                      pattern: {
                        value: /^[A-Za-zÁÉÍÓÚáéíóúÑñ0-9\s]+$/,
                        message: "El nombre solo puede contener letras, números y espacios",
                      },
                    })}
                  />
                </Field.Root>
              </Stack>
            </Dialog.Body>

            <Dialog.Footer>
              <Button
                type="submit"
                form="update-name-form"
                colorPalette="blue"
                size={{ base: "sm", md: "md" }}
                disabled={nameLoading}>
                {nameLoading ? <SmallSpinner /> : <Text>Guardar</Text>}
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
