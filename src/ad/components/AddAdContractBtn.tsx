import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Button, Input, Box, Dialog, CloseButton, Portal, Stack, Field, IconButton, Icon } from "@chakra-ui/react";

// Componentes de UI y Store
import { toaster } from "../../components/ui/toaster";
import { ToggleTip } from "../../components/ui/toggle-tip";
import SmallSpinner from "../../components/SmallSpinner";
import { useAd } from "../store/useAd";
import { useFilter } from "../../filter/store/useFilter";

// Iconos
import { LuInfo } from "react-icons/lu";
import { IoAddCircle } from "react-icons/io5";

/**
 * Tipado para el formulario de creación de contrato
 */
type AddAdContractDTO = {
  advertiserId: number;
  price: number;
};

/**
 * Componente: AddAdContractBtn
 * Descripción: Botón que dispara un modal para la creación de un nuevo contrato publicitario.
 * @param {number} id - ID del anuncio asociado al contrato.
 */
export default function AddAdContractBtn({ id }: { id: number }) {
  // --- Form Hook Setup ---
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<AddAdContractDTO>({
    mode: "onBlur",
    defaultValues: {
      advertiserId: 0,
      price: 0,
    },
  });

  // --- Store Hooks ---
  const {
    axiosCreateContract,
    resetCreateContractState,
    createContractLoading,
    createContractSuccess,
    createContractError,
  } = useAd();

  const { getFilteredAds } = useFilter();

  // --- Effects ---

  /**
   * Limpieza inicial del estado del store al montar el componente
   */
  useEffect(() => {
    resetCreateContractState();
    reset();
  }, [resetCreateContractState, reset]);

  /**
   * Gestión de efectos secundarios tras la creación del contrato (Éxito / Error)
   */
  useEffect(() => {
    if (createContractSuccess) {
      toaster.create({
        title: "Se creó el contrato correctamente",
        type: "success",
      });

      resetCreateContractState();
      reset();
      getFilteredAds();
    }

    if (createContractError) {
      toaster.create({
        title: createContractError,
        type: "error",
      });
      resetCreateContractState();
    }
  }, [createContractError, createContractSuccess, resetCreateContractState, getFilteredAds, reset]);

  // --- Handlers ---

  /**
   * Procesa el envío del formulario
   * @param {AddAdContractDTO} data - Datos validados del formulario
   */
  const onSubmit = async (data: AddAdContractDTO) => {
    await axiosCreateContract(id, data);
  };

  // --- Render ---
  return (
    <Dialog.Root placement="center">
      {/* Trigger del Modal */}
      <Dialog.Trigger asChild>
        <Button variant="subtle" size="sm">
          {createContractLoading ? (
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
              <Dialog.Title fontWeight="medium">Crear contrato</Dialog.Title>
            </Dialog.Header>

            <Dialog.Body>
              {/* Formulario de Contrato */}
              <Stack
                as="form"
                id="create-contract-form"
                w="100%"
                gap="4"
                align="center"
                onSubmit={handleSubmit(onSubmit)}>
                {/* Campo: ID Anunciante */}
                <Field.Root position="relative" w="100%">
                  <Field.Label>
                    Ingrese el ID del anunciante
                    {errors.advertiserId?.message && (
                      <Box position="relative">
                        <ToggleTip content={errors.advertiserId.message}>
                          <IconButton variant="ghost" color="red.500" size="2xs" borderRadius="full">
                            <LuInfo />
                          </IconButton>
                        </ToggleTip>
                      </Box>
                    )}
                  </Field.Label>
                  <Input
                    w={{ base: "100%", md: "80px" }}
                    placeholder="ID del anunciante"
                    size="sm"
                    type="number"
                    {...register("advertiserId", { valueAsNumber: true })}
                  />
                </Field.Root>

                {/* Campo: Precio */}
                <Field.Root position="relative" w="100%">
                  <Field.Label>
                    Precio del contrato
                    {errors.price?.message && (
                      <Box position="relative">
                        <ToggleTip content={errors.price.message}>
                          <IconButton variant="ghost" color="red.500" size="2xs" borderRadius="full">
                            <LuInfo />
                          </IconButton>
                        </ToggleTip>
                      </Box>
                    )}
                  </Field.Label>
                  <Input
                    w={{ base: "100%", md: "80px" }}
                    placeholder="Precio"
                    size="sm"
                    type="number"
                    {...register("price", { valueAsNumber: true })}
                  />
                </Field.Root>
              </Stack>
            </Dialog.Body>

            <Dialog.Footer>
              <Button
                type="submit"
                form="create-contract-form"
                colorPalette="blue"
                size={{ base: "sm", md: "md" }}
                disabled={createContractLoading}>
                {createContractLoading ? <SmallSpinner /> : "Guardar"}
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
