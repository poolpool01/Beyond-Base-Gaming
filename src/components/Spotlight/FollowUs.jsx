import React from 'react'

function FollowUs({ icon, text }) {
  return (
    <>
    <div className='flex items-center justify-center  gap-2 bg-[#E8F1F1] rounded-md py-3 px-3 cursor-pointer hover:scale-105 transition-all duration-100'>
            <span className='text-[13px] text-[#183354]'>
                {icon}
            </span>
            <p className='text-center font-medium text-[13px] text-[#183354]' >
                {text}
            </p>
    </div>

    
    </>
        
  )
}

export default FollowUs
