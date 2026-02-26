import { useEffect, useState } from "react";
import { IconButton, Text } from "@chakra-ui/react";
import { FaHeart, FaRegHeart } from "react-icons/fa";

/** Stores & Hooks */
import { useContribution } from "../../contribution/store/useContribution";
import { useLike } from "../store/useLike";
import { useAuth } from "../../auth/stores/useAuth";

/** Components */
import SmallSpinner from "../../components/SmallSpinner";

/**
 * LikeBtn Component
 * * Gestiona la interacción de "Me gusta" para una contribución específica.
 * Proporciona feedback visual inmediato mediante un estado local y se sincroniza
 * con el estado global de autenticación y contribuciones.
 */
export default function LikeBtn() {
  // --- Hooks & State ---
  const { contributionData } = useContribution();
  const { isLiked, loading, fetchLikeStatus, toggleLike } = useLike();
  const { user } = useAuth();

  /**
   * localCount: Maneja el contador de forma optimista en la UI
   * antes de que la API confirme el cambio.
   */
  const [localCount, setLocalCount] = useState(0);

  // --- Side Effects ---

  /**
   * Sincroniza el contador local cuando los datos de la contribución cambian
   */
  useEffect(() => {
    if (contributionData?.likesCount !== undefined) {
      setLocalCount(contributionData.likesCount);
    }
  }, [contributionData]);

  /**
   * Recupera el estado inicial (si el usuario ya dio like) al cargar la contribución
   */
  useEffect(() => {
    if (contributionData?.id) {
      fetchLikeStatus(contributionData.id);
    }
  }, [fetchLikeStatus, contributionData]);

  // --- Handlers ---

  /**
   * Ejecuta la acción de toggle y actualiza el contador localmente
   * para mejorar la percepción de velocidad (Optimistic UI).
   */
  const handleLikeToggle = () => {
    if (!contributionData?.id) return;

    // Actualización optimista del contador
    setLocalCount((prev) => (isLiked ? prev - 1 : prev + 1));

    // Llamada al servicio
    toggleLike(contributionData.id);
  };

  // --- Render ---
  return (
    <IconButton
      size="xs"
      aria-label="boton de like"
      p="2"
      variant="subtle"
      borderRadius="full"
      onClick={handleLikeToggle}
      disabled={user === null || !contributionData?.id}
      color={isLiked ? "blue.600" : "fg.subtle"}>
      {loading ? <SmallSpinner /> : isLiked ? <FaHeart /> : <FaRegHeart />}

      <Text fontSize="sm" fontWeight="bold">
        {localCount}
      </Text>
    </IconButton>
  );
}
