import React from 'react'

const Practice = () => {
  return (
  <>
    
     <div className = "flex">
         <div className="flex w-1/2 bg-red-300">div1</div>
     <div className="flex w-1/2 bg-red-500">div2</div>
    </div>

 

    <div className="grid grid-cols-12">
        <div className="col-span-6 bg-green-400">
         <p>hi there!</p>
        </div>

        <div className="col-span-6 bg-purple-400">
        <p>hey move ahead</p>
        </div>
    </div>

      <div className="grid grid-cols-2">
        <div className="bg-yellow-500">
            <h2>hey ther!</h2>
        </div>

        <div className="bg-pink-600">
            hey hello
        </div>

      </div>

      </>
  )
}

export default Practice
