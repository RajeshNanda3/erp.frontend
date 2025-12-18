// src/context/AuthContext.jsx
import React, { createContext, useContext, useEffect, useState } from "react";
import api, { setAuthToken } from "../services/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    // initialize from localStorage
    const raw = localStorage.getItem("user");
    return raw ? JSON.parse(raw) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem("token") || null);
  const [loading, setLoading] = useState(false);

  // ensure axios has header if token exists
  useEffect(() => {
    if (token) setAuthToken(token);
    else setAuthToken(null);
  }, [token]);

  const register = async (payload) => {
    setLoading(true);
    try {
      const res = await api.post("/api/auth/register", payload);
      const { token: tkn, user: u } = res.data;
      localStorage.setItem("token", tkn);
      localStorage.setItem("user", JSON.stringify(u));
      setToken(tkn);
      setUser(u);
      setLoading(false);
      return { success: true, user: u };
    } catch (err) {
      setLoading(false);
      return { success: false, error: err.response?.data?.message || err.message };
    }
  };

  const login = async (payload) => {
    setLoading(true);
    try {
      const res = await api.post("/api/auth/login", payload);
      const { token: tkn, user: u } = res.data;
      localStorage.setItem("token", tkn);
      localStorage.setItem("user", JSON.stringify(u));
      setToken(tkn);
      setUser(u);
      setLoading(false);
      return { success: true, user: u };
    } catch (err) {
      setLoading(false);
      return { success: false, error: err.response?.data?.message || err.message };
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setToken(null);
    setUser(null);
    setAuthToken(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
