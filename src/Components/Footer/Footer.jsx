import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-700 text-gray-200 pt-12 pb-6">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <h2 className="text-2xl font-bold mb-3">Ulina</h2>
          <p className="text-sm mb-4">
            Quis nostrud exercitation ullamc boris nisi ut aliquip ex ea commodo
            conse.
          </p>
          <div className="flex items-center bg-gray-600 rounded">
            <input
              type="email"
              placeholder="Your email here"
              className="flex-1 px-3 py-2 bg-transparent text-sm outline-none"
            />
            <button className="px-3 text-white">
              {/* Email Icon */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M16 12H8m8-4H8m8 8H8M21 12c0 4.418-3.582 8-8 8s-8-3.582-8-8 3.582-8 8-8 8 3.582 8 8z"
                />
              </svg>
            </button>
          </div>

          <div className="flex gap-3 mt-4">
            <a href="#" className="bg-white text-gray-700 p-2 rounded-full">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M22 12a10 10 0 1 0-11.5 9.95v-7.05h-2v-2.9h2V9.8c0-2 1.2-3.1 3-3.1.9 0 1.8.15 1.8.15v2h-1c-1 0-1.3.6-1.3 1.2v1.9h2.3l-.4 2.9h-1.9V21.95A10 10 0 0 0 22 12z" />
              </svg>
            </a>
            <a href="#" className="bg-white text-gray-700 p-2 rounded-full">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.23 4.23 0 0 0 1.85-2.34 8.48 8.48 0 0 1-2.7 1.03 4.21 4.21 0 0 0-7.3 3.84A11.95 11.95 0 0 1 3.1 4.85a4.19 4.19 0 0 0 1.3 5.63 4.19 4.19 0 0 1-1.91-.53v.05a4.22 4.22 0 0 0 3.38 4.13 4.2 4.2 0 0 1-1.9.07 4.22 4.22 0 0 0 3.95 2.93A8.47 8.47 0 0 1 2 19.54 11.93 11.93 0 0 0 8.29 21c7.55 0 11.68-6.26 11.68-11.68 0-.18 0-.36-.01-.54A8.35 8.35 0 0 0 22.46 6z" />
              </svg>
            </a>
            <a href="#" className="bg-white text-gray-700 p-2 rounded-full">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M19 0h-14c-2.76 0-5 2.24-5 5v14c0 2.76 2.24 5 5 5h14c2.76 0 5-2.24 5-5v-14c0-2.76-2.24-5-5-5zm-11 19h-3v-10h3v10zm-1.5-11.45c-.96 0-1.75-.79-1.75-1.75s.79-1.75 1.75-1.75 1.75.79 1.75 1.75-.79 1.75-1.75 1.75zm13.5 11.45h-3v-5.5c0-1.38-.02-3.15-1.92-3.15-1.92 0-2.22 1.49-2.22 3.04v5.61h-3v-10h2.88v1.37h.04c.4-.76 1.37-1.55 2.83-1.55 3.03 0 3.59 1.99 3.59 4.57v5.61z" />
              </svg>
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-3">Address</h3>
          <ul className="space-y-2 text-sm">
            <li>📍 20, Awesome Road, New York, Usa 4D BS3</li>
            <li>📞 +123 456 7890</li>
            <li>✉ hello@ulina.com</li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-3">Useful Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#">Shop Coupon</a>
            </li>
            <li>
              <a href="#">About us</a>
            </li>
            <li>
              <a href="#">Career</a>
            </li>
            <li>
              <a href="#">Supports</a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-3">Categories</h3>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <a href="#">Men</a>
            <a href="#">Women</a>
            <a href="#">Kids</a>
            <a href="#">Accessories</a>
            <a href="#">Bags</a>
            <a href="#">Jewellery</a>
            <a href="#">Cloths</a>
            <a href="#">Beauty Items</a>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-600 mt-8 pt-4 flex flex-col md:flex-row items-center justify-between px-6">
        <p className="text-sm">
          All rights reserved <span className="font-bold">Ulina</span> © 2025
        </p>
        <div className="flex gap-6 mt-3 md:mt-0 text-sm">
          <a href="#">Terms & Condition</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Legal</a>
        </div>
      </div>
    </footer>
  );
}
