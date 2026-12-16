import api from "./axiosInstance";

// Mock mode is ON unless .env has VITE_USE_MOCK=false
const USE_MOCK = import.meta.env.VITE_USE_MOCK !== "false";
const delay = (ms = 350) => new Promise((r) => setTimeout(r, ms));

export const REFERRAL_STATUSES = ["pending", "accepted", "completed", "rejected"];
export const STATUS_LABELS = {
  pending: "Pending",
  accepted: "Accepted",
  completed: "Completed",
  rejected: "Rejected",
};

const daysAgo = (n) => new Date(Date.now() - n * 86400000).toISOString();

// In-memory mock data (resets when the page is refreshed)
let mockReferrals = [
  { id: "REF-001", motherName: "Almaz Tadesse", childName: "-", age: 28, fromFacility: "Yeka Health Post", toFacility: "Addis Ababa Health Center", reason: "High blood pressure during pregnancy", priority: "urgent", status: "pending", createdAt: daysAgo(0), notes: "BP 150/100 at 34 weeks. Headache reported.", feedback: [] },
  { id: "REF-002", motherName: "Selam Girma", childName: "Abel Girma", age: 25, fromFacility: "Bole Health Post", toFacility: "Addis Ababa Health Center", reason: "Child with persistent fever", priority: "urgent", status: "accepted", createdAt: daysAgo(1), notes: "Fever for 4 days, not responding to treatment.", feedback: [] },
  { id: "REF-003", motherName: "Marta Haile", childName: "-", age: 31, fromFacility: "Kolfe Health Post", toFacility: "Addis Ababa Health Center", reason: "Missed antenatal follow-up, anemia suspected", priority: "normal", status: "pending", createdAt: daysAgo(2), notes: "Pale, fatigue, 28 weeks.", feedback: [] },
  { id: "REF-004", motherName: "Tigist Bekele", childName: "Dawit Bekele", age: 22, fromFacility: "Arada Health Post", toFacility: "Addis Ababa Health Center", reason: "Child malnutrition assessment", priority: "normal", status: "completed", createdAt: daysAgo(5), notes: "MUAC 11 cm.", feedback: [{ id: 1, author: "Dr. Hana Bekele", text: "Started RUTF program. Review in 2 weeks.", createdAt: daysAgo(3) }] },
  { id: "REF-005", motherName: "Hiwot Mengistu", childName: "-", age: 34, fromFacility: "Gulele Health Post", toFacility: "Addis Ababa Health Center", reason: "Previous C-section, planning delivery", priority: "normal", status: "rejected", createdAt: daysAgo(6), notes: "Wrong facility level.", feedback: [{ id: 2, author: "Dr. Hana Bekele", text: "Redirected to the hospital with surgical capacity.", createdAt: daysAgo(5) }] },
  { id: "REF-006", motherName: "Rahel Abebe", childName: "Kidus Abebe", age: 27, fromFacility: "Lideta Health Post", toFacility: "Addis Ababa Health Center", reason: "Incomplete child vaccination", priority: "normal", status: "accepted", createdAt: daysAgo(7), notes: "Missed pentavalent 2 and 3.", feedback: [] },
  { id: "REF-007", motherName: "Genet Alemu", childName: "-", age: 19, fromFacility: "Nifas Silk Health Post", toFacility: "Addis Ababa Health Center", reason: "Bleeding in early pregnancy", priority: "urgent", status: "pending", createdAt: daysAgo(0), notes: "Light bleeding since morning, 12 weeks.", feedback: [] },
  { id: "REF-008", motherName: "Birtukan Ayele", childName: "Nahom Ayele", age: 30, fromFacility: "Akaki Health Post", toFacility: "Addis Ababa Health Center", reason: "Postnatal check, newborn jaundice", priority: "normal", status: "completed", createdAt: daysAgo(9), notes: "Newborn day 5, yellow skin.", feedback: [{ id: 3, author: "Dr. Hana Bekele", text: "Phototherapy completed. Discharged.", createdAt: daysAgo(7) }] },
];

const notFound = () => {
  const err = new Error("Not found");
  err.response = { data: { message: "Referral not found" } };
  return err;
};

export async function getReferrals(params = {}) {
  if (!USE_MOCK) return api.get("/referrals", { params });

  await delay();
  const search = (params.search || "").trim().toLowerCase();
  let list = mockReferrals.filter((r) => {
    if (params.status && r.status !== params.status) return false;
    if (!search) return true;
    return [r.id, r.motherName, r.childName, r.fromFacility, r.reason]
      .join(" ")
      .toLowerCase()
      .includes(search);
  });
  list = [...list].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  return { data: { success: true, data: list } };
}

export async function getReferralById(id) {
  if (!USE_MOCK) return api.get(`/referrals/${id}`);

  await delay();
  const found = mockReferrals.find((r) => r.id === id);
  if (!found) throw notFound();
  return { data: { success: true, data: { ...found, feedback: [...found.feedback] } } };
}

export async function updateReferralStatus(id, status) {
  if (!USE_MOCK) return api.patch(`/referrals/${id}/status`, { status });

  await delay();
  const found = mockReferrals.find((r) => r.id === id);
  if (!found) throw notFound();
  found.status = status;
  return { data: { success: true, data: { ...found } } };
}

export async function submitReferralFeedback(id, feedback) {
  if (!USE_MOCK) return api.post(`/referrals/${id}/feedback`, { feedback });

  await delay();
  const found = mockReferrals.find((r) => r.id === id);
  if (!found) throw notFound();
  const me = JSON.parse(localStorage.getItem("user") || "{}");
  found.feedback.push({
    id: Date.now(),
    author: me.name || "Healthcare professional",
    text: feedback,
    createdAt: new Date().toISOString(),
  });
  return { data: { success: true, data: { ...found } } };
}
