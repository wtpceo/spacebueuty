'use client'

import { useState } from 'react'
import Image from 'next/image'

export default function AIScannerSection() {
  const [activeTab, setActiveTab] = useState(0)

  const features = [
    {
      title: "3분 진단",
      description: "빠르고 정확한 체형 분석",
      number: "3MIN",
      details: "정확히 진단하고 한눈에 보여줍니다"
    },
    {
      title: "3D 스캐닝",
      description: "입체적 체형 분석",
      number: "3D",
      details: "3D 뼈대 분석을 통한 정확한 위험성 진단"
    },
    {
      title: "87가지 분석",
      description: "세밀한 근육 분석",
      number: "87+",
      details: "87가지 근육과 긴장부위 시각적 분석 진단"
    }
  ]

  return (
    <section id="ai-scanner" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">AI BODY SCANNER</span>
          </h2>
          <p className="text-xl text-gray-400">혁신적인 기술로 당신의 몸을 완벽하게 분석합니다</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Scanner Image/Animation */}
          <div className="relative">
            <div className="glass-effect rounded-2xl p-4 glow-effect">
              <div className="aspect-square rounded-xl overflow-hidden relative">
                <Image
                  src="/images/ai-scanner.png"
                  alt="AI Body Scanner"
                  fill
                  className="object-contain"
                  quality={100}
                />
                {/* Overlay for text */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                  <p className="text-2xl font-bold text-white">AI Body Scanner</p>
                  <p className="text-gray-300 mt-1">최첨단 모아레 기술 적용</p>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-purple-500/30 rounded-full blur-xl animate-float"></div>
            <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-cyan-500/30 rounded-full blur-xl animate-float" style={{animationDelay: '2s'}}></div>
          </div>

          {/* Features */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold mb-6">
              <span className="text-white">3 MINUTES</span><br/>
              <span className="text-gray-400">정확히 진단하고 한눈에 보여줍니다</span>
            </h3>

            {/* Tabs */}
            <div className="flex space-x-2 mb-6">
              {features.map((feature, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTab(index)}
                  className={`px-4 py-2 rounded-lg transition-all ${
                    activeTab === index
                      ? 'bg-gradient-to-r from-purple-500 to-cyan-500 text-white'
                      : 'glass-effect text-gray-400 hover:text-white'
                  }`}
                >
                  {feature.title}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="glass-effect rounded-2xl p-6">
              <div className="flex items-start space-x-4">
                <div className="text-3xl font-bold gradient-text">{features[activeTab].number}</div>
                <div>
                  <h4 className="text-xl font-bold mb-2">{features[activeTab].title}</h4>
                  <p className="text-gray-400 mb-2">{features[activeTab].description}</p>
                  <p className="text-sm text-gray-500">{features[activeTab].details}</p>
                </div>
              </div>
            </div>

            {/* Benefits List */}
            <div className="mt-8 space-y-3">
              <div className="flex items-center space-x-3">
                <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                <span className="text-gray-300">비침습적 안전한 진단</span>
              </div>
              <div className="flex items-center space-x-3">
                <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                <span className="text-gray-300">실시간 결과 확인</span>
              </div>
              <div className="flex items-center space-x-3">
                <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                <span className="text-gray-300">맞춤형 솔루션 제공</span>
              </div>
            </div>

            <button className="mt-6 px-8 py-3 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full font-bold text-white hover:scale-105 transition-transform w-full md:w-auto">
              AI 스캐너 체험 예약
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}