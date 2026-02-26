import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Box, Button, Field, Flex, Heading, Input, Stack, IconButton } from "@chakra-ui/react";
import { LuInfo } from "react-icons/lu";

// UI Components
import { ToggleTip } from "../../components/ui/toggle-tip";
import { toaster } from "../../components/ui/toaster";
import SmallSpinner from "../../components/SmallSpinner";

// Stores
import { useAuth } from "../stores/useAuth";

/**
 * Tipado para el formulario de recuperación
 */
type ForgotPasswordInputs = {
  email: string;
};

/**
 * Reglas de validación para el campo email
 */
const EMAIL_VALIDATION = {
  required: "El email es requerido",
  pattern: {
    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: "Email inválido",
  },
};

/**
 * Vista: ForgotPassword
 * Gestiona la solicitud de restablecimiento de contraseña.
 * Por seguridad, se utiliza un mensaje genérico para no confirmar
 * la existencia de una cuenta específica.
 */
export const ForgotPassword = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ForgotPasswordInputs>({
    mode: "onBlur",
    defaultValues: { email: "" },
  });

  const {
    resetForgotPasswordState,
    fetchForgotPassword,
    forgotPasswordLoading,
    forgotPasswordSuccess,
    forgotPasswordError,
  } = useAuth();

  // Inicialización y limpieza del estado al montar
  useEffect(() => {
    resetForgotPasswordState();
    reset();
  }, [resetForgotPasswordState, reset]);

  // Manejo de respuestas del servidor (Éxito / Error)
  useEffect(() => {
    if (forgotPasswordSuccess) {
      toaster.create({
        title:
          "Si el email existe, enviaremos un correo para recuperar la contraseña. Revisá tu bandeja de entrada o spam",
        type: "success",
        duration: 4000,
      });
      reset();
      resetForgotPasswordState();
    }

    if (forgotPasswordError) {
      toaster.create({
        title: forgotPasswordError,
        type: "error",
        duration: 4000,
      });
      resetForgotPasswordState();
    }
  }, [forgotPasswordSuccess, forgotPasswordError, reset, resetForgotPasswordState]);

  // Handler de envío de formulario
  const onSubmit = async (data: ForgotPasswordInputs) => {
    await fetchForgotPassword(data);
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
          Recuperar contraseña
        </Heading>

        {/* Campo: Email */}
        <Field.Root position="relative" w="100%">
          <Field.Label>
            Email {errors.email?.message && <FieldErrorIndicator message={String(errors.email.message)} />}
          </Field.Label>
          <Input placeholder="Email" type="email" {...register("email", EMAIL_VALIDATION)} />
        </Field.Root>

        <Button
          mt="4"
          w="fit-content"
          type="submit"
          colorPalette="blue"
          size={{ base: "sm", md: "md" }}
          disabled={forgotPasswordLoading}>
          {forgotPasswordLoading ? <SmallSpinner /> : "Recuperar contraseña"}
        </Button>
      </Stack>
    </Flex>
  );
};

/**
 * Componente interno para mostrar errores de validación.
 * Mantiene estrictamente el estilo original (variant="ghost", size="sm").
 */
const FieldErrorIndicator = ({ message }: { message: string }) => (
  <Box position="relative" display="inline-block" ml="1">
    <ToggleTip content={message}>
      <IconButton aria-label="Error de validación" variant="ghost" color="red.500" size="sm" borderRadius="full">
        <LuInfo />
      </IconButton>
    </ToggleTip>
  </Box>
);
