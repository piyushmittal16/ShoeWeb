import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Bundle_Offers from "./pages/Bundle_Offers";
import Reviews from "./pages/Reviews";
import Company from "./pages/Company";
import Navbar from "./components/Navbar";
import Cart from "./pages/Cart";
import { CartProvider } from "./context/CartContext";
import ProductCustomization from "./pages/ProductCustomization";
import ShoeCanva from "./pages/ShoeCanva";

const App = () => {
  return (
    <div
      
    >
      <CartProvider>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/bundle_offers" element={<Bundle_Offers />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/company" element={<Company />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/customization" element={<ProductCustomization />} />
          <Route path="/shoe_canva" element={<ShoeCanva />} />
        </Routes>
      </CartProvider>
    </div>
  );
};

export default App;

{
  /**
   * 
   * 
   * import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Bundle_Offers from "./pages/Bundle_Offers";
import Reviews from "./pages/Reviews";
import Company from "./pages/Company";
import Navbar from "./components/Navbar";
import "./App.css";

const App = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isFadingOut, setIsFadingOut] = useState(false);

  const startTransition = () => {
    setIsFadingOut(true); // Trigger the fade-out animation
    setTimeout(() => {
      setIsLoading(false); // Remove video from DOM after animation finishes
    }, 800); // This should match your CSS transition time
  };

  return (
    <div>
      {isLoading ? (
        <div className={`video-container ${isFadingOut ? "fade-out" : ""}`}>
          <video
            autoPlay
            muted
            playsInline
            onEnded={startTransition}
            className="intro-video h-screen w-screen border-none "
          >
            <source src="lv_0_20251230114532.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      ) : (
        <div className="website-content">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/bundle_offers" element={<Bundle_Offers />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/company" element={<Company />} />
          </Routes>
        </div>
      )}
    </div>
  );
};

export default App;

   */
}
