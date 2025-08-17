import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Heart, Share2, ShoppingCart } from "lucide-react";
import categoriesData from "../data/categoriesData";
import { useCart } from "../page/contexts/CartContext";
import { useWishlist } from "../page/contexts/Wishlist"; // ✅ Uses your functions now

const formatUSD = (price) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price);

export default function ProductDetail() {
  const { id } = useParams();
  const productId = parseInt(id);
  const { wishlist, addToWishlist, removeFromWishlist } = useWishlist(); // ✅ fixed
   const { addToCart } = useCart();


  // Find product and category
  const productCategory = categoriesData.find((cat) =>
    cat.items.some((item) => item.id === productId)
  );
  const product = productCategory?.items.find((item) => item.id === productId);

  const [activeTab, setActiveTab] = useState("description");

  if (!product) {
    return (
      <div className="text-white text-center p-10">Product not found.</div>
    );
  }

  // Check if product is already in wishlist
  const isWishlisted = wishlist.some((item) => item.id === product.id);

  const toggleWishlist = () => {
    if (isWishlisted) {
      removeFromWishlist(product.id); // ✅ remove
    } else {
      addToWishlist(product); // ✅ add
    }
  };

 const handleAddToCart = () => {
  addToCart(product);
};


  // Related products
  const relatedProducts = productCategory?.items
    .filter((item) => item.id !== productId)
    .slice(0, 3);

  return (
    <section className="py-16 px-6 max-w-7xl mx-auto text-white">
      <motion.div
        className="grid md:grid-cols-2 gap-10 items-center"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Product Image */}
        <div className="overflow-hidden rounded-2xl group relative border border-gradient-to-tr from-cyan-400 via-blue-500 to-purple-600 max-w-md mx-auto">
          <img
            src={product.image}
            alt={product.name}
            className="rounded-xl transition-transform duration-500 group-hover:scale-110 w-full h-64 object-contain"
          />
          <span
            className={`absolute top-4 left-4 px-3 py-1 text-xs rounded-full shadow font-semibold bg-gradient-to-r ${
              product.stock > 0
                ? "from-green-400 via-green-600 to-green-700 text-white"
                : "from-red-400 via-red-600 to-red-700 text-white"
            }`}
          >
            {product.stock > 0 ? "In Stock" : "Out of Stock"}
          </span>
        </div>

        {/* Product Info */}
        <div>
          <h1 className="text-4xl font-extrabold mb-3 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
            {product.name}
          </h1>
          <p className="text-lg text-zinc-300 mb-3">
            {product.description ||
              "This is a premium-quality product built for durability and performance."}
          </p>
          <p className="text-3xl font-bold bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent mb-6">
            {formatUSD(product.price)}
          </p>

          <div className="flex items-center gap-4 mb-8">
            {/* Add to Cart */}
            <button
              onClick={handleAddToCart}
              disabled={product.stock <= 0}
              aria-disabled={product.stock <= 0}
              className={`flex items-center gap-2 px-8 py-4 rounded-xl font-semibold transition text-white ${
                product.stock > 0
                  ? "bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-700 hover:from-cyan-600 hover:via-blue-700 hover:to-purple-800 shadow-lg shadow-purple-700/50"
                  : "bg-zinc-700 cursor-not-allowed"
              }`}
            >
              <ShoppingCart size={22} />
              Add to Cart
            </button>

            {/* Wishlist Button */}
            <button
              aria-pressed={isWishlisted}
              onClick={toggleWishlist}
              className={`p-3 rounded-full border-2 transition ${
                isWishlisted
                  ? "border-pink-500 bg-pink-600 text-white shadow-lg shadow-pink-600/50"
                  : "border-zinc-700 text-zinc-400 hover:bg-zinc-800"
              }`}
              aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
            >
              <Heart size={22} />
            </button>

            {/* Share Button */}
            <button
              className="p-3 rounded-full border-2 border-zinc-700 hover:bg-zinc-800 transition"
              aria-label="Share product"
            >
              <Share2 size={22} />
            </button>
          </div>

          {/* Tabs */}
          <div className="space-x-4 mb-6">
            {["description", "specs", "reviews"].map((tab) => (
              <button
                key={tab}
                className={`uppercase px-5 py-2 rounded-full font-medium text-sm tracking-wider ${
                  activeTab === tab
                    ? "bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-700 text-white shadow-md shadow-purple-700/50"
                    : "bg-zinc-800 text-zinc-400 hover:bg-zinc-700"
                }`}
                onClick={() => setActiveTab(tab)}
                aria-selected={activeTab === tab}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-700 min-h-[120px] text-zinc-300">
            {activeTab === "description" && (
              <p>{product.description || "No description provided yet."}</p>
            )}
            {activeTab === "specs" && (
              <ul className="list-disc list-inside space-y-2">
                <li>Brand: {product.brand}</li>
                <li>Stock: {product.stock}</li>
                <li>Price: {formatUSD(product.price)}</li>
                <li>Model: {product.model || "Standard Model"}</li>
              </ul>
            )}
            {activeTab === "reviews" && (
              <p className="italic text-zinc-400">
                No reviews yet. Be the first to review!
              </p>
            )}
          </div>
        </div>
      </motion.div>

      {/* Stores */}
      <div className="mt-12">
        <h3 className="text-xl font-semibold mb-3 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
          Available At:
        </h3>
        <ul className="list-disc list-inside text-zinc-300">
          {product.stores?.map((store, idx) => (
            <li key={idx}>{store.name}</li>
          )) || <li>No stores available.</li>}
        </ul>
      </div>

      {/* Related Products */}
      {relatedProducts && relatedProducts.length > 0 && (
        <div className="mt-16">
          <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 bg-clip-text text-transparent">
            Related Products
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {relatedProducts.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 * item.id }}
                className="bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 rounded-xl p-4 shadow-lg border border-zinc-700 hover:shadow-cyan-600/50 transition-shadow cursor-pointer"
              >
                <Link to={`/product/${item.id}`} className="block group">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="rounded-lg w-full h-48 object-cover mb-3 group-hover:scale-105 transition-transform"
                  />
                  <h4 className="text-lg font-semibold text-white mb-1 truncate">
                    {item.name}
                  </h4>
                  <p className="text-cyan-400 font-bold">{formatUSD(item.price)}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
