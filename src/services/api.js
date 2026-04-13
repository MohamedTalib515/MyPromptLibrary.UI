import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

let authToken = null;

export function setAuthToken(token) {
  authToken = token;
}

api.interceptors.request.use((config) => {
  if (authToken) {
    config.headers.Authorization = `Bearer ${authToken}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.response?.data?.title ||
      error.message ||
      "Unexpected API error";

    return Promise.reject(new Error(message));
  },
);

function unwrap(response) {
  return response.data;
}

export const authApi = {
  login: (payload) => api.post("/api/auth/login", payload).then(unwrap),
  register: (payload) => api.post("/api/auth/register", payload).then(unwrap),
};

export const promptsApi = {
  getAll: (params = {}) => api.get("/api/prompts", { params }).then(unwrap),
  getById: (id) => api.get(`/api/prompts/${id}`).then(unwrap),
  create: (payload) => api.post("/api/prompts", payload).then(unwrap),
  update: (id, payload) => api.put(`/api/prompts/${id}`, payload).then(unwrap),
  remove: (id) => api.delete(`/api/prompts/${id}`).then(unwrap),
};

export const categoriesApi = {
  getAll: () => api.get("/api/categories").then(unwrap),
};

export default api;
