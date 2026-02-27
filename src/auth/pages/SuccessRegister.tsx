import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { Button, Flex, Text, Icon } from "@chakra-ui/react";
import { FaCheckCircle } from "react-icons/fa";

// UI Components
import { toaster } from "../../components/ui/toaster";
import SmallSpinner from "../../components/SmallSpinner";

// Hooks & Stores
import { useAuth } from "../stores/useAuth";

/**
 * Componente: SuccessRegister
 * * Propósito: Informar al usuario que su registro fue exitoso y que debe verificar su email.
 * * Funcionalidad: Permite solicitar el reenvío del correo de verificación si este no llegó.
 */
export const SuccessRegister = () => {
  // Obtención del ID de usuario desde los parámetros de la URL
  const { id } = useParams<{ id: string }>();

  const {
    resetSuccessRegisterState,
    fetchSendVerificationEmail,
    successRegisterLoading,
    successRegisterError,
    successRegisterSuccess,
  } = useAuth();

  // Limpieza inicial al montar el componente
  useEffect(() => {
    resetSuccessRegisterState();
  }, [resetSuccessRegisterState]);

  // Manejo de feedback tras el reenvío del correo
  useEffect(() => {
    if (successRegisterSuccess) {
      toaster.create({
        title: "Email enviado correctamente",
        type: "success",
        duration: 4000,
      });
      resetSuccessRegisterState();
    }

    if (successRegisterError) {
      toaster.create({
        title: successRegisterError,
        type: "error",
        duration: 4000,
      });
      resetSuccessRegisterState();
    }
  }, [successRegisterSuccess, successRegisterError, resetSuccessRegisterState]);

  /**
   * Ejecuta el reenvío del correo de verificación.
   */
  const handleResendEmail = async () => {
    if (!id) return;
    await fetchSendVerificationEmail(id);
  };

  return (
    <Flex w="100%" h="calc(100dvh - 144px)" maxW="1240px" gap="4" direction="column" align="center" justify="center">
      {/* Icono de confirmación de registro */}
      <Icon as={FaCheckCircle} color="fg.success" boxSize="40px" />

      {/* Instrucciones para el usuario */}
      <Text maxW="400px" color="fg.success" textAlign="center">
        Activá tu cuenta desde el correo que te enviamos o solicitá uno nuevo si no lo recibiste.
      </Text>

      {/* Acción de reenvío */}
      <Button
        colorPalette="green"
        size={{ base: "sm", md: "md" }}
        onClick={handleResendEmail}
        disabled={successRegisterLoading}>
        {successRegisterLoading ? <SmallSpinner /> : "Reenviar email"}
      </Button>
    </Flex>
  );
};
