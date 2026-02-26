import { Link, useNavigate } from "react-router-dom";
import { Flex, Text, Button, Icon, Heading } from "@chakra-ui/react";
import { useAuth } from "../../auth/stores/useAuth";
import { IoMdCloudUpload } from "react-icons/io";

/**
 * HeroSection - Componente principal de la Landing Page.
 * Presenta la propuesta de valor de Unexo y las llamadas a la acción (CTA) principales.
 * * Diseño basado en un sistema de espaciado múltiplo de 4 (80px, 32px, etc.)
 * para garantizar consistencia visual y armonía.
 */
export const HeroSection = () => {
  // Navegación programática (React Router)
  const navigate = useNavigate();
  // Usuario autenticado (null si no hay sesión activa)
  const { user } = useAuth();

  // Función reutilizable para verificar si hay sesión activa
  const handleRequireAuth = (e?: React.MouseEvent) => {
    // Si no hay usuario logueado
    if (!user) {
      // Evita acciones por defecto (ej: abrir el modal)
      e?.preventDefault();

      // Redirige al login
      navigate("/auth/login");

      // Indica que no se puede continuar
      return false;
    }

    // Hay sesión, se puede continuar
    return true;
  };

  return (
    <Flex
      as="section"
      h={{ base: "auto", lg: "540px" }}
      maxW="1240px"
      direction={{ base: "column", lg: "row" }}
      align="center"
      justify="space-between"
      gap={{ base: "8", lg: "24" }}>
      {/* SECCIÓN DE TEXTO E INTRODUCCIÓN */}
      <Flex
        direction="column"
        flex="1"
        align={{ base: "center", lg: "flex-start" }}
        textAlign={{ base: "center", lg: "left" }}
        gap={{ base: "4", md: "12" }}>
        <Heading
          className="fade-in fade-up anim-delay-200"
          as="h1"
          size={{ base: "4xl", md: "5xl", lg: "7xl" }}
          lineHeight=".9"
          fontWeight="bold">
          Entre{" "}
          <Text as="span" color="blue.600">
            todos
          </Text>{" "}
          podemos hacer que{" "}
          <Text as="span" color="blue.600">
            estudiar
          </Text>{" "}
          sea más{" "}
          <Text as="span" color="blue.600">
            fácil
          </Text>
          .
        </Heading>

        <Text
          className="fade-in fade-up anim-delay-400"
          fontSize={{ base: "sm", md: "md", lg: "lg" }}
          color="fg.muted"
          lineHeight="1.4">
          Subí y descargá material útil y ayudá a otros estudiantes como vos. Unexo es la red académica colaborativa
          para estudiantes de la{" "}
          <Text as="span" color="blue.600" fontWeight="semibold">
            Universidad Nacional de San Juan
          </Text>
        </Text>

        {/* ACCIONES PRINCIPALES */}
        <Flex gap="4" justify={{ base: "center", lg: "flex-start" }}>
          <Button
            className="fade-in fade-up anim-delay-600"
            size={{ base: "xs", md: "md" }}
            variant="subtle"
            colorPalette="blue"
            asChild>
            <Link to="/filter/search">Explorar</Link>
          </Button>

          <Button
            className="fade-in fade-up anim-delay-800"
            size={{ base: "xs", md: "md" }}
            variant="subtle"
            colorPalette="blue"
            asChild>
            <a href="https://cafecito.app/unexo" rel="noopener" target="_blank">
              Doná a Unexo
            </a>
          </Button>
        </Flex>
      </Flex>

      {/* SECCIÓN DE INTERACCIÓN (ZONA DE CARGA/DROPZONE) */}
      <Flex
        className="fade-in fade-right anim-delay-400"
        direction="column"
        flex="1"
        w="100%"
        h="100%"
        gap={{ base: "4", md: "2" }}
        align="center"
        bgImage={{
          base: "none",
          md: "url('https://res.cloudinary.com/dgtcs3twg/image/upload/v1772054154/hero_ysb8tz.png')",
        }}
        bgRepeat="no-repeat"
        bgSize="cover">
        <Flex
          mt={{ base: "none", lg: "125px" }}
          w="100%"
          maxW={{ base: "100%", md: "300px" }}
          h="120px"
          direction="column"
          align="center"
          justify="center"
          p="2"
          borderWidth="2px"
          borderStyle="dashed"
          borderColor="border"
          borderRadius="xl"
          cursor="pointer"
          _hover={{
            bg: "blue.50",
            borderColor: "blue.600",
            transform: "translateY(-4px)",
          }}
          transition="all 0.2s ease-in-out"
          onClick={async () => {
            if (!handleRequireAuth()) return;
            navigate("/contribution/create");
          }}>
          <Icon boxSize="12" color="blue.600">
            <IoMdCloudUpload />
          </Icon>

          <Text fontSize="xl" fontWeight="medium" color="blue.600">
            Sube tus archivos
          </Text>

          <Text fontSize={{ base: "xs", md: "sm" }} color="gray.600" textAlign="center">
            (resúmenes, exámenes, ejercicios, etc.)
          </Text>
        </Flex>
        <Text
          maxW={{ base: "100%", md: "300px" }}
          fontSize={{ base: "sm", md: "md", lg: "sm" }}
          textAlign="center"
          color="fg.muted"
          lineHeight="1.4">
          Comparte tu material con la comunidad y{" "}
          <Text as="span" color="blue.600" fontWeight="medium">
            recibe donaciones
          </Text>{" "}
          por tu esfuerzo.
        </Text>
      </Flex>
    </Flex>
  );
};
