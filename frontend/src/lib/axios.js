import axios from "axios";

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "",
  withCredentials: true,
  timeout: 15000,
});

// Basic response interceptor that normalizes axios errors
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      const err = new Error(error.response.data?.message || "Request failed");
      err.status = error.response.status;
      err.data = error.response.data;
      return Promise.reject(err);
    }

    return Promise.reject(new Error(error.message || "Network Error"));
  }
);

export default axiosInstance;
