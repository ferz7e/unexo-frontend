import { create } from "zustand";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

/* ============================================
   TYPES
============================================ */
/* ---- UPDATE AD ---- */
export type UpdateAdDTO = {
  imageDesktop: string | null;
  imageMobile: string | null;
  targetUrl: string | null;
  isActive: boolean;
};

/* ---- GET ADS ---- */
export interface GetAdsResponseDTO {
  page: "register" | "login" | "landing" | "account" | "search" | "contribution" | "dashboard";
  slot: "sidebar" | "banner";
  order: number;
  imageDesktop?: string | null;
  imageMobile?: string | null;
  targetUrl?: string | null;
  adStatus?: "pending" | "active" | "expired" | "canceled" | null;
}

export type GetAdsResponseListDTO = GetAdsResponseDTO[];

/* ---- CREATE CONTRACT ---- */
export interface AddAdContractDTO {
  advertiserId: number;
  price: number;
}

/* ---- UPDATE CONTRACT ---- */
export interface UpdateAdContractDTO {
  status?: "pending" | "active" | "expired" | "canceled";
  price?: number;
}

/* ============================================
   STORE STATE
============================================ */
interface AdState {
  /* ---- UPDATE AD ---- */
  updateAdLoading: boolean;
  updateAdSuccess: boolean;
  updateAdError: string | null;
  axiosUpdateAd: (data: UpdateAdDTO, id: number) => Promise<void>;
  resetUpdateAdState: () => void;

  /* ---- GET ADS ---- */
  ads: GetAdsResponseListDTO | null;
  getAdsLoading: boolean;
  getAdsSuccess: boolean;
  getAdsError: string | null;
  axiosGetAds: () => Promise<void>;
  resetGetAdsState: () => void;

  /* ---- CREATE CONTRACT ---- */
  createContractLoading: boolean;
  createContractSuccess: boolean;
  createContractError: string | null;
  axiosCreateContract: (id: number, data: AddAdContractDTO) => Promise<void>;
  resetCreateContractState: () => void;

  /* ---- UPDATE CONTRACT ---- */
  updateContractLoading: boolean;
  updateContractSuccess: boolean;
  updateContractError: string | null;
  axiosUpdateContract: (id: number, data: UpdateAdContractDTO) => Promise<void>;
  resetUpdateContractState: () => void;

  /* ---- EXTEND CONTRACT ---- */
  extendContractLoading: boolean;
  extendContractSuccess: boolean;
  extendContractError: string | null;
  axiosExtendContract: (id: number) => Promise<void>;
  resetExtendContractState: () => void;
}

/* ============================================
   INITIAL STATES
============================================ */
/* ---- UPDATE AD ---- */
const initialUpdateAdState = {
  updateAdLoading: false,
  updateAdSuccess: false,
  updateAdError: null,
};
/* ---- GET ADS ---- */
const initialGetAdsState = {
  ads: null,
  getAdsLoading: false,
  getAdsSuccess: false,
  getAdsError: null,
};
/* ---- CREATE CONTRACT ---- */
const initialCreateContractState = {
  createContractLoading: false,
  createContractSuccess: false,
  createContractError: null,
};
/* ---- UPDATE CONTRACT ---- */
const initialUpdateContractState = {
  updateContractLoading: false,
  updateContractSuccess: false,
  updateContractError: null,
};
/* ---- EXTEND CONTRACT ---- */
const initialExtendContractState = {
  extendContractLoading: false,
  extendContractSuccess: false,
  extendContractError: null,
};
/* ============================================
   STORE
============================================ */
export const useAd = create<AdState>((set) => ({
  ...initialUpdateAdState,
  ...initialGetAdsState,
  ...initialCreateContractState,
  ...initialUpdateContractState,
  ...initialExtendContractState,

  /* ---- UPDATE AD ---- */
  axiosUpdateAd: async (data, id) => {
    set({
      updateAdLoading: true,
      updateAdSuccess: false,
      updateAdError: null,
    });

    try {
      await axios.patch(`${API_URL}/api/ads/${id}`, data, {
        withCredentials: true,
      });

      set({
        updateAdLoading: false,
        updateAdSuccess: true,
      });
    } catch (err) {
      set({
        updateAdLoading: false,
        updateAdSuccess: false,
        updateAdError:
          axios.isAxiosError(err) && err.response?.data?.message
            ? err.response.data.message
            : "Error al editar el anuncio",
      });
    }
  },

  /* ---- GET ADS ---- */
  axiosGetAds: async () => {
    set({
      getAdsLoading: true,
      getAdsSuccess: false,
      getAdsError: null,
    });

    try {
      const response = await axios.get(`${API_URL}/api/ads/`);

      set({
        ads: response.data.data,
        getAdsLoading: false,
        getAdsSuccess: true,
      });
    } catch (err) {
      set({
        getAdsLoading: false,
        getAdsSuccess: false,
        getAdsError:
          axios.isAxiosError(err) && err.response?.data?.message
            ? err.response.data.message
            : "Error al obtener los anuncios",
      });
    }
  },

  /* ---- CREATE CONTRACT ---- */
  axiosCreateContract: async (id, data) => {
    set({
      createContractLoading: true,
      createContractSuccess: false,
      createContractError: null,
    });

    try {
      await axios.post(`${API_URL}/api/ads/contract/${id}`, data, {
        withCredentials: true,
      });

      set({
        createContractLoading: false,
        createContractSuccess: true,
      });
    } catch (err) {
      set({
        createContractLoading: false,
        createContractSuccess: false,
        createContractError:
          axios.isAxiosError(err) && err.response?.data?.message
            ? err.response.data.message
            : "Error al intentar crear el contrato",
      });
    }
  },

  /* ---- UPDATE CONTRACT ---- */
  axiosUpdateContract: async (id, data) => {
    set({
      updateContractLoading: true,
      updateContractSuccess: false,
      updateContractError: null,
    });

    try {
      await axios.patch(`${API_URL}/api/ads/contract/${id}`, data, {
        withCredentials: true,
      });

      set({
        updateContractLoading: false,
        updateContractSuccess: true,
      });
    } catch (err) {
      set({
        updateContractLoading: false,
        updateContractSuccess: false,
        updateContractError:
          axios.isAxiosError(err) && err.response?.data?.message
            ? err.response.data.message
            : "Error al intentar editar el contrato",
      });
    }
  },
  /* ---- EXTEND CONTRACT ---- */
  axiosExtendContract: async (id) => {
    set({
      extendContractLoading: true,
      extendContractSuccess: false,
      extendContractError: null,
    });

    try {
      await axios.patch(`${API_URL}/api/ads/contract/extend/${id}`, null, { withCredentials: true });

      set({
        extendContractLoading: false,
        extendContractSuccess: true,
      });
    } catch (err) {
      set({
        extendContractLoading: false,
        extendContractSuccess: false,
        extendContractError:
          axios.isAxiosError(err) && err.response?.data?.message
            ? err.response.data.message
            : "Error al intentar extender el contrato",
      });
    }
  },

  /* ---- RESETS ---- */
  resetUpdateAdState: () => set({ ...initialUpdateAdState }),
  resetGetAdsState: () => set({ ...initialGetAdsState }),
  resetCreateContractState: () => set({ ...initialCreateContractState }),
  resetUpdateContractState: () => set({ ...initialUpdateContractState }),
  resetExtendContractState: () => set({ ...initialExtendContractState }),
}));
