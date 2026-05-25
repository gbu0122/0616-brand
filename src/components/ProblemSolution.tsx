/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AlertCircle, ArrowRight, Brain, Coins, ShieldAlert, Sparkles, Target, Users } from 'lucide-react';

export default function ProblemSolution() {
  const problems = [
    {
      id: 'pr1',
      icon: <ShieldAlert className="w-6 h-6 text-red-500" />,
      title: '감당하기 어려운 콘텐츠 제작 한계',
      desc: '매번 인스타 피드용 사진 찍고, 문구 쓰고, 트렌디한 릴스 노래 찾느라 하루 영업 시간 절반을 낭비하고 계시지 않나요?',
      quote: '"음식 하기도 바쁜데 마케팅 글 쓰려면 머리가 쥐가 납니다..."'
    },
    {
      id: 'pr2',
      icon: <Coins className="w-6 h-6 text-red-500" />,
      title: '기둥 쪼개지는 값비싼 월 대행비',
      desc: '조금 기획력 있어 보이는 대리점에 전화하면 예외 없이 매달 최소 150만 원에서 300만 원 상당의 무리한 선불 장기계약을 요구합니다.',
      quote: '"마케팅비 주고 남으면 제 손엔 알바생 시급보다 적은 돈만 남아요..."'
    },
    {
      id: 'pr3',
      icon: <AlertCircle className="w-6 h-6 text-red-500" />,
      title: '밑 빠진 독의 물 붓기식 유령 노출',
      desc: '단순 매크로 식 트래픽 증가는 무의미합니다. 좋아요나 조회수만 높고, 실제 매장 방문 및 문의 결제로는 단 1건도 연결되지 않습니다.',
      quote: '"조회수는 수천인데, 실방문 문의는 제로에 가깝습니다..."'
    }
  ];

  const solutions = [
    {
      id: 'sol1',
      icon: <Brain className="w-6 h-6 text-indigo-100" />,
      title: 'Gemini AI 기반 고객 고충 키워드 실시간 역추적',
      desc: '지역 맘카페, 당근마켓, 네이버 플레이스 리뷰 등의 대량 빅데이터를 AI 엔진이 실시간으로 종합 분석하여 타겟이 미치도록 끌리는 특성에 맞춰 카드뉴스를 기획합니다.'
    },
    {
      id: 'sol2',
      icon: <Sparkles className="w-6 h-6 text-indigo-100" />,
      title: '월 50만 원의 혁신적인 파이프라인 단가',
      desc: '제작 공정의 80%를 독점 개발한 AI 워크플로우로 자동 설계하여 수많은 디자이너 인건비 거품을 남김없이 뺐습니다. 오프라인 사장님들이 부담 없이 지속할 수 있는 지속 가능한 상생 비용입니다.'
    },
    {
      id: 'sol3',
      icon: <Target className="w-6 h-6 text-indigo-100" />,
      title: '조회수가 아닌 매출로 증명하는 전환 마케팅',
      desc: '단 한 명의 뜨거운 잠재수요(High-intent Buyer)를 타겟팅합니다. 매클로 트래픽을 배제하고, 실제 전환 페이지나 카카오 1:1 예약 화면으로 넘어가게 설계된 소구점을 중심 유입을 자극합니다.'
    }
  ];

  return (
    <section id="problem-solution" className="py-20 md:py-28 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-extrabold tracking-widest text-indigo-600 uppercase bg-indigo-50 px-3.5 py-1.5 rounded-full font-mono">
            Pain point & High-converting solver
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-wide leading-relaxed">
            아직도 비싼 돈 주고 효과 없는 <br />
            <span className="text-red-500 underline underline-offset-4 decoration-wavy">스팸성 상위 노출</span>에 <br />
            의존하고 계신가요?
          </h2>
          <p className="text-base sm:text-lg text-slate-500 font-medium">
            영업만으로도 바쁜 사장님의 진정한 성장을 위해, 가려운 곳을 긁어 드리고 성과로 입증합니다.
          </p>
        </div>

        {/* Parallel Pain vs Gain Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
          
          {/* PROBLEM PANEL (Left - Dark Red tinted Slate) */}
          <div className="bg-slate-900 rounded-[32px] p-8 sm:p-10 border border-slate-800 text-white flex flex-col justify-between shadow-xl">
            <div className="space-y-8">
              <div className="flex items-center gap-3 border-b border-slate-800 pb-5">
                <div className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center text-red-500 border border-red-500/20">
                  <ShieldAlert className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-100">소상공인이 대행사에 질려버린 이유</h3>
                  <p className="text-xs text-slate-400 font-medium font-sans">Traditional Agency Paint Points</p>
                </div>
              </div>

              <div className="space-y-8">
                {problems.map((problem) => (
                  <div key={problem.id} className="space-y-3 group">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-block p-1 bg-red-500/10 rounded-md border border-red-500/20">
                        {problem.icon}
                      </span>
                      <h4 className="font-extrabold text-base text-red-200 group-hover:text-red-300 transition-colors">
                        {problem.title}
                      </h4>
                    </div>
                    <p className="text-sm text-slate-300 leading-relaxed pl-8">
                      {problem.desc}
                    </p>
                    <div className="text-xs text-slate-400 italic bg-slate-950/60 p-2.5 rounded-lg border border-slate-800/40 pl-8 ml-8">
                      {problem.quote}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
              <span>기존 대행 방식 = 평균 월 200만 원 이상 매몰</span>
              <span className="font-bold text-red-400">시간 및 자금 소진 위험 ⚠️</span>
            </div>
          </div>

          {/* SOLUTION PANEL (Right - Premium Bright Indigo) */}
          <div className="bg-gradient-to-tr from-indigo-600 to-violet-700 rounded-[32px] p-8 sm:p-10 text-white flex flex-col justify-between shadow-xl shadow-indigo-100 relative overflow-hidden">
            {/* Elegant glassmorphism circle decoration */}
            <div className="absolute top-0 right-0 w-[200px] h-[200px] bg-white/5 rounded-full blur-2xl -mr-16 -mt-16" />

            <div className="space-y-8 relative z-10">
              <div className="flex items-center gap-3 border-b border-white/10 pb-5">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white border border-white/20">
                  <Sparkles className="w-5 h-5 animate-spin" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-white">0616 AI의 획기적인 성장 포뮬러</h3>
                  <p className="text-xs text-indigo-150 font-medium font-sans text-indigo-200">Our Innovative Solution Matrix</p>
                </div>
              </div>

              <div className="space-y-8">
                {solutions.map((solution) => (
                  <div key={solution.id} className="space-y-2 group">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-block p-1 bg-white/10 rounded-md border border-white/20">
                        {solution.icon}
                      </span>
                      <h4 className="font-extrabold text-base text-white group-hover:text-violet-200 transition-colors">
                        {solution.title}
                      </h4>
                    </div>
                    <p className="text-sm text-indigo-100 leading-relaxed pl-8 text-slate-100">
                      {solution.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-white/10 flex items-center justify-between text-xs text-indigo-100 relative z-10">
              <span className="text-slate-100">AI 마크로 최적화 = 월 50만 원 무약정</span>
              <span className="font-black text-yellow-300 flex items-center gap-1">
                대기시간 단축 및 매출 보전 <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
