import axios, { AxiosError } from "axios";
import { create } from "zustand";
import { useAuth } from "../../auth/stores/useAuth";

const API_URL = import.meta.env.VITE_API_URL as string;

/* ---- UPDATE DONATE DATA ---- */
type UpdateDonateDataRequest = {
  cafesitoUrl?: string | null;
  aliasCbu?: string | null;
};

type SessionDataResponseDTO = {
  id: number;
  name: string;
  email: string;
  profilePhoto: string | null;
  role: string;
  points: number;
  strikes: number;
  aliasCbu: string | null;
  cafesitoUrl: string | null;
};

interface UserState {
  /* ---- UPDATE DONATE DATA ---- */
  updateDonateDataLoading: boolean;
  updateDonateDataError: string | null;
  updateDonateDataSuccess: boolean;
  fetchUpdateDonateData: (data: UpdateDonateDataRequest) => Promise<{
    success: boolean;
    data?: SessionDataResponseDTO | null;
    error?: string;
  }>;
  resetUpdateDonateDataState: () => void;
}

/* ============================================
   INITIAL STATE
============================================ */
/* ---- UPDATE DONATE DATA ---- */
const initialUpdateDonateDataState: Pick<
  UserState,
  "updateDonateDataLoading" | "updateDonateDataError" | "updateDonateDataSuccess"
> = {
  updateDonateDataLoading: false,
  updateDonateDataError: null,
  updateDonateDataSuccess: false,
};

/* ============================================
   STORE
============================================ */
export const useMonetization = create<UserState>()((set) => ({
  ...initialUpdateDonateDataState,

  /* ---- UPDATE DONATE DATA ---- */

  fetchUpdateDonateData: async (data: UpdateDonateDataRequest) => {
    set({
      updateDonateDataLoading: true,
      updateDonateDataError: null,
      updateDonateDataSuccess: false,
    });

    try {
      const response = await axios.patch<{
        data: SessionDataResponseDTO;
      }>(`${API_URL}/api/monetization`, data, {
        withCredentials: true,
      });

      const updatedUser = response.data.data;

      useAuth.getState().setUser(updatedUser);

      set({
        updateDonateDataLoading: false,
        updateDonateDataSuccess: true,
        updateDonateDataError: null,
      });

      return { success: true, data: updatedUser };
    } catch (error) {
      let message = "Error al actualizar los datos de donación";

      if (axios.isAxiosError(error)) {
        const axiosError = error as AxiosError<{ message?: string }>;
        message = axiosError.response?.data?.message ?? axiosError.message ?? message;
      }

      set({
        updateDonateDataLoading: false,
        updateDonateDataError: message,
        updateDonateDataSuccess: false,
      });

      return { success: false, error: message };
    }
  },

  /* ---- RESET STATE ---- */

  resetUpdateDonateDataState: () =>
    set({
      ...initialUpdateDonateDataState,
    }),
}));
