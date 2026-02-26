import { Text, Button, Heading, Flex, Image } from "@chakra-ui/react";

/**
 * IaSection Component
 * * Sección principal (Hero) que destaca las capacidades de IA de la plataforma.
 * Utiliza un diseño responsive que alterna entre columna (mobile) y fila (desktop).
 */
export const IaSection = () => {
  return (
    <Flex
      as="section"
      maxW="1240px"
      h={{ base: "auto", lg: "540px" }}
      direction={{ base: "column", lg: "row" }}
      align="center"
      justify="space-between"
      gap={{ base: "8", lg: "24" }}>
      {/* Contenedor de Imagen: Optimización de carga y proporción */}
      <Flex flex="1" w="100%" h="100%" align="center" justify="center">
        <Image
          className="hover-scale hover-scale-sm"
          src="https://res.cloudinary.com/dgtcs3twg/image/upload/v1772054154/ia_yijspl.png"
          alt="Interfaz de Unexo IA mostrando herramientas de estudio"
          w="100%"
          maxW={{ base: "100%", md: "500px", lg: "100%" }}
          objectFit="contain"
          loading="eager"
        />
      </Flex>

      {/* Contenido Textual y Call to Action (CTA) */}
      <Flex
        flex="1"
        direction="column"
        align={{ base: "center", lg: "flex-start" }}
        textAlign={{ base: "center", lg: "left" }}
        gap={{ base: "4", md: "12" }}>
        <Heading as="h1" size={{ base: "3xl", md: "4xl", lg: "5xl" }} lineHeight="0.9" fontWeight="bold">
          Domina tus{" "}
          <Text as="span" color="blue.600">
            estudios
          </Text>{" "}
          con el poder de la{" "}
          <Text as="span" color="blue.600">
            IA
          </Text>{" "}
          de Unexo
        </Heading>

        <Text fontSize={{ base: "sm", md: "md", lg: "lg" }} color="fg.muted" lineHeight="1.4">
          Resúmenes, ejercicios y respuestas en segundos. Sube tus documentos y empieza a aprender mejor hoy.
        </Text>

        {/* Grupo de acciones */}
        <Flex gap="4" justify={{ base: "center", lg: "flex-start" }}>
          <Button disabled size={{ base: "xs", md: "md" }} variant="subtle" colorPalette="blue">
            Próximamente
          </Button>
        </Flex>
      </Flex>
    </Flex>
  );
};
