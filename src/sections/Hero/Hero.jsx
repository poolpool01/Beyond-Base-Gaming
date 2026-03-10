import React from 'react'
import Hero1 from '../../assets/images/Hero/hero1.png'
import Hero2 from '../../assets/images/Hero/hero2.png'
import { FaUserCircle, FaCalendarAlt, FaClock } from 'react-icons/fa';

function Hero() {
  return (
    <section className='text-white'>
      <div className='w-full mx-auto '>
        <div className='grid grid-cols-1 sm:grid-cols-2'>
            {/* Img Hero1 */}
            <div className='relative group'>
                <div className='relative z-0'>
                    <img 
                        src={Hero1} 
                        alt="" 
                        className='w-full h-[350px] md:h-auto object-cover'
                    />
                    {/* --- ส่วนที่เพิ่ม: Overlay สีดำหม่น  --- */}
                    <div className='absolute inset-0 bg-black/50 '></div>
                </div>
                

                <div className='w-full absolute top-[70%] md:top-[75%] left-1/2 -translate-x-1/2 -translate-y-1/2'>
                   <div className='flex items-center justify-center pt-2 '>
                        <button 
                            className='text-[13px] text-white font-semibold bg-[#F4796C] rounded-[4px] 
                            px-2 py-1 cursor-pointer uppercase transition-all hover:scale-105 ease-in-out'
                         >
                        fighter
                        </button>
                   </div>

                    <div className='flex justify-center items-center '>
                         <h3 className='text-center text-[16px] lg:text-[28px] font-bold'>
                            Mobile Apple Planning Big Mac Redesign 
                            <br/>ander Nigh HalfMacShare
                         </h3>
                    </div>

                    <div className='flex justify-center items-center text-[#BACCE1] text-[13px] font-semibold  gap-3 mt-2'>
                        <FaUserCircle/>
                        <p>BY ADMIN</p>
                        <FaCalendarAlt/>
                        <p>27 AUGUST, 2025</p>
                        <FaClock/>
                        <p>20 MINS</p>
                    </div>
                </div>
            </div>

            {/* Img Hero2 */}
            <div className='relative'>
                <div className='relative z-0'>
                    <img 
                        src={Hero2} 
                        alt="" 
                        className='w-full h-[350px] md:h-auto object-cover'
                    />
                    {/* --- ส่วนที่เพิ่ม: Overlay สีดำหม่น  --- */}
                    <div className='absolute inset-0 bg-black/50 '></div>
                </div>

                <div className='w-full absolute top-[70%] md:top-[75%] left-1/2 -translate-x-1/2 -translate-y-1/2'>
                   <div className='flex items-center justify-center pt-2  '>
                        <button 
                        className='text-[13px] text-white font-semibold bg-[#F4796C] rounded-[4px] 
                    px-2 py-1 cursor-pointer uppercase transition-all hover:scale-105 ease-in-out '
                    >
                        action
                    </button>
                   </div>

                    <div className='flex justify-center items-center '>
                         <h3 className='text-center text-[16px] lg:text-[28px] font-bold'>
                            How To Build A Magazine Layout With
                            <br/>CSS Grid Areas
                         </h3>
                    </div>

                    <div className='flex justify-center items-center text-[#BACCE1] text-[13px] font-semibold gap-3 mt-2'>
                        <FaUserCircle/>
                        <p>BY ADMIN</p>
                        <FaCalendarAlt/>
                        <p>27 AUGUST, 2025</p>
                        <FaClock/>
                        <p>20 MINS</p>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
