import React from "react";
import image from "../../assets/person_1.jpg"
export default function HeroBanner() {
  return (
    <section className="bg-[#f2f7f6] py-10">
      <div className="container mx-auto flex flex-col md:flex-row items-center">
        <div className="md:w-1/2 text-left px-6">
          <p className="text-teal-700 uppercase tracking-wide text-sm mb-2">
            SUMMER SALE IS ON
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-snug">
            Discover Men’s <br /> Latest Fashion
          </h1>
          <button className="mt-6 px-6 py-3 bg-teal-700 text-white rounded-full hover:bg-teal-800 transition">
            Explore Now
          </button>
        </div>

        {/* Image Section */}
        <div className="md:w-1/2 mt-8 md:mt-0 flex justify-center">
          <img
            src={image}
            alt="Men's Fashion"
            className="w-full max-w-md"
          />
        </div>
      </div>
    </section>
  );
}
