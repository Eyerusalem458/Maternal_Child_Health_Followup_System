import api from "./axiosInstance";

// Endpoint paths are assumptions: confirm with the backend team
export const getReferrals = (params) => api.get("/referrals", { params });
export const getReferralById = (id) => api.get(`/referrals/${id}`);
export const updateReferralStatus = (id, status) =>
  api.patch(`/referrals/${id}/status`, { status });
export const submitReferralFeedback = (id, feedback) =>
  api.post(`/referrals/${id}/feedback`, { feedback });
