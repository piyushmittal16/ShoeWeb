import { gsap } from "gsap";
import { useEffect, useRef, useState } from "react";

const shoeImages = {
  blue: {
    mesh: "shoes/Gemini_Generated_Image_ud7r2yud7r2yud7r (1).png",
    leather: "shoes/Gemini_Generated_Image_5kouwq5kouwq5kou.png",
  },
  black: {
    mesh: "shoes/Gemini_Generated_Image_421rd8421rd8421r.png",
    leather: "shoes/blackLeather.png",
  },
  white: {
    mesh: "shoes/Gemini_Generated_Image_npx6v0npx6v0npx6.png",
    leather: "shoes/whitLeather.png",
  },
};

const ProductCustomization360 = () => {
  const [color, setColor] = useState("blue");
  const [material, setMaterial] = useState("mesh");

  const image = shoeImages[color]?.[material];

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-10">
      <div className="grid md:grid-cols-2 gap-20 items-center">
        {/* IMAGE */}
        <div className="flex justify-center">
          {image ? (
            <img
              src={image}
              alt="Customized Shoe"
              className="w-[420px] spin-360"
            />
          ) : (
            <p className="text-red-500">Image not found</p>
          )}
        </div>

        {/* CONTROLS */}
        <div>
          <h2 className="text-3xl font-semibold mb-6">Customize Your Shoe</h2>

          <p className="text-sm text-gray-400 mb-2">Choose Color</p>
          <div className="flex gap-4 mb-6">
            {["blue", "black", "white"].map((c) => (
              <button
                key={c}
                onClick={() => setColor(c)}
                className={`px-5 py-2 rounded-full border
                  ${color === c ? "bg-black text-white" : ""}`}
              >
                {c}
              </button>
            ))}
          </div>

          <p className="text-sm text-gray-400 mb-2">Choose Material</p>
          <div className="flex gap-4">
            {["mesh", "leather"].map((m) => (
              <button
                key={m}
                onClick={() => setMaterial(m)}
                className={`px-5 py-2 rounded-full border
                  ${material === m ? "bg-black text-white" : ""}`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCustomization360;
