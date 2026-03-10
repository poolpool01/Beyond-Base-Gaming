import React from 'react'
import { FaCalendarAlt, FaClock } from 'react-icons/fa'
function NewsCard({ image, title, desc, date, time }) {
    return (
        <div className='w-full '>
            <div className='relative flex rounded-sm overflow-hidden hover:scale-105 transition-all duration-100 cursor-pointer'>
                <img
                    src={image}
                    alt=""
                    className='w-full h-[320px] object-cover rounded-[10px]'
                />

                {/* --- ส่วนที่เพิ่ม: Overlay สีดำหม่น --- */}    
                <div className='absolute inset-0 bg-black/50 group-hover:bg-black/20 transition-colors duration-300'></div>

                <div className='w-full absolute top-[70%] md:top-[75%] left-1/2 -translate-x-1/2 -translate-y-1/2'>
                    <div className='bg-white/40 rounded-[5px] w-fit py-1 px-2 ml-4'>
                        <h3 className='text-[13px] text-white font-semibold'>
                            {title}
                        </h3>
                    </div>

                    <div className='py-1 px-1 ml-4'>
                        <p className='text-[20px] font-bold text-white'>
                            {desc}
                        </p>
                    </div>

                    <div className='flex gap-2 py-1 px-1 ml-4 text-[13px] text-[#BACCE1] font-semibold'>
                        <FaCalendarAlt/>
                        <p>{date}</p>
                        <FaClock/>
                        <p>{time}</p>
                    </div>

                </div>


            </div>
        </div>
    )
}

export default NewsCard
