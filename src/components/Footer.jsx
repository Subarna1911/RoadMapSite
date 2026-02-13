import React from 'react'

const Footer = () => {

  const date = new Date();
  return (
    <div className="w-full bg-black text-white py-4 ">
      <div className="container mx-auto px-8 ">
         <p className="text-center text-sm"> {date.getFullYear()} @copyright subarna. All rights reserved.</p>
      </div>
     
    </div>
  )
}

export default Footer
