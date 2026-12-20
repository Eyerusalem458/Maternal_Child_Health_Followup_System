import api from "./axiosInstance";
import { sampleMothers } from "../data/sampleData";

// Mock mode is ON unless .env has VITE_USE_MOCK=false
const USE_MOCK = import.meta.env.VITE_USE_MOCK !== "false";
const delay = (ms = 300) => new Promise((r) => setTimeout(r, ms));

export const MOTHER_STAGES = ["Pregnant", "Postnatal"];
export const MOTHER_RISKS = ["high", "normal"];
export const RISK_LABELS = { high: "High risk", normal: "Normal" };

export async function getMothers(params = {}) {
  if (!USE_MOCK) return api.get("/supervisor/mothers", { params });

  await delay();
  const search = (params.search || "").trim().toLowerCase();
  const list = sampleMothers.filter((m) => {
    if (params.risk && m.risk !== params.risk) return false;
    if (params.stage && m.stage !== params.stage) return false;
    if (params.facility && m.facility !== params.facility) return false;
    if (!search) return true;
    return [m.id, m.name, m.facility, m.hew, m.phone].join(" ").toLowerCase().includes(search);
  });
  return { data: { success: true, data: list } };
}

export async function getMotherById(id) {
  if (!USE_MOCK) return api.get(`/supervisor/mothers/${id}`);

  await delay();
  const found = sampleMothers.find((m) => m.id === id);
  if (!found) {
    const err = new Error("Not found");
    err.response = { data: { message: "Mother not found" } };
    throw err;
  }
  return { data: { success: true, data: { ...found } } };
}
