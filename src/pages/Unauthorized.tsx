/**
 * Unauthorized.tsx
 * Componente para gestionar los estados de acceso denegado según el rol del usuario.
 * Proporciona mensajes contextuales y redirecciones basadas en el tipo de ruta protegida.
 */

import { Link } from "react-router-dom";
import { TbError404 } from "react-icons/tb";
import { Flex, Button, Text, Icon } from "@chakra-ui/react";

/**
 * Define los tipos de acceso permitidos por el sistema de rutas.
 */
type RouteType = "guest" | "user" | "admin" | "founder";

interface UnauthorizedProps {
  routeType: RouteType;
}

/**
 * Configuración de mensajes y acciones por tipo de acceso.
 * Se define fuera del componente para evitar re-declaraciones innecesarias en el ciclo de vida de React.
 */
const ACCESS_CONFIG = {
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

const Unauthorized = ({ routeType }: UnauthorizedProps) => {
  // Extracción de la configuración basada en la prop recibida
  const { text, btn, link } = ACCESS_CONFIG[routeType];

  return (
    <Flex w="100%" h="100%" maxW="1240px" direction="column" align="center" justify="center">
      {/* Iconografía de error visual */}
      <Icon as={TbError404} color="fg.error" boxSize="50px" />

      <Flex gap="4" direction="column" justify="center" align="center">
        <Text maxW="420px" fontSize="lg" color="fg.error" textAlign="center">
          {text}
        </Text>

        {/* Enlace de retorno/acción contextual */}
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
