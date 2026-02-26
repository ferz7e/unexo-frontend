import axios from "axios";
import { create } from "zustand";

const API_URL = import.meta.env.VITE_API_URL as string;

/* ============================================
   TYPES
============================================ */
/* ---- REGISTER ---- */
type RegisterData = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};
/* ---- FORGOT PASSWORD ---- */
type ForgotDataRequest = {
  email: string;
};
/* ---- RESET PASSWORD ---- */
type ResetDataRequest = {
  newPassword: string;
  confirmPassword: string;
  token: string;
};
/* ---- LOGIN ---- */
type LoginDataRequest = {
  email: string;
  password: string;
};
type LoginDataResponse = {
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

/* ============================================
   STORE STATE UNIFICADO
============================================ */
interface AuthState {
  /* ---- GENERAL ---- */
  userId: number | null;
  user: LoginDataResponse | null;
  logout: () => Promise<{ success: boolean; error?: string }>;
  resetGeneralState: () => void;
  fetchSession: () => Promise<{ success: boolean; data?: LoginDataResponse | null; error?: string }>;
  setUser: (user: LoginDataResponse | null) => void; //sirve para que si otro componente modifica user poder modificar este estado

  /* ---- REGISTER ---- */
  registerLoading: boolean;
  registerError: string | null;
  registerSuccess: boolean;

  postRegister: (data: RegisterData) => Promise<void>;
  resetRegisterState: () => void;

  /* ---- SUCCESS REGISTER ---- */
  successRegisterLoading: boolean;
  successRegisterError: string | null;
  successRegisterSuccess: boolean;

  fetchSendVerificationEmail: (id: string) => Promise<{ success: boolean; error?: string }>;
  resetSuccessRegisterState: () => void;

  /* ---- VERIFY REGISTER ---- */
  verifyRegisterLoading: boolean;
  verifyRegisterError: string | null;
  verifyRegisterSuccess: boolean;

  fetchVerifyRegister: (id: string, token: string) => Promise<{ success: boolean; error?: string }>;
  resetVerifyRegisterState: () => void;

  /* ---- FORGOT PASSWORD ---- */
  forgotPasswordLoading: boolean;
  forgotPasswordError: string | null;
  forgotPasswordSuccess: boolean;

  fetchForgotPassword: (data: ForgotDataRequest) => Promise<{ success: boolean; error?: string }>;
  resetForgotPasswordState: () => void;

  /* ---- RESET PASSWORD ---- */
  resetPasswordLoading: boolean;
  resetPasswordError: string | null;
  resetPasswordSuccess: boolean;
  fetchResetPassword: (data: ResetDataRequest) => Promise<{ success: boolean; error?: string }>;
  resetResetPasswordState: () => void;

  /* ---- LOGIN ---- */
  loginLoading: boolean;
  loginError: string | null;
  loginSuccess: boolean;
  isVerified: boolean; //boleano que utilizo para saber si redirigir o no a succesRegister page para que verifiquen la cuenta

  fetchLogin: (data: LoginDataRequest) => Promise<{ success: boolean; data?: LoginDataResponse; error?: string }>;
  resetLoginState: () => void;
}

/* ============================================
   INITIAL STATE
============================================ */

/* ---- GENERAL ---- */
const initialGeneralState = {
  userId: null,
  user: null,
};

/* ---- REGISTER ---- */
const initialRegisterState = {
  registerLoading: false,
  registerError: null,
  registerSuccess: false,
};

/* ---- SUCCESS REGISTER ---- */
const initialSuccessRegisterState = {
  successRegisterLoading: false,
  successRegisterError: null,
  successRegisterSuccess: false,
};

/* ---- VERIFY REGISTER ---- */
const initialVerifyRegisterState = {
  verifyRegisterLoading: false,
  verifyRegisterError: null,
  verifyRegisterSuccess: false,
};

/* ---- FORGOT PASSWORD ---- */
const initialForgotPasswordState = {
  forgotPasswordLoading: false,
  forgotPasswordError: null,
  forgotPasswordSuccess: false,
};

/* ---- RESET PASSWORD ---- */
const initialResetPasswordState = {
  resetPasswordLoading: false,
  resetPasswordError: null,
  resetPasswordSuccess: false,
};

/* ---- LOGIN ---- */
const initialLoginState = {
  loginLoading: false,
  loginError: null,
  loginSuccess: false,
  isVerified: false,
};

/* ============================================
   STORE ÚNICO
============================================ */
export const useAuth = create<AuthState>()((set) => ({
  ...initialGeneralState,
  ...initialRegisterState,
  ...initialSuccessRegisterState,
  ...initialVerifyRegisterState,
  ...initialForgotPasswordState,
  ...initialLoginState,
  ...initialResetPasswordState,

  /* ---- GENERAL ---- */
  logout: async () => {
    try {
      await axios.get(`${API_URL}/api/auth/logout`, { withCredentials: true });

      set({
        ...initialGeneralState,
        ...initialLoginState,
        ...initialRegisterState,
        ...initialSuccessRegisterState,
        ...initialVerifyRegisterState,
        ...initialForgotPasswordState,
        ...initialResetPasswordState,
      });

      return { success: true };
    } catch (err) {
      const message =
        axios.isAxiosError(err) && err.response?.data?.message
          ? err.response.data.message
          : "Error al intentar cerrar sesión";

      return { success: false, error: message };
    }
  },

  fetchSession: async () => {
    try {
      const response = await axios.get(`${API_URL}/api/auth/sessionData`, { withCredentials: true });
      const sessionUser: LoginDataResponse | null = response.data?.data || null;
      set({ user: sessionUser });
      return { success: true, data: sessionUser };
    } catch (err) {
      const message =
        axios.isAxiosError(err) && err.response?.data?.message
          ? err.response.data.message
          : "Error al recuperar la sesión";

      set({ user: null });
      return { success: false, error: message };
    }
  },

  /* ---- REGISTER ---- */
  postRegister: async (data) => {
    set({ registerLoading: true, registerSuccess: false, registerError: null, userId: null });

    try {
      const response = await axios.post(`${API_URL}/api/auth/register`, data);

      if (response.data?.success) {
        set({ registerLoading: false, registerSuccess: true, userId: response.data.data.id });
      } else {
        set({
          registerLoading: false,
          registerError: response.data?.message || "Error al intentar registrarse",
        });
      }
    } catch (err) {
      const message =
        axios.isAxiosError(err) && err.response?.data?.message
          ? err.response.data.message
          : "Error al intentar registrarse";

      set({ registerLoading: false, registerError: message });
    }
  },

  /* ---- SUCCESS REGISTER ---- */
  fetchSendVerificationEmail: async (id) => {
    set({ successRegisterLoading: true, successRegisterSuccess: false, successRegisterError: null });

    try {
      const response = await axios.post(`${API_URL}/api/auth/register/sendVerifyMail/${id}`);

      if (response.data?.success) {
        set({ successRegisterLoading: false, successRegisterSuccess: true });
        return { success: true };
      }

      const message = response.data?.message || "Error desconocido";
      set({ successRegisterLoading: false, successRegisterError: message });
      return { success: false, error: message };
    } catch (err) {
      const message =
        axios.isAxiosError(err) && err.response?.data?.message
          ? err.response.data.message
          : "Error al intentar enviar el email de verificación";

      set({ successRegisterLoading: false, successRegisterError: message });
      return { success: false, error: message };
    }
  },

  /* ---- VERIFY REGISTER ---- */
  fetchVerifyRegister: async (id, token) => {
    set({ verifyRegisterLoading: true, verifyRegisterSuccess: false, verifyRegisterError: null });

    try {
      const response = await axios.post(`${API_URL}/api/auth/register/verify/${id}`, { token });

      if (response.data?.success) {
        set({ verifyRegisterLoading: false, verifyRegisterSuccess: true });
        return { success: true };
      }

      const message = response.data?.message || "Error desconocido";
      set({ verifyRegisterLoading: false, verifyRegisterError: message });
      return { success: false, error: message };
    } catch (err) {
      const message =
        axios.isAxiosError(err) && err.response?.data?.message
          ? err.response.data.message
          : "Error al intentar verificar el usuario";

      set({ verifyRegisterLoading: false, verifyRegisterError: message });
      return { success: false, error: message };
    }
  },

  /* ---- FORGOT PASSWORD ---- */
  fetchForgotPassword: async (data) => {
    set({ forgotPasswordLoading: true, forgotPasswordSuccess: false, forgotPasswordError: null });

    try {
      const response = await axios.post(`${API_URL}/api/auth/password/forgot`, data);

      if (response.data?.success) {
        set({ forgotPasswordLoading: false, forgotPasswordSuccess: true });
        return { success: true };
      }

      const message = response.data?.message || "Error desconocido";
      set({ forgotPasswordLoading: false, forgotPasswordError: message });
      return { success: false, error: message };
    } catch (err) {
      const message =
        axios.isAxiosError(err) && err.response?.data?.message
          ? err.response.data.message
          : "Error al intentar recuperar la contraseña";

      set({ forgotPasswordLoading: false, forgotPasswordError: message });
      return { success: false, error: message };
    }
  },

  /* ---- RESET PASSWORD ---- */
  fetchResetPassword: async (data) => {
    set({ resetPasswordLoading: true, resetPasswordSuccess: false, resetPasswordError: null });

    try {
      const response = await axios.post(`${API_URL}/api/auth/password/reset`, data);

      if (response.data?.success) {
        set({ resetPasswordLoading: false, resetPasswordSuccess: true });
        return { success: true };
      }

      const message = response.data?.message || "Error desconocido";
      set({ resetPasswordLoading: false, resetPasswordError: message });
      return { success: false, error: message };
    } catch (err) {
      const message =
        axios.isAxiosError(err) && err.response?.data?.message
          ? err.response.data.message
          : "Error al intentar recuperar la contraseña";

      set({ resetPasswordLoading: false, resetPasswordError: message });
      return { success: false, error: message };
    }
  },

  /* ---- LOGIN ---- */
  fetchLogin: async (data) => {
    set({ loginLoading: true, loginError: null, loginSuccess: false });

    try {
      const response = await axios.post(`${API_URL}/api/auth/login`, data);
      const loggedUser: LoginDataResponse = response.data.data;

      set({ loginLoading: false, loginSuccess: true, isVerified: true, user: loggedUser, userId: loggedUser.id });
      return { success: true, data: loggedUser };
    } catch (err) {
      let message = "Error al intentar iniciar sesión";

      if (axios.isAxiosError(err)) {
        const status = err.response?.status;
        message = err.response?.data?.message || message;

        if (status === 450) {
          // usuario no verificado
          set({
            loginLoading: false,
            loginError: message,
            loginSuccess: false,
            isVerified: false,
            userId: err.response?.data?.data,
            user: null,
          });
          return { success: false, error: message };
        }

        // error normal
        set({
          loginLoading: false,
          loginError: message,
          loginSuccess: false,
          isVerified: true,
          userId: null,
          user: null,
        });
        return { success: false, error: message };
      }

      // error inesperado
      set({ loginLoading: false, loginError: message, loginSuccess: false, user: null });
      return { success: false, error: message };
    }
  },

  /* ---- RESET STATE ---- */
  resetGeneralState: () => set({ ...initialGeneralState }),
  resetRegisterState: () => set({ ...initialRegisterState }),
  resetSuccessRegisterState: () => set({ ...initialSuccessRegisterState }),
  resetVerifyRegisterState: () => set({ ...initialVerifyRegisterState }),
  resetForgotPasswordState: () => set({ ...initialForgotPasswordState }),
  resetResetPasswordState: () => set({ ...initialResetPasswordState }),
  resetLoginState: () => set({ ...initialLoginState }),

  setUser: (user: LoginDataResponse | null) => set({ user }),
}));
