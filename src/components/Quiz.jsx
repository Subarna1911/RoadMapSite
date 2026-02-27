import React from 'react'

const Quiz = () => {
  return (
    <div className="w-full spacing">
      <div className="container px-8 mx-auto">
        <div className="bg-lightgreen  h-33 px-6 py-4 grid grid-cols-12 rounded-2xl items-center gap-4">

          <div className="col-span-9">
            <div className="flex items-center  gap-8 ">
              <p className="col-span-4">logo</p>
              <h3>Not sure which TEFL course is right for you? Take our quick test to find your perfect match.</h3>
            </div>
          </div>

          <div className="col-span-3">
            <button className="bg-primary text-white px-2 py-3 rounded-lg w-full">
              Take the Quiz
            </button>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Quiz