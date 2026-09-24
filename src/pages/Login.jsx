import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";

function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Handler untuk submit form login
  async function handleSubmit(e) {
    e.preventDefault();

    // Validasi input
    const err = {};
    if (username.trim() === "") err.username = "Username/Email wajib diisi";
    if (password.length < 6) err.password = "Password minimal 6 karakter";
    setError(err);
    if (Object.keys(err).length > 0) return;

    // Proses login
    setLoading(true);
    const pesan = await onLogin(username, password);
    setLoading(false);

    // Jika ada error
    if (pesan) {
      setError({ umum: pesan });
      return;
    }

    // Navigasi ke halaman users jika login berhasil
    navigate("/users");
  }

  // Render halaman login
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-3xl shadow-xl shadow-gray-100 border border-gray-100 p-8 sm:p-10">
          {/* Header login */}
          <div className="text-center mb-8">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-gray-900">
              Selamat Datang
            </h1>
            <p className="text-sm text-gray-500 mt-2">
              Silakan masuk ke akun Anda untuk melanjutkan
            </p>
          </div>

          {/* Pesan error umum */}
          {error.umum && (
            <div className="mb-6 p-3.5 bg-red-50 border border-red-100 rounded-2xl flex items-center gap-3">
              <p className="text-sm text-red-600 font-medium">{error.umum}</p>
            </div>
          )}

          {/* Form login */}
          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            {/* Input username/email */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2">
                Username / Email
              </label>
              <input
                type="text"
                placeholder="Masukkan username Anda"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className={`w-full px-4 py-3 rounded-xl border bg-gray-50/50 text-gray-900 text-sm focus:outline-none focus:ring-2 transition ${
                  error.username
                    ? "border-red-300 focus:ring-red-200 bg-red-50/20"
                    : "border-gray-200 focus:ring-blue-500/20 focus:border-blue-500"
                }`}
              />
              {/* Error username */}
              {error.username && (
                <p className="text-red-500 text-xs mt-1.5 font-medium">
                  {error.username}
                </p>
              )}
            </div>

            {/* Input password */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2">
                Password
              </label>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`w-full px-4 py-3 rounded-xl border bg-gray-50/50 text-gray-900 text-sm focus:outline-none focus:ring-2 transition ${
                  error.password
                    ? "border-red-300 focus:ring-red-200 bg-red-50/20"
                    : "border-gray-200 focus:ring-blue-500/20 focus:border-blue-500"
                }`}
              />
              {/* Error password */}
              {error.password && (
                <p className="text-red-500 text-xs mt-1.5 font-medium">
                  {error.password}
                </p>
              )}
            </div>

            {/* Tombol submit */}
            <Button
              type="submit"
              disabled={loading}
              variant="primary"
              className="mt-2 w-full "
            >
              {loading ? (
                <>
                  <svg
                    className="animate-spin h-5 w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  <span>Memproses...</span>
                </>
              ) : (
                "Masuk"
              )}
            </Button>
          </form>

          {/* Demo credentials */}
          <div className="mt-8 pt-6 border-t border-gray-100 text-center">
            <p className="text-xs text-gray-400 mb-1 font-medium uppercase tracking-wider">
              Akun Demo:
            </p>
            <p className="text-xs text-gray-600 font-mono bg-gray-50 py-2 px-3 rounded-lg border border-gray-100 inline-block">
              <span className="text-blue-600 font-semibold">johnd</span> /{" "}
              <span className="text-blue-600 font-semibold">m38rmF$</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
