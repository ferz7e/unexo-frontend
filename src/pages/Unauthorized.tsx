import { Link } from "react-router-dom";
import { TbError404 } from "react-icons/tb";
import { Flex, Button, Text, Icon } from "@chakra-ui/react";

type UnauthorizedProps = {
  routeType: "guest" | "user" | "admin" | "founder";
};

const Unauthorized = ({ routeType }: UnauthorizedProps) => {
  const messages = {
    guest: {
      text: "Cierra sesión para acceder a esta página",
      btn: "Volver al inicio",
      link: "/",
    },
    user: {
      text: "Inicia sesión para acceder a esta página",
      btn: "Iniciar sesión",
      link: "/auth/login",
    },
    admin: {
      text: "No tienes permisos para acceder a esta sección (Admin requerido)",
      btn: "Volver al inicio",
      link: "/",
    },
    founder: {
      text: "No tienes permisos para acceder a esta sección (Founder requerido)",
      btn: "Volver al inicio",
      link: "/",
    },
  };

  const { text, btn, link } = messages[routeType];

  return (
    <Flex w="100%" h="100%" maxW="1240px" direction="column" align="center" justify="center">
      <Icon as={TbError404} color="fg.error" boxSize="50px" />
      <Flex gap="2" direction="column" justify="center" align="center">
        <Text maxW="420px" fontSize="lg" color="fg.error" fontWeight="bold" textAlign="center">
          {text}
        </Text>
        <Link to={link}>
          <Button size="lg" colorPalette="red">
            {btn}
          </Button>
        </Link>
      </Flex>
    </Flex>
  );
};

export default Unauthorized;
