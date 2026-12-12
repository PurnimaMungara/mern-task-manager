
const BASE =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function request(path, options = {}) {
  try {
    const response = await fetch(`${BASE}${path}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
    });

    const payload = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(payload.message || "Something went wrong");
    }

    return payload;
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error(
        "Cannot connect to server. Please start your backend."
      );
    }

    throw error;
  }
}

export const taskApi = {
  list: (params = {}) =>
    request(`/tasks?${new URLSearchParams(params)}`),

  create: (data) =>
    request("/tasks", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  update: (id, data) =>
    request(`/tasks/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),

  toggle: (id) =>
    request(`/tasks/${id}/toggle`, {
      method: "PATCH",
    }),

  remove: (id) =>
    request(`/tasks/${id}`, {
      method: "DELETE",
    }),
};
