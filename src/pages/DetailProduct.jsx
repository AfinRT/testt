import { useParams, useNavigate } from "react-router-dom";
import { Star, Wallet, ShoppingCart } from "lucide-react";
import Button from "../components/Button";
import useFetch from "../hooks/useFetch";

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: product, loading } = useFetch(`/products/${id}`);

  // Tampilkan loading saat mengambil data
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-center text-gray-500 text-lg">
          Memuat detail produk...
        </p>
      </div>
    );
  }

  // Tampilkan pesan jika produk tidak ditemukan
  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-center text-gray-500 text-lg">
          Produk tidak ditemukan.
        </p>
      </div>
    );
  }

  // Render detail produk
  return (
    <div className="p-1 bg-white">
      <main className="mx-4 my-6 sm:mx-7 lg:mx-20 xl:mx-30 xl:my-10">
        {/* Tombol kembali */}
        <div className="mb-5">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm transition hover:bg-gray-100"
          >
            <span>←</span>
            Kembali
          </button>
        </div>

        {/* Bagian detail produk */}
        <section className="rounded-2xl border border-gray-300 bg-white p-4 shadow-xl sm:p-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-10">
            {/* Gambar produk */}
            <div className="flex items-center justify-center">
              <img
                src={product.image}
                alt={product.title}
                className="h-[300px] w-full max-w-lg rounded-2xl border border-gray-200 bg-white object-contain p-5 sm:h-[380px] lg:h-[450px]"
              />
            </div>

            {/* Informasi produk */}
            <div className="flex flex-col justify-between">
              <div>
                {/* Badge kategori */}
                <span className="mb-3 inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-blue-600">
                  {product.category}
                </span>

                {/* Judul produk */}
                <h2 className="text-2xl font-semibold capitalize text-gray-900 sm:text-3xl lg:text-4xl">
                  {product.title}
                </h2>

                {/* Rating dan jumlah penjualan */}
                <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-gray-600">
                  <div className="flex items-center gap-1 pr-3">
                    <Star
                      size={18}
                      className="text-yellow-400 fill-yellow-400"
                    />
                    <span className="font-semibold text-gray-800">
                      {product.rating?.rate ?? 0}
                    </span>
                  </div>
                  <span className="border-l border-gray-300 pl-3">
                    {product.rating?.count ?? 0} Terjual
                  </span>
                  <span className="border-l border-gray-300 pl-3">
                    {product.rating?.count ?? 0} Ulasan
                  </span>
                </div>
              </div>

              {/* Harga dan deskripsi */}
              <div className="mt-6">
                {/* Harga produk */}
                <p className="rounded-xl bg-gray-50 p-4 text-2xl font-semibold text-red-700 sm:text-3xl xl:text-4xl">
                  $ {product.price}
                </p>

                {/* Deskripsi produk */}
                <div className="mt-4 rounded-xl border border-gray-200 bg-gray-50 p-4">
                  <p className="text-sm leading-7 text-gray-700 capitalize sm:text-base">
                    {product.description}
                  </p>
                </div>
              </div>

              {/* Tombol aksi */}
              <div className="mt-6 flex flex-col gap-3 lg:flex-row">
                {/* Tombol bayar */}
                <Button
                  type="button"
                  className="flex-1 whitespace-nowrap px-5 py-3 text-sm font-medium flex items-center justify-center gap-2"
                >
                  <Wallet size={18} />
                  Bayar Sekarang
                </Button>

                {/* Tombol keranjang */}
                <Button
                  type="button"
                  variant="secondary"
                  className="flex-1 whitespace-nowrap bg-gray-200 px-5 py-3 text-sm font-medium hover:bg-gray-100 flex items-center justify-center gap-2"
                >
                  <ShoppingCart size={18} />
                  Masukkan ke Keranjang
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default ProductDetail;
