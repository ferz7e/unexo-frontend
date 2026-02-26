import { Flex, Heading, Text } from "@chakra-ui/react";

export default function PrivacyPolicy() {
  const sections = [
    {
      title: "1. Introducción",
      content:
        "En Unexo valoramos tu privacidad y nos comprometemos a proteger tus datos personales conforme a la legislación vigente.",
    },
    {
      title: "2. Información que recopilamos",
      content:
        "Recopilamos información que tú nos proporcionas directamente, como tu nombre, correo electrónico y datos de uso cuando interactúas con la plataforma.",
    },
    {
      title: "3. Uso de la información",
      content:
        "Utilizamos la información para mejorar la experiencia, gestionar cuentas, enviar notificaciones importantes y cumplir con obligaciones legales.",
    },
    {
      title: "4. Compartir datos con terceros",
      content:
        "No vendemos ni alquilamos tus datos personales. Podemos compartir información con proveedores de servicios confiables para el funcionamiento de la plataforma.",
    },
    {
      title: "5. Seguridad de los datos",
      content:
        "Implementamos medidas técnicas y organizativas para proteger tus datos frente a accesos no autorizados, pérdida o alteración.",
    },
    {
      title: "6. Tus derechos",
      content:
        "Podés acceder, rectificar o solicitar la eliminación de tus datos en cualquier momento contactándonos a través de los medios disponibles.",
    },
    {
      title: "7. Cambios en la política",
      content:
        "Podemos actualizar esta política para reflejar cambios legales o mejoras en la plataforma. Te notificaremos cuando esto ocurra.",
    },
    {
      title: "8. Contacto",
      content: "Si tenés dudas o consultas sobre esta política, podés contactarnos en contacto@unexo.demo",
    },
  ];

  return (
    <Flex mx="auto" p="8" w="100%" maxW="800px" direction="column" justify="center" gap="8" bg="bg.panel">
      <Heading p="4" as="h2" size={{ base: "2xl", md: "3xl", lg: "4xl" }} textAlign="center">
        Política y Privacidad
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
