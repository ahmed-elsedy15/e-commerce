import BtmHeader from "./components/Header/BtmHeader";
import Topheader from "./components/Header/Topheader";
import Home from "./page/Home/Home";
import { Routes, Route } from "react-router-dom";
import ProductDetails from "./page/productDetails/ProductDetails";
import { Toaster } from "react-hot-toast";
import ScrollToTop from "./components/ScrollToTop";
import { AnimatePresence } from "motion/react";
import CategoryPage from "./page/categoryPage/categoryPage";
import SearchResults from "./page/SearchResults";
import Favorites from "./page/favorites/favorites";
import Products from "./page/Pro/Products";
import Checkout from "./page/cart/Checkout";
import Cart from "./page/cart/Cart";
import Contact from "./page/Contact/Contact";
import Blog from "./page/Blog/Blog";

// صفحة تسجيل الدخول

function App() {
  return (
    <>
      <header>
        <Topheader />
        <BtmHeader />
      </header>

      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: "#b4c9d1ff",
            color: "#fff",
          },
        }}
      />

      <ScrollToTop />
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/search" element={<SearchResults />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/products/:id" element={<ProductDetails />} />
          <Route path="/category/:category" element={<CategoryPage />} />

          {/* ✅ أي لينك مش معروف يروح للهوم */}
          <Route path="*" element={<Home />} />
        </Routes>
      </AnimatePresence>
    </>
  );
}

export default App;
