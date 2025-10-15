export default function AdditionalServicesSection() {
  const additionalServices = [
    {
      title: "프리미엄 프린세스 핏 케어",
      time: "1시간 20분",
      description: "체형개선 / 근육이완 / 골반발란스 / 림프순환촉진",
      category: "premium"
    },
    {
      title: "프린세스 핏 케어",
      time: "1시간",
      description: "근육이완 / 골반발란스 / 림프순환촉진",
      category: "premium"
    },
    {
      title: "프리미엄 레그 스타일링 케어",
      time: "1시간 20분",
      description: "긴장 완화 / 하체 부종 / 하체슬리밍 / 다리 부정렬",
      category: "leg"
    },
    {
      title: "레그 스타일링 케어",
      time: "1시간",
      description: "하체 부종 / 하체슬리밍 / 다리 부정렬",
      category: "leg"
    }
  ]

  return (
    <section id="additional-services" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">특별 케어 프로그램</span>
          </h2>
          <p className="text-xl text-gray-400">당신만을 위한 프리미엄 관리</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {additionalServices.map((service, index) => (
            <div
              key={index}
              className="glass-effect rounded-2xl p-6 hover:scale-105 transition-transform"
            >
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-lg font-bold text-white">
                  {service.title}
                </h3>
                {service.title.includes("프리미엄") && (
                  <span className="px-3 py-1 bg-gradient-to-r from-purple-500 to-cyan-500 text-xs font-bold rounded-full">
                    PREMIUM
                  </span>
                )}
              </div>
              <p className="text-cyan-400 text-sm mb-3">{service.time} 소요</p>
              <p className="text-gray-400 text-sm leading-relaxed">{service.description}</p>

              <button className="mt-4 w-full py-2 border border-purple-500/50 rounded-lg hover:bg-purple-500/20 transition-colors text-sm">
                상세정보 보기
              </button>
            </div>
          ))}
        </div>

        {/* Special Note */}
        <div className="mt-12 glass-effect rounded-2xl p-6 max-w-3xl mx-auto text-center">
          <p className="text-lg text-white mb-2">
            <span className="gradient-text font-bold">모든 케어 프로그램</span>은
          </p>
          <p className="text-gray-300">
            AI Body Scanner 진단 결과를 바탕으로 개인 맞춤형으로 진행됩니다
          </p>
        </div>
      </div>
    </section>
  )
}