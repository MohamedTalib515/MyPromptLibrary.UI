import type { ReactNode } from "react";

export interface User {
  id?: string;
  name?: string;
  username?: string;
  email: string;
}

export interface Session {
  token: string;
  user: User;
}

export interface AuthResponse {
  token?: string;
  user?: User;
  name?: string;
}

export interface Category {
  id?: string | number;
  name?: string;
  title?: string;
}

export interface Prompt {
  id: string | number;
  title: string;
  content: string;
  description?: string;
  tags?: string[] | string;
  category?: string;
  categoryId?: string | number;
  imageUrl?: string;
  imageUrls?: string[];
  updatedAt?: string;
  createdAt?: string;
}

export interface PromptPayload {
  title: string;
  category: string;
  tags: string[];
  content: string;
}

export interface PromptQuery {
  search?: string;
  tag?: string;
  category?: string;
}

export interface AuthContextValue {
  authLoading: boolean;
  isAuthenticated: boolean;
  session: Session | null;
  user: User | null;
  login: (credentials: { email: string; password: string }) => Promise<Session>;
  register: (payload: {
    name: string;
    email: string;
    password: string;
  }) => Promise<AuthResponse | Session>;
  logout: () => void;
}

export interface ToastItem {
  id: number;
  title: string;
  message: string;
  tone: "info" | "success" | "error";
}

export interface ToastContextValue {
  dismissToast: (id: number) => void;
  showToast: (payload: Omit<ToastItem, "id">) => void;
  success: (message: string, title?: string) => void;
  error: (message: string, title?: string) => void;
  info: (message: string, title?: string) => void;
}

export interface ChildrenProps {
  children: ReactNode;
}
