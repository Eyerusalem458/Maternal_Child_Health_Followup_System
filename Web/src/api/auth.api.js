import api from "./axiosInstance";

// Mock mode is ON unless .env has VITE_USE_MOCK=false
const USE_MOCK = import.meta.env.VITE_USE_MOCK !== "false";
const delay = (ms = 400) => new Promise((r) => setTimeout(r, ms));

// Test accounts (password for all: 1234)
const MOCK_USERS = [
  { username: "professional", password: "1234", user: { id: 1, name: "Dr. Hana Bekele", email: "professional@mekenet.test", role: "professional", facility: "Addis Ababa Health Center" } },
  { username: "supervisor", password: "1234", user: { id: 2, name: "Samuel Tesfaye", email: "supervisor@mekenet.test", role: "supervisor" } },
  { username: "admin", password: "1234", user: { id: 3, name: "System Admin", email: "admin@mekenet.test", role: "admin" } },
];

export async function loginRequest(identifier, password) {
  if (!USE_MOCK) return api.post("/auth/login", { email: identifier, password });

  await delay();
  const id = identifier.trim().toLowerCase();
  const found = MOCK_USERS.find(
    (u) => (u.username === id || u.user.email === id) && u.password === password
  );
  if (!found) {
    const err = new Error("Invalid credentials");
    err.response = { data: { message: "Invalid username or password" } };
    throw err;
  }
  return { data: { success: true, data: { token: `mock-token-${found.user.id}`, user: found.user } } };
}

export async function forgotPasswordRequest(email) {
  if (!USE_MOCK) return api.post("/auth/forgot-password", { email });
  await delay();
  return { data: { success: true, message: "Reset instructions sent" } };
}
