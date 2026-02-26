import { Flex } from "@chakra-ui/react";

/** Feature Components */
import { FilterContributions } from "../filter/components/FilterContributions";
import { HeroSection } from "./components/HeroSection";
import { CardSection } from "./components/CardSection";
import { IaSection } from "./components/IaSection";
import { ReviewsSection } from "./components/ReviewsSection";
import { FaqsSection } from "./components/FaqsSection";

/**
 * Home Component
 * Punto de entrada principal de la aplicación.
 * Organiza las secciones clave de la landing page en una disposición vertical (column),
 * gestionando el espaciado responsivo y el ancho máximo del contenedor principal.
 */
export const Home = () => {
  return (
    <Flex w="100%" maxW="1240px" direction="column" gap={{ base: "16", md: "20" }}>
      {/* Sistema de filtrado de contenido */}
      <FilterContributions />

      {/* Sección principal de impacto */}
      <HeroSection />

      {/* Presentación de contribuciones destacadas */}
      <CardSection />

      {/* Sección informativa sobre capacidades de IA */}
      <IaSection />

      {/* Testimonios y reseñas de usuarios */}
      <ReviewsSection />

      {/* Preguntas frecuentes (FAQs) */}
      <FaqsSection />
    </Flex>
  );
};
