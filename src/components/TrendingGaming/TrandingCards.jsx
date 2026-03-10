import React from 'react'
import { FaPlay, FaUserCircle, FaCalendarAlt } from "react-icons/fa";

function TrandingCards({ image, title, desc, user, date }) {
  return (
    <div className='w-full relative grid grid-cols-1 lg:grid-cols-2 gap-5'>

        <div className='flex relative group overflow-hidden rounded-sm '>
            <img 
                src={image} 
                className='w-full object-cover'
                alt="" 
            />

            <div className='absolute inset-0 bg-black/50  group-hover:bg-black/20 transition-colors duration-300'></div>

            <div className='absolute bg-white/40 px-4 py-4 rounded-full top-1/2 left-[50%] -translate-x-1/2 -translate-y-1/2
            cursor-pointer hover:scale-105 transition-all duration-150'
            >
                <FaPlay className='text-white'/>
            </div>

           
        </div>

        <div className='flex flex-col gap-3 ml-5 '>
            <div className='px-2 py-2 bg-white/40 rounded-sm w-fit'>
                <h3 className='text-[13px] text-white font-semibold'>
                    {title}
                </h3>
            </div>

            <p className='text-white text-[22px] font-bold'>
                {desc}
            </p>

            <div className='flex gap-2 text-[13px] text-[#BACCE1] font-semibold '>
                <FaUserCircle/>
                <p>{user}</p>
                <FaCalendarAlt/>
                <p>{date}</p>
            </div>
       
        </div>
    </div>
  )
}

export default TrandingCards
