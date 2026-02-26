import { Text, Flex } from "@chakra-ui/react";

export default function ErrorConexion() {
  return (
    <Flex w="100%" h="100%" align="center" justify="center">
      <Text color="fg.error" fontWeight="bold">
        Error de conexión
      </Text>
    </Flex>
  );
}
