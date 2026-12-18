import api from "./axiosInstance";
import { sampleAppointments } from "../data/sampleData";

// Mock mode is ON unless .env has VITE_USE_MOCK=false
const USE_MOCK = import.meta.env.VITE_USE_MOCK !== "false";
const delay = (ms = 300) => new Promise((r) => setTimeout(r, ms));

export const APPOINTMENT_STATUSES = ["scheduled", "completed", "missed", "cancelled"];
export const APPOINTMENT_LABELS = {
  scheduled: "Scheduled",
  completed: "Completed",
  missed: "Missed",
  cancelled: "Cancelled",
};

export async function getAppointments(params = {}) {
  if (!USE_MOCK) return api.get("/supervisor/appointments", { params });

  await delay();
  const search = (params.search || "").trim().toLowerCase();
  let list = sampleAppointments.filter((a) => {
    if (params.status && a.status !== params.status) return false;
    if (params.facility && a.facility !== params.facility) return false;
    if (!search) return true;
    return [a.id, a.mother, a.child, a.type, a.hew, a.facility].join(" ").toLowerCase().includes(search);
  });
  list = [...list].sort((a, b) => new Date(b.date) - new Date(a.date));
  return { data: { success: true, data: list } };
}
