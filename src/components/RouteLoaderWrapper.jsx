// src/components/RouteLoaderWrapper.jsx
import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import LogoLoader from "./LogoLoader";

const RouteLoaderWrapper = ({ children }) => {
  const location = useLocation();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 5000); // 5 seconds

    return () => clearTimeout(timer);
  }, [location.pathname]);

  return loading ? <LogoLoader /> : children;
};

export default RouteLoaderWrapper;
