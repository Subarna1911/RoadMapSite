import React from "react";
import { cardContents } from "../constants/data.js";
import Card from "../components/Card";

const AwardSection = () => {
  return (
    <div className="max-w-screen spacing">
      <div className="container mx-auto px-8">
        <h1 className="mb-8 text-center">
          <span className="block md:text-6xl text-3xl text-black font-bold">
            Award-winning
          </span>
          <span className="md:text-2xl text-xl">Online Courses & Diploma</span>
        </h1>

        <div className="grid justify-center gap-x-2 gap-y-4 md:grid-cols-3 grid-cols-1 flex-wrap">
          {cardContents.map((content, index) => {
            return (
              <div key={index}>
                <Card content={content} />
              </div>
            );
          })}
        </div>
       <div><p className="text-lg text-gray-900 tracking-wide text-center my-8 ">We also offer specialist courses, such as Business English, One-to-one and Online English</p></div>
       <div className="md:flex-row flex flex-col justify-center items-center gap-4">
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
            view specialist courses
              <span>→</span>
        </button>
        <button
              className="flex items-center justify-center gap-2
              bg-white hover:text-white hover:bg-black border  border-gray-500
              text-black rounded-full
              px-6 py-3
              text-sm md:text-base
              w-full sm:w-auto
              shadow-lg hover:shadow-xl
              transition-all duration-300 outline-none hover:cursor-pointer"
            >
            Compare all courses
              <span>→</span>
        </button>
       </div>
      </div>
    </div>
  );
};

export default AwardSection;
