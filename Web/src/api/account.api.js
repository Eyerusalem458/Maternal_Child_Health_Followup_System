import api from "./axiosInstance";

// Mock mode is ON unless .env has VITE_USE_MOCK=false
// Backend contract (same for every role, the backend reads the user from the token):
//   GET   /account            -> { id, name, email, role, facility, phone }
//   PUT   /account            { phone }
//   PATCH /account/password   { currentPassword, newPassword }
// The backend must check the current password and its own minimum-length rule.
const USE_MOCK = import.meta.env.VITE_USE_MOCK !== "false";
const delay = (ms = 350) => new Promise((r) => setTimeout(r, ms));
const ok = (data) => ({ data: { success: true, data } });
const fail = (message) => {
  const err = new Error(message);
  err.response = { data: { message } };
  return err;
};

export const MIN_PASSWORD_LENGTH = 8;

// mock storage (lost on page refresh). The first argument is the logged-in user
// from useAuth(); it is only used in mock mode.
const phones = {};
const passwords = {}; // default mock password for every test account is "1234"

export async function getAccount(user) {
  if (!USE_MOCK) return api.get("/account");
  await delay(250);
  return ok({
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    facility: user.facility || "",
    phone: phones[user.id] ?? user.phone ?? "",
  });
}

export async function updateAccount(user, payload) {
  if (!USE_MOCK) return api.put("/account", payload);
  await delay();
  phones[user.id] = payload.phone;
  return ok({ phone: payload.phone });
}

export async function changePassword(user, { currentPassword, newPassword }) {
  if (!USE_MOCK) return api.patch("/account/password", { currentPassword, newPassword });
  await delay();
  if (currentPassword !== (passwords[user.id] ?? "1234")) throw fail("The current password is incorrect");
  if (newPassword.length < MIN_PASSWORD_LENGTH) throw fail(`The new password must be at least ${MIN_PASSWORD_LENGTH} characters`);
  passwords[user.id] = newPassword;
  return ok({});
}
