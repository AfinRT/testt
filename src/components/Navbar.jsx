import { NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import Button from "./Button";
import Logo from "../assets/logo.png";

const style = ({ isActive }) => {
  const base =
    "px-3 py-2 rounded-lg transition text-sm font-medium flex items-center gap-2";
  return isActive
    ? `${base} bg-blue-50 text-blue-600 font-semibold`
    : `${base} text-gray-600 hover:bg-gray-100 hover:text-gray-900`;
};

const mobileStyle = ({ isActive }) => {
  const base =
    "block px-3 py-2 rounded-lg transition text-sm font-medium w-full text-left";
  return isActive
    ? `${base} bg-blue-50 text-blue-600 font-semibold`
    : `${base} text-gray-600 hover:bg-gray-100 hover:text-gray-900`;
};

function Navbar({ user, onLogout }) {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <img src={Logo} alt="Logo" className="h-7 lg:h-10" />

            <div className="hidden md:flex items-center gap-1">
              <NavLink to="/" className={style}>
                Home
              </NavLink>

              <NavLink to="/products" className={style}>
                Products
              </NavLink>

              {user && (
                <>
                  <NavLink to="/users" className={style}>
                    Users
                  </NavLink>
                  <NavLink to="/data-product" className={style}>
                    Data Products
                  </NavLink>
                </>
              )}

              {user?.role === "admin" && (
                <NavLink to="/admin" className={style}>
                  Admin Dashboard
                </NavLink>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden inline-flex items-center justify-center p-2 rounded-lg text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition"
              aria-label="Toggle menu"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>

            {user ? (
              <div className="hidden md:flex items-center gap-4">
                <Button onClick={onLogout} type="button" variant="danger">
                  Logout
                </Button>
              </div>
            ) : (
              <Button
                type="button"
                onClick={() => navigate("/login")}
                className="hidden md:block"
              >
                Login
              </Button>
            )}
          </div>
        </nav>

        {isMenuOpen && (
          <div className="md:hidden pb-4 border-t border-gray-200">
            <div className="flex flex-col gap-2 pt-4">
              <NavLink
                to="/"
                className={mobileStyle}
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </NavLink>

              <NavLink
                to="/products"
                className={mobileStyle}
                onClick={() => setIsMenuOpen(false)}
              >
                Products
              </NavLink>

              {user && (
                <>
                  <NavLink
                    to="/users"
                    className={mobileStyle}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Users
                  </NavLink>
                  <NavLink
                    to="/data-product"
                    className={mobileStyle}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Data Products
                  </NavLink>
                </>
              )}

              {user?.role === "admin" && (
                <NavLink
                  to="/admin"
                  className={mobileStyle}
                  onClick={() => setIsMenuOpen(false)}
                >
                  Admin Dashboard
                </NavLink>
              )}

              <div className="pt-2 border-t border-gray-200">
                {user ? (
                  <Button
                    onClick={() => {
                      onLogout();
                      setIsMenuOpen(false);
                    }}
                    type="button"
                    variant="danger"
                    className="w-full"
                  >
                    Logout
                  </Button>
                ) : (
                  <Button
                    type="button"
                    onClick={() => {
                      navigate("/login");
                      setIsMenuOpen(false);
                    }}
                    className="w-full"
                  >
                    Login
                  </Button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

export default Navbar;
