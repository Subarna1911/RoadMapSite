import React from 'react'

const Button = () => {
  return (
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
  )
}

export default Button
