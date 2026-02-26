import { useEffect } from "react";

import { Button, Icon } from "@chakra-ui/react";

import { useNotifications } from "../store/useNotification";

import SmallSpinner from "../../components/SmallSpinner";

import { MdDelete } from "react-icons/md";

export default function UpdateVisibilityBtn({ id }: { id: number }) {
  /* =========================
  DESESTRUCTURAR STORE
  ========================= */
  const {
    resetUpdateVisibilityNotificationState,
    fetchUpdateVisibilityNotification,
    fetchUserNotifications,
    updateVisibilityNotificationLoading,
    updateVisibilityNotificationSuccess,
    updateVisibilityNotificationError,
  } = useNotifications();

  /* =========================
  AL CARGAR EL COMPONENTE
  ========================= */
  useEffect(() => {
    resetUpdateVisibilityNotificationState();
  }, [resetUpdateVisibilityNotificationState]);

  /* =========================
  SUCCESS AND ERROR
  ========================= */
  useEffect(() => {
    if (updateVisibilityNotificationSuccess) {
      fetchUserNotifications();
      resetUpdateVisibilityNotificationState();
    }

    if (updateVisibilityNotificationError) {
      resetUpdateVisibilityNotificationState();
    }
  }, [
    updateVisibilityNotificationSuccess,
    updateVisibilityNotificationError,
    fetchUserNotifications,
    resetUpdateVisibilityNotificationState,
  ]);

  /* =========================
  SUBMIT
  ========================= */
  const onSubmit = async () => {
    await fetchUpdateVisibilityNotification(id.toString());
  };

  return (
    <Button variant="ghost" color="red.600" onClick={onSubmit}>
      {updateVisibilityNotificationLoading ? (
        <SmallSpinner />
      ) : (
        <Icon>
          <MdDelete />
        </Icon>
      )}
    </Button>
  );
}
