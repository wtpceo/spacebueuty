'use client'

import Image from 'next/image'

export default function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Blur */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-bg.png"
          alt="Space Beauty Background"
          fill
          className="object-cover blur-[2px] brightness-[0.55]"
          quality={100}
          priority
        />
        {/* Dark Overlay for better text readability */}
        <div className="absolute inset-0 bg-black/55"></div>
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60"></div>
      </div>

      {/* Background Stars */}
      <div className="absolute inset-0 z-1">
        <div className="star-field">
          <div className="stars"></div>
        </div>
      </div>

      {/* Floating Planets/Orbs */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-purple-500/30 to-blue-500/30 rounded-full blur-xl animate-float z-2"></div>
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-gradient-to-br from-cyan-500/30 to-purple-500/30 rounded-full blur-xl animate-float z-2" style={{animationDelay: '2s'}}></div>
      <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-gradient-to-br from-pink-500/20 to-orange-500/20 rounded-full blur-xl animate-float z-2" style={{animationDelay: '4s'}}></div>

      <div className="container mx-auto px-4 z-10">
        <div className="text-center">
          {/* Main Title */}
          <h1 className="text-6xl md:text-8xl font-bold mb-8 drop-shadow-2xl">
            <span className="gradient-text">SPACE BEAUTY</span>
          </h1>

          {/* Subtitle */}
          <p className="text-3xl md:text-4xl mb-6 text-white drop-shadow-2xl font-medium">
            프리미엄 미용, 헬스, 뷰티의 미래
          </p>
          <p className="text-xl md:text-2xl mb-10 text-white drop-shadow-2xl font-normal max-w-4xl mx-auto leading-relaxed">
            스페이스 뷰티는 <span className="text-cyan-400 font-semibold">&apos;AI 스마트테크&apos;</span>를 기반으로<br/>
            고객에게 완벽한 진단과 솔루션을 제공하는 토탈케어 뷰티 서비스입니다.
          </p>

          {/* AI Body Scanner Feature */}
          <div className="mt-12 backdrop-blur-md bg-black/80 border border-white/30 rounded-2xl p-8 max-w-2xl mx-auto shadow-2xl">
            <h2 className="text-3xl font-bold mb-6 gradient-text">AI BODY SCANNER</h2>
            <div className="space-y-4 text-lg text-white">
              <p className="flex items-center"><span className="w-2 h-2 bg-gradient-to-r from-purple-400 to-cyan-400 rounded-full mr-3"></span>모아레 기능을 통한 신체 밸런스 3분 진단</p>
              <p className="flex items-center"><span className="w-2 h-2 bg-gradient-to-r from-purple-400 to-cyan-400 rounded-full mr-3"></span>3D 뼈대 분석을 통한 정확한 위험성 진단</p>
              <p className="flex items-center"><span className="w-2 h-2 bg-gradient-to-r from-purple-400 to-cyan-400 rounded-full mr-3"></span>87가지 근육과 긴장부위 시각적 분석 진단</p>
            </div>

            <button className="mt-8 px-8 py-3 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full font-bold text-white hover:scale-105 transition-transform">
              무료 체험 신청하기
            </button>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
            <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}