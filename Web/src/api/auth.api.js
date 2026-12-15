import api from "./axiosInstance";

// Endpoint paths are assumptions: confirm with the backend team
export const loginRequest = (email, password) =>
  api.post("/auth/login", { email, password });

export const forgotPasswordRequest = (email) =>
  api.post("/auth/forgot-password", { email });
