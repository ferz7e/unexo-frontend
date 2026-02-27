import { Link } from "react-router-dom";
import { Button, Flex, Text, Image, Box } from "@chakra-ui/react";

/**
 * Footer principal de la aplicación.
 * * Contiene enlaces a redes sociales, donaciones, CTAs de publicidad,
 * logo de la marca y accesos legales (Términos y Privacidad).
 */
export const Footer = () => {
  // Configuración de enlaces externos para facilitar el mantenimiento
  const SOCIAL_LINKS = {
    instagram: "https://www.instagram.com/unexoapp/",
    cafecito: "https://cafecito.app/unexo",
    advertise: "mailto:contacto@unexo.demo",
  };

  return (
    <Box
      as="footer"
      w="100%"
      maxW="1240px"
      mx="auto" // Asegura el centrado si el contenedor padre es más ancho
    >
      <Flex py="4" w="100%" direction="column" justify="space-between" gap={{ base: "0", lg: "4" }} fontSize="sm">
        {/* SECCIÓN SUPERIOR: Navegación y Branding */}
        <Flex
          w="100%"
          direction={{ base: "column", md: "row" }}
          align="center"
          justify="space-between"
          gap={{ base: "0", lg: "4" }}>
          {/* Bloque de Acciones y Redes */}
          <Flex py="4" direction="column" gap="4" textAlign={{ base: "center", md: "left" }}>
            <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer">
              Seguinos en Instagram
            </a>
            <a href={SOCIAL_LINKS.cafecito} target="_blank" rel="noopener noreferrer">
              Doná a Unexo
            </a>
            <Button colorPalette="blue">
              <a href={SOCIAL_LINKS.advertise} target="_blank" rel="noopener noreferrer">
                Anunciá tu negocio en nuestra app
              </a>
            </Button>
          </Flex>

          {/* Identidad Visual */}
          <Flex>
            <Image
              src="https://res.cloudinary.com/dgtcs3twg/image/upload/v1772053549/1_htwvt1.png"
              alt="Unexo Logo"
              w={{ base: "120px", md: "140px", lg: "160px" }}
              loading="eager"
            />
          </Flex>
        </Flex>

        {/* SECCIÓN INFERIOR: Legal y Copyright */}
        <Flex
          py="4"
          w="100%"
          direction={{ base: "column", md: "row" }}
          justify="space-between"
          align="center"
          gap="4"
          textAlign="center"
          fontSize="xs">
          <Flex gap="4" align="center">
            <Link to="/terms">
              <Text as="span" color="blue.500" _hover={{ color: "blue.600" }} cursor="pointer">
                Términos y Condiciones
              </Text>
            </Link>

            <Link to="/privacy">
              <Text as="span" color="blue.500" _hover={{ color: "blue.600" }} cursor="pointer">
                Política de Privacidad
              </Text>
            </Link>
          </Flex>
          <Text color="gray.500">© {new Date().getFullYear()} Unexo. Todos los derechos reservados.</Text>
        </Flex>
      </Flex>
    </Box>
  );
};
