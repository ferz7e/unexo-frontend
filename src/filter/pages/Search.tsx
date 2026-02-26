import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { Flex, Text, Box, Avatar, Badge, Icon } from "@chakra-ui/react";
import { MdVerified } from "react-icons/md";
import { IoIosMore } from "react-icons/io";

// UI Components
import { ToggleTip } from "../../components/ui/toggle-tip";
import BigSpinner from "../../components/BigSpinner";
import SmallSpinner from "../../components/SmallSpinner";
import ErrorConexion from "../../components/ErrorConexion";

// Shared Components
import { FilterContributions } from "../components/FilterContributions";
import AdLocalSidebar from "../../ad/components/AdLocalSidebar";
import SearchPagination from "../components/SearchPagination";

// Stores & Hooks
import { useFilter } from "../store/useFilter";
import { useAd } from "../../ad/store/useAd";

/**
 * Función de utilidad para truncar texto.
 * Definida fuera del componente para optimizar rendimiento.
 */
const truncate = (text: string, maxLength: number) => {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + ".";
};

/**
 * Vista: Search
 * Gestiona la búsqueda de contribuciones con publicidad lateral.
 */
export default function Search() {
  const navigate = useNavigate();

  const {
    filteredContributions,
    filteredContributionsLoading,
    filteredContributionsSuccess,
    filteredContributionsMeta,
  } = useFilter();

  const { axiosGetAds, resetGetAdsState, ads, getAdsLoading, getAdsError } = useAd();

  // --- Ciclo de Vida ---
  useEffect(() => {
    resetGetAdsState();
    axiosGetAds();
  }, [axiosGetAds, resetGetAdsState]);

  // --- Lógica de Publicidad ---
  const ad_1 = ads?.find((ad) => ad.page === "search" && ad.slot === "sidebar" && ad.order === 1);
  const ad_2 = ads?.find((ad) => ad.page === "search" && ad.slot === "sidebar" && ad.order === 2);

  const renderAd = (ad?: typeof ad_1) => {
    return (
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
  };

  return (
    <Flex w="100%" h="100%" maxW="1240px" direction="column" gap="8">
      {/* Filtro */}
      <FilterContributions />

      <Flex paddingBlock="6" direction={{ base: "column", md: "column", lg: "row" }} alignItems="center" gap="8">
        {/* Ad 1 */}
        {renderAd(ad_1)}

        {/* Contenido Principal */}
        <Flex w="100%" h="600px" direction="column" bg="bg.panel" borderRadius="md" overflow="hidden">
          {filteredContributionsLoading ? (
            <BigSpinner />
          ) : filteredContributionsSuccess ? (
            <Flex h="100%" w="100%" direction="column" gap="2" overflowY="auto" justify="flex-start">
              <Flex bg="bg.subtle" justify="center" align="center">
                <Text py="4" pt="6" px="4" textAlign="center" fontSize="sm" borderRadius="md" color="fg.muted">
                  {filteredContributionsMeta.total} Resultados encontrados
                </Text>
              </Flex>

              {/* Mapeo de resultados */}
              {/* Se eliminó el 'any' usando el tipo inferido del array del store */}
              {filteredContributions.map((item) => {
                const isPrivileged = item.user.role === "founder";

                return (
                  <Flex
                    key={item.id}
                    m="2"
                    p="2"
                    minH="120px"
                    align="center"
                    gap={{ base: "4", md: "8" }}
                    bg="bg.subtle"
                    _hover={{ bg: "bg.muted" }}
                    cursor="pointer"
                    borderRadius="md"
                    onClick={() => navigate(`/contribution/${item.id}`)}>
                    {/* Avatar Section */}
                    <Box position="relative" display="inline-block">
                      <Avatar.Root
                        size={{ base: "lg", md: "xl", lg: "2xl" }}
                        bg={isPrivileged ? "blue.600" : "gray.200"}
                        color="black">
                        <Avatar.Fallback name={item.user.name} />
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

                    {/* Info Section */}
                    <Flex flex="1" direction="column">
                      <Flex
                        w="100%"
                        align="center"
                        justify="space-between"
                        gap="4"
                        fontSize={{ base: "sm", md: "md" }}
                        fontWeight="medium">
                        {/* Title truncation por breakpoints */}
                        <Text display={{ base: "inline-flex", md: "none" }}>{truncate(item.title, 20)}</Text>
                        <Text display={{ base: "none", md: "inline-flex", lg: "none" }}>
                          {truncate(item.title, 40)}
                        </Text>
                        <Text display={{ base: "none", lg: "inline-flex" }}>{truncate(item.title, 20)}</Text>

                        <ToggleTip
                          content={item.title}
                          contentProps={{
                            maxW: "80vw",
                            whiteSpace: "normal",
                            wordBreak: "break-word",
                            transform: "translateX(-16px)",
                          }}>
                          <Icon size="md" cursor="pointer" onClick={(e) => e.stopPropagation()}>
                            <IoIosMore />
                          </Icon>
                        </ToggleTip>
                      </Flex>

                      {/* User Info */}
                      {isPrivileged ? (
                        <Flex direction="row" align="center" gap="2" fontSize={{ base: "xs", md: "sm" }}>
                          <Text>{item.user.name}</Text>
                          <Badge color="white" bg="blue.600">
                            App
                          </Badge>
                        </Flex>
                      ) : (
                        <Text fontSize={{ base: "xs", md: "sm" }}>{truncate(item.user.name, 20)}</Text>
                      )}

                      {/* Stats */}
                      <Text color="gray.500" fontSize={{ base: "2xs", md: "xs" }}>
                        Likes: {item.likesCount}
                      </Text>
                      <Text color="gray.500" fontSize={{ base: "2xs", md: "xs" }}>
                        Descargas: {item.downloadsCount}
                      </Text>
                    </Flex>
                  </Flex>
                );
              })}
            </Flex>
          ) : (
            <Flex gap="2" w="100%" minH="600px" justify="center" align="center">
              <Text color="fg.subtle">No se encontraron resultados</Text>
            </Flex>
          )}

          <SearchPagination />
        </Flex>

        {/* Ad 2 */}
        {renderAd(ad_2)}
      </Flex>
    </Flex>
  );
}
