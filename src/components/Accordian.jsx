import React from 'react'
import {useState} from 'react'

const Accordian = () => {
   
  const items = [
    { question: "What is js?", answer: "js stands for..." },
    { question: "How long is the course?", answer: "The course takes..." },
    { question: "Is it online?", answer: "Yes, fully online..." },
  ]

const[openIndex, setOpenIndex] = useState(null);

const handleToggle = (index)=> {

    setOpenIndex(openIndex === index ? null : index);
}

  return (

    <div className="max-w-screen w-full spacing">
        <div className="container mx-auto px-8">
          <div className="mb-4">
              <h2 className="md:text-6xl text-3xl font-bold text-center mb-4">Got Questions?</h2>
              <p className="text-gray-600 text-center  text-lg font-medium">Get clear answers about TEFL courses, certification, teaching jobs, and everything in between.</p>
          </div>
        
          <div>
            {items.map((item, index)=>{
               return <div className="bg-yellow px-6 mb-4 py-2 rounded-xl" key={index}>
                <button className="w-full text-left py-4  text-md  font-medium outline-none  hover:cursor-pointer flex justify-between items-center" onClick={()=>handleToggle(index)}>
                    <span>{item.question}</span>
                     <span>{openIndex === index ? "−" : "+"}</span>
                    </button>

                    {/* content only show this index is open */}
                    {openIndex===index && (
                    <div  className="pb-4 text-gray-600">
                        {item.answer}
                    </div>
                    )}
               </div>

            })}

          </div>

       
        </div>
      
    </div>
  )
}

export default Accordian
