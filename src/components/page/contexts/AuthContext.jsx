import React, { createContext, useContext, useState, useEffect, useMemo } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // Currently logged-in user
  const [allUsers, setAllUsers] = useState([]); // All registered users

  // Load stored users and logged-in user from localStorage
  useEffect(() => {
    try {
      const storedUsers = localStorage.getItem("users");
      const storedUser = localStorage.getItem("user");

      if (storedUsers) setAllUsers(JSON.parse(storedUsers));

      if (storedUser && storedUser !== "undefined" && storedUser !== "null") {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error("❌ Failed to parse localStorage data:", error);
      localStorage.removeItem("users");
      localStorage.removeItem("user");
    }
  }, []);

  // Save all registered users to localStorage
  const saveAllUsers = (users) => {
    localStorage.setItem("users", JSON.stringify(users));
    setAllUsers(users);
  };

  // Register a new user
  const register = (newUserData) => {
    if (!newUserData || typeof newUserData !== "object") return;

    const exists = allUsers.some((u) => u.email === newUserData.email);
    if (exists) return false;

    const updatedUsers = [...allUsers, newUserData];
    saveAllUsers(updatedUsers);

    login(newUserData); // Log in immediately
    return true;
  };

  // Login existing user
  const login = (userData) => {
    if (!userData || typeof userData !== "object") return;

    localStorage.setItem("user", JSON.stringify(userData));
    setUser(userData);
  };

  // Logout and clear all session data (cart, wishlist, etc.)
  const logout = () => {
    try {
      if (user) {
        // Clear user-specific data
        localStorage.removeItem("user");
        localStorage.removeItem(`cart_${user.email}`);
        localStorage.removeItem(`wishlist_${user.uid || user.email}`);
      }

      setUser(null);

      // Optional: clear any global page/session data
      // localStorage.clear(); // uncomment only if you want to clear EVERYTHING
    } catch (error) {
      console.error("❌ Logout failed:", error);
    }
  };

  const isAuthenticated = Boolean(user);

  const value = useMemo(
    () => ({
      user,
      allUsers,
      register,
      login,
      logout,
      isAuthenticated,
    }),
    [user, allUsers]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// Custom hook
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
};
