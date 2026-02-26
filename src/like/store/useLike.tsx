import { create } from "zustand";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

/* ============================================
   STORE STATE
============================================ */

interface LikeState {
  isLiked: boolean;
  loading: boolean;
  error: string | null;

  fetchLikeStatus: (id: number) => Promise<void>;
  toggleLike: (id: number) => Promise<void>;
}

/* ============================================
   STORE
============================================ */

export const useLike = create<LikeState>((set, get) => ({
  isLiked: false,
  loading: false,
  error: null,

  /* ---- LIKE STATUS ---- */
  fetchLikeStatus: async (id: number) => {
    set({ loading: true, error: null });

    try {
      const res = await axios.get(`${API_URL}/api/likes/${id}`, {
        withCredentials: true,
      });

      set({
        isLiked: res.data.data,
        loading: false,
      });
    } catch (e) {
      set({
        error: axios.isAxiosError(e) ? e.message : "Error al obtener like",
        loading: false,
      });
    }
  },

  /* ---- LIKE TOGGLE ---- */
  toggleLike: async (id: number) => {
    set({ loading: true, error: null });

    try {
      const prevLiked = get().isLiked;

      await axios.post(`${API_URL}/api/likes/toggle/${id}`, {}, { withCredentials: true });

      // Solo actualiza isLiked real, sin tocar contador
      set({
        isLiked: !prevLiked,
        loading: false,
      });
    } catch (e) {
      set({
        error: axios.isAxiosError(e) ? e.message : "Error al togglear like",
        loading: false,
      });
    }
  },
}));
