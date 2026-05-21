import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import { ToastProvider } from "./context/ToastContext";
import { ProductProvider } from "./context/ProductContext";
import { CartProvider } from "./context/CartContext";
import { WishlistProvider } from "./context/WishlistContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CartDrawer from "./components/CartDrawer";
import Landing from "./pages/Landing";
import Shop from "./pages/Shop";
import ProductDetails from "./pages/ProductDetails";
import CartPage from "./pages/CartPage";
import WishlistPage from "./pages/WishlistPage";
import Dashboard from "./pages/Dashboard";
import { AnimatePresence } from "framer-motion";

function AppContent() {
  const location = useLocation();

  return (
    <div className="flex flex-col min-h-screen bg-slate-50/40 text-slate-800 dark:bg-[#07080f] dark:text-slate-100 transition-colors duration-300">
      {/* Sticky header navbar */}
      <Navbar />

      {/* Routed contents area */}
      <main className="flex-1 w-full py-6 relative">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Landing />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/wishlist" element={<WishlistPage />} />
            <Route path="/dashboard" element={<Dashboard />} />
            {/* Fallback route */}
            <Route path="*" element={<Shop />} />
          </Routes>
        </AnimatePresence>
      </main>

      {/* Global overlay elements */}
      <CartDrawer />

      {/* Sticky footer */}
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <ThemeProvider>
          <ProductProvider>
            <CartProvider>
              <WishlistProvider>
                <AppContent />
              </WishlistProvider>
            </CartProvider>
          </ProductProvider>
        </ThemeProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}