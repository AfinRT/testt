import { useState } from "react";
import useFetch from "../hooks/useFetch";

function Products() {
  const { data, loading, post, del, put } = useFetch("/products?limit=15");
  const [products, setProducts] = useState([]);
  const [ready, setReady] = useState(false);
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState("");
  const [editId, setEditId] = useState(null);

  // Load data produk sekali saat API response tiba
  if (data && !ready) {
    setProducts(Array.isArray(data) ? data : data.products || []);
    setReady(true);
  }

  // Handler untuk menambah produk baru
  async function handleAdd() {
    // Validasi input
    if (
      !title.trim() ||
      !price.trim() ||
      !description.trim() ||
      !category.trim() ||
      !image.trim()
    ) {
      alert("Semua Data Wajib Di Isi");
      return;
    }

    try {
      // POST produk baru ke API
      const result = await post("/products", {
        title: title,
        price: price,
        description: description,
        category: category,
        image: image,
      });

      // Tambah produk ke state
      setProducts([result, ...products]);
      // Reset form
      resetForm();
    } catch (err) {
      alert("Gagal menambah produk: " + err.message);
    }
  }

  // Reset semua form input ke kosong
  function resetForm() {
    setEditId(null);
    setTitle("");
    setPrice("");
    setDescription("");
    setCategory("");
    setImage("");
  }

  // Handler untuk memulai edit produk
  function startEdit(product) {
    setEditId(product.id);
    setTitle(product.title);
    setPrice(String(product.price));
    setDescription(product.description);
    setCategory(product.category);
    setImage(product.image);
  }

  // Handler untuk update produk
  async function handleUpdate() {
    try {
      // PUT update produk ke API
      const result = await put(`/products/${editId}`, {
        title: title,
        price: price,
        description: description,
        category: category,
        image: image,
      });

      // Update produk di state
      setProducts(
        products.map((product) => (product.id === editId ? result : product)),
      );
      // Reset form
      resetForm();
    } catch (err) {
      alert("Gagal mengupdate produk: " + err.message);
    }
  }

  // Handler untuk menghapus produk
  async function handleDelete(id) {
    // Konfirmasi penghapusan
    const konfirmasi = window.confirm("Apakah Yakin Menghapus Data Ini?");
    if (!konfirmasi) return;

    try {
      // DELETE produk dari API
      await del(`/products/${id}`);
      // Hapus produk dari state
      setProducts(products.filter((product) => product.id !== id));
    } catch (err) {
      alert("Gagal menghapus produk: " + err.message);
    }
  }

  // Tampilkan loading message
  if (loading) {
    return (
      <p className="text-center text-gray-500 py-20">Memuat data produk...</p>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header section */}
        <div className="mb-8">
          <p className="mb-1 text-sm font-semibold tracking-wide text-blue-600">
            PRODUCT MANAGEMENT
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">
            Data Products
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Kelola data produk menggunakan Fake Store API.
          </p>
        </div>

        {/* Form tambah/edit produk */}
        <div className="mb-8 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4 sm:px-6">
            <div>
              <h2 className="font-semibold text-gray-900">
                {editId ? "Edit Produk" : "Tambah Produk Baru"}
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                {editId
                  ? "Perbarui informasi produk."
                  : "Masukkan informasi produk baru."}
              </p>
            </div>
          </div>
          {/* Form input fields */}
          <div className="p-5 sm:p-6">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {/* Input nama produk */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-gray-600">
                  Nama Produk
                </label>
                <input
                  type="text"
                  placeholder="Masukkan nama produk"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-700 outline-none transition focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-100"
                />
              </div>
              {/* Input harga */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-gray-600">
                  Harga
                </label>
                <input
                  type="number"
                  placeholder="Masukkan harga"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-700 outline-none transition focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-100"
                />
              </div>
              {/* Input kategori */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-gray-600">
                  Kategori
                </label>
                <input
                  type="text"
                  placeholder="Masukkan kategori"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-700 outline-none transition focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-100"
                />
              </div>
              {/* Input URL gambar */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-gray-600">
                  URL Gambar
                </label>
                <input
                  type="url"
                  placeholder="https://example.com/image.jpg"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-700 outline-none transition focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-100"
                />
              </div>
              {/* Input deskripsi */}
              <div className="md:col-span-2">
                <label className="mb-1.5 block text-xs font-semibold text-gray-600">
                  Deskripsi Produk
                </label>
                <textarea
                  placeholder="Masukkan deskripsi produk"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={4}
                  className="w-full resize-none rounded-lg border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-700 outline-none transition focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>
            {/* Action buttons */}
            <div className="mt-5 flex flex-wrap gap-3">
              {editId ? (
                <>
                  {/* Tombol simpan perubahan */}
                  <button
                    type="button"
                    onClick={handleUpdate}
                    className="cursor-pointer rounded-lg bg-green-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-green-600"
                  >
                    Simpan Perubahan
                  </button>
                  {/* Tombol batal */}
                  <button
                    type="button"
                    onClick={resetForm}
                    className="cursor-pointer rounded-lg bg-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-300"
                  >
                    Batal
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={handleAdd}
                  className="cursor-pointer rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  + Tambah Produk
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Tabel daftar produk */}
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          {/* Header tabel */}
          <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4 sm:px-6">
            <div>
              <h2 className="font-semibold text-gray-900">Daftar Produk</h2>
            </div>
            {/* Counter produk */}
            <div className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-600">
              {products.length} Produk
            </div>
          </div>
          {/* Tabel */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-5xl text-left">
              {/* Header kolom tabel */}
              <thead className="border-b border-gray-200 bg-gray-50">
                <tr>
                  <th className="w-14 px-4 py-4 text-center text-xs font-bold uppercase tracking-wide text-gray-500">
                    #
                  </th>
                  <th className="px-4 py-4 text-xs font-bold uppercase tracking-wide text-gray-500">
                    Produk
                  </th>
                  <th className="px-4 py-4 text-xs font-bold uppercase tracking-wide text-gray-500">
                    Harga
                  </th>
                  <th className="px-4 py-4 text-xs font-bold uppercase tracking-wide text-gray-500">
                    Kategori
                  </th>
                  <th className="px-4 py-4 text-xs font-bold uppercase tracking-wide text-gray-500">
                    Gambar
                  </th>
                  <th className="px-4 py-4 text-xs font-bold uppercase tracking-wide text-gray-500">
                    Deskripsi
                  </th>
                  <th className="px-4 py-4 text-xs font-bold uppercase tracking-wide text-gray-500">
                    Aksi
                  </th>
                </tr>
              </thead>
              {/* Body tabel */}
              <tbody className="divide-y divide-gray-100">
                {/* Looping data produk */}
                {products.length > 0 ? (
                  products.map((product, index) => (
                    <tr
                      key={product.id}
                      className="group transition hover:bg-blue-50/40"
                    >
                      {/* Nomor urut */}
                      <td className="px-4 py-4 text-center text-sm font-medium text-gray-400">
                        {index + 1}
                      </td>
                      {/* Nama produk */}
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          <div className="min-w-0">
                            <p className="max-w-2xs truncate text-sm font-semibold text-gray-900">
                              {product.title}
                            </p>
                          </div>
                        </div>
                      </td>
                      {/* Harga produk */}
                      <td className="px-4 py-4">
                        <span className="whitespace-nowrap text-sm font-semibold text-gray-700">
                          ${product.price}
                        </span>
                      </td>
                      {/* Kategori produk */}
                      <td className="px-4 py-4">
                        <span className="inline-flex max-w-2xs rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium capitalize text-blue-600">
                          {product.category}
                        </span>
                      </td>
                      {/* Gambar produk */}
                      <td className="px-4 py-4">
                        <div className="flex h-14 w-14 items-center justify-center rounded-lg border border-gray-200 bg-gray-50">
                          <img
                            src={product.image}
                            alt={product.title || "Product Image"}
                            className="h-12 w-12 object-contain"
                          />
                        </div>
                      </td>
                      {/* Deskripsi produk */}
                      <td className="px-4 py-4">
                        <p className="max-w-2xs line-clamp-2 text-sm leading-5 text-gray-600">
                          {product.description}
                        </p>
                      </td>
                      {/* Tombol aksi edit dan hapus */}
                      <td className="px-4 py-4">
                        <div className="flex gap-2 opacity-0 transition group-hover:opacity-100">
                          <button
                            onClick={() => startEdit(product)}
                            className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-blue-700"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(product.id)}
                            className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-red-700"
                          >
                            Hapus
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="px-4 py-16 text-center">
                      <div className="mx-auto max-w-sm">
                        <div className="mb-3 text-4xl">📦</div>
                        <p className="font-semibold text-gray-700">
                          Tidak ada data produk
                        </p>
                        <p className="mt-1 text-sm text-gray-400">
                          Mulai tambahkan produk baru menggunakan form di atas.
                        </p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Products;
