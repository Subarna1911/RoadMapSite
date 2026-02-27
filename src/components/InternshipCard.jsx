import React from 'react'
import bg from '../assets/edu.jpeg'

const InternshipCard = ({intern}) => {
   
  return (
    <div className="max-w-sm w-full relative overflow-hidden h-100 rounded-lg">
        <img className="absolute inset-0 w-full h-full object-cover -z-10 " src={intern.img} alt="internshipBg" />
        {/* overlay */}
        <div className="bg-black/20 inset-0 absolute -z-10"></div>
        
        {/* content */}
        <div className="p-4 absolute">
            <h2 className="text-xl font-bold">{intern.title}</h2>
            <p className="text-white">{intern.des}</p>
            <button className="bg-white/20 px-2 py-3 rounded-lg text-white backdrop-blur-xs w-full ">Explore</button>
        </div>
       
    </div>
  )
}

export default InternshipCard

