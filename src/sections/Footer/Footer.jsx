import React from 'react'

function Footer() {
    return (
        <footer className='bg-[#0C1622] text-[#BACCE1] font-sans mt-16'>
            <div className='max-w-7xl mx-auto px-8 py-16'>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8'>
                    
                    {/* Brand Section */}
                    <div className='flex flex-col gap-6'>
                        <div className='flex items-center  gap-2'>
                            {/* Logo จำลอง */}
                            <h1 className='text-3xl text-white font-bold tracking-tight uppercase'>Beyond base</h1>
                        </div>
                        <p className='text-[15px] leading-relaxed max-w-[280px]'>
                            Browned Butter And Brown Sugar<br />
                            Caramelly Goodness, Crispy Edges<br />
                            Thick And Soft Centers And Melty<br />
                            Little Puddles Of Chocolate.
                        </p>
                    </div>

                    {/* Company */}
                    <div className='flex flex-col gap-4 w-fit'>
                        <h3 className='text-white text-[18px] font-bold'>Company</h3>
                        <div className='bg-[#f07663] w-8 h-[3px]'></div>
                        <ul className='flex flex-col gap-3 text-[14px] mt-2'>
                            <li className='hover:text-white transition-colors cursor-pointer'>About Us</li>
                            <li className='hover:text-white transition-colors cursor-pointer'>The Test Kitchen</li>
                            <li className='hover:text-white transition-colors cursor-pointer'>Podcast</li>
                            <li className='hover:text-white transition-colors cursor-pointer'>Events</li>
                            <li className='hover:text-white transition-colors cursor-pointer'>Jobs</li>
                        </ul>
                    </div>

                    {/* Get Help */}
                    <div className='flex flex-col gap-4 w-fit'>
                        <h3 className='text-white text-[18px] font-bold'>Get Help</h3>
                        <div className='bg-[#f07663] w-8 h-[3px]'></div>
                        <ul className='flex flex-col gap-3 text-[14px] mt-2'>
                            <li className='hover:text-white transition-colors cursor-pointer'>Contact & Faq</li>
                            <li className='hover:text-white transition-colors cursor-pointer'>Oders & Returns</li>
                            <li className='hover:text-white transition-colors cursor-pointer'>Gift Cards</li>
                            <li className='hover:text-white transition-colors cursor-pointer'>Register</li>
                            <li className='hover:text-white transition-colors cursor-pointer'>Catalog</li>
                        </ul>
                    </div>

                    {/* Explore */}
                    <div className='flex flex-col gap-4 w-fit'>
                        <h3 className='text-white text-[18px] font-bold'>Explore</h3>
                        <div className='bg-[#f07663] w-8 h-[3px]'></div>
                        <ul className='flex flex-col gap-3 text-[14px] mt-2'>
                            <li className='hover:text-white transition-colors cursor-pointer'>The Shop</li>
                            <li className='hover:text-white transition-colors cursor-pointer'>Recipes</li>
                            <li className='hover:text-white transition-colors cursor-pointer'>Food</li>
                            <li className='hover:text-white transition-colors cursor-pointer'>Travel</li>
                            <li className='hover:text-white transition-colors cursor-pointer'>Hotline</li>
                        </ul>
                    </div>

                    {/* Follow Us */}
                    <div className='flex flex-col gap-4 w-fit'>
                        <h3 className='text-white text-[18px] font-bold'>Follow Us On</h3>
                        <div className='bg-[#f07663] w-8 h-[3px]'></div>
                        <ul className='flex flex-col gap-3 text-[14px] mt-2'>
                            <li className='hover:text-white transition-colors cursor-pointer'>Facebook</li>
                            <li className='hover:text-white transition-colors cursor-pointer'>Twitter</li>
                            <li className='hover:text-white transition-colors cursor-pointer'>Instagram</li>
                            <li className='hover:text-white transition-colors cursor-pointer'>Youtube</li>
                            <li className='hover:text-white transition-colors cursor-pointer'>Pinterest</li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Section */}
            <div className='border-t border-gray-800'>
                <div className='max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[13px] text-gray-500'>
                    <div className='flex gap-2'>
                        <span>Privacy Policy & Terms</span>
                        <span>•</span>
                        <span>Site Credits</span>
                    </div>
                    <div>
                        © 2023 All Rights Reserved
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer




//  <h1 className='text-3xl text-white font-bold tracking-wider uppercase'>beyond base</h1>