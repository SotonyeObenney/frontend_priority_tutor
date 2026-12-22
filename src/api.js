const BASE_URL = import.meta.env.VITE_API_URL;
let cachedCsrfToken = null;

async function getCsrfToken() {
  if (cachedCsrfToken) return cachedCsrfToken;

  const res = await fetch(`${BASE_URL}/auth/csrf-token`, {
    method: "GET",
    credentials: "include",
  });
  const data = await res.json();
  cachedCsrfToken = data.csrf_token;
  return cachedCsrfToken;
}

export async function apiFetch(path, options = {}, hasRetried = false) {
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

  const response = await fetch(`${BASE_URL}/${path}`, {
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

    const isCsrfFailure =
      response.status === 400 && String(errorData?.error).includes("CSRF");
    if (isCsrfFailure && !hasRetried) {
      cachedCsrfToken = null; // forget the stale token
      return apiFetch(path, options, true); // try again, marked as a retry
    }

    throw error;
  }

  return response.status === 204 ? null : await response.json();
}
