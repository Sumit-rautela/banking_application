import axios from "axios";

const baseURL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

console.log("🔧 API Base URL configured as:", baseURL);

const api = axios.create({
  baseURL: baseURL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Log all requests for debugging
api.interceptors.request.use((config) => {
  console.log("API Request:", config.method.toUpperCase(), config.baseURL + config.url);
  const token = sessionStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle 401 errors and cleared sessions
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 || !sessionStorage.getItem("token")) {
      sessionStorage.clear();
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default api;
