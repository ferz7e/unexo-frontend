import React from "react";
import { Link, Button, VStack, Text, Portal, CloseButton, Dialog, IconButton, HStack } from "@chakra-ui/react"; // Importación de componentes de Chakra UI
import { ToggleTip } from "../../components/ui/toggle-tip"; // Importación del componente personalizado ToggleTip
import { BiSolidCoffee, BiCopy } from "react-icons/bi"; // Importación de íconos de react-icons

// Definición de las props del componente DonateBtn
interface DonateBtnProps {
  donationAliasCbu?: string; // Alias o CBU opcional para donación
  donationCafesitoUrl?: string; // URL opcional para donación vía Cafecito
}

// Componente principal DonateBtn
export default function DonateBtn({
  donationAliasCbu = "No disponible", // Valor por defecto si no se pasa donationAliasCbu
  donationCafesitoUrl,
}: DonateBtnProps): React.ReactElement {
  // Constantes para accesibilidad y textos del modal
  const ARIA_LABEL = "Botón para realizar una donación";
  const MODAL_TITLE = "Donar al autor de la contribución";
  const ALIAS_LABEL = "Alias o CBU:";

  // Función para copiar el CBU al portapapeles
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(donationAliasCbu);
    } catch (err) {
      console.error(err); // Muestra error si falla la copia
    }
  };

  return (
    // Root del Dialog de Chakra UI
    <Dialog.Root placement="center">
      {/* Trigger que abre el modal */}
      <Dialog.Trigger asChild>
        <IconButton aria-label={ARIA_LABEL} size="xs" borderRadius="full" p="2" variant="subtle" color="blue.600">
          Doná al autor <BiSolidCoffee /> {/* Ícono de café dentro del botón */}
        </IconButton>
      </Dialog.Trigger>

      <Portal>
        <Dialog.Backdrop /> {/* Fondo semitransparente detrás del modal */}
        <Dialog.Positioner>
          {/* Posiciona el modal en el centro */}
          <Dialog.Content p="4">
            {/* Contenedor principal del modal */}
            <Dialog.Header>
              <Dialog.Title fontWeight="medium">{MODAL_TITLE}</Dialog.Title> {/* Título del modal */}
            </Dialog.Header>
            <Dialog.Body>
              <VStack align="start" gap="4">
                {/* Contenedor vertical para el contenido */}
                <Text fontWeight="medium">{ALIAS_LABEL}</Text> {/* Etiqueta del CBU */}
                <HStack>
                  {/* Contenedor horizontal para CBU + botón copiar */}
                  <Text color="gray.600" fontSize="sm" fontWeight="medium">
                    {donationAliasCbu} {/* Muestra el CBU o alias */}
                  </Text>
                  <ToggleTip content="Copiado!">
                    {/* Tooltip que aparece al copiar */}
                    <IconButton size="2xs" colorPalette="blue" aria-label="Copiar CBU" onClick={handleCopy}>
                      <BiCopy /> {/* Ícono de copiar */}
                    </IconButton>
                  </ToggleTip>
                </HStack>
              </VStack>
            </Dialog.Body>
            <Dialog.Footer w="100%">
              {/* Footer del modal */}
              {donationCafesitoUrl && ( // Si hay URL de Cafecito, mostrar botón
                <Link
                  href={donationCafesitoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  w="100%"
                  style={{ textDecoration: "none" }}>
                  <Button w="100%" colorPalette="blue" variant="subtle">
                    Donar un cafecito {/* Texto del botón */}
                  </Button>
                </Link>
              )}
            </Dialog.Footer>
            {/* Botón para cerrar el modal */}
            <Dialog.CloseTrigger asChild>
              <CloseButton position="absolute" top="2" right="2" size="sm" />
            </Dialog.CloseTrigger>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  );
}
