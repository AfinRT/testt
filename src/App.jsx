import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import RoleRoute from "./components/RoleRoute";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Users from "./pages/Users";
import Products from "./pages/Products";
import DetailProduct from "./pages/DetailProduct";
import DataProducts from "./pages/DataProduct";
import useFetch from "./hooks/useFetch";
import Footer from "./components/footer";

// "database" dummy — di aplikasi nyata ini dari server
function App() {
  // null = belum login; { username, role } = sudah login
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });

  const { post } = useFetch();

  // Kembalikan pesan error, atau null jika sukses
  async function login(username, password) {
    try {
      const data = await post("/auth/login", { username, password });

      if (data.massage) {
        return data.massage;
      }

      const userData = {
        username: data.username || username,
        role: data.role,
        token: data.accessToken,
      };

      setUser(userData);
      localStorage.setItem("user", JSON.stringify(userData));
      return null;
    } catch {
      return "Gagal Terhubung ke Server";
    }
  }

  function logout() {
    setUser(null);
    localStorage.removeItem("user");
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100">
      <Navbar user={user} onLogout={logout} />

      <div className="py-10 px-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login onLogin={login} />} />
          <Route path="/products" element={<Products />} />
          <Route path="/detailproducts/:id" element={<DetailProduct />} />

          <Route
            path="/users"
            element={
              <ProtectedRoute>
                <Users />
              </ProtectedRoute>
            }
          />

          <Route
            path="/data-product"
            element={
              <ProtectedRoute>
                <DataProducts user={user} />
              </ProtectedRoute>
            }
          />
          {/* Butuh login DAN role admin (berlapis) */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <RoleRoute role={user?.role} izin="admin"></RoleRoute>
              </ProtectedRoute>
            }
          />

          <Route
            path="*"
            element={
              <h1 className="text-center text-2xl font-bold text-gray-800 py-20">
                404 — Halaman tidak ditemukan
              </h1>
            }
          />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default App;
