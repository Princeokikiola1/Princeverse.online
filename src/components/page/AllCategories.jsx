// src/components/page/ViewAllCategory.jsx
import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import categoriesData from "../data/categoriesData";
import { motion } from "framer-motion";

// 🔹 Reusable upgraded ProductCard
const ProductCard = ({ product, onView }) => (
  <motion.div
    layout
    initial={{ opacity: 0, y: 40 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: 40 }}
    whileHover={{ scale: 1.015 }}
    transition={{ duration: 0.35, ease: "easeOut" }}
    className="relative border border-cyan-500/10 rounded-xl overflow-hidden 
               bg-gradient-to-b from-zinc-900/70 to-zinc-950/80 
               backdrop-blur-md hover:border-cyan-400/40 
               shadow-lg hover:shadow-cyan-500/20 
               transition-all duration-500 group"
  >
    {/* Gradient Overlay */}
    <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/5 via-transparent to-transparent pointer-events-none" />

    {/* Image */}
    <div className="relative overflow-hidden">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-44 object-cover transform group-hover:scale-105 transition-transform duration-500"
      />
    </div>

    {/* Content */}
    <div className="p-4">
      <h3 className="text-base font-semibold text-white mb-1">{product.name}</h3>
      <p className="text-sm text-cyan-400 font-medium mb-1">
        ${product.price.toLocaleString()}
      </p>
      <p className="text-xs text-zinc-400 mb-5">Brand: {product.brand}</p>

      {/* Animated Button */}
      <motion.button
        onClick={onView}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
        className="relative w-full py-2 px-4 rounded-lg text-sm font-medium text-white 
                   bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 
                   shadow-md overflow-hidden transition-all duration-300"
      >
        {/* Glow Effect */}
        <span className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
        View Details →
      </motion.button>
    </div>
  </motion.div>
);

const AllCategory = () => {
  const { categoryName } = useParams();
  const navigate = useNavigate();

  // Normalize URL param
  const normalizedCategory = categoryName.toLowerCase().replace(/\s+/g, "");
  const category = categoriesData.find(
    (cat) => cat.name.toLowerCase().replace(/\s+/g, "") === normalizedCategory
  );

  if (!category) {
    return (
      <div className="text-center mt-20 text-white text-xl">
        Category not found.
      </div>
    );
  }

  return (
    <div className="w-full px-4 sm:px-12 mt-16 font-sans text-white">
      {/* Header */}
      <div className="flex items-center justify-between mb-10">
        <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text drop-shadow-lg">
          {category.name}
        </h2>
        <button
          onClick={() => navigate(-1)}
          className="text-cyan-400 hover:text-white border border-cyan-500/60 px-4 py-1.5 rounded-full text-sm hover:bg-cyan-600/20 transition-all"
        >
          ← Back
        </button>
      </div>

      {/* Products */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-8">
        {category.items.map((item) => (
          <ProductCard
            key={item.id}
            product={item}
            onView={() => navigate(`/product/${item.id}`)}
          />
        ))}
      </div>
    </div>
  );
};

export default AllCategory;
