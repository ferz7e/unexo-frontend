import { useEffect } from "react";
import { useFilter } from "../store/useFilter";
import { Flex, Button, Input, Select, Portal, createListCollection } from "@chakra-ui/react";
import SmallSpinner from "../../components/SmallSpinner";
import { FaSearch } from "react-icons/fa";

export const FilterReport = () => {
  /* =========================
  DESESTRUCTURAR STORE
  ========================= */
  const {
    fetchFilteredReports,
    resetFilteredReportsState,
    reportSelected,
    setFilteredReportsSelected,
    filteredReportsLoading,
  } = useFilter();

  /* =========================
  VARIABLES
  ========================= */
  const statusOptions = ["pending", "reviewing", "resolved"];
  const REPORT_REASONS = [
    { id: 1, label: "Contenido inapropiado" },
    { id: 2, label: "Enlace o archivo peligroso" },
    { id: 3, label: "Aporte malicioso o dañino" },
    { id: 4, label: "Conducta abusiva o ilegal" },
  ] as const;
  const reasonCollection = createListCollection({
    items: [
      { label: "Todos", value: "" },
      ...REPORT_REASONS.map((r) => ({
        label: r.label,
        value: String(r.id),
      })),
    ],
  });
  const statusCollection = createListCollection({
    items: [{ label: "Todos", value: "" }, ...statusOptions.map((s) => ({ label: s, value: s }))],
  });

  /* =========================
  AL CARGAR EL COMPONENTE
  ========================= */
  useEffect(() => {
    resetFilteredReportsState();
    fetchFilteredReports();
  }, [resetFilteredReportsState, fetchFilteredReports]);

  /* SUBMIT
  ============================================ */
  const handleSearch = () => {
    fetchFilteredReports();
  };

  return (
    <Flex maxW="1240px" h={{ base: "auto", md: "36px" }} align="center">
      {filteredReportsLoading ? (
        <SmallSpinner />
      ) : (
        <Flex w="100%" direction={{ base: "column", md: "row" }} gap="4" justify="flex-end">
          {/* id */}
          <Input
            w={{ base: "100%", md: "80px" }}
            placeholder="ID"
            size="sm"
            type="number"
            value={reportSelected.id}
            onChange={(e) => setFilteredReportsSelected("id", e.target.value)}
          />

          {/* contributionId */}
          <Input
            w={{ base: "100%", md: "80px" }}
            placeholder="C.ID"
            size="sm"
            type="number"
            value={reportSelected.contributionId}
            onChange={(e) => setFilteredReportsSelected("contributionId", e.target.value)}
          />

          {/* reason */}
          <Select.Root
            w={{ base: "100%", md: "160px" }}
            collection={reasonCollection}
            value={reportSelected.reason ? [String(reportSelected.reason)] : []}
            onValueChange={({ value }) => setFilteredReportsSelected("reason", value[0] || "")}
            size="sm">
            <Select.HiddenSelect />

            <Select.Control>
              <Select.Trigger cursor="pointer">
                <Select.ValueText placeholder="Motivo" />
              </Select.Trigger>

              <Select.IndicatorGroup>
                <Select.Indicator />
              </Select.IndicatorGroup>
            </Select.Control>

            <Portal>
              <Select.Positioner>
                <Select.Content>
                  {reasonCollection.items.map((item) => (
                    <Select.Item key={item.value} item={item} cursor="pointer">
                      {item.label}
                    </Select.Item>
                  ))}
                </Select.Content>
              </Select.Positioner>
            </Portal>
          </Select.Root>

          {/* report status */}
          <Select.Root
            w={{ base: "100%", md: "160px" }}
            collection={statusCollection}
            value={reportSelected.reportStatus ? [reportSelected.reportStatus] : []}
            onValueChange={({ value }) => setFilteredReportsSelected("reportStatus", value[0] || "")}
            size="sm">
            <Select.HiddenSelect />

            <Select.Control>
              <Select.Trigger cursor="pointer">
                <Select.ValueText placeholder="Estado" />
              </Select.Trigger>

              <Select.IndicatorGroup>
                <Select.Indicator />
              </Select.IndicatorGroup>
            </Select.Control>

            <Portal>
              <Select.Positioner>
                <Select.Content>
                  {statusCollection.items.map((item) => (
                    <Select.Item item={item} key={item.value} cursor="pointer">
                      {item.label}
                    </Select.Item>
                  ))}
                </Select.Content>
              </Select.Positioner>
            </Portal>
          </Select.Root>

          <Button size="sm" variant="subtle" onClick={handleSearch}>
            <FaSearch />
          </Button>
        </Flex>
      )}
    </Flex>
  );
};
