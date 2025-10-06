import React, { useEffect, useState } from "react";
import image from "../../assets/7-414x576.jpg";
export default function Timer() {
  const [timeLeft, setTimeLeft] = useState({
    days: 11,
    hours: 23,
    minutes: 27,
    seconds: 15,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { days, hours, minutes, seconds } = prev;

        if (seconds > 0) seconds--;
        else {
          seconds = 59;
          if (minutes > 0) minutes--;
          else {
            minutes = 59;
            if (hours > 0) hours--;
            else {
              hours = 23;
              if (days > 0) days--;
            }
          }
        }
        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-10 bg-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center px-4">
        <div>
          <p className="text-teal-600 font-medium">Featured Product</p>
          <h2 className="text-4xl font-bold mt-2">Ulina Fashionable Jeans</h2>
          <p className="text-gray-600 mt-3">
            Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
            nisi ut aliquip ex ea commodo consequa uis aute irure dolor
          </p>

          <div className="flex items-center mt-5 gap-4">
            <span className="text-3xl font-bold text-teal-700">$199</span>
            <span className="line-through text-gray-400 text-xl">$399</span>
            <button className="bg-teal-600 hover:bg-teal-700 text-white px-6 py-2 rounded-full font-semibold">
              BUY NOW
            </button>
          </div>

          <p className="mt-6 text-gray-800 font-medium">Ends in</p>
          <div className="flex gap-4 mt-2">
            <div className="w-14 h-14 bg-white shadow rounded-full flex flex-col items-center justify-center">
              <span className="font-bold">
                {timeLeft.days.toString().padStart(2, "0")}
              </span>
              <span className="text-xs">Days</span>
            </div>
            <div className="w-14 h-14 bg-white shadow rounded-full flex flex-col items-center justify-center">
              <span className="font-bold">
                {timeLeft.hours.toString().padStart(2, "0")}
              </span>
              <span className="text-xs">Hrs</span>
            </div>
            <div className="w-14 h-14 bg-white shadow rounded-full flex flex-col items-center justify-center">
              <span className="font-bold">
                {timeLeft.minutes.toString().padStart(2, "0")}
              </span>
              <span className="text-xs">Min</span>
            </div>
            <div className="w-14 h-14 bg-white shadow rounded-full flex flex-col items-center justify-center">
              <span className="font-bold">
                {timeLeft.seconds.toString().padStart(2, "0")}
              </span>
              <span className="text-xs">Sec</span>
            </div>
          </div>
        </div>

        <div className="flex justify-center">
          <img
            src={image} 
            alt="Ulina Fashionable Jeans"
            className="max-w-sm object-cover"
          />
        </div>
      </div>
    </section>
  );
}
