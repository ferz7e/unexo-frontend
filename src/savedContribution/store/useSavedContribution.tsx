import { create } from "zustand";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

/* ============================================
   TYPES
============================================ */
type SavedContributionResponseDTO = {
  id: number;
  userId: number;
  contributionId: number;
  savedAt: Date;
  contribution: {
    title: string;
    description: string;
    status: "active" | "suspended" | "deleted";
    type: { name: string };
    user: { name: string };
  };
};

type UserSavedContributionsMetaDTO = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

/* ============================================
   STORE STATE
============================================ */
interface SavedState {
  /* SAVED */
  isSaved: boolean;
  loading: boolean;
  error: string | null;
  toggleSavedSuccess: boolean;

  fetchSavedStatus: (id: number) => Promise<void>;
  toggleSaved: (id: number) => Promise<void>;
  resetSavedState: () => void;

  /* USER SAVED CONTRIBUTIONS */
  userSavedContributionsData: SavedContributionResponseDTO[] | null;
  userSavedContributionsMeta: UserSavedContributionsMetaDTO | null;
  userSavedContributionsLoading: boolean;
  userSavedContributionsSuccess: boolean;
  userSavedContributionsError: string | null;

  fetchUserSavedContributions: (page?: number) => Promise<void>;
  resetUserSavedContributionsState: () => void;

  /* DELETE SAVED CONTRIBUTION */
  deleteSavedContributionLoading: boolean;
  deleteSavedContributionSuccess: boolean;
  deleteSavedContributionError: string | null;

  deleteSavedContribution: (id: number) => Promise<void>;
  resetDeleteSavedContributionState: () => void;
}

/* ============================================
   INITIAL STATE
============================================ */
/* SAVED */
const initialSavedState = {
  isSaved: false,
  loading: false,
  error: null as string | null,
  toggleSavedSuccess: false,
};
/* USER SAVED CONTRIBUTIONS */
const initialUserSavedContributionsState = {
  userSavedContributionsData: null as SavedContributionResponseDTO[] | null,
  userSavedContributionsMeta: null as UserSavedContributionsMetaDTO | null,
  userSavedContributionsLoading: false,
  userSavedContributionsSuccess: false,
  userSavedContributionsError: null as string | null,
};

/* DELETE SAVED CONTRIBUTION */
const initialDeleteSavedContributionState = {
  deleteSavedContributionLoading: false,
  deleteSavedContributionSuccess: false,
  deleteSavedContributionError: null as string | null,
};

/* ============================================
   STORE
============================================ */
export const useSavedContribution = create<SavedState>((set, get) => ({
  ...initialSavedState,
  ...initialUserSavedContributionsState,
  ...initialDeleteSavedContributionState,

  /* ---- SAVED ---- */

  fetchSavedStatus: async (id: number) => {
    set({ loading: true });

    try {
      const res = await axios.get(`${API_URL}/api/savedContributions/${id}`, {
        withCredentials: true,
      });

      set({
        isSaved: res.data.data,
        loading: false,
      });
    } catch (e) {
      set({
        error: axios.isAxiosError(e) ? e.message : "Error al obtener estado de guardado",
        loading: false,
      });
    }
  },

  toggleSaved: async (id: number) => {
    set({ loading: true, toggleSavedSuccess: false });

    const prevSaved = get().isSaved;
    const newSaved = !prevSaved;

    try {
      await axios.post(`${API_URL}/api/savedContributions/toggle/${id}`, {}, { withCredentials: true });

      set({
        isSaved: newSaved,
        loading: false,
        toggleSavedSuccess: true,
      });
    } catch (e) {
      set({
        error: axios.isAxiosError(e) ? e.message : "Error al togglear guardado",
        loading: false,
      });
    }
  },

  /* ---- USER SAVED CONTRIBUTIONS ---- */

  fetchUserSavedContributions: async (page = 1) => {
    set({
      userSavedContributionsLoading: true,
      userSavedContributionsError: null,
      userSavedContributionsSuccess: false,
    });

    try {
      const res = await axios.get(`${API_URL}/api/savedContributions`, {
        params: { page },
        withCredentials: true,
      });

      set({
        userSavedContributionsData: res.data.data.data,
        userSavedContributionsMeta: res.data.data.meta,
        userSavedContributionsLoading: false,
        userSavedContributionsSuccess: true,
      });
    } catch (err) {
      set({
        userSavedContributionsError: axios.isAxiosError(err)
          ? err.message
          : "Error al obtener contribuciones guardadas",
        userSavedContributionsLoading: false,
        userSavedContributionsSuccess: false,
      });
    }
  },

  /* ---- DELETE SAVED CONTRIBUTION ---- */

  deleteSavedContribution: async (id: number) => {
    set({
      deleteSavedContributionLoading: true,
      deleteSavedContributionError: null,
      deleteSavedContributionSuccess: false,
    });

    try {
      await axios.delete(`${API_URL}/api/savedContributions/${id}`, {
        withCredentials: true,
      });

      set({
        deleteSavedContributionLoading: false,
        deleteSavedContributionSuccess: true,
        isSaved: false,
      });
    } catch (err) {
      set({
        deleteSavedContributionError: axios.isAxiosError(err) ? err.message : "Error al borrar contribución guardada",
        deleteSavedContributionLoading: false,
      });
    }
  },

  /* ---- RESET ---- */

  resetSavedState: () => set({ ...initialSavedState }),
  resetUserSavedContributionsState: () => set({ ...initialUserSavedContributionsState }),
  resetDeleteSavedContributionState: () => set({ ...initialDeleteSavedContributionState }),
}));
