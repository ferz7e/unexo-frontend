import { useEffect, useRef, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Text, Dialog, CloseButton, Portal, Link } from "@chakra-ui/react";

/** UI Components & Feedback */
import { toaster } from "../../components/ui/toaster";
import SmallSpinner from "../../components/SmallSpinner";

/** Stores & Hooks */
import { useDownloadContribution } from "../store/useDownloadContribution";
import { useContribution } from "../../contribution/store/useContribution";
import { useAuth } from "../../auth/stores/useAuth";

/**
 * DownloadContributionBtn Component
 * Gestiona el flujo de descarga de archivos, validación de puntos (NexoPoints)
 * y redirección retardada tras la obtención del enlace de descarga.
 */
export default function DownloadContributionBtn() {
  // --- Store Subscriptions ---
  const { contributionData } = useContribution();
  const { user } = useAuth();
  const { resetDownloadState, fetchDownload, downloadLoading, downloadError } = useDownloadContribution();

  // --- Local State & Refs ---
  const navigate = useNavigate();
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [triggerRedirect, setTriggerRedirect] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  // --- Handlers ---

  /**
   * Verifica la existencia de una sesión activa.
   * Redirige al login si el usuario no está autenticado.
   */
  const handleRequireAuth = useCallback(
    (e?: React.MouseEvent) => {
      if (!user) {
        e?.preventDefault();
        navigate("/auth/login");
        return false;
      }
      return true;
    },
    [user, navigate],
  );

  /**
   * Inicia el proceso de descarga mediante el store.
   * Si tiene éxito, activa el contador para la redirección automática.
   */
  const handleStartDownload = async () => {
    if (!handleRequireAuth() || !contributionData?.id) return;

    const url = await fetchDownload(contributionData.id);

    if (url) {
      setDownloadUrl(url);
      toaster.create({
        title: "Descarga lista",
        description: "Redirigiendo en 2 segundos…",
        type: "success",
      });
    }
  };

  // --- Side Effects ---

  /** Observador de errores provenientes del backend */
  useEffect(() => {
    if (downloadError) {
      toaster.create({
        title: downloadError,
        type: "error",
      });
      resetDownloadState();
    }
  }, [downloadError, resetDownloadState]);

  /** * Maneja la lógica de retraso (2 segundos) para la redirección.
   * Se encarga de la limpieza del timeout para prevenir memory leaks.
   */
  useEffect(() => {
    if (!downloadUrl) return;

    timeoutRef.current = window.setTimeout(() => {
      setTriggerRedirect(true);
    }, 2000);

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [downloadUrl]);

  return (
    <>
      <Dialog.Root placement="center">
        <Dialog.Trigger asChild>
          <Button
            colorPalette="blue"
            size={{ base: "sm", md: "md" }}
            disabled={!contributionData?.id}
            onClick={(e) => handleRequireAuth(e)}>
            Descargar
          </Button>
        </Dialog.Trigger>

        <Portal>
          <Dialog.Backdrop />
          <Dialog.Positioner>
            <Dialog.Content>
              <Dialog.Header>
                <Dialog.Title fontWeight="medium">Confirmar descarga</Dialog.Title>
              </Dialog.Header>

              <Dialog.Body>
                <Text fontSize="sm">
                  ¿Desea descargar este aporte? Se le descontarán{" "}
                  <Text as="span" fontWeight="medium">
                    5 NexoPoints
                  </Text>
                  .
                </Text>
              </Dialog.Body>

              <Dialog.Footer>
                <Button
                  colorPalette="blue"
                  size={{ base: "sm", md: "md" }}
                  onClick={handleStartDownload}
                  disabled={downloadLoading}>
                  {downloadLoading ? <SmallSpinner /> : "Descargar"}
                </Button>
              </Dialog.Footer>

              <Dialog.CloseTrigger asChild>
                <CloseButton size="sm" />
              </Dialog.CloseTrigger>
            </Dialog.Content>
          </Dialog.Positioner>
        </Portal>
      </Dialog.Root>

      {/* Renderizado condicional del link de descarga invisible */}
      {triggerRedirect && downloadUrl && (
        <Link href={downloadUrl} target="_blank" rel="noopener noreferrer" display="none" ref={(el) => el?.click()} />
      )}
    </>
  );
}
