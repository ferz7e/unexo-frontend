import { useLocation, Link } from "react-router-dom";

import { Button, Flex, Text, Icon } from "@chakra-ui/react";

import { TbError404 } from "react-icons/tb";

export const Error404 = () => {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const message = params.get("msg") ?? "Ocurrió un problema";

  return (
    <Flex w="100%" h="100%" maxW="1240px" direction="column" align="center" justify="center">
      <Icon as={TbError404} color="fg.error" boxSize="50px" />
      <Flex gap="4" direction="column" justify="center" align="center">
        <Text maxW="400px" fontSize="lg" color="fg.error" fontWeight="bold" textAlign="center">
          {message}
        </Text>
        <Link to="/">
          <Button size="lg" colorPalette="red">
            Volver al inicio
          </Button>
        </Link>
      </Flex>
    </Flex>
  );
};
