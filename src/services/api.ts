import axios from "axios";
import type { AuthResponse, Category, Prompt, PromptPayload, PromptQuery } from "../types";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

let authToken: string | null = null;

export function setAuthToken(token: string | null) {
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

function unwrap<T>(response: { data: T }) {
  return response.data;
}

export const authApi = {
  login: (payload: { email: string; password: string }) =>
    api.post<AuthResponse>("/api/auth/login", payload).then(unwrap),
  register: (payload: { name: string; email: string; password: string }) =>
    api.post<AuthResponse>("/api/auth/register", payload).then(unwrap),
};

export const promptsApi = {
  getAll: (params: PromptQuery = {}) => api.get<Prompt[] | { items: Prompt[] } | { data: Prompt[] }>("/api/prompts", { params }).then(unwrap),
  getById: (id: string) => api.get<Prompt>(`/api/prompts/${id}`).then(unwrap),
  create: (payload: PromptPayload) => api.post<Prompt>("/api/prompts", payload).then(unwrap),
  update: (id: string, payload: PromptPayload) => api.put<Prompt>(`/api/prompts/${id}`, payload).then(unwrap),
  remove: (id: string | number) => api.delete<void>(`/api/prompts/${id}`).then(unwrap),
};

export const categoriesApi = {
  getAll: () => api.get<Category[] | { items: Category[] }>("/api/categories").then(unwrap),
};

export default api;
