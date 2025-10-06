
import React from "react";

export default function PromoBanners({ banners }) {
  return (
    <section className="py-8 bg-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 px-4">
        {banners.slice(0, 3).map((banner, index) => (
          <div
            key={index}
            className="relative bg-teal-50 rounded-xl overflow-hidden p-6 flex flex-col justify-between"
          >
            <div className="z-10 relative">
              <p className="text-sm text-teal-600 font-medium">
                {banner.subtitle}
              </p>
              <h3 className="text-2xl font-bold text-gray-900">
                {banner.title}
              </h3>
              <a
                href="#"
                className="inline-block mt-3 text-sm font-semibold text-teal-600 hover:underline"
              >
                &gt; {banner.cta}
              </a>
            </div>
            <img
              src={banner.image}
              alt={banner.title}
              className="absolute bottom-0 right-0 max-h-full object-cover"
            />
          </div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 px-4 mt-6">
        {banners.slice(3).map((banner, index) => (
          <div
            key={index}
            className="relative bg-teal-50 rounded-xl overflow-hidden p-6 flex flex-col justify-between"
          >
            <div className="z-10 relative">
              <p className="text-sm text-teal-600 font-medium">
                {banner.subtitle}
              </p>
              <h3 className="text-2xl font-bold text-gray-900">
                {banner.title}
              </h3>
              <a
                href="#"
                className="inline-block mt-3 text-sm font-semibold text-teal-600 hover:underline"
              >
                &gt; {banner.cta}
              </a>
            </div>
            <img
              src={banner.image}
              alt={banner.title}
              className="absolute bottom-0 right-0 max-h-full object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
