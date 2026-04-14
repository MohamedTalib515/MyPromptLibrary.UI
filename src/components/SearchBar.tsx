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
      className="card-base rounded-lg p-5"
    >
      <div className="grid gap-4 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)_auto]">
        <label className="block">
          <span className="mb-2 block text-xs font-semibold uppercase tracking-wide text-gray-600">Keyword</span>
          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search prompts, titles, or use cases"
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-xs font-semibold uppercase tracking-wide text-gray-600">Tag</span>
          <input
            type="text"
            value={tag}
            onChange={(event) => setTag(event.target.value)}
            placeholder="frontend, marketing..."
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-xs font-semibold uppercase tracking-wide text-gray-600">Category</span>
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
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
            className="rounded-lg bg-primary-600 px-5 py-3 font-semibold text-white transition hover:bg-primary-700"
          >
            Search
          </button>
          <button
            type="button"
            onClick={clearFilters}
            className="rounded-lg border border-gray-300 px-5 py-3 font-semibold text-gray-700 transition hover:bg-gray-50"
          >
            Reset
          </button>
        </div>
      </div>
    </form>
  );
}

export default SearchBar;
