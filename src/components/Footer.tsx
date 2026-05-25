/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ChevronDown, ChevronUp, MessageSquare, CreditCard, ShieldAlert, Sparkles, AlertCircle } from 'lucide-react';
import { faqs } from '../data';

export default function Footer() {
  const [openFAQIndex, setOpenFAQIndex] = useState<number | null>(null);

  const toggleFAQ = (idx: number) => {
    setOpenFAQIndex(openFAQIndex === idx ? null : idx);
  };

  const handleKakaoTalkClick = () => {
    // Open a prompt styled template simulating Kakao 1:1 consultation
    window.open('https://open.kakao.com', '_blank', 'noopener,noreferrer');
  };

  return (
    <footer className="bg-slate-900 text-slate-400 pt-20 pb-12 overflow-hidden border-t border-slate-800">
      
      {/* FAQ SECTION (Within Footer / Bot Section for unified read) */}
      <section id="faq" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-24 scroll-mt-20">
        <div className="text-center mb-12 space-y-4">
          <span className="text-[10px] font-black tracking-widest text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-3 py-1.5 rounded-full font-mono uppercase">
            Frequently Asked Questions
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            의구심을 모두 해결해 드립니다
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 font-semibold">
            정식 계약을 의뢰하기 전 사장님들이 가장 많이 물어보시는 고민거리들입니다.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openFAQIndex === idx;

            return (
              <div
                key={idx}
                className="bg-slate-950/60 border border-slate-800/80 rounded-2xl overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none focus:bg-slate-950/90 group"
                >
                  <span className="font-extrabold text-white text-sm sm:text-base group-hover:text-indigo-400 transition-colors">
                    {faq.question}
                  </span>
                  <span className="text-slate-500 shrink-0">
                    {isOpen ? <ChevronUp className="w-4 h-4 text-indigo-400" /> : <ChevronDown className="w-4 h-4" />}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-xs sm:text-sm text-slate-300 border-t border-slate-900/60 leading-relaxed font-semibold animate-fade-in bg-slate-950/20">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Main Footer Container with links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Quick helper action drawer */}
        <div className="bg-gradient-to-r from-indigo-900 to-violet-950 rounded-[32px] p-8 sm:p-10 border border-indigo-500/10 shadow-xl mb-16 flex flex-col md:flex-row items-center gap-8 justify-between relative overflow-hidden">
          {/* Glass background decoration */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-xl" />
          
          <div className="space-y-3 max-w-xl text-center md:text-left relative z-10">
            <h4 className="text-xl sm:text-2xl font-black text-white flex items-center justify-center md:justify-start gap-2">
              <Sparkles className="w-5 h-5 text-yellow-300 animate-pulse" />
              정적 채널이나 비용 걱정이 아직 드신다면?
            </h4>
            <p className="text-xs sm:text-sm text-indigo-200 font-semibold leading-relaxed">
              부담 없이 카카오톡 1:1 상담 채널로 질문해보세요. 마케팅 전문가가 성심성의껏 비밀 상담 가이드를 제안합니다 (신용 카드 및 가입 강권 절대 불인).
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto relative z-10">
            {/* Kakao consult */}
            <button
              onClick={handleKakaoTalkClick}
              className="px-6 py-4 bg-yellow-400 hover:bg-yellow-500 text-slate-900 font-black text-sm rounded-2xl shadow-md cursor-pointer flex items-center justify-center gap-3.5 transition-all text-center min-w-[180px]"
            >
              <MessageSquare className="w-5 h-5 fill-slate-900 text-slate-900 shrink-0" />
              <span className="text-center leading-normal flex flex-col items-center justify-center">
                <span className="whitespace-nowrap block">카카오톡1:1</span>
                <span className="whitespace-nowrap block">실시간</span>
                <span className="whitespace-nowrap block">고민상담</span>
              </span>
            </button>
            
            {/* Mock toss connect */}
            <a
              href="https://settle.toss.im"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-4 bg-slate-850 border border-slate-700 hover:bg-slate-800 hover:border-slate-600 text-slate-100 font-black text-sm rounded-2xl cursor-pointer flex items-center justify-center gap-2 transition-all"
            >
              <CreditCard className="w-4 h-4 text-violet-400" />
              <span>전자책 토스페이/네이버페이 구매</span>
            </a>
          </div>
        </div>

        {/* Company information structure */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 border-t border-slate-800/80 pt-12">
          
          {/* Branding Column */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-black text-sm shadow-md">
                0
              </div>
              <span className="font-bold text-lg text-white font-sans uppercase tracking-tight">
                0616 AI Marketing Ltd.
              </span>
            </div>
            
            <p className="text-xs text-slate-500 font-semibold leading-relaxed">
              0616 AI 마케팅 그룹은 인공지능 엔지니어들과 10년 차 이상 베테랑 디지털 전환(CRO) 전문가들이 매칭되어, 소상공인 사장님들에게 가장 현실적이고 든든한 상생형 매출 스케일업 솔루션을 빌드합니다.
            </p>
          </div>

          {/* Quick legal compliance or business details */}
          <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-xs text-slate-500 font-semibold leading-relaxed">
            
            {/* Representative column */}
            <div className="space-y-2">
              <span className="text-[10px] font-black text-slate-400 font-mono tracking-wider block uppercase">Company Details</span>
              <div>상호명 : 0616 AI 마케팅 연구소 | 대표자 : </div>
              <div>사업자등록번호 : </div>
              <div>통신판매업신고 : </div>
            </div>

            {/* Address column */}
            <div className="space-y-2">
              <span className="text-[10px] font-black text-slate-400 font-mono tracking-wider block uppercase">Inquiries & Desk</span>
              <div>주소 : </div>
              <div>고객지원 팀 : </div>
              <div>안심 유선 지원 : </div>
            </div>

            {/* Disclaimer column */}
            <div className="space-y-2">
              <span className="text-[10px] font-black text-slate-400 font-mono tracking-wider block uppercase">Disclaimers</span>
              <div className="flex items-start gap-1 text-[10px] text-slate-600">
                <AlertCircle className="w-3.5 h-3.5 text-slate-600 shrink-0 mt-0.5" />
                <span>본 페이지에서 소개된 AI 시각 자료 및 카드뉴스는 저작권 보호를 받으며, 성과 수치들은 0616 AI를 채택한 협력사의 실제 매출 성서 대조 실화입니다.</span>
              </div>
            </div>

          </div>

        </div>

        {/* Legal copyright bar */}
        <div className="mt-12 pt-8 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600 font-semibold font-sans">
          <span>&copy; {new Date().getFullYear()} 0616 AI Marketing Group. All rights reserved.</span>
          <div className="flex items-center gap-4">
            <a href="#services" className="hover:text-slate-400 transition-colors">이용 약관</a>
            <span className="text-slate-800">|</span>
            <a href="#lead-form" className="hover:text-slate-400 transition-colors font-bold text-slate-500">개인정보 수집 및 활용 방침</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
