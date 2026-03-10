import React from 'react'
import { FaCalendarAlt, FaClock } from 'react-icons/fa'

function HotNewsCards({image, action, title, date, time}) {
  return (
    <div className='w-full'>
        <div className='flex flex-col gap-3'>
            <img 
                src={image} 
                alt=""
                className='w-[330] h-full object-cover' 
            />

            <div className='w-fit bg-white border border-[#6D757F] py-1 px-1 rounded-sm'>
                <h3 className='text-[13px] text-[#6D757F] font-semibold'>
                    {action}
                </h3>
            </div>

            <p className='text-[20px] text-[#183354] font-bold'>
                {title}
            </p>

            <div className='flex items-center text-[13px] text-[#6D757F] font-semibold gap-2'>
                <FaCalendarAlt/>
                <p>{date}</p>
                <FaClock/>
                <p>{time}</p>
            </div>
            
            

        </div>
        
    </div>
  )
}

export default HotNewsCards
