import api from "./axiosInstance";
import { sampleChildren } from "../data/sampleData";

// Mock mode is ON unless .env has VITE_USE_MOCK=false
const USE_MOCK = import.meta.env.VITE_USE_MOCK !== "false";
const delay = (ms = 300) => new Promise((r) => setTimeout(r, ms));

export const VACCINATION_STATUSES = ["complete", "partial", "overdue"];
export const VACCINATION_LABELS = { complete: "Complete", partial: "Partial", overdue: "Overdue" };
export const NUTRITION_STATUSES = ["normal", "moderate", "severe"];
export const NUTRITION_LABELS = { normal: "Normal", moderate: "Moderate malnutrition", severe: "Severe malnutrition" };

export async function getChildren(params = {}) {
  if (!USE_MOCK) return api.get("/supervisor/children", { params });

  await delay();
  const search = (params.search || "").trim().toLowerCase();
  const list = sampleChildren.filter((c) => {
    if (params.vaccination && c.vaccination !== params.vaccination) return false;
    if (params.nutrition && c.nutrition !== params.nutrition) return false;
    if (params.facility && c.facility !== params.facility) return false;
    if (!search) return true;
    return [c.id, c.name, c.motherName, c.facility, c.hew].join(" ").toLowerCase().includes(search);
  });
  return { data: { success: true, data: list } };
}

export async function getChildById(id) {
  if (!USE_MOCK) return api.get(`/supervisor/children/${id}`);

  await delay();
  const found = sampleChildren.find((c) => c.id === id);
  if (!found) {
    const err = new Error("Not found");
    err.response = { data: { message: "Child not found" } };
    throw err;
  }
  return { data: { success: true, data: { ...found } } };
}

// "3 months" for babies, "1 yrs 4 mo" for older children
export const ageText = (months) =>
  months < 24 ? `${months} month${months === 1 ? "" : "s"}` : `${Math.floor(months / 12)} yrs ${months % 12} mo`;
