import { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import ProductsCard from "../components/ProductsCard";
import Categories from "../components/Categories";

// Jumlah produk yang ditampilkan per halaman
const ITEMS_PER_PAGE = 8;

// Komponen halaman produk - menampilkan daftar produk dengan filter dan paginasi
function Products() {
  const location = useLocation();
  const navigate = useNavigate();
  const { data, loading } = useFetch("/products");
  const [products, setProducts] = useState([]);
  const [ready, setReady] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState(() => {
    return new URLSearchParams(location.search).get("category") || "all";
  });

  // Tangani pemilihan kategori - memperbarui URL dan mengatur ulang paginasi
  function selectCategory(category) {
    setSelectedCategory(category);
    // Atur ulang ke halaman pertama saat kategori berubah
    setCurrentPage(1);
    // Perbarui URL dengan parameter kategori baru
    navigate(
      category === "all"
        ? "/products"
        : `/products?category=${encodeURIComponent(category)}`,
    );
  }

  // Muat data produk sekali saat respons API tiba
  if (data && !ready) {
    // Tangani respons array dan objek dari API
    setProducts(Array.isArray(data) ? data : data.products || []);
    setReady(true);
  }

  // Tampilkan pesan loading saat mengambil data
  if (loading) {
    return <p className="text-center text-gray-500 py-20">Memuat data ...</p>;
  }

  // Filter produk berdasarkan kategori yang dipilih
  const filteredProducts = products.filter(
    (product) =>
      selectedCategory === "all" || product.category === selectedCategory,
  );

  // Hitung total halaman berdasarkan produk yang difilter
  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  // Dapatkan produk untuk halaman saat ini
  const visibleProducts = filteredProducts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  // Render halaman produk dengan sidebar dan konten utama
  return (
    <div className="px-4 sm:px-6 lg:px-20 py-6">
      <div className="flex flex-col md:flex-row gap-6 lg:gap-8 items-start">
        {/* Sidebar - Filter kategori */}
        <div className="w-full md:w-64 bg-white p-4 border border-gray-200 rounded-xl shrink-0">
          <Categories
            selectedCategory={selectedCategory}
            onSelectCategory={selectCategory}
            variant="sidebar"
          />
        </div>

        {/* Konten utama - Grid produk */}
        <div className="w-full flex-1">
          {/* Grid kartu produk */}
          <div className="grid grid-cols-2 sm:grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-4">
            {/* Looping produk yang terlihat dan render kartu */}
            {visibleProducts.map((p) => (
              <Link
                key={p.id}
                to={`/detailproducts/${p.id}`}
                className="group block transition transform hover:-translate-y-1"
              >
                <ProductsCard
                  title={p.title}
                  price={p.price}
                  image={p.image}
                  alt={p.title}
                  rating={p.rating?.rate}
                  count={p.rating?.count}
                />
              </Link>
            ))}
          </div>

          {/* Kontrol paginasi - hanya tampilkan jika ada beberapa halaman */}
          {totalPages > 1 && (
            <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
              {/* Tombol halaman sebelumnya */}
              <button
                type="button"
                onClick={() => setCurrentPage((page) => page - 1)}
                disabled={currentPage === 1}
                className="rounded-lg border border-gray-200 bg-white px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Sebelumnya
              </button>

              {/* Tombol nomor halaman */}
              {Array.from({ length: totalPages }, (_, index) => index + 1).map(
                (page) => (
                  <button
                    key={page}
                    type="button"
                    onClick={() => setCurrentPage(page)}
                    className={`h-9 w-9 sm:h-10 sm:w-10 rounded-lg text-xs sm:text-sm font-semibold transition ${
                      currentPage === page
                        ? "bg-blue-600 text-white"
                        : "border border-gray-200 bg-white text-gray-700 hover:bg-gray-150"
                    }`}
                  >
                    {page}
                  </button>
                ),
              )}

              {/* Tombol halaman berikutnya */}
              <button
                type="button"
                onClick={() => setCurrentPage((page) => page + 1)}
                disabled={currentPage === totalPages}
                className="rounded-lg border border-gray-200 bg-white px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Berikutnya
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Products;
