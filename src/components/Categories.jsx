import useFetch from "../hooks/useFetch";
import { Smartphone, Gem, User, Tag } from "lucide-react";

function getCategoryIcon(category) {
  const icons = {
    electronics: <Smartphone size={28} />,
    jewelery: <Gem size={28} />,
    "men's clothing": <User size={28} />,
    "women's clothing": <User size={28} />,
  };

  return icons[category] || <Tag size={28} />;
}

function Categories({
  selectedCategory,
  onSelectCategory,
  variant = "default",
}) {
  const { data, loading } = useFetch("/products/categories");
  const categories = Array.isArray(data) ? data : data?.categories || [];

  if (loading) {
    return (
      <p className="text-center text-gray-500 py-10">Memuat kategori...</p>
    );
  }

  if (variant === "sidebar") {
    return (
      <div className="space-y-2">
        <h3 className="font-bold text-sm text-gray-500 mb-3 md:block">
          Kategori :
        </h3>
        <div className="grid grid-cols-2 gap-2 lg:grid-cols-1 xl:grid-cols-1">
          {" "}
          <button
            type="button"
            onClick={() => onSelectCategory("all")}
            className={`whitespace-nowrap text-left px-3.5 py-2 rounded-lg font-medium transition-colors cursor-pointer text-sm ${
              selectedCategory === "all"
                ? "bg-blue-500 text-white shadow-sm"
                : "bg-gray-50 md:bg-transparent text-gray-700 hover:bg-gray-100 border border-gray-200 md:border-0"
            }`}
          >
            Semua
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => onSelectCategory(cat)}
              className={`whitespace-nowrap text-left px-3.5 py-2 rounded-lg capitalize font-medium transition-colors cursor-pointer text-sm ${
                selectedCategory === cat
                  ? "bg-blue-500 text-white shadow-sm"
                  : "bg-gray-50 md:bg-transparent text-gray-700 hover:bg-gray-100 border border-gray-200 md:border-0"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="px-4 sm:px-20 mb-12">
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => onSelectCategory(cat)}
            className={`bg-slate-900 border rounded-3xl p-6 sm:p-8 shadow-lg hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 text-center sm:text-left capitalize cursor-pointer ${
              selectedCategory === cat
                ? "border-blue-500 ring-2 ring-blue-500"
                : "border-slate-200"
            }`}
          >
            <div className="w-16 h-16 flex justify-center items-center rounded-full bg-blue-50 text-blue-600 text-2xl mb-6 mx-auto sm:mx-0">
              {getCategoryIcon(cat)}
            </div>
            <h3 className="text-base sm:text-xl text-white font-semibold mb-2">
              {cat}
            </h3>
          </button>
        ))}
      </div>
    </div>
  );
}

export default Categories;
