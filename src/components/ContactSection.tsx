'use client'

import { useState } from 'react'

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    channel: '',
    message: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log('Form submitted:', formData)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <section id="contact" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">문의하기</span>
          </h2>
          <p className="text-xl text-gray-400">당신의 아름다운 변화, 지금 시작하세요</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <div className="glass-effect rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-6">무료 상담 신청</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-2">이름</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 focus:border-purple-500 focus:outline-none transition-colors"
                  required
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">연락처</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 focus:border-purple-500 focus:outline-none transition-colors"
                  required
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">관심 서비스</label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 focus:border-purple-500 focus:outline-none transition-colors"
                  required
                >
                  <option value="">선택하세요</option>
                  <option value="ai-scanner">AI Body Scanner 체험</option>
                  <option value="diet">다이어트 프로그램</option>
                  <option value="posture">체형 교정 프로그램</option>
                  <option value="premium">프리미엄 토탈케어</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">어떻게 알고 오셨나요?</label>
                <select
                  name="channel"
                  value={formData.channel}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 focus:border-purple-500 focus:outline-none transition-colors"
                  required
                >
                  <option value="">선택하세요</option>
                  <option value="naver">네이버 검색</option>
                  <option value="google">구글 검색</option>
                  <option value="instagram">인스타그램</option>
                  <option value="facebook">페이스북</option>
                  <option value="youtube">유튜브</option>
                  <option value="comment">댓글</option>
                  <option value="media">미디어(기사/방송)</option>
                  <option value="carrot">당근마켓</option>
                  <option value="blog">블로그</option>
                  <option value="referral">지인 추천</option>
                  <option value="passing">지나가다가</option>
                  <option value="other">기타</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">문의사항</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 focus:border-purple-500 focus:outline-none transition-colors resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-lg font-bold text-white hover:scale-105 transition-transform"
              >
                상담 신청하기
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            {/* Location */}
            <div className="glass-effect rounded-2xl p-6">
              <h4 className="text-xl font-bold mb-4">오시는 길</h4>
              <p className="text-gray-300 mb-2">서울특별시 강남구 테헤란로 123</p>
              <p className="text-gray-300 mb-2">스페이스타워 5층</p>
              <p className="text-sm text-gray-400">지하철 2호선 강남역 3번 출구 도보 5분</p>
            </div>

            {/* Contact Details */}
            <div className="glass-effect rounded-2xl p-6">
              <h4 className="text-xl font-bold mb-4">연락처</h4>
              <p className="text-gray-300 mb-2">전화: 02-1234-5678</p>
              <p className="text-gray-300 mb-2">카카오톡: @spacebeauty</p>
              <p className="text-gray-300">이메일: info@spacebeauty.kr</p>
            </div>

            {/* Business Hours */}
            <div className="glass-effect rounded-2xl p-6">
              <h4 className="text-xl font-bold mb-4">영업시간</h4>
              <div className="space-y-2 text-gray-300">
                <div className="flex justify-between">
                  <span>평일</span>
                  <span>10:00 - 21:00</span>
                </div>
                <div className="flex justify-between">
                  <span>토요일</span>
                  <span>10:00 - 18:00</span>
                </div>
                <div className="flex justify-between">
                  <span>일요일/공휴일</span>
                  <span className="text-red-400">휴무</span>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="glass-effect rounded-2xl p-6">
              <h4 className="text-xl font-bold mb-4">팔로우하기</h4>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-purple-500/30 transition-colors text-xs font-bold">
                  IG
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-purple-500/30 transition-colors text-xs font-bold">
                  FB
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-purple-500/30 transition-colors text-xs font-bold">
                  KT
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-purple-500/30 transition-colors text-xs font-bold">
                  YT
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}