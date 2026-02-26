import React, { useEffect, useState, type ReactNode } from "react";

import { Flex } from "@chakra-ui/react";

import { useAuth } from "../stores/useAuth";

import BigSpinner from "../../components/BigSpinner";

/* =========================
  TYPES
  ========================= */
interface SessionProviderProps {
  children: ReactNode;
}
export const SessionProvider: React.FC<SessionProviderProps> = ({ children }) => {
  const fetchSession = useAuth((state) => state.fetchSession);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        await fetchSession();
      } catch (err) {
        console.error("Error fetching session:", err);
      } finally {
        setLoading(false);
      }
    })();
  }, [fetchSession]);

  if (loading) {
    return (
      <Flex w="100%" h="100vh" align="center" justify="center">
        <BigSpinner />
      </Flex>
    );
  }

  return <>{children}</>;
};
