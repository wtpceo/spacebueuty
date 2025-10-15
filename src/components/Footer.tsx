export default function Footer() {
  return (
    <footer className="glass-effect py-12 mt-20">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h4 className="text-xl font-bold mb-4 gradient-text">SPACE BEAUTY</h4>
            <p className="text-sm text-gray-400">
              최첨단 AI 기술과 전문성으로<br/>
              당신의 아름다움을 완성합니다
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="font-bold mb-4">빠른 메뉴</h5>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#services" className="hover:text-purple-400 transition-colors">서비스 소개</a></li>
              <li><a href="#ai-scanner" className="hover:text-purple-400 transition-colors">AI 스캐너</a></li>
              <li><a href="#programs" className="hover:text-purple-400 transition-colors">프로그램</a></li>
              <li><a href="#results" className="hover:text-purple-400 transition-colors">고객 후기</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h5 className="font-bold mb-4">주요 서비스</h5>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>AI Body Scanner</li>
              <li>체형 교정 프로그램</li>
              <li>다이어트 관리</li>
              <li>프리미엄 토탈케어</li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h5 className="font-bold mb-4">고객센터</h5>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>전화: 02-1234-5678</li>
              <li>카카오톡: @spacebeauty</li>
              <li>평일: 10:00 - 21:00</li>
              <li>토요일: 10:00 - 18:00</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-sm text-gray-400 mb-4 md:mb-0">
              <p>사업자등록번호: 123-45-67890 | 대표: 홍길동</p>
              <p className="mt-1">© 2025 Space Beauty. All rights reserved.</p>
            </div>
            <div className="flex space-x-6 text-sm text-gray-400">
              <a href="#" className="hover:text-purple-400 transition-colors">이용약관</a>
              <a href="#" className="hover:text-purple-400 transition-colors">개인정보처리방침</a>
              <a href="#" className="hover:text-purple-400 transition-colors">환불정책</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}