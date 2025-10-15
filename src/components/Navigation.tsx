'use client'

import { useState } from 'react'

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed w-full top-0 z-50 glass-effect">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">S</span>
            </div>
            <span className="text-xl font-bold gradient-text">SPACE BEAUTY</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <a href="#home" className="hover:text-purple-400 transition-colors">홈</a>
            <a href="#about" className="hover:text-purple-400 transition-colors">소개</a>
            <a href="#services" className="hover:text-purple-400 transition-colors">서비스</a>
            <a href="#ai-scanner" className="hover:text-purple-400 transition-colors">AI 바디스캐너</a>
            <a href="#programs" className="hover:text-purple-400 transition-colors">프로그램</a>
            <a href="#results" className="hover:text-purple-400 transition-colors">변화사례</a>
            <a href="#contact" className="hover:text-purple-400 transition-colors">문의하기</a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-white/10">
            <a href="#home" className="block py-2 hover:text-purple-400 transition-colors">홈</a>
            <a href="#about" className="block py-2 hover:text-purple-400 transition-colors">소개</a>
            <a href="#services" className="block py-2 hover:text-purple-400 transition-colors">서비스</a>
            <a href="#ai-scanner" className="block py-2 hover:text-purple-400 transition-colors">AI 바디스캐너</a>
            <a href="#programs" className="block py-2 hover:text-purple-400 transition-colors">프로그램</a>
            <a href="#results" className="block py-2 hover:text-purple-400 transition-colors">변화사례</a>
            <a href="#contact" className="block py-2 hover:text-purple-400 transition-colors">문의하기</a>
          </div>
        )}
      </div>
    </nav>
  )
}