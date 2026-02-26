import { create } from "zustand";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

/* ============================================
   TYPES
============================================ */

/* ---- GET FOUNDER STATS---- */
export type GetFounderStatsDTO = {
  users: {
    totalClients: number;
    totalUsers: number;
    totalAdmins: number;
    totalFounders: number;
    totalActiveUsers: number;
    newUsersLast7Days: number;
    newUsersLast30Days: number;
  };
  contributions: {
    totalContributions: number;
    totalActiveContributions: number;
    totalSuspendedContributions: number;
    totalDeletedContributions: number;
    contributionsByFaculty: { facultyId: number; count: number }[];
    contributionsByType: { typeId: number; count: number }[];
    recentContributions7: number;
    recentContributions30: number;
    newContributionsLast7Days: number;
    newContributionsLast30Days: number;
  };
  downloads: {
    totalDownloads: number;
    downloadsLast7Days: number;
    downloadsLast30Days: number;
  };
  reports: {
    totalReports: number;
    reportsPending: number;
    reportsReviewing: number;
    reportsResolved: number;
  };
};
/* ---- GET USER STATS---- */
export type GetUserStatsDTO = {
  points: number;
  strikes: number;
  contributionsUploaded: number;
  contributionsSaved: number;
  contributionsDownloaded: number;
};

/* ============================================
   STORE STATE
============================================ */
interface StatsState {
  /* ---- GET FOUNDER STATS---- */
  founderStatsData: GetFounderStatsDTO;
  founderStatsLoading: boolean;
  founderStatsError: string | null;
  founderStatsSuccess: boolean;

  getFounderStats: () => Promise<void>;
  resetFounderStatsState: () => void;

  /* ---- GET USER STATS---- */
  userStatsData: GetUserStatsDTO;
  userStatsLoading: boolean;
  userStatsError: string | null;
  userStatsSuccess: boolean;

  getUserStats: (id: number) => Promise<void>;
  resetUserStatsState: () => void;
}

/* ============================================
   INITIAL STATE
============================================ */

/* ---- GET FOUNDER STATS---- */
const initialFounderStatsState = {
  founderStatsData: {
    users: {
      totalClients: 0,
      totalUsers: 0,
      totalAdmins: 0,
      totalFounders: 0,
      totalActiveUsers: 0,
      newUsersLast7Days: 0,
      newUsersLast30Days: 0,
    },
    contributions: {
      totalContributions: 0,
      totalActiveContributions: 0,
      totalSuspendedContributions: 0,
      totalDeletedContributions: 0,
      contributionsByFaculty: [],
      contributionsByType: [],
      recentContributions7: 0,
      recentContributions30: 0,
      newContributionsLast7Days: 0,
      newContributionsLast30Days: 0,
    },
    downloads: {
      totalDownloads: 0,
      downloadsLast7Days: 0,
      downloadsLast30Days: 0,
    },
    reports: {
      totalReports: 0,
      reportsPending: 0,
      reportsReviewing: 0,
      reportsResolved: 0,
    },
  },
  founderStatsLoading: false,
  founderStatsError: null,
  founderStatsSuccess: false,
};
/* ---- GET USER STATS---- */
const initialUserStatsState = {
  userStatsData: {
    points: 0,
    strikes: 0,
    contributionsUploaded: 0,
    contributionsSaved: 0,
    contributionsDownloaded: 0,
  },
  userStatsLoading: false,
  userStatsError: null,
  userStatsSuccess: false,
};

/* ============================================
   STORE
============================================ */
export const useStats = create<StatsState>((set) => ({
  founderStatsData: initialFounderStatsState.founderStatsData,
  founderStatsLoading: initialFounderStatsState.founderStatsLoading,
  founderStatsError: initialFounderStatsState.founderStatsError,
  founderStatsSuccess: initialFounderStatsState.founderStatsSuccess,
  ...initialUserStatsState,

  /* ---- GET FOUNDER STATS---- */
  getFounderStats: async () => {
    set({ founderStatsLoading: true, founderStatsError: null });

    try {
      const res = await axios.get(`${API_URL}/api/stats/`, { withCredentials: true });
      const data: GetFounderStatsDTO = res.data.data;

      set({
        founderStatsData: data,
        founderStatsLoading: false,
        founderStatsSuccess: true,
      });
    } catch (error) {
      const message = axios.isAxiosError(error) ? error.message : "Error al obtener los stats";

      set({
        founderStatsError: message,
        founderStatsLoading: false,
        founderStatsSuccess: false,
      });
    }
  },

  /* ---- GET USER STATS---- */
  getUserStats: async (id: number) => {
    set({ userStatsLoading: true, userStatsError: null });

    try {
      const res = await axios.get(`${API_URL}/api/stats/user/${id}`, { withCredentials: true });
      const data: GetUserStatsDTO = res.data.data;

      set({
        userStatsData: data,
        userStatsLoading: false,
        userStatsSuccess: true,
      });
    } catch (error) {
      const message = axios.isAxiosError(error) ? error.message : "Error al obtener los stats";

      set({
        userStatsError: message,
        userStatsLoading: false,
        userStatsSuccess: false,
      });
    }
  },

  resetFounderStatsState: () =>
    set({
      founderStatsData: initialFounderStatsState.founderStatsData,
      founderStatsLoading: initialFounderStatsState.founderStatsLoading,
      founderStatsError: initialFounderStatsState.founderStatsError,
      founderStatsSuccess: initialFounderStatsState.founderStatsSuccess,
    }),
  resetUserStatsState: () =>
    set({
      ...initialUserStatsState,
    }),
}));
