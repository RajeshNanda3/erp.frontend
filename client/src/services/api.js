// src/services/api.js
import Cookies from "js-cookie";
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8000",
  withCredentials: true
});

// Helper to attach token in code
export const setAuthToken = (token) => {
  if (token) {
    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    // console.log("Authorization header:", api.defaults.headers.common["Authorization"]);
  } else {
    delete api.defaults.headers.common["Authorization"];
    console.log("Authorization header removed");
  }
};

// Optionally, set token from cookie on app start (if you want to support persistent login)
const tokenFromCookie = Cookies.get("token");
if (tokenFromCookie) {
  setAuthToken(tokenFromCookie);
}

export default api;