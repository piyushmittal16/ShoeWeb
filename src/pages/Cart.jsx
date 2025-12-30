import React from "react";
import { FiTrash2 } from "react-icons/fi";
import { CiCircleMinus, CiCirclePlus } from "react-icons/ci";
import { IoMdSettings } from "react-icons/io";
// 1. Import the hook
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

const Cart = () => {
  // 2. Destructure data and functions from Context
  // We NO LONGER use useState(initialProducts) here.
  const { cartItems, increaseQty, decreaseQty, removeFromCart } = useCart();

  // Calculate Subtotal based on dynamic context data
  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
  const shipping = 10;
  // If cart is empty, shipping should technically be 0
  const total = cartItems.length > 0 ? subtotal + shipping : 0;
  const finalShipping = cartItems.length > 0 ? shipping : 0;

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 uppercase tracking-wide">
          Your Shopping Cart
        </h1>

        <div className="flex flex-col lg:flex-row gap-10">
          {/* LEFT SIDE: Vertical Product List */}
          <div className="flex-1">
            {cartItems.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-xl shadow-sm">
                <p className="text-xl text-gray-500">Your cart is empty.</p>
              </div>
            ) : (
              <div className="flex flex-col gap-6">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col sm:flex-row items-center bg-white p-6 rounded-xl shadow-sm border border-gray-100 transition-all hover:shadow-md"
                  >
                    {/* Image */}
                    <div className="w-full sm:w-40 h-40 flex-shrink-0 overflow-hidden rounded-lg bg-gray-100">
                      <img
                        src={item.img}
                        alt={item.title}
                        className="w-full h-full object-cover object-center"
                      />
                    </div>

                    {/* Details */}
                    <div className="flex-1 w-full sm:ml-6 mt-4 sm:mt-0 flex flex-col justify-between h-40">
                      <div>
                        <div className="flex justify-between items-start">
                          <h3 className="text-xl font-bold text-gray-900">
                            {item.title}
                          </h3>
                          <p className="text-lg font-bold text-gray-900">
                            ${item.price * item.quantity}
                          </p>
                        </div>
                        <p className="text-gray-500 text-sm mt-1">
                          Size: {item.size}
                        </p>

                        <Link to={"/customization"}>
                          <button className="mt-3 flex items-center gap-2 text-sm text-indigo-600 font-medium hover:text-indigo-800 transition">
                            <IoMdSettings size={16} />
                            Customize this item
                          </button>
                        </Link>
                      </div>

                      {/* Controls (Qty & Remove) */}
                      <div className="flex justify-between items-center mt-auto pt-4">
                        <div className="flex items-center border border-gray-300 rounded-lg">
                          {/* Use context functions */}
                          <button
                            onClick={() => decreaseQty(item.id)}
                            className="p-2 hover:bg-gray-100 transition"
                          >
                            <CiCircleMinus
                              size={16}
                              className="text-gray-600"
                            />
                          </button>
                          <span className="px-4 py-1 font-medium text-gray-900">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => increaseQty(item.id)}
                            className="p-2 hover:bg-gray-100 transition"
                          >
                            <CiCirclePlus size={16} className="text-gray-600" />
                          </button>
                        </div>

                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="flex items-center gap-2 text-red-500 hover:text-red-700 font-medium transition text-sm"
                        >
                          <FiTrash2 size={18} />
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT SIDE: Order Summary */}
          <div className="w-full lg:w-96 h-fit bg-white p-8 rounded-xl shadow-lg border border-gray-100 sticky top-10">
            <h2 className="text-xl font-bold text-gray-900 mb-6 border-b pb-4">
              Order Summary
            </h2>

            <div className="flex justify-between mb-4 text-gray-600">
              <span>Subtotal</span>
              <span>${subtotal}</span>
            </div>
            <div className="flex justify-between mb-4 text-gray-600">
              <span>Shipping Estimate</span>
              <span>${finalShipping}</span>
            </div>

            <div className="border-t border-gray-200 pt-4 mt-4">
              <div className="flex justify-between items-center mb-6">
                <span className="text-lg font-bold text-gray-900">
                  Order Total
                </span>
                <span className="text-2xl font-bold text-gray-900">
                  ${total}
                </span>
              </div>

              <button className="w-full bg-black text-white py-4 rounded-lg font-bold hover:bg-gray-800 transition shadow-lg transform hover:-translate-y-1">
                Checkout Now
              </button>

              <p className="text-xs text-center text-gray-500 mt-4">
                Taxes and shipping calculated at checkout.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
