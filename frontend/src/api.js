export const API_URL =
  import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api";cd 

function authHeaders() {
  try {
    const user = JSON.parse(localStorage.getItem("user"));
    return user?.token ? { Authorization: `Token ${user.token}` } : {};
  } catch {
    return {};
  }
}

export async function fetchJSON(path) {
  const response = await fetch(`${API_URL}${path}`, { headers: authHeaders() });
  if (!response.ok) {
    throw new Error(`Request failed (${response.status})`);
  }
  return response.json();
}

export async function postJSON(path, data) {
  const response = await fetch(`${API_URL}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...authHeaders() },
    body: JSON.stringify(data),
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw body;
  }
  return body;
}

// Turns a Django error object into readable text
export function errorText(err) {
  if (!err || typeof err !== "object") return "Something went wrong. Please try again.";
  const parts = Object.values(err).flat().map((p) =>
    typeof p === "string" ? p : JSON.stringify(p)
  );
  return parts.join(" ") || "Something went wrong. Please try again.";
}

export function formatPrice(value) {
  return `KES ${Number(value).toLocaleString("en-KE")}`;
}

// Shown when an image file is missing from public/images
export const PLACEHOLDER =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='400' height='300'>
      <rect width='100%' height='100%' fill='#e3ebe0'/>
      <text x='50%' y='50%' font-size='48' text-anchor='middle' dominant-baseline='middle'>🌱</text>
    </svg>`
  );