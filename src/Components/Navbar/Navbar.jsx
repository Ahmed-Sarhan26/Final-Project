
import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

import { v4 as uuidv4 } from "uuid";

export default function Navbar() {
  const cartProducts = useSelector((state) => state.cart);

  const myPages = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
  ];

  return (
    <header className="flex justify-between items-center px-10 py-4 bg-teal-50 shadow-sm">
      <section className="flex items-center gap-2">
        <span className="text-teal-600 font-bold text-2xl">U</span>
        <span className="text-gray-700 text-xl font-semibold">Ulina</span>
      </section>



      <nav className="hidden md:flex gap-6">
        {myPages.map((page) => (
          <Link
            key={uuidv4()}
            to={page.path}
            className="text-gray-600 hover:text-teal-700 font-medium"
          >
            {page.name}
          </Link>
        ))}
      </nav>

      <section className="flex items-center gap-6">
     

        <Link to="/login">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 text-gray-600 hover:text-teal-700 cursor-pointer"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.8}
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.5 20.25a9.75 9.75 0 1115 0v.75H4.5v-.75z" />
          </svg>
        </Link>

        <Link to="/cart" className="relative">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 text-gray-600 hover:text-teal-700 cursor-pointer"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.8}
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.5l1.35 6.75m0 0h12.15m-12.15 0L6.75 19.5h10.5l1.5-9.75M7.5 22.5a.75.75 0 100-1.5.75.75 0 000 1.5zm9 0a.75.75 0 100-1.5.75.75 0 000 1.5z" />
          </svg>
          {cartProducts.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
              {cartProducts.length}
            </span>
          )}
        </Link>

        <div className="flex items-center gap-2 text-gray-700">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 text-teal-700"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.8}
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h1.5a2.25 2.25 0 002.25-2.25v-1.2a1.5 1.5 0 00-1.1-1.45l-4.3-1.1a1.5 1.5 0 00-1.58.43l-.9 1.01a11.048 11.048 0 01-5.28-5.28l1.01-.9a1.5 1.5 0 00.43-1.58l-1.1-4.3A1.5 1.5 0 004.2 4.5h-1.2A2.25 2.25 0 00.75 6.75v0z" />
          </svg>
          <div className="leading-tight text-sm">
            <p className="font-medium">Helpline</p>
            <p className="text-gray-500">+123 - 456 - 7890</p>
          </div>
        </div>
      </section>
    </header>
  );
}
