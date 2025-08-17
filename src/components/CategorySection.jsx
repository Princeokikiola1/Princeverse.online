import React, { useState, useRef, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import categoriesData from "../components/data/categoriesData";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";

// Debounce hook to avoid excessive filtering on fast typing
function useDebounce(value, delay) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const handler = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);
  return debounced;
}

// Subcomponent: CategoryTab
const CategoryTab = ({ name, active, onClick }) => (
  <div
    className={`relative font-medium text-sm sm:text-base cursor-pointer whitespace-nowrap px-1 transition-colors ${
      active ? "text-white active-tab" : "text-white/60 hover:text-white/90"
    }`}
    onClick={onClick}
  >
    {name}
    {active && (
      <motion.div
        layoutId="tab-underline"
        className="absolute -bottom-1 left-0 right-0 h-[3px] rounded-full bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 shadow-lg"
      />
    )}
  </div>
);

// Subcomponent: ProductCard (Upgraded)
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
<div className="p-4 pb-6"> {/* Added pb-6 for extra space */}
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
    {/* Button Glow Effect */}
    <span className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
    
    View Details →
  </motion.button>
</div>

  </motion.div>
);



const CategoryTabs = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();
  const tabContainerRef = useRef(null);
  const debouncedSearch = useDebounce(searchTerm, 250);

  const filteredItems = useMemo(() => {
    return categoriesData[activeTab].items.filter((item) =>
      item.name.toLowerCase().includes(debouncedSearch.toLowerCase())
    );
  }, [debouncedSearch, activeTab]);

  const scrollTabs = (dir) => {
    const c = tabContainerRef.current;
    if (c) {
      c.scrollBy({
        left: dir === "left" ? -250 : 250,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    const el = document.querySelector(".active-tab");
    if (el && tabContainerRef.current) {
      const c = tabContainerRef.current;
      c.scrollTo({
        left: el.offsetLeft - c.clientWidth / 2 + el.clientWidth / 2,
        behavior: "smooth",
      });
    }
  }, [activeTab]);

  return (
    <div className="w-full px-4 sm:px-12 mt-16 font-sans text-white">
      {/* Tabs + Search */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-10">
        <div className="flex items-center gap-2 flex-grow min-w-0">
          <button
            onClick={() => scrollTabs("left")}
            className="shrink-0 p-2 rounded-full bg-gradient-to-br from-cyan-500/20 via-blue-500/20 to-purple-500/20 border border-cyan-500/30 hover:scale-105 transition"
          >
            <ChevronLeft className="text-white w-5 h-5" />
          </button>
          <div
            ref={tabContainerRef}
            className="flex overflow-x-auto scrollbar-hide bg-zinc-900/60 backdrop-blur-sm px-4 py-2 rounded-full shadow-inner border border-cyan-500/10 space-x-6 min-w-0 flex-grow"
          >
            {categoriesData.map((cat, i) => (
              <CategoryTab
                key={cat.name}
                name={cat.name}
                active={activeTab === i}
                onClick={() => setActiveTab(i)}
              />
            ))}
          </div>
          <button
            onClick={() => scrollTabs("right")}
            className="shrink-0 p-2 rounded-full bg-gradient-to-br from-cyan-500/20 via-blue-500/20 to-purple-500/20 border border-cyan-500/30 hover:scale-105 transition"
          >
            <ChevronRight className="text-white w-5 h-5" />
          </button>
        </div>

        {/* Search */}
        <div className="relative w-full md:w-72 flex-shrink-0">
          <div className="absolute left-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-gradient-to-br from-cyan-500/20 via-blue-500/20 to-purple-500/20 border border-cyan-500/20">
            <Search className="text-white w-4 h-4" />
          </div>
          <input
            type="text"
            placeholder="Search category..."
            className="w-full pl-11 pr-4 py-2 bg-zinc-900/60 backdrop-blur-sm border border-cyan-500/20 text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 transition placeholder:text-white/40"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Header + View All */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text drop-shadow-lg">
          {categoriesData[activeTab].name}
        </h2>
        <button
          onClick={() =>
            navigate(
              `/category/${categoriesData[activeTab].name
                .toLowerCase()
                .replace(/\s+/g, "")}`
            )
          }
          className="text-white border border-cyan-500/60 px-4 py-1.5 rounded-full text-sm bg-gradient-to-r from-cyan-500/20 to-blue-500/20 hover:from-cyan-500/30 hover:to-blue-500/30 transition-all"
        >
          View All →
        </button>
      </div>

      {/* Products */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-8">
        <AnimatePresence>
          {filteredItems.slice(0, 4).map((item) => (
            <ProductCard
              key={item.id}
              product={item}
              onView={() => navigate(`/product/${item.id}`)}
            />
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default CategoryTabs;
