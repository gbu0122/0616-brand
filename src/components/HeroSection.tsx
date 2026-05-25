/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Flame, Star, Zap, Eye, CheckCircle, Users } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroSectionProps {
  onScrollToForm: () => void;
}

export default function HeroSection({ onScrollToForm }: HeroSectionProps) {
  // Stats inside Hero for high-converting social proof
  const heroTrustStats = [
    { label: '평균 투자 성과 증가율', value: '382%' },
    { label: '소상공인 파트너사', value: '140개소+' },
    { label: '누적 신규 DB 획득', value: '28,400개+' },
    { label: '불만족 시 환불 보장', value: '100% 약속' },
  ];

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28 bg-gradient-to-b from-slate-50 via-white to-indigo-50/20"
    >
      {/* Background Decorative Polygons */}
      <div className="absolute top-0 right-0 -z-10 w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-indigo-200/40 to-violet-200/40 blur-3xl opacity-60 translate-x-1/3 -translate-y-1/3" />
      <div className="absolute bottom-0 left-0 -z-10 w-[400px] h-[400px] rounded-full bg-indigo-100/30 blur-3xl opacity-50 -translate-x-1/4 translate-y-1/4" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Content Left */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            
            {/* AI Power Tag */}
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-100/60 text-xs font-semibold text-indigo-700 mx-auto lg:mx-0 shadow-sm animate-bounce">
              <Flame className="w-3.5 h-3.5 text-orange-500 fill-orange-500" />
              <span>소상공인 10배 성장 하이퍼스케일 솔루션</span>
            </div>

            {/* Main Headline with high-converting CRO copy */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.15] sm:leading-[1.12]">
                동네 알바생 인건비로{' '}
                <span className="block mt-1 sm:mt-2 text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 font-extrabold pb-1">
                  대기업 급 마케팅 성과를
                </span>
              </h1>
              <p className="max-w-2xl mx-auto lg:mx-0 text-base sm:text-lg lg:text-xl text-slate-600 font-medium leading-relaxed">
                매달 나가는 고가 대용 대행사 비용이 부담스러우셨죠? <br className="hidden sm:inline" />
                <strong className="text-slate-800 font-bold">Google Gemini AI 타켓팅</strong>으로 소재 제작부터 타겟 광고 발송까지, 
                진짜 매출로 이어지는 고전환 소셜 성장 지침서를 무료로 진단해 드립니다.
              </p>
            </div>

            {/* Real-Time Live Status for Scarcity & Social Urgency */}
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
              <button
                onClick={onScrollToForm}
                className="w-full sm:w-auto px-10 py-5 rounded-2xl bg-indigo-600 text-white font-extrabold text-lg shadow-xl shadow-indigo-200 hover:bg-indigo-700 hover:shadow-indigo-300 transition-all cursor-pointer flex items-center justify-center gap-3 group animate-pulse-slow relative"
              >
                <Zap className="w-5 h-5 fill-yellow-300 text-yellow-300" />
                <span>무료 SNS 진단 신청하기 (2분 소요)</span>
                <span className="absolute -top-3 -right-3 px-2.5 py-1 bg-red-500 text-white rounded-lg text-[10px] font-extrabold tracking-wider shadow-sm animate-bounce">
                  오늘 마감 3명!
                </span>
              </button>
            </div>

            {/* Risk-free Guarantee Info */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-y-2 gap-x-6 text-xs text-slate-500 font-medium">
              <span className="flex items-center gap-1.5">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-500" /> 24시간 이내 성향별 마케팅 플랜 발송
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-500" /> 전화 강권 판매 없음 (카카오톡/이메일 선택)
              </span>
            </div>

            {/* Social proof stars */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                ))}
                <span className="font-bold text-sm text-slate-800 ml-1">4.9/5.0</span>
              </div>
              <div className="h-4 w-px bg-slate-200 hidden sm:block" />
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <Users className="w-4 h-4 text-indigo-500" />
                <span>실시간 누적 신청 <strong className="text-indigo-600 font-bold font-mono">2,842</strong>번째 돌파</span>
              </div>
            </div>

          </div>

          {/* Hero Visual Right Container */}
          <div className="lg:col-span-5 relative mt-8 lg:mt-0 flex justify-center">
            
            {/* Visual Backdrops */}
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/10 to-violet-500/10 rounded-3xl blur-2xl -z-10 transform scale-95" />
            
            {/* Main Interactive Marketing Phone/Dashboard Graphic */}
            <div className="relative max-w-[420px] w-full bg-white rounded-[32px] p-4 shadow-2xl border border-slate-100 transform hover:rotate-1 hover:scale-[1.02] transition-all duration-300">
              
              {/* Inner Screen Mockup */}
              <div className="rounded-[24px] overflow-hidden bg-slate-900 aspect-square relative flex items-center justify-center">
                <img
                  src="/src/assets/images/marketing_hero_1779679689486.png"
                  alt="0616 AI Marketing Dashboard 3D representation"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-90"
                />
                
                {/* Floating Metric Badge Inside Screen */}
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm rounded-2xl p-3.5 shadow-lg flex items-center gap-3 animate-bounce">
                  <div className="w-9 h-9 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600">
                    <TrendingUpIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block font-bold leading-none uppercase">Conversion</span>
                    <span className="text-sm font-black text-slate-900 font-mono">+420% Profit</span>
                  </div>
                </div>

                {/* Overlaid Agency Tag */}
                <span className="absolute bottom-4 left-4 bg-slate-900/80 backdrop-blur-sm border border-slate-700/60 rounded-full px-4 py-1.5 text-xs font-semibold text-violet-300 flex items-center gap-1.5 font-mono">
                  <span className="inline-block w-2 h-2 rounded-full bg-indigo-400 animate-ping" />
                  ROAS OPTIMIZED
                </span>
              </div>

              {/* Card visual elements representing the AI workflow summary below the phone screen */}
              <div className="p-4 pt-5 space-y-3.5">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-slate-400">인공지능 마케팅 실시간 성과지표</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 bg-indigo-55 text-indigo-600 rounded-md font-mono bg-indigo-50">LIVE</span>
                </div>
                
                {/* Visual conversion bars */}
                <div className="space-y-2">
                  <div>
                    <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1">
                      <span>기존 일반 대행 (비싼 인건비)</span>
                      <span className="text-red-500 font-bold">전환율 1.1%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full w-[15%] rounded-full bg-red-400" />
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-xs font-bold text-indigo-600 mb-1">
                      <span>0616 AI 타겟 소구형 튜닝</span>
                      <span className="font-extrabold text-indigo-700 animate-pulse">전환율 8.7% 🔥</span>
                    </div>
                    <div className="w-full h-2.5 bg-indigo-50 rounded-full overflow-hidden">
                      <div className="h-full w-[85%] rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 animate-pulse" />
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>

        </div>

        {/* Dynamic bottom social proof strip - simple and crisp */}
        <div className="mt-16 sm:mt-24 pt-8 border-t border-slate-200/60">
          <div className="text-center mb-6">
            <span className="text-xs font-bold font-mono tracking-widest text-slate-400 uppercase">
              Proven Across Multiple Sectors
            </span>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {heroTrustStats.map((stat, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-4 border border-slate-100/80 shadow-sm text-center transform hover:translate-y-[-2px] transition-all"
              >
                <div className="text-2xl sm:text-3xl font-black text-indigo-600 font-mono mb-1">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm font-semibold text-slate-500 text-center">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

// Inline simple SVG icon represented as Trend
function TrendingUpIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={2.5}
      stroke="currentColor"
      {...props}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M2.25 18L9 11.25l4.5 4.5 8.25-8.25M21.75 8.25H16.5m5.25 0v5.25"
      />
    </svg>
  );
}
