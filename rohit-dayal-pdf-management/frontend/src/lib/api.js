import axios from "axios";
import useAuthStore from "../store/authStore";
import useModelStore from "../store/modelStore"; // Import model store

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

api.interceptors.request.use(
  (config) => {
    if (config.url.includes("/summarize")) {
      const { selectedModel } = useModelStore.getState();

      config.params = {
        ...(config.params || {}),
        model: selectedModel,
      };
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      useAuthStore.getState().logout();
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default api;
