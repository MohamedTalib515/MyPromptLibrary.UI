import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import PromptForm from "../components/PromptForm";
import Spinner from "../components/Spinner";
import { useToast } from "../context/ToastContext";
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
      } catch (error) {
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
  }, [id, mode, toast]);

  const handleSubmit = async (payload: PromptPayload) => {
    setSubmitting(true);

    try {
      if (mode === "edit" && id) {
        await promptsApi.update(id, payload);
        toast.success("Prompt updated successfully.");
      } else {
        await promptsApi.create(payload);
        toast.success("Prompt created successfully.");
      }

      navigate("/dashboard");
    } catch (error) {
      toast.error(getErrorMessage(error, "Failed to save prompt."));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-brand-200/80">Editor</p>
          <h1 className="mt-2 text-3xl font-semibold text-white">
            {mode === "edit" ? "Update prompt" : "Create prompt"}
          </h1>
        </div>
        <Link
          to="/dashboard"
          className="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-300 transition hover:bg-white/5 hover:text-white"
        >
          Back to dashboard
        </Link>
      </div>

      {loading ? (
        <div className="glass-panel rounded-3xl border border-white/10 p-10 shadow-soft">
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
