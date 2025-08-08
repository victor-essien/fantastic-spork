
import React, {useState} from 'react'
import { FaBars } from 'react-icons/fa'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="bg-white px-4 md:pl-0 py-4 md:pr-4 sticky top-0 z-20">
  <nav className="sm:block md:flex items-center justify-between">
    
    {/* Mobile Nav */}
    <div className="md:hidden flex flex-row items-center justify-between w-full">
      {/* Centered title */}
      <h2 className="font-bold text-black text-xl flex-1 text-center">
        logoo:suling
      </h2>
      {/* Menu icon on right */}
      <FaBars
        className="text-black w-5 h-5 ml-auto cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      />
    </div>

    {/* Sliding Menu */}
    <div
      className={`overflow-hidden transition-all duration-500 ease-in-out ${
        isOpen ? "max-h-80" : "max-h-0"
      }`}
    >
      <div className="font-light text-base mt-4 space-y-3 text-black">
        <div><span>Product</span></div>
        <div><span>Resources</span></div>
        <div><span>Pricing</span></div>
      </div>
      <div className="flex flex-col items-center gap-4 mt-6 justify-center">
        <span className="text-black font-medium text-base">Log in</span>
        <button className="text-white bg-emerald-900 px-20 py-3 rounded-xl">Get started</button>
      </div>
    </div>

    {/* Desktop Layout */}
    <div className="hidden md:flex flex-row w-full items-center">
      {/* Left: Logo */}
      <div className="flex-1">
        <h2 className="font-bold text-black text-base">loggo::heduling</h2>
      </div>

      {/* Middle: Nav Links */}
      <div className="flex-1 flex justify-center gap-6 text-sm font-light text-black">
        <div><span>Product</span></div>
        <div><span>Resources</span></div>
        <div><span>Pricing</span></div>
      </div>

      {/* Right: Login + Button */}
      <div className="flex-1 flex justify-end gap-4 items-center">
        <span className="text-black text-sm">Log in</span>
        <button className="text-white rounded-lg text-sm px-3 py-2 bg-emerald-950">
          Get started
        </button>
      </div>
    </div>
  </nav>
</div>

  )
}

export default Navbar