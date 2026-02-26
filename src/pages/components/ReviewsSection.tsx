"use client";

import { Flex, Card, Heading, Circle, Box, HStack, Stack, Marquee } from "@chakra-ui/react";
import { IoStar } from "react-icons/io5";

/**
 * @interface Testimonial
 * Estructura de datos para las reseñas de usuarios.
 */
interface Testimonial {
  name: string;
  role: string;
  content: string;
}

// --- CONSTANTES DE DATOS ---
// Se mantienen fuera del componente para evitar re-renderizados innecesarios y mejorar la legibilidad.

const NEWS_ITEMS: string[] = [
  "La Copia",
  "Libreria Amuyen",
  "La Copia",
  "Libreria Amuyen",
  "La Copia",
  "Libreria Amuyen",
  "La Copia",
  "Libreria Amuyen",
];

const TESTIMONIALS: Testimonial[] = [
  {
    name: "Ezequiel J.",
    role: "Alumno de la UNSJ",
    content:
      "Mi experiencia con Unexo fue buena. Es una app con una idea clara y fácil de usar. Me parece un proyecto interesante, con buen potencial, que con el aporte de más estudiantes puede mejorar aún más la experiencia de los usuarios.",
  },
  {
    name: "Andrés C.",
    role: "Egresado de la UNSJ",
    content:
      "Unexo es una aplicación comunitaria que ayuda a los estudiantes de múltiples formas: brinda confianza para enfrentar exámenes, demuestra que otros ya recorrieron ese camino y transforma ese recorrido en conocimiento compartido, generando una verdadera sensación de apoyo entre alumnos.",
  },
  {
    name: "Facundo J.",
    role: "Alumno de la UNSJ",
    content:
      "Unexo se destaca por su simplicidad de uso, un sistema de puntos que incentiva la colaboración y el potencial de convertirse en una biblioteca académica de alto nivel, pensada para resolver problemas reales de los estudiantes.",
  },
];

/**
 * @component TestimonialCard
 * Renderiza de forma individual la tarjeta de cada testimonio.
 * @param {Testimonial} item - Objeto con la información del testimonio.
 */
const TestimonialCard = ({ item }: { item: Testimonial }) => {
  return (
    <Card.Root maxW="sm" h="full">
      <Card.Body>
        <Stack gap="3" h="100%">
          {/* Sistema de puntuación (5 estrellas) */}
          <HStack gap="1">
            {[...Array(5)].map((_, i) => (
              <Box as={IoStar} key={i} color="yellow.solid" />
            ))}
          </HStack>

          <Card.Description h="100%" color="fg.muted" textStyle="xs">
            {item.content}
          </Card.Description>

          {/* Información del autor */}
          <HStack gap="3" mt="1">
            <Flex w="100%" direction="column" align="flex-end" justify="flex-end" textStyle="sm">
              <Box fontWeight="medium" color="fg">
                {item.name}
              </Box>
              <Box color="fg.muted" textStyle="xs">
                {item.role}
              </Box>
            </Flex>
          </HStack>
        </Stack>
      </Card.Body>
    </Card.Root>
  );
};

/**
 * @component ReviewsSection
 * Sección principal que muestra el carrusel de reseñas y el cintillo de marcas.
 */
export const ReviewsSection = () => {
  return (
    <Flex
      as="section"
      direction="column"
      justify="center"
      align="center"
      gap={{ base: "4", md: "8" }}
      overflow="hidden">
      <Heading as="h2" size={{ base: "2xl", md: "3xl", lg: "4xl" }} textAlign="center">
        Opiniones de nuestra comunidad
      </Heading>

      {/* --- CARRUSEL DE RESEÑAS --- */}
      <Marquee.Root
        w="100%"
        maxW={{ base: "280px", md: "600px", lg: "1240px" }}
        pauseOnInteraction
        py="10"
        css={{
          "--marquee-edge-color": "var(--chakra-colors-gray-100)",
          _dark: {
            "--marquee-edge-color": "var(--chakra-colors-gray-900)",
          },
        }}>
        <Marquee.Edge side="start" color="bg.subtle" />
        <Marquee.Viewport>
          <Marquee.Content>
            {TESTIMONIALS.map((item, i) => (
              <Marquee.Item key={`testimonial-${i}`} px="1rem">
                <TestimonialCard item={item} />
              </Marquee.Item>
            ))}
          </Marquee.Content>
        </Marquee.Viewport>
        <Marquee.Edge side="end" />
      </Marquee.Root>

      {/* --- SECCIÓN DE MARCAS / PARTNERS --- */}
      <Marquee.Root reverse w="100%" maxW={{ base: "280px", md: "600px", lg: "1240px" }}>
        <Marquee.Viewport>
          <Marquee.Content>
            {NEWS_ITEMS.map((item, i) => (
              <Marquee.Item key={i} ps="8">
                <HStack gap="8" textStyle="sm">
                  <Box>{item}</Box>
                  <Circle size="1.5" bg="fg.muted" />
                </HStack>
              </Marquee.Item>
            ))}
          </Marquee.Content>
        </Marquee.Viewport>
      </Marquee.Root>
    </Flex>
  );
};
