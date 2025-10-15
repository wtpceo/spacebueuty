export default function ServicesSection() {
  const services = [
    {
      number: "01",
      title: "프리미엄 헤븐 힐링 케어",
      time: "2시간 30분",
      description: "근육 이완 / 체형 발란스 / 독소 배출 / 에너지 회복",
      features: ["전신 근육 이완", "체형 균형 조정", "독소 배출 관리"]
    },
    {
      number: "02",
      title: "헤븐 힐링 케어",
      time: "1시간 20분",
      description: "근육 이완 / 체형 발란스 / 독소 배출",
      features: ["집중 근육 관리", "체형 밸런스", "독소 배출"]
    },
    {
      number: "03",
      title: "프리미엄 모델 슬림핏 케어",
      time: "1시간 20분",
      description: "림프순환촉진 / 체형 균형 / 골반 발란스 / 하체부종",
      features: ["림프 순환 개선", "골반 교정", "부종 완화"]
    },
    {
      number: "04",
      title: "모델 슬림핏 케어",
      time: "1시간",
      description: "체형 균형 / 골반 발란스 / 하체부종",
      features: ["체형 교정", "골반 밸런스", "하체 관리"]
    }
  ]

  return (
    <section id="services" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">우리의 서비스</span>
          </h2>
          <p className="text-xl text-gray-400">최고의 기술과 전문성으로 당신의 아름다움을 완성합니다</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="glass-effect rounded-2xl p-6 hover:scale-105 transition-transform cursor-pointer group"
            >
              <div className="text-4xl font-bold mb-4 gradient-text">{service.number}</div>
              <h3 className="text-lg font-bold mb-2 group-hover:text-purple-400 transition-colors">
                {service.title}
              </h3>
              <p className="text-sm text-cyan-400 mb-2">{service.time} 소요</p>
              <p className="text-sm text-gray-400 mb-4">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="text-sm text-gray-500 flex items-center">
                    <span className="w-1 h-4 bg-cyan-400 mr-2"></span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}