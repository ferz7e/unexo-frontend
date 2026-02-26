import { useEffect, useMemo, useCallback } from "react";
import { Flex, Stat, Heading } from "@chakra-ui/react";
import { Chart, BarSegment, useChart } from "@chakra-ui/charts";
import { Cell, Pie, PieChart } from "recharts";

/** Logic Hooks */
import { useStats } from "../store/useStats";

/** UI Components */
import BigSpinner from "../../components/BigSpinner";
import ErrorConexion from "../../components/ErrorConexion";

/**
 * FounderStats Component
 * Centraliza métricas de Contribuciones, Usuarios, Descargas y Reportes.
 * Optimizado para evitar parpadeos en gráficos mediante memoización de data.
 */
export const FounderStats = () => {
  const { founderStatsData, founderStatsLoading, founderStatsError, founderStatsSuccess, getFounderStats } = useStats();

  useEffect(() => {
    getFounderStats();
  }, [getFounderStats]);

  /** * Helper de renderizado de estadísticas
   */
  const renderStat = useCallback(
    (label: string, value?: number | string) => (
      <Flex flex="1" h="76px" align="center" justify="center">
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

  // --- Charts Configuration (Memoized) ---

  const contributionChart = useChart({
    sort: { by: "value", direction: "desc" },
    data: useMemo(
      () => [
        { name: "Activas", value: founderStatsData.contributions.totalActiveContributions, color: "green.600" },
        { name: "Suspendidas", value: founderStatsData.contributions.totalSuspendedContributions, color: "orange.600" },
        { name: "Eliminadas", value: founderStatsData.contributions.totalDeletedContributions, color: "red.600" },
      ],
      [founderStatsData.contributions],
    ),
  });

  const rolesChart = useChart({
    sort: { by: "value", direction: "desc" },
    data: useMemo(
      () => [
        { name: "Usuarios", value: founderStatsData.users.totalUsers, color: "gray.600" },
        { name: "Admins", value: founderStatsData.users.totalAdmins, color: "blue.600" },
        { name: "Founders", value: founderStatsData.users.totalFounders, color: "purple.600" },
      ],
      [founderStatsData.users],
    ),
  });

  const reportChart = useChart({
    sort: { by: "value", direction: "desc" },
    data: useMemo(
      () => [
        { name: "Pendientes", value: founderStatsData.reports.reportsPending, color: "gray.600" },
        { name: "En revisión", value: founderStatsData.reports.reportsReviewing, color: "orange.600" },
        { name: "Resueltos", value: founderStatsData.reports.reportsResolved, color: "green.600" },
      ],
      [founderStatsData.reports],
    ),
  });

  return (
    <Flex p="4" minH="522px" direction="column" gap="4" bg="bg.panel" borderRadius="md">
      <Heading as="h3" size={{ base: "xl", md: "2xl" }}>
        Estadísticas Generales de Unexo
      </Heading>

      {founderStatsLoading && <BigSpinner />}

      {!founderStatsLoading && founderStatsError && <ErrorConexion />}

      {!founderStatsLoading && founderStatsSuccess && (
        <Flex wrap="wrap" gap="4">
          {/* CONTRIBUCIONES */}
          <Flex p="4" flex="1" direction="column" gap="2" borderRadius="md">
            <Heading as="h4" size={{ base: "lg", md: "xl" }}>
              Contribuciones
            </Heading>
            <Flex gap="4">
              {renderStat("Total", founderStatsData.contributions.totalContributions)}
              {renderStat("Recientes (7d)", founderStatsData.contributions.recentContributions7)}
              {renderStat("Recientes (30d)", founderStatsData.contributions.recentContributions30)}
            </Flex>
            <Flex flex="1" gap="4" direction="column">
              <BarSegment.Root chart={contributionChart} barSize="4" w="100%" gap="4">
                <BarSegment.Content>
                  <BarSegment.Legend gap="4" textStyle="xs" showPercent />
                  <Chart.Root boxSize="200px" mx="auto" chart={contributionChart}>
                    <PieChart>
                      <Pie
                        isAnimationActive={false}
                        data={contributionChart.data}
                        dataKey={contributionChart.key("value")}
                        outerRadius={80}
                        innerRadius={0}
                        labelLine={false}>
                        {contributionChart.data.map((item) => (
                          <Cell key={item.name} fill={contributionChart.color(item.color)} />
                        ))}
                      </Pie>
                    </PieChart>
                  </Chart.Root>
                  <BarSegment.Value />
                  <BarSegment.Bar gap="0.5" />
                  <BarSegment.Label />
                </BarSegment.Content>
              </BarSegment.Root>
            </Flex>
          </Flex>

          {/* USUARIOS */}
          <Flex p="4" flex="1" direction="column" gap="2" borderRadius="md">
            <Heading as="h4" size={{ base: "lg", md: "xl" }}>
              Usuarios
            </Heading>
            <Flex gap="4">
              {renderStat("Total", founderStatsData.users.totalClients)}
              {renderStat("Activos", founderStatsData.users.totalActiveUsers)}
              {renderStat("Nuevos (7d)", founderStatsData.users.newUsersLast7Days)}
            </Flex>
            <Flex flex="1" gap="4" direction="column">
              <BarSegment.Root chart={rolesChart} barSize="4" w="100%" gap="2">
                <BarSegment.Content>
                  <BarSegment.Legend gap="4" textStyle="xs" showPercent />
                  <Chart.Root boxSize="200px" mx="auto" chart={rolesChart}>
                    <PieChart>
                      <Pie
                        isAnimationActive={false}
                        data={rolesChart.data}
                        dataKey={rolesChart.key("value")}
                        outerRadius={80}
                        innerRadius={0}
                        labelLine={false}>
                        {rolesChart.data.map((item) => (
                          <Cell key={item.name} fill={rolesChart.color(item.color)} />
                        ))}
                      </Pie>
                    </PieChart>
                  </Chart.Root>
                  <BarSegment.Value />
                  <BarSegment.Bar gap="0.5" />
                  <BarSegment.Label />
                </BarSegment.Content>
              </BarSegment.Root>
            </Flex>
          </Flex>

          {/* DESCARGAS Y REPORTES */}
          <Flex flex="1" direction="column" gap="4" wrap="wrap">
            <Flex p="4" flex="1" direction="column" gap="2" borderRadius="md">
              <Heading as="h4" size={{ base: "lg", md: "xl" }}>
                Descargas
              </Heading>
              <Flex gap="4">
                {renderStat("Total", founderStatsData.downloads.totalDownloads)}
                {renderStat("Últimos (7d)", founderStatsData.downloads.downloadsLast7Days)}
                {renderStat("Últimos (30d)", founderStatsData.downloads.downloadsLast30Days)}
              </Flex>
            </Flex>

            <Flex p="4" flex="1" direction="column" gap="2">
              <Heading as="h4" size={{ base: "lg", md: "xl" }}>
                Reportes
              </Heading>
              <Flex gap="4">{renderStat("Total", founderStatsData.reports.totalReports)}</Flex>
              <Flex w="100%" gap="0">
                <BarSegment.Root chart={reportChart} barSize="4" w="100%" gap="2">
                  <BarSegment.Content>
                    <BarSegment.Legend gap="4" textStyle="xs" showPercent />
                    <BarSegment.Value />
                    <BarSegment.Bar gap="0.5" />
                    <BarSegment.Label />
                  </BarSegment.Content>
                </BarSegment.Root>
              </Flex>
            </Flex>
          </Flex>
        </Flex>
      )}
    </Flex>
  );
};
