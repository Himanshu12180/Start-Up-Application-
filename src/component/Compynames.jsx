import Image from 'next/image'
import React from 'react'

export default function Compynames() {
  return (
    <div className='text-center space-y-5.5  w-[766] mx-auto py-[180px] '>
      <h3 className='font-bold text-2xl '>Big companies are here</h3>
      <p>With lots of unique blocks, you can easily build a page without coding. Build your <br /> next consultancy website within few minutes. You have a business to run. Stop <br /> worring about cross-browser bugs, designing new pages.</p>
      <Image src={"/Logos.png"} width={766} height={104} alt='' className=' mx-auto'></Image>
    </div>
  )
}
