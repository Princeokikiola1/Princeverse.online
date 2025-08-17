// OrdersPage.jsx
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useOrders } from "./contexts/OrdersContext";
import { useAuth } from "./contexts/AuthContext";
import { useNavigate } from "react-router-dom";

export default function OrdersPage({ onLogout }) {
  const { orders, updateOrders } = useOrders();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [showSuccess, setShowSuccess] = useState(false);
  const [deliveredOrder, setDeliveredOrder] = useState(null);

  // Ensure all orders have startTime for progress tracking
  useEffect(() => {
    if (!user?.uid || orders.length === 0) return;

    const updatedOrders = orders.map(order =>
      !order.startTime && order.status !== "Delivered"
        ? { ...order, startTime: Date.now() }
        : order
    );

    updateOrders(updatedOrders);
  }, [user?.uid]);

  // Auto-update progress every second & detect delivery
  useEffect(() => {
    if (!user?.uid || orders.length === 0) return;

    const totalTime = 300000; // 5 minutes
    const interval = setInterval(() => {
      const updated = orders.map(order => {
        if (order.status === "Delivered") return order;

        const elapsed = Date.now() - order.startTime;
        const percentage = Math.min((elapsed / totalTime) * 100, 100);

        let status = "Processing";
        if (percentage >= 100) status = "Delivered";
        else if (percentage >= 50) status = "Shipped";

        return { ...order, status, progress: percentage };
      });

      // Check for newly delivered orders
      updated.forEach(order => {
        const wasDelivered = orders.find(o => o.id === order.id)?.status === "Delivered";
        if (order.status === "Delivered" && !wasDelivered) {
          setDeliveredOrder(order);
          setShowSuccess(true);
          window.history.replaceState({}, ""); // clear back stack
        }
      });

      updateOrders(updated);
    }, 1000);

    return () => clearInterval(interval);
  }, [orders, user?.uid]);

  // Auto-close modal and go home
  useEffect(() => {
    if (showSuccess) {
      const timer = setTimeout(() => {
        setShowSuccess(false);
        navigate("/", { replace: true });
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [showSuccess, navigate]);

  const handleLogoutClick = () => {
    if (onLogout) onLogout();
  };

  const statusStages = ["Processing", "Shipped", "Delivered"];
  const getDotFill = (progress, stageIndex) => {
    const stageProgress = (stageIndex / (statusStages.length - 1)) * 100;
    return progress >= stageProgress;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-zinc-900 to-black p-6 text-white">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-extrabold bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text">
          📦 My Orders
        </h1>
        {user && (
          <button
            onClick={handleLogoutClick}
            className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 transition"
          >
            Logout
          </button>
        )}
      </div>

      {/* Orders List */}
      {orders.length === 0 ? (
        <p className="text-zinc-400 text-lg">No orders yet. Start shopping now!</p>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              whileHover={{ scale: 1.02, boxShadow: "0 0 25px rgba(0,255,255,0.4)" }}
              className="bg-zinc-900/70 backdrop-blur-md p-6 rounded-2xl border border-cyan-700/30 shadow-lg"
            >
              {/* Order Header */}
              <div className="flex justify-between items-center">
                <span className="font-semibold text-lg">Order #{order.id}</span>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    order.status === "Delivered"
                      ? "bg-green-900/50 text-green-400"
                      : order.status === "Shipped"
                      ? "bg-blue-900/50 text-blue-400"
                      : "bg-yellow-900/50 text-yellow-400"
                  }`}
                >
                  {order.status}
                </span>
              </div>
              <p className="text-sm text-zinc-400 mt-1">
                Placed on {new Date(order.date).toLocaleString()}
              </p>

              {/* Progress Bar */}
              <div className="mt-6 relative h-3 bg-zinc-800 rounded-full">
                <motion.div
                  className="absolute h-3 bg-cyan-400 rounded-full"
                  animate={{ width: `${order.progress || 0}%` }}
                  transition={{ ease: "linear", duration: 1 }}
                />
                {statusStages.map((stage, idx) => {
                  const leftPos = (idx / (statusStages.length - 1)) * 100;
                  const filled = getDotFill(order.progress || 0, idx);
                  return (
                    <motion.div
                      key={stage}
                      className={`absolute top-1/2 -translate-y-1/2 w-5 h-5 rounded-full border-2 ${
                        filled
                          ? "bg-cyan-400 border-cyan-400"
                          : "bg-zinc-900 border-cyan-400"
                      }`}
                      style={{ left: `${leftPos}%` }}
                      animate={
                        filled
                          ? {
                              scale: [1, 1.3, 1],
                              boxShadow: [
                                "0 0 5px #0ff",
                                "0 0 15px #0ff",
                                "0 0 5px #0ff",
                              ],
                            }
                          : {}
                      }
                      transition={filled ? { duration: 1.2, repeat: Infinity } : {}}
                    />
                  );
                })}
              </div>

              <div className="flex justify-between mt-1 text-xs text-zinc-400">
                {statusStages.map((stage) => (
                  <span key={stage}>{stage}</span>
                ))}
              </div>

              {/* Items */}
              <div className="mt-4 space-y-2">
                {order.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between items-center px-3 py-2 bg-zinc-800/50 rounded-lg border border-zinc-700 transition hover:bg-cyan-900/10"
                  >
                    <span className="text-zinc-200 font-medium">
                      {item.name} × {item.qty}
                    </span>
                    <span className="text-cyan-300 font-semibold">
                      ${(item.price * item.qty).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="mt-4 text-sm text-zinc-400 space-y-1">
                <div>Subtotal: ${order.subtotal.toFixed(2)}</div>
                <div>Shipping: ${order.shipping.toFixed(2)}</div>
                <div>Tax: ${order.tax.toFixed(2)}</div>
              </div>
              <div className="mt-2 font-bold text-lg text-cyan-300">
                Total: ${order.total.toFixed(2)}
              </div>
            </motion.div>
          ))}
        </div>
      )}

    {/* Futuristic Success Modal */}
<AnimatePresence>
  {showSuccess && deliveredOrder && (
    <motion.div
      className="fixed inset-0 flex items-center justify-center bg-black/80 backdrop-blur-xl z-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="relative p-8 rounded-2xl border border-cyan-400/40 bg-gradient-to-br from-zinc-900 via-zinc-950 to-black shadow-[0_0_25px_rgba(0,255,255,0.5)] max-w-md text-center overflow-hidden"
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.85, opacity: 0 }}
      >
        {/* Animated border glow */}
        <motion.div
          className="absolute inset-0 rounded-2xl border border-cyan-400/40"
          animate={{
            boxShadow: [
              "0 0 10px rgba(0,255,255,0.4)",
              "0 0 20px rgba(0,255,255,0.6)",
              "0 0 10px rgba(0,255,255,0.4)",
            ],
          }}
          transition={{ duration: 2, repeat: Infinity }}
        />

        {/* Pulsing checkmark */}
        <motion.div
          className="text-green-400 text-5xl mb-4"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          ✅
        </motion.div>

        <h2 className="text-3xl font-bold text-cyan-400 mb-4 tracking-wide">
          Order Delivered!
        </h2>
        <p className="text-zinc-300 mb-4">
          Your order{" "}
          <span className="font-semibold text-white">
            #{deliveredOrder.id}
          </span>{" "}
          has been successfully delivered.
        </p>
        <div className="text-lg text-cyan-300 mb-6">
          Total Paid:{" "}
          <span className="text-green-400 font-semibold">
            ${deliveredOrder.total.toFixed(2)}
          </span>
        </div>
        <p className="text-xs text-zinc-500">
          You’ll be redirected to the homepage shortly.
        </p>
      </motion.div>
    </motion.div>
  )}
</AnimatePresence>

    </div>
  );
}
