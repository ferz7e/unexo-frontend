import { create } from "zustand";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

/* ============================================
   TYPES
============================================ */

/* ---- GET USER NOTIFICATIONS ---- */
type GetUserNotificationsResponseDTO = {
  id: number;
  message: string;
  notificationTypeId: number;
  createdAt: Date;
};
export type GetUserNotificationsListResponseDTO = GetUserNotificationsResponseDTO[];

/* ============================================
   STORE 
============================================ */

interface NotificationState {
  /* ---- GET USER NOTIFICATIONS ---- */
  getUserNotificationsData: GetUserNotificationsListResponseDTO | null;
  getUserNotificationsLoading: boolean;
  getUserNotificationsSuccess: boolean;
  getUserNotificationsError: string | null;

  fetchUserNotifications: () => Promise<void>;
  resetGetUserNotificationsState: () => void;

  /* ----UPDATE VISIBILITY CONTRIBUTION ---- */
  updateVisibilityNotificationLoading: boolean;
  updateVisibilityNotificationSuccess: boolean;
  updateVisibilityNotificationError: string | null;

  fetchUpdateVisibilityNotification: (id: string) => Promise<void>;
  resetUpdateVisibilityNotificationState: () => void;
}

/* ============================================
   INITIAL STATE
============================================ */

/* ---- GET USER NOTIFICATIONS ---- */
const initialGetUserNotificationsState = {
  getUserNotificationsData: null,
  getUserNotificationsLoading: false,
  getUserNotificationsSuccess: false,
  getUserNotificationsError: null,
};
/* ----UPDATE VISIBILITY CONTRIBUTION ---- */
const initialUpdateVisibilityNotificationState = {
  updateVisibilityNotificationLoading: false,
  updateVisibilityNotificationSuccess: false,
  updateVisibilityNotificationError: null,
};

/* ============================================
   STORE
============================================ */
export const useNotifications = create<NotificationState>((set) => ({
  ...initialGetUserNotificationsState,
  ...initialUpdateVisibilityNotificationState,

  /* ---- GET USER NOTIFICATIONS ---- */
  fetchUserNotifications: async () => {
    set({
      getUserNotificationsLoading: true,
      getUserNotificationsSuccess: false,
      getUserNotificationsError: null,
    });

    try {
      const res = await axios.get<{ data: GetUserNotificationsListResponseDTO }>(`${API_URL}/api/notifications/`, {
        withCredentials: true,
      });

      set({
        getUserNotificationsData: res.data.data,
        getUserNotificationsLoading: false,
        getUserNotificationsSuccess: true,
      });
    } catch (err) {
      set({
        getUserNotificationsError: axios.isAxiosError(err) ? err.message : "Error al obtener las notificaciónes",
        getUserNotificationsLoading: false,
        getUserNotificationsSuccess: false,
      });
    }
  },
  /* ----UPDATE VISIBILITY CONTRIBUTION ---- */

  fetchUpdateVisibilityNotification: async (id: string) => {
    set({
      updateVisibilityNotificationLoading: true,
      updateVisibilityNotificationSuccess: false,
      updateVisibilityNotificationError: null,
    });

    try {
      await axios.patch(
        `${API_URL}/api/notifications/visibility/${id}`,
        {}, // sin body
        { withCredentials: true } // configuración correcta
      );

      set({
        updateVisibilityNotificationLoading: false,
        updateVisibilityNotificationSuccess: true,
      });
    } catch (err) {
      set({
        updateVisibilityNotificationError:
          axios.isAxiosError(err) && err.response?.data?.message
            ? err.response.data.message
            : "Error al actualizar la notificación",
        updateVisibilityNotificationLoading: false,
        updateVisibilityNotificationSuccess: false,
      });
    }
  },

  /* ---- RESET STATE ---- */
  resetGetUserNotificationsState: () => set({ ...initialGetUserNotificationsState }),
  resetUpdateVisibilityNotificationState: () => set({ ...initialUpdateVisibilityNotificationState }),
}));
