import axios from "axios";

const api = axios.create({
  baseURL: "https://payments-api-rc.azurewebsites.net"
});

// 🔐 REQUEST INTERCEPTOR (AUTO ATTACH TOKEN)
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// 🚨 RESPONSE INTERCEPTOR (HANDLE 401)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      console.log("Unauthorized - logging out");

      localStorage.removeItem("token");
      window.location.href = "/login"; // redirect to login
    }

    return Promise.reject(error);
  }
);

export default api;