import { Flex, Heading, Text } from "@chakra-ui/react";

export default function TermsAndConditions() {
  const sections = [
    {
      title: "1. Aceptación de los Términos",
      content:
        "Al utilizar la plataforma Unexo, aceptás cumplir con estos términos y condiciones. Si no estás de acuerdo, te recomendamos no usar el servicio.",
    },
    {
      title: "2. Uso permitido",
      content:
        "La plataforma es para uso personal y académico. No está permitido utilizarla para actividades ilegales, comerciales no autorizadas o que infrinjan derechos de terceros.",
    },
    {
      title: "3. Registro y seguridad",
      content:
        "Sos responsable de mantener la confidencialidad de tu cuenta y contraseña. Informá inmediatamente cualquier uso no autorizado o irregularidad.",
    },
    {
      title: "4. Contenido generado por usuarios",
      content:
        "Los usuarios son responsables del contenido que suben. Unexo no se hace responsable por la veracidad ni por infracciones de derechos de autor.",
    },
    {
      title: "5. Propiedad intelectual",
      content:
        "El contenido y diseño de la plataforma son propiedad de Unexo y están protegidos por leyes de propiedad intelectual.",
    },
    {
      title: "6. Modificaciones al servicio",
      content: "Unexo puede modificar, suspender o discontinuar el servicio en cualquier momento sin previo aviso.",
    },
    {
      title: "7. Limitación de responsabilidad",
      content:
        "Unexo no será responsable por daños directos o indirectos derivados del uso o imposibilidad de uso del servicio.",
    },
    {
      title: "8. Ley aplicable y jurisdicción",
      content:
        "Estos términos se rigen por las leyes argentinas. Cualquier controversia será resuelta en los tribunales competentes de San Juan, Argentina.",
    },
    {
      title: "9. Contacto",
      content: "Para consultas sobre estos términos, podés contactarnos en contacto@unexo.demo",
    },
  ];

  return (
    <Flex mx="auto" p="8" w="100%" maxW="800px" direction="column" justify="center" gap="8" bg="bg.panel">
      <Heading p="4" as="h2" size={{ base: "2xl", md: "3xl", lg: "4xl" }} textAlign="center">
        Términos y Condiciones
      </Heading>
      <Flex direction="column" gap="4">
        {sections.map(({ title, content }, i) => (
          <Flex key={i} direction="column" gap="2">
            <Heading as="h3" size={{ base: "lg", md: "xl", lg: "2xl" }}>
              {title}
            </Heading>
            <Text fontSize="md" color="fg.muted">
              {content}
            </Text>
          </Flex>
        ))}
      </Flex>
    </Flex>
  );
}
