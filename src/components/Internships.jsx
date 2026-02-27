import React from "react";
import InternshipCard from "../components/InternshipCard";
import { internships } from "../constants/data.js";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Internships = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 3,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <div className="w-full py-16">
      <div className="container mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          
          {/* Left Section */}
          <div className="md:col-span-4">
            <p className="text-lg font-medium pb-4">
              <span className="text-blue-400 text-4xl font-bold block">
                Internships:
              </span>
              Find the right internships
            </p>

            <button className="bg-primary px-6 py-3 rounded-full text-white w-48">
              See Internships
            </button>
          </div>

          {/* Right Section */}
          <div className="md:col-span-8">
            <Slider {...settings}>
              {internships.map((intern, index) => (
                <div key={index} className="px-2">
                  <InternshipCard intern={intern} />
                </div>
              ))}
            </Slider>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Internships;