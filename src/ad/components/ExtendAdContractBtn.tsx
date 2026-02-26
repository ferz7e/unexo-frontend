import { useEffect } from "react";
import { Button, Dialog, CloseButton, Portal, Text, Icon } from "@chakra-ui/react";
import { MdMoreTime } from "react-icons/md";

import { toaster } from "../../components/ui/toaster";
import SmallSpinner from "../../components/SmallSpinner";
import { useAd } from "../store/useAd";
import { useFilter } from "../../filter/store/useFilter";

export default function ExtendAdContractBtn({ id }: { id: number }) {
  const {
    axiosExtendContract,
    resetExtendContractState,
    extendContractLoading,
    extendContractSuccess,
    extendContractError,
  } = useAd();
  const { getFilteredAds } = useFilter();

  useEffect(() => {
    resetExtendContractState();
  }, [resetExtendContractState]);

  useEffect(() => {
    if (extendContractSuccess) {
      toaster.create({
        title: "El contrato fue extendido correctamente",
        type: "success",
      });
      resetExtendContractState();
      getFilteredAds();
    }

    if (extendContractError) {
      toaster.create({
        title: extendContractError,
        type: "error",
      });
      resetExtendContractState();
    }
  }, [extendContractError, extendContractSuccess, resetExtendContractState, getFilteredAds]);

  const onSubmit = async () => {
    await axiosExtendContract(id);
  };

  return (
    <Dialog.Root placement="center">
      <Dialog.Trigger asChild>
        <Button variant="subtle" size="sm">
          {extendContractLoading ? <SmallSpinner /> : <Icon as={MdMoreTime} />}
        </Button>
      </Dialog.Trigger>

      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content>
            <Dialog.Header>
              <Dialog.Title>Extender contrato</Dialog.Title>
            </Dialog.Header>

            <Dialog.Body>
              <Text fontSize="sm">
                La extensión se realizará a partir de la fecha de expiración actual, sumando 30 días adicionales.
                ¿Deseas extender el contrato?
              </Text>
            </Dialog.Body>

            <Dialog.Footer>
              <Button onClick={onSubmit} variant="subtle" disabled={extendContractLoading}>
                {extendContractLoading ? <SmallSpinner /> : "Guardar"}
              </Button>
            </Dialog.Footer>

            <Dialog.CloseTrigger asChild>
              <CloseButton size="sm" aria-label="Cerrar" />
            </Dialog.CloseTrigger>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  );
}
