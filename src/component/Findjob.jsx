import Image from 'next/image'
import React from 'react'

export default function Findjob() {
  return (
    <>
      <div className='text-center p-28'>
        <h1 className='font-serif text-2xl'>Find jobs with 3 easy steps</h1>
        <p className='text-md'>With lots of unique blocks, you can easily build a page without <br /> coding. Build your next landing page.</p>
      </div>
      <div className='grid grid-cols-2 2 text-center '>
        <div className='mx-auto  '>
          <Image
            src={"/Image (2).png"}
            alt={'this is img'}
            height={614}
            width={542} />

        </div>
        <div>
          <div className='flex space-x-3  mt-16 '>
            <p className='rounded-full bg-blue-700 text-white text-[20px]  px-4 py-2 h-10 '>1</p>
            <div className='text-start '>
              <h3 className='font-bold font-sans text-2xl pb-2'>Search for a job</h3>
              <p>With lots of unique blocks, you can easily <br /> build a page without coding. </p>
            </div>
          </div>
          <br />

          <div className='flex space-x-3  mt-16 '>
            <p className='rounded-full bg-blue-700 text-white text-[20px]  px-4 py-2 h-10 '>2</p>
            <div className='text-start '>
              <h3 className='font-bold font-sans text-2xl pb-2'>Apply within our website</h3>
              <p>With lots of unique blocks, you can easily <br /> build a page without coding. </p>
            </div>
          </div>
          <br />

          <div className='flex space-x-3  mt-16 '>
            <p className='rounded-full bg-blue-700 text-white text-[20px]  px-4 py-2 h-10 '>3</p>
            <div className='text-start '>
              <h3 className='font-bold font-sans text-2xl pb-2'>Get interview call</h3>
              <p>With lots of unique blocks, you can easily <br /> build a page without coding. </p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
