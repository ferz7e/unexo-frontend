import { useEffect, useCallback } from "react";
import { useForm, Controller } from "react-hook-form";
import {
  Button,
  Input,
  Box,
  Dialog,
  CloseButton,
  Portal,
  Stack,
  Field,
  IconButton,
  Textarea,
  Switch,
} from "@chakra-ui/react";

/** UI Components & Feedback */
import { toaster } from "../../components/ui/toaster";
import { ToggleTip } from "../../components/ui/toggle-tip";
import SmallSpinner from "../../components/SmallSpinner";

/** Logic Hooks & Icons */
import { useContribution } from "../store/useContribution";
import { LuInfo } from "react-icons/lu";

/** --- Types --- */

type UpdateContributionInputs = {
  title: string;
  description: string;
  isActive: boolean;
  url: string;
};

type Contribution = {
  id: number;
  title: string;
  description: string;
  url: string;
  isActive: boolean;
  likesCount: number;
  createdAt: Date;
  downloadsCount: number;
};

/**
 * UpdateContributionBtn Component
 * Proporciona una interfaz de edición para las contribuciones existentes.
 * Utiliza React Hook Form para la validación de esquemas y sincroniza
 * los cambios con el store global de contribuciones.
 */
export default function UpdateContributionBtn({ contribution }: { contribution: Contribution }) {
  // --- Form Configuration ---
  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
  } = useForm<UpdateContributionInputs>({
    mode: "onBlur",
    defaultValues: {
      title: contribution.title,
      description: contribution.description,
      isActive: contribution.isActive,
      url: contribution.url,
    },
  });

  // --- Store Subscriptions ---
  const {
    fetchUpdateContribution,
    resetUpdateContributionState,
    updateContributionSuccess,
    updateContributionLoading,
    updateContributionError,
    fetchUserContributions,
  } = useContribution();

  // --- Handlers ---

  /**
   * Envía los datos actualizados al servidor.
   */
  const onSubmit = useCallback(
    async (data: UpdateContributionInputs) => {
      await fetchUpdateContribution(data, contribution.id.toString());
    },
    [contribution.id, fetchUpdateContribution],
  );

  // --- Side Effects ---

  /**
   * Inicialización: Limpia el estado de actualización al montar el componente.
   */
  useEffect(() => {
    resetUpdateContributionState();
  }, [resetUpdateContributionState]);

  /**
   * Sincronización de resultados:
   * Maneja el éxito notificando al usuario y refrescando la lista global,
   * y el error notificando el fallo específico.
   */
  useEffect(() => {
    if (updateContributionSuccess) {
      toaster.create({
        title: "Se actualizó correctamente",
        type: "success",
      });

      resetUpdateContributionState();
      fetchUserContributions();
    }

    if (updateContributionError) {
      toaster.create({
        title: updateContributionError,
        type: "error",
      });

      resetUpdateContributionState();
    }
  }, [updateContributionSuccess, updateContributionError, resetUpdateContributionState, fetchUserContributions]);

  // --- Render ---
  return (
    <Dialog.Root placement="center">
      <Dialog.Trigger asChild>
        <Button variant="subtle">Editar</Button>
      </Dialog.Trigger>

      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content>
            <Dialog.Header>
              <Dialog.Title fontWeight="medium">Editar contribución</Dialog.Title>
            </Dialog.Header>

            <Dialog.Body>
              <Stack as="form" id="update-name-form" w="100%" gap="4" align="center" onSubmit={handleSubmit(onSubmit)}>
                {/* Campo: Título */}
                <Field.Root position="relative" w="100%">
                  <Field.Label>
                    Título
                    {errors.title?.message && (
                      <Box position="relative" display="inline-block" ml="1">
                        <ToggleTip content={errors.title.message}>
                          <IconButton variant="ghost" color="red.500" size="2xs" borderRadius="full">
                            <LuInfo />
                          </IconButton>
                        </ToggleTip>
                      </Box>
                    )}
                  </Field.Label>
                  <Input
                    placeholder="Título del aporte"
                    {...register("title", {
                      required: "El título es requerido",
                      minLength: { value: 20, message: "Mínimo 20 caracteres" },
                      maxLength: { value: 80, message: "Máximo 80 caracteres" },
                      pattern: {
                        value: /^[A-Za-zÁÉÍÓÚáéíóúÑñ0-9\s]+$/,
                        message: "Solo letras, números y espacios",
                      },
                    })}
                  />
                </Field.Root>

                {/* Campo: Descripción */}
                <Field.Root position="relative" w="100%">
                  <Field.Label>
                    Descripción
                    {errors.description?.message && (
                      <Box position="relative" display="inline-block" ml="1">
                        <ToggleTip content={errors.description.message}>
                          <IconButton variant="ghost" color="red.500" size="2xs" borderRadius="full">
                            <LuInfo />
                          </IconButton>
                        </ToggleTip>
                      </Box>
                    )}
                  </Field.Label>
                  <Textarea
                    placeholder="Descripción del aporte"
                    {...register("description", {
                      required: "La descripción es requerida",
                      minLength: { value: 40, message: "Mínimo 40 caracteres" },
                      maxLength: { value: 2000, message: "Máximo 2000 caracteres" },
                    })}
                  />
                </Field.Root>

                {/* Campo: Link de Drive */}
                <Field.Root position="relative" w="100%">
                  <Field.Label>
                    Link de Drive
                    {errors.url?.message && (
                      <Box position="relative" display="inline-block" ml="1">
                        <ToggleTip content={errors.url.message}>
                          <IconButton variant="ghost" color="red.500" size="2xs" borderRadius="full">
                            <LuInfo />
                          </IconButton>
                        </ToggleTip>
                      </Box>
                    )}
                  </Field.Label>
                  <Input
                    placeholder="https://drive.google.com/..."
                    {...register("url", {
                      required: "El link de Google Drive es obligatorio",
                      maxLength: { value: 2000, message: "Máximo 2000 caracteres" },
                      pattern: {
                        value: /^https?:\/\/(www\.)?(drive|docs)\.google\.com\/.+\/d\/[a-zA-Z0-9_-]+/,
                        message: "Debe ser un link válido de Google Drive",
                      },
                    })}
                  />
                </Field.Root>

                {/* Campo: Visibilidad (Switch) */}
                <Field.Root position="relative" w="100%">
                  <Field.Label>Visibilidad</Field.Label>
                  <Controller
                    name="isActive"
                    control={control}
                    render={({ field }) => (
                      <Switch.Root
                        name={field.name}
                        checked={field.value}
                        onCheckedChange={({ checked }) => field.onChange(checked)}>
                        <Switch.HiddenInput onBlur={field.onBlur} />
                        <Switch.Control />
                        <Switch.Label>{field.value ? "Visible" : "No visible"}</Switch.Label>
                      </Switch.Root>
                    )}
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
                disabled={updateContributionLoading}>
                {updateContributionLoading ? <SmallSpinner /> : "Guardar"}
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
