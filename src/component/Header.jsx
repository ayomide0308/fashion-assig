import React from 'react'

function Header() {
  return (
    <>
    
              {/* Top shipping banner */}
      <div className="bg-[#171717] text-white text-sm py-3 text-center">
        FG FREE SHIPPING OROO for Everyone – On Orders over $300 | Detail 
      </div>

      {/* Main header */}
      <header className="border border-gray-200">
        <div className="flex items-center gap-6 px-8 py-4">

          {/* Logo */}
          <div className="whitespace-nowrap">
            <h1 className="text-xl tracking-[0.25em] font-semibold">
              FASHIONGO
            </h1>
            <span className="text-xs tracking-[0.2em] text-gray-500">
              WHOLESALE
            </span>
          </div>

          {/* Search */}
          <div className="flex-1">
            <input
              type="text"
              placeholder="Napoleon"
              className="w-full border border-gray-300 px-4 py-3 outline-none"
            />
          </div>

          {/* Buttons */}
          <button className="text-sm font-medium">
            REGISTER
          </button>

          <button className="bg-[#20202a] text-white px-5 py-3 text-sm font-semibold">
            SIGN IN
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex items-center gap-7 px-8 pb-4 text-sm">
          <a href="#">Shop⌄</a>
          <a href="#">New In</a>
          <a href="#womens-apparel" >
            Women's Apparel
          </a>
          <a href="#accessories" >
            Accessories
          </a>
          <a href="#jewelry">
            Jewelry
          </a>
        </nav>
      </header>
    </>
  )
}

export default Header
