import { create } from "zustand";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

/* ============================================
   TYPES
============================================ */

/* ---- USER DOWNLOADED CONTRIBUTIONS  ---- */
type DownloadedContributionsResponseDTO = {
  id: number;
  userId: number;
  contributionId: number;
  downloadedAt: Date;
  contribution: {
    title: string;
    description: string;
    url: string;
    status: "active" | "suspended" | "deleted";
    type: { name: string };
    user: { name: string; aliasCbu: string | null; cafesitoUrl: string | null };
  };
};

type DownloadedContributionsMeta = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

/* ============================================
   STORE STATE UNIFICADO
============================================ */
interface DownloadContributionState {
  /* ---- DOWNLOAD ---- */
  downloadUrl: string | null;
  downloadLoading: boolean;
  downloadError: string | null;
  fetchDownload: (id: number) => Promise<string | null>;
  resetDownloadState: () => void;

  /* ---- USER DOWNLOADED CONTRIBUTIONS  ---- */
  downloadedContributionsData: DownloadedContributionsResponseDTO[] | null;
  downloadedContributionsMeta: DownloadedContributionsMeta | null;
  downloadedContributionsLoading: boolean;
  downloadedContributionsSuccess: boolean;
  downloadedContributionsError: string | null;

  fetchDownloadedContributions: (page?: number) => Promise<void>;
  resetDownloadedContributionsState: () => void;

  /* ---- DELETE DOWNLOADED CONTRIBUTION  ---- */
  deleteDownloadedContributionLoading: boolean;
  deleteDownloadedContributionSuccess: boolean;
  deleteDownloadedContributionError: string | null;
  deleteDownloadedContribution: (id: number) => Promise<void>;
  resetDeleteDownloadedContributionState: () => void;
}

/* ============================================
   INITIAL STATE
============================================ */
/* ---- DOWNLOAD ---- */
const initialDownloadState = {
  downloadUrl: null,
  downloadLoading: false,
  downloadError: null,
};
/* ---- USER DOWNLOADED CONTRIBUTIONS  ---- */
const initialDownloadedContributionsState = {
  downloadedContributionsData: null,
  downloadedContributionsMeta: null,
  downloadedContributionsLoading: false,
  downloadedContributionsSuccess: false,
  downloadedContributionsError: null,
};
/* ---- DELETE DOWNLOADED CONTRIBUTION  ---- */
const initialDeleteDownloadedContributionState = {
  deleteDownloadedContributionLoading: false,
  deleteDownloadedContributionSuccess: false,
  deleteDownloadedContributionError: null as string | null,
};

/* ============================================
   STORE
============================================ */
export const useDownloadContribution = create<DownloadContributionState>((set) => ({
  ...initialDownloadState,
  ...initialDownloadedContributionsState,
  ...initialDeleteDownloadedContributionState,

  /* ---- DOWNLOAD ---- */
  fetchDownload: async (id: number) => {
    set({ downloadLoading: true, downloadError: null });

    try {
      const res = await axios.post(`${API_URL}/api/downloadContribution/${id}`, {}, { withCredentials: true });
      const url = res.data.data.url;
      set({ downloadUrl: url, downloadLoading: false });
      return url;
    } catch (error: unknown) {
      let msg = "Error interno del servidor.";
      if (axios.isAxiosError(error)) msg = error.response?.data?.message ?? msg;
      set({ downloadError: msg, downloadLoading: false });
      return null;
    }
  },

  /* ---- USER DOWNLOADED CONTRIBUTIONS ---- */
  fetchDownloadedContributions: async (page?: number) => {
    set({
      downloadedContributionsData: null,
      downloadedContributionsMeta: null,
      downloadedContributionsLoading: true,
      downloadedContributionsError: null,
      downloadedContributionsSuccess: false,
    });

    try {
      const res = await axios.get(`${API_URL}/api/downloadContribution/`, {
        params: { page: page ?? 1 },
        withCredentials: true,
      });

      const { data, meta } = res.data;

      set({
        downloadedContributionsData: data,
        downloadedContributionsMeta: meta,
        downloadedContributionsLoading: false,
        downloadedContributionsSuccess: true,
      });
    } catch (error: unknown) {
      let msg = "Error interno del servidor.";
      if (axios.isAxiosError(error)) msg = error.response?.data?.message ?? msg;
      set({
        downloadedContributionsError: msg,
        downloadedContributionsLoading: false,
      });
    }
  },

  /* ---- DELETE DOWNLOADED CONTRIBUTION ---- */
  deleteDownloadedContribution: async (id: number) => {
    set({
      deleteDownloadedContributionLoading: true,
      deleteDownloadedContributionError: null,
      deleteDownloadedContributionSuccess: false,
    });

    try {
      await axios.delete(`${API_URL}/api/downloadContribution/${id}`, {
        withCredentials: true,
      });

      set({
        deleteDownloadedContributionLoading: false,
        deleteDownloadedContributionSuccess: true,
      });
    } catch (err) {
      set({
        deleteDownloadedContributionError: axios.isAxiosError(err)
          ? err.message
          : "Error al borrar contribución descargada",
        deleteDownloadedContributionLoading: false,
      });
    }
  },

  /* ---- RESET STATE ---- */
  resetDownloadState: () => set({ ...initialDownloadState }),
  resetDownloadedContributionsState: () => set({ ...initialDownloadedContributionsState }),
  resetDeleteDownloadedContributionState: () => set({ ...initialDeleteDownloadedContributionState }),
}));
