import { useEffect, useMemo, useState, useCallback } from "react";
import { useForm } from "react-hook-form";

import {
  Button,
  Dialog,
  Portal,
  Stack,
  Select,
  createListCollection,
  Field,
  Textarea,
  Box,
  IconButton,
  CloseButton,
} from "@chakra-ui/react";

/** UI Components & Feedback */
import { ToggleTip } from "../../components/ui/toggle-tip";
import { toaster } from "../../components/ui/toaster";
import SmallSpinner from "../../components/SmallSpinner";

/** Global State Hooks */
import { useContribution } from "../../contribution/store/useContribution";
import { useReport } from "../store/useReport";
import { useAuth } from "../../auth/stores/useAuth";

/** Icons */
import { TbMessageReportFilled } from "react-icons/tb";
import { LuInfo } from "react-icons/lu";

// Tipado para los campos del formulario
type InputReportForm = {
  description: string;
};

// Motivos de reporte constantes
const REPORT_REASONS = [
  { id: 1, label: "Contenido inapropiado" },
  { id: 2, label: "Enlace o archivo peligroso" },
  { id: 3, label: "Aporte malicioso o dañino" },
  { id: 4, label: "Conducta abusiva o ilegal" },
] as const;

type ReportReasonId = (typeof REPORT_REASONS)[number]["id"];

/**
 * Componente ReportBtn
 * Gestiona la apertura del modal de reportes y la lógica de envío de denuncias.
 */
export default function ReportBtn() {
  // --- UI State ---
  const [selectedReason, setSelectedReason] = useState<ReportReasonId | null>(null);
  const [selectError, setSelectError] = useState<string | null>(null);

  // --- External Hooks ---
  const { user } = useAuth();
  const { contributionData } = useContribution();
  const { resetReportState, postReport, reportLoading, reportSuccess, reportError } = useReport();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<InputReportForm>({ mode: "onBlur" });

  // --- Memoized Data ---
  const reasonCollection = useMemo(
    () =>
      createListCollection({
        items: REPORT_REASONS.map((r) => ({
          label: r.label,
          value: String(r.id),
        })),
      }),
    [],
  );

  // --- Handlers & Actions ---

  /**
   * handleFormReset: Limpia el formulario y restablece los estados del store.
   * Se utiliza useCallback para evitar advertencias de dependencias en useEffect.
   */
  const handleFormReset = useCallback(() => {
    reset();
    setSelectedReason(null);
    setSelectError(null);
    resetReportState();
  }, [reset, resetReportState]);

  /**
   * onSubmit: Valida y envía el reporte al servidor.
   */
  const onSubmit = async (data: InputReportForm) => {
    if (!selectedReason) {
      setSelectError("Debes seleccionar un motivo");
      return;
    }

    if (!contributionData?.id) return;

    await postReport({
      id: contributionData.id,
      description: data.description,
      reason: selectedReason,
    });
  };

  // --- Side Effects ---

  // Inicialización: Limpia el estado de reportes previos al montar
  useEffect(() => {
    resetReportState();
  }, [resetReportState]);

  // Sincronización: Responde a cambios en el estado de éxito o error del reporte
  useEffect(() => {
    if (reportSuccess) {
      toaster.create({
        title: "Se creó el reporte exitosamente",
        type: "success",
        duration: 4000,
      });
      handleFormReset();
    }

    if (reportError) {
      toaster.create({
        title: reportError,
        type: "error",
        duration: 4000,
      });
      resetReportState();
    }
  }, [reportSuccess, reportError, resetReportState, handleFormReset]);

  return (
    <Dialog.Root placement="center">
      <Dialog.Trigger asChild>
        <IconButton
          aria-label="boton de reporte"
          size="xs"
          borderRadius="full"
          p="2"
          variant="subtle"
          color="red.600"
          disabled={!user || contributionData?.user.role === "founder"}>
          <TbMessageReportFilled />
        </IconButton>
      </Dialog.Trigger>

      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content>
            <Dialog.Header>
              <Dialog.Title fontWeight="medium">Reportar contribución</Dialog.Title>
            </Dialog.Header>

            <Dialog.Body>
              <Stack as="form" id="report-form" w="100%" gap="4" onSubmit={handleSubmit(onSubmit)}>
                {/* Selector de Motivo */}
                <Field.Root w="100%">
                  <Field.Label>
                    Motivo:
                    {selectError && (
                      <ToggleTip content={selectError}>
                        <IconButton variant="ghost" color="red.500" size="2xs" borderRadius="full">
                          <LuInfo />
                        </IconButton>
                      </ToggleTip>
                    )}
                  </Field.Label>

                  <Select.Root
                    w="100%"
                    collection={reasonCollection}
                    value={selectedReason ? [String(selectedReason)] : []}
                    onValueChange={({ value }) => {
                      const v = value[0];
                      setSelectedReason(v ? (Number(v) as ReportReasonId) : null);
                      if (v) setSelectError(null);
                    }}
                    size="sm">
                    <Select.HiddenSelect />
                    <Select.Trigger cursor="pointer">
                      <Select.ValueText placeholder="Seleccionar motivo" />
                      <Select.Indicator />
                    </Select.Trigger>
                    <Select.Content position="absolute" top="20" left="0" w="100%" zIndex="10">
                      {reasonCollection.items.map((item) => (
                        <Select.Item key={item.value} item={item} cursor="pointer">
                          {item.label}
                        </Select.Item>
                      ))}
                    </Select.Content>
                  </Select.Root>
                </Field.Root>

                {/* Área de Descripción */}
                <Field.Root w="100%">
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
                    placeholder="Descripción del reporte"
                    {...register("description", {
                      required: "La descripción es requerida",
                      minLength: { value: 40, message: "Mínimo 40 caracteres" },
                      maxLength: { value: 2000, message: "Máximo 2000 caracteres" },
                    })}
                  />
                </Field.Root>
              </Stack>
            </Dialog.Body>

            <Dialog.Footer>
              <Button
                type="submit"
                form="report-form"
                colorPalette="blue"
                size={{ base: "sm", md: "md" }}
                disabled={reportLoading}>
                {reportLoading ? <SmallSpinner /> : "Reportar"}
              </Button>
            </Dialog.Footer>

            <Dialog.CloseTrigger asChild>
              <CloseButton size="sm" />
            </Dialog.CloseTrigger>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  );
}
