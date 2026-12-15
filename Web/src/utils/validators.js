export const isValidEmail = (email) => /^\S+@\S+\.\S+$/.test(email);
export const isNotEmpty = (value) => value != null && String(value).trim() !== "";
