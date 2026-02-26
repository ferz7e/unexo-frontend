import { useEffect } from "react";
import { IconButton } from "@chakra-ui/react";
import { MdSave, MdOutlineSave } from "react-icons/md";

/** Components & UI */
import { toaster } from "../../components/ui/toaster";
import SmallSpinner from "../../components/SmallSpinner";

/** Stores & Hooks */
import { useContribution } from "../../contribution/store/useContribution";
import { useSavedContribution } from "../store/useSavedContribution";
import { useAuth } from "../../auth/stores/useAuth";

/**
 * SavedContributionBtn Component
 * * Permite a los usuarios autenticados guardar o eliminar contribuciones de su colección personal.
 * Gestiona estados de carga, persistencia en el store y notificaciones (toasts) de éxito.
 */
export default function SavedContributionBtn() {
  // --- Global State & Store Subscriptions ---
  const { user } = useAuth();
  const { contributionData } = useContribution();

  const { isSaved, loading, toggleSavedSuccess, fetchSavedStatus, toggleSaved, resetSavedState } =
    useSavedContribution();

  // --- Side Effects ---

  /**
   * Sincronización de estado inicial:
   * Al cambiar de contribución o montar el componente, resetea el estado previo
   * y verifica si el nuevo aporte ya está marcado como guardado por el usuario.
   */
  useEffect(() => {
    resetSavedState();

    if (contributionData?.id) {
      fetchSavedStatus(contributionData.id);
    }
  }, [contributionData?.id, fetchSavedStatus, resetSavedState]);

  /**
   * Feedback de Usuario:
   * Dispara una notificación visual (Toast) cuando la acción de
   * guardar/quitar se completa exitosamente en el servidor.
   */
  useEffect(() => {
    if (toggleSavedSuccess) {
      toaster.create({
        title: isSaved ? "Aporte guardado" : "El aporte se quitó de guardados",
        type: "success",
      });
    }
  }, [toggleSavedSuccess, isSaved]);

  // --- Handlers ---

  /**
   * Ejecuta la acción de persistencia si existe una contribución válida.
   */
  const handleToggleSave = () => {
    if (contributionData?.id) {
      toggleSaved(contributionData.id);
    }
  };

  // --- Render ---
  return (
    <IconButton
      aria-label="boton de guardar"
      p="2"
      size="xs"
      variant="subtle"
      borderRadius="full"
      onClick={handleToggleSave}
      // Deshabilitado si no hay sesión activa o falta el ID de la contribución
      disabled={user === null || !contributionData?.id}
      color={isSaved ? "blue.600" : "fg.subtle"}>
      {loading ? <SmallSpinner /> : isSaved ? <MdSave /> : <MdOutlineSave />}
    </IconButton>
  );
}
