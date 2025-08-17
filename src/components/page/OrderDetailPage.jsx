// OrderDetailsPage.jsx
import React from "react";
import { useParams, Link } from "react-router-dom";
import { useOrders } from "../page/contexts/OrdersContext";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";

export default function OrderDetailsPage() {
  const { id } = useParams();
  const { orders } = useOrders();
  const order = orders.find((o) => o.id.toString() === id);

  if (!order) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-zinc-900 via-black to-zinc-950 text-gray-400">
        <h1 className="text-2xl font-bold mb-4">Order Not Found</h1>
        <Link
          to="/profile/orders"
          className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition"
        >
          <ArrowLeft className="w-5 h-5" /> Back to Orders
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-black to-zinc-900 p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-4xl mx-auto bg-zinc-900/70 backdrop-blur-lg border border-cyan-700/40 rounded-3xl shadow-lg p-8 space-y-6"
      >
        {/* Back Link */}
        <Link
          to="/profile/orders"
          className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 font-semibold"
        >
          <ArrowLeft className="w-5 h-5" /> Back to Orders
        </Link>

        {/* Order Header */}
        <div className="space-y-2">
          <h1 className="text-4xl font-extrabold tracking-wide text-white">
            Order #{order.id}
          </h1>
          <div className="flex flex-wrap gap-4 text-gray-400">
            <span>Date: {order.date}</span>
            <span
              className={`px-3 py-1 rounded-full font-semibold ${
                order.status === "Delivered"
                  ? "bg-green-900/50 text-green-400"
                  : order.status === "Shipped"
                  ? "bg-blue-900/50 text-blue-400"
                  : "bg-yellow-900/50 text-yellow-400"
              }`}
            >
              {order.status}
            </span>
            <span>Total: {order.total}</span>
          </div>
        </div>

        {/* Items */}
        {order.items && (
          <div className="bg-zinc-800/60 backdrop-blur-md p-6 rounded-2xl border border-cyan-700/30 shadow-inner">
            <h2 className="text-2xl font-semibold text-white mb-4 tracking-wider">
              Items
            </h2>
            <div className="space-y-3">
              {order.items.map((item, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.02, backgroundColor: "rgba(0,255,255,0.05)" }}
                  className="flex justify-between items-center px-4 py-2 rounded-lg border border-zinc-700 transition"
                >
                  <span className="text-gray-200 font-medium">
                    {item.name} x {item.quantity}
                  </span>
                  <span className="text-cyan-300 font-semibold">{item.price}</span>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="text-center mt-6">
          <Link
            to="/profile/orders"
            className="inline-block px-6 py-3 rounded-xl bg-cyan-600/20 border border-cyan-400 text-cyan-300 font-semibold hover:bg-cyan-600/40 transition"
          >
            Back to Orders
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
