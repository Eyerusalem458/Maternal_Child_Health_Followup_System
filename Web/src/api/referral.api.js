import api from "./axiosInstance";

// Mock mode is ON unless .env has VITE_USE_MOCK=false
const USE_MOCK = import.meta.env.VITE_USE_MOCK !== "false";
const delay = (ms = 350) => new Promise((r) => setTimeout(r, ms));

// Statuses follow BR-05 and the referral state chart (Figure 2.3)
export const REFERRAL_STATUSES = ["pending", "in_progress", "completed", "cancelled"];
export const STATUS_LABELS = {
  pending: "Pending",
  in_progress: "In Progress",
  completed: "Completed",
  cancelled: "Cancelled",
};
// Allowed next steps. "completed" is reached only by recording outcome and feedback.
export const NEXT_STATUSES = {
  pending: ["in_progress", "cancelled"],
  in_progress: ["completed", "cancelled"],
  completed: [],
  cancelled: [],
};
export const URGENCY_LEVELS = ["routine", "urgent", "emergency"];
export const URGENCY_LABELS = { routine: "Routine", urgent: "Urgent", emergency: "Emergency" };
export const OUTCOME_OPTIONS = [
  "Treated and discharged",
  "Admitted for care",
  "Referred to a higher facility",
  "Follow-up arranged",
  "Patient did not attend",
];

export const getPatientName = (r) =>
  r.patientType === "child" && r.childName && r.childName !== "-" ? r.childName : r.motherName;

const daysAgo = (n) => new Date(Date.now() - n * 86400000).toISOString();
const HC1 = "Addis Ababa Health Center";
const HC2 = "Bole Health Center";

// In-memory mock data (resets when the page is refreshed)
let mockReferrals = [
  { id: "R-0312", patientType: "mother", motherName: "Tigist Bekele", childName: "-", referredBy: { name: "Almaz Worku", kebele: "Kebele 03" }, fromFacility: "Kebele 03 Health Post", toFacility: HC1, urgency: "emergency", status: "pending", reason: "Possible pre-eclampsia", notes: "BP 150/100 at 34 weeks with severe headache.", createdAt: daysAgo(0), feedback: null, cancelReason: "",
    summary: { ageText: "26 years", kebele: "Kebele 03", pregnancy: "34 weeks", vaccination: "", lastVisit: { date: daysAgo(1), bp: "150/100", weight: "71 kg", dangerSigns: ["Severe headache", "Blurred vision"] } } },
  { id: "R-0311", patientType: "child", motherName: "Selam Mekonnen", childName: "Abel Mekonnen", referredBy: { name: "Tsion Alemu", kebele: "Kebele 02" }, fromFacility: "Kebele 02 Health Post", toFacility: HC1, urgency: "urgent", status: "in_progress", reason: "Persistent fever for 4 days", notes: "Not responding to home care. Poor feeding.", createdAt: daysAgo(1), feedback: null, cancelReason: "",
    summary: { ageText: "8 months", kebele: "Kebele 02", pregnancy: "", vaccination: "Pentavalent 1 and 2 given", lastVisit: { date: daysAgo(2), bp: "", weight: "7.9 kg", dangerSigns: ["High fever"] } } },
  { id: "R-0309", patientType: "mother", motherName: "Hiwot Dagne", childName: "-", referredBy: { name: "Almaz Worku", kebele: "Kebele 03" }, fromFacility: "Kebele 03 Health Post", toFacility: HC2, urgency: "urgent", status: "pending", reason: "Reduced fetal movement", notes: "36 weeks, movement reduced since yesterday.", createdAt: daysAgo(2), feedback: null, cancelReason: "",
    summary: { ageText: "29 years", kebele: "Kebele 03", pregnancy: "36 weeks", vaccination: "", lastVisit: { date: daysAgo(6), bp: "120/80", weight: "68 kg", dangerSigns: [] } } },
  { id: "R-0305", patientType: "child", motherName: "Rahel Desta", childName: "Rahel Desta Jr.", referredBy: { name: "Birtukan Aschalew", kebele: "Kebele 05" }, fromFacility: "Kebele 05 Health Post", toFacility: HC1, urgency: "routine", status: "completed", reason: "Incomplete vaccination", notes: "Missed pentavalent 2 and 3.", createdAt: daysAgo(5), feedback: { outcome: "Follow-up arranged", text: "Vaccines given today. Next dose in 4 weeks.", author: "Dr. Hana Bekele", createdAt: daysAgo(3) }, cancelReason: "",
    summary: { ageText: "10 months", kebele: "Kebele 05", pregnancy: "", vaccination: "Pentavalent 1 given; 2 and 3 missed", lastVisit: { date: daysAgo(12), bp: "", weight: "8.4 kg", dangerSigns: [] } } },
  { id: "R-0301", patientType: "mother", motherName: "Selam Tesfaye", childName: "-", referredBy: { name: "Tsion Alemu", kebele: "Kebele 02" }, fromFacility: "Kebele 02 Health Post", toFacility: HC1, urgency: "routine", status: "completed", reason: "Postnatal check", notes: "Day 6 after delivery.", createdAt: daysAgo(7), feedback: { outcome: "Treated and discharged", text: "Recovery is normal. Advised on danger signs.", author: "Dr. Hana Bekele", createdAt: daysAgo(6) }, cancelReason: "",
    summary: { ageText: "24 years", kebele: "Kebele 02", pregnancy: "", vaccination: "", lastVisit: { date: daysAgo(8), bp: "110/70", weight: "62 kg", dangerSigns: [] } } },
  { id: "R-0298", patientType: "mother", motherName: "Mulu Kebede", childName: "-", referredBy: { name: "Birtukan Aschalew", kebele: "Kebele 05" }, fromFacility: "Kebele 05 Health Post", toFacility: HC2, urgency: "urgent", status: "pending", reason: "High blood pressure reading", notes: "BP 140/95 at the last two visits.", createdAt: daysAgo(3), feedback: null, cancelReason: "",
    summary: { ageText: "31 years", kebele: "Kebele 05", pregnancy: "30 weeks", vaccination: "", lastVisit: { date: daysAgo(4), bp: "140/95", weight: "74 kg", dangerSigns: [] } } },
  { id: "R-0294", patientType: "child", motherName: "Genet Alemu", childName: "Dawit Sisay", referredBy: { name: "Almaz Worku", kebele: "Kebele 03" }, fromFacility: "Kebele 03 Health Post", toFacility: HC1, urgency: "routine", status: "in_progress", reason: "Malnutrition assessment", notes: "MUAC 11 cm.", createdAt: daysAgo(8), feedback: null, cancelReason: "",
    summary: { ageText: "14 months", kebele: "Kebele 03", pregnancy: "", vaccination: "Complete for age", lastVisit: { date: daysAgo(9), bp: "", weight: "8.1 kg", dangerSigns: ["Poor appetite"] } } },
  { id: "R-0290", patientType: "mother", motherName: "Marta Haile", childName: "-", referredBy: { name: "Tsion Alemu", kebele: "Kebele 02" }, fromFacility: "Kebele 02 Health Post", toFacility: HC1, urgency: "routine", status: "cancelled", reason: "Planned delivery, previous C-section", notes: "Needs surgical capacity.", createdAt: daysAgo(10), feedback: null, cancelReason: "Wrong facility level. Redirected to the hospital with surgical capacity.",
    summary: { ageText: "34 years", kebele: "Kebele 02", pregnancy: "37 weeks", vaccination: "", lastVisit: { date: daysAgo(11), bp: "118/76", weight: "77 kg", dangerSigns: [] } } },
  { id: "R-0287", patientType: "mother", motherName: "Birtukan Ayele", childName: "-", referredBy: { name: "Birtukan Aschalew", kebele: "Kebele 05" }, fromFacility: "Kebele 05 Health Post", toFacility: HC2, urgency: "routine", status: "pending", reason: "Missed antenatal follow-up, anemia suspected", notes: "Pale, tired, 28 weeks.", createdAt: daysAgo(4), feedback: null, cancelReason: "",
    summary: { ageText: "27 years", kebele: "Kebele 05", pregnancy: "28 weeks", vaccination: "", lastVisit: { date: daysAgo(30), bp: "110/70", weight: "63 kg", dangerSigns: [] } } },
];

const clone = (x) => JSON.parse(JSON.stringify(x));
const fail = (status, message) => {
  const e = new Error(message);
  e.response = { status, data: { message } };
  return e;
};
const findOrFail = (id) => {
  const r = mockReferrals.find((x) => x.id === id);
  if (!r) throw fail(404, "Referral not found");
  return r;
};

// params: { search, status, urgency, facility }
export async function getReferrals(params = {}) {
  if (!USE_MOCK) return api.get("/referrals", { params });

  await delay();
  const search = (params.search || "").trim().toLowerCase();
  const list = mockReferrals
    .filter((r) => {
      if (params.status && r.status !== params.status) return false;
      if (params.urgency && r.urgency !== params.urgency) return false;
      if (params.facility && r.toFacility !== params.facility) return false;
      if (!search) return true;
      return [r.id, r.motherName, r.childName, r.referredBy.name, r.reason]
        .join(" ")
        .toLowerCase()
        .includes(search);
    })
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  return { data: { success: true, data: clone(list) } };
}

// Facility names for the filter (confirm the endpoint with the backend team)
export async function getReferralFacilities() {
  if (!USE_MOCK) return api.get("/referrals/facilities");
  await delay(100);
  return { data: { success: true, data: [HC1, HC2] } };
}

export async function getReferralById(id) {
  if (!USE_MOCK) return api.get(`/referrals/${id}`);
  await delay();
  return { data: { success: true, data: clone(findOrFail(id)) } };
}

// Valid steps only: pending -> in_progress, pending/in_progress -> cancelled (reason required)
export async function updateReferralStatus(id, status, reason = "") {
  if (!USE_MOCK) return api.patch(`/referrals/${id}/status`, { status, reason });

  await delay();
  const r = findOrFail(id);
  if (status === "completed") {
    throw fail(400, "Record the outcome and feedback to complete a referral");
  }
  if (!NEXT_STATUSES[r.status].includes(status)) {
    throw fail(400, `A ${STATUS_LABELS[r.status]} referral cannot be changed to ${STATUS_LABELS[status]}`);
  }
  if (status === "cancelled") {
    if (!reason.trim()) throw fail(400, "A reason is required to return a referral");
    r.cancelReason = reason.trim();
  }
  r.status = status;
  return { data: { success: true, data: clone(r) } };
}

// One outcome + feedback per referral. Saving it completes the referral.
export async function submitReferralFeedback(id, { outcome, feedback }) {
  if (!USE_MOCK) return api.post(`/referrals/${id}/feedback`, { outcome, feedback });

  await delay();
  const r = findOrFail(id);
  if (r.status !== "in_progress") {
    throw fail(400, "Accept the referral before recording the outcome");
  }
  if (!outcome || !String(feedback || "").trim()) {
    throw fail(400, "Outcome and feedback are required");
  }
  const me = JSON.parse(localStorage.getItem("user") || "{}");
  r.feedback = {
    outcome,
    text: feedback.trim(),
    author: me.name || "Healthcare professional",
    createdAt: new Date().toISOString(),
  };
  r.status = "completed";
  return { data: { success: true, data: clone(r) } };
}
