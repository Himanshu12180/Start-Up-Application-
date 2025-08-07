import React from 'react'

export default function Title() {
  return (
    <div className="bg-[#161c2d] text-white py-20 px-4 sm:px-8 lg:px-24">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        
        {/* Left Section */}
        <div className="space-y-4">
          <h1 className="font-serif text-3xl sm:text-4xl font-bold">
            Jobs by category
          </h1>
          <p className="text-base sm:text-lg text-white text-opacity-80">
            With lots of unique blocks, you can easily <br className="hidden sm:block" />
            build a page without coding.
          </p>
        </div>

        {/* Right Section - Button */}
        <div>
          <button className="text-emerald-400 hover:text-emerald-300 text-base sm:text-lg border border-blue-800 px-6 py-3 rounded-md transition">
            Explore all categories →
          </button>
        </div>
      </div>
    </div>
  )
}
