import { useEffect, useMemo, useState } from "react";
import { ActionBar, Checkbox, Portal, Table, Flex, Link, Text, Separator } from "@chakra-ui/react";

/** UI Components & Feedback */
import { Tooltip } from "../../components/ui/tooltip";
import BigSpinner from "../../components/BigSpinner";
import ErrorConexion from "../../components/ErrorConexion";

/** Logic Hooks */
import { useFilter } from "../../filter/store/useFilter";

/** Feature Components: Advertising Management */
import UpdateAdBtn from "./UpdateAdBtn";
import AddAdContractBtn from "./AddAdContractBtn";
import UpdateAdContractBtn from "./UpdateAdContractBtn";
import ExtendAdContractBtn from "./ExtendAdContractBtn";

/** Feature Components: CRM / CTA */
import { WhatsAppCtaBtn } from "./WhatsAppCtaBtn";
import { MailCtaBtn } from "./MailCtaBtn";

/** Icons */
import { FaArrowTrendUp } from "react-icons/fa6";

/**
 * FounderAdsTable Component
 * Interfaz de control de alto nivel para la gestión de espacios publicitarios.
 * Permite monitorear el estado de los slots, gestionar contratos comerciales
 * y contactar directamente a los anunciantes.
 */
const FounderAdsTable = () => {
  // --- Store Subscriptions ---
  const { filteredAds, filteredAdsError, filteredAdsLoading } = useFilter();

  // --- Local State ---
  const [selection, setSelection] = useState<number | null>(null);

  // --- Memoized Values ---
  const hasSelection = selection !== null;

  const selectedAd = useMemo(() => filteredAds?.find((item) => item.id === selection), [filteredAds, selection]);

  // --- Side Effects ---

  /**
   * Sincronización de selección: Si los datos se actualizan y el anuncio
   * seleccionado ya no existe en el set actual, se limpia la selección.
   */
  useEffect(() => {
    if (selection !== null) {
      const exists = filteredAds?.some((item) => item.id === selection);
      if (!exists) setSelection(null);
    }
  }, [filteredAds, selection]);

  // --- Row Rendering ---
  const rows = useMemo(() => {
    return filteredAds?.map((item) => (
      <Table.Row key={item.id} data-selected={selection === item.id ? "" : undefined} fontSize="xs">
        <Table.Cell p="0">
          <Flex h="48px" mx="4" align="center">
            <Checkbox.Root
              size="sm"
              aria-label="Select row"
              checked={selection === item.id}
              onCheckedChange={(changes) => setSelection(changes.checked ? item.id : null)}>
              <Checkbox.HiddenInput />
              <Checkbox.Control cursor="pointer" />
            </Checkbox.Root>
          </Flex>
        </Table.Cell>

        <Table.Cell p="0">
          <Flex h="48px" mx="4" align="center">
            {item.id}
          </Flex>
        </Table.Cell>

        <Table.Cell p="0">
          <Flex h="48px" mx="4" align="center">
            {item.isActive ? "Activo" : "Inactivo"}
          </Flex>
        </Table.Cell>

        <Table.Cell p="0">
          <Flex h="48px" mx="4" align="center">
            {item.page}
          </Flex>
        </Table.Cell>

        <Table.Cell p="0">
          <Flex h="48px" mx="4" align="center">
            {item.slot}
          </Flex>
        </Table.Cell>

        <Table.Cell p="0">
          <Flex h="48px" mx="4" align="center">
            {item.order}
          </Flex>
        </Table.Cell>

        {/* Recursos Visuales y Links */}
        <Table.Cell p="0">
          <Flex h="48px" mx="4" align="center">
            {item.imageDesktop ? (
              <Link href={item.imageDesktop} target="_blank" rel="noopener noreferrer">
                <FaArrowTrendUp />
              </Link>
            ) : (
              "-"
            )}
          </Flex>
        </Table.Cell>

        <Table.Cell p="0">
          <Flex h="48px" mx="4" align="center">
            {item.imageMobile ? (
              <Link href={item.imageMobile} target="_blank" rel="noopener noreferrer">
                <FaArrowTrendUp />
              </Link>
            ) : (
              "-"
            )}
          </Flex>
        </Table.Cell>

        <Table.Cell p="0">
          <Flex h="48px" mx="4" align="center">
            {item.targetUrl ? (
              <Link href={item.targetUrl} target="_blank" rel="noopener noreferrer">
                <FaArrowTrendUp />
              </Link>
            ) : (
              "-"
            )}
          </Flex>
        </Table.Cell>

        {/* Información Comercial */}
        <Table.Cell p="0">
          <Flex h="48px" mx="4" align="center">
            {item.contractId ?? "-"}
          </Flex>
        </Table.Cell>

        <Table.Cell p="0">
          <Flex h="48px" mx="4" align="center">
            {item.advertiserId ?? "-"}
          </Flex>
        </Table.Cell>

        <Table.Cell p="0">
          <Flex h="48px" mx="4" align="center">
            {item.advertiserName ?? "-"}
          </Flex>
        </Table.Cell>

        <Table.Cell p="0">
          <Flex h="48px" mx="4" align="center">
            {item.price ?? "-"}
          </Flex>
        </Table.Cell>

        <Table.Cell p="0">
          <Flex h="48px" mx="4" align="center">
            {item.startDate ? new Date(item.startDate).toLocaleDateString() : "-"}
          </Flex>
        </Table.Cell>

        <Table.Cell p="0">
          <Flex h="48px" mx="4" align="center">
            {item.endDate ? new Date(item.endDate).toLocaleDateString() : "-"}
          </Flex>
        </Table.Cell>

        <Table.Cell p="0">
          <Flex h="48px" mx="4" align="center">
            {item.status ?? "-"}
          </Flex>
        </Table.Cell>
      </Table.Row>
    ));
  }, [filteredAds, selection]);

  // --- Main Render ---
  return (
    <Flex mt="4" h="400px" w="100%" align="flex-start" justify="center" overflow="auto">
      {filteredAdsLoading ? (
        <BigSpinner />
      ) : filteredAdsError ? (
        <ErrorConexion />
      ) : (
        <Flex w="100%" maxW={{ base: "300px", md: "800px", lg: "100%" }} direction="column">
          <Table.Root variant="outline" fontSize="xs">
            <Table.Header>
              <Table.Row>
                <Table.ColumnHeader w="1%" />
                <Table.ColumnHeader w="1%">ID</Table.ColumnHeader>
                <Table.ColumnHeader w="1%">Estado</Table.ColumnHeader>
                <Table.ColumnHeader w="auto">Página</Table.ColumnHeader>
                <Table.ColumnHeader w="1%">Slot</Table.ColumnHeader>
                <Table.ColumnHeader w="1%">Orden</Table.ColumnHeader>
                <Table.ColumnHeader w="1%">
                  <Tooltip content="Imagen Desktop">
                    <Text cursor="pointer">Img.D</Text>
                  </Tooltip>
                </Table.ColumnHeader>
                <Table.ColumnHeader w="1%">
                  <Tooltip content="Imagen Mobile">
                    <Text cursor="pointer">Img.M</Text>
                  </Tooltip>
                </Table.ColumnHeader>
                <Table.ColumnHeader w="1%">LinkAd</Table.ColumnHeader>
                <Table.ColumnHeader w="1%">
                  <Tooltip content="ID Contrato">
                    <Text cursor="pointer">C.ID</Text>
                  </Tooltip>
                </Table.ColumnHeader>
                <Table.ColumnHeader w="1%">
                  <Tooltip content="ID Anunciante">
                    <Text cursor="pointer">A.ID</Text>
                  </Tooltip>
                </Table.ColumnHeader>
                <Table.ColumnHeader w="10%">Anunciante</Table.ColumnHeader>
                <Table.ColumnHeader w="1%">Precio</Table.ColumnHeader>
                <Table.ColumnHeader w="1%">Inicio</Table.ColumnHeader>
                <Table.ColumnHeader w="1%">Fin</Table.ColumnHeader>
                <Table.ColumnHeader w="10%">
                  <Tooltip content="Estado del contrato">
                    <Text cursor="pointer">E.C</Text>
                  </Tooltip>
                </Table.ColumnHeader>
              </Table.Row>
            </Table.Header>

            <Table.Body>{rows}</Table.Body>
          </Table.Root>

          {/* ActionBar: Gestión Integral de Ads y Contratos */}
          <ActionBar.Root open={hasSelection && !!selectedAd}>
            <Portal>
              <ActionBar.Positioner>
                <ActionBar.Content>
                  <Flex direction={{ base: "column", md: "row" }} gap="4" align="center">
                    {/* Acciones de Diseño/Configuración */}
                    <Flex align="center" gap="2">
                      <Tooltip content="Configuración de Anuncio">
                        <Text fontWeight="medium" cursor="pointer">
                          Ad:
                        </Text>
                      </Tooltip>
                      {selectedAd && <UpdateAdBtn ad={selectedAd} />}
                    </Flex>

                    <Separator orientation={{ base: "horizontal", md: "vertical" }} h={{ base: "0", md: "12" }} />

                    {/* Gestión de Contrato Comercial */}
                    <Flex align="center" gap="2">
                      <Tooltip content="Gestión de Contrato">
                        <Text fontWeight="medium" cursor="pointer">
                          C:
                        </Text>
                      </Tooltip>
                      <Flex gap="1">
                        {selectedAd && <AddAdContractBtn id={selectedAd.id} />}
                        {selectedAd?.contractId != null && selectedAd.status != null && selectedAd.price != null && (
                          <UpdateAdContractBtn id={selectedAd.id} status={selectedAd.status} price={selectedAd.price} />
                        )}
                        {selectedAd?.status === "active" && <ExtendAdContractBtn id={selectedAd.id} />}
                      </Flex>
                    </Flex>

                    <Separator orientation={{ base: "horizontal", md: "vertical" }} h={{ base: "0", md: "12" }} />

                    {/* Comunicación con Anunciante */}
                    <Flex align="center" gap="2">
                      <Tooltip content="Contacto Directo">
                        <Text fontWeight="medium" cursor="pointer">
                          A:
                        </Text>
                      </Tooltip>
                      <Flex gap="1">
                        {selectedAd && (
                          <>
                            <WhatsAppCtaBtn tel={selectedAd.advertiserPhone} />
                            <MailCtaBtn mail={selectedAd.advertiserEmail} />
                          </>
                        )}
                      </Flex>
                    </Flex>
                  </Flex>
                </ActionBar.Content>
              </ActionBar.Positioner>
            </Portal>
          </ActionBar.Root>
        </Flex>
      )}
    </Flex>
  );
};

export default FounderAdsTable;
