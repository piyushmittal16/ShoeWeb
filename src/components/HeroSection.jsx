import React, { useRef, useEffect } from "react";
import gsap from "gsap";

const HeroSection = () => {
  const textRef = useRef(null);

  useEffect(() => {
    // Animate the text from invisible to visible
    gsap.fromTo(
      textRef.current,
      {
        opacity: 0,
        y: 50,
        scale: 0.9,
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 2.5,
        ease: "power3.out",
        delay: 0.5,
      }
    );
  }, []);

  return (
    // FIXED: Changed 'w-screen' to 'w-full' to prevent horizontal scrollbar
    <div className="relative w-full h-screen overflow-hidden flex justify-center items-center">
      {/* Background Video */}
      <video
        src="/Sneaker_Showcase_Video_Generation.mp4"
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover -z-10"
      />

      {/* Overlay Content (I added this back so the code is complete) */}
      <h1
        ref={textRef}
        className="text-gray/40 text-5xl md:text-9xl font-bold z-10 mix-blend-overlay opacity-0 text-center"
      >
        STEP INTO LUXURY
      </h1>
    </div>
  );
};

export default HeroSection;
