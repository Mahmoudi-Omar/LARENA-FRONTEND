import axios from "axios";

const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000",
  headers: {
    "Content-Type": "application/json",
  },
});

axiosClient.interceptors.request.use((config) => {
  try {
    const user = JSON.parse(localStorage.getItem("userDetails") || "null");
    if (user?.idToken) {
      config.headers.Authorization = `Bearer ${user.idToken}`;
    }
  } catch {
    localStorage.removeItem("userDetails");
  }
  return config;
});

export default axiosClient;
