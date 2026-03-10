import React from 'react'
import { FaCalendarAlt } from 'react-icons/fa'

function SpotCards({ image, title, desc, date }) {
  return (
    <div className="flex items-center gap-8 hover:scale-105 transition-all duration-150 ease-in-out">

      {/* Text */}
      <div className="flex flex-col gap-2">

        {/* Category */}
        <div className="border border-gray-400 rounded-md px-3 py-1 w-fit">
          <h3 className="text-xs font-semibold text-gray-500 uppercase">
            {title}
          </h3>
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-[#183354] leading-snug w-[180px]">
          {desc}
        </h3>

        {/* Date */}
        <div className="flex items-center gap-2 text-[#6D757F] text-sm font-semibold w-[150px] ">
          <FaCalendarAlt />
          <span>{date}</span>
        </div>

      </div>

      {/* Image */}
      <img
        src={image}
        alt=""
        className="w-[150px] h-[150px] object-cover rounded-xl flex-shrink-0 "
      />

    </div>
  )
}

export default SpotCards