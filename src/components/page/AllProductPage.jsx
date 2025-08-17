import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import categoriesData from "../data/categoriesData";
import { PackageCheck } from "lucide-react";
import FilterBar from "../FilterBar";

// Motion Variants
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay }
  })
};

const AllProducts = () => {
  const navigate = useNavigate();
  const allProducts = categoriesData.flatMap((category) => category.items);

  // States
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortOption, setSortOption] = useState("none");

  // Filter & sort logic
  const filteredProducts = useMemo(() => {
    let products = [...allProducts];

    if (selectedCategory !== "all") {
      products = products.filter(
        (p) => p.category?.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    if (sortOption === "price-low") {
      products.sort((a, b) => a.price - b.price);
    } else if (sortOption === "price-high") {
      products.sort((a, b) => b.price - a.price);
    } else if (sortOption === "stock") {
      products.sort((a, b) => (b.stock || 0) - (a.stock || 0));
    }

    return products;
  }, [selectedCategory, sortOption, allProducts]);

  // Handlers
  const handleViewDetails = (product) => {
    navigate(`/product/${product.id}`, { state: product });
  };

  return (
    <section className="py-20 px-4 max-w-7xl mx-auto text-white">
      {/* Title */}
      <motion.h2
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        className="text-4xl font-semibold text-center mb-12 tracking-tight"
      >
        All Products
      </motion.h2>

      {/* Filter Bar */}
      <FilterBar
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        sortOption={sortOption}
        setSortOption={setSortOption}
      />

      {/* Product Grid */}
      <div className="grid gap-10 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
        {filteredProducts.map((product, index) => (
        <motion.div
  key={product.id}
  variants={fadeUp}
  initial="hidden"
  whileInView="visible"
  custom={index * 0.05}
  whileHover={{ y: -4 }}
  className="group flex flex-col rounded-2xl overflow-hidden bg-zinc-900/70 backdrop-blur-xl border border-zinc-800 hover:border-zinc-700 shadow-lg hover:shadow-xl transition-all duration-500"
>
  {/* Image */}
  <div className="relative overflow-hidden">
    <motion.img
      src={product.image}
      alt={product.name}
      className="w-full h-56 object-cover transition-transform duration-700 group-hover:scale-105"
      loading="lazy"
    />
  </div>

  {/* Content */}
  <div className="flex flex-col flex-1 p-6">
    {/* Title & Description */}
    <div className="mb-4">
      <h3 className="text-lg font-semibold text-white leading-tight mb-1">
        {product.name}
      </h3>
      <p className="text-sm text-zinc-400 line-clamp-2">
        {product.description}
      </p>
    </div>

    {/* Price & Stock */}
    <div className="flex items-center justify-between mb-6">
      <p className="text-cyan-400 font-semibold text-lg">
        ${product.price?.toLocaleString()}
      </p>
      {product.stock !== undefined && (
        <span className="flex items-center gap-1 text-sm text-zinc-400">
          <PackageCheck size={16} className="text-green-400" />
          {product.stock}
        </span>
      )}
    </div>

    {/* Action Button - Always at bottom */}
    <motion.button
      onClick={() => handleViewDetails(product)}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="mt-auto w-full py-2.5 rounded-xl text-sm font-medium text-white 
                 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400
                 shadow-md transition-all duration-300"
      aria-label={`View details for ${product.name}`}
    >
      View Details →
    </motion.button>
  </div>
</motion.div>

        ))}
      </div>
    </section>
  );
};

export default AllProducts;
