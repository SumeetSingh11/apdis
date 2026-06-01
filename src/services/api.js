/**
 * Centralized API service for APDIS
 * All HTTP calls go through this module so the base URL and auth headers
 * are managed in one place.
 */

import axios from "axios";

const BASE_URL = import.meta.env.VITE_APP_API_URL || "http://localhost:8084/";

const apiClient = axios.create({
  // In development, Vite proxies /api/* → backend, so we use a relative base.
  // In production (or when VITE_APP_API_URL is set to a full URL), use that directly.
  baseURL: import.meta.env.DEV ? "/" : BASE_URL,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// Attach JWT token to every request automatically
apiClient.interceptors.request.use((config) => {
  const raw = localStorage.getItem("userData");
  if (raw) {
    try {
      const { token } = JSON.parse(raw);
      if (token) config.headers.Authorization = `Bearer ${token}`;
    } catch (_) {
      // malformed storage – ignore
    }
  }
  return config;
});

// Global response error handler
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("userData");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

// ─── Auth ────────────────────────────────────────────────────────────────────

export const login = (email, password) =>
  apiClient.post("api/login", { email, password });

export const logout = () => apiClient.post("api/logout");

export const getLoggedUser = () => apiClient.get("api/loggeduser");

// ─── Password ────────────────────────────────────────────────────────────────

export const forgotPassword = (email) =>
  apiClient.post("api/reset-password-email", { email });

export const resetPassword = (token, password, password_confirmation) =>
  apiClient.post(`api/reset-password/${token}`, {
    password,
    password_confirmation,
  });

export const changePassword = (password, password_confirmation) =>
  apiClient.post("api/change-password", { password, password_confirmation });

// ─── Users (admin) ───────────────────────────────────────────────────────────

export const getAllUsers = () => apiClient.get("api/logged-all-user");

export const createUser = (payload) =>
  apiClient.post("api/create-new/user", payload);

export const updateUser = (id, payload) =>
  apiClient.put(`api/change/user-details/${id}`, payload);

export const deleteUser = (id) => apiClient.delete(`api/delete-user/${id}`);

// ─── Layers ──────────────────────────────────────────────────────────────────

export const getLayers = () => apiClient.get("api/layers");

export const getLayerById = (id) => apiClient.get(`api/layers/${id}`);

export default apiClient;
