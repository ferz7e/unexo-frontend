import { useEffect, useMemo } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useForm } from "react-hook-form";
import { Box, Button, Field, Flex, Heading, Input, Stack, IconButton } from "@chakra-ui/react";
import { LuInfo } from "react-icons/lu";

// Componentes de UI
import { ToggleTip } from "../../components/ui/toggle-tip";
import { toaster } from "../../components/ui/toaster";
import SmallSpinner from "../../components/SmallSpinner";

// Stores
import { useAuth } from "../stores/useAuth";

/**
 * Tipado para el formulario de restablecimiento
 */
type ResetPasswordInputs = {
  newPassword: string;
  confirmPassword: string;
};

/**
 * Vista: ResetPassword
 * Permite a los usuarios establecer una nueva contraseña utilizando un token
 * recibido generalmente por correo electrónico.
 */
export const ResetPassword = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Extracción del token de la URL
  const token = useMemo(() => {
    return new URLSearchParams(location.search).get("token") ?? "";
  }, [location.search]);

  const {
    fetchResetPassword,
    resetResetPasswordState,
    resetPasswordLoading,
    resetPasswordSuccess,
    resetPasswordError,
  } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
  } = useForm<ResetPasswordInputs>({
    mode: "onBlur",
    defaultValues: { newPassword: "", confirmPassword: "" },
  });

  // Observamos el valor de la contraseña para la validación de coincidencia
  const passwordValue = watch("newPassword");

  // --- Ciclo de Vida y Estados ---

  useEffect(() => {
    resetResetPasswordState();
    reset();
  }, [resetResetPasswordState, reset]);

  useEffect(() => {
    if (resetPasswordSuccess) {
      toaster.create({
        title: "Contraseña restablecida correctamente.",
        type: "success",
        duration: 4000,
      });
      reset();

      const timer = setTimeout(() => {
        navigate("/auth/login");
        resetResetPasswordState();
      }, 4000);

      return () => clearTimeout(timer);
    }

    if (resetPasswordError) {
      toaster.create({
        title: resetPasswordError,
        type: "error",
        duration: 4000,
      });
      resetResetPasswordState();
    }
  }, [resetPasswordSuccess, reset, navigate, resetPasswordError, resetResetPasswordState]);

  // --- Handlers ---

  const onSubmit = async (data: ResetPasswordInputs) => {
    await fetchResetPassword({ ...data, token });
  };

  // --- Reglas de Validación ---
  const passwordValidation = {
    required: "La contraseña es requerida",
    minLength: { value: 8, message: "Mínimo 8 caracteres" },
    validate: (value: string) => {
      if (!/[A-Z]/.test(value)) return "Debe contener al menos una letra mayúscula";
      if (!/[a-z]/.test(value)) return "Debe contener al menos una letra minúscula";
      if (!/[0-9]/.test(value)) return "Debe contener al menos un número";
      if (!/[@$!%*?&#._-]/.test(value)) return "Debe contener al menos un carácter especial";
      return true;
    },
  };

  return (
    <Flex
      w="100%"
      h="calc(100dvh - 80px)"
      maxW="1240px"
      direction={{ base: "column", lg: "row" }}
      align="center"
      justify="center">
      <Stack
        as="form"
        p="4"
        h="100%"
        maxH="400px"
        w="100%"
        maxW="600px"
        direction="column"
        align="center"
        justify="center"
        gap="4"
        bg="bg.panel"
        borderRadius="md"
        onSubmit={handleSubmit(onSubmit)}>
        <Heading p="4" as="h2" size={{ base: "3xl", md: "4xl" }} textAlign="center">
          Restablecer contraseña
        </Heading>

        {/* Campo: Nueva Contraseña */}
        <Field.Root position="relative" w="100%">
          <Field.Label>
            Nueva Contraseña
            {errors.newPassword?.message && <FieldErrorIcon message={String(errors.newPassword.message)} />}
          </Field.Label>

          <Input placeholder="Contraseña" type="password" {...register("newPassword", passwordValidation)} />
        </Field.Root>

        {/* Campo: Confirmar Contraseña */}
        <Field.Root position="relative" w="100%">
          <Field.Label>
            Confirmar Contraseña
            {errors.confirmPassword?.message && <FieldErrorIcon message={String(errors.confirmPassword.message)} />}
          </Field.Label>

          <Input
            placeholder="Confirmar Contraseña"
            type="password"
            {...register("confirmPassword", {
              required: "Debe confirmar la contraseña",
              validate: (value) => (value !== passwordValue ? "Las contraseñas no coinciden" : true),
            })}
          />
        </Field.Root>

        <Flex w="100%" justify="center">
          <Button
            mt="4"
            w="fit-content"
            type="submit"
            colorPalette="blue"
            size={{ base: "sm", md: "md" }}
            disabled={resetPasswordLoading}>
            {resetPasswordLoading ? <SmallSpinner /> : "Restablecer"}
          </Button>
        </Flex>
      </Stack>
    </Flex>
  );
};

/**
 * Componente interno para mostrar errores con ToggleTip.
 * Mantiene estrictamente el diseño original (size="2xs").
 */
const FieldErrorIcon = ({ message }: { message: string }) => (
  <Box position="relative" display="inline-block" ml="1">
    <ToggleTip content={message}>
      <IconButton variant="ghost" color="red.500" size="2xs" borderRadius="full" aria-label="Información de error">
        <LuInfo />
      </IconButton>
    </ToggleTip>
  </Box>
);
