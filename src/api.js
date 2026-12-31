import { API_URL } from "./config";

// The pages expect { status, body, errors }. The backend sends plain
// entities and strings, so this file converts between the two.

const flatten = (p) =>
  p && p.location !== undefined
    ? { ...p, ...p.location, id: p.id, propertyId: p.id, facilities: p.facility }
    : p;

const toList = (v) =>
  Array.isArray(v) ? v : String(v || "").split(",").map((s) => s.trim()).filter(Boolean);

function readJwt(token) {
  const part = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
  return JSON.parse(atob(part));
}

async function findUserId(token) {
  const { sub, role } = readJwt(token);
  const path = role === "OWNER" ? "/Owner" : "/customer";
  const res = await fetch(API_URL + path, { headers: { Authorization: `Bearer ${token}` } });
  if (!res.ok) throw new Error("Could not load user");
  const user = (await res.json()).find((u) => u.email === sub);
  return { id: user?.id, role };
}

const reply = (data) => ({ json: async () => ({ errors: {}, ...data }) });

export async function apiFetch(url, options = {}) {
  const method = options.method || "GET";
  const path = url.replace(API_URL, "");
  let request = options;

  if (method === "POST" && /^\/Owner\/\d+$/.test(path)) {
    const data = JSON.parse(options.body);
    request = {
      ...options,
      body: JSON.stringify({
        ...data,
        images: (data.images || []).filter(Boolean),
        facilities: toList(data.facilities),
        status: data.status || undefined,
      }),
    };
  }
  if (method === "PUT" && path.startsWith("/properties/update/")) {
    const d = JSON.parse(options.body);
    request = {
      ...options,
      body: JSON.stringify({
        residentialPropertyType: d.residentialPropertyType,
        propertyStatus: d.propertyStatus,
        roomSize: d.roomSize,
        price: d.price,
        images: toList(d.images),
        facility: toList(d.facilities),
        location: { state: d.state, city: d.city, zipCode: d.zipCode, streetAddress: d.streetAddress },
      }),
    };
  }

  let res, text;
  try {
    res = await fetch(url, request);
    text = await res.text();
  } catch (error) {
    alert("Could not reach the server. It may be waking up. Try again in 2 minutes.");
    throw error;
  }

  let data = text;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    // plain text response
  }

  if (!res.ok) {
    const errors = data && typeof data === "object" ? { ...data } : {};
    if (errors.gender) errors.geneder = errors.gender;
    if (path === "/login") errors.password = data?.error || "Login failed";
    else if (res.status !== 400) alert(`Request failed (${res.status}). Please log in again or try later.`);
    return reply({ status: res.status, errors });
  }

  if (path === "/login") {
    const token = String(data).split("Token: ")[1];
    const user = await findUserId(token);
    return reply({ status: 200, body: { token, ...user } });
  }

  const body = Array.isArray(data) ? data.map(flatten) : res.status === 204 ? [] : flatten(data);
  return reply({ status: res.status === 204 ? 200 : res.status, body });
}
