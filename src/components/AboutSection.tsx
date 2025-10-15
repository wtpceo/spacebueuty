export default function AboutSection() {
  const features = [
    {
      title: "AI 기반 진단",
      description: "3분 만에 정확한 피부 상태 분석",
      icon: "01"
    },
    {
      title: "맞춤형 솔루션",
      description: "데이터 기반 개인별 최적화 관리",
      icon: "02"
    },
    {
      title: "토탈케어 시스템",
      description: "얼굴, 두피, 바디 통합 관리",
      icon: "03"
    },
    {
      title: "합법적 운영",
      description: "안전하고 전문적인 미용 관리",
      icon: "04"
    }
  ]

  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-4">
        {/* Title Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">스페이스뷰티 부천중동점</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            단순한 피부 미용을 넘어, AI 기반 진단 시스템을 통해
            고객의 피부 상태를 정확하게 파악하고 맞춤형 관리를 제공합니다
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Left Content */}
          <div className="space-y-6">
            <div className="glass-effect rounded-2xl p-6">
              <h3 className="text-2xl font-bold mb-4 text-white">
                부천 피부관리의 새로운 기준
              </h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                스페이스뷰티 부천중동점은 프랜차이즈 본사의 체계적인 관리와
                최신 AI 기술을 결합하여, 부천시청역과 신중동역 지역에서
                가장 신뢰받는 피부관리 전문 공간으로 자리잡았습니다.
              </p>
              <p className="text-gray-300 leading-relaxed">
                데이터 기반의 체계적인 관리로 고객이 피부 변화를
                직접 확인할 수 있으며, 불필요한 시술 없이
                최적의 효과를 경험할 수 있습니다.
              </p>
            </div>

            <div className="glass-effect rounded-2xl p-6">
              <h3 className="text-2xl font-bold mb-4 text-white">
                편리한 접근성
              </h3>
              <div className="space-y-3 text-gray-300">
                <p className="flex items-start">
                  <span className="w-2 h-2 bg-cyan-400 rounded-full mr-3 mt-2"></span>
                  <span>부천시청역 & 신중동역 인근 위치</span>
                </p>
                <p className="flex items-start">
                  <span className="w-2 h-2 bg-cyan-400 rounded-full mr-3 mt-2"></span>
                  <span>중동 상권 중심지로 뛰어난 교통 편의성</span>
                </p>
                <p className="flex items-start">
                  <span className="w-2 h-2 bg-cyan-400 rounded-full mr-3 mt-2"></span>
                  <span>퇴근길이나 주말에도 부담 없는 방문</span>
                </p>
              </div>
            </div>
          </div>

          {/* Right Content - Features Grid */}
          <div className="grid grid-cols-2 gap-4">
            {features.map((feature, index) => (
              <div
                key={index}
                className="glass-effect rounded-xl p-6 hover:scale-105 transition-transform"
              >
                <div className="text-3xl font-bold gradient-text mb-3">{feature.icon}</div>
                <h4 className="text-lg font-bold mb-2">{feature.title}</h4>
                <p className="text-sm text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Special Programs */}
        <div className="glass-effect rounded-2xl p-8">
          <h3 className="text-2xl font-bold mb-6 text-center">
            <span className="gradient-text">특별 관리 프로그램</span>
          </h3>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full mx-auto mb-3 flex items-center justify-center">
                <span className="text-white font-bold">1</span>
              </div>
              <h4 className="font-bold mb-1">피부결 개선</h4>
              <p className="text-sm text-gray-400">매끈하고 촉촉한 피부결</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full mx-auto mb-3 flex items-center justify-center">
                <span className="text-white font-bold">2</span>
              </div>
              <h4 className="font-bold mb-1">탄력 강화</h4>
              <p className="text-sm text-gray-400">처진 피부 리프팅</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full mx-auto mb-3 flex items-center justify-center">
                <span className="text-white font-bold">3</span>
              </div>
              <h4 className="font-bold mb-1">보습 관리</h4>
              <p className="text-sm text-gray-400">깊은 수분 공급</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full mx-auto mb-3 flex items-center justify-center">
                <span className="text-white font-bold">4</span>
              </div>
              <h4 className="font-bold mb-1">진정 케어</h4>
              <p className="text-sm text-gray-400">민감성 피부 진정</p>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-xl text-gray-300 mb-6">
            부천 피부관리의 새로운 기준, 스페이스뷰티에서 경험하세요
          </p>
          <button className="px-8 py-3 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full font-bold text-white hover:scale-105 transition-transform">
            지금 상담 예약하기
          </button>
        </div>
      </div>
    </section>
  )
}