import React from "react";
import { useCart } from "../page/contexts/CartContext";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom"; // ✅ import

// Format price in USD
const formatUSD = (value) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);

export default function CartPage() {
  const { cart, dispatch } = useCart();
  const navigate = useNavigate(); // ✅ create navigate function

  const handleRemove = (id) => {
    dispatch({ type: "REMOVE_FROM_CART", payload: id });
  };

  const handleQuantity = (id, type) => {
    dispatch({
      type: type === "increment" ? "INCREMENT_QTY" : "DECREMENT_QTY",
      payload: id,
    });
  };

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const shipping = subtotal > 0 ? 15 : 0;
  const total = subtotal + shipping;
  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-zinc-950 via-zinc-900 to-black text-white">
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-extrabold text-center mb-10 tracking-tight bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 text-transparent bg-clip-text"
      >
        🛍️ Your HyperCart
      </motion.h1>

      {cart.length === 0 ? (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-zinc-400 text-center"
        >
          Your cart is empty.
        </motion.p>
      ) : (
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left: Scrollable Cart Items */}
          <div className="lg:col-span-2 max-h-[75vh] overflow-y-auto pr-2 space-y-6 scrollbar-thin scrollbar-thumb-cyan-500/50 scrollbar-track-transparent">
            {cart.map((item) => (
              <motion.div
                key={item.id}
                whileHover={{ scale: 1.02 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-start gap-6 p-5 rounded-2xl bg-gradient-to-br from-zinc-900/80 via-zinc-800/60 to-zinc-900/80 border border-zinc-700 shadow-lg shadow-cyan-500/10 backdrop-blur-xl transition"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-28 h-28 object-cover rounded-xl border border-zinc-700 shadow-md"
                />

                <div className="flex-1 space-y-1">
                  <h2 className="text-xl font-semibold">{item.name}</h2>
                  <p className="text-sm text-zinc-400">
                    {item.description?.slice(0, 80)}...
                  </p>

                  <div className="text-cyan-400 mt-1 text-sm">
                    {formatUSD(item.price)} × {item.qty} ={" "}
                    <span className="text-white font-bold">
                      {formatUSD(item.price * item.qty)}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 mt-3">
                    <button
                      onClick={() => handleQuantity(item.id, "decrement")}
                      className="px-3 py-1 rounded bg-gradient-to-r from-zinc-800 to-zinc-700 hover:from-zinc-700 hover:to-zinc-600 transition"
                    >
                      −
                    </button>
                    <span>{item.qty}</span>
                    <button
                      onClick={() => handleQuantity(item.id, "increment")}
                      className="px-3 py-1 rounded bg-gradient-to-r from-zinc-800 to-zinc-700 hover:from-zinc-700 hover:to-zinc-600 transition"
                    >
                      +
                    </button>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleRemove(item.id)}
                      className="ml-auto text-red-400 hover:text-red-500 text-sm"
                    >
                      ✖ Remove
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

            {/* Right: Sticky Summary */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="sticky top-10 h-fit bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 border border-zinc-800 p-6 rounded-2xl backdrop-blur-xl shadow-lg shadow-cyan-500/10"
          >
            <h2 className="text-xl font-bold mb-4">🧾 Cart Summary</h2>
            <div className="flex justify-between text-zinc-300 mb-2">
              <span>Total Items</span>
              <span>{cart.length}</span>
            </div>
            <div className="flex justify-between text-zinc-300 mb-2">
              <span>Subtotal</span>
              <span>{formatUSD(subtotal)}</span>
            </div>
            <div className="flex justify-between text-zinc-300 mb-2">
              <span>Shipping</span>
              <span>{formatUSD(shipping)}</span>
            </div>
            <div className="flex justify-between text-zinc-400 mb-4">
              <span>Est. Delivery</span>
              <span>2–4 days</span>
            </div>
            <hr className="my-3 border-zinc-700" />
            <div className="flex justify-between text-white text-lg font-bold">
              <span>Total</span>
              <span>{formatUSD(total)}</span>
            </div>
              <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="w-full mt-6 py-3 rounded-lg bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 hover:from-cyan-400 hover:via-blue-400 hover:to-purple-400 transition-all duration-300 shadow-lg shadow-cyan-500/30 text-sm font-semibold"
        onClick={() => navigate("/checkout")} // ✅ now works
      >
        🚀 Checkout Now
      </motion.button>
          </motion.div>
        </div>
      )}
    </div>
  );
}
