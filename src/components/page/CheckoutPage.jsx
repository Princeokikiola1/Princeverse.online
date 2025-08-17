// src/pages/CheckoutPage.jsx
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  Elements,
  CardElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { useCart } from "../page/contexts/CartContext";
import { useWishlist } from "../page/contexts/Wishlist";
import { useOrders } from "../page/contexts/OrdersContext";

const stripePromise = loadStripe("your-publishable-key-here");

function CheckoutForm({ subtotal, shipping, tax, total, formatUSD }) {
  const { cart, clearCart } = useCart();
  const { clearWishlist } = useWishlist();
  const { orders, updateOrders } = useOrders();
  const navigate = useNavigate();
  const stripe = useStripe();
  const elements = useElements();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    zip: "",
    paymentMethod: "card",
    cardNumber: "",
    cardExpiry: "",
    cardCVV: "",
  });

  const [showModal, setShowModal] = useState(false);
  const [countdown, setCountdown] = useState(3600);
  const [orderId, setOrderId] = useState(null);

  // Handle form input changes
  const handleChange = (e) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  // Auto-update status after bank transfer countdown
  useEffect(() => {
    if (formData.paymentMethod === "bank" && showModal) {
      const timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            updateOrders(
              orders.map((order) =>
                order.id === orderId ? { ...order, status: "Delivered" } : order
              )
            );
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [formData.paymentMethod, showModal, orderId, orders, updateOrders]);

  const formatTime = (secs) => {
    const h = String(Math.floor(secs / 3600)).padStart(2, "0");
    const m = String(Math.floor((secs % 3600) / 60)).padStart(2, "0");
    const s = String(secs % 60).padStart(2, "0");
    return `${h}:${m}:${s}`;
  };

  // Handle successful checkout
const [finalTotal, setFinalTotal] = useState(0);

const handleSuccess = () => {
  const newOrder = {
    id: Date.now(),
    items: cart,
    subtotal,
    shipping,
    tax,
    total,
    status: "Processing",
    date: new Date().toISOString(),
  };

  // Save the total before clearing cart
  setFinalTotal(total);

  updateOrders([newOrder, ...orders]);
  clearCart();
  clearWishlist();
  setOrderId(newOrder.id);
  setShowModal(true);
};


  // Handle checkout form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.paymentMethod === "stripe") {
      if (!stripe || !elements) return;

      const cardElement = elements.getElement(CardElement);
      const { error } = await stripe.createPaymentMethod({
        type: "card",
        card: cardElement,
        billing_details: {
          name: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          address: {
            city: formData.city,
            postal_code: formData.zip,
            line1: formData.address,
          },
        },
      });

      if (error) {
        alert(`❌ Payment failed: ${error.message}`);
        return;
      }
    }
    handleSuccess();
  };

  const maskCardNumber = (num) => num.replace(/\d(?=\d{4})/g, "*");
  const maskCVV = (cvv) => cvv.replace(/\d(?=\d{1}$)/g, "*");

  return (
    <>
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Checkout Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-4 bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 p-6 rounded-2xl shadow-lg"
        >
          <h2 className="text-xl font-bold mb-4">Shipping Information</h2>
          {["fullName", "email", "phone", "address", "city", "zip"].map(
            (field) => (
              <input
                key={field}
                name={field}
                placeholder={field
                  .replace(/([A-Z])/g, " $1")
                  .replace(/^./, (s) => s.toUpperCase())}
                value={formData[field]}
                onChange={handleChange}
                className="w-full p-3 rounded bg-zinc-800"
                required
              />
            )
          )}

          <h2 className="text-xl font-bold mt-6">Payment Method</h2>
          <select
            name="paymentMethod"
            value={formData.paymentMethod}
            onChange={handleChange}
            className="w-full p-3 rounded bg-zinc-800"
          >
            <option value="card">Credit/Debit Card</option>
            <option value="bank">Bank Transfer</option>
            <option value="stripe">Stripe</option>
          </select>

          {formData.paymentMethod === "card" && (
            <>
              <input
                name="cardNumber"
                placeholder="Card Number"
                value={formData.cardNumber}
                onChange={handleChange}
                className="w-full p-3 rounded bg-zinc-800"
                required
              />
              <div className="grid grid-cols-2 gap-4">
                <input
                  name="cardExpiry"
                  placeholder="MM/YY"
                  value={formData.cardExpiry}
                  onChange={handleChange}
                  className="p-3 rounded bg-zinc-800"
                  required
                />
                <input
                  name="cardCVV"
                  placeholder="CVV"
                  value={formData.cardCVV}
                  onChange={handleChange}
                  className="p-3 rounded bg-zinc-800"
                  required
                />
              </div>
            </>
          )}

          {formData.paymentMethod === "stripe" && (
            <div className="p-3 bg-zinc-800 rounded">
              <CardElement />
            </div>
          )}

          <button
            type="submit"
            className="w-full p-3 mt-4 rounded bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 transition-all font-semibold"
          >
            Place Order
          </button>
        </form>

        {/* Cart Summary */}
        <div className="bg-zinc-900 p-6 rounded-2xl shadow-lg">
          <h2 className="text-xl font-bold mb-4">Cart Summary</h2>
          <div className="space-y-4 max-h-80 overflow-y-auto">
            {cart.map((item) => (
              <div key={item.id} className="flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 object-cover rounded"
                />
                <div className="flex-1">
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-sm text-zinc-400">Qty: {item.qty}</p>
                </div>
                <p className="font-semibold">
                  {formatUSD(item.price * item.qty)}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-4 border-t border-zinc-700 pt-4 space-y-1 text-lg">
            <p>Subtotal: {formatUSD(subtotal)}</p>
            <p>Shipping: {formatUSD(shipping)}</p>
            <p>Tax: {formatUSD(tax)}</p>
            <p className="font-bold">Total: {formatUSD(total)}</p>
          </div>
        </div>
      </div>

      {/* Success Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            className="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
          <motion.div
  className="bg-zinc-900 rounded-2xl p-8 w-96 max-w-full text-center"
  initial={{ scale: 0.8, opacity: 0 }}
  animate={{ scale: 1, opacity: 1 }}
  exit={{ scale: 0.8, opacity: 0 }}
>
  <h2 className="text-2xl font-bold mb-4 text-cyan-400">
    ✅ Order Placed!
  </h2>
  <p className="text-zinc-300 mb-6">
    You can track this in your Orders page.
  </p>

  {/* Always show total */}
  <div className="bg-zinc-800 p-4 rounded-lg text-left mb-4">
    <p className="font-semibold">Order Total:</p>
    <p className="text-xl text-green-400 font-bold"> {formatUSD(finalTotal)}</p>
  </div>

  {formData.paymentMethod === "bank" && (
    <div className="text-left text-zinc-300 bg-zinc-800 p-4 rounded-lg">
      <p className="font-semibold mb-2">Bank Transfer Details:</p>
      <p>Bank: Futuristic Bank</p>
      <p>Account Name: PRINVERSE STORE</p>
      <p>Account Number: 0123456789</p>
      {countdown > 0 && (
        <p className="mt-2 text-yellow-400 font-mono">
          Auto-processing in: {formatTime(countdown)}
        </p>
      )}
      {countdown === 0 && (
        <p className="mt-2 text-green-400 font-bold">
          Payment received! Order delivered.
        </p>
      )}
    </div>
  )}

  {formData.paymentMethod === "card" && (
    <div className="text-left text-zinc-300 bg-zinc-800 p-4 rounded-lg">
      <p className="font-semibold mb-2">Card Payment Info:</p>
      <p>
        Card Number: {maskCardNumber(formData.cardNumber || "")}
      </p>
      <p>Expiry: {formData.cardExpiry}</p>
      <p>CVV: {maskCVV(formData.cardCVV || "")}</p>
    </div>
  )}

  <button
    onClick={() => {
      setShowModal(false);
      navigate("/orders");
    }}
    className="mt-6 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg font-semibold hover:from-cyan-400 hover:to-blue-400 transition-all"
  >
    Done
  </button>
</motion.div>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default function CheckoutPage() {
  const { cart } = useCart();

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const shipping = subtotal > 100 ? 0 : 5;
  const tax = subtotal * 0.07;
  const total = subtotal + shipping + tax;

  const formatUSD = (value) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(value);

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-zinc-950 via-zinc-900 to-black text-white">
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-extrabold text-center mb-10 tracking-tight bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 text-transparent bg-clip-text"
      >
        🛒 Checkout
      </motion.h1>

      <Elements stripe={stripePromise}>
        <CheckoutForm
          subtotal={subtotal}
          shipping={shipping}
          tax={tax}
          total={total}
          formatUSD={formatUSD}
        />
      </Elements>
    </div>
  );
}
