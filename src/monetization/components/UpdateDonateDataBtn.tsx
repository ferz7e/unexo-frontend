import { useEffect, useState, useCallback } from "react";
import { useForm } from "react-hook-form";
import { Button, Input, Box, Text, Dialog, CloseButton, Portal, Stack, Field, IconButton } from "@chakra-ui/react";
import { LuInfo } from "react-icons/lu";

// Componentes locales / UI
import { useMonetization } from "../store/useMonetization";
import { toaster } from "../../components/ui/toaster";
import { ToggleTip } from "../../components/ui/toggle-tip";
import SmallSpinner from "../../components/SmallSpinner";

/** * Tipado de datos para el formulario y las props
 */
type UpdateDonateDataRequest = {
  cafesitoUrl?: string | null;
  aliasCbu?: string | null;
};

interface UpdateDonateDataBtnProps {
  aliasCbu?: string | null;
  cafesitoUrl?: string | null;
}

/**
 * Reglas de validación extraídas para mejorar la legibilidad del JSX
 */
const VALIDATION_RULES = {
  aliasCbu: {
    validate: (value: string | null | undefined) => {
      if (!value || value.trim() === "") return true;
      const trimmed = value.trim();
      if (trimmed.length < 2 || trimmed.length > 40) {
        return "El alias CBU debe tener entre 2 y 40 caracteres.";
      }
      return true;
    },
  },
  cafesitoUrl: {
    validate: (value: string | null | undefined) => {
      if (!value || value.trim() === "") return true;
      const trimmed = value.trim();
      if (trimmed.length > 255) return "El enlace es demasiado largo.";
      const regex = /^https:\/\/cafecito\.app\/[a-zA-Z0-9._-]+$/;
      return regex.test(trimmed) || "El enlace debe tener el formato https://cafecito.app/usuario";
    },
  },
};

export default function UpdateDonateDataBtn({ aliasCbu, cafesitoUrl }: UpdateDonateDataBtnProps) {
  const [open, setOpen] = useState(false);

  // Store de monetización
  const {
    resetUpdateDonateDataState,
    fetchUpdateDonateData,
    updateDonateDataLoading,
    updateDonateDataSuccess,
    updateDonateDataError,
  } = useMonetization();

  // Configuración de react-hook-form
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<UpdateDonateDataRequest>({
    mode: "onBlur",
    defaultValues: {
      aliasCbu: aliasCbu ?? "",
      cafesitoUrl: cafesitoUrl ?? "",
    },
  });

  /**
   * Helper para resetear el formulario a los valores actuales de las props
   */
  const handleResetForm = useCallback(() => {
    reset({
      aliasCbu: aliasCbu ?? "",
      cafesitoUrl: cafesitoUrl ?? "",
    });
  }, [aliasCbu, cafesitoUrl, reset]);

  /**
   * 1. Sincronización: Si las props cambian externamente, actualizamos el formulario.
   */
  useEffect(() => {
    handleResetForm();
  }, [handleResetForm]);

  /**
   * 2. Limpieza inicial: Asegura que el estado del store esté limpio al montar.
   */
  useEffect(() => {
    resetUpdateDonateDataState();
  }, [resetUpdateDonateDataState]);

  /**
   * 3. Efecto de Respuesta: Maneja el éxito o error de la petición al API.
   */
  useEffect(() => {
    if (updateDonateDataSuccess) {
      toaster.create({ title: "Datos de donación actualizados", type: "success" });
      setOpen(false);
      resetUpdateDonateDataState();
    }

    if (updateDonateDataError) {
      toaster.create({ title: updateDonateDataError, type: "error" });
      handleResetForm(); // Revertimos cambios locales ante error
      resetUpdateDonateDataState();
    }
  }, [updateDonateDataSuccess, updateDonateDataError, resetUpdateDonateDataState, handleResetForm]);

  /**
   * Envío del formulario
   */
  const onSubmit = async (data: UpdateDonateDataRequest) => {
    await fetchUpdateDonateData({
      aliasCbu: data.aliasCbu?.trim() || null,
      cafesitoUrl: data.cafesitoUrl?.trim() || null,
    });
  };

  return (
    <Dialog.Root open={open} onOpenChange={(e) => setOpen(e.open)} placement="center">
      <Dialog.Trigger asChild>
        <Button variant="subtle">Editar datos de donación</Button>
      </Dialog.Trigger>

      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content>
            <Dialog.Header>
              <Dialog.Title fontWeight="medium">Editar datos de donación</Dialog.Title>
            </Dialog.Header>

            <Dialog.Body>
              <Stack
                as="form"
                id="update-donate-form"
                w="100%"
                gap="4"
                align="center"
                onSubmit={handleSubmit(onSubmit)}>
                {/* ALIAS / CBU */}
                <Field.Root position="relative" w="100%">
                  <Field.Label>
                    Alias o CBU
                    {errors.aliasCbu?.message && (
                      <Box display="inline-block" ml="2">
                        <ToggleTip content={errors.aliasCbu.message}>
                          <IconButton variant="ghost" color="red.500" size="2xs" borderRadius="full">
                            <LuInfo />
                          </IconButton>
                        </ToggleTip>
                      </Box>
                    )}
                  </Field.Label>

                  <Input placeholder="Alias o CBU" {...register("aliasCbu", VALIDATION_RULES.aliasCbu)} />
                </Field.Root>

                {/* CAFESITO URL */}
                <Field.Root position="relative" w="100%">
                  <Field.Label>
                    URL de Cafecito
                    {errors.cafesitoUrl?.message && (
                      <Box display="inline-block" ml="2">
                        <ToggleTip content={errors.cafesitoUrl.message}>
                          <IconButton variant="ghost" color="red.500" size="2xs" borderRadius="full">
                            <LuInfo />
                          </IconButton>
                        </ToggleTip>
                      </Box>
                    )}
                  </Field.Label>

                  <Input
                    placeholder="https://cafecito.app/usuario"
                    {...register("cafesitoUrl", VALIDATION_RULES.cafesitoUrl)}
                  />
                </Field.Root>
              </Stack>
            </Dialog.Body>

            <Dialog.Footer>
              <Button
                type="submit"
                form="update-donate-form"
                colorPalette="blue"
                size={{ base: "sm", md: "md" }}
                disabled={updateDonateDataLoading}>
                {updateDonateDataLoading ? <SmallSpinner /> : <Text>Guardar</Text>}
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
