import { useEffect } from "react";

import { Flex, Button, Input, Select, Portal, createListCollection } from "@chakra-ui/react";

import { useFilter } from "../store/useFilter";

import SmallSpinner from "../../components/SmallSpinner";

import { FaSearch } from "react-icons/fa";

export const FilterAdminUser = () => {
  /* =========================
  DESESTRUCTURAR STORE
  ========================= */
  const {
    adminUsersSelected,
    setAdminUsersSelected,
    fetchFilteredAdminUsers,
    resetFilterAdminUsersState,
    filteredAdminUsersLoading,
  } = useFilter();

  /* =========================
  VARIABLES
  ========================= */
  const strikesOptions = ["0", "1", "2"];
  // list collection
  const strikesCollection = createListCollection({
    items: [{ label: "Todos", value: "" }, ...strikesOptions.map((s) => ({ label: s, value: s }))],
  });

  /* =========================
  AL CARGAR EL COMPONENTE
  ========================= */
  useEffect(() => {
    resetFilterAdminUsersState();
    fetchFilteredAdminUsers();
  }, [resetFilterAdminUsersState, fetchFilteredAdminUsers]);

  /* =========================
  SUBMIT
  ========================= */
  const handleSearch = () => {
    fetchFilteredAdminUsers();
  };

  return (
    <Flex maxW="1240px" h={{ base: "auto", md: "36px" }} align="center">
      {filteredAdminUsersLoading ? (
        <SmallSpinner />
      ) : (
        <Flex w="100%" direction={{ base: "column", md: "row" }} gap="4" justify="flex-end">
          {/* Input ID */}
          <Input
            w={{ base: "100%", md: "80px" }}
            placeholder="ID"
            size="sm"
            type="number"
            value={adminUsersSelected.id}
            onChange={(e) => setAdminUsersSelected("id", e.target.value)}
          />

          {/* status */}
          <Select.Root
            w={{ base: "100%", md: "160px" }}
            collection={strikesCollection}
            value={adminUsersSelected.strikes ? [adminUsersSelected.strikes] : []}
            onValueChange={({ value }) => setAdminUsersSelected("strikes", value[0] || "")}
            size="sm">
            <Select.HiddenSelect />

            <Select.Control>
              <Select.Trigger cursor="pointer">
                <Select.ValueText placeholder="Strikes" />
              </Select.Trigger>
              <Select.IndicatorGroup>
                <Select.Indicator />
              </Select.IndicatorGroup>
            </Select.Control>

            <Portal>
              <Select.Positioner>
                <Select.Content>
                  {strikesCollection.items.map((item) => (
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
