import type { ChangeEvent, FormEvent } from "react";
import { useEffect, useMemo, useState } from "react";
import type { Category, Prompt, PromptPayload } from "../types";
import { formatTags } from "../utils/helpers";

interface PromptFormProps {
  mode?: "create" | "edit";
  initialValues?: Prompt | null;
  categories?: Category[];
  onSubmit: (payload: PromptPayload) => void;
  submitting: boolean;
}

function PromptForm({
  mode = "create",
  initialValues,
  categories = [],
  onSubmit,
  submitting,
}: PromptFormProps) {
  const [formValues, setFormValues] = useState({
    title: initialValues?.title ?? "",
    category: initialValues?.category ?? "",
    tags: formatTags(initialValues?.tags).join(", "),
    content: initialValues?.content ?? "",
  });

  useEffect(() => {
    setFormValues({
      title: initialValues?.title ?? "",
      category: initialValues?.category ?? "",
      tags: formatTags(initialValues?.tags).join(", "),
      content: initialValues?.content ?? "",
    });
  }, [initialValues]);

  const heading = useMemo(
    () => (mode === "edit" ? "Edit prompt" : "Create a new prompt"),
    [mode],
  );

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setFormValues((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit({
      title: formValues.title.trim(),
      category: formValues.category.trim(),
      tags: formatTags(formValues.tags),
      content: formValues.content.trim(),
    });
  };

  return (
    <section className="card-base rounded-lg p-6 sm:p-8">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-wide text-primary-600">Prompt Builder</p>
        <h1 className="mt-2 text-3xl font-bold text-gray-900">{heading}</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-600">
          Capture reusable AI prompts with categories and tags so each signed-in user can organize
          their own library efficiently.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid gap-6 md:grid-cols-2">
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-gray-900">Title</span>
            <input
              required
              name="title"
              value={formValues.title}
              onChange={handleChange}
              placeholder="Email sequence for SaaS launch"
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-gray-900">Category</span>
            <input
              list="category-options"
              name="category"
              value={formValues.category}
              onChange={handleChange}
              placeholder="Marketing"
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
            />
            <datalist id="category-options">
              {categories.map((category) => {
                const value = category.name ?? category.title ?? "";
                return <option key={value} value={value} />;
              })}
            </datalist>
          </label>
        </div>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-gray-900">Tags</span>
          <input
            name="tags"
            value={formValues.tags}
            onChange={handleChange}
            placeholder="launch, conversion, email"
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
          />
          <span className="mt-2 block text-xs text-gray-600">Separate tags with commas.</span>
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-gray-900">Prompt content</span>
          <textarea
            required
            name="content"
            value={formValues.content}
            onChange={handleChange}
            rows={12}
            placeholder="Write the full prompt here..."
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-4 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
          />
        </label>

        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={submitting}
            className="rounded-lg bg-primary-600 px-6 py-3 font-semibold text-white transition hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {submitting ? "Saving..." : mode === "edit" ? "Update prompt" : "Create prompt"}
          </button>
        </div>
      </form>
    </section>
  );
}

export default PromptForm;
