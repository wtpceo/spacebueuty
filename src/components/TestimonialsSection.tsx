'use client'

import { useState } from 'react'

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0)

  const testimonials = [
    {
      name: "김지현",
      age: "32세",
      program: "다이어트 프로그램",
      before: "65kg",
      after: "52kg",
      period: "12주",
      review: "AI 스캐너로 정확한 분석을 받고 맞춤형 관리를 받으니 효과가 정말 빨랐어요. 특히 온열 테라피가 너무 좋았습니다!",
      rating: 5
    },
    {
      name: "박민정",
      age: "28세",
      program: "체형 교정 프로그램",
      before: "자세 불균형",
      after: "바른 자세",
      period: "8주",
      review: "거북목과 굽은 어깨가 많이 개선되었어요. AI로 계속 체크하면서 관리받으니 변화가 눈에 보여서 동기부여가 됐습니다.",
      rating: 5
    },
    {
      name: "이수진",
      age: "35세",
      program: "프리미엄 토탈케어",
      before: "체지방률 32%",
      after: "체지방률 22%",
      period: "16주",
      review: "전문적이고 체계적인 관리 시스템이 인상적이었어요. VIP 라운지도 너무 편하고 좋았습니다. 강력 추천해요!",
      rating: 5
    }
  ]

  const results = [
    { label: "고객 만족도", value: "98%" },
    { label: "평균 감량", value: "8.5kg" },
    { label: "재등록률", value: "87%" },
    { label: "추천 의향", value: "95%" }
  ]

  return (
    <section id="results" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">변화의 증거</span>
          </h2>
          <p className="text-xl text-gray-400">실제 고객님들의 놀라운 변화를 확인하세요</p>
        </div>

        {/* Results Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {results.map((result, index) => (
            <div key={index} className="glass-effect rounded-2xl p-6 text-center">
              <div className="text-3xl font-bold gradient-text mb-1">{result.value}</div>
              <div className="text-sm text-gray-400">{result.label}</div>
            </div>
          ))}
        </div>

        {/* Testimonials Carousel */}
        <div className="glass-effect rounded-2xl p-8 max-w-4xl mx-auto">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h3 className="text-2xl font-bold mb-2">{testimonials[activeIndex].name} ({testimonials[activeIndex].age})</h3>
              <p className="text-purple-400">{testimonials[activeIndex].program}</p>
            </div>
            <div className="flex space-x-1">
              {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                <span key={i} className="w-4 h-4 bg-yellow-400 transform rotate-45"></span>
              ))}
            </div>
          </div>

          {/* Before/After Stats */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="text-center">
              <p className="text-gray-400 text-sm">Before</p>
              <p className="text-xl font-bold">{testimonials[activeIndex].before}</p>
            </div>
            <div className="text-center">
              <p className="text-gray-400 text-sm">기간</p>
              <p className="text-xl font-bold gradient-text">{testimonials[activeIndex].period}</p>
            </div>
            <div className="text-center">
              <p className="text-gray-400 text-sm">After</p>
              <p className="text-xl font-bold text-green-400">{testimonials[activeIndex].after}</p>
            </div>
          </div>

          {/* Review */}
          <p className="text-gray-300 mb-6 italic">&ldquo;{testimonials[activeIndex].review}&rdquo;</p>

          {/* Navigation */}
          <div className="flex justify-center space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  activeIndex === index
                    ? 'w-8 bg-gradient-to-r from-purple-500 to-cyan-500'
                    : 'bg-gray-600'
                }`}
              />
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-400 mb-4">당신도 변화의 주인공이 되세요</p>
          <button className="px-8 py-3 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full font-bold text-white hover:scale-105 transition-transform">
            무료 상담 받기
          </button>
        </div>
      </div>
    </section>
  )
}