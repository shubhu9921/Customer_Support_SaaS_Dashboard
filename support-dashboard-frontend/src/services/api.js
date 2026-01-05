import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080", // ✅ Remove duplicate /api
  withCredentials: true,            // keep if you plan to use cookies
  headers: {
    "Content-Type": "application/json"
  }
});

// Optional: intercept responses globally (useful for 401 logout)
api.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status === 401) {
      console.warn("Unauthorized - redirect to login");
      // Optional: handle auto-logout here
    }
    return Promise.reject(error);
  }
);

export default api;
