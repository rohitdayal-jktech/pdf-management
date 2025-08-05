import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import api from "../lib/api";

const useAuthStore = create(
  persist(
    (set, get) => ({
      token: null,
      user: null,
      isAuthenticated: false,

      setToken: (token) => {
        set({ token, isAuthenticated: !!token });
        if (token) {
          api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
        } else {
          delete api.defaults.headers.common["Authorization"];
        }
      },

      signup: async (userData) => {
        const response = await api.post("/api/v1/auth/signup", userData);
        return response.data;
      },

      login: async (email, password) => {
        const response = await api.post("/api/v1/auth/login", {
          email,
          password,
        });
        if (response.data.access_token) {
          get().setToken(response.data.access_token);

          if (response.data.user) {
            set({ user: response.data.user });
          }
        }
        return response.data;
      },

      logout: () => {
        get().setToken(null);
        set({ user: null });
      },

  
      initAuth: () => {
        const { token, user } = get();
        if (token && user) {
          get().setToken(token);
          set({ user: user });
        }
      },
    }),
    {
      name: "auth-storage",
      storage: createJSONStorage(() => localStorage),

      partialize: (state) => ({ token: state.token, user: state.user }),
    }
  )
);

export default useAuthStore;
