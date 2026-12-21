import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL;

const api = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
  // Without a timeout a hung request keeps the UI loading forever. Slow calls (AI) override this per request.
  timeout: 30000,
});

// ─── Logout callback ───────────────────────────────────────────────────────────
// AuthContext registers this so the interceptor can clear user state on
// refresh failure without importing React hooks here.
let logoutCallback = null;
export const setLogoutCallback = (fn) => {
  logoutCallback = fn;
};

// ─── Token-refresh state ───────────────────────────────────────────────────────
let isRefreshing = false;
let failedQueue = [];   // requests waiting while a refresh is in-flight

const processQueue = (error) => {
  failedQueue.forEach(({ resolve, reject }) =>
    error ? reject(error) : resolve()
  );
  failedQueue = [];
};

// ─── Response interceptor ─────────────────────────────────────────────────────
api.interceptors.response.use(
  (response) => response,   // pass through successful responses

  async (error) => {
    const originalRequest = error.config;

    // Only the auth middleware can request a refresh. A wrong password is final.
    const needsSession = error.response?.status === 401 && error.response.data?.code === "SESSION_REQUIRED";
    if (originalRequest && needsSession && !originalRequest._retry) {
      originalRequest._retry = true;
      // If a refresh is already in-flight, queue this request
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then(() => api(originalRequest))
          .catch((err) => Promise.reject(err));
      }

      isRefreshing = true;

      try {
        // Use `api` (not bare axios) so the baseURL is applied correctly.
        // Using bare axios with a relative URL would hit the Vite dev server
        // (localhost:5173) instead of the actual API backend.
        await api.post("/api/auth/refresh", {}, { withCredentials: true });

        processQueue(null);               // unblock all queued requests
        return api(originalRequest);      // retry the original request
      } catch (refreshError) {
        processQueue(refreshError);       // reject all queued requests
        // Only sign the user out when the server rejected the refresh token. A timeout or lost connection
        // says nothing about the session, so keep the user logged in and let them retry.
        const status = refreshError.response?.status;
        if (logoutCallback && (status === 401 || status === 403)) logoutCallback();
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

export default api;
