export default function ProgramsSection() {
  const programs = [
    {
      title: "다이어트 프로그램",
      duration: "12주",
      price: "월 39만원",
      features: [
        "AI 체형 분석 월 2회",
        "맞춤형 식단 관리",
        "온열 테라피 주 3회",
        "1:1 전담 트레이너"
      ],
      popular: false
    },
    {
      title: "체형 교정 프로그램",
      duration: "8주",
      price: "월 49만원",
      features: [
        "AI 자세 분석 주 1회",
        "척추 교정 관리",
        "근막 이완 테라피",
        "홈케어 키트 제공"
      ],
      popular: true
    },
    {
      title: "프리미엄 토탈케어",
      duration: "16주",
      price: "월 79만원",
      features: [
        "AI 풀바디 스캔 무제한",
        "전신 관리 프로그램",
        "영양사 상담 포함",
        "VIP 라운지 이용"
      ],
      popular: false
    }
  ]

  return (
    <section id="programs" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">관리 프로그램</span>
          </h2>
          <p className="text-xl text-gray-400">당신에게 맞는 최적의 프로그램을 선택하세요</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <div
              key={index}
              className={`glass-effect rounded-2xl p-8 relative ${
                program.popular ? 'border-2 border-purple-500 glow-effect' : ''
              }`}
            >
              {program.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-purple-500 to-cyan-500 text-white px-4 py-1 rounded-full text-sm font-bold">
                    BEST
                  </span>
                </div>
              )}

              <h3 className="text-2xl font-bold mb-2">{program.title}</h3>
              <div className="flex items-baseline mb-6">
                <span className="text-3xl font-bold gradient-text">{program.price}</span>
                <span className="text-gray-400 ml-2">/ {program.duration}</span>
              </div>

              <ul className="space-y-3 mb-8">
                {program.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full mr-3 mt-2"></span>
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-3 rounded-lg font-bold transition-all ${
                program.popular
                  ? 'bg-gradient-to-r from-purple-500 to-cyan-500 text-white hover:scale-105'
                  : 'glass-effect hover:bg-white/10'
              }`}>
                상담 신청하기
              </button>
            </div>
          ))}
        </div>

        {/* Special Offer */}
        <div className="mt-16 glass-effect rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold mb-4">
            <span className="gradient-text">첫 방문 특별 혜택</span>
          </h3>
          <p className="text-gray-400 mb-6">
            AI Body Scanner 무료 체험 + 맞춤 상담 제공
          </p>
          <button className="px-8 py-3 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full font-bold text-white hover:scale-105 transition-transform">
            지금 예약하기
          </button>
        </div>
      </div>
    </section>
  )
}