import api from "./axiosInstance";
import { sampleFollowups } from "../data/sampleData";

// Mock mode is ON unless .env has VITE_USE_MOCK=false
const USE_MOCK = import.meta.env.VITE_USE_MOCK !== "false";
const delay = (ms = 300) => new Promise((r) => setTimeout(r, ms));

export const FOLLOWUP_STATUSES = ["pending", "overdue", "completed"];
export const FOLLOWUP_LABELS = { pending: "Pending", overdue: "Overdue", completed: "Completed" };

export async function getFollowups(params = {}) {
  if (!USE_MOCK) return api.get("/supervisor/followups", { params });

  await delay();
  const search = (params.search || "").trim().toLowerCase();
  let list = sampleFollowups.filter((f) => {
    if (params.status && f.status !== params.status) return false;
    if (params.facility && f.facility !== params.facility) return false;
    if (!search) return true;
    return [f.id, f.patient, f.reason, f.hew, f.facility].join(" ").toLowerCase().includes(search);
  });
  list = [...list].sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
  return { data: { success: true, data: list } };
}
