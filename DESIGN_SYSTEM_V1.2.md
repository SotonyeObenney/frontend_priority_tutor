## API & Data Fetching

All UI form submissions and `GET` requests must import and use
`apiFetch` from `src/api.js` (never call raw `fetch` directly inside
pages or components).

- `apiFetch` handles `VITE_API_URL`, `credentials: "include"`,
  JSON serialization (and leaves `FormData` untouched), `X-CSRFToken`
  headers with a one-time retry on stale CSRF errors, and the global
  `onUnauthorized` handler on `401` responses.
- Pass plain objects directly as `body` (e.g., `body: { email }`)—do
  **not** call `JSON.stringify` in components.
- Read error messages from `err.message` (populated from
  `errorData?.error`).
- Adjust the import path (`../api`, `../../api`, etc.) to match where
  your component lives.

```jsx
import { apiFetch } from "../api";

// POST example
await apiFetch("auth/forgot-password", {
  method: "POST",
  body: { email: email.trim() },
});

// GET example
const data = await apiFetch("videos");