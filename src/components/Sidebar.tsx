import type { Category } from "../types";

interface SidebarProps {
  categories: Category[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

function Sidebar({ categories, selectedCategory, onSelectCategory }: SidebarProps) {
  return (
    <aside className="card-base h-fit rounded-lg p-5">
      <div className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-gray-600">Navigation</p>
        <h2 className="mt-2 text-lg font-bold text-gray-900">Categories</h2>
      </div>

      <div className="space-y-1">
        <button
          type="button"
          onClick={() => onSelectCategory("")}
          className={`w-full rounded-lg px-4 py-3 text-left text-sm font-medium transition ${
            !selectedCategory
              ? "bg-primary-50 text-primary-700"
              : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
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
              className={`w-full rounded-lg px-4 py-3 text-left text-sm font-medium transition ${
                selectedCategory === value
                  ? "bg-primary-50 text-primary-700"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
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
