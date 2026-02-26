import { create } from "zustand";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

/* ============================================
   TYPES
============================================ */

/* ---- FILTER USER CONTRIBUTION---- */
export type SelectedContributionState = {
  type: string;
  faculty: string;
  degree: string;
  academicYear: string;
  subject: string;
  page: string; // agregado para paginación
};

export type GetFilteredContributionResponseDTO = {
  id: number;
  title: string;
  user: {
    name: string;
    profilePhoto?: string | null;
    role: "user" | "admin" | "founder";
  };
  facultyId: number;
  likesCount: number;
  downloadsCount: number;
  isOpen: boolean;
};

export interface GetFilteredContributionResponseListDTO {
  data: GetFilteredContributionResponseDTO[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

/* ---- FILTER ADMIN CONTRIBUTIONS---- */
export type SelectedAdminState = {
  id: string;
  status: string;
  page: string;
};
export type GetFilteredAdminContributionResponseDTO = {
  id: number;
  title: string;
  description: string;
  url: string;
  status: string;
  user: {
    name: string;
    role: "user" | "admin" | "founder";
  };
  likesCount: number;
  downloadsCount: number;
};

/* ---- FILTER ADMIN USERS---- */
type SelectedAdminUsersState = {
  id: string;
  strikes: string;
  page: string; // agregado page para paginación
};

export type GetFilteredAdminUserResponseDTO = {
  id: number;
  name: string;
  email: string;
  role: "user" | "admin" | "founder";
  strikes: number;
  points: number;
  _count: {
    contributions: number;
    likesOnContributions: number;
    downloads: number;
  };
};
export type GetFilteredAdminUserResponseListDTO = GetFilteredAdminUserResponseDTO[];

/* ---- FILTER REPORT---- */
export type SelectedReportsState = {
  id: string;
  contributionId: string;
  reason: string;
  reportStatus: string;
  page: string; // agregado page para paginación
};

export interface GetFilteredReportsResponseDTO {
  id: number;
  reporterId: number;
  userId: number;
  contributionId: number;
  reasonId: number;
  description: string;
  status: "pending" | "reviewing" | "resolved";
  createdAt: Date;
  userStrikes: number;
  contributionUrl: string;
  contributionStatus: "active" | "suspended" | "deleted";
}
export type GetFilteredReportsResponseListDTO = GetFilteredReportsResponseDTO[];

/* ---- FILTER LOG---- */
export type SelectedLogState = {
  id?: string;
  type?: "userDeleted" | "userStrike" | "contributionDeleted" | "updateContributionStatus" | "other";
  page?: string; // agregado para paginación
};

export type GetFilteredLogsResponseDTO = {
  id: number;
  type: "userDeleted" | "userStrike" | "contributionDeleted" | "updateContributionStatus" | "other";
  userId: number | null;
  adminId: number | null;
  isSystem: boolean;
  createdAt: Date;
};

export type GetFilteredLogsResponseListDTO = GetFilteredLogsResponseDTO[];

export interface GetFilteredLogsMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

/* ---- FILTER ADS---- */
export type AdPage = "register" | "login" | "landing" | "account" | "search" | "contribution" | "dashboard";
export type AdSlot = "sidebar" | "banner";

export interface SelectedAdState {
  id?: string;
  page?: AdPage;
}

export type GetFilteredAdsResponseDTO = {
  id: number;
  page: AdPage;
  slot: AdSlot;
  order: number;
  imageDesktop?: string | null;
  imageMobile?: string | null;
  isActive: boolean;
  targetUrl?: string | null;

  contractId: number | null;
  advertiserId: number | null;
  startDate: Date | null;
  endDate: Date | null;
  status: "pending" | "active" | "expired" | "canceled" | null;
  price: number | null;
  clicks: number | null;

  advertiserName: string | null;
  advertiserEmail: string | null;
  advertiserPhone: string | null;
};

export type GetFilteredAdsResponseListDTO = GetFilteredAdsResponseDTO[];

/* ============================================
   STORE STATE
============================================ */
interface FilterState {
  /* ---- FILTER USER CONTRIBUTION---- */
  selected: SelectedContributionState;
  isOpen: boolean;
  filteredContributions: GetFilteredContributionResponseDTO[];
  filteredContributionsMeta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  filteredContributionsLoading: boolean;
  filteredContributionsError: string | null;
  filteredContributionsSuccess: boolean;

  setSelected: (field: keyof SelectedContributionState, value: string) => void;
  setIsOpen: (value: boolean | ((prev: boolean) => boolean)) => void;
  fetchFilteredContributions: () => Promise<void>;
  resetFilterContributionState: () => void;

  /* ---- FILTER ADMIN CONTRIBUTIONS---- */
  adminSelected: SelectedAdminState;
  filteredAdminData: GetFilteredAdminContributionResponseDTO[];
  filteredAdminMeta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  filteredAdminLoading: boolean;
  filteredAdminError: string | null;
  filteredAdminSuccess: boolean;

  setAdminSelected: (field: keyof SelectedAdminState, value: string) => void;
  fetchFilteredAdminContributions: () => Promise<void>;
  resetFilterAdminContributionState: () => void;

  /* ---- FILTER ADMIN USERS---- */
  adminUsersSelected: SelectedAdminUsersState;
  filteredAdminUsers: GetFilteredAdminUserResponseListDTO;
  filteredAdminUsersMeta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  filteredAdminUsersLoading: boolean;
  filteredAdminUsersError: string | null;
  filteredAdminUsersSuccess: boolean;

  setAdminUsersSelected: (field: keyof SelectedAdminUsersState, value: string) => void;
  fetchFilteredAdminUsers: () => Promise<void>;
  resetFilterAdminUsersState: () => void;

  /* ---- FILTER REPORT---- */
  reportSelected: SelectedReportsState;
  filteredReports: GetFilteredReportsResponseListDTO;
  filteredReportsLoading: boolean;
  filteredReportsError: string | null;
  filteredReportsSuccess: boolean;
  filteredReportsMeta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };

  setFilteredReportsSelected: (field: keyof SelectedReportsState, value: string) => void;
  fetchFilteredReports: () => Promise<void>;
  resetFilteredReportsState: () => void;

  /* ---- FILTER LOG---- */
  logSelected: SelectedLogState;
  filteredLogs: GetFilteredLogsResponseListDTO;
  filteredLogsMeta: GetFilteredLogsMeta;
  filteredLogsLoading: boolean;
  filteredLogsError: string | null;
  filteredLogsSuccess: boolean;

  setFilteredLogsSelected: (field: keyof SelectedLogState, value: string) => void;
  getFilteredLogs: () => Promise<void>;
  resetFilteredLogsState: () => void;

  /* ---- FILTER ADS---- */
  adSelected: SelectedAdState;
  filteredAds: GetFilteredAdsResponseListDTO;
  filteredAdsLoading: boolean;
  filteredAdsError: string | null;
  filteredAdsSuccess: boolean;

  setFilteredAdsSelected: (field: keyof SelectedAdState, value: string) => void;
  getFilteredAds: () => Promise<void>;
  resetFilteredAdsState: () => void;
}

/* ============================================
   INITIAL STATE
============================================ */
const initialFilterContributionsState = {
  selected: {
    type: "",
    faculty: "",
    degree: "",
    academicYear: "",
    subject: "",
    page: "1",
  } as SelectedContributionState,
  filteredContributions: [] as GetFilteredContributionResponseDTO[],
  filteredContributionsMeta: {
    page: 1,
    limit: 50,
    total: 0,
    totalPages: 0,
  },
  isOpen: false,
  filteredContributionsLoading: false,
  filteredContributionsError: null as string | null,
  filteredContributionsSuccess: false,
};

/* ---- FILTER ADMIN CONTRIBUTIONS---- */
const initialFilterAdminContributionState = {
  adminSelected: { id: "", status: "", page: "1" },
  filteredAdminData: [] as GetFilteredAdminContributionResponseDTO[],
  filteredAdminMeta: {
    page: 1,
    limit: 50,
    total: 0,
    totalPages: 0,
  },
  filteredAdminLoading: false,
  filteredAdminError: null as string | null,
  filteredAdminSuccess: false,
};

/* ---- INITIAL STATE FILTER ADMIN USERS ---- */
const initialFilterAdminUsersState = {
  adminUsersSelected: { id: "", strikes: "", page: "1" },
  filteredAdminUsers: [] as GetFilteredAdminUserResponseListDTO,
  filteredAdminUsersMeta: { page: 1, limit: 50, total: 0, totalPages: 0 },
  filteredAdminUsersLoading: false,
  filteredAdminUsersError: null,
  filteredAdminUsersSuccess: false,
};

/* ---- FILTER REPORT---- */
const initialFilterReportsState = {
  reportSelected: { id: "", contributionId: "", reason: "", reportStatus: "", page: "1" },
  filteredReports: [] as GetFilteredReportsResponseListDTO,
  filteredReportsLoading: false,
  filteredReportsError: null as string | null,
  filteredReportsSuccess: false,
  filteredReportsMeta: {
    page: 1,
    limit: 50,
    total: 0,
    totalPages: 0,
  },
};

/* ---- FILTER LOG---- */
const initialFilterLogsState = {
  logSelected: { id: "", type: undefined, page: "1" },
  filteredLogs: [] as GetFilteredLogsResponseListDTO,
  filteredLogsMeta: { page: 1, limit: 50, total: 0, totalPages: 0 },
  filteredLogsLoading: false,
  filteredLogsError: null as string | null,
  filteredLogsSuccess: false,
};

/* ---- FILTER ADS---- */
const initialFilterAdsState = {
  adSelected: { id: "", page: undefined },
  filteredAds: [] as GetFilteredAdsResponseListDTO,
  filteredAdsLoading: false,
  filteredAdsError: null as string | null,
  filteredAdsSuccess: false,
};

export const useFilter = create<FilterState>((set, get) => ({
  ...initialFilterContributionsState,
  ...initialFilterAdminContributionState,
  ...initialFilterAdminUsersState,
  ...initialFilterReportsState,
  ...initialFilterLogsState,
  ...initialFilterAdsState,

  /* ---- FILTER USER CONTRIBUTION ---- */
  setSelected: (field: keyof SelectedContributionState, value: string) => {
    set((prev) => ({
      selected: {
        ...prev.selected,
        [field]: value,
        ...(field !== "page" ? { page: "1" } : {}),
        ...(field === "type" && { faculty: "", degree: "", academicYear: "", subject: "" }),
        ...(field === "faculty" && { degree: "", academicYear: "", subject: "" }),
        ...(field === "degree" && { academicYear: "", subject: "" }),
        ...(field === "academicYear" && { subject: "" }),
      },
    }));
  },

  setIsOpen: (value) =>
    set((state) => ({
      isOpen: typeof value === "function" ? value(state.isOpen) : value,
    })),

  fetchFilteredContributions: async () => {
    set({ filteredContributionsLoading: true, filteredContributionsError: null });

    try {
      const selected = get().selected;
      const query = new URLSearchParams();

      Object.entries(selected).forEach(([key, value]) => {
        if (value) query.append(key, value);
      });

      const res = await axios.get(`${API_URL}/api/filter/contribution?${query.toString()}`, {
        withCredentials: true,
      });

      const { data } = res.data; // backend devuelve { success: true, data: { data, meta } }

      set({
        filteredContributions: data.data || [],
        filteredContributionsMeta: data.meta || initialFilterContributionsState.filteredContributionsMeta,
        filteredContributionsLoading: false,
        filteredContributionsSuccess: true,
      });
    } catch (error) {
      const message = axios.isAxiosError(error) ? error.message : "Error al filtrar contribuciones";

      set({
        filteredContributionsError: message,
        filteredContributionsLoading: false,
        filteredContributionsSuccess: false,
      });
    }
  },

  resetFilterContributionState: () => set({ ...initialFilterContributionsState }),

  /* ---- FILTER ADMIN CONTRIBUTIONS---- */
  setAdminSelected: (field: keyof SelectedAdminState, value: string) => {
    if (field === "id" && value && !/^\d*$/.test(value)) return;
    if (field === "status" && value && !["active", "suspended", "deleted"].includes(value)) return;
    if (field === "page" && value && !/^\d+$/.test(value)) return;

    set((prev) => ({
      adminSelected: { ...prev.adminSelected, [field]: value },
    }));
  },

  fetchFilteredAdminContributions: async () => {
    set({ filteredAdminLoading: true, filteredAdminError: null });

    try {
      const selected = get().adminSelected;
      const query = new URLSearchParams();

      if (selected.id) query.append("id", selected.id);
      if (selected.status) query.append("status", selected.status);
      if (selected.page) query.append("page", selected.page);

      const res = await axios.get(`${API_URL}/api/filter/contribution/admin?${query.toString()}`, {
        withCredentials: true,
      });

      const { data, meta } = res.data.data;

      set({
        filteredAdminData: data || [],
        filteredAdminMeta: meta,
        filteredAdminLoading: false,
        filteredAdminSuccess: true,
      });
    } catch (error) {
      const message = axios.isAxiosError(error) ? error.message : "Error al filtrar contribuciones";

      set({
        filteredAdminError: message,
        filteredAdminLoading: false,
        filteredAdminSuccess: false,
      });
    }
  },

  /* ---- FILTER ADMIN USERS---- */
  setAdminUsersSelected: (field, value) => {
    set((prev) => ({
      adminUsersSelected: {
        ...prev.adminUsersSelected,
        [field]: value,
        ...(field !== "page" ? { page: "1" } : {}),
      },
    }));
  },

  fetchFilteredAdminUsers: async () => {
    set({ filteredAdminUsersLoading: true, filteredAdminUsersError: null });

    try {
      const selected = get().adminUsersSelected;
      const query = new URLSearchParams();

      if (selected.id) query.append("id", selected.id);
      if (selected.strikes) query.append("strikes", selected.strikes);
      if (selected.page) query.append("page", selected.page);

      const res = await axios.get(`${API_URL}/api/filter/user/admin?${query.toString()}`, {
        withCredentials: true,
      });

      const { data, meta } = res.data.data;

      set({
        filteredAdminUsers: data || [],
        filteredAdminUsersMeta: meta || { page: 1, limit: 50, total: 0, totalPages: 0 },
        filteredAdminUsersLoading: false,
        filteredAdminUsersSuccess: true,
      });
    } catch (error) {
      const message = axios.isAxiosError(error) ? error.message : "Error al filtrar los usuarios";

      set({
        filteredAdminUsersError: message,
        filteredAdminUsersLoading: false,
        filteredAdminUsersSuccess: false,
      });
    }
  },

  /* ---- FILTER REPORT, LOG, ADS ---- */
  setFilteredReportsSelected: (field: keyof SelectedReportsState, value: string) => {
    set((prev) => ({
      reportSelected: {
        ...prev.reportSelected,
        [field]: value,
        ...(field !== "page" ? { page: "1" } : {}),
      },
    }));
  },

  fetchFilteredReports: async () => {
    set({ filteredReportsLoading: true, filteredReportsError: null });

    try {
      const selected = get().reportSelected;
      const query = new URLSearchParams();

      if (selected.id) query.append("id", selected.id);
      if (selected.contributionId) query.append("contributionId", selected.contributionId);
      if (selected.reason) query.append("reason", selected.reason);
      if (selected.reportStatus) query.append("reportStatus", selected.reportStatus);
      if (selected.page) query.append("page", selected.page);

      const res = await axios.get(`${API_URL}/api/filter/report/admin?${query.toString()}`, {
        withCredentials: true,
      });

      const { data, meta } = res.data.data;

      set({
        filteredReports: data || [],
        filteredReportsMeta: meta || initialFilterReportsState.filteredReportsMeta,
        filteredReportsLoading: false,
        filteredReportsSuccess: true,
      });
    } catch (error) {
      const message = axios.isAxiosError(error) ? error.message : "Error al filtrar reportes";

      set({
        filteredReportsError: message,
        filteredReportsLoading: false,
        filteredReportsSuccess: false,
      });
    }
  },

  setFilteredLogsSelected: (field: keyof SelectedLogState, value: string) => {
    set((prev) => ({
      logSelected: {
        ...prev.logSelected,
        [field]: value,
        ...(field !== "page" ? { page: "1" } : {}),
      },
    }));
  },

  getFilteredLogs: async () => {
    set({ filteredLogsLoading: true, filteredLogsError: null });

    try {
      const selected = get().logSelected;
      const query = new URLSearchParams();

      if (selected.id) query.append("id", selected.id);
      if (selected.type) query.append("type", selected.type);
      if (selected.page) query.append("page", selected.page);

      const res = await axios.get(`${API_URL}/api/filter/log/founder?${query.toString()}`, {
        withCredentials: true,
      });

      const { data, meta } = res.data.data;

      set({
        filteredLogs: data || [],
        filteredLogsMeta: meta || initialFilterLogsState.filteredLogsMeta,
        filteredLogsLoading: false,
        filteredLogsSuccess: true,
      });
    } catch (error) {
      const message = axios.isAxiosError(error) ? error.message : "Error al filtrar logs";

      set({
        filteredLogsError: message,
        filteredLogsLoading: false,
        filteredLogsSuccess: false,
      });
    }
  },

  setFilteredAdsSelected: (field, value) => {
    set((prev) => ({
      adSelected: { ...prev.adSelected, [field]: value },
    }));
  },

  getFilteredAds: async () => {
    set({ filteredAdsLoading: true, filteredAdsError: null });

    try {
      const selected = get().adSelected;
      const query = new URLSearchParams();

      if (selected.id) query.append("id", selected.id);
      if (selected.page) query.append("page", selected.page);

      const res = await axios.get(`${API_URL}/api/filter/ad/founder?${query.toString()}`, { withCredentials: true });

      const data: GetFilteredAdsResponseListDTO = res.data.data;

      set({
        filteredAds: data || [],
        filteredAdsLoading: false,
        filteredAdsSuccess: true,
      });
    } catch (error) {
      const message = axios.isAxiosError(error) ? error.message : "Error al filtrar Ads";

      set({
        filteredAdsError: message,
        filteredAdsLoading: false,
        filteredAdsSuccess: false,
      });
    }
  },

  resetFilterAdminContributionState: () => set({ ...initialFilterAdminContributionState }),
  resetFilterAdminUsersState: () => set({ ...initialFilterAdminUsersState }),
  resetFilteredReportsState: () => set({ ...initialFilterReportsState }),
  resetFilteredLogsState: () => set({ ...initialFilterLogsState }),
  resetFilteredAdsState: () => set({ ...initialFilterAdsState }),
}));
