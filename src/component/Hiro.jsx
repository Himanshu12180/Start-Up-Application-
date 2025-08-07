import React from 'react'

function Hiro() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 items-center min-h-screen px-4 sm:px-8 lg:px-24 py-10 gap-10 myclass bg-gray-50">
      
      {/* Left Side Content */}
      <div className="space-y-6 text-center md:text-left">
        <h2 className="text-4xl sm:text-5xl font-serif font-bold">
          Find a dream job <br className="hidden sm:block" />
          that changes life..
        </h2>
        <p className="text-lg sm:text-2xl text-gray-700">
          With lots of unique blocks, you can easily build a page <br className="hidden sm:block" />
          without coding. Build your next job website.
        </p>

        {/* Search Box */}
        <div className="bg-gradient-to-r from-indigo-500 to-blue-500 p-6 rounded-lg max-w-full sm:max-w-xl mx-auto md:mx-0">
          <form className="flex flex-col sm:flex-row gap-4 items-center">
            <input
              type="text"
              placeholder="Job title or keyword"
              className="flex-1 px-4 py-2 rounded-md focus:outline-none text-gray-800 bg-white w-full"
            />
            <select className="px-4 py-2 rounded-md text-gray-800 bg-white w-full sm:w-[180px]">
              <option>City</option>
              <option>Ahmedabad</option>
              <option>Surat</option>
              <option>Delhi</option>
            </select>
            <button
              type="submit"
              className="bg-black text-white px-6 py-2 rounded-md hover:bg-gray-800 w-full sm:w-auto"
            >
              Search
            </button>
          </form>
          <p className="text-sm text-white mt-3 text-left">
            Try Product Designer, Software Engineer etc.
          </p>
        </div>
      </div>

   
    </div>
  )
}

export default Hiro
