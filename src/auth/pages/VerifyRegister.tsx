import { useEffect, useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Flex, Icon, Text } from "@chakra-ui/react";
import { FaCheckCircle } from "react-icons/fa";

// UI Components
import { toaster } from "../../components/ui/toaster";
import BigSpinner from "../../components/BigSpinner";

// Stores
import { useAuth } from "../stores/useAuth";

/**
 * Componente: VerifyRegister
 * * Objetivo: Gestionar la verificación de cuenta mediante ID y Token
 * provenientes de la URL (generalmente desde un enlace de email).
 * * Flujo:
 * 1. Captura parámetros de la URL.
 * 2. Ejecuta la verificación en el servidor.
 * 3. Notifica éxito y redirige al login tras un breve delay.
 * 4. Redirige a error 404 si la verificación falla.
 */
const VerifyRegister = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Obtención memorizada de parámetros de búsqueda
  const { id, token } = useMemo(() => {
    const params = new URLSearchParams(location.search);
    return {
      id: params.get("id"),
      token: params.get("token"),
    };
  }, [location.search]);

  const {
    fetchVerifyRegister,
    resetVerifyRegisterState,
    verifyRegisterLoading,
    verifyRegisterSuccess,
    verifyRegisterError,
  } = useAuth();

  // --- Inicialización y Llamada a API ---
  useEffect(() => {
    resetVerifyRegisterState();

    if (id && token) {
      fetchVerifyRegister(id, token);
    }
  }, [id, token, fetchVerifyRegister, resetVerifyRegisterState]);

  // --- Gestión de Efectos Secundarios (Éxito / Error) ---
  useEffect(() => {
    // Caso: Éxito en la verificación
    if (verifyRegisterSuccess) {
      toaster.create({
        title: "Usuario verificado correctamente",
        type: "success",
        duration: 4000,
      });

      const timer = setTimeout(() => {
        navigate("/auth/login");
        resetVerifyRegisterState();
      }, 4000);

      return () => clearTimeout(timer);
    }

    // Caso: Error en la verificación
    if (verifyRegisterError) {
      const errorMsg = encodeURIComponent(verifyRegisterError);
      navigate(`/404?msg=${errorMsg}`);
      resetVerifyRegisterState();
    }
  }, [verifyRegisterSuccess, verifyRegisterError, navigate, resetVerifyRegisterState]);

  return (
    <Flex w="100%" h="100%" maxW="1240px" align="center" justify="center">
      {verifyRegisterLoading ? (
        /* Estado de Carga */
        <BigSpinner />
      ) : (
        /* Estado de Éxito Visual */
        <Flex direction="column" justify="center" align="center" gap="4">
          <Icon as={FaCheckCircle} color="fg.success" boxSize="40px" />
          <Text maxW="400px" fontSize="lg" color="fg.success" fontWeight="bold" textAlign="center">
            Usuario verificado correctamente
          </Text>
        </Flex>
      )}
    </Flex>
  );
};

export default VerifyRegister;
