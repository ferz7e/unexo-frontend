import { Flex, Accordion, Span, Heading } from "@chakra-ui/react";

/**
 * Interface para los ítems de FAQ.
 * Garantiza la integridad de los datos en el mapeo y el componente hijo.
 */
interface FaqItemData {
  value: string;
  question: string;
  answer: string;
}

/**
 * Datos estáticos de la sección.
 * Se mantienen fuera del componente para optimizar el ciclo de vida de React.
 */
const FAQS_DATA: FaqItemData[] = [
  {
    value: "1",
    question: "¿Qué es un nexopoint y cómo funciona dentro de la plataforma?",
    answer:
      "Un nexopoint es una unidad virtual que utilizamos en la plataforma para incentivar la colaboración entre estudiantes. Funciona como una moneda interna que te permite descargar los aportes creados por otros usuarios. Su finalidad principal es fomentar el intercambio académico y recompensar la participación activa dentro de la comunidad.",
  },
  {
    value: "2",
    question: "¿Para qué sirven los nexopoints dentro de Unexo?",
    answer:
      "Los nexopoints se utilizan como medio de acceso al contenido académico compartido por los usuarios. Cada aporte tiene un costo en puntos, por lo que acumular nexopoints te permite descargar resúmenes, modelos de examen, apuntes y otros materiales subidos por estudiantes de distintas carreras.",
  },
  {
    value: "3",
    question: "¿De qué maneras puedo ganar nexopoints?",
    answer:
      "Obtenés nexopoints cada vez que contribuís con la comunidad. Por cada aporte que subís recibís 5 puntos automáticamente. Además, cada 'me gusta' que otro usuario le dé a tu publicación te suma 1 punto adicional. De esta forma, tu participación y la calidad de tu contenido impactan directamente en tu progreso dentro de la plataforma.",
  },
  {
    value: "4",
    question: "¿Qué tipo de contenido puedo subir y qué restricciones existen?",
    answer:
      "Podés compartir material académico como resúmenes, apuntes, modelos de examen, guías de estudio y otros recursos educativos. El contenido debe ser original o contar con autorización explícita de su creador, y no debe incluir material protegido por derechos de autor sin permiso. La idea es promover el acceso libre y legal al conocimiento.",
  },
  {
    value: "5",
    question: "¿Qué debo hacer si encuentro contenido inapropiado o que no cumple las reglas?",
    answer:
      "Si ves un aporte que considerás inapropiado, incorrecto, ofensivo o que infringe derechos de autor, podés reportarlo directamente desde la misma publicación. El reporte queda registrado y nuestro equipo revisará el caso lo antes posible para tomar las medidas correspondientes.",
  },
  {
    value: "6",
    question: "¿Quién creó Unexo y cómo puedo ponerme en contacto?",
    answer:
      "Unexo fue desarrollado por estudiantes de Sistemas y Programación Web de la Universidad Nacional de San Juan, con el apoyo del CTE de la UNSJ (Centro Tecnológico Educativo)",
  },
  {
    value: "7",
    question: "¿Cuál es el propósito de Unexo y por qué se creó esta plataforma?",
    answer:
      "El objetivo de Unexo es democratizar el acceso al conocimiento académico y brindar igualdad de oportunidades para todos los estudiantes, independientemente de sus recursos. La plataforma busca fomentar la colaboración, facilitar el intercambio de material de estudio y contribuir a reducir la deserción universitaria mediante herramientas gratuitas y comunitarias.",
  },
];

/**
 * Sección de preguntas frecuentes.
 * Componente principal que estructura el layout de la sección mediante Chakra UI.
 */
export const FaqsSection = () => {
  return (
    <Flex as="section" w="100%" direction="column" align="start" justify="center" gap={{ base: "4", md: "8" }}>
      <Heading as="h2" size={{ base: "2xl", md: "3xl", lg: "4xl" }} textAlign="start">
        Preguntas frecuentes
      </Heading>

      <Accordion.Root width="100%" collapsible variant="plain">
        {FAQS_DATA.map((faq) => (
          <FaqItem key={faq.value} {...faq} />
        ))}
      </Accordion.Root>
    </Flex>
  );
};

/**
 * Componente atómico para cada ítem del acordeón.
 */
const FaqItem = ({ value, question, answer }: FaqItemData) => (
  <Accordion.Item value={value}>
    <Accordion.ItemTrigger cursor="pointer" py="2">
      <Span flex="1" textAlign="left" fontWeight="regular" fontSize={{ base: "sm", md: "md" }}>
        {question}
      </Span>
      <Accordion.ItemIndicator />
    </Accordion.ItemTrigger>

    <Accordion.ItemContent>
      <Accordion.ItemBody p="2" color="fg.muted" fontSize={{ base: "xs", md: "sm" }}>
        {answer}
      </Accordion.ItemBody>
    </Accordion.ItemContent>
  </Accordion.Item>
);

export default FaqsSection;
