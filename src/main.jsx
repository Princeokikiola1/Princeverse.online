import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import { CartProvider } from "../src/components/page/contexts/CartContext";
import { WishlistProvider } from "./components/page/contexts/Wishlist";
import { AuthProvider } from "./components/page/contexts/AuthContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthProvider>
    <WishlistProvider>
    <CartProvider>
      <App />
    </CartProvider>
    </WishlistProvider>
    </AuthProvider>
  </React.StrictMode>
);
