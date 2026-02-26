import React, { useState } from "react";

const AbroadCard = ({ teach, size = "normal" }) => {
  const [hovered, setHovered] = useState(false);

  if (!teach) return null;

  return (
    <div
      className={`relative overflow-hidden rounded-2xl cursor-pointer transition-all duration-400 ${
        size === "large" ? "w-112.5" : "w-[320px]"
      } h-110`}
      style={{
        boxShadow: hovered
          ? "0 30px 60px rgba(0,0,0,0.5)"
          : "0 10px 30px rgba(0,0,0,0.3)",
        transform: hovered
          ? "translateY(-8px) scale(1.02)"
          : "translateY(0) scale(1)",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Background Image */}
      <img
        src={teach.image}
        alt={teach.title}
        className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 ${
          hovered ? "scale-110" : "scale-100"
        }`}
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/40 to-transparent" />

      {/* Hover Overlay */}
      <div
        className={`absolute inset-0 bg-linear-to-t from-black/95 via-black/60 to-black/20 transition-opacity duration-400 ${
          hovered ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-end p-6 text-white">
        <h2 className="text-2xl font-semibold">{teach.title}</h2>
        <p className="text-sm mt-2">{teach.category}</p>

        {/* Expand Section */}
        <div
          className={`overflow-hidden transition-all duration-500 ${
            hovered ? "max-h-50 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <p className="mt-3 mb-4 text-sm text-white/80 leading-relaxed">
            {teach.description}
          </p>

          <div className="flex gap-3">
            {teach.stats?.map((stat) => (
              <div
                key={stat.label}
                className="flex-1 bg-white/10 backdrop-blur-md border border-white/20 rounded-lg p-2 text-center"
              >
                <div className="text-sm font-semibold">{stat.value}</div>
                <div className="text-[10px] mt-1 uppercase tracking-wide text-white/60">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
       <button className="w-full py-2.5 rounded-lg bg-white/15 backdrop-blur-sm text-white text-sm font-semibold mt-4 border border-white/25 transition-all duration-300 hover:bg-white hover:text-gray-900 active:scale-95 hiver:cursor-pointer">
  Explore →
</button>

          
        </div>
      

      </div>
    </div>
  );
};

export default AbroadCard;