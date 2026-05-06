import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ActivityFeed from "../components/ActivityFeed";
import BulkActionModal from "../components/BulkActionModal";
import BulkActionsBar from "../components/BulkActionsBar";
import EmptyState from "../components/EmptyState";
import PromptCard from "../components/PromptCard";
import SearchBar from "../components/SearchBar";
import Sidebar from "../components/Sidebar";
import Spinner from "../components/Spinner";
import { useLogs } from "../context/LogsContext";
import { useToast } from "../context/ToastContext";
import { useAuth } from "../context/AuthContext";
import { categoriesApi, promptsApi } from "../services/api";
import { exportPromptAsImage, exportMultiplePromptsAsImages } from "../services/imageExport";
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
  const { addLog } = useLogs();
  const { user } = useAuth();
  const [prompts, setPrompts] = useState<Prompt[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [filters, setFilters] = useState<DashboardFilters>({ search: "", tag: "", category: "" });
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | number | null>(null);
  const [selectedPrompts, setSelectedPrompts] = useState<Set<string | number>>(new Set());
  const [bulkDeleteModal, setBulkDeleteModal] = useState(false);
  const [bulkTagModal, setBulkTagModal] = useState(false);
  const [bulkDeleteLoading, setBulkDeleteLoading] = useState(false);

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

      addLog("info", "Loaded dashboard prompts", "success", {
        count: promptItems.length,
        filters: nextFilters,
      }, user?.name);
    } catch (error) {
      addLog("error", "Failed to load dashboard prompts", "failed", { error: getErrorMessage(error) }, user?.name);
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
    addLog("info", "Applied search filters", "success", { filters: nextFilters }, user?.name);
    void loadDashboard(nextFilters);
  };

  const handleSelectCategory = (category: string) => {
    const nextFilters = { ...filters, category };
    setFilters(nextFilters);
    addLog("info", "Selected category", "success", { category }, user?.name);
    void loadDashboard(nextFilters);
  };

  const handleDelete = async (id: string | number) => {
    setDeletingId(id);

    try {
      await promptsApi.remove(id);
      setPrompts((current) => current.filter((prompt) => prompt.id !== id));
      addLog("info", "Deleted prompt", "success", { promptId: id }, user?.name);
      toast.success("Prompt deleted.");
    } catch (error) {
      addLog("error", "Failed to delete prompt", "failed", { promptId: id, error: getErrorMessage(error) }, user?.name);
      toast.error(getErrorMessage(error, "Failed to delete prompt."));
    } finally {
      setDeletingId(null);
    }
  };

  const handleBulkDelete = async () => {
    setBulkDeleteLoading(true);
    const ids = Array.from(selectedPrompts);

    try {
      await Promise.all(ids.map((id) => promptsApi.remove(id)));
      setPrompts((current) => current.filter((prompt) => !selectedPrompts.has(prompt.id)));
      setSelectedPrompts(new Set());
      addLog("info", "Bulk deleted prompts", "success", { count: ids.length }, user?.name);
      toast.success(`${ids.length} prompt(s) deleted.`);
      setBulkDeleteModal(false);
    } catch (error) {
      addLog("error", "Bulk delete failed", "failed", { count: ids.length, error: getErrorMessage(error) }, user?.name);
      toast.error(getErrorMessage(error, "Failed to delete selected prompts."));
    } finally {
      setBulkDeleteLoading(false);
    }
  };

  const handleBulkExport = () => {
    const ids = Array.from(selectedPrompts);
    const selectedItems = prompts.filter((p) => selectedPrompts.has(p.id));

    const dataStr = JSON.stringify(selectedItems, null, 2);
    const dataBlob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `prompts-export-${Date.now()}.json`;
    link.click();
    URL.revokeObjectURL(url);

    addLog("info", "Exported prompts", "success", { count: ids.length }, user?.name);
    toast.success(`${ids.length} prompt(s) exported.`);
  };

  const handleSelectPrompt = (id: string | number) => {
    const newSelected = new Set(selectedPrompts);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedPrompts(newSelected);
  };

  const handleCopy = async (content: string) => {
    try {
      await navigator.clipboard.writeText(content);
      addLog("info", "Copied prompt to clipboard", "success", {}, user?.name);
      toast.success("Prompt copied to clipboard.");
    } catch {
      addLog("error", "Clipboard access failed", "failed", {}, user?.name);
      toast.error("Clipboard access failed.");
    }
  };

  const handleExportAsImage = async (prompt: Prompt, format: "png" | "jpg") => {
    try {
      await exportPromptAsImage(prompt, { format });
      addLog("info", "Exported prompt as image", "success", { promptId: prompt.id, format }, user?.name);
      toast.success(`Prompt exported as ${format.toUpperCase()}.`);
    } catch (error) {
      addLog("error", "Failed to export prompt as image", "failed", { error: getErrorMessage(error) }, user?.name);
      toast.error("Failed to export prompt as image.");
    }
  };

  const handleBulkExportAsImages = async (format: "png" | "jpg") => {
    const ids = Array.from(selectedPrompts);
    const selectedItems = prompts.filter((p) => selectedPrompts.has(p.id));

    try {
      await exportMultiplePromptsAsImages(selectedItems, { format });
      addLog("info", "Bulk exported prompts as images", "success", { count: ids.length, format }, user?.name);
      toast.success(`${ids.length} prompt(s) exported as ${format.toUpperCase()}.`);
    } catch (error) {
      addLog("error", "Bulk export as images failed", "failed", { count: ids.length, error: getErrorMessage(error) }, user?.name);
      toast.error("Failed to export prompts as images.");
    }
  };

  return (
    <div className="space-y-6">
      <section className="overflow-hidden rounded-lg border border-gray-200 bg-gradient-to-r from-primary-50 to-blue-50 px-6 py-8 shadow-sm sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wide text-primary-600">Prompt dashboard</p>
            <h1 className="mt-3 text-4xl font-bold text-gray-900">Manage your AI prompts</h1>
            <p className="mt-4 text-sm leading-7 text-gray-700">
              Search by keyword, filter by category or tags, and keep every prompt ready to copy,
              edit, or delete. Data is loaded per authenticated user via the backend API.
            </p>
          </div>

          <Link
            to="/prompts/new"
            className="inline-flex rounded-lg bg-primary-600 px-5 py-3 font-semibold text-white transition hover:bg-primary-700"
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
              <p className="text-sm text-gray-600">Showing prompts for your account</p>
              <p className="text-lg font-semibold text-gray-900">{prompts.length} result(s)</p>
            </div>
            {loading ? <Spinner label="Refreshing prompts..." /> : null}
          </div>

          {loading ? (
            <div className="card-base rounded-lg p-10">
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
                  isSelected={selectedPrompts.has(prompt.id)}
                  onSelect={handleSelectPrompt}
                  onExport={(format) => handleExportAsImage(prompt, format)}
                />
              ))}
            </div>
          )}
        </section>
      </div>

      <ActivityFeed />

      <BulkActionsBar
        selectedCount={selectedPrompts.size}
        onDelete={() => setBulkDeleteModal(true)}
        onTag={() => setBulkTagModal(true)}
        onExport={handleBulkExport}
        onExportImages={handleBulkExportAsImages}
        onClearSelection={() => setSelectedPrompts(new Set())}
      />

      <BulkActionModal
        isOpen={bulkDeleteModal}
        title="Delete Selected Prompts?"
        message={`Are you sure you want to delete ${selectedPrompts.size} prompt(s)? This action cannot be undone.`}
        actionLabel="Delete"
        actionColor="red"
        onConfirm={handleBulkDelete}
        onCancel={() => setBulkDeleteModal(false)}
        isLoading={bulkDeleteLoading}
      />

      <BulkActionModal
        isOpen={bulkTagModal}
        title="Tag Selected Prompts"
        message="This feature is coming soon. You can manually tag prompts when editing them."
        actionLabel="OK"
        actionColor="primary"
        onConfirm={() => setBulkTagModal(false)}
        onCancel={() => setBulkTagModal(false)}
      />
    </div>
  );
}

export default DashboardPage;
