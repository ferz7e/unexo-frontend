import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { Box, Button, Field, Flex, Heading, Input, Stack, Text, IconButton } from "@chakra-ui/react";

// UI Components
import { ToggleTip } from "../../components/ui/toggle-tip";
import { toaster } from "../../components/ui/toaster";
import { LuInfo } from "react-icons/lu";
import SmallSpinner from "../../components/SmallSpinner";

// Hooks & Stores
import { useAuth } from "../stores/useAuth";

/**
 * Tipado para los campos del formulario de login
 */
type LoginInputs = {
  email: string;
  password: string;
};

/**
 * Reglas de validación para los campos del formulario
 */
const FORM_VALIDATIONS = {
  email: {
    required: "El email es requerido",
    pattern: {
      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message: "Email inválido",
    },
  },
  password: {
    required: "La contraseña es requerida",
    minLength: { value: 8, message: "Mínimo 8 caracteres" },
  },
};

export const Login = () => {
  const navigate = useNavigate();
  const { fetchLogin, loginLoading, resetLoginState, loginSuccess, loginError, isVerified, userId } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<LoginInputs>({
    mode: "onBlur",
    defaultValues: { email: "", password: "" },
  });

  // Limpieza de estados de autenticación al montar/desmontar
  useEffect(() => {
    resetLoginState();
    reset();
  }, [resetLoginState, reset]);

  // Manejo de efectos secundarios tras el intento de login
  useEffect(() => {
    if (loginSuccess) {
      reset();
      navigate(`/user/dashboard`);
      resetLoginState();
      return;
    }

    if (loginError) {
      // Redirección si el usuario existe pero no ha verificado su cuenta
      if (isVerified === false && userId) {
        navigate(`/auth/register/success-register/${userId}`);
      } else {
        toaster.create({
          title: loginError,
          type: "error",
          duration: 4000,
        });
      }
      resetLoginState();
    }
  }, [loginSuccess, loginError, isVerified, userId, navigate, reset, resetLoginState]);

  const onSubmit = async (data: LoginInputs) => {
    await fetchLogin(data);
  };

  return (
    <Flex
      w="100%"
      h="calc(100dvh - 144px)"
      maxW="1240px"
      direction={{ base: "column", lg: "row" }}
      align="center"
      justify="center">
      <Flex
        as="section"
        p="4"
        h="100%"
        maxH="600px"
        w="100%"
        maxW="600px"
        direction="column"
        justify="center"
        gap="4"
        bg="bg.panel"
        borderRadius="md">
        <Stack as="form" w="100%" gap="4" align="center" onSubmit={handleSubmit(onSubmit)}>
          <Heading p="4" as="h2" size={{ base: "3xl", md: "4xl" }} textAlign="center">
            Iniciar sesión
          </Heading>

          {/* Campo: Email */}
          <Field.Root position="relative" w="100%">
            <Field.Label>
              Email{" "}
              {errors.email?.message && (
                <FieldErrorIcon message={String(errors.email.message)} ariaLabel="Error email" />
              )}
            </Field.Label>
            <Input placeholder="Email" type="email" {...register("email", FORM_VALIDATIONS.email)} />
          </Field.Root>

          {/* Campo: Contraseña */}
          <Field.Root position="relative" w="100%">
            <Field.Label>
              Contraseña{" "}
              {errors.password?.message && (
                <FieldErrorIcon message={String(errors.password.message)} ariaLabel="Error contraseña" />
              )}
            </Field.Label>
            <Input placeholder="Contraseña" type="password" {...register("password", FORM_VALIDATIONS.password)} />
          </Field.Root>

          <Button
            mt="4"
            w="fit-content"
            type="submit"
            colorPalette="blue"
            size={{ base: "sm", md: "md" }}
            disabled={loginLoading}>
            {loginLoading ? <SmallSpinner /> : "Iniciar sesión"}
          </Button>
        </Stack>

        {/* Enlaces de navegación secundaria */}
        <Flex
          direction="column"
          align="center"
          justify="center"
          gap="1"
          fontSize={{ base: "sm", md: "md" }}
          textAlign="center">
          <Text>
            Si no tienes una cuenta,{" "}
            <Link to="/auth/register">
              <Text as="span" color="blue.500" _hover={{ color: "blue.600" }} cursor="pointer">
                Registrate
              </Text>
            </Link>
          </Text>
          <Text>
            <Link to="/auth/password/forgot">
              <Text as="span" color="blue.500" _hover={{ color: "blue.600" }} cursor="pointer">
                ¿Olvidaste tu contraseña?
              </Text>
            </Link>
          </Text>
        </Flex>
      </Flex>
    </Flex>
  );
};

/**
 * Componente interno para mostrar el indicador de error con ToggleTip.
 * Mantiene la estructura original de estilos.
 */
const FieldErrorIcon = ({ message, ariaLabel }: { message: string; ariaLabel: string }) => (
  <Box position="relative" display="inline-block">
    <ToggleTip content={message}>
      <IconButton aria-label={ariaLabel} variant="ghost" color="red.500" size="sm" borderRadius="full">
        <LuInfo />
      </IconButton>
    </ToggleTip>
  </Box>
);
