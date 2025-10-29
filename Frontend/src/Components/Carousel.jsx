import React, { useState } from 'react'
import { FaArrowAltCircleLeft } from "react-icons/fa";
import { FaArrowAltCircleRight } from "react-icons/fa";

const Carousel = () => {

    const[current, setCurrent] = useState(0);

    let slides = [
        'https://assets-in-gm.bmscdn.com/promotions/cms/creatives/1759228158093_30thsepjohnmayerdesktop.jpg',
        'https://assets-in-gm.bmscdn.com/promotions/cms/creatives/1747203230583_snowkingdomdesktopcarouselche.jpg',
        'https://assets-in-gm.bmscdn.com/promotions/cms/creatives/1761113053856_travisscott22ndweb.jpg',
        'https://assets-in-gm.bmscdn.com/promotions/cms/creatives/1760430005960_popccweb.jpg'
    ]


    const prevSlide = () => {

        current === 0 ? setCurrent (slides.length -1) : setCurrent(current -1)
    }

    const nextSlide =()=>{
        current === slides.length -1 ? setCurrent (0) : setCurrent(current +1)
    }



  

    return (
        <div className='overflow-hidden relative top-0 w-full '> 
          <div className='flex transition ease-out duration-500' style={{transform: `translateX(-${current * 100}%)`}}>
          {
            slides.map((slide, index)=>{
                return<>
              
                <img key={index} src={slide} className='w-full object-cover flex-shrink-0'/>

                
                </>
                
            })
          }
          </div>
           <div className='absolute h-full w-full flex justify-between top-0 left-0 items-center px-4 text-white px-10 text-3xl' >
            <button onClick={prevSlide}>
                <FaArrowAltCircleLeft  />
            </button>
            <button onClick={nextSlide}>
                <FaArrowAltCircleRight />
            </button>
           </div>
            <div className='absolute bottom-0 py-2 flex justify-center w-full gap-2'>
                {
                    slides.map((slide, index)=>{
                        return (<div 
                        onClick={()=>setCurrent(index)}
                        key={index} className={`rounded-full h-3 w-3 ${index === current ? "bg-gray-500" : "bg-white"}  `}/>)

                    })
                }
                
                
               
            </div>
        </div>
      
    )


}

export default Carousel