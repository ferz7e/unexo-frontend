import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Flex } from "@chakra-ui/react";
import { useAuth } from "../../auth/stores/useAuth";
import { FounderStats } from "../../stats/components/FounderStats";
import { FounderPanel } from "../components/FounderPanel";

export const FounderDashboard = () => {
  const navigate = useNavigate();

  const { user } = useAuth();

  useEffect(() => {
    if (!user) {
      navigate(`/404?msg=${encodeURIComponent("Inicia sesión para continuar")}`);
    }
  }, [user, navigate]);

  if (!user) return null;

  return (
    <Flex w="100%" maxW="1240px" direction="column" gap="8">
      {/* stats unexo */}
      <FounderStats />
      {/* panel */}
      <FounderPanel />
    </Flex>
  );
};
