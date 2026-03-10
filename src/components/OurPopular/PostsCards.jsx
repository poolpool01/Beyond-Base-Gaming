import React from 'react'
import { FaCalendarAlt } from 'react-icons/fa'

function PostsCards({ image, title, decs, date }) {
  return (
    <div className="flex items-center gap-4 ">

      {/* Image */}
      <img
        src={image}
        alt=""
        className="w-[100px] h-[100px] object-cover rounded-lg flex-shrink-0"
      />

      {/* Text */}
      <div className="flex flex-col gap-2">

        {/* Category */}
        <div className="border border-[#B8C1CD] rounded px-2 py-[1px] w-fit">
          <span className="text-[13px] font-semibold text-[#6D757F] uppercase">
            {title}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-[18px] font-bold text-[#183354] leading-snug max-w-[200px]">
          {decs}
        </h3>

        {/* Date */}
        <div className="flex items-center gap-2 text-[#6D757F] text-[13px] font-semibold">
          <FaCalendarAlt />
          <span>{date}</span>
        </div>

      </div>

    </div>
  )
}

export default PostsCards