import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// Context
import { AuthProvider, useAuth } from "./components/page/contexts/AuthContext";
import { OrdersProvider } from "./components/page/contexts/OrdersContext";

// Layout & UI
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import RouteLoaderWrapper from "./components/RouteLoaderWrapper";

// Pages
import ProfileDashboard from "./components/page/ProfileDashboard";
import HeroCarousel from "./components/HeroCarousel";
import BrandCarousel from "./components/BrandCarousel";
import AllProducts from "./components/page/AllProductPage";
import ProductDetail from "./components/page/ProductDetail";
import CategoryTabs from "./components/CategorySection";
import AllCategory from "./components/page/AllCategories";
import CartPage from "./components/page/CartPage";
import CheckoutPage from "./components/page/CheckoutPage";
import WishlistPage from "./components/page/WishlistPage";
import OrderConfirmation from "./components/page/OrderConfirmation";
import AuthPage from "./components/page/AuthPage";
import Orders from "./components/page/OrdersPage";
import OrderDetailPage from "./components/page/OrderDetailPage";





// Sections
import FeaturesSection from "./components/FeaturesSection";
import StatsSection from "./components/StatsSection";
import Testimonials from "./components/Testimonials";
import NewsletterSignup from "./components/NewsletterSignup";
import CTA from "./components/CTA";

// Data
import products from "./components/data/products";

function App() {
  const categories = [...new Set(products.map((p) => p.category))];

  return (
    <AuthProvider>
        <OrdersProvider>
      <Router>
        <div className="bg-zinc-950 min-h-screen text-white scroll-smooth selection:bg-cyan-500/20">
          <Navbar />
          <RouteLoaderWrapper>
            <Routes>
              {/* Home */}
              <Route
                path="/"
                element={
                  <ProtectedRoute>
                    <>
                      <HeroCarousel />
                      <main className="bg-zinc-950 text-white min-h-screen">
                        <BrandCarousel />
                      </main>
                      <CategoryTabs />
                      <FeaturesSection />
                      <CTA />
                      <StatsSection />
                      <Testimonials />
                      <NewsletterSignup />
                      <Footer />
                    </>
                  </ProtectedRoute>
                }
              />

              {/* Auth */}
              <Route path="/login" element={<AuthPage />} />
              <Route path="/register" element={<AuthPage />} />

              {/* Shop */}
              <Route path="/products" element={<AllProducts />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/category/:categoryName" element={<AllCategory />} />

              {/* Cart & Orders */}
              <Route path="/cart" element={<CartPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/wishlist" element={<WishlistPage />} />
              <Route path="/order-confirmation" element={<OrderConfirmation />} />

              {/* Profile & Related Pages */}
              <Route
                path="/profile/*"
                element={
                  <AuthWrapper>
                    <ProfileDashboard />
                  </AuthWrapper>
                }
              />
              {/* Orders */}
<Route
  path="/orders"
  element={
    <AuthWrapper>
      <Orders />
    </AuthWrapper>
  }
/>
<Route path="/orders/:id" element={<OrderDetailPage />} />


              {/* 404 */}
              <Route
                path="*"
                element={
                  <div className="p-20 text-center text-zinc-400 font-mono text-xl">
                    404 - Page Not Found
                  </div>
                }
              />
            </Routes>
          </RouteLoaderWrapper>
        </div>
      </Router>
      </OrdersProvider>
    </AuthProvider>
  );
}

// Optional wrapper for profile routes
const AuthWrapper = ({ children }) => {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" />;
  return children;
};

export default App;
