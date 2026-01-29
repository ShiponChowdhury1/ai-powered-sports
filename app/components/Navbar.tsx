"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/logo/logo.png"
              alt="Mait Club"
              width={40}
              height={40}
              className="rounded-full"
            />
            <span className="font-semibold text-lg text-gray-900">Mait Club</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="#home" className="text-gray-700 hover:text-[#0F744F] transition-colors font-medium">
              Home
            </Link>
            <Link href="#how-it-works" className="text-gray-700 hover:text-[#0F744F] transition-colors font-medium">
              How it works
            </Link>
            <Link href="#sports" className="text-gray-700 hover:text-[#0F744F] transition-colors font-medium">
              Sports Supports
            </Link>
            <button className="bg-[#0F744F] text-white px-6 py-2 rounded-full font-medium hover:bg-[#0a5a3d] transition-colors">
              Subscribe
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-gray-100">
            <div className="flex flex-col gap-4">
              <Link href="#home" className="text-gray-700 hover:text-[#0F744F] transition-colors font-medium">
                Home
              </Link>
              <Link href="#how-it-works" className="text-gray-700 hover:text-[#0F744F] transition-colors font-medium">
                How it works
              </Link>
              <Link href="#sports" className="text-gray-700 hover:text-[#0F744F] transition-colors font-medium">
                Sports Supports
              </Link>
              <button className="bg-[#0F744F] text-white px-6 py-2 rounded-full font-medium hover:bg-[#0a5a3d] transition-colors w-fit">
                Subscribe
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
