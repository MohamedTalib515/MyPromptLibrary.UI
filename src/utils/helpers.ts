import type { Category, Prompt } from "../types";

export function getErrorMessage(error: unknown, fallback = "Something went wrong.") {
  return error instanceof Error ? error.message : fallback;
}

export function normalizePromptCollection(
  payload: Prompt[] | { items?: Prompt[]; data?: Prompt[] } | null | undefined,
) {
  if (Array.isArray(payload)) {
    return payload;
  }

  if (Array.isArray(payload?.items)) {
    return payload.items;
  }

  if (Array.isArray(payload?.data)) {
    return payload.data;
  }

  return [];
}

export function normalizeCategoryCollection(
  payload: Category[] | { items?: Category[] } | null | undefined,
) {
  if (Array.isArray(payload)) {
    return payload;
  }

  if (Array.isArray(payload?.items)) {
    return payload.items;
  }

  return [];
}

export function formatTags(tags?: string[] | string | null) {
  if (!tags) {
    return [];
  }

  if (Array.isArray(tags)) {
    return tags.filter(Boolean);
  }

  return String(tags)
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);
}

export function clipText(value: string, max = 160) {
  if (!value) {
    return "";
  }

  return value.length <= max ? value : `${value.slice(0, max).trim()}...`;
}
