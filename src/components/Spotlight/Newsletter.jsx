import React from "react"
import { FiMail, FiArrowUpRight } from "react-icons/fi"

function Newsletter() {
  return (
    <div className="relative bg-[#1f3a5a] rounded-lg px-8 py-12 text-center text-white mt-8">

      {/* Icon */}
      <div className="absolute top-[25%] left-1/2 -translate-x-1/2 -translate-y-1/2 flex justify-center text-5xl opacity-30 mb-4">
        <FiMail />
      </div>

      {/* Title */}
      <h2 className="text-2xl font-bold mb-3">
        Daily Newsletter
      </h2>

      {/* Description */}
      <p className="text-gray-200 text-sm mb-8 leading-relaxed">
        Get All The Top Stories From <br/>
        Blogs To Keep Track.
      </p>

      {/* Input */}
      <div className="flex items-center bg-[#f07463] rounded-md overflow-hidden">

        <input
          type="email"
          placeholder="Enter your e-mail"
          className="flex-1 bg-transparent px-4 py-3 text-white placeholder-white outline-none"
        />

        <button className="px-4 text-xl">
          <FiArrowUpRight />
        </button>

      </div>

    </div>
  )
}

export default Newsletter