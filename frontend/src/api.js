const BASE = "/tasks";

async function request(url, options = {}) {
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  if (res.status === 204) return null;

  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Request failed");
  return data;
}

export const api = {
  getTasks: () => request(BASE),
  createTask: (title) => request(BASE, { method: "POST", body: JSON.stringify({ title }) }),
  updateTask: (id, completed) =>
    request(`${BASE}/${id}`, { method: "PATCH", body: JSON.stringify({ completed }) }),
  deleteTask: (id) => request(`${BASE}/${id}`, { method: "DELETE" }),
};
