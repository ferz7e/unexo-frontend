import { useEffect } from "react";

import { Flex, Button, Input, Select, Portal, createListCollection } from "@chakra-ui/react";

import { useFilter } from "../store/useFilter";

import SmallSpinner from "../../components/SmallSpinner";

import { FaSearch } from "react-icons/fa";

export const FilterFounderAds = () => {
  /* =========================
  DESESTRUCTURAR STORE
  ========================= */
  const { getFilteredAds, resetFilteredAdsState, adSelected, setFilteredAdsSelected, filteredAdsLoading } = useFilter();
  /* =========================
  VARIABLES
  ========================= */
  const AD_PAGES = ["register", "login", "landing", "account", "search", "contribution", "dashboard"] as const;
  const pageCollection = createListCollection({
    items: [
      { label: "Todas", value: "" },
      ...AD_PAGES.map((page) => ({
        label: page,
        value: page,
      })),
    ],
  });

  /* =========================
  AL CARGAR EL COMPONENTE
  ========================= */
  useEffect(() => {
    resetFilteredAdsState();
    getFilteredAds();
  }, [resetFilteredAdsState, getFilteredAds]);

  /* =========================
  SUBMIT
  ========================= */
  const handleSearch = () => {
    getFilteredAds();
  };

  return (
    <Flex maxW="1240px" h={{ base: "auto", md: "36px" }} align="center">
      {filteredAdsLoading ? (
        <SmallSpinner />
      ) : (
        <Flex w="100%" direction={{ base: "column", md: "row" }} gap="4" justify="flex-end">
          {/* id */}
          <Input
            w={{ base: "100%", md: "80px" }}
            placeholder="ID"
            size="sm"
            type="number"
            value={adSelected.id || ""}
            onChange={(e) => setFilteredAdsSelected("id", e.target.value)}
          />

          {/* page */}
          <Select.Root
            w={{ base: "100%", md: "160px" }}
            collection={pageCollection}
            value={adSelected.page ? [adSelected.page] : []}
            onValueChange={({ value }) => setFilteredAdsSelected("page", value[0] || "")}
            size="sm">
            <Select.HiddenSelect />

            <Select.Control>
              <Select.Trigger cursor="pointer">
                <Select.ValueText placeholder="Página" />
              </Select.Trigger>

              <Select.IndicatorGroup>
                <Select.Indicator />
              </Select.IndicatorGroup>
            </Select.Control>

            <Portal>
              <Select.Positioner>
                <Select.Content>
                  {pageCollection.items.map((item) => (
                    <Select.Item key={item.value} item={item} cursor="pointer">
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
