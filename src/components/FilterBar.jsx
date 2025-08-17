import React from "react";
import { motion } from "framer-motion";
import categoriesData from "../components/data/categoriesData";

const FilterBar = ({
  selectedCategory,
  setSelectedCategory,
  sortOption,
  setSortOption
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="sticky top-4 z-40 mb-10 flex flex-wrap gap-4 p-4 rounded-2xl 
                 bg-gradient-to-r from-white/5 via-white/10 to-white/5
                 backdrop-blur-md border border-white/10 
                 shadow-lg items-center justify-between"
    >
      {/* Category Filter */}
      <select
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
        className="px-4 py-2 rounded-lg bg-white/10 text-white border border-white/20
                   focus:outline-none focus:ring-2 focus:ring-cyan-400 transition"
        aria-label="Filter by category"
      >
        <option value="all">All Categories</option>
        {categoriesData.map((category) => (
          <option key={category.name} value={category.name}>
            {category.name}
          </option>
        ))}
      </select>

      {/* Sort Options */}
      <select
        value={sortOption}
        onChange={(e) => setSortOption(e.target.value)}
        className="px-4 py-2 rounded-lg bg-white/10 text-white border border-white/20
                   focus:outline-none focus:ring-2 focus:ring-cyan-400 transition"
        aria-label="Sort products"
      >
        <option value="none">Sort By</option>
        <option value="price-low">Price: Low to High</option>
        <option value="price-high">Price: High to Low</option>
        <option value="stock">Stock: High to Low</option>
      </select>
    </motion.div>
  );
};

export default FilterBar;
