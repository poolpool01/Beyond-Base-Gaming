import React from 'react'

function CategoriesCard({ name , image }) {
  return (
    <div className='flex flex-col items-center group cursor-pointer'>
        <div className='relative w-32 h-32 md:w-40 md:h-40 rounded-[45px] overflow-hidden transition-all '>
             <img 
                src={image} 
                alt="" 
                className='w-full h-full object-cover group-hover:scale-110 transition-transform duration-300'
            />
            
            {/* --- ส่วนที่เพิ่ม: Overlay สีดำหม่น --- */}    
            <div className='absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300'></div>

            <div className='absolute top-[70%] left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/40 py-1 px-1 rounded-sm flex items-center justify-center'>
                <h2 className='text-white font-semibold text-[13px] tracking-widest'>{name}</h2>
            </div>
           
        </div>
    </div>
  )
}

export default CategoriesCard
