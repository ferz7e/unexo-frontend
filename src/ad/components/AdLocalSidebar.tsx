import { Flex, Image, Link, Text, Box } from "@chakra-ui/react";

/**
 * Props para el componente de publicidad.
 */
interface AdProps {
  imageDesktop?: string | null;
  imageMobile?: string | null;
  targetUrl?: string | null;
  adStatus?: "pending" | "active" | "expired" | "canceled" | null;
}

/**
 * Estado por defecto cuando no hay un anuncio activo para mostrar.
 * Provee medios de contacto para potenciales anunciantes.
 */
function AdPlaceholder() {
  const CONTACT_INFO = {
    email: {
      label: "contacto@unexo.demo",
      href: "mailto:contacto@unexo.demo",
    },
    instagram: {
      label: "Seguinos en Instagram",
      href: "https://www.instagram.com/unexoapp/",
    },
  };

  return (
    <Flex
      w="100%"
      h="100%"
      direction="column"
      align="center"
      justify="center"
      bg="bg.panel"
      textAlign="center"
      borderRadius="md"
      fontSize="xs"
      p="4">
      <Text mb="1" color="fg.muted" fontWeight="bold">
        ANUNCIÁ TU NEGOCIO GRATIS
      </Text>

      {Object.values(CONTACT_INFO).map((item) => (
        <Link
          key={item.href}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          _hover={{ textDecoration: "underline" }}>
          <Text color="fg.subtle">{item.label}</Text>
        </Link>
      ))}
    </Flex>
  );
}

/**
 * Renderiza la imagen del anuncio con soporte para diseño responsivo (Desktop/Mobile).
 */
function AdImage({ imageDesktop, imageMobile }: Pick<AdProps, "imageDesktop" | "imageMobile">) {
  return (
    <Box w="100%" h="100%" overflow="hidden" borderRadius="md">
      {/* Vista Desktop */}
      <Image
        w="100%"
        h="100%"
        display={{ base: "none", lg: "block" }}
        src={imageDesktop ?? undefined}
        alt="Publicidad Unexo Desktop"
        objectFit="cover"
        loading="lazy"
      />

      {/* Vista Mobile (Fallback al desktop si no hay imagen mobile específica) */}
      <Image
        w="100%"
        h="100%"
        display={{ base: "block", lg: "none" }}
        src={imageMobile ?? imageDesktop ?? undefined}
        alt="Publicidad Unexo Mobile"
        objectFit="cover"
        loading="lazy"
      />
    </Box>
  );
}

/**
 * Componente Principal: AdLocalSidebar
 * Gestiona la visualización de anuncios en la barra lateral basándose en el estado y disponibilidad.
 */
export default function AdLocalSidebar({ imageDesktop, imageMobile, targetUrl, adStatus }: AdProps) {
  // 1. Validación de disponibilidad: Si no es activo o no hay imágenes, mostramos el placeholder
  const hasImages = Boolean(imageDesktop || imageMobile);
  const isActive = adStatus === "active";

  if (!isActive || !hasImages) {
    return <AdPlaceholder />;
  }

  // 2. Renderizado con enlace (Si existe URL de destino)
  if (targetUrl) {
    return (
      <Link href={targetUrl} target="_blank" rel="noopener noreferrer" w="100%" h="100%" display="block">
        <AdImage imageDesktop={imageDesktop} imageMobile={imageMobile} />
      </Link>
    );
  }

  // 3. Renderizado de imagen simple (Sin redirección)
  return <AdImage imageDesktop={imageDesktop} imageMobile={imageMobile} />;
}
