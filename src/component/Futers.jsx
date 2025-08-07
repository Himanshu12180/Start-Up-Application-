import React from 'react'

export default function Futers() {
  return (
    <>
      {/* Header Section */}
      <div className="bg-white text-black py-20 px-4 sm:px-8 lg:px-24">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div className="space-y-3">
            <h1 className="font-serif text-3xl sm:text-4xl font-bold">Featured Jobs</h1>
            <p className="text-base sm:text-lg text-gray-700">
              With lots of unique blocks, you can easily <br className="hidden sm:block" />
              build a page without coding.
            </p>
          </div>
          <button className="text-emerald-500 border border-emerald-500 hover:bg-emerald-500 hover:text-white px-6 py-2 rounded-md transition duration-200">
            Explore all categories →
          </button>
        </div>
      </div>

      {/* Job Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-4 sm:px-8 lg:px-24 pb-20">
        {[
          {
            type: 'FULL-TIME',
            title: 'Senior Software Engineer',
            location: 'New York, USA',
            company: 'Dorfus',
            icon: 'D',
            color: 'bg-blue-700',
            textColor: 'text-white',
          },
          {
            type: 'REMOTE',
            title: 'Product Designer',
            location: 'Lake Colby, UK',
            company: 'Coworks',
            icon: 'C',
            color: 'bg-[#FB6D45]',
            textColor: 'text-white',
          },
          {
            type: 'PART-TIME',
            title: 'Full-stack Web Developer',
            location: 'Katlynburgh, Sweden',
            company: 'Greener',
            icon: 'G',
            color: 'bg-[#56CD5D]',
            textColor: 'text-black',
          },
          {
            type: 'FULL-TIME',
            title: 'UX Designer',
            location: 'California, USA',
            company: 'Askimat',
            icon: 'A',
            color: 'bg-[#473BF0]',
            textColor: 'text-white',
          },
        ].map((job, index) => (
          <div
            key={index}
            className="bg-white shadow-md rounded-lg p-6 flex flex-col justify-between hover:shadow-xl transition duration-300 border border-gray-100"
          >
            <p
              className={`text-xs font-semibold uppercase tracking-wide ${
                job.type === 'FULL-TIME'
                  ? 'text-green-500'
                  : job.type === 'REMOTE'
                  ? 'text-[#473BF0]'
                  : 'text-red-500'
              }`}
            >
              {job.type}
            </p>

            <h2 className="text-xl font-serif font-bold mt-2">{job.title}</h2>
            <p className="text-gray-500">{job.location}</p>

            <div className="flex items-center space-x-3 mt-auto pt-4">
              <span
                className={`rounded-full ${job.color} ${job.textColor} text-lg px-4 py-2 h-10 w-10 flex items-center justify-center font-bold`}
              >
                {job.icon}
              </span>
              <h2 className="text-lg font-serif font-bold">{job.company}</h2>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
