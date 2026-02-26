import { useEffect, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Text, Flex, Avatar, Badge, Icon, Box, IconButton } from "@chakra-ui/react";
import { MdVerified } from "react-icons/md";
import { FaShareAlt } from "react-icons/fa";

/** UI Components & Feedback */
import { toaster } from "../../components/ui/toaster";
import BigSpinner from "../../components/BigSpinner";
import SmallSpinner from "../../components/SmallSpinner";
import ErrorConexion from "../../components/ErrorConexion";

/** Feature Components */
import LikeBtn from "../../like/components/LikeBtn";
import ReportBtn from "../../report/components/ReportBtn";
import SavedContributionBtn from "../../savedContribution/components/SavedContributionBtn";
import DownloadContributionBtn from "../../downloadContribution/components/DownloadContributionBtn";
import AdLocalSidebar from "../../ad/components/AdLocalSidebar";
import DonateBtn from "../../monetization/components/DonateBtn";

/** Stores & Hooks */
import { useContribution } from "../store/useContribution";
import { useDownloadContribution } from "../../downloadContribution/store/useDownloadContribution";
import { useAd } from "../../ad/store/useAd";

/**
 * Contribution Page Component
 * Visualiza el detalle de un aporte académico, gestiona la carga de anuncios
 * dinámicos y permite interacciones sociales (like, guardar, compartir).
 */
export default function Contribution() {
  const { id } = useParams();
  const navigate = useNavigate();

  // --- Store Subscriptions ---
  const { contributionData, contributionLoading, contributionError, fetchContribution } = useContribution();

  const { resetDownloadState } = useDownloadContribution();

  const { axiosGetAds, resetGetAdsState, ads, getAdsLoading, getAdsError } = useAd();

  // --- Handlers & Helpers ---

  /**
   * Genera el texto formateado y abre la interfaz de WhatsApp para compartir.
   */
  const handleShareWhatsapp = useCallback(() => {
    const url = window.location.href;
    const text =
      `Título: ${contributionData?.title || "Mirá este aporte"}\n` +
      `-----\n` +
      `Autor: ${contributionData?.user.name || "Usuario"}\n` +
      `-----\n` +
      `Link: ${url}`;

    const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }, [contributionData]);

  /**
   * Determina si el usuario tiene rol de fundador para aplicar estilos visuales.
   */
  const isPrivileged = contributionData?.user.role === "founder";

  // --- Side Effects ---

  /**
   * Carga inicial de la contribución y limpieza de estados de descarga.
   */
  useEffect(() => {
    if (id) fetchContribution(id);
    resetDownloadState();
  }, [fetchContribution, id, resetDownloadState]);

  /**
   * Gestión del ciclo de vida de los anuncios.
   */
  useEffect(() => {
    resetGetAdsState();
    axiosGetAds();
  }, [axiosGetAds, resetGetAdsState]);

  /**
   * Observador de errores de carga: Notifica al usuario y redirige en caso de fallo.
   */
  useEffect(() => {
    if (contributionError) {
      toaster.create({
        title: "Error al cargar la contribución",
        type: "error",
      });
      navigate(`/404?msg=${encodeURIComponent("Error al cargar la contribución")}`);
      resetDownloadState();
    }
  }, [contributionError, resetDownloadState, navigate]);

  // --- Ad Logic & Rendering ---

  const ad_1 = ads?.find((ad) => ad.page === "contribution" && ad.slot === "sidebar" && ad.order === 1);
  const ad_2 = ads?.find((ad) => ad.page === "contribution" && ad.slot === "sidebar" && ad.order === 2);

  /**
   * Renderiza un espacio publicitario con manejo de estados de carga y error.
   */
  const renderAd = (ad?: typeof ad_1) => (
    <Flex
      w="100%"
      maxW={{ base: "320px", md: "300px" }}
      h={{ base: "100px", lg: "600px" }}
      direction="column"
      align="center"
      justify="center">
      {getAdsLoading ? (
        <SmallSpinner />
      ) : !getAdsLoading && getAdsError ? (
        <ErrorConexion />
      ) : (
        <AdLocalSidebar
          imageDesktop={ad?.imageDesktop}
          imageMobile={ad?.imageMobile}
          targetUrl={ad?.targetUrl}
          adStatus={ad?.adStatus ?? null}
        />
      )}
    </Flex>
  );

  return (
    <Flex w="100%" h="calc(100dvh - 144px)" maxW="1240px" direction="column" justify="center" gap="8">
      <Flex gap="8" direction={{ base: "column", md: "column", lg: "row" }} alignItems="center">
        {/* Slot de Anuncio Izquierdo */}
        {renderAd(ad_1)}

        {/* Panel Central de Contenido */}
        <Flex
          as="section"
          p="4"
          w="100%"
          h="600px"
          direction="column"
          bg="bg.panel"
          borderRadius="md"
          overflow="hidden">
          {contributionLoading ? (
            <BigSpinner />
          ) : (
            <Flex direction="column" p="4" gap="4" overflow="auto">
              {/* Navegación de Categorías (Breadcrumbs) */}
              <Text fontSize="2xs" color="fg.subtle">
                {[
                  contributionData?.faculty.name,
                  contributionData?.degree.name,
                  contributionData?.academicYear.name,
                  contributionData?.subject.name,
                ].join(" > ")}
              </Text>

              {/* Header: Información del Autor */}
              <Flex direction="column" gap="2" align="center" justify="center">
                <Box position="relative">
                  <Avatar.Root size={{ base: "lg", md: "xl", lg: "2xl" }} bg={isPrivileged ? "blue.600" : "gray.200"}>
                    <Avatar.Fallback name={contributionData?.user.name} />
                    <Avatar.Image
                      src={
                        isPrivileged
                          ? "https://res.cloudinary.com/dgtcs3twg/image/upload/v1772054866/5_ixw3aa.png"
                          : undefined
                      }
                    />
                  </Avatar.Root>

                  {isPrivileged && (
                    <Icon
                      position="absolute"
                      top="-1"
                      right="-2"
                      p="1"
                      bg="bg.panel"
                      color="blue.600"
                      borderRadius="full"
                      size={{ base: "md", md: "lg", lg: "xl" }}>
                      <MdVerified />
                    </Icon>
                  )}
                </Box>

                <Flex direction="row" align="center" gap="2" fontSize={{ base: "md", md: "lg" }}>
                  <Text>{contributionData?.user.name}</Text>
                  {isPrivileged && (
                    <Badge color="white" bg="blue.600" fontWeight="medium">
                      App
                    </Badge>
                  )}
                </Flex>
              </Flex>

              {/* Cuerpo: Información Técnica del Aporte */}
              <Flex direction="column" gap="2">
                <Text
                  w="100%"
                  maxW={{ base: "300px", md: "100%" }}
                  fontSize={{ base: "mg", md: "lg" }}
                  fontWeight="medium">
                  {contributionData?.title}
                </Text>

                <Flex gap="2" fontWeight="medium" fontSize={{ base: "xs", md: "sm" }}>
                  <Text>Descargas:</Text>
                  <Text color="fg.muted">{contributionData?.downloadsCount}</Text>
                </Flex>

                <Flex gap="2" fontWeight="medium" fontSize={{ base: "xs", md: "sm" }}>
                  <Text>Tipo de aporte:</Text>
                  <Text color="fg.muted">{contributionData?.type.name}</Text>
                </Flex>

                <Flex
                  w="100%"
                  maxW={{ base: "300px", md: "600px", lg: "100%" }}
                  direction="column"
                  gap="2"
                  fontWeight="medium"
                  fontSize={{ base: "xs", md: "sm" }}>
                  <Text>Descripción:</Text>
                  <Text color="fg.muted">{contributionData?.description}</Text>
                </Flex>
              </Flex>

              {/* Acciones: Reacciones y Social */}
              <Flex align="center" justify="space-between">
                <Flex gap="2" wrap="wrap">
                  <LikeBtn />
                  <SavedContributionBtn />
                  <ReportBtn />
                </Flex>
                <Flex gap="2" wrap="wrap">
                  <DonateBtn
                    donationCafesitoUrl={contributionData?.user.cafesitoUrl || undefined}
                    donationAliasCbu={contributionData?.user.aliasCbu || "-"}
                  />
                  <IconButton
                    p="2"
                    size="xs"
                    borderRadius="full"
                    variant="subtle"
                    color="green.600"
                    onClick={handleShareWhatsapp}>
                    <FaShareAlt />
                  </IconButton>
                </Flex>
              </Flex>

              {/* Acción Principal: Descarga */}
              <Flex my="4" w="100%" justify="center">
                <DownloadContributionBtn />
              </Flex>
            </Flex>
          )}
        </Flex>

        {/* Slot de Anuncio Derecho */}
        {renderAd(ad_2)}
      </Flex>
    </Flex>
  );
}
