import React from "react";
import banner from "../assets/banner.webp";

const Banner = () => {
  return (
    <div
      className="relative w-full min-h-screen bg-cover bg-center bg-no-repeat flex items-center text-white"
      style={{ backgroundImage: `url(${banner})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative container mx-auto px-6 md:px-8">
        <div className="max-w-3xl space-y-6 py-16">

          <h1 className="text-3xl md:text-6xl font-bold leading-tight">
            TRAVEL. TEACH. LEARN. GET CERTIFIED
          </h1>

          <p className="text-sm md:text-lg">
            I believe in continuous learning and steady growth. I focus on
            upgrading my skills and learning from feedback to become better
            every day.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            
            <button
              className="flex items-center justify-center gap-2
              bg-orange-500 hover:bg-black
              text-white rounded-full
              px-6 py-3
              text-sm md:text-base
              w-full sm:w-auto
              shadow-lg hover:shadow-xl
              transition-all duration-300 outline-none hover:cursor-pointer"
            >
              Explore Courses
              <span>→</span>
            </button>

            <button
              className="flex items-center justify-center gap-2
              bg-green hover:bg-black
              text-white rounded-full
              px-6 py-3
              text-sm md:text-base
              w-full sm:w-auto
              shadow-lg hover:shadow-xl
              transition-all duration-300 outline-none hover:cursor-pointer"
            >
              Discover More
              <span>→</span>
            </button>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
