// contexts/OrdersContext.jsx
import { createContext, useContext, useState, useEffect } from "react";
import { useAuth } from "./AuthContext";

const OrdersContext = createContext();

export function OrdersProvider({ children }) {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);

  // Load orders when user changes
  useEffect(() => {
    if (!user?.uid) {
      setOrders([]);
      return;
    }
    try {
      const savedOrders = JSON.parse(localStorage.getItem(`orders_${user.uid}`)) || [];
      setOrders(savedOrders);
    } catch (err) {
      console.error("Failed to parse orders from localStorage", err);
      setOrders([]);
    }
  }, [user]);

  // Update both state and storage
  const updateOrders = (newOrders) => {
    if (user?.uid) {
      try {
        localStorage.setItem(`orders_${user.uid}`, JSON.stringify(newOrders));
      } catch (err) {
        console.error("Failed to save orders to localStorage", err);
      }
    }
    setOrders(newOrders);
  };

  return (
    <OrdersContext.Provider value={{ orders, updateOrders }}>
      {children}
    </OrdersContext.Provider>
  );
}

export const useOrders = () => useContext(OrdersContext);
