import React from 'react'
import { FaCalendarAlt, FaClock } from 'react-icons/fa'

function BestNewsCards({ image, action, title, date, time, desc, read }) {
    return (
        <div className='w-full'>
            <div className='flex flex-col md:flex-row gap-5'>
                <img src={image} className='w-full md:w-[440px] rounded-sm   h-[300px] object-cover' alt="" />

                <div className='flex flex-col gap-3 '>
                    <div className='bg-[#F4796C] rounded-sm w-fit px-3 py-1'>
                        <h3 className='text-white text-[13px] font-semibold'>
                            {action}
                        </h3>
                    </div>

                    <p className='text-[22px] text-[#183354] font-bold'>
                        {title}
                    </p>


                    <div className='flex flex-row items-center gap-2 text-[#6D757F] font-semibold text-[13px] '>
                        <FaCalendarAlt />
                        <p>{date}</p>
                        <FaClock />
                        <p>{time}</p>
                    </div>

                    <p className='text-[#545E69] text-[16px]'>
                        {desc}
                    </p>

                    <button className='cursor-pointer bg-white border border-gray-400 rounded-sm px-4 py-2 w-fit text-[14px] text-[#183354] font-semibold '>
                        {read}
                    </button>

                </div>
            </div>
        </div>
    )
}

export default BestNewsCards
