import { Link } from "react-router-dom";
import { Flex, Text, Button, Image, Heading } from "@chakra-ui/react";
import { useAuth } from "../../auth/stores/useAuth";

/** * TYPES & INTERFACES
 */
interface StepProps {
  img: string;
  title: string;
  description: string;
  alt: string;
}

/** * CONSTANTS
 * Se mantiene la data fuera del componente para evitar re-renderizados innecesarios
 * y facilitar el mantenimiento.
 */
const STEPS_DATA: StepProps[] = [
  {
    img: "https://res.cloudinary.com/dgtcs3twg/image/upload/v1772054153/step1_y2qpth.png",
    title: "REGISTRATE",
    alt: "registrate",
    description: "Creá tu cuenta y recibí 20 Nexopoints de bienvenida para canjear por material académico.",
  },
  {
    img: "https://res.cloudinary.com/dgtcs3twg/image/upload/v1772054154/step2_gyqqvh.png",
    title: "APORTÁ",
    alt: "aportá",
    description: "Compartí material útil en la plataforma y sumá 5 Nexopoints por cada uno de tus aportes.",
  },
  {
    img: "https://res.cloudinary.com/dgtcs3twg/image/upload/v1772054154/step3_vkeczj.png",
    title: "DESCARGÁ",
    alt: "descargá",
    description: "Usá tus Nexopoints para acceder gratis a recursos generados con IA y por otros estudiantes.",
  },
  {
    img: "https://res.cloudinary.com/dgtcs3twg/image/upload/v1772054154/step4_hog58c.png",
    title: "DONACIONES",
    alt: "donaciones",
    description: "Si descargan tu material, pueden hacer una donación voluntaria para apoyarte.",
  },
];

/** * SUB-COMPONENT: StepCard
 * Representa cada tarjeta individual de la sección.
 */
const StepCard = ({ img, title, description, alt }: StepProps) => (
  <Flex
    className="hover-scale hover-scale-sm"
    p={{ base: "2", md: "4" }}
    w="100%"
    h={{ base: "auto", lg: "320px" }}
    direction={{ base: "row", md: "column" }}
    align="center"
    justify="center"
    gap="4"
    bg="bg.panel"
    borderRadius="md">
    <Image src={img} alt={alt} w="100%" maxW={{ base: "120px", md: "100%" }} borderRadius="md" />
    <Flex p="2" gap="2" direction="column" align="center" justify="center">
      <Text as="h3" fontSize={{ base: "lg", md: "xl", lg: "2xl" }} textAlign="center" fontWeight="medium">
        {title}
      </Text>
      <Text textAlign="center" fontSize={{ base: "xs", lg: "sm" }} color="fg.muted">
        {description}
      </Text>
    </Flex>
  </Flex>
);

/** * MAIN COMPONENT: CardSection
 * Sección principal que renderiza el encabezado, la lista de pasos y el CTA.
 */
export const CardSection = () => {
  const user = useAuth((state) => state.user);
  const ctaLink = user ? "/contribution/create" : "/auth/register";

  return (
    <Flex as="section" direction="column" align="center" gap={{ base: "4", md: "8" }}>
      {/* Título de la sección */}
      <Heading as="h2" size={{ base: "2xl", md: "3xl", lg: "4xl" }} textAlign="center">
        El valor de tus apuntes, al servicio de todos
      </Heading>

      {/* Contenedor de tarjetas */}
      <Flex
        w="100%"
        flexDirection={{ base: "column", md: "row" }}
        justify="space-around"
        alignItems="center"
        gap={{ base: "4", md: "8" }}>
        {STEPS_DATA.map((step) => (
          <StepCard key={step.title} {...step} />
        ))}
      </Flex>

      {/* Botón de llamado a la acción (CTA) */}
      <Button asChild colorPalette="blue" w="fit-content">
        <Link to={ctaLink}>Empieza a ganar dinero</Link>
      </Button>
    </Flex>
  );
};
