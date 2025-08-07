import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

export default function Footer() {
    return (
        <div >
            <div className='grid grid-cols-5 text-white bg-[#161C2D] p-10 space-y-3.5 mt-[60px]'>
                <div>
                    <Link href={"/"} className='font-serif font-bold text-white' >Brainwave.io</Link>
                    <br />
                    <br />
                    <p>With lots of unique blocks, you can <br />easily build a page without coding. <br /> Build your next landing page.</p>
                    <br />
                    <br />
                    <Image
                        src={"/Social.png"}
                        alt='this is logo img'
                        width={142}
                        height={18} />
                </div>


                <div>
                    <h3>Company</h3>
                    <br />
                    <br />
                    <p>About us</p>
                    <p>Contect us</p>
                    <p>Careers</p>
                    <p>Press</p>
                </div>


                <div>
                    <h3>Product</h3>
                    <br />
                    <br />
                    <p>Features</p>
                    <p>Pricing</p>
                    <p>News</p>
                    <p>Help desk</p>
                    <p>Supprot</p>
                </div>



                <div>
                    <h3>Services</h3>
                    <br />
                    <br />
                    <p>Digital Marketing</p>
                    <p>Content Writeing</p>
                    <p>SEO for Business</p>
                    <p>Ui Desing</p>
                </div>



                <div>
                    <h3>legal</h3>
                    <br />
                    <br />
                    <p>Priacy Policy</p>
                    <p>Terms & Conditions </p>
                    <p>Return Policy</p>

                </div>

            </div>

        </div>
    )
}
