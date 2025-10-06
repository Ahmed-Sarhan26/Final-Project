import React from "react";

export default function PromoCard({ image, offerText, title, link }) {
  return (
    <div className="relative rounded-xl overflow-hidden">
      <img
        src={image}
        alt={title}
        className="w-full h-full object-cover"
      />
      <div className="absolute top-1/4 left-8 text-left">
        <p className="text-teal-700 text-sm md:text-base font-medium">
          {offerText}
        </p>
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mt-1">
          {title}
        </h2>
        <a
          href={link}
          className="inline-block mt-3 text-teal-700 text-sm md:text-base font-semibold hover:underline"
        >
          SHOP NOW
        </a>
      </div>
    </div>
  );
}
