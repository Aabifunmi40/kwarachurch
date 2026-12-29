const ROOT = (
  import.meta.env.VITE_API_URL ||
  (import.meta.env.DEV ? "http://localhost:5000" : "https://kwarabackend.onrender.com")
).replace(/\/(api)?\/?$/, "");
const BASE = `${ROOT}/api`;

export async function api(path, { method = "GET", body, token } = {}) {
  const isForm = body instanceof FormData;

  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: {
      ...(body && !isForm && { "Content-Type": "application/json" }),
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: isForm ? body : body && JSON.stringify(body),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const error = new Error(data.message || `Error ${res.status} on ${method} ${res.url}`);
    error.status = res.status;
    throw error;
  }
  return data;
}