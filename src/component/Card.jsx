import Image from 'next/image'
import React from 'react'

export default function Card() {
  return (
    <div className="bg-white">
      {/* Header Section */}
      <div className="text-center px-4 sm:px-8 py-16">
        <h1 className="font-serif text-3xl sm:text-4xl font-bold">News that helps</h1>
        <p className="text-base sm:text-lg text-gray-600 mt-3">
          With lots of unique blocks, you can easily build a page without <br className="hidden sm:block" />
          coding. Build your next landing page.
        </p>
      </div>

      {/* News Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 px-4 sm:px-8 pb-16 place-items-center">
        {[
          { src: "/IMG.png", alt: "News 1" },
          { src: "/Bitmap (1).png", alt: "News 2" },
          { src: "/IMG (1).png", alt: "News 3" }
        ].map((item, idx) => (
          <div key={idx} className="bg-white shadow-md rounded-lg overflow-hidden max-w-xs w-full">
            <Image
              src={item.src}
              alt={item.alt}
              width={350}
              height={301}
              className="w-full h-auto object-cover"
            />
            <div className="p-4 space-y-2">
              <p className="text-sm text-gray-500">Career</p>
              <h2 className="text-lg font-bold">
                How to win any job you want. <br />
                Get started with 5 steps.
              </h2>
            </div>
          </div>
        ))}
      </div>

      {/* Newsletter Section */}
      <div className="text-center px-4 sm:px-8 py-16 bg-gray-50">
        <div className="flex justify-center">
          <div className="w-[78px] h-[78px] rounded-full bg-[#68D585] flex items-center justify-center text-3xl">
            ✉️
          </div>
        </div>

        <div className="mt-6 space-y-4 max-w-2xl mx-auto">
          <h2 className="font-serif text-3xl font-bold">Get our Latest Updates</h2>
          <p className="text-gray-600 text-base sm:text-lg">
            With lots of unique blocks, you can easily build a page <br className="hidden sm:block" />
            without coding. Build your next landing page.
          </p>

          {/* Subscription Form */}
          <form className="flex flex-col sm:flex-row gap-3 justify-center items-center mt-4">
            <input
              type="email"
              required
              placeholder="Enter your email"
              className="px-4 py-2 w-full sm:w-[300px] rounded-md border border-gray-300 focus:outline-none"
            />
            <button
              type="submit"
              className="px-6 py-2 w-full sm:w-auto bg-blue-700 text-white rounded-md hover:bg-blue-800 transition"
            >
              Subscribe
            </button>
          </form>

          <p className="text-sm text-gray-500 mt-4">
            We’ll never share your details with third parties. <br />
            View our Privacy Policy for more info.
          </p>
        </div>
      </div>
    </div>
  )
}
