import React, { useState } from "react";
import AbroadCard from "../components/AbroadCard";
import { tabData } from "../constants/data";


const TabSection = () => {
  const [activeTab, setActiveTab] = useState("destinations"); // default tab

  return (
    <div className="w-full spacing bg-yellow">
      <div className="container mx-auto px-8">
        {/* Heading */}
        <div className="p-8 text-center">
          <h2 className="font-bold md:text-6xl text-3xl">
            What Do You Want To Do?
          </h2>
          <div className="text-base py-3">
            <p>
              Everyone’s journey is different - let us help you find your way!
            </p>
            <p>
              Click on the cards to reveal the most suitable courses based on
              your goals.
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex justify-center">
          <div className="bg-gray-100 w-80 text-center mb-10 rounded-lg px-3 py-1 flex justify-center gap-3 ">
            {Object.keys(tabData).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-3 w-full rounded-sm capitalize hover:cursor-pointer ${
                  activeTab === tab ? "bg-black text-white" : "bg-gray-100"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Cards */}
        <div className="flex justify-center items-center gap-4 flex-wrap">
          {tabData[activeTab].map((teach) => (
            <AbroadCard
              key={teach.id}
              teach={teach}
              size={activeTab === "featured" ? "large" : "normal"}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default TabSection;
