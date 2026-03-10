import React from 'react'
import { FaUserCircle, FaCalendarAlt, FaClock } from 'react-icons/fa'

function SpotCard({ image, title, desc, user, date, time }) {
  return (
    <div className="w-full ">

      {/* Image */}
      <img
        src={image}
        alt=""
        className="w-full h-[320px] md:h-[360px] object-cover rounded-xl"
      />

      {/* Category */}
      <div className="mt-6">
        <div className="border border-gray-400 rounded-md px-3 py-1 w-fit">
          <h3 className="text-xs font-semibold text-gray-500 uppercase">
            {title}
          </h3>
        </div>
      </div>

      {/* Title */}
      <h2 className="mt-3 text-2xl md:text-3xl font-bold text-[#183354] leading-snug">
        {desc}
      </h2>

      {/* Meta */}
      <div className="flex items-center gap-4 mt-3 text-[#6D757F] text-[13px] font-semibold">
        <FaUserCircle />
        <span>{user}</span>

        <FaCalendarAlt />
        <span>{date}</span>

        <FaClock />
        <span>{time}</span>
      </div>

    </div>
  )
}

export default SpotCard