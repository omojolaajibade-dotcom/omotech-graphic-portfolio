
"use client";

type CategoryFilterProps = {
  categories: string[];
  activeCategory: string;
  onCategoryChange: (category: string) => void;
};

export default function CategoryFilter({
  categories,
  activeCategory,
  onCategoryChange,
}: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      <button
        onClick={() => onCategoryChange("All")}
        className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${
          activeCategory === "All"
            ? "bg-blue-950 text-white"
            : "border border-slate-300 bg-white text-slate-700 hover:border-amber-500"
        }`}
      >
        All Projects
      </button>

      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onCategoryChange(category)}
          className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${
            activeCategory === category
              ? "bg-blue-950 text-white"
              : "border border-slate-300 bg-white text-slate-700 hover:border-amber-500"
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
