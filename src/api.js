export const BASE_URL = "https://arthbix-backend.onrender.com";
export const API_URL = `${BASE_URL}/api`;

// turn "/uploads/abc.webp" into "https://arthbix-backend.onrender.com/uploads/abc.webp"
export const imageUrl = (path) => (path ? `${BASE_URL}${path}` : "");

export const getToken = () => localStorage.getItem("adminToken");

// one helper for every API call
export async function api(path, { method = "GET", body, auth = false } = {}) {
  const headers = {};
  const isFormData = body instanceof FormData;

  if (auth) headers.Authorization = `Bearer ${getToken()}`;
  if (body && !isFormData) headers["Content-Type"] = "application/json";

  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers,
    body: body ? (isFormData ? body : JSON.stringify(body)) : undefined,
  });

  const data = await res.json().catch(() => ({}));

  if (res.status === 401 && auth) {
    // token expired or invalid, so force a fresh login
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminUser");
    window.location.href = "/admin-portal/login";
  }

  if (!res.ok) throw new Error(data.message || "Something went wrong");
  return data;
}
