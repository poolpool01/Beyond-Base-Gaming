import React from 'react'
import { FaPlay, FaUserCircle, FaCalendarAlt } from "react-icons/fa";

function TrandingCard({ image, title, desc, user, date }) {
    return (
        <div className='w-full'>
            <div className='flex relative group  overflow-hidden rounded-sm '>
                <img
                    src={image}
                    className='w-full h-[380] object-cover '
                    alt=""
                />
                <div className='absolute inset-0 bg-black/50  group-hover:bg-black/20 transition-colors duration-300'></div>

                <div
                    className='absolute  bg-white/40 rounded-full px-4 py-4 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
                    cursor-pointer hover:scale-105 transition-all duration-150'
                >
                    <FaPlay className='text-white' />
                </div>
            </div>

            <div className='flex flex-col gap-3 my-10'>
                <div className='bg-white/40 rounded-sm px-2 py-2 w-fit'>
                    <h3 className='text-[13px] text-white font-semibold'>{title}</h3>
                </div>

                <p className='text-[28px] text-white font-bold'>
                    {desc}
                </p>

                <div className='flex items-center flex-row text-[13px] text-[#BACCE1] font-semibold gap-2'>
                    <FaUserCircle/>
                    <p>{user}</p>
                    <FaCalendarAlt/>
                    <p>{date}</p>
                </div>
            </div>
        </div>

    )
}

export default TrandingCard
