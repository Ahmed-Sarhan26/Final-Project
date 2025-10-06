import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { v4 as uuidv4 } from "uuid";
import CartCard from "../Components/Cards/CartCard";
import { ClearCart } from "../RTX/Slices/CartSlice";
import { saveCartToLocalStorage } from "../RTX/localStorage";
export default function Cart() {
  let cartProducts = useSelector((state) => state.cart);
  let totalPrice = cartProducts.reduce((acc, p) => {
    return (acc += p.price * p.quantity);
  }, 0);

  let dispatch = useDispatch();
  const cart = useSelector((state) => state.cart);

  useEffect(() => {
    saveCartToLocalStorage(cart);
  }, [cart]);

  return cartProducts.length ? (
    <section className="bg-gradient-to-b from-green-50 to-teal-50 min-h-screen p-6">
      <h1 className="text-3xl font-bold text-teal-700 my-8">
        Welcome To Cart
      </h1>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {cartProducts.map((p) => (
          <CartCard product={p} key={uuidv4()} />
        ))}
      </section>

      <section className="flex justify-between items-center mt-5 p-8 border-2 border-teal-300 rounded-2xl shadow-md bg-white">
        <p className="text-2xl text-teal-700 font-semibold">
          Total Price:{" "}
          <span className="text-teal-500">{totalPrice} $</span>
        </p>
        <button
          className="px-4 py-2 rounded-2xl bg-teal-600 text-white hover:bg-teal-400 transition-colors duration-300"
          onClick={() => {
            dispatch(ClearCart());
          }}>
          Clear Cart
        </button>
      </section>
    </section>
  ) : (
    <h1 className="text-3xl font-bold text-teal-700 mt-15">
      No Products In Cart
    </h1>
  );
}
