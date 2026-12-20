import api from "./axiosInstance";

// Mock mode is ON unless .env has VITE_USE_MOCK=false
// Backend contract (when mock is off):
//   GET    /users?search=&role=&status=&facility=   PATCH /users/:id/status  { status }
//   GET    /users/:id                               GET/PUT /facilities/me   (the admin's own facility)
//   POST   /users                                   GET/PUT /settings
//   PUT    /users/:id
// POST /users must also EMAIL the new user (the browser cannot send email): full name, login email,
// phone, role, health facility and the temporary password. Respond with the user + { emailSent: true|false }.
// POST /users/:id/send-credentials creates a NEW temporary password and emails it again -> { emailSent }.
// An admin works in ONE facility: users they create belong to that facility, and
// /users should only return users of the admin's facility (the backend enforces this).
// Every response is { success, data } like the other api files.
const USE_MOCK = import.meta.env.VITE_USE_MOCK !== "false";
const delay = (ms = 350) => new Promise((r) => setTimeout(r, ms));
const ok = (data) => ({ data: { success: true, data } });
const fail = (message) => {
  const err = new Error(message);
  err.response = { data: { message } };
  return err;
};
const same = (a, b) => String(a) === String(b);
const daysAgo = (n) => new Date(Date.now() - n * 86400000).toISOString();

export const USER_ROLES = [
  { value: "admin", label: "Administrator" },
  { value: "supervisor", label: "Supervisor" },
  { value: "professional", label: "Healthcare professional" },
  { value: "chw", label: "Community health worker" },
];
export const isMockMode = USE_MOCK;
export const roleLabel = (role) => USER_ROLES.find((r) => r.value === role)?.label || role;
export const FACILITY_TYPES = ["Health Post", "Health Center", "Hospital"];

// The logged-in admin's facility. Real login responses carry user.facility;
// the mock admin account has none, so mock mode falls back to a demo facility.
export const adminFacility = (user) => user?.facility || (USE_MOCK ? "Addis Ababa Health Center" : "");

/* ------------------------------ users ------------------------------ */
let mockUsers = [
  { id: 1, name: "Dr. Hana Bekele", email: "professional@mekenet.test", phone: "+251911000101", role: "professional", facility: "Addis Ababa Health Center", status: "active", createdAt: daysAgo(90) },
  { id: 2, name: "Samuel Tesfaye", email: "supervisor@mekenet.test", phone: "+251911000102", role: "supervisor", facility: "Addis Ababa Health Center", status: "active", createdAt: daysAgo(88) },
  { id: 3, name: "System Admin", email: "admin@mekenet.test", phone: "+251911000103", role: "admin", facility: "Addis Ababa Health Center", status: "active", createdAt: daysAgo(120) },
  { id: 4, name: "Meron Alemu", email: "meron.alemu@mekenet.test", phone: "+251911000104", role: "chw", facility: "Addis Ababa Health Center", status: "active", createdAt: daysAgo(60) },
  { id: 5, name: "Tsegaye Worku", email: "tsegaye.worku@mekenet.test", phone: "+251911000105", role: "chw", facility: "Addis Ababa Health Center", status: "active", createdAt: daysAgo(45) },
  { id: 6, name: "Dr. Yonas Kebede", email: "yonas.kebede@mekenet.test", phone: "+251911000106", role: "professional", facility: "Felege Hiwot Referral Hospital", status: "active", createdAt: daysAgo(30) },
  { id: 7, name: "Bethlehem Assefa", email: "bethlehem.assefa@mekenet.test", phone: "+251911000107", role: "chw", facility: "Addis Ababa Health Center", status: "inactive", createdAt: daysAgo(20) },
  { id: 8, name: "Dawit Mulugeta", email: "dawit.mulugeta@mekenet.test", phone: "+251911000108", role: "supervisor", facility: "Addis Ababa Health Center", status: "active", createdAt: daysAgo(10) },
];
let nextUserId = 9;

export async function getUsers(params = {}) {
  if (!USE_MOCK) return api.get("/users", { params });
  await delay();
  const search = (params.search || "").trim().toLowerCase();
  const list = mockUsers
    .filter((u) => {
      if (params.facility && u.facility !== params.facility) return false;
      if (params.role && u.role !== params.role) return false;
      if (params.status && u.status !== params.status) return false;
      if (!search) return true;
      return [u.name, u.email, u.phone, u.facility].join(" ").toLowerCase().includes(search);
    })
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  return ok(list.map((u) => ({ ...u })));
}

export async function getUserById(id) {
  if (!USE_MOCK) return api.get(`/users/${id}`);
  await delay();
  const found = mockUsers.find((u) => same(u.id, id));
  if (!found) throw fail("User not found");
  return ok({ ...found });
}

export async function createUser(payload) {
  if (!USE_MOCK) return api.post("/users", payload);
  await delay();
  if (mockUsers.some((u) => u.email.toLowerCase() === payload.email.trim().toLowerCase())) {
    throw fail("A user with this email already exists");
  }
  // the password is only sent to the backend, never kept in the mock list
  const rest = { ...payload };
  delete rest.password;
  const created = { ...rest, email: rest.email.trim(), id: nextUserId++, status: "active", createdAt: new Date().toISOString() };
  mockUsers.push(created);
  // mock: pretend the backend emailed the login details
  return ok({ ...created, emailSent: true });
}

export async function resendCredentials(id) {
  if (!USE_MOCK) return api.post(`/users/${id}/send-credentials`);
  await delay();
  if (!mockUsers.some((u) => same(u.id, id))) throw fail("User not found");
  return ok({ emailSent: true });
}

export async function updateUser(id, payload) {
  if (!USE_MOCK) return api.put(`/users/${id}`, payload);
  await delay();
  const found = mockUsers.find((u) => same(u.id, id));
  if (!found) throw fail("User not found");
  const clash = mockUsers.some(
    (u) => !same(u.id, id) && u.email.toLowerCase() === payload.email.trim().toLowerCase()
  );
  if (clash) throw fail("A user with this email already exists");
  Object.assign(found, payload, { email: payload.email.trim() });
  return ok({ ...found });
}

export async function setUserStatus(id, status) {
  if (!USE_MOCK) return api.patch(`/users/${id}/status`, { status });
  await delay(250);
  const found = mockUsers.find((u) => same(u.id, id));
  if (!found) throw fail("User not found");
  found.status = status;
  return ok({ ...found });
}

/* ---------------------------- my facility ---------------------------- */
// An admin cannot create or delete facilities; they only view their own
// and can update its contact details.
let mockFacilities = [
  { id: 1, name: "Addis Ababa Health Center", type: "Health Center", location: "Addis Ababa", phone: "+251111000001" },
  { id: 6, name: "Felege Hiwot Referral Hospital", type: "Hospital", location: "Bahir Dar, Amhara", phone: "+251582200001" },
];

export async function getMyFacility(name) {
  if (!USE_MOCK) return api.get("/facilities/me");
  await delay(300);
  const found = mockFacilities.find((f) => f.name === name);
  if (!found) throw fail("Facility not found");
  return ok({ ...found });
}

export async function updateMyFacility(name, payload) {
  if (!USE_MOCK) return api.put("/facilities/me", payload);
  await delay();
  const found = mockFacilities.find((f) => f.name === name);
  if (!found) throw fail("Facility not found");
  found.location = payload.location;
  found.phone = payload.phone;
  return ok({ ...found });
}

/* ------------------------- system settings ------------------------- */
let mockSettings = {
  systemName: "MEKENET MCH",
  smsEnabled: true,
  smsSenderName: "MEKENET",
  reminderDaysBefore: 1,
  maxSmsRetries: 3,
  retryIntervalMinutes: 30,
  sessionTimeoutMinutes: 30,
  passwordMinLength: 8,
};

export async function getSettings() {
  if (!USE_MOCK) return api.get("/settings");
  await delay(300);
  return ok({ ...mockSettings });
}

export async function updateSettings(values) {
  if (!USE_MOCK) return api.put("/settings", values);
  await delay();
  mockSettings = { ...mockSettings, ...values };
  return ok({ ...mockSettings });
}
