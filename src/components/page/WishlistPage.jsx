import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Trash2, ShoppingCart } from "lucide-react";
import { useWishlist } from "../page/contexts/Wishlist";
import { useCart } from "../page/contexts/CartContext";

const formatUSD = (price) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price);

export default function WishlistPage() {
  const { wishlist, dispatch: wishlistDispatch } = useWishlist();
  const { dispatch: cartDispatch } = useCart();

  const removeFromWishlist = (product) => {
    wishlistDispatch({ type: "REMOVE_FROM_WISHLIST", payload: product });
  };

  const addToCart = (product) => {
    if (product.stock > 0) {
      cartDispatch({ type: "ADD_TO_CART", payload: product });
    }
  };

  if (wishlist.length === 0) {
    return (
      <section className="py-16 px-6 text-center text-zinc-300">
        <h1 className="text-3xl font-bold mb-4 text-white">Your Wishlist</h1>
        <p className="mb-6">No items in your wishlist yet.</p>
        <Link
          to="/"
          className="px-6 py-3 bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-700 rounded-lg text-white font-semibold hover:from-cyan-600 hover:via-blue-700 hover:to-purple-800"
        >
          Continue Shopping
        </Link>
      </section>
    );
  }

  return (
    <section className="py-16 px-6 max-w-7xl mx-auto text-white">
      <h1 className="text-4xl font-extrabold mb-10 bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 bg-clip-text text-transparent">
        Your Wishlist
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {wishlist.map((product) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 rounded-xl p-4 shadow-lg border border-zinc-700 hover:shadow-pink-500/50 transition-shadow"
          >
            <Link to={`/product/${product.id}`} className="block group">
              <img
                src={product.image}
                alt={product.name}
                className="rounded-lg w-full h-48 object-cover mb-3 group-hover:scale-105 transition-transform"
              />
              <h4 className="text-lg font-semibold truncate">{product.name}</h4>
              <p className="text-pink-400 font-bold">
                {formatUSD(product.price)}
              </p>
            </Link>

            <div className="flex items-center justify-between mt-4 gap-3">
              <button
                onClick={() => addToCart(product)}
                disabled={product.stock <= 0}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition text-white ${
                  product.stock > 0
                    ? "bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-700 hover:from-cyan-600 hover:via-blue-700 hover:to-purple-800"
                    : "bg-zinc-700 cursor-not-allowed"
                }`}
              >
                <ShoppingCart size={18} />
                Add
              </button>

              <button
                onClick={() => removeFromWishlist(product)}
                className="p-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 transition"
                aria-label="Remove from wishlist"
              >
                <Trash2 size={18} className="text-red-400" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
