import React, { useState } from 'react'
import { FaAngleDown, FaHeart, FaShoppingBasket, FaUser } from "react-icons/fa";


function Navbar() {
    return (
        <nav className='w-full bg-[#183354] text-white'>
            <div className=' max-w-7xl mx-auto px-4 py-4 flex flex-col gap-5 md:flex-row items-center justify-between'>
                {/* Menu Links */}
                <ul className='flex flex-col md:flex-row gap-6'>
                    <li><a href="#" className='flex items-center gap-1 hover:text-[#F4796C]'>Home <FaAngleDown size={12} /></a></li>
                    <li><a href="#" className='flex items-center gap-1 hover:text-[#F4796C]'>About Us</a></li>
                    <li><a href="#" className='flex items-center gap-1 hover:text-[#F4796C]'>Features<FaAngleDown size={12} /></a></li>
                    <li><a href="#" className='flex items-center gap-1 hover:text-[#F4796C]'>Categories<FaAngleDown size={12} /></a></li>
                    <li><a href="#" className='flex items-center gap-1 hover:text-[#F4796C]'>Contact</a></li>
                </ul>

                {/* User Actions */}
                <div className='hidden flex flex-col items-center md:flex-row md:flex gap-4'>
                    <div className='relative cursor-pointer'>
                        <FaHeart />
                        <span className='absolute -top-2 -right-2 bg-[#F4796C] rounded-full text-[10px] px-1 '>0</span>
                    </div>

                    <div className='relative cursor-pointer'>
                        <FaShoppingBasket />
                         <span className='absolute -top-2 -right-2 bg-[#F4796C] rounded-full text-[10px] px-1 '>0</span>
                    </div>

                    <div className='flex items-center gap-2 cursor-pointer '>
                        <FaUser />
                        <h3 className='text-[16px] font-semibold'>Sign in</h3>
                    </div>
                </div>

               
            </div>
        </nav>
    )
}

export default Navbar
