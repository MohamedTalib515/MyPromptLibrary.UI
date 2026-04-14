import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import PromptForm from "../components/PromptForm";
import Spinner from "../components/Spinner";
import { useLogs } from "../context/LogsContext";
import { useToast } from "../context/ToastContext";
import { useAuth } from "../context/AuthContext";
import { categoriesApi, promptsApi } from "../services/api";
import type { Category, Prompt, PromptPayload } from "../types";
import { getErrorMessage, normalizeCategoryCollection } from "../utils/helpers";

interface PromptEditorPageProps {
  mode: "create" | "edit";
}

function PromptEditorPage({ mode }: PromptEditorPageProps) {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const toast = useToast();
  const { addLog } = useLogs();
  const { user } = useAuth();
  const [categories, setCategories] = useState<Category[]>([]);
  const [prompt, setPrompt] = useState<Prompt | null>(null);
  const [loading, setLoading] = useState(mode === "edit");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadData() {
      try {
        const [categoryData, promptData] = await Promise.all([
          categoriesApi.getAll().catch(() => []),
          mode === "edit" && id ? promptsApi.getById(id) : Promise.resolve(null),
        ]);

        if (!active) {
          return;
        }

        setCategories(normalizeCategoryCollection(categoryData));
        setPrompt(promptData);
        addLog("info", `Loaded ${mode} prompt editor`, "success", { mode }, user?.name);
      } catch (error) {
        addLog("error", `Failed to load ${mode} prompt editor`, "failed", { error: getErrorMessage(error) }, user?.name);
        toast.error(getErrorMessage(error, "Failed to load prompt data."));
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void loadData();

    return () => {
      active = false;
    };
  }, [id, mode, toast, addLog, user?.name]);

  const handleSubmit = async (payload: PromptPayload) => {
    setSubmitting(true);

    try {
      if (mode === "edit" && id) {
        await promptsApi.update(id, payload);
        addLog("info", "Updated prompt", "success", { promptId: id, title: payload.title }, user?.name);
        toast.success("Prompt updated successfully.");
      } else {
        await promptsApi.create(payload);
        addLog("info", "Created new prompt", "success", { title: payload.title }, user?.name);
        toast.success("Prompt created successfully.");
      }

      navigate("/dashboard");
    } catch (error) {
      addLog("error", `Failed to ${mode} prompt`, "failed", { error: getErrorMessage(error) }, user?.name);
      toast.error(getErrorMessage(error, "Failed to save prompt."));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-primary-600">Editor</p>
          <h1 className="mt-2 text-3xl font-bold text-gray-900">
            {mode === "edit" ? "Update prompt" : "Create prompt"}
          </h1>
        </div>
        <Link
          to="/dashboard"
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
        >
          Back to dashboard
        </Link>
      </div>

      {loading ? (
        <div className="card-base rounded-lg p-10">
          <Spinner label="Loading prompt..." />
        </div>
      ) : (
        <PromptForm
          mode={mode}
          initialValues={prompt}
          categories={categories}
          onSubmit={handleSubmit}
          submitting={submitting}
        />
      )}
    </div>
  );
}

export default PromptEditorPage;
