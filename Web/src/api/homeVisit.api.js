import api from "./axiosInstance";
import { sampleHomeVisits } from "../data/sampleData";

// Mock mode is ON unless .env has VITE_USE_MOCK=false
const USE_MOCK = import.meta.env.VITE_USE_MOCK !== "false";
const delay = (ms = 300) => new Promise((r) => setTimeout(r, ms));

export const HOME_VISIT_STATUSES = ["scheduled", "completed", "missed"];
export const HOME_VISIT_LABELS = { scheduled: "Scheduled", completed: "Completed", missed: "Missed" };

export async function getHomeVisits(params = {}) {
  if (!USE_MOCK) return api.get("/supervisor/home-visits", { params });

  await delay();
  const search = (params.search || "").trim().toLowerCase();
  let list = sampleHomeVisits.filter((v) => {
    if (params.status && v.status !== params.status) return false;
    if (params.facility && v.facility !== params.facility) return false;
    if (!search) return true;
    return [v.id, v.mother, v.hew, v.purpose, v.facility].join(" ").toLowerCase().includes(search);
  });
  list = [...list].sort((a, b) => new Date(b.date) - new Date(a.date));
  return { data: { success: true, data: list } };
}
