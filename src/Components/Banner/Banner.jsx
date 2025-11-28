import React, { useEffect, useState } from "react";
import BannerImage from "../../assets/banner.jpg";

const Banner = () => {
  const initialTime = 5 * 60 * 60;
  const [timeLeft, setTimeLeft] = useState(() => {
    const storedTime = localStorage.getItem("remainingTime");
    return storedTime && parseInt(storedTime, 10) > 0
      ? parseInt(storedTime, 10)
      : initialTime;
  });
  const formatTime = (time) => {
    useEffect(() => {
      if (timeLeft <= 0) return;

      const timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            localStorage.setItem("remainingTime", 0);

            return 0;
          }
          const remainingTime = prev - 1;
          localStorage.setItem("remainingTime", remainingTime);
          return remainingTime;
        });
      }, 1000);
      return () => clearInterval(timer);
    }, [timeLeft]);
    const hours = Math.floor(time / 3600);
    const minutes = Math.floor((time % 3600) / 60);
    const seconds = Math.floor(time % 60);
    return {
      hours: String(hours).padStart(2, "0"),
      minutes: String(minutes).padStart(2, "0"),
      seconds: String(seconds).padStart(2, "0"),
    };
  };

  const { hours, minutes, seconds } = formatTime(timeLeft);

  return (
    <section
      className="mt-[14vh] bg-cover bg-top bg-center h-[60vh] sm:h-[70vh] relative"
      style={{ backgroundImage: `url(${BannerImage})` }}
    >
      <div className="max-w-[1300px] mx-auto px-6 sm:px-12 h-full flex flex-col justify-center gap-3">
        {/* MAIN TITLE */}
        <h1
          className="
            text-red-600 
            uppercase font-bold tracking-tight
            text-5xl sm:text-7xl md:text-9xl
          "
        >
          Big Sale!
        </h1>

        {/* SUBTITLE */}
        <h2
          className="
            text-zinc-800 font-medium
            text-xl sm:text-2xl md:text-3xl
          "
        >
          Up to 50% OFF - Limited Time Only!
        </h2>

        {/* TIMER */}
        <div
          className="
            flex gap-2 sm:gap-3 mt-5 
            text-3xl sm:text-4xl md:text-6xl 
            font-bold text-zinc-800
          "
        >
          <span className="bg-zinc-800 text-white px-3 py-2 rounded">
            {hours}
          </span>
          :
          <span className="bg-zinc-800 text-white px-3 py-2 rounded">
            {minutes}
          </span>
          :
          <span className="bg-zinc-800 text-white px-3 py-2 rounded">
            {seconds}
          </span>
        </div>
      </div>
    </section>
  );
};

export default Banner;
