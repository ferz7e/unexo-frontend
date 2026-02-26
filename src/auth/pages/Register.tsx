import { useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { Box, Button, Field, Flex, Heading, Input, Stack, Text, IconButton } from "@chakra-ui/react";
import { ToggleTip } from "../../components/ui/toggle-tip";
import { toaster } from "../../components/ui/toaster";
import { useAuth } from "../stores/useAuth";
import SmallSpinner from "../../components/SmallSpinner";
import { LuInfo } from "react-icons/lu";

type InputRegister = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};

export const Register = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    reset,
  } = useForm<InputRegister>({
    mode: "onBlur",
  });
  const passwordValue = watch("password");

  const {
    resetRegisterState,
    resetGeneralState,
    postRegister,
    registerLoading,
    registerSuccess,
    registerError,
    userId,
  } = useAuth();

  useEffect(() => {
    resetRegisterState();
    resetGeneralState();
    reset();
  }, [resetRegisterState, resetGeneralState, reset]);

  /* =========================
  SUCCESS AND ERROR
  ========================= */
  useEffect(() => {
    if (registerSuccess && userId) {
      toaster.create({
        title: "Usuario registrado con exito",
        type: "success",
        duration: 4000,
      });
      reset();
      navigate(`/auth/register/success-register/${userId}`);
      resetRegisterState();
    }
    if (registerError) {
      toaster.create({
        title: registerError || "Error al intentar registrarse",
        type: "error",
        duration: 4000,
      });
      resetRegisterState();
    }
  }, [registerSuccess, userId, navigate, reset, registerError, resetRegisterState]);

  const onSubmit = async (data: InputRegister) => {
    await postRegister(data);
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
            Crear cuenta
          </Heading>
          {/* Nombre */}
          <Field.Root position="relative" w="100%">
            <Field.Label>
              Nombre{" "}
              {errors.name?.message && (
                <Box position="relative">
                  <ToggleTip content={errors.name.message}>
                    <IconButton variant="ghost" color="red.500" size="2xs" borderRadius="full">
                      <LuInfo />
                    </IconButton>
                  </ToggleTip>
                </Box>
              )}
            </Field.Label>
            <Input
              placeholder="Nombre"
              {...register("name", {
                required: "El nombre es requerido",
                pattern: {
                  value: /^[A-Za-zÁÉÍÓÚáéíóúÑñ0-9\s]+$/,
                  message: "El nombre solo puede contener letras, números y espacios",
                },
              })}
            />
          </Field.Root>
          {/* Email */}
          <Field.Root position="relative" w="100%">
            <Field.Label>
              Email{" "}
              {errors.email?.message && (
                <Box position="relative">
                  <ToggleTip content={errors.email.message}>
                    <IconButton variant="ghost" color="red.500" size="2xs" borderRadius="full">
                      <LuInfo />
                    </IconButton>
                  </ToggleTip>
                </Box>
              )}
            </Field.Label>
            <Input
              placeholder="Email"
              type="email"
              {...register("email", {
                required: "El email es requerido",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Email inválido",
                },
              })}
            />
          </Field.Root>
          {/* Contraseña */}
          <Field.Root position="relative" w="100%">
            <Field.Label>
              Contraseña
              {errors.password?.message && (
                <Box position="relative">
                  <ToggleTip content={errors.password.message}>
                    <IconButton variant="ghost" color="red.500" size="2xs" borderRadius="full">
                      <LuInfo />
                    </IconButton>
                  </ToggleTip>
                </Box>
              )}
            </Field.Label>
            <Input
              placeholder="Contraseña"
              type="password"
              {...register("password", {
                required: "La contraseña es requerida",
                minLength: { value: 8, message: "Mínimo 8 caracteres" },
                validate: (value) => {
                  if (!/[A-Z]/.test(value)) return "Debe contener al menos una letra mayúscula";
                  if (!/[a-z]/.test(value)) return "Debe contener al menos una letra minuscula";
                  if (!/[0-9]/.test(value)) return "Debe contener al menos un número";
                  if (!/[@$!%*?&#._-]/.test(value)) return "Debe contener al menos un carácter especial";
                  return true;
                },
              })}
            />
          </Field.Root>
          {/* Confirmar Contraseña */}
          <Field.Root position="relative" w="100%">
            <Field.Label>
              Confirmar Contraseña{" "}
              {errors.confirmPassword?.message && (
                <Box position="relative">
                  <ToggleTip content={errors.confirmPassword.message}>
                    <IconButton variant="ghost" color="red.500" size="2xs" borderRadius="full">
                      <LuInfo />
                    </IconButton>
                  </ToggleTip>
                </Box>
              )}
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
          {/* submit */}

          <Button
            mt="4"
            w="fit-content"
            type="submit"
            colorPalette="blue"
            size={{ base: "sm", md: "md" }}
            disabled={registerLoading}>
            {registerLoading ? <SmallSpinner /> : "Registrate"}
          </Button>
        </Stack>
        <Flex
          direction="column"
          align="center"
          justify="center"
          gap="1"
          fontSize={{ base: "sm", md: "md" }}
          textAlign="center">
          <Text>
            ¿Ya tienes una cuenta?{" "}
            <Link to="/auth/login">
              <Text as="span" color="blue.500" _hover={{ color: "blue.600" }} cursor="pointer">
                Iniciar sesión
              </Text>
            </Link>
          </Text>
          <Link to="/terms">
            <Text as="span" color="blue.500" _hover={{ color: "blue.600" }} cursor="pointer">
              Términos y condiciones
            </Text>
          </Link>
        </Flex>
      </Flex>
    </Flex>
  );
};
