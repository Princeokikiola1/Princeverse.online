import React, { createContext, useContext, useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";

const WishlistContext = createContext();

export const useWishlist = () => useContext(WishlistContext);

export const WishlistProvider = ({ children }) => {
  const { user } = useAuth(); // get logged-in user
  const [wishlist, setWishlist] = useState([]);

  // Load wishlist for the specific logged-in user
  useEffect(() => {
    if (user && (user.uid || user.email)) {
      const key = `wishlist_${user.uid || user.email}`;
      const savedWishlist = localStorage.getItem(key);
      if (savedWishlist) {
        try {
          setWishlist(JSON.parse(savedWishlist));
        } catch (err) {
          console.error("❌ Failed to parse wishlist JSON:", err);
          setWishlist([]);
        }
      } else {
        setWishlist([]);
      }
    } else {
      setWishlist([]); // no user, clear state
    }
  }, [user]);

  // Save wishlist whenever it changes
  useEffect(() => {
    if (user && (user.uid || user.email)) {
      const key = `wishlist_${user.uid || user.email}`;
      localStorage.setItem(key, JSON.stringify(wishlist));
    }
  }, [wishlist, user]);

  const addToWishlist = (item) => {
    setWishlist((prev) => {
      const exists = prev.some((i) => i.id === item.id);
      if (exists) return prev; // avoid duplicates
      return [...prev, item];
    });
  };

  const removeFromWishlist = (id) => {
    setWishlist((prev) => prev.filter((i) => i.id !== id));
  };

  const clearWishlist = () => setWishlist([]);

  return (
    <WishlistContext.Provider
      value={{ wishlist, addToWishlist, removeFromWishlist, clearWishlist }}
    >
      {children}
    </WishlistContext.Provider>
  );
};
