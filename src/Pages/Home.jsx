import React from "react";
import ProductCard from "./../Components/Cards/ProductCard";
import AllProducts from "../Components/Shop/AllProducts";
import PromoBanners from "./../Components/new/PromoBanners";
import FeaturesSection from "./../Components/new/FeaturesSection";
import Timer from "./../Components/new/Timer";
import womenImg from "../assets/8-3-636x434.jpg";
import menImg from "../assets/9-3-636x434.jpg";
import PromoCard from "./../Components/new/PromoCard";
import banner from "../assets/1-162x281.jpg";
import banner1 from "../assets/2-266x300.jpg";
import banner2 from "../assets/3-2-188x293.jpg";
import banner3 from "../assets/4-1-151x276.jpg";
import HeroBanner from "./../Components/new/HeroBanner";

export default function Home() {
  const banners = [
    {
      title: "Man’s Latest Collection",
      subtitle: "Get 40% Off",
      cta: "SHOP NOW",
      image: banner,
    },
    {
      title: "Best Collection for Stylish Couple",
      subtitle: "Couple Fashion",
      cta: "EXPLORE NOW",
      image: banner1,
    },
    {
      title: "Girl’s Latest Fashion",
      subtitle: "Be Stylish",
      cta: "SHOP NOW",
      image: banner2,
    },
    {
      title: "Discover New Bag Collection",
      subtitle: "New in 2022",
      cta: "SHOP NOW",
      image: banner3,
    },
  ];
  const features = [
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="w-10 h-10 text-teal-600"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M2.25 6.75h13.5v10.5H2.25zM15.75 9h4.5l2.25 3v5.25h-6.75zM6.75 19.5a1.5 1.5 0 110-3 1.5 1.5 0 010 3zm9-1.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z"
          />
        </svg>
      ),
      title: "Free Shipping",
      desc: "Ut enim ad minim veniam liquip ami tomader",
    },
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="w-10 h-10 text-teal-600"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 3.75L4.5 6v6.75c0 4.97 3.582 9.488 8.25 10.5 4.668-1.012 8.25-5.53 8.25-10.5V6l-8.25-2.25z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 12l2.25 2.25L15 9"
          />
        </svg>
      ),
      title: "Secure Payments",
      desc: "Eonim ad minim veniam liquip tomader",
    },
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="w-10 h-10 text-teal-600"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 7.5l4-4m0 0l4 4m-4-4V15a6 6 0 006 6h4.5"
          />
        </svg>
      ),
      title: "Easy Returns",
      desc: "Be enim ad minim veniam liquipa ami tomader",
    },
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="w-10 h-10 text-teal-600"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 6v6h4.5M12 3a9 9 0 100 18 9 9 0 000-18z"
          />
        </svg>
      ),
      title: "24/7 Support",
      desc: "Ut enim ad minim veniam liquip ami tomader",
    },
  ];
  return (
    <div>
      <HeroBanner />
      <FeaturesSection features={features} />
      <PromoBanners banners={banners} />

      <Timer />
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 px-4">
        <PromoCard
          image={womenImg}
          offerText="Get 40% Off"
          title="Women’s New Collection"
          link="#"
        />
        <PromoCard
          image={menImg}
          offerText="Stay Up to Date"
          title="Men’s Trendy Fashion"
          link="#"
        />
      </div>
    </div>
  );
}
