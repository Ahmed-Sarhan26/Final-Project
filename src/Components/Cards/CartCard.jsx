import React from "react";
import { removeFromCart, increaseQuantity, decreaseQuantity } from "../../RTX/Slices/CartSlice";
import { useDispatch } from "react-redux";

export default function CartCard({ product }) {
  let dispatch = useDispatch();

  return (
    <section className="flex flex-col gap-3 p-4 border-2 border-teal-300 rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 bg-white">
      <img
        src={product.image}
        alt={product.title}
        className="w-full h-48 rounded-lg bg-teal-50 object-cover"
      />

      <h2 className="text-lg font-bold text-teal-700">{product.title}</h2>
      <p className="text-sm text-gray-600 line-clamp-2">{product.description}</p>

      <section className="flex items-center justify-between">
        <p className="text-lg font-semibold text-teal-700">
          Price: <span className="text-teal-500">{product.price}$</span>
        </p>
        <div className="flex items-center gap-2">
          <button
            className="px-2 py-1 bg-teal-200 rounded-md hover:bg-teal-300"
            onClick={() => dispatch(decreaseQuantity(product))}
          >
            -
          </button>
          <span className="text-lg font-semibold text-teal-700">
            {product.quantity}
          </span>
          <button
            className="px-2 py-1 bg-teal-200 rounded-md hover:bg-teal-300"
            onClick={() => dispatch(increaseQuantity(product))}
          >
            +
          </button>
        </div>
      </section>

      <button
        className="px-4 py-2 rounded-2xl bg-red-500 text-white hover:bg-red-400 transition-colors duration-300"
        onClick={() => {
          dispatch(removeFromCart(product));
        }}
      >
        Remove From Cart
      </button>
    </section>
  );
}
