import { create } from "zustand";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

/* ============================================
   TYPES
============================================ */

/* ---- GET ADMINS---- */
export type GetAdminResponseDTO = {
  id: number;
  email: string;
  name: string;
  logsCount: number;
};

export type GetAdminsResponseListDTO = GetAdminResponseDTO[];

/* ============================================
   STORE STATE
============================================ */
interface FounderState {
  /* ---- GET ADMINS---- */
  adminsData: GetAdminsResponseListDTO;
  adminsLoading: boolean;
  adminsError: string | null;
  adminsSuccess: boolean;

  getAdmins: () => Promise<void>;
  resetAdminsState: () => void;
}

/* ============================================
   INITIAL STATE
============================================ */

/* ---- GET ADMINS---- */
const initialAdminsState = {
  adminsData: [],
  adminsLoading: false,
  adminsError: null,
  adminsSuccess: false,
};

/* ============================================
   STORE
============================================ */
export const useAdmin = create<FounderState>((set) => ({
  ...initialAdminsState,

  /* ---- GET ADMINS---- */
  getAdmins: async () => {
    set({ adminsLoading: true, adminsError: null });

    try {
      const res = await axios.get(`${API_URL}/api/admin/`, {
        withCredentials: true,
      });

      const data: GetAdminsResponseListDTO = res.data.data;

      set({
        adminsData: data,
        adminsLoading: false,
        adminsSuccess: true,
      });
    } catch (error) {
      const message = axios.isAxiosError(error) ? error.message : "Error al obtener los administradores";

      set({
        adminsError: message,
        adminsLoading: false,
        adminsSuccess: false,
      });
    }
  },

  resetAdminsState: () => set({ ...initialAdminsState }),
}));
