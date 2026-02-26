import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

// UI Components - Chakra UI
import {
  Button,
  Input,
  Dialog,
  CloseButton,
  Portal,
  Stack,
  Field,
  IconButton,
  Icon,
  Flex,
  RadioCard,
} from "@chakra-ui/react";

// Shared Components & Hooks
import { toaster } from "../../components/ui/toaster";
import { ToggleTip } from "../../components/ui/toggle-tip";
import SmallSpinner from "../../components/SmallSpinner";
import { useAd } from "../store/useAd";
import { useFilter } from "../../filter/store/useFilter";

// Icons
import { LuInfo } from "react-icons/lu";
import { MdEdit } from "react-icons/md";

// --- Types ---

type ContractStatus = "pending" | "active" | "expired" | "canceled";

type UpdateAdContractFormDTO = {
  status?: ContractStatus;
  price?: number;
};

interface UpdateAdContractBtnProps {
  id: number;
  status: ContractStatus;
  price: number;
}

/**
 * Componente: UpdateAdContractBtn
 * Descripción: Modal para la actualización de un contrato existente (precio y estado).
 */
export default function UpdateAdContractBtn({ id, status, price }: UpdateAdContractBtnProps) {
  // --- Stores & External Hooks ---
  const {
    axiosUpdateContract,
    resetUpdateContractState,
    updateContractLoading,
    updateContractSuccess,
    updateContractError,
  } = useAd();

  const { getFilteredAds } = useFilter();

  // --- Form & State ---
  const [selectedStatus, setSelectedStatus] = useState<ContractStatus>(status);
  const statusOptions: ContractStatus[] = ["pending", "active", "expired", "canceled"];

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<UpdateAdContractFormDTO>({
    mode: "onBlur",
    defaultValues: { status, price },
  });

  // --- Helper Functions ---

  /**
   * Retorna el color de la paleta según el estado del contrato
   */
  const getColor = (s: ContractStatus) => {
    const colors: Record<ContractStatus, string> = {
      pending: "gray",
      active: "green",
      expired: "red",
      canceled: "red",
    };
    return colors[s] || "gray";
  };

  // --- Effects ---

  /**
   * Sincroniza el estado local y el formulario cuando las props externas cambian
   */
  useEffect(() => {
    setSelectedStatus(status);
    setValue("status", status);
  }, [status, setValue]);

  /**
   * Limpieza de estados del store al montar
   */
  useEffect(() => {
    resetUpdateContractState();
  }, [resetUpdateContractState]);

  /**
   * Manejo de feedback tras la actualización (Toast y reseteo)
   */
  useEffect(() => {
    if (updateContractSuccess) {
      toaster.create({ title: "Contrato editado correctamente", type: "success" });
      reset();
      resetUpdateContractState();
      getFilteredAds();
    }

    if (updateContractError) {
      toaster.create({ title: updateContractError, type: "error" });
      resetUpdateContractState();
    }
  }, [updateContractSuccess, updateContractError, reset, resetUpdateContractState, getFilteredAds]);

  // --- Handlers ---

  const onSubmit = async (data: UpdateAdContractFormDTO) => {
    await axiosUpdateContract(id, data);
  };

  // --- Render ---
  return (
    <Dialog.Root placement="center">
      {/* Botón de Activación */}
      <Dialog.Trigger asChild>
        <Button variant="subtle" size="sm">
          {updateContractLoading ? <SmallSpinner /> : <Icon as={MdEdit} />}
        </Button>
      </Dialog.Trigger>

      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content>
            <Dialog.Header>
              <Dialog.Title fontWeight="medium">Editar contrato</Dialog.Title>
            </Dialog.Header>

            <Dialog.Body>
              <Stack as="form" id="edit-contract-form" gap="4" onSubmit={handleSubmit(onSubmit)}>
                {/* SECCIÓN: PRECIO */}
                <Field.Root>
                  <Field.Label>
                    Precio del contrato
                    {errors.price?.message && (
                      <ToggleTip content={errors.price.message}>
                        <IconButton variant="ghost" color="red.500" size="2xs">
                          <LuInfo />
                        </IconButton>
                      </ToggleTip>
                    )}
                  </Field.Label>
                  <Input type="number" size="sm" {...register("price", { valueAsNumber: true })} />
                </Field.Root>

                {/* SECCIÓN: ESTADO DEL CONTRATO */}
                <Flex p="4" gap="4" justify="center" border="0.5px solid" borderColor="fg.subtle" borderRadius="md">
                  <RadioCard.Root
                    value={selectedStatus}
                    onValueChange={(details) => {
                      const value = details.value as ContractStatus;
                      setSelectedStatus(value);
                      setValue("status", value);
                    }}>
                    <Flex gap="4" wrap="wrap">
                      {statusOptions.map((s) => (
                        <RadioCard.Item key={s} value={s} colorPalette={getColor(s)} cursor="pointer">
                          <RadioCard.ItemHiddenInput />
                          <RadioCard.ItemControl>
                            <RadioCard.ItemText>{s}</RadioCard.ItemText>
                            <RadioCard.ItemIndicator />
                          </RadioCard.ItemControl>
                        </RadioCard.Item>
                      ))}
                    </Flex>
                  </RadioCard.Root>
                </Flex>
              </Stack>
            </Dialog.Body>

            <Dialog.Footer>
              <Button
                type="submit"
                form="edit-contract-form"
                colorPalette="blue"
                size={{ base: "sm", md: "md" }}
                disabled={updateContractLoading}>
                {updateContractLoading ? <SmallSpinner /> : "Guardar"}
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
