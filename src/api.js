const BASE_URL = import.meta.env.VITE_API_URL;

let cachedCsrfToken = null;

// Called when the app should forget the current CSRF token (login, logout, or a stale token).
export function clearCsrfToken() {
  cachedCsrfToken = null;
}

// AuthProvider registers a function here. api.js is plain JS, so it can't call
// React's setUser directly; it calls this callback instead.
let onUnauthorized = null;
export function setUnauthorizedHandler(fn) {
  onUnauthorized = fn;
}

// A 401 from these paths is normal, not an expired session:
// wrong password on login, or a visitor who simply isn't logged in yet.
const SKIP_UNAUTHORIZED_HANDLER = ["auth/login", "auth/me"];

async function getCsrfToken() {
  if (cachedCsrfToken) return cachedCsrfToken;

  const res = await fetch(`${BASE_URL}/auth/csrf-token`, {
    method: "GET",
    credentials: "include",
  });

  // NEW: don't cache garbage if the token request itself failed
  if (!res.ok) throw new Error("Could not get CSRF token");

  const data = await res.json();
  cachedCsrfToken = data.csrf_token;
  return cachedCsrfToken;
}

export async function apiFetch(path, options = {}, hasRetried = false) {
  // NEW: some calls use "/videos/upload" and some "videos/upload".
  // Strip leading slashes so we never build "//videos/upload".
  const cleanPath = path.replace(/^\/+/, "");

  const { body, ...rest } = options;
  const method = (rest.method || "GET").toUpperCase();
  const isFormData = body instanceof FormData;

  const headers = isFormData
    ? { ...rest.headers }
    : { "Content-Type": "application/json", ...rest.headers };

  // Attach CSRF token for requests that change data
  if (!["GET", "HEAD", "OPTIONS"].includes(method)) {
    headers["X-CSRFToken"] = await getCsrfToken();
  }

  const response = await fetch(`${BASE_URL}/${cleanPath}`, {
    ...rest,
    method,
    credentials: "include",
    headers,
    body: isFormData ? body : body ? JSON.stringify(body) : undefined,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    const error = new Error(errorData?.error || "Request failed");
    error.status = response.status;
    error.data = errorData;

    // S1: stale CSRF token -> get a fresh one and retry exactly once
    const isCsrfFailure =
      response.status === 400 && String(errorData?.error).includes("CSRF");
    if (isCsrfFailure && !hasRetried) {
      clearCsrfToken();
      console.error("Retrying csrf");
      return apiFetch(path, options, true);
    }

    // S4: session expired -> tell the auth provider
    if (
      response.status === 401 &&
      !SKIP_UNAUTHORIZED_HANDLER.includes(cleanPath)
    ) {
      onUnauthorized?.();
    }

    throw error;
  }

  return response.status === 204 ? null : await response.json();
}
