import type { FormEvent } from "react";
import { useEffect, useState } from "react";
import type { Category, PromptQuery } from "../types";

interface SearchBarProps {
  initialSearch?: string;
  initialTag?: string;
  initialCategory?: string;
  categoryOptions?: Category[];
  onSearch: (query: Required<PromptQuery>) => void;
}

function SearchBar({
  initialSearch = "",
  initialTag = "",
  initialCategory = "",
  categoryOptions = [],
  onSearch,
}: SearchBarProps) {
  const [search, setSearch] = useState(initialSearch);
  const [tag, setTag] = useState(initialTag);
  const [category, setCategory] = useState(initialCategory);

  useEffect(() => {
    setCategory(initialCategory);
  }, [initialCategory]);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSearch({ search, tag, category });
  };

  const clearFilters = () => {
    setSearch("");
    setTag("");
    setCategory("");
    onSearch({ search: "", tag: "", category: "" });
  };

  return (
    <form
      onSubmit={submit}
      className="glass-panel rounded-3xl border border-white/10 p-4 shadow-soft sm:p-5"
    >
      <div className="grid gap-3 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)_auto]">
        <label className="block">
          <span className="mb-2 block text-xs uppercase tracking-[0.22em] text-slate-400">Keyword</span>
          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search prompts, titles, or use cases"
            className="w-full rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-brand-400"
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-xs uppercase tracking-[0.22em] text-slate-400">Tag</span>
          <input
            type="text"
            value={tag}
            onChange={(event) => setTag(event.target.value)}
            placeholder="frontend, marketing..."
            className="w-full rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-brand-400"
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-xs uppercase tracking-[0.22em] text-slate-400">Category</span>
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-white outline-none transition focus:border-brand-400"
          >
            <option value="">All categories</option>
            {categoryOptions.map((option) => {
              const value = option.name ?? option.title ?? "";
              return (
                <option key={value} value={value}>
                  {value}
                </option>
              );
            })}
          </select>
        </label>

        <div className="flex items-end gap-2">
          <button
            type="submit"
            className="rounded-2xl bg-brand-500 px-5 py-3 font-medium text-white transition hover:bg-brand-400"
          >
            Search
          </button>
          <button
            type="button"
            onClick={clearFilters}
            className="rounded-2xl border border-white/10 px-5 py-3 font-medium text-slate-300 transition hover:bg-white/5 hover:text-white"
          >
            Reset
          </button>
        </div>
      </div>
    </form>
  );
}

export default SearchBar;
