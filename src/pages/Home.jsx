import React, { useEffect, useRef } from "react";
// 1. Import the hook
import { useCart } from "../context/CartContext";
import HeroSection from "../components/HeroSection";

const Home = () => {
  // 2. Get the addToCart function
  const { addToCart } = useCart();
  const scrollRef = useRef(null);

  // ... (Your existing useEffect for scrolling logic remains exactly the same) ...
  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;
    let animationFrameId;
    const speed = 1;
    const scroll = () => {
      if (
        scrollContainer.scrollLeft + scrollContainer.clientWidth >=
        scrollContainer.scrollWidth
      ) {
        scrollContainer.scrollLeft = 0;
      } else {
        scrollContainer.scrollLeft += speed;
      }
      animationFrameId = requestAnimationFrame(scroll);
    };
    animationFrameId = requestAnimationFrame(scroll);
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  const products = [
    {
      id: 1,
      title: "Air Jordan",
      price: 120,
      img: "https://assets.ajio.com/medias/sys_master/root/20250526/JoWk/6834587c55340d4b4f53cdc9/-174Wx218H-701615855-beige-MODEL.jpg",
    },
    {
      id: 2,
      title: "Nike Air Max",
      price: 140,
      img: "https://www.sanfrissco.com/cdn/shop/files/EC15809WHITE_1_800x.jpg?v=1757595611",
    },
    {
      id: 3,
      title: "Adidas Ultraboost",
      price: 180,
      img: "https://cdn11.bigcommerce.com/s-jhb908xv33/images/stencil/original/products/94311/8884673/e8.cf.96.4661004003806__76310.1765219575.jpg",
    },
    {
      id: 4,
      title: "Puma RS-X",
      price: 110,
      img: "https://img.kwcdn.com/product/fancy/dbc9a15a-418a-4968-b129-530360dc1c00.jpg",
    },
    {
      id: 5,
      title: "New Balance 550",
      price: 130,
      img: "https://www.lloyd.com/im/list-product-desktop-q90-webp/25-005-38_main_1.jpg",
    },
    {
      id: 6,
      title: "Reebok Classic",
      price: 90,
      img: "https://cdn.dsmcdn.com/mnresize/400/-/ty1660/prod/QC/20250410/00/1cd202c5-5ff2-3083-a00d-985bea441f41/1_org_zoom.jpg",
    },
  ];

  // Note: I changed price to Number (120) instead of String ("$120") for easier math in Cart.
  // If you must use strings, parsing will be needed in Cart logic.

  return (
    <div>
      <HeroSection />
      <div className="w-full py-10 bg-white overflow-hidden">
        <h2 className="text-3xl font-bold text-center mb-10 uppercase tracking-wider">
          New Arrivals
        </h2>

        {/* ... Scroll Container & Wrapper ... */}
        <div className="relative w-full overflow-hidden group">
          <div className="flex w-max animate-scroll group-hover:paused">
            {/* ... Loop 1 ... */}
            {products.map((item) => (
              <div
                key={item.id}
                className="w-80 mx-6 flex-shrink-0 bg-gray-50 rounded-xl overflow-hidden shadow-lg border border-gray-100 transition-transform hover:scale-105 duration-300"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-500 text-lg">${item.price}</p>

                  {/* 3. ATTACH ONCLICK EVENT */}
                  <button
                    onClick={() => addToCart(item)}
                    className="mt-4 w-full bg-black text-white py-3 rounded-lg font-medium hover:bg-gray-800 transition"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}

            {/* ... Loop 2 (Duplicates) ... */}
            {products.map((item) => (
              <div
                key={`dup-${item.id}`}
                className="w-80 mx-6 flex-shrink-0 bg-gray-50 rounded-xl overflow-hidden shadow-lg border border-gray-100 transition-transform hover:scale-105 duration-300"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-500 text-lg">${item.price}</p>

                  {/* 3. ATTACH ONCLICK EVENT */}
                  <button
                    onClick={() => addToCart(item)}
                    className="mt-4 w-full bg-black text-white py-3 rounded-lg font-medium hover:bg-gray-800 transition"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* ... Styles ... */}
        <style>{`
        body { overflow-x: hidden; }
        @keyframes scroll { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        .animate-scroll { animation: scroll 30s linear infinite; }
        .paused { animation-play-state: paused; }
      `}</style>
      </div>
    </div>
  );
};

export default Home;
