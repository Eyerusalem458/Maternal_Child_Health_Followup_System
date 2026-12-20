import api from "./axiosInstance";

// Mock mode is ON unless .env has VITE_USE_MOCK=false
// Backend contract: GET /notifications, PATCH /notifications/:id/read, PATCH /notifications/read-all
const USE_MOCK = import.meta.env.VITE_USE_MOCK !== "false";
const delay = (ms = 250) => new Promise((r) => setTimeout(r, ms));
const minutesAgo = (n) => new Date(Date.now() - n * 60000).toISOString();

// type: info | success | warning | error
let mockNotifications = [
  { id: 1, type: "error", title: "SMS delivery failed", message: "3 reminder messages could not be delivered. Review them in SMS Management.", read: false, createdAt: minutesAgo(12) },
  { id: 2, type: "warning", title: "Retries exhausted", message: "2 messages reached the maximum number of retries.", read: false, createdAt: minutesAgo(55) },
  { id: 3, type: "info", title: "New user account", message: "Dawit Mulugeta was added as a supervisor.", read: false, createdAt: minutesAgo(60 * 5) },
  { id: 4, type: "success", title: "Settings saved", message: "System settings were updated successfully.", read: true, createdAt: minutesAgo(60 * 26) },
  { id: 5, type: "info", title: "Facility deactivated", message: "Arada Health Post was marked inactive.", read: true, createdAt: minutesAgo(60 * 50) },
];

export async function getNotifications() {
  if (!USE_MOCK) return api.get("/notifications");
  await delay();
  return { data: { success: true, data: mockNotifications.map((n) => ({ ...n })) } };
}

export async function markNotificationRead(id) {
  if (!USE_MOCK) return api.patch(`/notifications/${id}/read`);
  await delay(150);
  const found = mockNotifications.find((n) => n.id === id);
  if (found) found.read = true;
  return { data: { success: true } };
}

export async function markAllNotificationsRead() {
  if (!USE_MOCK) return api.patch("/notifications/read-all");
  await delay(150);
  mockNotifications.forEach((n) => { n.read = true; });
  return { data: { success: true } };
}
