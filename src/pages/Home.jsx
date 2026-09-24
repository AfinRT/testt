import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Button from "../components/Button";
import Heading from "../components/heading";
import Categories from "../components/Categories";
import ProductsCard from "../components/ProductsCard";
import Hero from "../components/hero";
import useFetch from "../hooks/useFetch";

// Komponen halaman utama - menampilkan kategori dan produk best seller
function Home() {
  // Hook untuk navigasi pemrograman
  const navigate = useNavigate();
  // Ambil produk dari API
  const { data, loading } = useFetch("/products");
  // State untuk kategori yang dipilih
  const [selectedCategory, setSelectedCategory] = useState("all");

  // Konversi data produk menjadi array
  const products = Array.isArray(data) ? data : data?.products || [];
  // Ambil 5 produk dengan rating tertinggi
  const bestProducts = [...products]
    .sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0))
    .slice(0, 5);

  // Tampilkan loading spinner saat mengambil data
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-blue-600"></div>
          <p className="text-sm font-medium text-gray-500">Memuat data...</p>
        </div>
      </div>
    );
  }

  // Render halaman utama
  return (
    <div>
      {/* Hero section */}
      <Hero />

      {/* Bagian kategori */}
      <div
        className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8"
        id="categories"
      >
        {/* Heading untuk bagian kategori */}
        <Heading
          label="JELAJAH KATEGORI"
          title="Temukan kategori favorit anda"
          description="Ribuan produk digital terkurasi dari kreator terverifikasi, dikategorikan untuk memudahkan pencarian."
          position="mx-auto mb-10 max-w-3xl text-center"
        />

        {/* Komponen kategori */}
        <Categories
          selectedCategory={selectedCategory}
          onSelectCategory={(category) => {
            // Update kategori yang dipilih
            setSelectedCategory(category);
            // Navigasi ke halaman produk dengan filter kategori
            navigate(
              category === "all"
                ? "/products"
                : `/products?category=${encodeURIComponent(category)}`,
            );
          }}
        />
      </div>

      {/* Bagian produk best seller */}
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8" id="best">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          {/* Heading untuk bagian best seller */}
          <Heading
            label="PRODUK BEST SELLER"
            title="Pilihan produk terbaik minggu ini"
            description="Temukan produk digital best seller dengan kualitas premium dan penjualan terbaik."
            position="max-w-3xl text-left mb-0"
          />
          {/* Tombol lihat semua produk */}
          <div className="shrink-0">
            <Button
              type="button"
              variant="secondary"
              onClick={() => navigate("/products")}
            >
              Lihat Semua{" "}
            </Button>
          </div>
        </div>

        {/* Grid kartu produk best seller */}
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-5">
          {/* Looping dan render kartu produk */}
          {bestProducts.map((p) => (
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
      </div>
    </div>
  );
}

export default Home;
