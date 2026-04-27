import { categories } from "../data/products";

export default function CategoryBar({ activeCategory, onCategoryChange }) {
  return (
    <section className="py-6 bg-white border-b border-saffron-100">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onCategoryChange(cat.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all shrink-0 ${
                activeCategory === cat.id
                  ? "bg-gradient-to-r from-saffron-500 to-saffron-600 text-white shadow-lg shadow-saffron-200"
                  : "bg-saffron-50 text-gray-700 hover:bg-saffron-100 border border-saffron-200"
              }`}
            >
              <span className="text-base">{cat.icon}</span>
              <span>{cat.name}</span>
              <span
                className={`text-xs px-1.5 py-0.5 rounded-full ${
                  activeCategory === cat.id
                    ? "bg-white/20 text-white"
                    : "bg-saffron-200/50 text-saffron-700"
                }`}
              >
                {cat.count}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
