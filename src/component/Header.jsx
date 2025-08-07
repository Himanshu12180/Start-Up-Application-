import Link from 'next/link'
import React from 'react'

function Header() {
  return (
    <header className="fixed top-0 left-0 w-full bg-transparent z-50 shadow-sm">
      <div className="container mx-auto flex flex-col sm:flex-row justify-between items-center p-4">
        
        {/* Logo */}
        <div className="text-2xl font-bold font-serif mb-2 sm:mb-0">
          <Link href="/">Brainwave.io</Link>
        </div>

        {/* Navigation Links */}
        <ul className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-6 text-lg font-semibold">
          <li>
            <Link href="/">Demos</Link>
          </li>
          <li>
            <Link href="/">Pages</Link>
          </li>
          <li>
            <Link href="/">Support</Link>
          </li>
          <li>
            <Link href="/">Contact</Link>
          </li>
        </ul>

        {/* Button */}
        <div className="mt-2 sm:mt-0">
          <button className="w-[180px] h-[45px] text-lg sm:text-xl font-extrabold hover:bg-blue-500 rounded-md border-none outline-none transition-all">
            Get Started
          </button>
        </div>

      </div>
    </header>
  );
}

export default Header;
