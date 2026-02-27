import { useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { Link } from "react-router-dom";

import {
  Flex,
  Stack,
  Heading,
  Field,
  Box,
  IconButton,
  Input,
  Textarea,
  Portal,
  Select,
  createListCollection,
  Button,
  Text,
  Checkbox,
} from "@chakra-ui/react";
import { ToggleTip } from "../../components/ui/toggle-tip";
import { toaster } from "../../components/ui/toaster";

import { useData } from "../../store/useData";
import { useContribution } from "../store/useContribution";

import BigSpinner from "../../components/BigSpinner";
import SmallSpinner from "../../components/SmallSpinner";
import ErrorConexion from "../../components/ErrorConexion";

import { LuInfo } from "react-icons/lu";

type InputCreateContribution = {
  title: string;
  description: string;
  url: string;
  typeId: number;
  facultyId: number;
  degreeId: number;
  yearId: number;
  subjectId: number;
  acceptedTerms: boolean;
};

export default function CreateContribution() {
  const {
    register,
    reset,
    handleSubmit,
    control,
    watch,
    formState: { errors },
  } = useForm<InputCreateContribution>({ mode: "onBlur" });

  const { fetchStaticData, staticData, staticDataLoading, staticDataSuccess } = useData();
  const {
    resetCreateContributionState,
    fetchCreateContribution,
    createContributionLoading,
    createContributionSuccess,
    createContributionError,
  } = useContribution();

  useEffect(() => {
    fetchStaticData(); //recuperamos datos estaticos
    resetCreateContributionState(); //reseteamos estados del store
    reset(); //reseteamos imputs del form
  }, [fetchStaticData, resetCreateContributionState, reset]);

  useEffect(() => {
    if (createContributionSuccess) {
      toaster.create({ title: "Contribución creada correctamente", type: "success" });
      resetCreateContributionState(); // resetea success
      reset();
    }
    if (createContributionError) {
      toaster.create({ title: createContributionError, type: "error" });
      resetCreateContributionState(); // resetea error
    }
  }, [createContributionSuccess, createContributionError, resetCreateContributionState, reset]);

  const onSubmit = async (data: InputCreateContribution) => {
    await fetchCreateContribution(data);
  };

  const createCollection = (items: { id: number; name: string }[], includeAllLabel = "Seleccione") =>
    createListCollection({
      items: [{ label: includeAllLabel, value: "" }, ...items.map((i) => ({ label: i.name, value: i.id.toString() }))],
    });
  const filteredFaculties = () => staticData?.faculties || [];
  const filteredDegrees = () => staticData?.degrees.filter((d) => d.facultyId === watch("facultyId")) || [];
  const filteredYears = () => staticData?.years.filter((y) => y.degreeId === watch("degreeId")) || [];
  const filteredSubjects = () => staticData?.subjects.filter((s) => s.yearId === watch("yearId")) || [];

  const renderSelect = (
    label: string,
    collection: ReturnType<typeof createCollection>,
    name: keyof InputCreateContribution,
    disabled?: boolean,
  ) => (
    <Controller
      control={control}
      name={name}
      rules={{ required: "Campo obligatorio" }}
      render={({ field }) => (
        <Field.Root w="100%">
          <Field.Label>
            {label}
            {errors[name]?.message && (
              <Box position="relative">
                <ToggleTip content={errors[name]?.message}>
                  <IconButton variant="ghost" color="red.500" size="2xs" borderRadius="full">
                    <LuInfo />
                  </IconButton>
                </ToggleTip>
              </Box>
            )}
          </Field.Label>
          <Select.Root
            collection={collection}
            value={field.value ? [field.value.toString()] : []}
            onValueChange={({ value }) => field.onChange(value[0] ? Number(value[0]) : undefined)}
            multiple={false}
            size="sm"
            w="100%"
            disabled={disabled}>
            <Select.HiddenSelect />
            <Select.Control>
              <Select.Trigger cursor="pointer">
                <Select.ValueText placeholder={label} />
              </Select.Trigger>
              <Select.IndicatorGroup>
                <Select.Indicator color="black" />
              </Select.IndicatorGroup>
            </Select.Control>
            <Portal>
              <Select.Positioner>
                <Select.Content>
                  {collection.items.map((item) => (
                    <Select.Item
                      key={item.value}
                      item={item}
                      cursor="pointer"
                      bg="bg.panel"
                      _hover={{ bg: "bg.inverted", color: "fg.inverted" }}
                      _selected={{
                        bg: "bg.muted",
                        fontWeight: "bold",
                      }}>
                      {item.label}
                    </Select.Item>
                  ))}
                </Select.Content>
              </Select.Positioner>
            </Portal>
          </Select.Root>
        </Field.Root>
      )}
    />
  );

  return (
    <Flex
      w="100%"
      h={{ base: "100%", lg: "calc(100dvh - 144px)" }}
      maxW="1240px"
      direction={{ base: "column", lg: "row" }}
      align="center"
      justify="center">
      {staticDataLoading ? (
        <BigSpinner />
      ) : staticDataSuccess ? (
        <Stack
          as="form"
          p="4"
          w="100%"
          maxW="800px"
          gap="4"
          align="center"
          justify="center"
          bg="bg.panel"
          onSubmit={handleSubmit(onSubmit)}
          borderRadius="md">
          <Heading p="4" as="h2" size={{ base: "3xl", md: "4xl" }} textAlign="center">
            Publicá tu aporte
          </Heading>

          {/* Título */}
          <Field.Root position="relative" w="100%">
            <Field.Label>
              Título
              {errors.title?.message && (
                <Box position="relative">
                  <ToggleTip content={errors.title.message}>
                    <IconButton variant="ghost" color="red.500" size="2xs" borderRadius="full">
                      <LuInfo />
                    </IconButton>
                  </ToggleTip>
                </Box>
              )}
            </Field.Label>
            <Input
              placeholder="Título del aporte"
              {...register("title", {
                required: "El título es requerido",
                minLength: { value: 20, message: "Mínimo 20 caracteres" },
                maxLength: { value: 80, message: "Máximo 80 caracteres" },
              })}
            />
          </Field.Root>

          {/* Descripción */}
          <Field.Root position="relative" w="100%">
            <Field.Label>
              Descripción
              {errors.description?.message && (
                <Box position="relative">
                  <ToggleTip content={errors.description.message}>
                    <IconButton variant="ghost" color="red.500" size="2xs" borderRadius="full">
                      <LuInfo />
                    </IconButton>
                  </ToggleTip>
                </Box>
              )}
            </Field.Label>
            <Textarea
              placeholder="Descripción del aporte"
              {...register("description", {
                required: "La descripción es requerida",
                minLength: { value: 40, message: "Mínimo 40 caracteres" },
                maxLength: { value: 2000, message: "Máximo 2000 caracteres" },
              })}
            />
          </Field.Root>

          {/* Link de Drive */}
          <Field.Root position="relative" w="100%">
            <Field.Label>
              Link de Drive
              {errors.url?.message && (
                <Box position="relative">
                  <ToggleTip content={errors.url.message}>
                    <IconButton variant="ghost" color="red.500" size="2xs" borderRadius="full">
                      <LuInfo />
                    </IconButton>
                  </ToggleTip>
                </Box>
              )}
            </Field.Label>
            <Input
              placeholder="https://drive.google.com/... o https://docs.google.com/..."
              {...register("url", {
                required: "El link de Google Drive es obligatorio",
                maxLength: { value: 2000, message: "Máximo 2000 caracteres" },
                pattern: {
                  // Regex robusta que valida cualquier recurso con /d/{FILE_ID}
                  value: /^https?:\/\/(www\.)?(drive|docs)\.google\.com\/.+\/d\/[a-zA-Z0-9_-]+/,
                  message: "Debe ser un link válido de Google Drive",
                },
              })}
            />
          </Field.Root>

          {/* Selects en cascada */}
          {renderSelect("Tipo de aporte", createCollection(staticData?.types ?? [], "Seleccione tipo"), "typeId")}
          <Flex direction={{ base: "column", md: "row" }} w="100%" gap="4">
            {renderSelect("Facultad", createCollection(filteredFaculties() ?? [], "Seleccione facultad"), "facultyId")}
            {renderSelect(
              "Carrera",
              createCollection(filteredDegrees() ?? [], "Seleccione carrera"),
              "degreeId",
              !watch("facultyId"),
            )}
          </Flex>
          <Flex direction={{ base: "column", md: "row" }} w="100%" gap="4">
            {renderSelect(
              "Año",
              createCollection(filteredYears() ?? [], "Seleccione año"),
              "yearId",
              !watch("degreeId"),
            )}
            {renderSelect(
              "Asignatura",
              createCollection(filteredSubjects() ?? [], "Seleccione asignatura"),
              "subjectId",
              !watch("yearId"),
            )}
          </Flex>
          {/* aca el checkbox */}
          <Controller
            control={control}
            name="acceptedTerms"
            defaultValue={false}
            rules={{ required: "Debes aceptar los términos y condiciones" }}
            render={({ field, fieldState }) => (
              <Field.Root invalid={!!fieldState.error} w="100%">
                <Checkbox.Root
                  checked={field.value}
                  onCheckedChange={(details) => field.onChange(Boolean(details.checked))}>
                  <Checkbox.HiddenInput />
                  <Checkbox.Control />
                  <Checkbox.Label>
                    <Text as="span" fontSize="xs" color="fg.muted">
                      El usuario es responsable por el material académico que sube según los{" "}
                    </Text>
                    <Link to="/terms">
                      <Text as="span" color="blue.500" _hover={{ color: "blue.600" }} cursor="pointer" fontSize="xs">
                        Términos y Condiciones
                      </Text>
                    </Link>
                    <Text as="span" fontSize="xs" color="fg.muted">
                      {" "}
                      de la web.
                    </Text>
                  </Checkbox.Label>
                </Checkbox.Root>
                {fieldState.error?.message && (
                  <Text mt="1" fontSize="2xs" color="red.500">
                    {fieldState.error.message}
                  </Text>
                )}
              </Field.Root>
            )}
          />

          <Button
            mt="4"
            w="fit-content"
            type="submit"
            colorPalette="blue"
            size={{ base: "sm", md: "md" }}
            disabled={createContributionLoading}>
            {createContributionLoading ? <SmallSpinner /> : "Crear Aporte"}
          </Button>
        </Stack>
      ) : (
        <ErrorConexion />
      )}
    </Flex>
  );
}
