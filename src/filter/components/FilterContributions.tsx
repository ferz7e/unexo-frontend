import { useEffect, useMemo, useCallback, memo } from "react";
import { useNavigate } from "react-router-dom";
import { Flex, Button, Text, Menu, Portal, useBreakpointValue, Heading } from "@chakra-ui/react";
import { useFilter } from "../store/useFilter";
import { useData } from "../../store/useData";
import SmallSpinner from "../../components/SmallSpinner";
import ErrorConexion from "../../components/ErrorConexion";
import { LuChevronDown } from "react-icons/lu";

// --- INTERFACES ---

interface CollectionItem {
  label: string;
  value: string;
}

interface FilterItemProps {
  label: string;
  items: CollectionItem[];
  value: string;
  onSelect: (val: string) => void;
  disabled?: boolean;
}

// --- UTILIDADES ---

/**
 * Acorta el texto para mantener la estética de los botones tipo "pill".
 */
const truncate = (text: string, limit: number): string =>
  text.length > limit ? `${text.substring(0, limit)}...` : text;

/**
 * Convierte camelCase o strings planos a formato Título con espacios.
 * Ej: "ingenieriaSistemas" -> "Ingenieria Sistemas"
 */
const formatTypeLabel = (str: string): string => {
  if (!str) return "";
  return str
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (s) => s.toUpperCase())
    .trim();
};

/**
 * FilterItem: Componente de selección optimizado con React.memo para evitar
 * re-renders innecesarios cuando otros filtros cambian.
 */
const FilterItem = memo(({ label, items, value, onSelect, disabled }: FilterItemProps) => {
  const activeItem = items.find((i) => String(i.value) === String(value));

  // Adaptabilidad: El límite de caracteres varía según el tamaño de pantalla
  const truncateLimit = useBreakpointValue({ base: 14, md: 18, lg: 24 }) ?? 20;

  const hasSelection = activeItem && activeItem.value !== "";
  const displayLabel = hasSelection ? truncate(activeItem.label, truncateLimit) : label;

  return (
    <Menu.Root onSelect={(details) => onSelect(details.value)} positioning={{ placement: "bottom" }}>
      <Menu.Trigger asChild>
        <Flex
          as="button"
          px="4"
          py="2"
          w="100%"
          maxW="160px"
          align="center"
          justify="space-between"
          gap="2"
          border="1px solid"
          borderColor={hasSelection ? "blue.600" : "gray.200"}
          borderRadius="full"
          cursor={disabled ? "not-allowed" : "pointer"}
          opacity={disabled ? 0.4 : 1}
          pointerEvents={disabled ? "none" : "auto"}
          transition="all 0.25s cubic-bezier(0.4, 0, 0.2, 1)"
          _hover={
            !disabled
              ? {
                  borderColor: "blue.200",
                  transform: "translateY(-1px)",
                }
              : {}
          }
          _active={{ transform: "translateY(0)" }}>
          <Text
            fontSize="sm"
            fontWeight={hasSelection ? "medium" : "regular"}
            color={hasSelection ? "blue.600" : "gray.600"}
            lineClamp={1}>
            {displayLabel}
          </Text>

          <LuChevronDown
            size="16"
            style={{
              color: hasSelection ? "#2563eb" : "#a1a1aa",
            }}
          />
        </Flex>
      </Menu.Trigger>

      {!disabled && (
        <Portal>
          <Menu.Positioner zIndex="popover">
            <Menu.Content p="2" w="100%" maxW="220px" borderRadius="xl">
              {items.map((item) => (
                <Menu.Item
                  key={item.value}
                  value={item.value}
                  cursor="pointer"
                  _hover={{ bg: "bg.info", color: "blue.600" }}>
                  {item.label}
                </Menu.Item>
              ))}
            </Menu.Content>
          </Menu.Positioner>
        </Portal>
      )}
    </Menu.Root>
  );
});

FilterItem.displayName = "FilterItem";

/**
 * Componente Principal: Maneja la lógica de filtrado anidado de contribuciones académicas.
 */
export const FilterContributions = () => {
  const navigate = useNavigate();

  // Acceso a estados globales (Filtros y Datos maestros)
  const { fetchFilteredContributions, selected, setSelected } = useFilter();
  const { fetchStaticData, staticData, staticDataLoading, staticDataSuccess } = useData();

  // Carga inicial de datos (Facultades, Carreras, etc.)
  useEffect(() => {
    fetchStaticData();
  }, [fetchStaticData]);

  /**
   * Ejecuta la búsqueda y redirige al usuario a la vista de resultados.
   */
  const handleSearch = useCallback(() => {
    fetchFilteredContributions();
    navigate("/filter/search");
  }, [fetchFilteredContributions, navigate]);

  /**
   * Lógica de Filtrado Dependiente:
   * Mapea y filtra las opciones basándose en la selección del nivel anterior
   * (Ej: Solo mostrar carreras de la facultad seleccionada).
   */
  const collections = useMemo(() => {
    if (!staticData) return null;

    const { types, faculties, degrees, years, subjects } = staticData;

    return {
      types: {
        items: [
          { label: "Caulquier tipo", value: "" },
          ...types.map((t) => ({ label: formatTypeLabel(t.name), value: t.id.toString() })),
        ],
      },
      faculties: {
        items: [
          { label: "Cualquier Facultad", value: "" },
          ...faculties.map((f) => ({ label: f.name, value: f.id.toString() })),
        ],
      },
      degrees: {
        items: [
          { label: "Carrera", value: "" },
          ...degrees
            .filter((d) => !selected.faculty || d.facultyId === Number(selected.faculty))
            .map((d) => ({ label: d.name, value: d.id.toString() })),
        ],
      },
      years: {
        items: [
          { label: "Año", value: "" },
          ...years
            .filter((y) => !selected.degree || y.degreeId === Number(selected.degree))
            .map((y) => ({ label: y.name, value: y.id.toString() })),
        ],
      },
      subjects: {
        items: [
          { label: "Asignatura", value: "" },
          ...subjects
            .filter((s) => !selected.academicYear || s.yearId === Number(selected.academicYear))
            .map((s) => ({ label: s.name, value: s.id.toString() })),
        ],
      },
    };
  }, [staticData, selected.faculty, selected.degree, selected.academicYear]);

  // Manejo de Estados de Carga y Error
  if (staticDataLoading) {
    return (
      <Flex h={{ base: "413px", md: "193px", lg: "138px" }} justify="center" align="center">
        <SmallSpinner />
      </Flex>
    );
  }

  if (!staticDataSuccess || !collections) {
    return (
      <Flex h={{ base: "413px", md: "193px", lg: "138px" }} justify="center" align="center">
        <ErrorConexion />
      </Flex>
    );
  }

  return (
    <Flex w="100%" maxW="1240px" direction="column" align="center" gap="8">
      <Heading as="h3" fontSize={{ base: "2xl", md: "4xl" }} fontWeight="regular" textAlign="center">
        ¿Qué buscás hoy?
      </Heading>

      {/* Contenedor de Filtros (Barra de búsqueda tipo cápsula) */}
      <Flex
        p="4"
        w="100%"
        wrap="wrap"
        gap="4"
        justify={{ base: "center", lg: "space-between" }}
        align="center"
        bg="bg.panel"
        borderRadius={{ base: "2xl", md: "full" }}>
        <FilterItem
          label="Tipo"
          items={collections.types.items}
          value={selected.type}
          onSelect={(val) => setSelected("type", val)}
        />
        <FilterItem
          label="Facultad"
          items={collections.faculties.items}
          value={selected.faculty}
          onSelect={(val) => setSelected("faculty", val)}
        />

        {/* Los siguientes filtros se habilitan en cascada */}
        <FilterItem
          label="Carrera"
          items={collections.degrees.items}
          value={selected.degree}
          onSelect={(val) => setSelected("degree", val)}
          disabled={!selected.faculty}
        />

        <FilterItem
          label="Año"
          items={collections.years.items}
          value={selected.academicYear}
          onSelect={(val) => setSelected("academicYear", val)}
          disabled={!selected.degree}
        />

        <FilterItem
          label="Asignatura"
          items={collections.subjects.items}
          value={selected.subject}
          onSelect={(val) => setSelected("subject", val)}
          disabled={!selected.academicYear}
        />

        <Button
          variant="subtle"
          colorPalette="blue"
          size="lg"
          fontSize="sm"
          onClick={handleSearch}
          px="8"
          borderRadius="full"
          transition="all 0.25s cubic-bezier(0.4, 0, 0.2, 1)"
          _hover={{ transform: "translateY(-1px)" }}>
          Buscar material
        </Button>
      </Flex>
    </Flex>
  );
};
