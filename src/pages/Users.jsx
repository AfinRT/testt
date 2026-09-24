import { useState } from "react";
import useFetch from "../hooks/useFetch";

function Users() {
  const { data, loading } = useFetch("/users");
  const [users, setUsers] = useState([]);
  const [ready, setReady] = useState(false);

  // Load data user sekali saat API response tiba
  if (data && !ready) {
    setUsers(Array.isArray(data) ? data : data.users || []);
    setReady(true);
  }

  // Tampilkan loading spinner saat mengambil data
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-blue-600"></div>
          <p className="text-sm font-medium text-gray-500">
            Memuat data user...
          </p>
        </div>
      </div>
    );
  }

  // Render halaman daftar user
  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Header section */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-1 text-sm font-semibold text-blue-600">
              USER MANAGEMENT
            </p>

            <h1 className="text-3xl font-bold tracking-tight text-gray-900">
              Data Users
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Daftar pengguna yang diperoleh dari Fake Store API.
            </p>
          </div>
        </div>

        {/* Tabel pengguna */}
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          {/* Header tabel */}
          <div className="border-b border-gray-200 px-5 py-4 sm:px-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-semibold text-gray-900">Daftar Pengguna</h2>
              </div>

              {/* Counter user */}
              <div className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-600">
                {users.length} Users
              </div>
            </div>
          </div>

          {/* Tabel */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-3xl text-left">
              {/* Header kolom tabel */}
              <thead className="border-b border-gray-200 bg-gray-50">
                <tr>
                  <th className="w-16 px-5 py-4 text-center text-xs font-bold uppercase tracking-wide text-gray-500">
                    #
                  </th>

                  <th className="px-5 py-4 text-xs font-bold uppercase tracking-wide text-gray-500">
                    Name
                  </th>

                  <th className="px-5 py-4 text-xs font-bold uppercase tracking-wide text-gray-500">
                    Email
                  </th>

                  <th className="px-5 py-4 text-xs font-bold uppercase tracking-wide text-gray-500">
                    Phone
                  </th>
                </tr>
              </thead>

              {/* Body tabel */}
              <tbody className="divide-y divide-gray-100">
                {users.length > 0 ? (
                  // Looping data user
                  users.map((u, index) => {
                    // Parse nama lengkap dari firstname dan lastname
                    const firstName = u.name?.firstname || "";
                    const lastName = u.name?.lastname || "";
                    const fullName = `${firstName} ${lastName}`.trim();

                    // Ambil initial dari nama untuk avatar
                    const initial =
                      firstName.charAt(0).toUpperCase() ||
                      lastName.charAt(0).toUpperCase() ||
                      "U";

                    return (
                      <tr
                        key={u.id}
                        className="group transition hover:bg-blue-50/40"
                      >
                        {/* Nomor urut */}
                        <td className="px-5 py-4 text-center text-sm font-medium text-gray-400">
                          {index + 1}
                        </td>

                        {/* Nama dan username */}
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            {/* Avatar dengan initial */}
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold uppercase text-blue-600">
                              {initial}
                            </div>

                            <div className="min-w-0">
                              {/* Nama lengkap */}
                              <p className="truncate text-sm font-semibold capitalize text-gray-900">
                                {fullName || "Tidak ada nama"}
                              </p>

                              {/* Username */}
                              {u.username && (
                                <p className="mt-0.5 text-xs text-gray-400">
                                  @{u.username}
                                </p>
                              )}
                            </div>
                          </div>
                        </td>

                        {/* Email */}
                        <td className="px-5 py-4">
                          <a
                            href={`mailto:${u.email}`}
                            className="text-sm text-gray-600 transition hover:text-blue-600"
                          >
                            {u.email}
                          </a>
                        </td>

                        {/* Nomor telepon */}
                        <td className="px-5 py-4">
                          <a
                            href={`tel:${u.phone}`}
                            className="text-sm text-gray-600 transition hover:text-blue-600"
                          >
                            {u.phone}
                          </a>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  // Tampilkan jika tidak ada data user
                  <tr>
                    <td colSpan="4" className="px-5 py-16 text-center">
                      <div className="mx-auto max-w-sm">
                        <div className="mb-3 text-4xl">👤</div>
                        <p className="font-semibold text-gray-700">
                          Tidak ada data user
                        </p>
                        <p className="mt-1 text-sm text-gray-400">
                          Belum ada pengguna yang tersedia dari API.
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

export default Users;
