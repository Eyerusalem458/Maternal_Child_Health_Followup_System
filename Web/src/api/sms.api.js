import api from "./axiosInstance";

// Mock mode is ON unless .env has VITE_USE_MOCK=false
// Backend contract (when mock is off):
//   GET  /sms?search=&status=&category=&dateFrom=&dateTo=   -> list
//   GET  /sms/:id                                            -> one record
//   GET  /sms/statistics                                     -> { total, pending, sent, delivered, failed, deliveryRate, daily:[{label,success,failed}] }
//   POST /sms/:id/retry                                      -> updated record
// Record: { id, recipient, phone, category, message, status, createdAt, sentAt, deliveredAt,
//           failureReason, retryCount, maxRetries, nextRetryAt }
const USE_MOCK = import.meta.env.VITE_USE_MOCK !== "false";
const delay = (ms = 350) => new Promise((r) => setTimeout(r, ms));
const ok = (data) => ({ data: { success: true, data } });
const fail = (message) => {
  const err = new Error(message);
  err.response = { data: { message } };
  return err;
};

export const SMS_STATUSES = ["pending", "sent", "delivered", "failed"];
export const SMS_STATUS_LABELS = { pending: "Pending", sent: "Sent", delivered: "Delivered", failed: "Failed" };
export const SMS_CATEGORIES = ["appointment_reminder", "followup_reminder", "home_visit", "vaccination", "referral", "general"];
export const SMS_CATEGORY_LABELS = {
  appointment_reminder: "Appointment reminder",
  followup_reminder: "Follow-up reminder",
  home_visit: "Home visit",
  vaccination: "Vaccination",
  referral: "Referral",
  general: "General",
};
export const DEFAULT_MAX_RETRIES = 3;

const maxRetriesOf = (s) => s.maxRetries ?? DEFAULT_MAX_RETRIES;
export const canRetry = (s) => s.status === "failed" && (s.retryCount || 0) < maxRetriesOf(s);

export function retryLabel(s) {
  const done = s.retryCount || 0;
  const max = maxRetriesOf(s);
  if (s.status === "failed") {
    return done >= max ? `Retries exhausted (${done}/${max})` : `Retried ${done}/${max} · auto-retry scheduled`;
  }
  if (s.status === "pending" && done > 0) return `Retry queued (${done}/${max})`;
  return "-";
}

/* ----------------------------- mock data ----------------------------- */
const PEOPLE = [
  ["Almaz Tadesse", "+251911234501"], ["Selam Girma", "+251911234502"], ["Marta Haile", "+251911234503"],
  ["Tigist Bekele", "+251911234504"], ["Hiwot Mengistu", "+251911234505"], ["Rahel Abebe", "+251911234506"],
  ["Genet Alemu", "+251911234507"], ["Birtukan Ayele", "+251911234508"], ["Mulu Desta", "+251911234509"],
  ["Aster Wolde", "+251911234510"],
];
const FACILITIES = ["Addis Ababa Health Center", "Yeka Health Post", "Bole Health Post", "Kolfe Health Post"];
const TEMPLATES = {
  appointment_reminder: (n, f) => `Dear ${n}, you have a health appointment at ${f} tomorrow. Please come on time.`,
  followup_reminder: (n) => `Dear ${n}, a health worker needs to follow up with you this week. Please stay reachable.`,
  home_visit: (n) => `Dear ${n}, a community health worker will visit your home tomorrow.`,
  vaccination: (n) => `Dear ${n}, your child's next vaccination is due this week. Please visit your health post.`,
  referral: (n, f) => `Dear ${n}, you have been referred to ${f}. Please go as soon as possible.`,
  general: (n) => `Dear ${n}, thank you for using the MEKENET maternal and child health service.`,
};
const FAIL_REASONS = ["Network error", "Invalid phone number", "Phone switched off or out of coverage", "Gateway timeout"];

// [category, status, hours ago, retries already made]
const SEED = [
  ["appointment_reminder", "delivered", 1], ["followup_reminder", "sent", 2], ["vaccination", "pending", 3],
  ["referral", "failed", 4, 1], ["home_visit", "delivered", 6], ["appointment_reminder", "failed", 9, 3],
  ["general", "delivered", 12], ["followup_reminder", "delivered", 20], ["vaccination", "delivered", 26],
  ["referral", "delivered", 30], ["appointment_reminder", "failed", 34, 2], ["home_visit", "sent", 40],
  ["followup_reminder", "delivered", 48], ["appointment_reminder", "delivered", 52], ["vaccination", "failed", 58, 3],
  ["general", "pending", 60, 1], ["referral", "delivered", 72], ["followup_reminder", "delivered", 78],
  ["home_visit", "delivered", 90], ["appointment_reminder", "delivered", 96], ["vaccination", "sent", 110],
  ["followup_reminder", "failed", 120, 0], ["appointment_reminder", "delivered", 130], ["general", "delivered", 144],
  ["referral", "delivered", 152], ["home_visit", "delivered", 160],
];

const at = (hoursAgo, plusMinutes = 0) =>
  new Date(Date.now() - hoursAgo * 3600000 + plusMinutes * 60000).toISOString();

let mockSMS = SEED.map(([category, status, h, retries = 0], i) => {
  const [recipient, phone] = PEOPLE[i % PEOPLE.length];
  const facility = FACILITIES[i % FACILITIES.length];
  const failed = status === "failed";
  return {
    id: `SMS-${String(i + 1).padStart(3, "0")}`,
    recipient,
    phone,
    category,
    message: TEMPLATES[category](recipient, facility),
    status,
    createdAt: at(h),
    sentAt: status === "sent" || status === "delivered" ? at(h, 1) : null,
    deliveredAt: status === "delivered" ? at(h, 2) : null,
    failureReason: failed ? FAIL_REASONS[i % FAIL_REASONS.length] : null,
    retryCount: retries,
    maxRetries: DEFAULT_MAX_RETRIES,
    nextRetryAt: failed && retries < DEFAULT_MAX_RETRIES ? at(-0.5) : null,
  };
});

function buildStats(list) {
  const count = (s) => list.filter((x) => x.status === s).length;
  const processed = list.length - count("pending");
  const daily = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = d.toDateString();
    const dayItems = list.filter((x) => new Date(x.createdAt).toDateString() === key);
    daily.push({
      label: d.toLocaleDateString("en-GB", { day: "2-digit", month: "short" }),
      success: dayItems.filter((x) => x.status === "sent" || x.status === "delivered").length,
      failed: dayItems.filter((x) => x.status === "failed").length,
    });
  }
  return {
    total: list.length,
    pending: count("pending"),
    sent: count("sent"),
    delivered: count("delivered"),
    failed: count("failed"),
    deliveryRate: processed ? Math.round((count("delivered") / processed) * 100) : 0,
    daily,
  };
}

/* ------------------------------- API ------------------------------- */
export async function getSMSList(params = {}) {
  if (!USE_MOCK) return api.get("/sms", { params });
  await delay();
  const search = (params.search || "").trim().toLowerCase();
  const from = params.dateFrom ? new Date(`${params.dateFrom}T00:00:00`) : null;
  const to = params.dateTo ? new Date(`${params.dateTo}T23:59:59.999`) : null;
  const list = mockSMS
    .filter((s) => {
      if (params.status && s.status !== params.status) return false;
      if (params.category && s.category !== params.category) return false;
      const created = new Date(s.createdAt);
      if (from && created < from) return false;
      if (to && created > to) return false;
      if (!search) return true;
      return [s.id, s.recipient, s.phone, s.message].join(" ").toLowerCase().includes(search);
    })
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  return ok(list.map((s) => ({ ...s })));
}

export async function getSMSById(id) {
  if (!USE_MOCK) return api.get(`/sms/${id}`);
  await delay(250);
  const found = mockSMS.find((s) => s.id === id);
  if (!found) throw fail("SMS record not found");
  return ok({ ...found });
}

export async function getSMSStatistics() {
  if (!USE_MOCK) return api.get("/sms/statistics");
  await delay(300);
  return ok(buildStats(mockSMS));
}

export async function retrySMS(id) {
  if (!USE_MOCK) return api.post(`/sms/${id}/retry`);
  await delay();
  const found = mockSMS.find((s) => s.id === id);
  if (!found) throw fail("SMS record not found");
  if (found.status !== "failed") throw fail("Only failed messages can be retried");
  if (!canRetry(found)) throw fail("This message has reached its maximum number of retries");
  found.status = "pending";
  found.retryCount += 1;
  found.nextRetryAt = null;
  return ok({ ...found });
}
