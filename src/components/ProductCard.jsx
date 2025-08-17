// src/components/ProductCard.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../components/page/contexts/CartContext";

const ProductCard = ({ product }) => {
  const { dispatch } = useCart();
  const navigate = useNavigate();

  if (!product) {
    console.warn("⚠️ ProductCard received undefined product");
    return null;
  }

  const handleAddToCart = (e) => {
    e.stopPropagation(); // Prevent card click from triggering navigation
    dispatch({ type: "ADD_TO_CART", payload: product });
  };

  const handleCardClick = () => {
    navigate(`/product/${product.id}`);
  };

  return (
    <div
      onClick={handleCardClick}
      className="cursor-pointer bg-zinc-900/70 border border-zinc-800 rounded-2xl shadow-xl p-5 backdrop-blur-md hover:scale-105 hover:shadow-cyan-500/30 transition duration-300"
    >
      <img
        src={product.image}
        alt={product.name}
        onError={(e) => (e.target.style.display = "none")}
        className="w-full h-52 object-cover rounded-xl mb-4"
      />
      <div className="text-sm text-cyan-400 mb-2">{product.category}</div>
      <h3 className="text-xl font-semibold text-white mb-1 truncate">
        {product.name}
      </h3>
      <p className="text-zinc-400 text-sm mb-3 line-clamp-2">
        {product.description}
      </p>
      <div className="flex justify-between items-center">
        <span className="text-cyan-400 font-bold">
          ${product.price?.toFixed(2)}
        </span>
        <button
          onClick={handleAddToCart}
          className="px-4 py-1 bg-cyan-500 text-white rounded-full text-sm hover:bg-cyan-600 transition"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
