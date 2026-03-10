import React from 'react'
import { FaSearch, FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaHeart, FaShoppingBasket, FaUser } from 'react-icons/fa';

function Header() {
  return (
    <header className='w-full bg-[#0b1a31] text-white'>
      <div className='max-w-7xl mx-auto px-4 py-8 flex items-center justify-between '>
        {/* Logo section */}
        <div className='flex items-center '>
            <h1 className='text-3xl font-bold tracking-wider uppercase'>beyond base</h1>
        </div>

        {/* Search section */}
        <div className='hidden md:flex flex-1 justify-end relative mx-10'>
            <input 
                type="text"
                placeholder='Search here ...'
                className='w-[350px] bg-[#15253e] border border-gray-500 rounded-full py-2 px-4 focus:outline-none'
            />
            <FaSearch className='absolute right-4 top-3'/>
        </div>
        
        {/* Social Icons */}
        <div className='flex gap-4 text-sm'>
            <FaFacebook className="hover:text-[#F4796C] cursor-pointer"/>
            <FaTwitter className="hover:text-[#F4796C] cursor-pointer"/>
            <FaInstagram className="hover:text-[#F4796C] cursor-pointer"/>
            <FaLinkedin className="hover:text-[#F4796C] cursor-pointer"/>
        </div>
      </div>
    </header>
  )
}

export default Header
