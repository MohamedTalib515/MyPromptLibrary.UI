import type { Category } from "../types";

interface SidebarProps {
  categories: Category[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

function Sidebar({ categories, selectedCategory, onSelectCategory }: SidebarProps) {
  return (
    <aside className="glass-panel rounded-3xl border border-white/10 p-4 shadow-soft">
      <div className="mb-5">
        <p className="text-xs uppercase tracking-[0.3em] text-brand-200/70">Categories</p>
        <h2 className="mt-2 text-xl font-semibold text-white">Browse prompts</h2>
      </div>

      <div className="space-y-2">
        <button
          type="button"
          onClick={() => onSelectCategory("")}
          className={`w-full rounded-2xl px-4 py-3 text-left text-sm transition ${
            !selectedCategory
              ? "bg-brand-500/20 text-white ring-1 ring-brand-300/30"
              : "bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white"
          }`}
        >
          All prompts
        </button>

        {categories.map((category) => {
          const value = category.name ?? category.title ?? "";

          return (
            <button
              key={value}
              type="button"
              onClick={() => onSelectCategory(value)}
              className={`w-full rounded-2xl px-4 py-3 text-left text-sm transition ${
                selectedCategory === value
                  ? "bg-brand-500/20 text-white ring-1 ring-brand-300/30"
                  : "bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              {value}
            </button>
          );
        })}
      </div>
    </aside>
  );
}

export default Sidebar;
