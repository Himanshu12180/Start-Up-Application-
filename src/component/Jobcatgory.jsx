import React from 'react'

export default function Jobcatgory({ title, jobs, active }) {
    return (
        <>
            <div>
                <div
                    className={`rounded-lg p-6 shadow-md transition-all duration-300 cursor-pointer w-full ${active
                        ? "bg-indigo-600 text-white"
                        : "bg-white text-black hover:bg-gray-100"
                        }`}
                >
                    <div className="flex justify-between items-center">
                        <div>
                            <h3 className="text-lg font-semibold">{title}</h3>
                            <p className="text-sm opacity-70">{jobs} Jobs</p>
                        </div>
                        {active && (
                            <button className="bg-white text-indigo-600 rounded-full w-8 h-8 flex items-center justify-center">
                                →
                            </button>
                        )}
                    </div>
                </div>
            </div>


        </>
    )
}
