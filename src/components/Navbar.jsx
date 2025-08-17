import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ShoppingCart, Heart, Menu, X, User } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { useCart } from "../components/page/contexts/CartContext";
import { useAuth } from "../components/page/contexts/AuthContext";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState("home"); // Track current page

  const navigate = useNavigate();
  const location = useLocation(); // React Router location
  const { cart } = useCart();
  const { user } = useAuth();
  const isAuthenticated = !!user;

  const navLinks = ["Home", "Products", "Contact"];

  // Update current page when route changes
  useEffect(() => {
    const path = location.pathname.replace("/", "") || "home";
    setCurrentPage(path.toLowerCase());
  }, [location.pathname]);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="w-full fixed top-0 left-0 z-50 bg-zinc-950/80 backdrop-blur-xl border-b border-zinc-800/50 shadow-lg"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          whileHover={{ scale: 1.05 }}
          className="text-3xl font-extrabold tracking-wide cursor-pointer bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent"
          onClick={() => navigate("/")}
        >
          PRINCEVERSE <span className="text-zinc-300">🛒</span>
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link, index) => {
            const linkPath = link.toLowerCase();
            const isActive = currentPage === linkPath;

            return (
              <motion.button
                key={index}
                whileHover={{ scale: 1.1 }}
                className={`relative group font-medium transition ${
                  isActive
                    ? "text-cyan-400 after:w-full"
                    : "text-zinc-300 after:w-0"
                }`}
                onClick={() => navigate(`/${linkPath}`)}
              >
                {link}
                <span
                  className={`absolute left-0 -bottom-1 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-300 ${
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </motion.button>
            );
          })}

          {/* Wishlist Icon */}
          <div
            onClick={() => navigate("/wishlist")}
            className="relative cursor-pointer p-2 rounded-full bg-gradient-to-br from-pink-500/20 via-pink-600/20 to-pink-700/20 border border-pink-500/30 hover:scale-110 transition-transform duration-300"
          >
            <Heart className="text-pink-500" />
          </div>

          {/* Cart Icon */}
          <div
            className="relative cursor-pointer p-2 rounded-full bg-gradient-to-br from-cyan-500/20 via-blue-500/20 to-purple-500/20 border border-cyan-500/20 hover:scale-110 transition-transform duration-300"
            onClick={() => navigate("/cart")}
          >
            <ShoppingCart className="text-white" />
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-gradient-to-br from-cyan-400 to-blue-500 text-black text-xs font-bold px-1.5 py-0.5 rounded-full">
                {cart.length}
              </span>
            )}
          </div>

          {/* Profile */}
          {isAuthenticated && (
            <div
              onClick={() => navigate("/profile")}
              className="cursor-pointer p-2 rounded-full bg-gradient-to-br from-green-500/20 via-emerald-500/20 to-teal-500/20 border border-green-500/20 hover:scale-110 transition-transform duration-300"
            >
              <User className="text-green-400" />
            </div>
          )}
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden">
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 rounded-full bg-gradient-to-br from-cyan-500/20 via-blue-500/20 to-purple-500/20 border border-cyan-500/20"
          >
            {mobileOpen ? <X className="text-white" /> : <Menu className="text-white" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <motion.div
          initial={{ height: 0 }}
          animate={{ height: "auto" }}
          transition={{ duration: 0.4 }}
          className="md:hidden bg-zinc-900/90 backdrop-blur-md border-t border-zinc-800 text-center text-zinc-200 py-4 space-y-4"
        >
          {navLinks.map((link, index) => (
            <button
              key={index}
              className={`block w-full py-2 transition ${
                currentPage === link.toLowerCase() ? "text-cyan-400" : "hover:text-cyan-400"
              }`}
              onClick={() => {
                navigate(`/${link.toLowerCase()}`);
                setMobileOpen(false);
              }}
            >
              {link}
            </button>
          ))}

          <button
            className="block w-full py-2 hover:text-pink-400 text-pink-500 font-semibold"
            onClick={() => {
              navigate("/wishlist");
              setMobileOpen(false);
            }}
          >
            Wishlist
          </button>

          <button
            className="block w-full py-2 hover:text-cyan-400 text-cyan-500 font-semibold"
            onClick={() => {
              navigate("/cart");
              setMobileOpen(false);
            }}
          >
            Cart ({cart.length})
          </button>

          {isAuthenticated && (
            <button
              className="block w-full py-2 hover:text-green-400 text-green-500 font-semibold"
              onClick={() => {
                navigate("/profile");
                setMobileOpen(false);
              }}
            >
              Profile
            </button>
          )}
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
