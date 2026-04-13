import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import EmptyState from "../components/EmptyState";
import PromptCard from "../components/PromptCard";
import SearchBar from "../components/SearchBar";
import Sidebar from "../components/Sidebar";
import Spinner from "../components/Spinner";
import { useToast } from "../context/ToastContext";
import { categoriesApi, promptsApi } from "../services/api";
import type { Category, Prompt } from "../types";
import {
  formatTags,
  getErrorMessage,
  normalizeCategoryCollection,
  normalizePromptCollection,
} from "../utils/helpers";

type DashboardFilters = {
  search: string;
  tag: string;
  category: string;
};

function DashboardPage() {
  const toast = useToast();
  const [prompts, setPrompts] = useState<Prompt[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [filters, setFilters] = useState<DashboardFilters>({ search: "", tag: "", category: "" });
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | number | null>(null);

  const loadDashboard = async (nextFilters: DashboardFilters = filters) => {
    setLoading(true);

    try {
      const [promptsData, categoriesData] = await Promise.all([
        promptsApi.getAll({
          ...(nextFilters.search ? { search: nextFilters.search } : {}),
          ...(nextFilters.tag ? { tag: nextFilters.tag } : {}),
          ...(nextFilters.category ? { category: nextFilters.category } : {}),
        }),
        categoriesApi.getAll().catch(() => []),
      ]);

      const promptItems = normalizePromptCollection(promptsData).map((prompt) => ({
        ...prompt,
        tags: formatTags(prompt.tags),
      }));

      setPrompts(promptItems);
      setCategories(normalizeCategoryCollection(categoriesData));
    } catch (error) {
      toast.error(getErrorMessage(error, "Failed to load prompts."));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadDashboard();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleFilterSearch = (nextFilters: DashboardFilters) => {
    setFilters(nextFilters);
    void loadDashboard(nextFilters);
  };

  const handleSelectCategory = (category: string) => {
    const nextFilters = { ...filters, category };
    setFilters(nextFilters);
    void loadDashboard(nextFilters);
  };

  const handleDelete = async (id: string | number) => {
    setDeletingId(id);

    try {
      await promptsApi.remove(id);
      setPrompts((current) => current.filter((prompt) => prompt.id !== id));
      toast.success("Prompt deleted.");
    } catch (error) {
      toast.error(getErrorMessage(error, "Failed to delete prompt."));
    } finally {
      setDeletingId(null);
    }
  };

  const handleCopy = async (content: string) => {
    try {
      await navigator.clipboard.writeText(content);
      toast.success("Prompt copied to clipboard.");
    } catch {
      toast.error("Clipboard access failed.");
    }
  };

  return (
    <div className="space-y-6">
      <section className="overflow-hidden rounded-[2rem] border border-white/10 bg-hero-grid px-6 py-8 shadow-soft sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.35em] text-brand-200/80">Prompt dashboard</p>
            <h1 className="mt-3 text-4xl font-semibold text-white">Manage your AI prompts with clarity</h1>
            <p className="mt-4 text-sm leading-7 text-slate-300">
              Search by keyword, filter by category or tags, and keep every prompt ready to copy,
              edit, or delete. Data is loaded per authenticated user via the backend API.
            </p>
          </div>

          <Link
            to="/prompts/new"
            className="inline-flex rounded-2xl bg-white px-5 py-3 font-medium text-slate-950 transition hover:bg-slate-100"
          >
            Create Prompt
          </Link>
        </div>
      </section>

      <SearchBar
        initialSearch={filters.search}
        initialTag={filters.tag}
        initialCategory={filters.category}
        categoryOptions={categories}
        onSearch={handleFilterSearch}
      />

      <div className="grid gap-6 xl:grid-cols-[280px_minmax(0,1fr)]">
        <Sidebar
          categories={categories}
          selectedCategory={filters.category}
          onSelectCategory={handleSelectCategory}
        />

        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400">Showing prompts for your account</p>
              <p className="text-lg font-semibold text-white">{prompts.length} result(s)</p>
            </div>
            {loading ? <Spinner label="Refreshing prompts..." /> : null}
          </div>

          {loading ? (
            <div className="glass-panel rounded-3xl border border-white/10 p-10 shadow-soft">
              <Spinner label="Loading your prompts..." />
            </div>
          ) : prompts.length === 0 ? (
            <EmptyState />
          ) : (
            <div className="grid gap-5 md:grid-cols-2 2xl:grid-cols-3">
              {prompts.map((prompt) => (
                <PromptCard
                  key={prompt.id}
                  prompt={prompt}
                  onCopy={handleCopy}
                  onDelete={handleDelete}
                  deletingId={deletingId}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default DashboardPage;
