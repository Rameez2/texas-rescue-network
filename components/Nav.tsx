"use client"
import Link from "next/link"
import { useState } from "react"

const Nav = () => {
  const [isOpen, setIsOpen] = useState(false)

    return (
<nav className="sticky top-0 z-50 border-b bg-stone-50/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        <Link href="/" className="font-serif text-2xl font-bold text-amber-900">
          Texas Rescue Network
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          <Link href="/" className="text-stone-700 hover:text-amber-900">Home</Link>
          <Link href="/about" className="text-stone-700 hover:text-amber-900">About Us</Link>
          <Link href="/success-stories" className="text-stone-700 hover:text-amber-900">Success Stories</Link>
          <Link href="/animals" className="text-stone-700 hover:text-amber-900">Animals in Need</Link>
          <Link href="/funds" className="text-stone-700 hover:text-amber-900">Where Funds Go</Link>
          <Link href="/blog" className="text-stone-700 hover:text-amber-900">Blog</Link>
          <Link href="/donate" className="rounded-md bg-amber-800 px-6 py-2 text-stone-50 hover:bg-amber-900">
            Donate
          </Link>
        </div>

        {/* Mobile menu button */}
        <button 
          className="md:hidden text-stone-700" 
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <div className={`${isOpen ? 'block' : 'hidden'} border-t border-stone-200 bg-stone-50 md:hidden`}>
        <div className="flex flex-col space-y-4 px-4 py-6">
          <Link href="/" onClick={() => setIsOpen(false)} className="text-stone-700">Home</Link>
          <Link href="/about" onClick={() => setIsOpen(false)} className="text-stone-700">About Us</Link>
          <Link href="/success-stories" onClick={() => setIsOpen(false)} className="text-stone-700">Success Stories</Link>
          <Link href="/animals" onClick={() => setIsOpen(false)} className="text-stone-700">Animals in Need</Link>
          <Link href="/funds" onClick={() => setIsOpen(false)} className="text-stone-700">Where Funds Go</Link>
          <Link href="/blog" onClick={() => setIsOpen(false)} className="text-stone-700">Blog</Link>
          <Link href="/donate" onClick={() => setIsOpen(false)} className="w-full rounded-md bg-amber-800 px-6 py-2 text-center text-stone-50">
            Donate
          </Link>
        </div>
      </div>
    </nav>
    );
}

export default Nav;
