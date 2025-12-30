import React, { useRef, useEffect } from "react";
import { IoBagHandleOutline } from "react-icons/io5";
import { Link } from "react-router-dom";
import gsap from "gsap";

const Navbar = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      // Animate the Logo
      tl.from(".nav-logo", {
        y: -50,
        opacity: 0,
        duration: 0.6,
        ease: "power3.out",
      });

      // Animate the Links
      tl.from(
        ".nav-link",
        {
          y: -50,
          opacity: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: "power3.out",
        },
        "-=0.3"
      );

      // Animate the Button
      // FIXED: Changed selector from ".nav-button" to ".nav-btn"
      tl.from(
        ".nav-btn",
        {
          y: -50,
          opacity: 0,
          duration: 0.5,
          ease: "power3.out",
        },
        "-=0.3"
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed top-0 left-0 w-full z-50 px-28 py-1 bg-transparent"
    >
      <div className="flex items-center justify-between text-black">
        <img
          src="Gemini_Generated_Image_h7fpssh7fpssh7fp.png"
          alt="logo"
          className="nav-logo w-20"
        />

        <div className="flex justify-around items-center gap-6">
          <ul className="flex gap-10 font-medium">
            <Link to="/" className="nav-link">
              Home
            </Link>
            <Link to="/shop" className="nav-link">
              Shop
            </Link>
            <Link to="/bundle_offers" className="nav-link">
              Bundle Offers
            </Link>
            <Link to="/best_seller" className="nav-link">
              Best Seller
            </Link>
            <Link to="/reviews" className="nav-link">
              Review
            </Link>
            <Link to="/company" className="nav-link">
              Company
            </Link>
          </ul>

          {/* This element has class "nav-btn" */}
          <button className="nav-btn border border-gray-400 hover:ring-1 hover:ring-gray-400 py-1 px-3 rounded-2xl transition-all">
            Shop Now
          </button>
          <Link to={"/cart"}>
            <IoBagHandleOutline />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
