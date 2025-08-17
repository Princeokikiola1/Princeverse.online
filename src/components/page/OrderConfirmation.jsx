import { useLocation, Link } from "react-router-dom";

export default function OrderConfirmation() {
  const location = useLocation();
  const customerName = location.state?.customerName || "Customer"; // fallback

  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-center text-white p-6">
      <div className="bg-gradient-to-br from-green-600 via-green-500 to-emerald-600 rounded-2xl p-10 shadow-lg max-w-lg w-full">
        <h1 className="text-4xl font-bold mb-4">
          🎉 Thank you, {customerName}!
        </h1>
        <p className="text-lg text-zinc-200 mb-6">
          Your order has been placed successfully.  
          We’re preparing it and will notify you once it ships.
        </p>
        <Link
          to="/"
          className="px-6 py-3 bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-700 rounded-lg text-white font-semibold hover:from-cyan-600 hover:via-blue-700 hover:to-purple-800 transition"
        >
          Continue Shopping
        </Link>
      </div>
    </section>
  );
}
