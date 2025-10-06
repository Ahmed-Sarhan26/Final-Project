import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import { useDispatch } from "react-redux";
import { addToCart } from "../RTX/Slices/CartSlice";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const dispatch = useDispatch();

  useEffect(() => {
    async function getProduct() {
      try {
        const { data } = await axios.get(
          `https://fakestoreapi.com/products/${id}`
        );
        setProduct(data);
      } catch (err) {
        console.error(err);
      }
    }
    getProduct();
  }, [id]);

  if (!product) {
    return (
      <div className="flex justify-center items-center h-screen text-green-900">
        Loading…
      </div>
    );
  }

  const increase = () => setQuantity((q) => q + 1);
  const decrease = () => setQuantity((q) => (q > 1 ? q - 1 : 1));

  const handleAddToCart = () => {
    dispatch(addToCart({ ...product, quantity }));
  };

  return (
    <div className="bg-gray-50 min-h-screen py-10">
      <section className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-8">
        <div className="grid md:grid-cols-2 gap-8">
          {product.image && (
            <div className="flex justify-center">
              <img
                src={product.image}
                alt={product.title}
                className="rounded-xl max-h-[450px] object-contain"
              />
            </div>
          )}

          <div className="flex flex-col gap-4">
            <h2 className="text-3xl font-bold text-[#34394c]">
              {product?.title}
            </h2>

            <div className="flex items-center gap-1 text-yellow-500">
              {Array.from({
                length: Math.round(product?.rating?.rate || 0),
              }).map((_, i) => (
                <svg
                  key={i}
                  className="w-5 h-5 fill-current"
                  viewBox="0 0 20 20"
                >
                  <path d="M10 15l-5.878 3.09L5.64 12.18 1 8.41l6.061-.88L10 2l2.939 5.53L19 8.41l-4.64 3.77 1.518 5.91z" />
                </svg>
              ))}
              <span className="text-sm text-gray-500 ml-2">
                ({product?.rating?.count} reviews)
              </span>
            </div>

            <p className="text-gray-600 leading-relaxed">
              {product?.description}
            </p>

            <p className="text-4xl font-semibold text-[#31797e]">
              ${product?.price}
            </p>

            <p className="text-lg">
              Category:{" "}
              <span className="font-medium capitalize">
                {product?.category}
              </span>
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-gray-300 rounded-full overflow-hidden">
                  <button
                    onClick={decrease}
                    className="px-3 py-2 text-gray-600 hover:bg-gray-100"
                  >
                    -
                  </button>
                  <span className="px-4 text-gray-700">{quantity}</span>
                  <button
                    onClick={increase}
                    className="px-3 py-2 text-gray-600 hover:bg-gray-100"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={handleAddToCart}
                  className="bg-[#c0d1cf] hover:bg-[#7f8495] text-white font-semibold py-3 px-8 rounded-full"
                >
                  ADD TO CART
                </button>

                <button className="border border-gray-300 hover:bg-gray-100 rounded-full p-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="w-5 h-5 text-gray-600"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21 8.25c0-2.485-2.239-4.5-5-4.5-1.657 0-3.092.816-4 2.09C11.092 4.566 9.657 3.75 8 3.75 5.239 3.75 3 5.765 3 8.25c0 7.25 9 11 9 11s9-3.75 9-11z"
                    />
                  </svg>
                </button>
              </div>

              <div className="flex items-center gap-2 text-sm">
                <span className="font-medium text-gray-700">Sku:</span>
                <span className="text-gray-500">3489 JE0765-12</span>
              </div>

              <div className="flex items-center gap-2 text-sm">
                <span className="font-medium text-gray-700">Tags:</span>
                <span className="text-gray-500">Bags, Fashion, Girls</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-3xl font-semibold text-[#34394c] mb-3">
              Product Details
            </h3>
            <p className="text-gray-600">{product?.description}</p>
          </div>
          <div>
            <h3 className="text-3xl font-semibold text-[#34394c] mb-3">
              Product Features
            </h3>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-center gap-2">
                <span className="text-green-700">✔</span> High quality material
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-700">✔</span> Affordable price
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-700">✔</span> Customer rated product
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
