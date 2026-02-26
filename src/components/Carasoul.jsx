import React, { useState } from "react";
import strip from "../assets/orang-bg-strip-scaled.png";
import { accreditations } from "../constants/data.js";

const Carasoul = () => {
  const items = [...accreditations, ...accreditations];
  const [paused, setPaused] = useState(false);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative w-full overflow-hidden bg-cover bg-no-repeat h-20 flex items-center gap-8 "
      style={{ backgroundImage: `url(${strip})` }}
    >
     
      {/* Track */}
      <div
        className={`flex w-max gap-10 px-4 whitespace-nowrap ${
          paused ? "animate-none hover:cursor-pointer" : "animate-scroll"
        }`}
      >
        {items.map((item, index) => (
          <div
            key={index}
            className="text-white text-sm uppercase font-semibold  tracking-widest"
          >
            {item.name}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Carasoul;