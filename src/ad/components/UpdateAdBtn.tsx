import { useEffect } from "react";
import { useForm, Controller } from "react-hook-form";

// UI Components - Chakra UI
import { Button, Input, Box, Dialog, CloseButton, Portal, Stack, Field, IconButton, Switch } from "@chakra-ui/react";

// Components & Services
import { toaster } from "../../components/ui/toaster";
import { ToggleTip } from "../../components/ui/toggle-tip";
import SmallSpinner from "../../components/SmallSpinner";
import { useAd } from "../store/useAd";
import { useFilter } from "../../filter/store/useFilter";

// Icons
import { LuInfo } from "react-icons/lu";

// --- Types & Definitions ---

export type UpdateAdInputs = {
  imageDesktop: string | null;
  imageMobile: string | null;
  targetUrl: string | null;
  isActive: boolean;
};

export type Ad = {
  id: number;
  page: "register" | "login" | "landing" | "account" | "search" | "contribution" | "dashboard";
  slot: "sidebar" | "banner";
  order: number;
  imageDesktop?: string | null;
  imageMobile?: string | null;
  targetUrl?: string | null;
  isActive: boolean;
};

interface UpdateAdBtnProps {
  ad: Ad;
}

/**
 * Componente: UpdateAdBtn
 * Descripción: Modal para la actualización integral de un anuncio (Imágenes, URL y Estado).
 */
export default function UpdateAdBtn({ ad }: UpdateAdBtnProps) {
  // --- Stores & Data Hooks ---
  const { axiosUpdateAd, resetUpdateAdState, updateAdLoading, updateAdSuccess, updateAdError } = useAd();

  const { getFilteredAds } = useFilter();

  // --- Form Hook Setup ---
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    control,
  } = useForm<UpdateAdInputs>({
    mode: "onBlur",
    defaultValues: {
      imageDesktop: ad.imageDesktop ?? "",
      imageMobile: ad.imageMobile ?? "",
      targetUrl: ad.targetUrl ?? "",
      isActive: ad.isActive,
    },
  });

  // --- Effects ---

  /**
   * Limpieza de estados residuales al montar el componente
   */
  useEffect(() => {
    resetUpdateAdState();
  }, [resetUpdateAdState]);

  /**
   * Gestión de respuestas del servidor (Éxito / Error)
   */
  useEffect(() => {
    if (updateAdSuccess) {
      toaster.create({
        title: "Se actualizó correctamente",
        type: "success",
      });
      resetUpdateAdState();
      reset();
      getFilteredAds();
    }

    if (updateAdError) {
      toaster.create({
        title: updateAdError,
        type: "error",
      });
      resetUpdateAdState();
    }
  }, [getFilteredAds, resetUpdateAdState, reset, updateAdSuccess, updateAdError]);

  // --- Handlers ---

  /**
   * Ejecuta la actualización del anuncio normalizando valores vacíos a null
   */
  const onSubmit = async (data: UpdateAdInputs) => {
    await axiosUpdateAd(
      {
        imageDesktop: data.imageDesktop || null,
        imageMobile: data.imageMobile || null,
        targetUrl: data.targetUrl || null,
        isActive: data.isActive,
      },
      ad.id,
    );
  };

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
              <Dialog.Title fontWeight="medium">Editar anuncio</Dialog.Title>
            </Dialog.Header>

            <Dialog.Body>
              <Stack as="form" id="update-name-form" w="100%" gap="4" align="center" onSubmit={handleSubmit(onSubmit)}>
                {/* SECCIÓN: IMAGE DESKTOP */}
                <Field.Root position="relative" w="100%">
                  <Field.Label>
                    Link de imagen desktop
                    {errors.imageDesktop?.message && (
                      <Box position="relative">
                        <ToggleTip content={errors.imageDesktop.message}>
                          <IconButton variant="ghost" color="red.500" size="2xs" borderRadius="full">
                            <LuInfo />
                          </IconButton>
                        </ToggleTip>
                      </Box>
                    )}
                  </Field.Label>
                  <Input
                    placeholder="Link cloudinary"
                    {...register("imageDesktop", {
                      maxLength: { value: 500, message: "Máximo 500 caracteres" },
                    })}
                  />
                </Field.Root>

                {/* SECCIÓN: IMAGE MOBILE */}
                <Field.Root position="relative" w="100%">
                  <Field.Label>
                    Link de imagen mobile
                    {errors.imageMobile?.message && (
                      <Box position="relative">
                        <ToggleTip content={errors.imageMobile.message}>
                          <IconButton variant="ghost" color="red.500" size="2xs" borderRadius="full">
                            <LuInfo />
                          </IconButton>
                        </ToggleTip>
                      </Box>
                    )}
                  </Field.Label>
                  <Input
                    placeholder="Link cloudinary"
                    {...register("imageMobile", {
                      maxLength: { value: 500, message: "Máximo 500 caracteres" },
                    })}
                  />
                </Field.Root>

                {/* SECCIÓN: TARGET URL */}
                <Field.Root position="relative" w="100%">
                  <Field.Label>
                    Link de redireccionamiento
                    {errors.targetUrl?.message && (
                      <Box position="relative">
                        <ToggleTip content={errors.targetUrl.message}>
                          <IconButton variant="ghost" color="red.500" size="2xs" borderRadius="full">
                            <LuInfo />
                          </IconButton>
                        </ToggleTip>
                      </Box>
                    )}
                  </Field.Label>
                  <Input
                    placeholder="Link"
                    {...register("targetUrl", {
                      maxLength: { value: 500, message: "Máximo 500 caracteres" },
                    })}
                  />
                </Field.Root>

                {/* SECCIÓN: IS ACTIVE (Estado) */}
                <Field.Root position="relative" w="100%">
                  <Field.Label>Estado</Field.Label>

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
                        <Switch.Label>{field.value ? "Activo" : "Inactivo"}</Switch.Label>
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
                disabled={updateAdLoading}>
                {updateAdLoading ? <SmallSpinner /> : "Guardar"}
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
