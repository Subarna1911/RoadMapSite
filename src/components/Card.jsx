import React, { useState } from "react";

const Card = ({ content }) => {
  const [readMore, setReadMore] = useState(false);

  return (
    <div className="relative w-full max-w-sm h-[560px] rounded-3xl overflow-hidden shadow-md flex flex-col">

      {/* Background */}
      <img
        src={content.bgImg}
        alt="card background"
        className="absolute inset-0 w-full h-full object-cover -z-10"
      />
      <div className="absolute inset-0 bg-black/40 -z-10"></div>

      {/* Main Content Area */}
      <div className="relative flex flex-col flex-grow p-8 text-white">

        {/* Center Section */}
        <div className="flex flex-col justify-center flex-grow">

          <div className="bg-white text-black px-3 py-1 rounded-full mb-4 inline-block">
            <p className="text-sm font-medium">{content.cap}</p>
          </div>

          <div className="flex justify-between mb-4 border-b border-white/20 pb-2">
            <p>{content.header}</p>
            <p>{content.price}</p>
          </div>

          {/* Smooth Expand Section */}
          <div>
            <div
              className={`overflow-hidden transition-all duration-500 ease-in-out ${
                readMore ? "max-h-40" : "max-h-16"
              }`}
            >
              <p className="text-sm leading-relaxed">
                {content.details}
              </p>
            </div>

            <button
              onClick={() => setReadMore(prev => !prev)}
              className="text-primary mt-2 text-sm hover:underline"
            >
              {readMore ? "Read Less" : "Read More"}
            </button>
          </div>

        </div>

        {/* Action Buttons - Stay Above Pink Section */}
        <div className="flex flex-col md:flex-row justify-center items-center gap-3 mt-6">
          {content.buttons.map((btn, index) => (
            <a
              key={index}
              href={btn.link}
              className={`rounded-full w-full md:w-60 text-center px-4 py-3 font-semibold text-sm transition ${
                btn.variant === "primary"
                  ? "bg-primary text-white hover:bg-orange-400"
                  : "bg-gray-400 text-white hover:bg-white hover:text-black"
              }`}
            >
              {btn.label}
            </a>
          ))}
        </div>

      </div>

      {/* Pink Footer Section - Always Visible */}
      <div className="relative bg-pink-200 text-black text-center py-4 font-semibold">
        {content.amount}
      </div>

    </div>
  );
};

export default Card;
