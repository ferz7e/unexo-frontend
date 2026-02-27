/**
 * Error404.tsx
 * * Componente de página para manejar errores de ruta no encontrada o errores
 * personalizados mediante parámetros de búsqueda (query params).
 */

import { useLocation, Link } from "react-router-dom";
import { Button, Flex, Text, Icon } from "@chakra-ui/react";
import { TbError404 } from "react-icons/tb";

export const Error404 = () => {
  // Hooks y obtención de datos de la URL
  const location = useLocation();
  const params = new URLSearchParams(location.search);

  /**
   * Mensaje descriptivo del error.
   * Se intenta obtener desde el parámetro 'msg' en la URL,
   * de lo contrario, usa un mensaje por defecto.
   */
  const errorMessage = params.get("msg") ?? "Ocurrió un problema";

  return (
    <Flex w="100%" h="100%" maxW="1240px" direction="column" align="center" justify="center">
      <Icon as={TbError404} color="fg.error" boxSize="50px" />

      <Flex gap="4" direction="column" justify="center" align="center">
        <Text maxW="400px" fontSize="lg" color="fg.error" textAlign="center">
          {errorMessage}
        </Text>

        {/* Mantenemos la estructura original de Link envolviendo al Button para asegurar estilos */}
        <Link to="/">
          <Button size="lg" colorPalette="red">
            Volver al inicio
          </Button>
        </Link>
      </Flex>
    </Flex>
  );
};
