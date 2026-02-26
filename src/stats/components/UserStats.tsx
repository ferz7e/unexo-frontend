import { useEffect, useCallback } from "react";
import { Flex, Stat, Heading, Separator } from "@chakra-ui/react";
import { BarSegment, useChart } from "@chakra-ui/charts";

/** Stores & Logic Hooks */
import { useStats } from "../store/useStats";
import { useAuth } from "../../auth/stores/useAuth";

/** UI Components & Feedback */
import BigSpinner from "../../components/BigSpinner";
import ErrorConexion from "../../components/ErrorConexion";

/**
 * UserStats Component
 * Visualiza el resumen de actividad del usuario, incluyendo puntos, sanciones (strikes)
 * y un desglose gráfico de sus contribuciones (subidas, descargadas y guardadas).
 */
export const UserStats = () => {
  // --- Global State Subscriptions ---
  const { user } = useAuth();
  const { userStatsData, userStatsLoading, userStatsError, userStatsSuccess, getUserStats, resetUserStatsState } =
    useStats();

  // --- Handlers & Helpers ---

  /**
   * Renderiza una tarjeta de estadística individual siguiendo el estándar de diseño.
   */
  const renderStat = useCallback(
    (label: string, value?: number | string) => (
      <Flex flex="1" align="center" justify="center">
        <Stat.Root size="lg" gap="0">
          <Stat.Label fontSize="sm" fontWeight="medium">
            {label}
          </Stat.Label>
          <Stat.ValueText fontSize="2xl">{value}</Stat.ValueText>
        </Stat.Root>
      </Flex>
    ),
    [],
  );

  // --- Side Effects ---

  /**
   * Inicialización: Carga las estadísticas del usuario al detectar una sesión activa
   * o al montar el componente.
   */
  useEffect(() => {
    if (user?.id) {
      resetUserStatsState();
      getUserStats(user.id);
    }
  }, [getUserStats, resetUserStatsState, user?.id]);

  // --- Chart Configuration ---

  /**
   * Configuración del gráfico de barras segmentadas para el desglose de contribuciones.
   */
  const contributionChart = useChart({
    sort: { by: "value", direction: "desc" },
    data: [
      {
        name: "Subidas",
        value: userStatsData?.contributionsUploaded || 0,
        color: "purple.600",
      },
      {
        name: "Descargadas",
        value: userStatsData?.contributionsDownloaded || 0,
        color: "blue.600",
      },
      {
        name: "Guardadas",
        value: userStatsData?.contributionsSaved || 0,
        color: "green.600",
      },
    ],
  });

  // --- Render ---
  return (
    <Flex
      p="4"
      w="100%"
      minH="385px"
      maxW={{ base: "100%", md: "316px" }}
      direction="column"
      gap="4"
      bg="bg.panel"
      borderRadius="md">
      <Heading as="h3" size={{ base: "xl", md: "2xl" }}>
        Estadísticas
      </Heading>

      {/* Manejo de estados de carga y error */}
      {userStatsLoading && <BigSpinner />}

      {!userStatsLoading && userStatsError && <ErrorConexion />}

      {/* Vista de éxito: Visualización de datos y gráficos */}
      {!userStatsLoading && userStatsSuccess && userStatsData && (
        <>
          {/* Bloque: Puntos y Sanciones */}
          <Flex p="4" flex="1" direction="column" gap="2" borderRadius="md" bg="bg.subtle">
            <Flex gap="4">
              {renderStat("Nexopoints", userStatsData.points)}
              {renderStat("Strikes", userStatsData.strikes)}
            </Flex>
          </Flex>

          {/* Bloque: Gráfico de Contribuciones */}
          <Flex p="4" flex="1" direction="column" gap="2" borderRadius="md" bg="bg.subtle">
            <Heading as="h4" size={{ base: "lg", md: "xl" }}>
              Contribuciónes
            </Heading>
            <Separator />

            <Flex w="100%" gap="0">
              <BarSegment.Root chart={contributionChart} barSize="4" w="100%" gap="2">
                <BarSegment.Content>
                  <BarSegment.Legend gap="4" textStyle="xs" showPercent />
                  <BarSegment.Value />
                  <BarSegment.Bar gap="0.5" />
                  <BarSegment.Label />
                </BarSegment.Content>
              </BarSegment.Root>
            </Flex>
          </Flex>
        </>
      )}
    </Flex>
  );
};
