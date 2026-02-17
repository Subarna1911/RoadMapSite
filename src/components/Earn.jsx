import React from "react";
import euro from "../assets/euro-icon.svg";
import animation from "../assets/arrow-animation.webp";

const Earn = () => {
  return (
    <section className="w-full spacing">
      <div className="container mx-auto px-6">
        <div className="md:relative grid grid-cols-1 md:grid-cols-12 gap-6 items-center bg-lightgreen p-8 rounded-2xl">
          <img
            className="hidden md:block md:absolute md:w-16 md:h-16 md:-top-8 md:right-40"
            src={animation}
            alt="animation"
          />
          {/* Icon */}
          <div className="md:col-span-2 flex justify-center md:justify-start">
            <img
              className="object-contain w-16 h-16 md:w-20 md:h-20"
              src={euro}
              alt="Euro icon"
            />
          </div>

          {/* Text */}
          <div className="md:col-span-7 text-center md:text-left">
            <h2 className="font-bold text-2xl md:text-3xl">
              See how much you can earn by learning one skill
            </h2>
            <p className="text-sm py-2 opacity-90">
              Get an estimate of your potential earnings based on country,
              experience, and course level.
            </p>
          </div>

          {/* Button */}
          <div className="md:col-span-3 flex justify-center md:justify-end">
            <button
              className="flex items-center justify-center gap-2
              bg-green hover:bg-black
              text-white rounded-full
              px-6 py-3
              text-sm md:text-base
              w-full sm:w-auto
              shadow-lg hover:shadow-xl
              transition-all duration-300"
            >
              Calculate Your Salary
              <span>→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Earn;
