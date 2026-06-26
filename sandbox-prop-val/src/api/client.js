// Thin fetch wrapper around the backend API described in the Phase 1 MVP
// spec. Every request is built relative to VITE_API_BASE_URL (set in
// .env.local / your hosting provider's build-time env vars — see
// .env.example). No secrets live here: the admin auth token is the only
// credential this app handles, and it's issued by the backend at login time.

const BASE_URL = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/+$/, "");
const TOKEN_KEY = "pv_admin_token";

export class ApiError extends Error {
  constructor(message, status, details) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.details = details;
  }
}

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token) {
  if (token) localStorage.setItem(TOKEN_KEY, token);
  else localStorage.removeItem(TOKEN_KEY);
}

async function request(path, { method = "GET", body, isForm = false, auth = false, params } = {}) {
  if (!BASE_URL) {
    throw new ApiError(
      "VITE_API_BASE_URL is not configured. Set it in .env.local before running the app.",
      0
    );
  }

  let url = `${BASE_URL}${path}`;
  if (params) {
    const qs = new URLSearchParams(
      Object.entries(params).filter(([, v]) => v !== undefined && v !== null && v !== "")
    ).toString();
    if (qs) url += `?${qs}`;
  }

  const headers = {};
  if (!isForm && body !== undefined) headers["Content-Type"] = "application/json";
  if (auth) {
    const token = getToken();
    if (token) headers["Authorization"] = `Bearer ${token}`;
  }

  let response;
  try {
    response = await fetch(url, {
      method,
      headers,
      body: body === undefined ? undefined : isForm ? body : JSON.stringify(body),
    });
  } catch (networkErr) {
    throw new ApiError("Couldn't reach the server. Check your connection and try again.", 0, networkErr);
  }

  const contentType = response.headers.get("content-type") || "";
  const payload = contentType.includes("application/json") ? await response.json().catch(() => null) : null;

  if (!response.ok) {
    if (response.status === 401 && auth) setToken(null);
    const message = payload?.message || payload?.error || `Request failed (${response.status})`;
    throw new ApiError(message, response.status, payload);
  }

  return payload;
}

// ---------------------------------------------------------------------------
// Public — intake
// ---------------------------------------------------------------------------

/** Submit the public intake form. `formData` is a browser FormData instance
 * containing all fields plus any uploaded files. */
export function submitIntake(formData) {
  return request("/intake", { method: "POST", body: formData, isForm: true });
}

// ---------------------------------------------------------------------------
// Admin — auth
// ---------------------------------------------------------------------------

export async function login(email, password) {
  const data = await request("/auth/login", { method: "POST", body: { email, password } });
  if (data?.token) setToken(data.token);
  return data;
}

export function logout() {
  setToken(null);
}

export function isAuthenticated() {
  return Boolean(getToken());
}

// ---------------------------------------------------------------------------
// Admin — submissions
// ---------------------------------------------------------------------------

export function getSubmissions(params = {}) {
  return request("/submissions", { auth: true, params });
}

export function getSubmission(id) {
  return request(`/submissions/${id}`, { auth: true });
}

export function updateSubmission(id, patch) {
  return request(`/submissions/${id}`, { method: "PATCH", auth: true, body: patch });
}

export function addSubmissionNote(id, note) {
  return request(`/submissions/${id}/notes`, { method: "POST", auth: true, body: { note } });
}

export function getUploadUrl(id, fileId) {
  // Backend should return a short-lived, permissioned URL for the file.
  return request(`/submissions/${id}/uploads/${fileId}/url`, { auth: true });
}

// ---------------------------------------------------------------------------
// Admin — settings
// ---------------------------------------------------------------------------

export function getSettings() {
  return request("/settings", { auth: true });
}

export function updateSettings(settings) {
  return request("/settings", { method: "PUT", auth: true, body: settings });
}
