/**
 * SessionProvider.tsx
 * Componente de orden superior (HOC) encargado de validar la sesión del usuario
 * al cargar la aplicación. Evita que el contenido se renderice antes de saber
 * si existe un usuario autenticado.
 */

import React, { useEffect, useState, type ReactNode } from "react";
import { Flex } from "@chakra-ui/react";

// Estado y Componentes
import { useAuth } from "../stores/useAuth";
import BigSpinner from "../../components/BigSpinner";

interface SessionProviderProps {
  children: ReactNode;
}

export const SessionProvider: React.FC<SessionProviderProps> = ({ children }) => {
  const fetchSession = useAuth((state) => state.fetchSession);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    /**
     * Función interna para gestionar la carga de la sesión
     * y asegurar que el estado de 'loading' se actualice correctamente.
     */
    const initializeSession = async () => {
      try {
        await fetchSession();
      } catch (err) {
        // Mantenemos el log original para debugging
        console.error("Error fetching session:", err);
      } finally {
        setLoading(false);
      }
    };

    initializeSession();
  }, [fetchSession]);

  // UI de carga: Se mantiene el estilo y comportamiento original
  if (loading) {
    return (
      <Flex w="100%" h="100vh" align="center" justify="center">
        <BigSpinner />
      </Flex>
    );
  }

  return <>{children}</>;
};
