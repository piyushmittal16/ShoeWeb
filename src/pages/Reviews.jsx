import { React, useState } from "react";
const products = [
  { id: 1, name: "QR Stand", price: 1200 },
  { id: 2, name: "Premium Stand", price: 1500 },
  { id: 3, name: "QR Plate", price: 900 },
];

const Reviews = () => {
  const [cart, setCart] = useState([]);

  // const handleCart = (item) => {
  //   const existItem = cart.some((cartItem) => cartItem.id === item.id);
  //   console.log(existItem);

  //   if (!existItem) {
  //     setCart((prevCart) => [...prevCart, { ...item, qty: 1 }]);
  //   } else {
  //     setCart((cartItem) =>
  //       cartItem.map((singleItem) =>
  //         singleItem.id === item.id
  //           ? { ...singleItem, qty: singleItem.qty + 1 }
  //           : singleItem
  //       )
  //     );
  //   }
  // };

  // const handleDecrease = (id) => {
  //   setCart((prevCart) =>
  //     prevCart
  //       .map((item) => (item.id === id ? { ...item, qty: item.qty - 1 } : item))
  //       .filter((item) => item.qty > 0)
  //   );
  // };
  const handleCart = (item) => {
    const existItem = cart.some((cartItem) => cartItem.id === item.id);
    console.log(existItem);
    setCart((product) => [...product, item]);
  };
  return (
    <div>
      <div className="flex gap-3 w-full items-center justify-around">
        {products.map((item, index) => {
          return (
            <div key={index}>
              <h1>{item.name}</h1>
              <h2>{item.price}</h2>
              <button
                onClick={() => handleCart(item)}
                className="p-3 bg-black text-white rounded-3xl"
              >
                Add
              </button>
            </div>
          );
        })}
      </div>
      <div className="flex flex-wrap gap-3 w-full items-center">
        {cart.map((item, index) => {
          return (
            <div key={index}>
              <h1>{item.name}</h1>
              <h3>{item.qty}</h3>
              <button
                className="bg-black text-white px-5 p-3 rounded-xl "
                onClick={() => handleDecrease(item.id)}
              >
                remove
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Reviews;
