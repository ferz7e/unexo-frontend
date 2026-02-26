import { useEffect } from "react";

import { Flex, Button, Input, Select, Portal, createListCollection } from "@chakra-ui/react";

import { useFilter } from "../store/useFilter";

import SmallSpinner from "../../components/SmallSpinner";

import { FaSearch } from "react-icons/fa";

export const FilterAdminContribution = () => {
  /* =========================
  DESESTRUCTURAR STORE
  ========================= */
  const {
    adminSelected,
    setAdminSelected,
    fetchFilteredAdminContributions,
    resetFilterAdminContributionState,
    filteredAdminLoading,
  } = useFilter();

  /* =========================
  VARIABLES
  ========================= */
  const statusOptions = ["active", "suspended", "deleted"];
  const statusCollection = createListCollection({
    items: [{ label: "Todos", value: "" }, ...statusOptions.map((s) => ({ label: s, value: s }))],
  });

  /* =========================
  AL CARGAR EL COMPONENTE
  ========================= */
  useEffect(() => {
    resetFilterAdminContributionState();
    fetchFilteredAdminContributions();
  }, [resetFilterAdminContributionState, fetchFilteredAdminContributions]);

  /* =========================
  SUBMIT
  ========================= */
  const handleSearch = () => {
    fetchFilteredAdminContributions();
  };

  return (
    <Flex maxW="1240px" h={{ base: "auto", md: "36px" }} align="center">
      {filteredAdminLoading ? (
        <SmallSpinner />
      ) : (
        <Flex w="100%" direction={{ base: "column", md: "row" }} gap="4" justify="flex-end">
          {/* Input ID */}
          <Input
            w={{ base: "100%", md: "80px" }}
            placeholder="ID"
            size="sm"
            type="number"
            value={adminSelected.id}
            onChange={(e) => setAdminSelected("id", e.target.value)}
          />

          {/* status */}
          <Select.Root
            w={{ base: "100%", md: "160px" }}
            collection={statusCollection}
            value={adminSelected.status ? [adminSelected.status] : []}
            onValueChange={({ value }) => setAdminSelected("status", value[0] || "")}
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

          {/* Botón Buscar */}
          <Button size="sm" variant="subtle" onClick={handleSearch}>
            <FaSearch />
          </Button>
        </Flex>
      )}
    </Flex>
  );
};
