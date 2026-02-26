import { useEffect } from "react";

import { Flex, Button, Input, Select, Portal, createListCollection } from "@chakra-ui/react";

import { useFilter } from "../store/useFilter";

import SmallSpinner from "../../components/SmallSpinner";

import { FaSearch } from "react-icons/fa";

export const FilterLogs = () => {
  /* =========================
  DESESTRUCTURAR STORE
  ========================= */
  const { getFilteredLogs, setFilteredLogsSelected, resetFilteredLogsState, logSelected, filteredLogsLoading } =
    useFilter();
  /* =========================
  VARIABLES
  ========================= */
  const typeOptions = [
    { value: "userDeleted", label: "User deleted" },
    { value: "userStrike", label: "User strike" },
    { value: "contributionDeleted", label: "Contribution deleted" },
    { value: "updateContributionStatus", label: "Contribution status" },
    { value: "other", label: "Other" },
  ] as const;
  const statusCollection = createListCollection({
    items: [{ label: "Todos", value: "" }, ...typeOptions],
  });

  /* =========================
  AL CARGAR EL COMPONENTE
  ========================= */
  useEffect(() => {
    resetFilteredLogsState();
    getFilteredLogs();
  }, [resetFilteredLogsState, getFilteredLogs]);

  /* =========================
  SUBMIT
  ========================= */
  const handleSearch = () => {
    getFilteredLogs();
  };

  return (
    <Flex maxW="1240px" h={{ base: "auto", md: "36px" }} align="center">
      {filteredLogsLoading ? (
        <SmallSpinner />
      ) : (
        <Flex w="100%" direction={{ base: "column", md: "row" }} gap="4" justify="flex-end">
          <Input
            w={{ base: "100%", md: "80px" }}
            placeholder="Id"
            size="sm"
            type="number"
            value={logSelected.id || ""}
            onChange={(e) => setFilteredLogsSelected("id", e.target.value)}
          />
          <Select.Root
            w={{ base: "100%", md: "160px" }}
            collection={statusCollection}
            value={logSelected.type ? [logSelected.type] : []}
            onValueChange={({ value }) => setFilteredLogsSelected("type", value[0] ?? "")}
            size="sm">
            <Select.HiddenSelect />
            <Select.Control>
              <Select.Trigger cursor="pointer">
                <Select.ValueText placeholder="Tipo" />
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
