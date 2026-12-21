import api from "../axios";

export async function register({ name, email, password }) {
  const response = await api.post("/api/auth/register",
    {
      username: name,
      email,
      password
    });
  return response.data;
}

export async function login({ email, password }) {
  const response = await api.post("/api/auth/login",
    {
      email,
      password
    });
  return response.data;
}

export async function logout() {
  const response = await api.post("/api/auth/logout");
  return response.data;
}

export async function logoutAll() {
  const response = await api.post("/api/auth/logout-all");
  return response.data;
}

export async function getCurrentUser() {
  const response = await api.get("/api/auth/current-user");
  return response.data;
}

export async function loginWithGoogle(idToken) {
  const response = await api.post("/api/auth/google", { idToken });
  return response.data;
}

export async function linkGoogle(idToken) {
  const response = await api.post("/api/auth/link-google", { idToken });
  return response.data;
}

export async function requestGoogleConfirmation(action) {
  const response = await api.post("/api/auth/google-confirmation", { action });
  return response.data;
}

export async function setPassword(password, idToken) {
  const response = await api.put("/api/auth/set-password", { password, idToken });
  return response.data;
}

export async function resendVerification() {
  const response = await api.post("/api/auth/resend-verification");
  return response.data;
}

export async function verifyEmail(token) {
  const response = await api.post("/api/auth/verify-email", { token });
  return response.data;
}

export async function getActiveSessions() {
  const response = await api.get("/api/auth/sessions");
  return response.data;
}

export async function revokeSession(sessionId) {
  const response = await api.delete(`/api/auth/sessions/${sessionId}`);
  return response.data;
}


export async function forgotPassword(email) {
  const response = await api.post("/api/auth/forgot-password", { email });
  return response.data;
}

export async function resetPassword({ token, password }) {
  const response = await api.post("/api/auth/reset-password", { token, password });
  return response.data;
}
